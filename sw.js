// Verbo v3 prototype service worker. Shell is cached on install. Bible data files are cached the first time each book is opened.
const VERSION = 'v3-proto-72-search-words-dates';
const SHELL = 'verbo-v3-shell-' + VERSION;
const DATA_V = 5;
// data files corrected in data versions 4 and 5: a saved copy is fetched again instead of carried over
const CHANGED = /\/data\/(bsb\/\d+|ilx\/\d+|topics\/(v\/)?[^/]+|conc\/(s\/G\d+|f\/[^/]+)|sum\/[ej]|heads|fact|prof|vix|embed)\.json$/;
const DATA = 'verbo-v3-data-v' + DATA_V;
const FILES = ['./', './index.html', './support.js', './whatsnew.json', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/maskable-192.png', './icons/maskable-512.png'];
const BOOKS = ['./data/embed.json', './data/fact.json', './data/vix.json', './data/books/pilgrims-progress.epub', './data/books/confessions.epub', './data/lex/G.json', './data/lex/H.json', './data/lex/GF.json', './data/harmony.json', './data/prof.json', './data/map/base.json', './data/map/anc.json', './data/conc/vmap.json', './data/conc/en-index.json', './data/topics/index.json', './data/heads.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL).then(c => Promise.all(FILES.map(u => fetch(new Request(u, { cache:'reload' })).then(r => { if (!r.ok) throw new Error(u); return c.put(u, r); }))).then(() => caches.open(DATA).then(c => Promise.allSettled(BOOKS.map(u => fetch(new Request(u, { cache:'reload' })).then(r => { if (r.ok) return c.put(u, r); }))))))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(async keys => {
    // keep what the person already saved: copy older data caches into the current one (never over a fresh copy), then drop them
    const cur = await caches.open(DATA);
    for (const k of keys.filter(k => k.startsWith('verbo-v3-data-') && k !== DATA)) { try { const old = await caches.open(k); for (const rq of await old.keys()) { if (!(await cur.match(rq))) { let rs = await old.match(rq); if (CHANGED.test(new URL(rq.url).pathname)) { try { const f = await fetch(new Request(rq.url, { cache:'reload' })); if (f.ok) rs = f; } catch (err) {} } if (rs) await cur.put(rq, rs); } } await caches.delete(k); } catch (err) {} }
    await Promise.all(keys.filter(k => k.startsWith('verbo-v3-shell-') && k !== SHELL).map(k => caches.delete(k)));
  }).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) {
    e.respondWith(caches.open(DATA).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // the list of what changed, and this file, come from the network when it can be reached, so a new version can be described before it is installed
  if (/\/(whatsnew\.json|sw\.js)$/.test(url.pathname)) {
    e.respondWith(fetch(req.url, { cache:'no-store' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(SHELL).then(c => c.put(req, cp)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => { if (r.ok) caches.open(SHELL).then(c => c.put(req, r.clone())); return r; })).catch(() => caches.match('./index.html')));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); else if (e.data && e.data.type === 'version' && e.ports && e.ports[0]) e.ports[0].postMessage({ version: VERSION }); });
