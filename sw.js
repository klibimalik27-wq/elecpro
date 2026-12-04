// ElecPro Service Worker — hors-ligne + mise à jour automatique
const CACHE = 'elecpro-v7.2';
const FILES = ['manifest.json', 'icon.svg', 'icon-192.png', 'icon-384.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-384.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(cs => Promise.all(cs.map(c => c.navigate(c.url).catch(() => {}))))
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isHTML = req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html');
  if (isHTML) {
    // réseau d'abord pour le contenu : la montre récupère toujours la dernière version
    e.respondWith(
      fetch(req)
        .then(r => {
          const copy = r.clone();
          caches.open(CACHE).then(c => c.put('index.html', copy)).catch(() => {});
          return r;
        })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(r => r || fetch(req).catch(() => caches.match('index.html')))
  );
});
