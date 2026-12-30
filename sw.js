/* Huayu Cards offline helper. It saves a copy of the site on the phone so the app opens without internet.
   Change CACHE (v1 -> v2) only if you ever need to force everyone to clear the saved copy. */
const CACHE = 'huayu-v1';

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    try {                                   // save the home page and every local file it uses (works with any file names)
      const res = await fetch('./', { cache: 'reload' }); const html = await res.clone().text();
      await c.put('./', res);
      const files = [...html.matchAll(/(?:src|href)="([^"#?]+)"/g)].map(m => m[1]).filter(u => !/^(https?:)?\/\//.test(u) && !u.startsWith('data:'));
      await Promise.all([...new Set(files.concat(['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png']))].map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    } catch (err) {}
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!/^https?:$/.test(url.protocol)) return;
  if (url.origin !== location.origin) {     // fonts and other outside files: use the saved copy first
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; }).catch(() => hit || Response.error())));
    return;
  }
  e.respondWith(                            // our own files: newest version when online, saved copy when offline
    fetch(req).then(res => { if (res && res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
