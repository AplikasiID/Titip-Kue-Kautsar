// Service worker: kerangka aplikasi tampil langsung dari simpanan, lalu diperbarui di belakang layar.
// Data (Apps Script) tidak pernah disimpan di cache.
const V = "titip-kue-v121", FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))); self.clients.claim(); });
const kabari = async () => { for (const c of await self.clients.matchAll()) c.postMessage("baru"); };
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(V), lama = await cache.match(r);
    const segar = fetch(r, { cache: "no-store" }).then(async res => {
      if (res.ok) { const baru = res.clone(); if (lama && (r.mode === "navigate" || u.pathname.endsWith("index.html") || u.pathname.endsWith("/"))) { const a = await lama.clone().text(), b = await res.clone().text(); if (a !== b) { await cache.put(r, baru); kabari(); } } else await cache.put(r, baru); }
      return res; });
    if (lama) { e.waitUntil(segar.catch(() => {})); return lama; }
    return segar.catch(() => cache.match("index.html"));
  })());
});
