// End-to-end test: the real browser shim (socket-shim.js) talking to the real Room,
// with Cloudflare's WebSocketPair replaced by an in-memory fake.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ---------- fake Cloudflare runtime ----------
class FakeEnd {
  constructor() { this.listeners = {}; this.peer = null; this.closed = false; }
  accept() {}
  addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
  dispatch(type, evt) { (this.listeners[type] || []).forEach(fn => fn(evt)); }
  send(data) {
    if (this.closed) throw new Error('closed');
    const peer = this.peer;
    // copy binary like a real network would
    const payload = typeof data === 'string' ? data : (data instanceof Uint8Array ? data.slice().buffer : data.slice(0));
    queueMicrotask(() => peer.receive(payload));
  }
  close(code = 1000, reason = '') {
    if (this.closed) return;
    this.closed = true;
    const peer = this.peer;
    queueMicrotask(() => peer.remoteClosed(code, reason));
  }
  receive(data) {
    if (this.listeners.message) this.dispatch('message', { data });
    else (this.pending = this.pending || []).push(data); // like a real socket: held until read
  }
  remoteClosed(code, reason) { if (!this.closed) { this.closed = true; this.dispatch('close', { code, reason }); } }
}
globalThis.WebSocketPair = function () {
  const a = new FakeEnd();
  const b = new FakeEnd();
  a.peer = b; b.peer = a;
  return { 0: a, 1: b };
};
globalThis.Response = class { constructor(body, init = {}) { this.body = body; Object.assign(this, init); } };

const { Room } = await import('../src/room.js');
const room = new Room({}, { ADMIN_PIN: '1210' });

// ---------- load the browser shim in a sandbox ----------
const shimSource = fs.readFileSync(path.join(__dirname, '../public/socket-shim.js'), 'utf8');

function makeBrowserClient() {
  class BrowserWebSocket {
    constructor(url) {
      this.url = url;
      this.readyState = 0;
      this.bufferedAmount = 0;
      const req = { headers: { get: (h) => (h === 'Upgrade' ? 'websocket' : null) } };
      room.fetch(req).then((resp) => {
        this.end = resp.webSocket; // client end of the pair
        this.end.receive = (data) => this.onmessage && this.onmessage({ data });
        this.end.remoteClosed = (code, reason) => { this.readyState = 3; this.onclose && this.onclose({ code, reason }); };
        this.readyState = 1;
        this.onopen && this.onopen();
        (this.end.pending || []).splice(0).forEach(d => this.end.receive(d));
      });
    }
    send(d) { this.end.send(d); }
    close(code, reason) { this.readyState = 3; this.end.close(code, reason); this.onclose && this.onclose({ code, reason }); }
  }
  const win = { addEventListener() {} };
  const sandbox = {
    window: win,
    document: { addEventListener() {}, visibilityState: 'visible' },
    location: { protocol: 'https:', host: 'office-talkie.example.workers.dev' },
    WebSocket: BrowserWebSocket,
    TextEncoder, TextDecoder, URL, Uint8Array, ArrayBuffer, JSON, Math, Date, console,
    setTimeout, clearTimeout, setInterval: () => 0
  };
  vm.createContext(sandbox);
  vm.runInContext(shimSource, sandbox);
  return win.io();
}

const tick = (ms = 5) => new Promise(r => setTimeout(r, ms));

function collect(socket, ...events) {
  const log = {};
  events.forEach(ev => { log[ev] = []; socket.on(ev, d => log[ev].push(d)); });
  return log;
}

