// Verbo v3 service worker. The app itself and its fonts are cached on install, so it opens with no internet.
// After that it saves the core data, the Berean Standard Bible and the commentaries in the background (warm), and every other data file the first time it is opened.
const VERSION = 'v3-proto-166-things';
const SHELL = 'verbo-v3-shell-' + VERSION;
const DATA_V = 5;
// data files corrected in data versions 4 and 5: a saved copy is fetched again instead of carried over
const CHANGED = /\/data\/(bsb\/\d+|ilx\/\d+|topics\/(v\/)?[^/]+|conc\/(s\/G\d+|f\/[^/]+)|sum\/[ej]|heads|fact|prof|vix|embed)\.json$/;
const DATA = 'verbo-v3-data-v' + DATA_V;
const FILES = ['./', './index.html', './support.js', './whatsnew.json', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/maskable-192.png', './icons/maskable-512.png'];
const FONTS = ['./fonts/fonts.css', './fonts/atkinson-hyperlegible-latin-16709f93.woff2', './fonts/atkinson-hyperlegible-latin-d4c6b24c.woff2', './fonts/atkinson-hyperlegible-latin-ext-0fa996f6.woff2', './fonts/atkinson-hyperlegible-latin-ext-98740c23.woff2', './fonts/inter-greek-e883ad4b.woff2', './fonts/inter-greek-ext-f8c7cf72.woff2', './fonts/inter-latin-988aaad3.woff2', './fonts/inter-latin-ext-267d5ef5.woff2', './fonts/literata-greek-ecaac8a2.woff2', './fonts/literata-greek-ext-e81feed5.woff2', './fonts/literata-latin-87bf0650.woff2', './fonts/literata-latin-ext-a94ca91a.woff2', './fonts/lora-latin-ba465564.woff2', './fonts/lora-latin-ext-b74390d4.woff2'];
// saved in the background after install, so reading works offline from the start
const WARM = [].concat(...['bsb', 'mh', 'scofield', 'xref'].map(d => Array.from({ length: 66 }, (x, i) => './data/' + d + '/' + i + '.json')));
const PICS = [].concat([57, 79, 671, 810, 831, 896, 912, 985, 1524, 1576, 1661, 1696, 1701, 1744, 1798, 1924, 2094, 2106, 2193, 2274, 2304, 2342].map(i => './data/people/' + i + '.jpg'), [57, 79, 671, 810, 831, 896, 912, 985, 1576, 1661, 1696, 1701, 1744, 1798, 1924, 2094, 2106, 2193, 2274, 2304, 2342].map(i => './data/people/h' + i + '.jpg'), ["09-12", "13-10", "12-07", "13-12", "17-03", "17-02", "17-04", "04-08", "05-05", "05-08", "03-08", "03-04", "03-12", "03-16", "24-07", "23-05", "37-09", "38-04", "41-08", "39-08", "38-09", "19-11", "19-03", "19-04", "08-08", "08-01", "08-12", "46-02", "46-07", "46-10", "19-15", "19-14"].map(f => './data/story/' + f + '.jpg'));
const BOOKS = ['./data/embed.json', './data/fact.json', './data/vix.json', './data/books/pilgrims-progress.epub', './data/books/confessions.epub', './data/lex/G.json', './data/lex/H.json', './data/lex/GF.json', './data/harmony.json', './data/prof.json', './data/eas.json', './data/map/base2.json', './data/things.json', './data/things/sheet0.webp', './data/things/sheet1.webp', './data/things/sheet2.webp', './data/things/sheet3.webp', './data/map/atlas.json', './data/map/thumbs/ane-2.jpg', './data/map/thumbs/abraham-2.jpg', './data/map/thumbs/jacob-2.jpg', './data/map/thumbs/exodus-2.jpg', './data/map/thumbs/conquest-2.jpg', './data/map/thumbs/tribes-2.jpg', './data/map/thumbs/judges-2.jpg', './data/map/thumbs/david-2.jpg', './data/map/thumbs/solomon-2.jpg', './data/map/thumbs/divided-2.jpg', './data/map/thumbs/prophets-2.jpg', './data/map/thumbs/empires-2.jpg', './data/map/thumbs/return-2.jpg', './data/map/thumbs/jerusalem_ot-2.jpg', './data/map/thumbs/israel_nt-2.jpg', './data/map/thumbs/galilee-2.jpg', './data/map/thumbs/jerusalem_nt-2.jpg', './data/map/thumbs/church-2.jpg', './data/map/thumbs/paul1-2.jpg', './data/map/thumbs/paul2-2.jpg', './data/map/thumbs/paul3-2.jpg', './data/map/thumbs/rome-2.jpg', './data/map/thumbs/churches-2.jpg', './data/map/thumbs/library-2.jpg', './data/map/anc.json', './data/map/places.json', './data/map/terrain/index2.json', './data/map/terrain/r0b.jpg', './data/map/terrain/r1.jpg', './data/map/now.json', './data/conc/vmap.json', './data/conc/en-index.json', './data/topics/index.json', './data/heads.json'].concat(PICS);
// a copy that went through a redirect can't be served for a page on iPhone, so keep the body without the redirect
const plain = r => r.redirected ? r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers })) : Promise.resolve(r);
const save = (cache, u) => fetch(new Request(u, { cache:'reload' })).then(r => r.ok ? plain(r).then(x => cache.put(u, x)) : null);
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL).then(c => Promise.all(FILES.map(u => fetch(new Request(u, { cache:'reload' })).then(r => { if (!r.ok) throw new Error(u); return plain(r).then(x => c.put(u, x)); }))).then(() => Promise.allSettled(FONTS.map(u => save(c, u)))))); });
// the data files: the ones already saved stay; the missing ones are fetched a few at a time
let warming = null;
// tell open pages how much is saved, so they can show when the app is ready to use offline
const tell = m => self.clients.matchAll({ includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage(m))).catch(() => {});
// a file counts as saved only once it is really in the offline copy; a missing file (404), a failed download or a failed save is counted under its group, so the app can say what is missing
function warm(){ if (warming) return warming; warming = caches.open(DATA).then(async c => { const list = BOOKS.concat(WARM), n = list.length; let done = 0, last = 0; const fails = {}; const miss = u => { const m = /\/data\/(bsb|mh|scofield|xref)\//.exec(u); const g = m ? m[1] : 'core'; fails[g] = (fails[g] || 0) + 1; };
  for (let i = 0; i < n; i += 6) { const r = await Promise.allSettled(list.slice(i, i + 6).map(async u => { if (await c.match(u)) return true; try { const r = await fetch(new Request(u, { cache:'reload' })); if (r.ok) { await c.put(u, await plain(r)); if (await c.match(u)) return true; } } catch (err) {} miss(u); return false; })); done += r.filter(x => x.status === 'fulfilled' && x.value).length; if (Date.now() - last > 700) { last = Date.now(); tell({ type: 'warm', done: done, total: n }); } }
  tell({ type: 'warm', done: done, total: n, end: true, miss: fails }); }).catch(() => {}).then(() => { warming = null; }); return warming; }
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(async keys => {
    // keep what the person already saved: copy older data caches into the current one (never over a fresh copy), then drop them
    const cur = await caches.open(DATA);
    for (const k of keys.filter(k => k.startsWith('verbo-v3-data-') && k !== DATA)) { try { const old = await caches.open(k); for (const rq of await old.keys()) { if (!(await cur.match(rq))) { let rs = await old.match(rq); if (CHANGED.test(new URL(rq.url).pathname)) { try { const f = await fetch(new Request(rq.url, { cache:'reload' })); if (f.ok) rs = f; } catch (err) {} } if (rs) await cur.put(rq, rs); } } await caches.delete(k); } catch (err) {} }
    await Promise.all(keys.filter(k => k.startsWith('verbo-v3-shell-') && k !== SHELL).map(k => caches.delete(k)));
  }).then(() => self.clients.claim()).then(() => { warm(); }));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Bible audio: a chapter saved with Download chapter in focus mode (a locked copy) plays from here, so it works offline; otherwise it streams as usual
  if (url.hostname === 'openbible.com' && url.pathname.indexOf('/audio/') === 0) { e.respondWith(caches.open('verbo-audio-opq').then(c => c.match(url.origin + url.pathname)).then(hit => hit || fetch(req)).catch(() => fetch(req))); return; }
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/data/')) {
    e.respondWith(caches.open(DATA).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  // the list of what changed, and this file, come from the network when it can be reached, so a new version can be described before it is installed
  if (/\/(whatsnew\.json|sw\.js)$/.test(url.pathname)) {
    e.respondWith(fetch(req.url, { cache:'no-store' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(SHELL).then(c => c.put(req, cp)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  // opening the app: the saved copy first, so it starts with no internet
  if (req.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(hit => hit || fetch(req)).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(SHELL).then(c => plain(cp).then(x => c.put(req, x))); } return r; })).catch(() => Response.error()));
});

self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); else if (e.data && e.data.type === 'warm') e.waitUntil(warm()); else if (e.data && e.data.type === 'version' && e.ports && e.ports[0]) e.ports[0].postMessage({ version: VERSION }); });
