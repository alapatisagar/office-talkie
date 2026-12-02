// OfficeTalk HTTP API — ported from the old Express server.js.
// Nothing is saved: the translation cache only lives while this Worker instance is warm.

const translationCache = new Map();
const MAX_CACHE = 2000;
// Cloudflare's free plan allows 50 outgoing requests per incoming request; keep a margin.
const MAX_LOOKUPS_PER_REQUEST = 40;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With'
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS_HEADERS }
  });
}

function decodeHtmlEntities(str) {
  if (!str || typeof str !== 'string') return str;
  return str
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (m, dec) => String.fromCharCode(dec));
}

function normLang(lang) {
  if (!lang) return 'en';
  if (lang.startsWith('te')) return 'te';
  if (lang.startsWith('hi')) return 'hi';
  return 'en';
}

function cacheSet(key, value) {
  if (translationCache.size >= MAX_CACHE) {
    translationCache.delete(translationCache.keys().next().value);
  }
  translationCache.set(key, value);
}

// budget = { left: n } shared across one incoming request
async function translateText(text, sl, tl, budget) {
  if (!text || !text.trim() || sl === tl) return text;
  const key = `${sl}|${tl}|${text.trim().toLowerCase()}`;
  if (translationCache.has(key)) return translationCache.get(key);
  if (budget.left <= 0) return text;
  budget.left--;
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 500))}&langpair=${encodeURIComponent(sl + '|' + tl)}`;
    const resp = await fetch(url);
    const data = await resp.json();
    let out = data?.responseData?.translatedText;
    if (out && !out.includes('MYMEMORY WARNING')) {
      out = decodeHtmlEntities(out);
      cacheSet(key, out);
      return out;
    }
  } catch (e) {}
  return text;
}

async function readBody(request) {
  const type = request.headers.get('Content-Type') || '';
  if (type.includes('application/json')) {
    try { return await request.json(); } catch (e) { return {}; }
  }
  if (type.includes('form')) {
    const form = await request.formData();
    const obj = {};
    for (const [k, v] of form.entries()) obj[k] = typeof v === 'string' ? v : '';
    return obj;
  }
  return {};
}

// ---------- AI meeting minutes (rule-based, same as before) ----------
function analyzeMeetingInsights(items) {
  const allTexts = items.map(it => it.text || '');

  const actionItems = [];
  const actionTriggers = /(?:need to|will|should|must|action|task|please|assigned to|follow up on|check|deploy|update|fix|prepare|send|review|implement)\s+([^.?!,;\n]{4,80})/gi;
  items.forEach(item => {
    const text = item.text || '';
    let match;
    actionTriggers.lastIndex = 0;
    while ((match = actionTriggers.exec(text)) !== null) {
      const task = match[0].trim();
      if (task.length > 8 && !actionItems.some(a => a.task.toLowerCase() === task.toLowerCase())) {
        actionItems.push({
          task: task.charAt(0).toUpperCase() + task.slice(1),
          assignee: item.senderName || 'Team Member',
          time: item.timestamp || '',
          done: false
        });
      }
    }
  });
  if (actionItems.length === 0) {
    actionItems.push({ task: 'Review meeting minutes and synchronize on priority deliverables', assignee: items[0]?.senderName || 'Facilitator', time: items[0]?.timestamp || '', done: false });
    actionItems.push({ task: 'Confirm timeline for current project sprint targets', assignee: 'Team Lead', time: '', done: false });
  }

  const decisions = [];
  const decisionTriggers = /(?:decided|agreed|confirmed|approved|finalized|settled|concluded|consensus|resolved|proceed with)\s+([^.?!;\n]{4,80})/gi;
  items.forEach(item => {
    let match;
    decisionTriggers.lastIndex = 0;
    while ((match = decisionTriggers.exec(item.text || '')) !== null) {
      const dec = match[0].trim();
      const pretty = dec.charAt(0).toUpperCase() + dec.slice(1);
      if (dec.length > 8 && !decisions.includes(pretty)) decisions.push(pretty);
    }
  });
  if (decisions.length === 0) {
    decisions.push('Aligned team sync goals for current project milestone');
    decisions.push('Approved voice communication protocol & breakout room workflow');
  }

  const urgentWords = ['urgent', 'emergency', 'asap', 'blocker', 'bug', 'critical', 'break', 'fail'];
  const positiveWords = ['great', 'done', 'approved', 'ready', 'awesome', 'good', 'success', 'working'];
  let urgentCount = 0;
  let positiveCount = 0;
  allTexts.forEach(t => {
    const lower = t.toLowerCase();
    urgentWords.forEach(w => { if (lower.includes(w)) urgentCount++; });
    positiveWords.forEach(w => { if (lower.includes(w)) positiveCount++; });
  });

  let sentimentScore = 88;
  let vibe = 'Focused & Constructive Collaboration 🎯';
  if (urgentCount > 2) {
    sentimentScore = 72;
    vibe = 'High-Urgency / Tactical Focus ⚡';
  } else if (positiveCount > 2) {
    sentimentScore = 95;
    vibe = 'High Velocity & Positive Momentum 🚀';
  }

  const takeaways = [
    `Session conducted with ${new Set(items.map(i => i.senderName)).size} participants over OfficeTalk Voice Line.`,
    `A total of ${items.length} discussion points and operational exchanges were recorded.`,
    `${actionItems.length} key actionable deliverables identified for ongoing follow-up.`
  ];

  return { sentimentScore, vibe, decisions: decisions.slice(0, 4), actionItems: actionItems.slice(0, 6), takeaways };
}

// ---------- route handlers ----------
async function handleTranslate(request) {
  const { text, targetLang, sourceLang } = await readBody(request);
  if (!text || !targetLang) return json({ error: 'Missing text or targetLang' }, 400);
  if (targetLang === 'original' || targetLang === sourceLang) return json({ translatedText: text });
  const translatedText = await translateText(text, normLang(sourceLang), normLang(targetLang), { left: MAX_LOOKUPS_PER_REQUEST });
  return json({ translatedText });
}

async function handleTranslateBatch(request) {
  const { items, targetLang } = await readBody(request);
  if (!Array.isArray(items) || !targetLang || targetLang === 'original') return json({ items: items || [] });
  const tl = normLang(targetLang);
  const budget = { left: MAX_LOOKUPS_PER_REQUEST };
  const translatedItems = await Promise.all(items.map(async (item) => {
    const rawText = item.text || '';
    if (!rawText.trim()) return item;
    const sl = normLang(item.language);
    const translatedText = sl === tl ? rawText : await translateText(rawText, sl, tl, budget);
    return { ...item, translatedText: translatedText || rawText };
  }));
  return json({ items: translatedItems });
}

async function handleDownloadNotes(request, url) {
  let content = '';
  let rawFilename = '';
  if (request.method === 'POST') {
    const body = await readBody(request);
    content = body.content || '';
    rawFilename = body.filename || '';
  } else {
    content = url.searchParams.get('content') || '';
    rawFilename = url.searchParams.get('filename') || '';
  }
  const filename = (rawFilename || `OfficeTalk_Meeting_Notes_${Date.now()}.txt`).replace(/[^a-zA-Z0-9._-]/g, '_');
  // UTF-8 BOM so Notepad and phone viewers show Telugu and Hindi correctly
  const bytes = new TextEncoder().encode('﻿' + content);
  const isDoc = filename.endsWith('.doc');
  return new Response(bytes, {
    headers: {
      'Content-Type': isDoc ? 'application/msword; charset=utf-8' : 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      ...CORS_HEADERS
    }
  });
}

async function handleAiSummarize(request) {
  const body = await readBody(request);
  const items = body.items || body.transcript;
  const targetLang = body.targetLang;
  if (!Array.isArray(items) || items.length === 0) return json({ error: 'No items provided' }, 400);

  const insights = analyzeMeetingInsights(items);
  if (targetLang && (targetLang.startsWith('te') || targetLang.startsWith('hi'))) {
    const tl = normLang(targetLang);
    const budget = { left: MAX_LOOKUPS_PER_REQUEST };
    const tr = (t) => translateText(t, 'en', tl, budget);
    insights.decisions = await Promise.all(insights.decisions.map(tr));
    const tasks = await Promise.all(insights.actionItems.map(a => tr(a.task)));
    insights.actionItems = insights.actionItems.map((a, i) => ({ ...a, task: tasks[i] || a.task }));
    insights.takeaways = await Promise.all(insights.takeaways.map(tr));
    insights.vibe = await tr(insights.vibe);
  }
  return json(insights);
}

async function handlePodcast(request) {
  const body = await readBody(request);
  const tl = normLang(body.targetLang || 'en');
  let { decisions, actionItems, vibe } = body;
  const transcript = body.items || body.transcript;
  if ((!decisions || !decisions.length) && Array.isArray(transcript) && transcript.length) {
    const insights = analyzeMeetingInsights(transcript);
    decisions = insights.decisions;
    actionItems = insights.actionItems;
    vibe = vibe || insights.vibe;
  }

  const topDecisions = (decisions && decisions.length) ? decisions.slice(0, 3) : ['Operational synchronization confirmed for ongoing sprint milestones.'];
  const topTasks = (actionItems && actionItems.length)
    ? actionItems.slice(0, 3).map(a => `${a.assignee || 'Team'}: ${a.task}`)
    : ['Review conference minutes and align milestone deliverables.'];

  let script;
  if (tl === 'te') {
    script = `నమస్కారం టీమ్! ఇది మీ 60 సెకన్ల ఆఫీస్‌టాక్ ఎగ్జిక్యూటివ్ ఆడియో పాడ్‌కాస్ట్ బ్రీఫింగ్. ` +
      `నేటి సమావేశంలో తీసుకున్న ప్రధాన నిర్ణయాలు: ${topDecisions.join('. ')}. ` +
      `అమలు చేయవలసిన ముఖ్య పనులు: ${topTasks.join(', ')}. ` +
      `సమావేశ వాతావరణం: ${vibe || 'ఫలప్రదం'}. బృంద సమన్వయం కొనసాగుతోంది. ` +
      `ఇది నేటి శీఘ్ర సమావేశ సమాచారం. శుభ దినం!`;
  } else if (tl === 'hi') {
    script = `नमस्ते टीम! यह आपका 60 सेकंड का ऑफिसटॉक कार्यकारी पॉडकास्ट ब्रीफिंग है। ` +
      `आज की बैठक में लिए गए मुख्य निर्णय: ${topDecisions.join('. ')}। ` +
      `आगामी कार्य सूची: ${topTasks.join(', ')}। ` +
      `बैठक का माहौल: ${vibe || 'सकारात्मक'}। ` +
      `टीम की प्रगति सही दिशा में है। यह थी आपकी दैनिक बैठक समीक्षा। आपका दिन शुभ हो!`;
  } else {
    script = `Good day team! Welcome to your 60-second OfficeTalk Executive Podcast Briefing. ` +
      `Key decisions confirmed today: ${topDecisions.join('. ')}. ` +
      `Action items in progress: ${topTasks.join('; ')}. ` +
      `Session sentiment was ${vibe || 'productive and aligned'}. ` +
      `Keep up the great momentum. That concludes your 60-second audio recap!`;
  }
  return json({ podcastScript: script, targetLang: tl, durationEstimateSeconds: 58 });
}

async function handleDispatch(request) {
  const { decisions, actionItems, attendees, dateStr, timeStr } = await readBody(request);
  const now = new Date();
  const effectiveDateStr = dateStr || now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Kolkata' });
  const effectiveTimeStr = timeStr || now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
  const effectiveAttendees = attendees || 'OfficeTalk Team';
  const decs = Array.isArray(decisions) ? decisions : [];
  const acts = Array.isArray(actionItems) ? actionItems : [];

  const decList = decs.map(d => `- ${d}`).join('\n') || '- Standard conference alignment confirmed.';
  const actList = acts.map(a => `- [ ] **${a.assignee || 'Unassigned'}**: ${a.task}`).join('\n') || '- [ ] Review notes.';
  const jiraActList = acts.map(a => `* [ ] *${a.assignee || 'Unassigned'}*: ${a.task}`).join('\n') || '* [ ] Review notes.';

  const githubBody = `## 🎙️ OfficeTalk Meeting Minutes\n\n` +
    `**Date & Time:** ${effectiveDateStr} at ${effectiveTimeStr}\n` +
    `**Attendees:** ${effectiveAttendees}\n\n` +
    `### ⭐ Key Decisions\n${decList}\n\n` +
    `### ✅ Action Items Checklist\n${actList}\n\n` +
    `---\n*Generated automatically by OfficeTalk Enterprise Suite*`;

  const jiraBody = `h2. 🎙️ OfficeTalk Meeting Minutes\n\n` +
    `*Date:* ${effectiveDateStr} at ${effectiveTimeStr}\n` +
    `*Attendees:* ${effectiveAttendees}\n\n` +
    `h3. ⭐ Key Decisions\n${decs.map(d => `* ${d}`).join('\n') || '* Standard alignment'}\n\n` +
    `h3. ✅ Action Items\n${jiraActList}`;

  const whatsappText = `*🎙️ OfficeTalk Meeting Summary*\n` +
    `📅 *Date:* ${effectiveDateStr} at ${effectiveTimeStr}\n` +
    `👥 *Attendees:* ${effectiveAttendees}\n\n` +
    `*⭐ Decisions Made:*\n${decs.map(d => `• ${d}`).join('\n') || '• Alignment confirmed'}\n\n` +
    `*✅ Action Items:*\n${acts.map(a => `• ${a.assignee || 'Team'}: ${a.task}`).join('\n') || '• Review notes'}\n\n` +
    `_OfficeTalk Conference Engine_`;

  return json({
    githubBody,
    githubUrl: `https://github.com/new?body=${encodeURIComponent(githubBody)}`,
    jiraBody,
    whatsappText,
    whatsappShareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`,
    emailSubject: `OfficeTalk Meeting Notes - ${effectiveDateStr}`,
    emailBody: `OfficeTalk Meeting Record:\n\nDate: ${effectiveDateStr} at ${effectiveTimeStr}\nAttendees: ${effectiveAttendees}\n\nDecisions:\n${decList}\n\nAction Items:\n${actList}`
  });
}

export async function handleApi(request, url) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_HEADERS });
  const path = url.pathname;
  try {
    if (path === '/api/download-notes') return await handleDownloadNotes(request, url);
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
    switch (path) {
      case '/api/translate': return await handleTranslate(request);
      case '/api/translate-batch': return await handleTranslateBatch(request);
      case '/api/ai-summarize': return await handleAiSummarize(request);
      case '/api/generate-podcast-briefing': return await handlePodcast(request);
      case '/api/dispatch-minutes': return await handleDispatch(request);
      default: return json({ error: 'Not found' }, 404);
    }
  } catch (err) {
    return json({ error: 'Request failed', details: String(err && err.message || err) }, 500);
  }
}

export { analyzeMeetingInsights };
