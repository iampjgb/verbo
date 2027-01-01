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
  return { n, vb: M.vByV, sv: M.sv, fixed: o.gsFixedText || '', best: o.gsBestOn ? o.gsBest.name : '', aka: o.gsAkaOn ? o.gsAka.to : '', bible: al('bible').map(v => v.ref.replace(/ · .*/, '')), heads: al('heads').map(h => h.name), people: (M.people || []).filter(p => p.kind === 'Person').slice(0, 4).map(p => p.name + '|' + p.sub), places: (M.people || []).filter(p => p.kind === 'Place').slice(0, 1).map(p => p.name + '|' + p.sub), maps: (M.maps || []).slice(0, 60).map(m => m.id + '|' + m.name + '|' + m.kind + '|' + m.sub), topics: al('topics').map(t => t.name + '|' + t.sub), ow: (M.ow || []).slice(0, 4).map(w => w.a + '|' + w.b + '|' + w.c), tl: al('tl').map(r => r.name + '|' + r.sub), br: (M.br || []).map(w => w[0]), marks: al('bible').slice(0, 5).map(v => v.segs.filter(g => g.m).map(g => g.t).join('/')), miss: o.gsMiss, late: Date.now() - t0 > 90000 }; }"""
MINE = """async ([q, ver, x, url, v3]) => { if (!window.__w) { window.__w = new Worker(url, { type: 'module' }); __w.postMessage({ t: 'init', v3 }); window.__n = 0; }
  const n = ++__n, A = await new Promise((ok, no) => { const t = setTimeout(() => no(new Error('no answer to ' + q)), 90000), f = e => { if (e.data.t === 'got' && e.data.A.n === n && !e.data.A.load) { clearTimeout(t); __w.removeEventListener('message', f); ok(e.data.A); } }; __w.addEventListener('message', f); __w.postMessage({ t: 'ask', ask: Object.assign({ n, q, ver, sv: null, range: 'all', sort: 'best', scope: 'all', sug: false }, x || {}) }); });
  const k = {}, r = s => (A.groups.find(g => g.k === s) || { rows: [] }).rows; A.groups.forEach(g => { k[g.name.replace(/ · .*/, '')] = g.n; });
  return { n: k, vb: A.vBy, sv: A.sv, fixed: A.fixed, best: A.best ? A.best.name : '', aka: A.aka ? A.aka.to : '', bible: A.verses.map(v => v.ref.replace(/ · .*/, '')), heads: r('heads').slice(0, 4).map(h => h.name), people: r('people').slice(0, 4).map(p => p.name + '|' + p.sub), places: r('places').slice(0, 1).map(p => p.name + '|' + p.sub), maps: r('maps').map(m => m.id.slice(1) + '|' + m.name + '|' + m.tag + '|' + m.sub), topics: r('topics').slice(0, 4).map(t => t.name + '|' + t.sub), ow: r('ow').slice(0, 4).map(w => w.name + '|' + w.tag + '|' + w.sub), tl: r('tl').slice(0, 8).map(p => p.name + '|' + p.sub), br: A.bridge.map(w => w[0]), marks: A.verses.slice(0, 5).map(v => v.seg.filter(g => g[1]).map(g => g[0]).join('/')), miss: A.miss, names: A.names }; }"""
SAME = [('BSB', w) for w in ('passover', 'nisan', 'aleph', 'denarius', '40', 'about ruth', 'cubit', 'hanukkah', 'lentil', 'gematria', 'sabbath', 'love', 'god so loved', '"my shepherd"', '"in the beginning"', 'the lord is my shepherd', 'faith hope', 'jesus', 'moses', 'john', 'mary', 'jerusalem', 'bethlehem', 'na', 'to be', 'lov', 'shep', 'grace', 'agape', 'ezer', 'tetelestai', 'shalom', 'bereshit', 'G26', 'H7225', '5055', 'anxiety', 'baptism', 'sermon on the mount', 'tabernacle', '30 BC', 'AD 33', '1000 bc', 'elias', 'jeruselem', 'mosses', 'zzzzzz', 'peter', 'dove', 'horeb', 'baker', 'λόγος', 'שלום', 'don’t', "god's", 'berishit', 'hesed', 'logos', 'josue', 'red sea', 'crossing', 'ephesus', 'abraham', 'paul', 'acts 13')] + \
       [('KJV', w) for w in ('charity', 'verily verily', '"holy ghost"', 'thee', 'unicorn')] + [('ADB', w) for w in ('sinta', 'panginoon', 'anghel')] + [('ASD', w) for w in ('pag-ibig', 'asawa', 'dios', '"anak ng dios"', 'sa', 'moises', 'pananampalataya')] + \
       [('WEB', w) for w in ('yahweh', 'loving kindness')] + [('CEB', w) for w in ('gugma', 'ginoo', 'jesus')] + [('ILO', w) for w in ('ayat', 'apo')] + [('HIL', w) for w in ('gugma', 'ginoo')]
LISTS = [('BSB', 'love', {'scope': 'bible', 'sort': 'order'}), ('BSB', 'love', {'scope': 'bible', 'sort': 'best'}), ('BSB', 'love', {'scope': 'bible', 'range': 'gosp', 'sort': 'order'}), ('BSB', 'king', {'scope': 'bible', 'range': 'b18'}), ('BSB', 'faith hope', {'scope': 'bible'}), ('BSB', 'in the beginning god', {'scope': 'bible'}), ('BSB', 'spirit', {'scope': 'bible', 'sv': 'KJV'}), ('ASD', 'diyos', {'scope': 'bible', 'range': 'paul', 'sort': 'order'})]

def refs(b):
    names = ['Gen', 'genesis', 'Ex', 'lev', 'Num', 'Dt', 'deut', 'josh', 'jdg', 'judges', 'ruth', '1 sam', '2sam', 'I Samuel', 'II Kings', '1kgs', '2 chr', 'first chronicles', '2nd chronicles', 'ezr', 'neh', 'esth', 'job', 'ps', 'psalm', 'Psalms', 'psa.', 'prov', 'eccl', 'song of songs', 'song of solomon', 'sos', 'cant.', 'isa', 'jer', 'lam', 'ezek', 'dan', 'hos', 'joel', 'amos', 'obad', 'jonah', 'mic', 'nah', 'hab', 'zeph', 'hag', 'zech', 'mal', 'mt', 'mk', 'lk', 'jn', 'Jno.', 'acts', 'rom', '1 cor', '2 corinthians', 'gal', 'eph', 'phil', 'col', '1 thess', '2 thes', '1 tim', '2tim', 'titus', 'phlm', 'philemon', 'heb', 'jas', '1 pet', '2 peter', '1 jn', 'I John', '1st john', '3 jn', 'jude', 'rev', 'apocalypse', 'revelations',
             'Mga Awit', 'Awit', 'Kawikaan', 'Mateo', 'Marcos', 'Lucas', 'Juan', 'Mga Gawa', 'Roma', '1 Corinto', 'Pahayag', 'Santiago', '1 Pedro', 'Exodo', 'Mga Hukom', 'Mga Salmo', 'Salmo', 'Mga Panultihon', 'Buhat', 'Uk-ukom', 'Hukom', 'Hulubaton', 'Manugwali', 'Dagiti Salmo', 'Ar-ari', 'Kanta', 'Bugna', 'Mga Bilang', 'Taga-Roma', 'Mga Taga-Efeso', 'Efeso', 'Hebreo', 'Tito', 'Judas',
             'bereshit', 'tehillim', 'shemot', 'Yeshayahu', 'mishlei', 'genisis', 'mathew', 'phillipians', 'colosians', 'galations', 'habbakuk', 'isiah', 'levitcus', 'thessalonians', 'zecheriah', 'ecclesiasties']
    forms = ['%s 1:1', '%s 3', '%s1.2', '%s 1 3-5']; odd = ['', ' ', '3:16', 'john', 'Jn3.16', 'jn 3:16', 'JN 3 16', 'John 3v16', 'John iii. 16', 'John ch. 3 ver. 16', 'john chapter 3 verse 16', 'I John 4:8', '1st John 4:8', 'John 3:16-18', 'John 3:16–18', 'John 3:16—4:2', 'John 3:16,18', 'John 3:16, 18-20', 'John 3:16; 4:2', 'John 3:16; Rom 8:28', 'John 3:16, Rom 8:28', 'rom 8 28', 'Rom. viii. 28', 'jude 5', 'jude 1:5', 'jude 30', 'obadiah 3-5', 'philemon 6', 'John 99', 'John 3:99', 'John 0', 'John 3:0', 'Psalm 119:176', 'Psalm 119:177', 'Psalm 151', 'Ps 23', 'john 3:18-16', 'john 5-3', 'gen 1-3', 'gen 1:1-2:3', 'gen 50-60', '“For God so loved the world” — John 3:16', 'For God so loved the world, that he gave (John 3:16 NIV)', 'John 3:16 (BSB)', 'John 3:16 KJV', '[Rom 8:28 ESV]', 'John\u00a03:16', 'John\u200b 3:16', 'John 3:16\nRomans 8:28', 'And we know that God works all things together for the good of those who love Him Romans 8:28',
           'song 2:1', 'songs 2', '2 john 6', 'iii john 4', 'third john 4', 'second kings 5', '4 kings 5', '3kgs 8', '1par 4:9', 'love', 'faith 3', 'abc 3:16', '1 2 3', 'mark', 'mark iv', 'acts ii 38', 'i cor xiii', 'i corinthians 13:4-7', 'psalm xxiii', 'ex 20:3 - 17', 'john 3 : 16', 'john 3. 16', 'john.3.16', 'john 3:16a', 'john 3:16ff', 'john 3:16 and 17', 'john three', 'the book of john 3', 'G26', 'H7225', '30 BC', 'is 53', 'am 5:24', 'ho 6', 'ob 1', 'the 3', 'to 3', 'mic 6:8;', ';;', 'jn', 'jn 21:25', 'jn 21:26', 'jn 22', '__proto__ 1:1', 'toString 2', 'john 3:16-', 'john 3-', '-john 3', '*john 3:16*', '• john 3:16', 'John 3:16, 1 John 4:8', 'gen 1:1, ex 2:2, lev 3:3', 'sabbath 7', 'shmitah 7', 'john 1000', 'john 3:1000', 'j 3:16', '1john4:8', '1 jn4.8', '2nd tim 3:16', 'ps119 105', 'ps. 119. 105', 'psalms 119 105 - 112', 'revelation 22:21', 'rev 22:22', 'Lk 24:13–35', 'Mt5–7', 'eph.2.8-9', 'ACTS 2', 'Zc 4:6', 'zech4:6,7', 'joh 1', 'jhn1', 'jo 1', 'jos 1:8', 'jam 1', 'ti 2', 'phm 1:6', 'heb 11 1', 'Song of Songs 8:7', 'of 3', 'mga 3']
    q = odd + [f % n for n in names for f in forms] + [n.upper() + ' 2:3-4' for n in names]; c, g = live(b); g.wait_for_function("!!__t.xdGet('data/conc/vmap.json')")
    L = g.evaluate("l => l.map(q => { const r = __t.readRefs(q), i = b => __t.D.books.findIndex(x => x[0] === b); return { refs: r.refs.map(x => [i(x.book), x.ch, x.v ?? null, x.ch2 ?? null, x.v2 ?? null]), err: r.err, last: r.last ?? null }; })", q)
    g.evaluate((tmp / 'refs.js').read_text() + ';window.TR = TR'); M = g.evaluate("l => l.map(q => { const r = TR.readRefs(q, __t.xdGet('data/conc/vmap.json')); return { refs: r.refs.map(x => [x.b, x.c, x.v ?? null, x.c2 ?? null, x.v2 ?? null]), err: r.err, last: r.last ?? null }; })", q); c.close()
    bad = [(x, y, z) for x, y, z in zip(q, L, M) if y != z]; assert not bad, (len(bad), bad[:8]); print(f'ok references: {len(q)} inputs read the same, {sum(1 for x in L if x["refs"])} are passages, {sum(1 for x in L if x["err"])} give a reason', flush=True)

def same(b):
    W = '/next/assets/' + next(p.name for p in (R / 'next/dist/assets').glob('worker-*.js')); c, g = live(b); t, h = trial(b); n = verses = other = 0; only = os.environ.get('Q')
    def pair(ver, q, x):
        lx = {'sScope': 'bible', 'sSort': x.get('sort', 'best'), 'sRange': x.get('range', 'all'), **({'sVer': x['sv'], 'sVerQ': q} if 'sv' in x else {})} if x else None
        return g.evaluate(LIVE, [q, ver, lx]), h.evaluate(MINE, [q, ver, x or None, W, URL])
    for ver, q, x in [(v, w, {}) for v, w in SAME] + LISTS:
        if only and only != q: continue
        L, M = pair(ver, q, x); bad = []
        if L['late']: bad.append('the live app did not finish')
        if M['names']: bad.append(M['names'])
        for k in ('Timeline', 'Bible', 'People', 'Places', 'Maps and journeys', 'Things', 'Events', 'Topics', 'Original words', 'Trivia', 'Headings', 'KJV words', 'Commentary', 'Menus and tools', 'Reference', 'Notes'):
            if L['n'].get(k, 0) != M['n'].get(k, 0) and not (x and k != 'Bible'): bad.append((k, L['n'].get(k, 0), M['n'].get(k, 0)))
        # the live app also counts in Bibles that were read earlier, so only those the trial searched are compared
        if not L['fixed'] and {k: L['vb'].get(k, 0) for k in M['vb']} != M['vb']: bad.append(('versions', L['vb'], M['vb']))
        for k in ('sv', 'fixed', 'best', 'aka', 'bible', 'marks', 'br') + (() if x else ('heads', 'people', 'places', 'maps', 'topics', 'ow', 'tl')):
            if L[k] != M[k] and not (k == 'best' and L['fixed']): bad.append((k, L[k][:4] if isinstance(L[k], list) else L[k], M[k][:4] if isinstance(M[k], list) else M[k]))
        n += 1; verses += L['n'].get('Bible', 0)
        if bad: FAIL.append((ver, q, x, bad)); print('  not the same:', ver, repr(q), x, bad, flush=True)
    c.close(); t.close(); print(f'{"ok" if not FAIL else "NOT ok"} {n} searches compared, {n - len(FAIL) - other} the same, {other} explained above, {verses} verses found', flush=True)

AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text(); SHOTS = os.environ.get('SHOTS')
def ready(h, q): h.wait_for_function("q => document.querySelector('input[type=search]').value === q && /result|Go to|No results/.test(document.querySelector('header [role=status]').textContent)", arg=q, timeout=60000)
def put(h, q): h.get_by_role('searchbox').fill(q); ready(h, q); h.keyboard.press('Enter'); h.wait_for_timeout(150)
def saved(h): return h.evaluate("JSON.parse(localStorage.getItem('vnext-search') || '{\"list\":[]}').list")
HL = "localStorage.setItem('vnext-hl', JSON.stringify({ 'John 3:16': 'gold', 'Psalms 23:1': 'blue' }));"
NOTE = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onupgradeneeded = () => { q.result.createObjectStore('notes', { keyPath: 'id' }); q.result.createObjectStore('files'); }; q.onsuccess = () => { const t = q.result.transaction('notes', 'readwrite'), n = { id: 'n1', title: 'A quiet zebra', body: 'the shepherd leads', html: '<p>the shepherd leads</p><figure class=\"ndraw nink\" data-say=\"written giraffe\"></figure>', ref: 'John 3:16', kind: 'note', createdAt: 1790000000000, updatedAt: 1790000000000 }; t.objectStore('notes').put({ id: 'n1', n, base: 0 }); t.oncomplete = () => { q.result.close(); r(); }; }; })"

def page(b):
    t, h = trial(b, more=HL); assert h.evaluate("document.activeElement.type") == 'search' and h.evaluate("parseFloat(getComputedStyle(document.activeElement).fontSize)") >= 16
    h.evaluate(NOTE); h.reload(); h.get_by_role('searchbox').wait_for()
    h.get_by_text('From John 1').wait_for(); assert h.get_by_role('button', name='John the Baptist').count(); print('ok empty page with ideas from the chapter', flush=True)
    # typing, the list under the box, opening something, and the way back
    h.get_by_role('searchbox').click(); h.keyboard.type('moses', delay=30); sug = h.get_by_role('group', name='Suggestions'); sug.wait_for(timeout=60000); ready(h, 'moses'); sug.get_by_role('button', name=re.compile('^Moses.*Person')).wait_for(); assert re.search('Bible · BSB.*819', sug.inner_text(), re.S)
    h.keyboard.press('ArrowDown'); assert h.evaluate("!!document.activeElement.closest('#sr-sug')"); h.keyboard.press('ArrowUp'); assert h.evaluate("document.activeElement.type") == 'search'
    sug.get_by_role('button', name=re.compile('^See all results')).click(); sug.wait_for(state='detached'); h.get_by_role('region', name='Best match').get_by_text('774 verses').wait_for(); assert [r['q'] for r in saved(h)] == ['moses']
    B = h.get_by_role('region', name='Best match'); B.get_by_role('button', name=re.compile('^Family · [1-9]')).click(); h.locator('dialog.sheet [aria-pressed=true]', has_text='Family').wait_for(); h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached')
    h.get_by_role('button', name='Open profile').click(); h.locator('dialog.sheet').wait_for(); assert saved(h)[0]['t'] == 'Person' and saved(h)[0]['o']['at'] == {'kind': 'person', 'id': saved(h)[0]['o']['at']['id']}; h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached')
    # one kind at a time, and the Bible's own choices
    h.get_by_role('button', name='Bible 819').click(); h.get_by_role('button', name=re.compile('^Books: All books')).click(); d = h.locator('dialog.sheet'); d.get_by_role('button', name=re.compile('^Law')).first.wait_for(); d.get_by_role('button', name='Books in Gospels').click(); d.get_by_role('button', name=re.compile('^John')).click(); d.wait_for(state='detached'); h.get_by_role('button', name='Books: John. Change').wait_for(); h.wait_for_timeout(400)
    v = h.locator('section[aria-label=Bible] button.flex-col'); assert v.count() == 12 and all(x.startswith('John ') for x in v.all_inner_texts()), v.count()
    h.get_by_role('button', name='Books: John. Change').click(); h.locator('dialog.sheet').get_by_role('button', name=re.compile('All of the New Testament')).click(); h.get_by_role('button', name='Books: New Testament. Change').wait_for()
    h.get_by_role('button', name=re.compile('^Order')).click(); h.locator('dialog.sheet').get_by_role('button', name=re.compile('^Bible order')).click(); h.wait_for_timeout(500); assert v.first.inner_text().startswith('Matthew 8:4')
    h.get_by_role('button', name=re.compile('^Bible version')).click(); h.locator('dialog.sheet').get_by_role('button', name=re.compile('World English Bible')).click(); h.get_by_role('button', name=re.compile('^Bible version: WEB, [1-9]')).wait_for(timeout=60000); h.wait_for_function("/result/.test(document.querySelector('header [role=status]').textContent)", timeout=60000); h.wait_for_timeout(300); assert v.first.inner_text().startswith('Matthew'); assert 'WEB' in v.first.inner_text(); print('ok parts, books, order and another Bible', flush=True)
    v.nth(3).scroll_into_view_if_needed(); h.evaluate("document.querySelector('.overflow-y-auto').scrollTop = 420"); h.wait_for_timeout(150); n0 = v.nth(5).inner_text(); v.nth(5).click(); h.locator('dialog.sheet').wait_for(); h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached'); y0, b0 = h.evaluate("document.querySelector('.overflow-y-auto').scrollTop"), v.nth(5).bounding_box()
    h.get_by_role('button', name='Journal').click(); h.get_by_role('heading', name='Journal').wait_for(); h.get_by_role('button', name='Search', exact=True).click(); v.first.wait_for(); got = (h.get_by_role('searchbox').input_value(), h.evaluate("document.querySelector('.overflow-y-auto').scrollTop"), v.nth(5).inner_text(), v.nth(5).bounding_box()); assert y0 > 100 and got == ('moses', y0, n0, b0), (y0, n0, b0, got); print('ok left and came back to the same place', flush=True)
    h.get_by_role('button', name='Clear search').click(); assert h.evaluate("document.activeElement.type") == 'search' and h.get_by_role('heading', name='Recent').count()
    # the start of a name: people stand first; and the other buttons of the best match
    put(h, 'shep'); h.wait_for_function("() => document.querySelector('main section[aria-label=People]')"); assert h.evaluate("[...document.querySelectorAll('main section[aria-label]')].map(e => e.getAttribute('aria-label')).filter(x => ['People', 'Bible'].includes(x))") == ['People', 'Bible']
    put(h, 'jerusalem'); B.get_by_role('button', name='Map', exact=True).click(); h.wait_for_function("location.hash.startsWith('#library/map/fl')"); h.go_back(); put(h, 'agape'); B.get_by_role('button', name='All verses').click(); h.locator('dialog.sheet [aria-pressed=true]').first.wait_for(); h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached')
    # references
    put(h, 'jn3.16-18; rom 8 28'); g = h.get_by_role('region', name='Go to reference'); g.get_by_text('John 3:16–18').wait_for(); g.get_by_text('For God so loved the world').wait_for(); h.get_by_role('button', name='Romans 8:28').wait_for(); g.get_by_role('button', name='Read').click(); h.locator('[data-go="999-16"]').first.wait_for() if h.locator('[data-go="999-16"]').count() else h.wait_for_timeout(1500); assert h.evaluate("JSON.parse(localStorage.getItem('vnext-place'))") == {'b': 42, 'c': 3, 'v': 16}
    h.go_back(); h.get_by_role('region', name='Go to reference').wait_for(); put(h, 'john 3:99'); h.get_by_text('John 3 has 36 verses.').wait_for(); put(h, 'Juan 3:16'); g.get_by_text('John 3:16', exact=True).wait_for(); print('ok references', flush=True)
    # what the person made, words, spelling, nothing
    put(h, 'zebra'); h.get_by_role('button', name=re.compile('^A quiet zebra')).click(); h.wait_for_function("location.hash === '#note-n1'"); h.go_back(); put(h, 'giraffe'); h.get_by_text('Handwriting: written giraffe').wait_for(); put(h, 'shepherd'); r = h.get_by_role('region', name='Highlights'); r.get_by_text('Psalms 23:1').wait_for(); put(h, 'gold'); h.get_by_role('region', name='Highlights').get_by_text('John 3:16').wait_for()
    put(h, 'jeruselem'); h.get_by_role('region', name='Reference', exact=True).wait_for(timeout=60000); assert 'Showing results for' not in h.locator('main').inner_text() # as the live app: a dictionary entry one letter away, so no spelling fix
    put(h, 'beautifull'); h.get_by_text('Showing results for').wait_for(); assert 'Nothing matched “beautifull”' in h.locator('main').inner_text(); put(h, 'qqqqzz'); h.get_by_text('No results for “qqqqzz”').wait_for(); put(h, '"zzzz <b>x"'); h.get_by_text('No results for').wait_for(); put(h, 'G26'); h.get_by_role('region', name='Original words').get_by_text('G26 agap').click(); h.locator('dialog.sheet').wait_for(); h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached'); print('ok notes, handwriting, highlights, spelling, words', flush=True)
    # recent searches
    h.get_by_role('button', name='Clear search').click(); q = [r['q'] for r in saved(h)]; assert q[0] == 'G26' and 'zebra' in q and len(q) == len(set(q)); h.get_by_role('button', name=re.compile('^See all')).click()
    # a swipe to the left removes one, with Undo; to the right it pins it, and again unpins it
    def swipe(name, dx):
        bx = h.get_by_role('button', name=re.compile('^' + name)).bounding_box(); y = bx['y'] + bx['height'] / 2; x = bx['x'] + 60; h.mouse.move(x, y); h.mouse.down()
        for i in range(1, 9): h.mouse.move(x + dx * i / 8, y)
        h.mouse.up(); h.wait_for_timeout(300)
    swipe('giraffe', -110); h.get_by_text('Removed “giraffe”').wait_for(); assert 'giraffe' not in [r['q'] for r in saved(h)]; h.get_by_role('button', name='Undo').click(); h.wait_for_function("JSON.parse(localStorage.getItem('vnext-search')).list.some(r => r.q === 'giraffe')")
    swipe('shepherd', 110); h.get_by_text('Pinned to the top').wait_for(); assert saved(h)[0] == {**saved(h)[0], 'q': 'shepherd', 'pin': True}; swipe('shepherd', 110); h.get_by_text('Unpinned').wait_for(); assert not any(r.get('pin') for r in saved(h)); print('ok swipe a recent search', flush=True)
    h.get_by_role('button', name='Edit').click(); h.get_by_role('button', name='Pin zebra').click(); h.get_by_role('button', name='Remove gold').click(); h.get_by_role('button', name='Clear all').click(); h.get_by_role('button', name='Done').click(); assert [r['q'] for r in saved(h)] == ['zebra']; h.get_by_role('button', name=re.compile('^zebra')).click(); h.wait_for_function("location.hash === '#note-n1'"); t.close(); print('ok recent searches', flush=True)
    # files that can't be had: said, and tried again
    t, h = trial(b); h.route('**/data/topics/index.json', lambda r: r.abort()); h.route('**/data/kjv/*.json', lambda r: r.fulfill(status=500, body='')) ; h.get_by_role('searchbox').fill('horeb'); h.get_by_text(re.compile('Some Bible books.*couldn’t load|Topics.*couldn’t load')).wait_for(timeout=60000); assert 'No results' not in h.locator('main').inner_text() and not h.get_by_role('region', name='Not found in').count()
    h.unroute('**/data/topics/index.json'); h.unroute('**/data/kjv/*.json'); h.get_by_role('searchbox').press('Enter'); h.get_by_role('button', name='Try again').click(); h.get_by_role('region', name='Topics').wait_for(timeout=60000); h.get_by_text('couldn’t load').wait_for(state='detached', timeout=60000); t.close(); print('ok missing files are said and tried again', flush=True)

def look(b):
    if not SHOTS or 'axe' in os.environ:
        for th in ('eink', 'dark', 'white'):
            t, h = trial(b, {'theme': th}, more=HL, reduced_motion='reduce'); h.evaluate(AX)
            def ax(w): h.wait_for_timeout(350); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 220))]))"); assert not r, (th, w, r)
            h.get_by_text('From John 1').wait_for(); ax('empty'); h.get_by_role('searchbox').click(); h.keyboard.type('grace'); h.get_by_role('group', name='Suggestions').wait_for(timeout=60000); ready(h, 'grace'); ax('suggestions'); h.keyboard.press('Enter'); ax('all'); h.get_by_role('button', name=re.compile('^Bible 1')).click(); ax('bible'); h.get_by_role('button', name=re.compile('^Books')).click(); ax('books'); h.keyboard.press('Escape'); h.locator('dialog').wait_for(state='detached'); put(h, 'moses'); ax('person'); put(h, 'jn 3:16'); ax('reference'); put(h, 'agape'); ax('word')
            w = h.evaluate("[...document.querySelectorAll('main button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 34).map(e => e.textContent.slice(0, 40))"); assert not w, w
            t.close(); print('ok axe', th, flush=True)
    if SHOTS:
        for th, W, H, tag in (('eink', 390, 844, 'e'), ('dark', 390, 844, 'd'), ('eink', 1366, 1024, 'w')):
            t, h = trial(b, {'theme': th}, more=HL, viewport={'width': W, 'height': H}, reduced_motion='reduce'); S = lambda n: (h.wait_for_timeout(500), h.screenshot(path=f'{SHOTS}/{tag}_{n}.png'))
            h.get_by_text('From John 1').wait_for(); S('empty'); h.get_by_role('searchbox').click(); h.keyboard.type('moses'); h.get_by_role('group', name='Suggestions').wait_for(timeout=60000); ready(h, 'moses'); S('sug'); h.keyboard.press('Enter'); S('moses'); h.get_by_role('button', name=re.compile('^Bible 8')).click(); S('bible'); h.get_by_role('button', name=re.compile('^Books')).click(); S('books'); h.keyboard.press('Escape'); h.locator('dialog').wait_for(state='detached'); put(h, 'jn 3:16-18; 4:2'); S('ref'); put(h, 'agape'); S('agape'); put(h, 'asawa'); S('asawa'); t.close()

# the other groups of the live app: menus and tools, KJV words, Matthew Henry, things, trivia and the catalog, each opening where the live app goes
def groups(b):
    t, h = trial(b)
    def sec(name): r = h.get_by_role('region', name=name, exact=True); r.wait_for(timeout=60000); return r
    put(h, 'dark mode'); top = h.get_by_role('region', name='Best match'); top.get_by_role('button', name=re.compile('^Dark mode')).wait_for(timeout=60000)
    sec('Menus and tools').get_by_role('button', name=re.compile('^Dark mode.*Switch on')).click(); h.get_by_text('Dark theme on').wait_for(); assert json.loads(h.evaluate("localStorage.getItem('vnext-prefs')"))['theme'] == 'dark'
    put(h, 'line spacing'); sec('Menus and tools').get_by_role('button', name=re.compile('^Line spacing')).click(); h.wait_for_function("location.hash === '#read'"); h.get_by_role('dialog', name='Text and display').wait_for(); h.keyboard.press('Escape'); h.get_by_role('dialog', name='Text and display').wait_for(state='detached'); print('ok menus and tools', flush=True)
    h.get_by_role('button', name='Search', exact=True).click(); put(h, 'bread'); w = sec('KJV words'); row = lambda r: r.locator('button:not([aria-label^="See all"])').first; assert row(w).inner_text().startswith('Bread'), w.inner_text(); sec('Things'); sec('Trivia')
    row(w).click(); h.wait_for_function("location.hash === '#library/conc/bread'"); h.go_back(); row(sec('Things')).click(); h.wait_for_function("location.hash.startsWith('#library/things/')"); h.go_back(); print('ok KJV words and things', flush=True)
    put(h, 'shortest psalm'); sec('Trivia').get_by_role('button', name=re.compile('shortest psalm has only two verses')).click(); h.locator('dialog.sheet').wait_for(); h.keyboard.press('Escape'); h.locator('dialog.sheet').wait_for(state='detached'); print('ok trivia', flush=True)
    put(h, 'plainest reason'); c = sec('Commentary'); c.get_by_text('John 1:1', exact=False).first.wait_for(); c.locator('button:not([aria-label^="See all"])').first.click(); h.wait_for_function("location.hash === '#read'"); assert json.loads(h.evaluate("localStorage.getItem('vnext-view')") or '{}').get('layout') == 'split'; print('ok commentary', flush=True)
    # a book of the person's own: the words found, marked where they are once it opens
    h.evaluate("""() => new Promise(ok => { const q = indexedDB.open('vnext-books', 1); q.onupgradeneeded = () => { const d = q.result; d.createObjectStore('books', { keyPath: 'id' }); d.createObjectStore('text', { keyPath: 'id' }); d.createObjectStore('pics'); d.createObjectStore('files'); };
      q.onsuccess = () => { const d = q.result, t = d.transaction(['books', 'text'], 'readwrite'); t.objectStore('books').put({ id: 'bk1', title: 'A Field Book', author: 'Someone', kind: 'Books', sub: 'Book', desc: '', tag: '', fname: 'field.txt', fsize: 10, fsha: null, cover: null, at: 1, use: 1 });
        t.objectStore('text').put({ id: 'bk1', secs: [{ t: 'One', html: '<p>' + 'Words before it. '.repeat(400) + 'The quagga grazed here.</p><p>A quagga again.</p>' }], toc: [{ t: 'One', sec: 0, id: '', lvl: 1 }] }); t.oncomplete = () => { d.close(); ok(); }; }; })""")
    h.reload(); h.get_by_role('button', name='Search', exact=True).click(); h.get_by_role('searchbox').wait_for(); put(h, 'quagga'); y = sec('Your books'); y.get_by_text('A Field Book · One').first.wait_for(); y.locator('button:not([aria-label^="See all"])').nth(1).click(); h.wait_for_function("location.hash === '#library/own/bk1/0'")
    FOUND = "() => { const r = CSS.highlights && CSS.highlights.get('found'); if (!r) return { none: true, hash: location.hash }; const x = [...r][0], b = x.getBoundingClientRect(); return { t: x.toString(), p: x.startContainer.parentElement.textContent.slice(0, 20), top: b.top, bottom: b.bottom, h: innerHeight } }"
    try: h.wait_for_function("() => { const r = CSS.highlights && CSS.highlights.get('found'); if (!r) return false; const x = [...r][0], b = x.getBoundingClientRect(); return x.toString().toLowerCase() === 'quagga' && x.startContainer.parentElement.textContent.startsWith('A quagga') && b.top > 0 && b.bottom < innerHeight; }", timeout=20000)
    except Exception: raise AssertionError(('the words found in your own book', h.evaluate(FOUND)))
    h.go_back(); print('ok words in your own books', flush=True)
    h.get_by_role('button', name='Search', exact=True).click(); put(h, 'matthew henry'); k = sec('In the catalog'); k.get_by_role('button').first.click(); h.wait_for_function("location.hash === '#library'"); h.locator('dialog').first.wait_for(); print('ok the catalog', flush=True)
    h.keyboard.press('Escape'); h.goto(h.url.split('#')[0] + '#search'); h.get_by_role('searchbox').wait_for(); put(h, 'explore'); sec('Menus and tools').get_by_role('button', name=re.compile('^Explore')).first.click(); h.wait_for_function("location.hash === '#explore'"); h.get_by_role('heading', name='Explore John 3').wait_for()
    h.get_by_role('group', name='People or places').get_by_role('button', name='Places').click(); h.get_by_role('button', name=re.compile('^Jordan')).click(); h.wait_for_function("location.hash.startsWith('#profile/')"); h.get_by_role('heading', name='Jordan').wait_for(); h.get_by_role('region', name='In John 3').get_by_role('button', name=re.compile('^John 3:26')).click(); h.wait_for_function("location.hash === '#read'"); print('ok explore', flush=True)
    # Reference: feasts, months, letters, numbers, money and measures, food and book introductions, each opening where the live app goes
    h.goto(h.url.split('#')[0] + '#search'); h.get_by_role('searchbox').wait_for(); top = h.get_by_role('region', name='Best match')
    put(h, 'passover'); top.get_by_text('Passover', exact=True).wait_for(timeout=60000); top.get_by_role('button', name='Open feast').click(); h.wait_for_function("location.hash === '#library/hcal/pass'"); h.go_back(); top.get_by_role('button', name='Calendar').click(); h.wait_for_function("location.hash === '#library/hcal'"); h.go_back()
    put(h, 'nisan'); top.get_by_role('button', name='Open month').click(); h.wait_for_function("location.hash === '#library/hcal'"); h.get_by_text('Nisan').first.wait_for(); h.go_back()
    put(h, 'aleph'); top.get_by_role('button', name='Open letter').click(); h.wait_for_function("location.hash === '#library/letters/h0'"); h.go_back()
    put(h, 'denarius'); top.get_by_role('button', name='Open money').click(); h.wait_for_function("location.hash === '#library/charts/money/c:denarius'"); h.go_back()
    put(h, '40'); sec('Reference').get_by_role('button', name=re.compile('^The number 40')).click(); h.wait_for_function("location.hash === '#library/letters'"); assert h.get_by_role('group', name='View').get_by_role('button', name='Numbers').get_attribute('aria-pressed') == 'true'; h.go_back()
    put(h, 'about ruth'); sec('Reference').get_by_role('button', name=re.compile('^About Ruth')).click(); h.wait_for_function("location.hash === '#library/intro/7'"); print('ok reference', flush=True)
    t.close()

# a letter typed must never wait: measured from the key to the next picture on the screen, on a computer slowed down four times
def fast(b):
    if WEBKIT: return
    t, h = trial(b, more=HL); put(h, 'love'); h.get_by_role('button', name='Clear search').click(); s = t.new_cdp_session(h); s.send('Emulation.setCPUThrottlingRate', {'rate': 4})
    h.evaluate("() => { window.__k = []; addEventListener('keydown', e => { if (e.key.length > 1) return; const t0 = e.timeStamp; requestAnimationFrame(() => { const c = new MessageChannel(); c.port1.onmessage = () => __k.push(performance.now() - t0); c.port2.postMessage(0); }); }, true); window.__long = []; new PerformanceObserver(l => l.getEntries().forEach(e => __long.push(e.duration))).observe({ entryTypes: ['longtask'] }); }")
    for w in ('the lord is my shepherd', 'jerusalem', 'in the beginning'): h.keyboard.type(w, delay=130); h.wait_for_timeout(700); h.get_by_role('button', name='Clear search').click(); h.wait_for_timeout(300)
    k = sorted(h.evaluate('__k')); l = sorted(h.evaluate('__long')); t0 = h.evaluate('performance.now()'); h.get_by_role('searchbox').fill('mercy'); ready(h, 'mercy'); print(f'letters on a slowed computer: {len(k)}, middle {k[len(k) // 2]:.0f} ms, slowest {k[-1]:.0f} ms; long tasks {[round(x) for x in l[-5:]]}; answer after {h.evaluate("performance.now()") - t0:.0f} ms', flush=True); assert k[-1] < 60, k[-5:]
    t.close()

with sync_playwright() as pw:
    b = launch(pw)
    for f in PART:
        if f in globals(): globals()[f](b)
    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
    assert not csp_hits, csp_hits[:4]
assert not FAIL, len(FAIL)
print('ALL OK', flush=True); os._exit(0)
