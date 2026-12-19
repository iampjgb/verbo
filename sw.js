/* Verbo offline worker: the app opens offline, and every Bible, study pack or map you have opened stays on the device. */
const VERSION = "exlibcovers20261215-uxbrowser1-importmeta1-shellguard1-coldjump1-notedurable1-nativebible1-mediarecover2-backupguard4";
const SHELL = "verbo2-shell-" + VERSION;
const DATA = "verbo2-data-v1";
const PDF_FILES = ["vendor/pdfjs/pdf.min.js", "vendor/pdfjs/pdf.worker.min.js"]; // the PDF reader, kept ready so imported PDFs open offline
const NAV_WAIT = 3000; // on a weak connection, open the saved app after 3 seconds and update it in the background
const AUDIO = "verbo2-audio"; // narration saved from Downloads // b/ files never change content under the same name, so they are kept across updates
const SHELL_FILES = ["./","index.html","app.js?v=exlibcovers20261215-uxbrowser1-importmeta1-shellguard1-coldjump1-notedurable1-nativebible1-mediarecover2-backupguard4","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","fonts/inter-latin-400-normal.woff2","fonts/inter-latin-ext-400-normal.woff2","fonts/inter-latin-500-normal.woff2","fonts/inter-latin-ext-500-normal.woff2","fonts/inter-latin-600-normal.woff2","fonts/inter-latin-ext-600-normal.woff2","fonts/inter-latin-700-normal.woff2","fonts/inter-latin-ext-700-normal.woff2","fonts/literata-latin-400-normal.woff2","fonts/literata-latin-ext-400-normal.woff2","fonts/literata-latin-600-normal.woff2","fonts/literata-latin-ext-600-normal.woff2","fonts/lora-latin-400-normal.woff2","fonts/lora-latin-ext-400-normal.woff2","fonts/lora-latin-600-normal.woff2","fonts/lora-latin-ext-600-normal.woff2","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2","fonts/caveat-latin-500-normal.woff2","fonts/caveat-latin-ext-500-normal.woff2","fonts/caveat-latin-600-normal.woff2","fonts/caveat-latin-ext-600-normal.woff2","fonts/noto-serif-hebrew-hebrew-400-normal.woff2","fonts/noto-serif-hebrew-latin-400-normal.woff2","fonts/noto-serif-hebrew-hebrew-600-normal.woff2","fonts/noto-serif-hebrew-latin-600-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_FILES)));
});
self.addEventListener("install", (e) => { e.waitUntil(caches.open(DATA).then((c) => c.addAll(PDF_FILES)).catch(() => {})); });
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
    // Only the app entry points may refresh index.html. A direct JSON, PDF,
    // or unrelated HTML navigation must never replace the offline shell.
    const scopePath = new URL(self.registration.scope).pathname;
    if (url.pathname !== scopePath && url.pathname !== scopePath + "index.html") return;
    e.respondWith((async () => {
      // Newest page when the network answers quickly; the saved page after NAV_WAIT on a slow connection, or at once when offline.
      const net = fetch(req.url, { cache: "no-store", credentials: "same-origin" }).then(async (res) => {
        if (res.ok && /^text\/html\b/i.test(res.headers.get("content-type") || "")) {
          const finalURL = new URL(res.url || req.url);
          if (finalURL.origin === url.origin && (finalURL.pathname === scopePath || finalURL.pathname === scopePath + "index.html")) {
            await (await caches.open(SHELL)).put("index.html", res.clone());
          }
        }
        return res;
      });
      e.waitUntil(net.catch(() => {}));
      const saved = () => caches.open(SHELL).then(c => c.match("index.html"));
      let timer;
      const late = new Promise((res) => { timer = setTimeout(async () => res((await saved()) || net), NAV_WAIT); });
      try {
        return await Promise.race([net, late]);
      } catch (_) {
        return (await saved()) || Response.error();
      } finally { clearTimeout(timer); }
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
