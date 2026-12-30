"""Search in the trial, beside the real live app: the same references, the same counts, the same first results; then the page itself.  VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
dist = Path(site.name) / 'next'; dist.symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); PART = os.environ.get('PART', 'refs,same,page,look,fast').split(','); FAIL = []
# the reference reader on its own, made from the same file as the page's
tmp = Path(tempfile.mkdtemp()); subprocess.run([str(R / 'next/node_modules/.bin/rolldown'), str(R / 'next/src/search/refs.ts'), '--format', 'iife', '--name', 'TR', '--file', str(tmp / 'refs.js')], check=True, capture_output=True)
# the live app's own lists live inside one function, so the page gets a copy of app.js that hands a few of them out
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__t = { readRefs, D, DL, XD, LEX, xdGet, sBibles }; }, 0);\nconst RED = {", 1)

def live(b, ver='BSB'):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: {}, ver: '%s' })); }" % ver)
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady && window.__t'); return c, g
def trial(b, prefs=None, more='', **k):
    c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', **k}); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    if prefs or more: g.add_init_script("if (!localStorage.getItem('vnext-prefs')) { localStorage.setItem('vnext-prefs', %s); %s }" % (json.dumps(json.dumps(prefs or {})), more))
    g.goto(NEXT + '#search'); g.get_by_role('searchbox', name='Search').wait_for(); return c, g

# ---------- what both answer to the same words, when everything is in
LIVE = """async ([q, ver, x]) => { const a = __vbApp, T = __t; if (!a.__one) { a.__one = 1; const f = a.thm.bind(a); a.thm = () => null; } // the live app also lists the themes of another dictionary under Topics
  a.setState(Object.assign({ tab: 'search', query: q, qSet: q, gsSug: false, sScope: 'all', sSort: 'best', sRange: 'all', sVer: null, sVerQ: null }, a.state.ver === ver ? {} : { ver }, x || {}));
  const t0 = Date.now(), rest = ms => new Promise(r => setTimeout(r, ms)); let o, same = 0, was = '';
  for (;;) { await rest(120); const X = a.xRunQ(q), W = a.xSearchLeft(X.ql, X.ref, X.exact), all = X.ql.length < 3 || X.ref || /\\d/.test(q) || T.sBibles(ver).every(v => T.D.books.every(b => T.DL.mem[v + '|' + b[0]])); o = a.xSearch(q);
    const now = JSON.stringify([o.gsScopes.map(c => c.name), all, W.load]); same = now === was && all && !W.load && a._runMemo && !a._qr ? same + 1 : 0; was = now; if (same >= 3 || Date.now() - t0 > 90000) break; }
  const n = {}; o.gsScopes.forEach(c => { const m = c.isChip && /^(.*?) ([\\d,]+)\\+?$/.exec(c.name); if (m) n[m[1]] = +m[2].replace(/,/g, ''); }); const M = a._runMemo.R, al = s => (o['gs_' + s + 'L'] || []);
  return { n, vb: M.vByV, sv: M.sv, fixed: o.gsFixedText || '', best: o.gsBestOn ? o.gsBest.name : '', aka: o.gsAkaOn ? o.gsAka.to : '', bible: al('bible').map(v => v.ref.replace(/ · .*/, '')), heads: al('heads').map(h => h.name), people: (M.people || []).filter(p => p.kind === 'Person').slice(0, 4).map(p => p.name + '|' + p.sub), places: (M.people || []).filter(p => p.kind === 'Place').slice(0, 1).map(p => p.name + '|' + p.sub), topics: al('topics').map(t => t.name + '|' + t.sub), ow: (M.ow || []).slice(0, 4).map(w => w.a + '|' + w.b + '|' + w.c), tl: al('tl').map(r => r.name + '|' + r.sub), br: (M.br || []).map(w => w[0]), marks: al('bible').slice(0, 5).map(v => v.segs.filter(g => g.m).map(g => g.t).join('/')), miss: o.gsMiss, late: Date.now() - t0 > 90000 }; }"""
MINE = """async ([q, ver, x, url, v3]) => { if (!window.__w) { window.__w = new Worker(url, { type: 'module' }); __w.postMessage({ t: 'init', v3 }); window.__n = 0; }
  const n = ++__n, A = await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('no answer to ' + q)), 90000), f = e => { if (e.data.t === 'got' && e.data.A.n === n && !e.data.A.load) { clearTimeout(t); __w.removeEventListener('message', f); ok(e.data.A); } }; __w.addEventListener('message', f); __w.postMessage({ t: 'ask', ask: Object.assign({ n, q, ver, sv: null, range: 'all', sort: 'best', scope: 'all', sug: false }, x || {}) }); });
  const k = {}, r = s => (A.groups.find(g => g.k === s) || { rows: [] }).rows; A.groups.forEach(g => { k[g.name.replace(/ · .*/, '')] = g.n; });
  return { n: k, vb: A.vBy, sv: A.sv, fixed: A.fixed, best: A.best ? A.best.name : '', aka: A.aka ? A.aka.to : '', bible: A.verses.map(v => v.ref.replace(/ · .*/, '')), heads: r('heads').slice(0, 4).map(h => h.name), people: r('people').slice(0, 4).map(p => p.name + '|' + p.sub), places: r('places').slice(0, 1).map(p => p.name + '|' + p.sub), topics: r('topics').slice(0, 4).map(t => t.name + '|' + t.sub), ow: r('ow').slice(0, 4).map(w => w.name + '|' + w.tag + '|' + w.sub), tl: r('tl').slice(0, 8).map(p => p.name + '|' + p.sub), br: A.bridge.map(w => w[0]), marks: A.verses.slice(0, 5).map(v => v.seg.filter(g => g[1]).map(g => g[0]).join('/')), miss: A.miss, names: A.names }; }"""
SAME = [('BSB', w) for w in ('love', 'god so loved', '"my shepherd"', '"in the beginning"', 'the lord is my shepherd', 'faith hope', 'jesus', 'moses', 'john', 'mary', 'jerusalem', 'bethlehem', 'na', 'to be', 'lov', 'shep', 'grace', 'agape', 'ezer', 'tetelestai', 'shalom', 'bereshit', 'G26', 'H7225', '5055', 'anxiety', 'baptism', 'sermon on the mount', 'tabernacle', '30 BC', 'AD 33', '1000 bc', 'elias', 'jeruselem', 'mosses', 'zzzzzz', 'peter', 'dove', 'horeb', 'baker', 'λόγος', 'שלום', 'don’t', "god's", 'berishit', 'hesed', 'logos', 'josue', 'red sea', 'crossing')] + \
       [('KJV', w) for w in ('charity', 'verily verily', '"holy ghost"', 'thee', 'unicorn')] + [('ASD', w) for w in ('pag-ibig', 'asawa', 'dios', '"anak ng dios"', 'sa', 'moises', 'pananampalataya')] + [('ADB', w) for w in ('sinta', 'panginoon', 'pastol')] + \
       [('WEB', w) for w in ('yahweh', 'loving kindness')] + [('CEB', w) for w in ('gugma', 'ginoo', 'jesus')] + [('ILO', w) for w in ('ayat', 'apo')] + [('HIL', w) for w in ('gugma', 'ginoo')]
LISTS = [('BSB', 'love', {'scope': 'bible', 'sort': 'order'}), ('BSB', 'love', {'scope': 'bible', 'sort': 'best'}), ('BSB', 'love', {'scope': 'bible', 'range': 'gosp', 'sort': 'order'}), ('BSB', 'king', {'scope': 'bible', 'range': 'b18'}), ('BSB', 'faith hope', {'scope': 'bible'}), ('BSB', 'in the beginning god', {'scope': 'bible'}), ('BSB', 'spirit', {'scope': 'bible', 'sv': 'KJV'}), ('ASD', 'diyos', {'scope': 'bible', 'range': 'paul', 'sort': 'order'})]

def refs(b):
    names = ['Gen', 'genesis', 'Ex', 'lev', 'Num', 'Dt', 'deut', 'josh', 'jdg', 'judges', 'ruth', '1 sam', '2sam', 'I Samuel', 'II Kings', '1kgs', '2 chr', 'first chronicles', '2nd chronicles', 'ezr', 'neh', 'esth', 'job', 'ps', 'psalm', 'Psalms', 'psa.', 'prov', 'eccl', 'song of songs', 'song of solomon', 'sos', 'cant.', 'isa', 'jer', 'lam', 'ezek', 'dan', 'hos', 'joel', 'amos', 'obad', 'jonah', 'mic', 'nah', 'hab', 'zeph', 'hag', 'zech', 'mal', 'mt', 'mk', 'lk', 'jn', 'Jno.', 'acts', 'rom', '1 cor', '2 corinthians', 'gal', 'eph', 'phil', 'col', '1 thess', '2 thes', '1 tim', '2tim', 'titus', 'phlm', 'philemon', 'heb', 'jas', '1 pet', '2 peter', '1 jn', 'I John', '1st john', '3 jn', 'jude', 'rev', 'apocalypse', 'revelations',
             'Mga Awit', 'Awit', 'Kawikaan', 'Mateo', 'Marcos', 'Lucas', 'Juan', 'Mga Gawa', 'Roma', '1 Corinto', 'Pahayag', 'Santiago', '1 Pedro', 'Exodo', 'Mga Hukom', 'Mga Salmo', 'Salmo', 'Mga Panultihon', 'Buhat', 'Uk-ukom', 'Hukom', 'Hulubaton', 'Manugwali', 'Dagiti Salmo', 'Ar-ari', 'Kanta', 'Bugna', 'Mga Bilang', 'Taga-Roma', 'Mga Taga-Efeso', 'Efeso', 'Hebreo', 'Tito', 'Judas',
             'bereshit', 'tehillim', 'shemot', 'Yeshayahu', 'mishlei', 'genisis', 'mathew', 'phillipians', 'colosians', 'galations', 'habbakuk', 'isiah', 'levitcus', 'thessalonians', 'zecheriah', 'ecclesiasties']
    forms = ['%s 1:1', '%s 3', '%s1.2', '%s 1 3-5']; odd = ['', ' ', '3:16', 'john', 'Jn3.16', 'jn 3:16', 'JN 3 16', 'John 3v16', 'John iii. 16', 'John ch. 3 ver. 16', 'john chapter 3 verse 16', 'I John 4:8', '1st John 4:8', 'John 3:16-18', 'John 3:16–18', 'John 3:16—4:2', 'John 3:16,18', 'John 3:16, 18-20', 'John 3:16; 4:2', 'John 3:16; Rom 8:28', 'John 3:16, Rom 8:28', 'rom 8 28', 'Rom. viii. 28', 'jude 5', 'jude 1:5', 'jude 30', 'obadiah 3-5', 'philemon 6', 'John 99', 'John 3:99', 'John 0', 'John 3:0', 'Psalm 119:176', 'Psalm 119:177', 'Psalm 151', 'Ps 23', 'john 3:18-16', 'john 5-3', 'gen 1-3', 'gen 1:1-2:3', 'gen 50-60', '“For God so loved the world” — John 3:16', 'For God so loved the world, that he gave (John 3:16 NIV)', 'John 3:16 (BSB)', 'John 3:16 KJV', '[Rom 8:28 ESV]', 'John\u00a03:16', 'John\u200b 3:16', 'John 3:16\nRomans 8:28', 'And we know that God works all things together for the good of those who love Him Romans 8:28',
           'song 2:1', 'songs 2', '2 john 6', 'iii john 4', 'third john 4', 'second kings 5', '4 kings 5', '3kgs 8', '1par 4:9', 'love', 'faith 3', 'abc 3:16', '1 2 3', 'mark', 'mark iv', 'acts ii 38', 'i cor xiii', 'i corinthians 13:4-7', 'psalm xxiii', 'ex 20:3 - 17', 'john 3 : 16', 'john 3. 16', 'john.3.16', 'john 3:16a', 'john 3:16ff', 'john 3:16 and 17', 'john three', 'the book of john 3', 'G26', 'H7225', '30 BC', 'is 53', 'am 5:24', 'ho 6', 'ob 1', 'the 3', 'to 3', 'mic 6:8;', ';;', 'jn', 'jn 21:25', 'jn 21:26', 'jn 22', 'constructor 3', '__proto__ 1:1', 'toString 2', 'john 3:16-', 'john 3-', '-john 3', '*john 3:16*', '• john 3:16', 'John 3:16, 1 John 4:8', 'gen 1:1, ex 2:2, lev 3:3', 'sabbath 7', 'shmitah 7', 'john 1000', 'john 3:1000', 'j 3:16', '1john4:8', '1 jn4.8', '2nd tim 3:16', 'ps119 105', 'ps. 119. 105', 'psalms 119 105 - 112', 'revelation 22:21', 'rev 22:22', 'Lk 24:13–35', 'Mt5–7', 'eph.2.8-9', 'ACTS 2', 'Zc 4:6', 'zech4:6,7', 'joh 1', 'jhn1', 'jo 1', 'jos 1:8', 'jam 1', 'ti 2', 'phm 1:6', 'heb 11 1', 'Song of Songs 8:7', 'of 3', 'mga 3']
    q = odd + [f % n for n in names for f in forms] + [n.upper() + ' 2:3-4' for n in names]; c, g = live(b); g.wait_for_function("!!__t.xdGet('data/conc/vmap.json')")
    L = g.evaluate("l => l.map(q => { const r = __t.readRefs(q), i = b => __t.D.books.findIndex(x => x[0] === b); return { refs: r.refs.map(x => [i(x.book), x.ch, x.v ?? null, x.ch2 ?? null, x.v2 ?? null]), err: r.err, last: r.last ?? null }; })", q)
    g.evaluate((tmp / 'refs.js').read_text() + ';window.TR = TR'); M = g.evaluate("l => l.map(q => { const r = TR.readRefs(q, __t.xdGet('data/conc/vmap.json')); return { refs: r.refs.map(x => [x.b, x.c, x.v ?? null, x.c2 ?? null, x.v2 ?? null]), err: r.err, last: r.last ?? null }; })", q); c.close()
    bad = [(x, y, z) for x, y, z in zip(q, L, M) if y != z]; assert not bad, (len(bad), bad[:8]); print(f'ok references: {len(q)} inputs read the same, {sum(1 for x in L if x["refs"])} are passages, {sum(1 for x in L if x["err"])} give a reason', flush=True)

def same(b):
    W = '/next/assets/' + next(p.name for p in (R / 'next/dist/assets').glob('worker-*.js')); c, g = live(b); t, h = trial(b); n = verses = 0; only = os.environ.get('Q')
    def pair(ver, q, x):
        lx = {'sScope': 'bible', 'sSort': x.get('sort', 'best'), 'sRange': x.get('range', 'all'), **({'sVer': x['sv'], 'sVerQ': q} if 'sv' in x else {})} if x else None
        return g.evaluate(LIVE, [q, ver, lx]), h.evaluate(MINE, [q, ver, x or None, W, URL])
    for ver, q, x in [(v, w, {}) for v, w in SAME] + LISTS:
        if only and only != q: continue
        L, M = pair(ver, q, x); bad = []
        if L['late']: bad.append('the live app did not finish')
        if M['names']: bad.append(M['names'])
        for k in ('Timeline', 'Bible', 'People', 'Places', 'Events', 'Topics', 'Original words', 'Headings', 'Notes'):
            if L['n'].get(k, 0) != M['n'].get(k, 0) and not (x and k != 'Bible'): bad.append((k, L['n'].get(k, 0), M['n'].get(k, 0)))
        if not L['fixed'] and {k: v for k, v in L['vb'].items() if v} != {k: v for k, v in M['vb'].items() if v}: bad.append(('versions', L['vb'], M['vb']))
        for k in ('sv', 'fixed', 'best', 'aka', 'bible', 'marks', 'br') + (() if x else ('heads', 'people', 'places', 'topics', 'ow', 'tl')):
            if L[k] != M[k] and not (k == 'best' and L['fixed']): bad.append((k, L[k][:4] if isinstance(L[k], list) else L[k], M[k][:4] if isinstance(M[k], list) else M[k]))
        n += 1; verses += L['n'].get('Bible', 0)
        if bad: FAIL.append((ver, q, x, bad)); print('  not the same:', ver, repr(q), x, bad, flush=True)
    c.close(); t.close(); print(f'{"ok" if not FAIL else "NOT ok"} {n} searches compared, {n - len(FAIL)} the same, {verses} verses found', flush=True)

with sync_playwright() as pw:
    b = launch(pw)
    for f in PART:
        if f in globals(): globals()[f](b)
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
    assert not csp_hits, csp_hits[:4]
assert not FAIL, len(FAIL)
print('ALL OK', flush=True); os._exit(0)
