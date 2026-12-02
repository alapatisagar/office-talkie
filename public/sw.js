// OfficeTalk Service Worker v50 - installable app + offline shell
const CACHE_NAME = 'officetalk-v50';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css?v=50',
  '/mobile.css?v=50',
  '/socket-shim.js?v=50',
  '/app.js?v=50',
  '/audio-fx.js?v=50',
  '/mobile.js?v=50',
  '/manifest.json'
];

self.addEventListener('install', (evt) => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(err => console.warn('Cache addAll warning:', err));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : undefined))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (evt) => {
  const url = new URL(evt.request.url);
  // Never touch the live room, the API, or other websites
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname === '/ws' || url.pathname === '/healthz') return;

  // Pages: network first so new versions show up immediately, cache as offline fallback
  if (evt.request.mode === 'navigate') {
    evt.respondWith(
      fetch(evt.request).catch(() => caches.match('/index.html'))
    );
    return;
  }

  // Static files (CSS, JS, images): cache first, then network
  if (evt.request.method === 'GET') {
    evt.respondWith(
      caches.match(evt.request).then((cached) => {
        if (cached) return cached;
        return fetch(evt.request).then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(evt.request, copy));
          }
          return response;
        });
      })
    );
  }
});
