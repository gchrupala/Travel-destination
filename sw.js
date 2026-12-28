// Keeps a copy of the app on the device so it opens without internet.
importScripts('countries.js');
const CACHE = 'travel-destination-11';
const CORE = ['./', 'style.css', 'countries.js', 'facts.js', 'places.js', 'cities.js', 'app.js', 'manifest.webmanifest', 'icons/192.png',
  'fonts/josefin-sans-latin-wght-normal.woff2', 'fonts/josefin-sans-latin-ext-wght-normal.woff2',
  'fonts/figtree-latin-wght-normal.woff2', 'fonts/figtree-latin-ext-wght-normal.woff2'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(CORE.map(url => new Request(url, { cache: 'reload' })));
  // A flag that fails to download now is fetched when it is first needed
  await Promise.allSettled(COUNTRIES.map(([code]) => cache.add(`flags/${code}.svg`)));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('travel-destination-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));

// Answer from the saved copy, and refresh that copy in the background for next time
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  const saved = caches.open(CACHE).then(cache => cache.match(key));
  const fresh = async () => {
    const response = await fetch(e.request);
    if (response.ok) await (await caches.open(CACHE)).put(key, response.clone());
    return response;
  };
  if (url.pathname.includes('/flags/')) return e.respondWith(saved.then(r => r || fresh()));
  const update = fresh();
  e.waitUntil(update.catch(() => {}));
  e.respondWith(saved.then(r => r || update));
});
