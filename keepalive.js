// OfficeTalk 24/7 Keep-Alive Monitor
// Prevents Render Free Tier and Cloud instances from sleeping by pinging /healthz every 10 minutes.

const https = require('https');
const http = require('http');

const TARGET_URL = process.env.TARGET_URL || process.argv[2] || 'https://office-talkie.onrender.com';
const PING_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes

console.log(`====================================================`);
console.log(` 🚀 OfficeTalk Keep-Alive Monitor Active`);
console.log(` 🎯 Target Endpoint: ${TARGET_URL}/healthz`);
console.log(` ⏱️ Interval: Every 10 minutes`);
console.log(`====================================================`);

function ping() {
  const url = `${TARGET_URL.replace(/\/$/, '')}/healthz`;
  const client = url.startsWith('https') ? https : http;

  const req = client.get(url, (res) => {
    console.log(`[${new Date().toLocaleTimeString()}] Ping sent to ${url} -> Status: ${res.statusCode} ${res.statusMessage}`);
  });

  req.on('error', (err) => {
    console.warn(`[${new Date().toLocaleTimeString()}] Ping error:`, err.message);
  });

  req.setTimeout(15000, () => {
    req.abort();
    console.warn(`[${new Date().toLocaleTimeString()}] Ping timeout`);
  });
}

// Initial ping
ping();

// Recurring interval
setInterval(ping, PING_INTERVAL_MS);