test('full meeting flow through shim + room', async () => {
  const admin = makeBrowserClient();
  const bob = makeBrowserClient();
  const cara = makeBrowserClient();
  await tick();
  assert.ok(admin.connected && bob.connected && cara.connected, 'all connected');
  assert.match(admin.id, /^s[a-z0-9]+$/, 'DOM-safe socket id');

  const aLog = collect(admin, 'user-initialized', 'online-users', 'user-joined', 'voice-pcm', 'new-message', 'pong-check', 'priority-intercom-alert');
  const bLog = collect(bob, 'user-initialized', 'voice-pcm', 'forced-mute-state', 'kicked-by-admin', 'new-message', 'sideband-whisper-active', 'priority-intercom-alert');
  const cLog = collect(cara, 'voice-pcm', 'room-locked-error', 'user-left', 'new-message', 'priority-intercom-alert');

  admin.emit('init-user', { name: 'Sagar Alapati', isAdmin: true, adminPin: '1210' });
  bob.emit('init-user', { name: 'Bob', cartoonSticker: '🐱 Tom (Tom & Jerry)', avatar: '/stickers/cartoons/tom.jpg' });
  cara.emit('init-user', { name: 'Cara' });
  await tick();

  assert.equal(aLog['user-initialized'][0].isAdmin, true);
  assert.equal(bLog['user-initialized'][0].isAdmin, false);
  assert.equal(aLog['user-joined'].length, 2, 'admin saw 2 joins');

  // ping
  admin.emit('ping-check', 123);
  await tick();
  assert.deepEqual(aLog['pong-check'], [123]);

  // privilege escalation via update-state is blocked
  bob.emit('update-state', { isAdmin: true, name: 'Hacker' });
  await tick();
  assert.equal(room.users.get(bob.id).isAdmin, false);
  assert.equal(room.users.get(bob.id).name, 'Bob');

  // voice to everyone in channel (binary, μ-law)
  const audio = new Uint8Array([1, 2, 3, 250, 255]);
  bob.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer, sampleRate: 16000, codec: 'mulaw', isPriority: false, isWhisper: false });
  await tick();
  assert.equal(aLog['voice-pcm'].length, 1);
  assert.equal(cLog['voice-pcm'].length, 1);
  assert.equal(bLog['voice-pcm'].length, 0, 'no echo to sender');
  const got = aLog['voice-pcm'][0];
  assert.equal(got.fromSocketId, bob.id);
  assert.equal(got.senderName, 'Bob');
  assert.equal(got.codec, 'mulaw');
  assert.equal(got.sampleRate, 16000);
  assert.deepEqual(Array.from(new Uint8Array(got.pcmData)), [1, 2, 3, 250, 255]);

  // deafened listener gets nothing
  cara.emit('update-state', { isDeafened: true });
  await tick();
  bob.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer, sampleRate: 16000, codec: 'mulaw' });
  await tick();
  assert.equal(cLog['voice-pcm'].length, 1, 'deafened cara skipped');
  assert.equal(aLog['voice-pcm'].length, 2);
  cara.emit('update-state', { isDeafened: false });

  // channels: cara moves to tech, bob's broadcast stays in general
  cara.emit('switch-channel', { channel: 'tech' });
  await tick();
  bob.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer, sampleRate: 16000, codec: 'mulaw' });
  await tick();
  assert.equal(cLog['voice-pcm'].length, 1, 'cara in other channel');

  // priority intercom from admin reaches every channel
  admin.emit('admin-priority-intercom-start');
  admin.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer, sampleRate: 16000, codec: 'mulaw', isPriority: true });
  await tick();
  assert.equal(cLog['voice-pcm'].length, 2, 'priority crosses channels');
  assert.equal(cLog['priority-intercom-alert'][0].active, true);
  assert.equal(cLog['priority-intercom-alert'][0].by, 'Sagar Alapati');
  assert.equal(aLog['priority-intercom-alert'].length, 0, 'admin not alerted by own intercom');

  // non-admin cannot use priority
  bob.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer, isPriority: true });
  await tick();
  assert.equal(cLog['voice-pcm'].length, 2);

  // whisper
  admin.emit('sideband-whisper-start', { targetWhisperId: bob.id });
  admin.emit('voice-pcm', { pcmData: audio.buffer, isWhisper: true, targetWhisperId: bob.id, codec: 'mulaw', sampleRate: 16000 });
  await tick();
  assert.equal(bLog['sideband-whisper-active'][0].fromName, 'Sagar Alapati');
  assert.equal(bLog['voice-pcm'].length, 2, 'priority broadcast + whisper');
  assert.equal(bLog['voice-pcm'][0].isPriority, true);
  assert.equal(bLog['voice-pcm'][1].isWhisper, true);

  // chat
  bob.emit('send-message', { text: ' hello team ' });
  await tick();
  assert.equal(aLog['new-message'][0].text, 'hello team');
  assert.equal(cLog['new-message'].length, 1);
  bob.emit('send-message', { text: 'psst', isPrivate: true, targetSocketId: admin.id });
  await tick();
  assert.equal(aLog['new-message'].length, 2);
  assert.equal(cLog['new-message'].length, 1, 'DM not visible to others');
  assert.equal(bLog['new-message'].length, 2, 'sender sees own DM');

  // non-admin cannot mute; admin can, and muted voice is dropped
  cara.emit('admin-mute-user', { targetSocketId: bob.id, muteState: true });
  await tick();
  assert.equal(bLog['forced-mute-state'].length, 0);
  admin.emit('admin-mute-user', { targetSocketId: bob.id, muteState: true });
  await tick();
  assert.deepEqual(bLog['forced-mute-state'][0], { isMuted: true });
  const before = aLog['voice-pcm'].length;
  bob.emit('voice-pcm', { targetSocketIds: 'all', pcmData: audio.buffer });
  await tick();
  assert.equal(aLog['voice-pcm'].length, before, 'muted bob not relayed');

  // lock room: a new non-admin is refused
  admin.emit('admin-toggle-lock');
  await tick();
  const dan = makeBrowserClient();
  const dLog = collect(dan, 'room-locked-error', 'user-initialized');
  await tick();
  dan.emit('init-user', { name: 'Dan' });
  await tick();
  assert.equal(dLog['room-locked-error'].length, 1);
  assert.equal(dLog['user-initialized'].length, 0);

  // kick bob
  admin.emit('admin-kick-user', { targetSocketId: bob.id });
  await tick(20);
  assert.equal(bLog['kicked-by-admin'].length, 1);
  assert.ok(cLog['user-left'].some(e => e.socketId === bob.id));
  assert.ok(!room.users.has(bob.id));

  // everyone leaves -> room wiped (lock + pin cleared)
  admin.emit('pin-message', { text: 'Standup at 10' });
  await tick();
  assert.ok(room.pinnedAnnouncement);
  admin.disconnect(); cara.disconnect(); dan.disconnect(); bob.disconnect();
  await tick(20);
  assert.equal(room.sessions.size, 0);
  assert.equal(room.users.size, 0);
  assert.equal(room.isRoomLocked, false);
  assert.equal(room.pinnedAnnouncement, null);
});

