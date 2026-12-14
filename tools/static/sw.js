/* Verbo offline worker: the app opens offline, and every Bible, study pack or map you have opened stays on the device. */
const VERSION = "__VERSION__";
const SHELL = "verbo2-shell-" + VERSION;
const DATA = "verbo2-data-v1"; // b/ files never change content under the same name, so they are kept across updates
const SHELL_FILES = __SHELL__;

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
