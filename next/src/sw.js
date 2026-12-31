// Offline copy of the trial. Everything it saves is in caches named vnext-, and the live app's caches are only read, never changed.
// Built for /v3/ (the switch, VERBO_SWITCH=1), it takes the place of the live app's worker there: its page is index.html, and its own files are in a cache
// named like the live app's (verbo-v3-shell-), because the first Verbo's page at the root looks for that name before it opens /v3/.
const SWITCH = "__SWITCH__" === "on", PRE = SWITCH ? 'verbo-v3-shell-' : 'vnext-shell-';
const VERSION = '__BUILD__', SHELL = PRE + (SWITCH ? 'next-' : '') + '__VERSION__', DATA = 'vnext-data-1', FILES = "__FILES__", ENTRY = FILES.includes('index.html') ? 'index.html' : 'trial.html';
// what is saved by itself, so reading works without internet from the start: the same files as in the live app
const WARM = "__WARM__", FONTS = "__FONTS__";
const at = self.registration.scope;
// Data comes from the live app's folder. It's kept under an address of the trial, because the live app looks through every cache by address.
const key = u => at + '~data' + u.pathname.slice(u.pathname.indexOf('/v3/') + 3);
self.addEventListener('install', e => e.waitUntil((async () => {
  const got = await Promise.all(FILES.map(async f => { const r = await fetch(at + f, { cache: 'reload' }); if (!r.ok) throw new Error(f); return [f, r]; }));
  const c = await caches.open(SHELL); await Promise.all(got.map(([f, r]) => c.put(at + f, r)));
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  // at /v3/, the live app's own worker was here before: its pages, still open, are opened again, so they come up as this app and stop saving into the old app
  const keys = await caches.keys(), took = SWITCH && keys.some(k => /^verbo-v3-shell-v3-/.test(k));
  for (const k of keys) if (k.startsWith(PRE) && k !== SHELL) await caches.delete(k);
  await self.clients.claim(); warm();
  if (took) for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url.startsWith(at)) c.navigate(c.url).catch(() => {});
})()));
// the same file, saved by the live app before (its cache verbo-v3-data-…, under the file's own address): used, so nobody downloads the Bible again
const before = async u => { for (const k of await caches.keys()) if (k.startsWith('verbo-v3-data-')) { const r = await (await caches.open(k)).match(u); if (r && r.ok) return r; } return null; };
self.addEventListener('message', e => {
  const m = e.data;
  if (m === 'now' || m === 'skipWaiting') self.skipWaiting();
  else if (m?.type === 'warm') e.waitUntil(warm());
  else if (m?.type === 'version') e.ports[0]?.postMessage({ version: VERSION });
  else if (m?.type === 'gone') { run++; warming = null; e.ports[0]?.postMessage(1); }
});
// The files are fetched a few at a time, behind what the person asks for. A file counts only once it is really saved; what can't be saved is counted under its group, so the page can say what is missing
let warming = null, again = false, run = 0;
const tell = m => self.clients.matchAll({ includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage(m)));
function warm() {
  if (warming) { again = true; return warming; }
  again = false; let left = 0; const my = run, live = new URL('../v3/', at);
  const w = (async () => {
    const [data, shell] = await Promise.all([caches.open(DATA), caches.open(SHELL)]), list = [...FILES.map(f => [at + f, shell, at + f, 'app']), ...FONTS.concat(WARM).map(f => { const u = new URL(f, live); return [u.href, data, key(u), /\/data\/(bsb|mh|scofield|xref)\//.exec(u.pathname)?.[1] ?? (FONTS.includes(f) ? 'fonts' : 'core')]; })];
    const n = list.length, miss = {}; let done = 0, last = 0;
    for (let i = 0; i < n; i += 6) {
      if (my !== run) return;
      const r = await Promise.all(list.slice(i, i + 6).map(async ([u, c, k, group]) => { try { if (await c.match(k)) return 1; if (c === data) { const o = await before(u); if (o && my === run) { await c.put(k, o); return 1; } } const r = await fetch(new Request(u, { priority: 'low' })); if (r.ok && my === run) { await c.put(k, r); return 1; } } catch { /* counted below */ } miss[group] = (miss[group] || 0) + 1; return 0; }));
      done += r.reduce((a, b) => a + b, 0); if (Date.now() - last > 700) { last = Date.now(); void tell({ type: 'warm', done, total: n }); }
    }
    if (my !== run) return; void tell({ type: 'warm', done, total: n, end: true, miss }); left = n - done;
  })().catch(() => {}).then(() => { if (my !== run) return; warming = null; if (again && left) return warm(); });
  return warming = w;
}
// Phones ask for a sound in parts, and only jump inside it when they get the part they asked for. A copy that can't be read (opaque) goes out whole
async function part(hit, range) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range || ''); if (hit.type === 'opaque' || !m || !(m[1] || m[2])) return hit;
  const b = await hit.blob(), n = b.size, from = m[1] ? +m[1] : Math.max(0, n - m[2]), to = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1, type = 'audio/mpeg';
  if (from >= n || to < from) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
  return new Response(b.slice(from, to + 1, type), { status: 206, headers: { 'Content-Type': type, 'Content-Length': String(to - from + 1), 'Content-Range': 'bytes ' + from + '-' + to + '/' + n, 'Accept-Ranges': 'bytes' } });
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // a chapter of the Bible recording that was saved (src/audio/keep.ts). With ?n=1 it is asked for straight from the site
  if (e.request.method === 'GET' && u.hostname === 'openbible.com' && u.pathname.startsWith('/audio/') && !u.search) return e.respondWith(caches.open('vnext-audio').then(c => c.match(at + '~audio' + u.pathname)).then(r => r ? part(r, e.request.headers.get('range')) : fetch(e.request)));
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // the data and fonts come first: at /v3/ they are inside this worker's own folder
  if (/\/v3\/(data|fonts)\//.test(u.pathname)) e.respondWith((async () => {
    const c = await caches.open(DATA), k = key(u), css = u.pathname.endsWith('.css'); let had = await c.match(k);
    if (!had && !css) { const o = await before(u.href); if (o) { await c.put(k, o.clone()); had = o; } }
    const net = () => fetch(e.request).then(async r => { if (r.ok) await c.put(k, r.clone()); return r; });
    if (!had) return net();
    if (css) e.waitUntil(net().catch(() => {})); // data files never change under the same name; the font list may
    return had;
  })());
  else if (u.href.startsWith(at)) {
    const name = u.pathname.slice(new URL(at).pathname.length);
    // the list of what changed comes from the network when it can be reached, so a new version can be described before it is installed
    if (name === 'whatsnew.json') return e.respondWith(fetch(u.href, { cache: 'no-store' }).then(r => r.ok ? r : Promise.reject()).catch(() => caches.open(SHELL).then(c => c.match(at + name))));
    if (FILES.includes(name)) e.respondWith(caches.open(SHELL).then(c => c.match(at + name)).then(r => r || fetch(e.request)));
    // the app's own address, ./ or any other page in its folder, opens the app, also offline
    else if (e.request.mode === 'navigate' || name === '') e.respondWith(caches.open(SHELL).then(c => c.match(at + ENTRY)).then(r => r || fetch(e.request)).catch(() => fetch(e.request)));
  }
});