test('admin PIN is enforced on the server', async () => {
  const fake = makeBrowserClient();
  const log = collect(fake, 'admin-pin-error', 'user-initialized');
  await tick();
  fake.emit('init-user', { name: 'Sagar', isAdmin: true });            // no PIN
  fake.emit('init-user', { name: 'Admin Boss', adminPin: '0000' });     // wrong PIN
  await tick();
  assert.equal(log['admin-pin-error'].length, 2);
  assert.match(log['admin-pin-error'][1].message, /Wrong admin PIN/);
  assert.equal(log['user-initialized'].length, 0);
  assert.ok(!room.users.has(fake.id), 'not in the room');

  // a normal name still joins, and cannot use admin tools even if it claims isAdmin
  fake.emit('init-user', { name: 'Ravi', isAdmin: true });
  await tick();
  assert.equal(log['user-initialized'][0].isAdmin, false);
  fake.emit('admin-toggle-lock');
  await tick();
  assert.equal(room.isRoomLocked, false);

  // brute force: 5 wrong tries then locked out, even with the right PIN
  for (let i = 0; i < 5; i++) fake.emit('init-user', { name: 'Sagar', adminPin: String(i) });
  fake.emit('init-user', { name: 'Sagar', adminPin: '1210' });
  await tick();
  const last = log['admin-pin-error'][log['admin-pin-error'].length - 1];
  assert.equal(last.locked, true);

  // a fresh connection with the right PIN works
  const real = makeBrowserClient();
  const rlog = collect(real, 'user-initialized');
  await tick();
  real.emit('init-user', { name: 'Sagar Alapati', adminPin: '1210' });
  await tick();
  assert.equal(rlog['user-initialized'][0].isAdmin, true);
  fake.disconnect(); real.disconnect();
  await tick();
});

test('shim buffers chat sent while offline and flushes after connect', async () => {
  const s = makeBrowserClient();
  s.emit('init-user', { name: 'Early Bird' }); // sent before welcome arrives
  s.emit('voice-pcm', { pcmData: new Uint8Array([1]).buffer }); // volatile: dropped
  const log = collect(s, 'user-initialized');
  await tick();
  assert.equal(log['user-initialized'].length, 1);
  s.disconnect();
  await tick();
});

