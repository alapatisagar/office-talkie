import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleApi } from '../src/api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------- μ-law codec copied out of app.js ----------
const appSrc = fs.readFileSync(path.join(__dirname, '../public/app.js'), 'utf8');
const codecSrc = appSrc.slice(appSrc.indexOf('const VOICE_SEND_RATE'), appSrc.indexOf('const nextPlayTimeMap'));
const resampleSrc = appSrc.slice(appSrc.indexOf('function resamplePCM'), appSrc.indexOf('// --- G.711'));
const { encodeMuLaw, decodeMuLawToInt16, resamplePCM } =
  new Function(`${resampleSrc}\n${codecSrc}\nreturn { encodeMuLaw, decodeMuLawToInt16, resamplePCM };`)();

test('μ-law round trip keeps speech-level accuracy', () => {
  const n = 1365;
  const input = new Float32Array(n);
  for (let i = 0; i < n; i++) input[i] = 0.6 * Math.sin(2 * Math.PI * 440 * i / 16000) + 0.05 * Math.sin(i);
  const bytes = encodeMuLaw(input);
  assert.equal(bytes.length, n, '1 byte per sample');
  const back = decodeMuLawToInt16(bytes);
  let errSq = 0, sigSq = 0;
  for (let i = 0; i < n; i++) {
    const orig = input[i] * 32767;
    errSq += (back[i] - orig) ** 2;
    sigSq += orig ** 2;
  }
  const snrDb = 10 * Math.log10(sigSq / errSq);
  assert.ok(snrDb > 30, `SNR ${snrDb.toFixed(1)} dB`);
  // silence and full scale
  assert.ok(Math.abs(decodeMuLawToInt16(encodeMuLaw(new Float32Array([0])))[0]) < 10);
  assert.ok(decodeMuLawToInt16(encodeMuLaw(new Float32Array([1])))[0] > 30000);
  assert.ok(decodeMuLawToInt16(encodeMuLaw(new Float32Array([-1])))[0] < -30000);
});

test('48 kHz chunk downsamples to ~1365 samples at 16 kHz', () => {
  const out = resamplePCM(new Float32Array(4096), 48000, 16000);
  assert.equal(out.length, 1365);
});

// ---------- HTTP API ----------
const call = (path, body, method = 'POST', contentType = 'application/json') => {
  const url = new URL('https://x.dev' + path);
  const init = { method, headers: { 'Content-Type': contentType } };
  if (body !== undefined) init.body = typeof body === 'string' ? body : JSON.stringify(body);
  return handleApi(new Request(url, init), url);
};

test('download-notes returns a UTF-8 file with BOM (form post like app.js)', async () => {
  const form = new URLSearchParams({ content: 'సమావేశం notes', filename: 'Notes Telugu.txt' }).toString();
  const res = await call('/api/download-notes', form, 'POST', 'application/x-www-form-urlencoded');
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Disposition'), /Notes_Telugu\.txt/);
  const bytes = new Uint8Array(await res.arrayBuffer());
  assert.deepEqual(Array.from(bytes.slice(0, 3)), [0xef, 0xbb, 0xbf]);
});

test('ai-summarize accepts the "transcript" field app.js actually sends', async () => {
  const res = await call('/api/ai-summarize', {
    transcript: [
      { senderName: 'Sagar', text: 'We decided to ship the release on Friday. Ravi will update the docs.' },
      { senderName: 'Ravi', text: 'Agreed, I need to fix the login bug first.' }
    ],
    targetLang: 'original'
  });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.ok(data.decisions.some(d => /decided to ship/i.test(d)));
  assert.ok(data.actionItems.some(a => /update the docs/i.test(a.task)));
});

test('translate-batch never exceeds the free-plan lookup budget', async () => {
  let calls = 0;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => { calls++; return new Response(JSON.stringify({ responseData: { translatedText: 'అనువాదం' } })); };
  try {
    const items = Array.from({ length: 60 }, (_, i) => ({ text: `line number ${i}`, language: 'en' }));
    const res = await call('/api/translate-batch', { items, targetLang: 'te' });
    const data = await res.json();
    assert.equal(data.items.length, 60);
    assert.ok(calls <= 40, `made ${calls} lookups`);
    assert.equal(data.items[0].translatedText, 'అనువాదం');
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('podcast + dispatch respond', async () => {
  const p = await (await call('/api/generate-podcast-briefing', { transcript: [{ senderName: 'A', text: 'We agreed to proceed with plan B' }], targetLang: 'te' })).json();
  assert.match(p.podcastScript, /నమస్కారం/);
  const d = await (await call('/api/dispatch-minutes', { decisions: ['X'], actionItems: [{ assignee: 'Ravi', task: 'Fix bug' }] })).json();
  assert.match(d.whatsappShareUrl, /^https:\/\/api\.whatsapp\.com/);
});
