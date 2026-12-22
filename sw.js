// Hämtar alltid senaste versionen när det finns nät, annars den sparade.
const CACHE = 'igf-ovning-1';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  // Adressen delas med andra sidor, så rör bara den här appens sparade filer.
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('igf-ovning-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !FONTS.includes(url.origin))) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = () => cache.match(e.request, { ignoreSearch: e.request.mode === 'navigate' });
    if (url.origin !== location.origin) {
      const hit = await saved();
      if (hit) return hit;
    }
    try {
      const res = await fetch(e.request);
      if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone());
      return res;
    } catch (err) {
      const hit = (await saved()) || (e.request.mode === 'navigate' && (await cache.match('./')));
      if (hit) return hit;
      throw err;
    }
  })());
});
