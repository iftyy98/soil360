/* Soil360 — Soil Mechanics Lab & Theory service worker. VERSION changes on every release, which makes browsers fetch the update. */
const VERSION = "1.1.0";
const CORE = "soil360-core-" + VERSION, RUNTIME = "soil360-runtime";
const FILES = ["./", "index.html", "manifest.webmanifest", "lib/chart.umd.min.js", "lib/jszip.min.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-32.png", "icons/icon-512.png", "icons/icon.svg", "icons/maskable-192.png", "icons/maskable-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith("soil360-core-") || k.startsWith("geolab-")) && k !== CORE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("message", e => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (req.mode === "navigate"){ e.respondWith(caches.match("index.html").then(hit => hit || fetch(req))); return; }
  if (url.origin === location.origin){ e.respondWith(caches.match(req, {ignoreSearch: true}).then(hit => hit || fetch(req))); return; }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    e.respondWith(caches.open(RUNTIME).then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; })));
  }
});
