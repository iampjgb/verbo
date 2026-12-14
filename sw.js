/* Verbo offline worker: the app opens offline, and every Bible, study pack or map you have opened stays on the device. */
const VERSION = "e67f1487c3";
const SHELL = "verbo2-shell-" + VERSION;
const DATA = "verbo2-data-v1"; // b/ files never change content under the same name, so they are kept across updates
const SHELL_FILES = ["./","index.html","app.js?v=e67f1487c3","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","fonts/inter-latin-400-normal.woff2","fonts/inter-latin-ext-400-normal.woff2","fonts/inter-latin-500-normal.woff2","fonts/inter-latin-ext-500-normal.woff2","fonts/inter-latin-600-normal.woff2","fonts/inter-latin-ext-600-normal.woff2","fonts/inter-latin-700-normal.woff2","fonts/inter-latin-ext-700-normal.woff2","fonts/literata-latin-400-normal.woff2","fonts/literata-latin-ext-400-normal.woff2","fonts/literata-latin-600-normal.woff2","fonts/literata-latin-ext-600-normal.woff2","fonts/lora-latin-400-normal.woff2","fonts/lora-latin-ext-400-normal.woff2","fonts/lora-latin-600-normal.woff2","fonts/lora-latin-ext-600-normal.woff2","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2","fonts/caveat-latin-500-normal.woff2","fonts/caveat-latin-ext-500-normal.woff2","fonts/caveat-latin-600-normal.woff2","fonts/caveat-latin-ext-600-normal.woff2","fonts/noto-serif-hebrew-hebrew-400-normal.woff2","fonts/noto-serif-hebrew-latin-400-normal.woff2","fonts/noto-serif-hebrew-hebrew-600-normal.woff2","fonts/noto-serif-hebrew-latin-600-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)));
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("verbo2-shell-") && k !== SHELL) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("message", (e) => { if (e.data === "skipWaiting") self.skipWaiting(); });

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // narration audio and links go straight to the web

  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const res = await fetch(req, { cache: "no-cache" });
        if (res.ok) (await caches.open(SHELL)).put("index.html", res.clone());
        return res;
      } catch (_) {
        return (await caches.match("index.html", { ignoreSearch: true })) || Response.error();
      }
    })());
    return;
  }

  if (url.pathname.includes("/b/") || url.pathname.includes("/vendor/") || url.pathname.includes("/fonts/")) {
    e.respondWith((async () => {
      const c = await caches.open(DATA);
      const hit = await caches.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    })());
    return;
  }

  e.respondWith((async () => (await caches.match(req)) || fetch(req))());
});
