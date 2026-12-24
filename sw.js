// Lets the game start without a connection. The page itself and its small files are fetched fresh when online
// (so a new version shows up) and kept for offline use. The large game files are kept by the page (Cache Storage).
const CACHE = "terroir-shell";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || /\/g\/(c-[0-9a-f]+\.wasm$|[mpv]\/)/.test(url.pathname)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const c = r.clone(); caches.open(CACHE).then(cache => cache.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
