// BSG Kitchen Standards service worker: lets the app open offline and install on Android / PC.
// Never touches /api (sync and photo calls always go to the network).
const V = "bsg-v2";
const SHELL = ["/", "/favicon.ico", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/icon-maskable-512.png", "/icons/apple-touch-icon.png"];
const CDN = [
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.2/jspdf.plugin.autotable.min.js",
];
self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(V);
    for (const u of SHELL) { try { await c.add(u); } catch (x) {} }
    for (const u of CDN) { try { await c.add(new Request(u, { mode: "no-cors" })); } catch (x) {} }
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== V) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (url.origin === location.origin && url.pathname.startsWith("/api/")) return;
  const same = url.origin === location.origin, cdn = CDN.includes(req.url);
  if (!same && !cdn) return;
  if (req.mode === "navigate") {
    // newest page when online, saved copy when offline
    e.respondWith(fetch(req).then((r) => { const k = r.clone(); caches.open(V).then((c) => c.put("/", k)); return r; })
      .catch(() => caches.match("/")));
    return;
  }
  e.respondWith(caches.open(V).then(async (c) => {
    const hit = await c.match(req);
    const net = fetch(req).then((r) => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
