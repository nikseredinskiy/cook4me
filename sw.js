const CACHE = 'cook4me-b5e78509a2';
const FILES = ['./', 'manifest.webmanifest', 'icon.png', 'dishes-1.jpg', 'dishes-2.jpg', 'dishes-3.jpg', 'dishes-4.jpg'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('cook4me-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.match(key, {ignoreSearch: true}).then(hit => hit || fetch(e.request)));
});
