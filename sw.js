/* Verbo offline worker: the app opens offline, and every Bible, study pack or map you have opened stays on the device. */
const VERSION = "genesis-970c43dfa0ba-wf1-study2-surfaces3-preload1-research20";
const SHELL = "verbo2-shell-" + VERSION;
const DATA = "verbo2-data-v1";
const AUDIO = "verbo2-audio"; // narration saved from Downloads // b/ files never change content under the same name, so they are kept across updates
const SHELL_FILES = ["./","index.html","app.js?v=genesis-970c43dfa0ba-wf1-study2-surfaces3-preload1-research20","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","fonts/inter-latin-400-normal.woff2","fonts/inter-latin-ext-400-normal.woff2","fonts/inter-latin-500-normal.woff2","fonts/inter-latin-ext-500-normal.woff2","fonts/inter-latin-600-normal.woff2","fonts/inter-latin-ext-600-normal.woff2","fonts/inter-latin-700-normal.woff2","fonts/inter-latin-ext-700-normal.woff2","fonts/literata-latin-400-normal.woff2","fonts/literata-latin-ext-400-normal.woff2","fonts/literata-latin-600-normal.woff2","fonts/literata-latin-ext-600-normal.woff2","fonts/lora-latin-400-normal.woff2","fonts/lora-latin-ext-400-normal.woff2","fonts/lora-latin-600-normal.woff2","fonts/lora-latin-ext-600-normal.woff2","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2","fonts/caveat-latin-500-normal.woff2","fonts/caveat-latin-ext-500-normal.woff2","fonts/caveat-latin-600-normal.woff2","fonts/caveat-latin-ext-600-normal.woff2","fonts/noto-serif-hebrew-hebrew-400-normal.woff2","fonts/noto-serif-hebrew-latin-400-normal.woff2","fonts/noto-serif-hebrew-hebrew-600-normal.woff2","fonts/noto-serif-hebrew-latin-600-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES.concat(["resources/preloaded/419a83239888fa259184.json","resources/preloaded/f07c33177fdff2eddabb.json","resources/preloaded/4bee8150076adc67c1e5.json","resources/preloaded/91e9af698893ee7fe80d.json","resources/preloaded/0adf1e2bc6bcc260ba42.json","resources/preloaded/a183a1ec7fc2cde60e61.json","resources/preloaded/c603ee6addb288e67cdf.json","resources/preloaded/dd97f18a0c316008d00c.json","resources/preloaded/9b5259528c6242e9663d.json","resources/preloaded/e851f3b619af477f0443.json","resources/preloaded/4ed854d50b2180c8fa9a.json","resources/preloaded/f0b865d84df007a0a1d2.json","resources/preloaded/95188feef3086388481e.json","resources/preloaded/6b7bd3647d93bb3108c0.json","resources/preloaded/9ec251f5ee3e8dbe1a6b.json","resources/preloaded/746756e78e9d60840d41.json","resources/preloaded/a1045e0a7d744e22bbdc.json","resources/preloaded/fe79982247ccae741a08.json","resources/preloaded/f46728954a9a2008857c.json","resources/preloaded/1736eb184e4c9164ac52.json","resources/preloaded/9b07fad6c492c03e4462.json","resources/preloaded/b5f68bf054f0c0320f06.json","resources/preloaded/c9f02a323d00fb20efa1.json","resources/preloaded/30c970f0219f2732a04f.json","resources/preloaded/2a9c9417c36aa99fc112.json","resources/preloaded/0bca7923361039fcf49b.json","resources/preloaded/a35c1482242a5fdb4d56.jpg","resources/preloaded/6091ed0a65a09ab0f4cd.json","resources/preloaded/e13536fbe7fcc66a8282.json"]))));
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
  // narration: a chapter saved from Downloads plays from the phone, with seeking (byte ranges) where the saved copy allows it
  if (url.hostname === "openbible.com" && url.pathname.startsWith("/audio/") && url.searchParams.has("vbsaved")) { // only chapters the app marks as saved; live narration goes straight to the web
    e.respondWith((async () => {
      const c = await caches.open(AUDIO);
      const hit = await c.match(req.url, { ignoreSearch: true });
      if (!hit) return fetch(new Request(url.origin + url.pathname, { mode: "no-cors" }));
      const range = req.headers.get("range");
      if (!range || hit.type === "opaque") return hit;
      const buf = await hit.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [], size = buf.byteLength;
      const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2] || 0)), end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, statusText: "Partial Content", headers: { "Content-Type": hit.headers.get("Content-Type") || "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
    })());
    return;
  }
  if (url.origin !== location.origin) return; // links go straight to the web

  // Keep direct reader navigation separate from the app-shell index.
  if (req.mode === "navigate" && url.pathname.endsWith("/ephesians.html")) {
    e.respondWith((async () => {
      const c = await caches.open(SHELL);
      try { const r = await fetch(req, {cache:"no-store"}); if (r.ok) await c.put("ephesians.html",r.clone()); return r; }
      catch (_) { return (await c.match("ephesians.html")) || Response.error(); }
    })()); return;
  }

  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const res = await fetch(req.url, { cache: "no-store", credentials: "same-origin" }); // always the newest page when online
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
