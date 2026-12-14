// Ploger Method — Offline-Cache
const CACHE = 'ploger-831db356';
const ASSETS = ['./', 'index.html', 'styles.css', 'content.js', 'content-extra.js', 'content-intro.js',
                'content-quiz.js', 'audio.js', 'app.js', 'trainer.js', 'manifest.webmanifest',
                'icon-192.png', 'icon-512.png', 'logo.png', 'apple-touch-icon.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // Seitenaufrufe: erst Netz (immer aktuelle Version), dann Cache
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put('index.html', copy)).catch(() => {});
      return res;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Netz zuerst: immer die aktuelle Version, Cache nur als Offline-Fallback
  e.respondWith(fetch(e.request).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
    return res;
  }).catch(() => caches.match(e.request).then((hit) => hit || caches.match('index.html'))));
});
