const CACHE = "grain-v16";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./fonts/fraunces.woff2", "./fonts/jakarta.woff2", "./img/mark.png", "./img/zone-beach.jpg", "./img/zone-cat.webp", "./img/camera.jpg", "./img/kit-battery.jpg", "./img/kit-cards.jpg", "./img/kit-grip.jpg", "./img/kit-strap.jpg", "./img/kit-hood.jpg", "./img/kit-ring.jpg", "./img/kit-case.jpg", "./img/lab-room.jpg", "./img/lab-room-cut.webp", "./img/lab-golden.jpg", "./img/lab-golden-cut.webp", "./img/lab-noon.jpg", "./img/lab-noon-cut.webp", "./img/lab-lamp.jpg", "./img/lab-lamp-cut.webp", "./img/light-b0.webp", "./img/light-b1.webp", "./img/light-b2.webp", "./img/light-w0.webp", "./img/light-w1.webp", "./img/light-w2.webp", "./img/light-o0.webp", "./img/light-o1.webp", "./img/light-o2.webp", "./img/hero.jpg", "./img/field.jpg", "./img/cover-x.jpg", "./img/cover-r.jpg", "./img/cover-b.jpg", "./img/cover-i.jpg", "./img/cover-a.jpg", "./img/cover-m.jpg", "./img/sample-beach.jpg", "./img/sample-window.jpg", "./img/sample-street.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("grain-") || k.startsWith("stopbystop-")).filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    // Network first so updates arrive, cached copy when offline
    e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put("./index.html", cp)); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return res; })));
});
