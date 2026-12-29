// Offline copy of the trial. Everything it saves is in caches named vnext-, and the live app's caches are never opened.
const SHELL = 'vnext-shell-__VERSION__', DATA = 'vnext-data-1', FILES = "__FILES__";
const at = self.registration.scope;
// Data comes from the live app's folder. It's kept under an address of the trial, because the live app looks through every cache by address.
const key = u => at + '~data' + u.pathname.slice(u.pathname.indexOf('/v3/') + 3);
self.addEventListener('install', e => e.waitUntil((async () => {
  const got = await Promise.all(FILES.map(async f => { const r = await fetch(at + f, { cache: 'reload' }); if (!r.ok) throw new Error(f); return [f, r]; }));
  const c = await caches.open(SHELL); await Promise.all(got.map(([f, r]) => c.put(at + f, r)));
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('vnext-shell-') && k !== SHELL) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'now') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.href.startsWith(at)) {
    const name = u.pathname.slice(new URL(at).pathname.length);
    if (FILES.includes(name)) e.respondWith(caches.open(SHELL).then(c => c.match(at + name)).then(r => r || fetch(e.request)));
  } else if (/\/v3\/(data|fonts)\//.test(u.pathname)) e.respondWith((async () => {
    const c = await caches.open(DATA), k = key(u), css = u.pathname.endsWith('.css'), had = await c.match(k);
    const net = () => fetch(e.request).then(async r => { if (r.ok) await c.put(k, r.clone()); return r; });
    if (!had) return net();
    if (css) e.waitUntil(net().catch(() => {})); // data files never change under the same name; the font list may
    return had;
  })());
});
