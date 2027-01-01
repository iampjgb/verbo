"""The Library of the trial beside the real live app: the same titles, the same words and references in commentaries, articles, introductions and classics.  VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
# the live app hands out a few of its own functions, so its answers can be compared
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__lib = { scanRefs, convertEpub, dataGet, LIB, PRELOAD, books: D.books }; }, 0);\nconst RED = {", 1)
def same(a, z):  # what differs; where the live app's link leads nowhere ('?'), any answer here is fine
    import difflib; o = []
    for op, i, j, k, l in difflib.SequenceMatcher(None, [tuple(x) for x in a], [tuple(x) for x in z], autojunk=False).get_opcodes():
        if op != 'equal' and not (all(x[1] == '?' for x in a[i:j]) and l - k <= j - i): o.append((a[i:j], z[k:l]))
    return o
flat = lambda s: re.sub(r'\s+', '', s or '')
# commentary, book, chapter: every set, long and short, the first and last chapters, books with one chapter
CM = [('otn', 42, 3), ('otn', 7, 1), ('otn', 64, 1), ('mhc', 0, 1), ('mhc', 18, 23), ('mhc', 42, 3), ('mhc', 44, 8), ('mh', 42, 3), ('mh', 65, 22), ('mh', 30, 1), ('jfb', 1, 20), ('jfb', 65, 1), ('cla', 26, 9), ('cla', 39, 5), ('cal', 18, 51), ('cal', 44, 9), ('kd', 22, 53), ('kd', 38, 4), ('tdv', 18, 1), ('tdv', 18, 119), ('tdv', 18, 150), ('bar', 43, 2), ('bar', 65, 20), ('cat', 39, 1), ('cat', 41, 15), ('sco', 0, 1), ('sco', 44, 3)]
TY, SM, INTRO = [0, 8, 300, 592, 1500, 2801, 4444, 6009], [0, 5, 700, 1999, 3210, 4638], [0, 18, 42, 63, 65]
READ = """n => { const s = document.querySelector(`.uhtml[data-sec="${n}"]`); return { t: s.textContent, l: [...s.querySelectorAll('[data-r]')].map(a => [a.textContent, a.dataset.r]) }; }"""

def live(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 16, hl: {} })); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && window.__lib && __vbApp.state.notesReady')
    g.evaluate("""() => { const L = window.__lib, A = __vbApp; __vbApp.stLoad();
      L.get = async f => { for (let i = 0; i < 200; i++) { const v = f(); if (v) return v; await new Promise(r => setTimeout(r, 60)); } throw new Error('no data for ' + f); };
      L.code = q => { const h = L.scanRefs(q)[0]; return h ? [L.books.findIndex(b => b[0] === h.b), h.c, h.v || '', h.v2 && h.v2 > (h.v || 0) ? h.v2 : ''].join('.') : '?'; };
      L.page = (html, bc, id) => { const e = document.createElement('div'); A.state.ur = { id: id || '' }; e.innerHTML = html; A.urRefs(e, bc); return { t: e.textContent, l: [...e.querySelectorAll('a.uref')].map(a => [a.textContent, L.code(a.dataset.ref)]) }; };
      L.paras = (ps, k) => A.rdParas(ps, {}, {}, k).map(p => (p.n || '') + p.segs.map(s => (s.pre || '') + s.t + (s.post || '')).join('')); }""")
    g.wait_for_function('__vbApp._fx'); g.evaluate("window.__lib.dataGet('data/conc/vmap.json')"); g.evaluate("() => { __vbApp.push('conc'); }"); g.wait_for_timeout(2500); g.evaluate("() => { __vbApp.setState({ stack: [] }); }"); return c, g
def trial(b, th='eink', w=390, h=844, **k):
    c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', **k); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('vnext-prefs')) localStorage.setItem('vnext-prefs', JSON.stringify({ theme: '" + th + "' }))"); g.goto(NEXT + '#library'); g.get_by_role('heading', name='Library', exact=True).wait_for(); return c, g
def at(g, path): g.evaluate("p => { history.pushState({ in: 1 }, '', '#' + p); dispatchEvent(new PopStateEvent('popstate')); }", path)
def art(g, n=1):
    g.wait_for_function("() => document.querySelector('.art')"); return g.evaluate("() => [...document.querySelectorAll('.art > *')].map(p => p.textContent)")
def note(g): return g.evaluate("() => document.querySelector('main').textContent")

with sync_playwright() as pw:
    b = launch(pw); c, g = live(b); t, h = trial(b)
    # --- the shelf: every Bible, commentary, dictionary and classic that opens here, by the live app's own names
    L = g.evaluate("() => window.__lib.LIB.map(l => [l.id, l.title, l.type]).concat(window.__lib.PRELOAD.map(p => [p.id, p.title, 'Classics']))"); out = set()
    for k in ('Bibles', 'Commentaries', 'Dictionaries', 'Classics'):
        h.get_by_role('button', name=k, exact=True).click(); h.wait_for_timeout(150); got = h.evaluate("() => [...document.querySelectorAll('main li')].map(l => l.querySelector('button:last-of-type:not([aria-label^=Save]) > span').textContent)"); assert sorted(got) == sorted(x[1] for x in L if x[2] == k and x[0] not in out), (k, got)
    h.get_by_role('button', name='All', exact=True).click(); f = h.get_by_label('Search your library')
    f.fill('josephus'); h.wait_for_function("() => document.querySelectorAll('main li').length === 2"); f.fill('zzz'); h.get_by_text('Nothing found').wait_for(); f.fill('')
    h.get_by_role('button', name='List view').click(); h.get_by_role('button', name=re.compile('^Calvin')).first.click(); h.locator('dialog').get_by_text('John Calvin on 48 books').wait_for(); h.locator('dialog').get_by_text('Christian Classics Ethereal Library').wait_for(); h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('dialog', state='detached'); h.get_by_role('button', name='Cover view').click(); print('ok the shelf', len(L))
    # --- the encyclopedia ("In depth"): it opens only once saved, as in the live app; then an article says who wrote it and how to say its name
    h.get_by_role('button', name='Dictionaries', exact=True).click(); h.get_by_role('button', name=re.compile('^International Standard Bible Encyclopedia')).last.click(); d = h.locator('dialog')
    d.get_by_text('Save it first. It takes about 9.5 MB').wait_for(); assert not d.get_by_role('button', name='Open', exact=True).count()
    d.get_by_role('button', name='Save to this phone').click(); d.get_by_role('button', name='Open', exact=True).wait_for(timeout=60000); d.get_by_role('button', name='Open', exact=True).click()
    h.get_by_role('button', name='In depth', exact=True).wait_for(); q = h.get_by_label('Find a word, person or place'); q.fill('Aaron'); h.locator('main li button').first.click(); h.wait_for_selector('.art')
    assert h.url.endswith('/dict/is/2'), h.url; s = note(h); assert 'By Edward Mack' in s and 'Say it: ar’-un' not in s and "Say it: ar'-un" in s and 'Written by many authors' in s and '## ' not in s, s[:300]
    h.get_by_role('button', name='Tyndale', exact=True).wait_for(); print('ok the encyclopedia')
    # --- a commentary opens where it was left, with the chapter being read a tap away
    at(h, 'library/cm/mhc/42/3'); h.wait_for_selector('.uhtml[data-sec="2"]'); h.wait_for_timeout(800)
    h.evaluate("() => localStorage.setItem('vnext-place', JSON.stringify({ b: 0, c: 1, v: 1 }))"); h.reload(); at(h, 'library/cm/mhc'); h.wait_for_selector('.uhtml[data-sec="2"]')
    p = h.get_by_role('group', name='Your Bible passage'); p.get_by_role('button', name='Go to Genesis 1').click(); h.wait_for_selector('.uhtml[data-sec="0"]'); assert '/cm/mhc/0/1' in h.url, h.url; assert not p.count(); print('ok back to the chapter being read')
    at(h, 'library'); h.get_by_role('button', name='All', exact=True).click()

    # --- commentaries: the same words, and the same links to the same verses. The data has a few links to verses that don't exist (John 2:42 for the words "ch. ii. 24", Jude 4:4 for Jud 4:4, which is Judges)
    links = 0
    for i, (k, bk, ch) in enumerate(CM):
        a = g.evaluate("async ([k, b, c]) => { const w = await __vbApp.cmWork(`cm-${k}-${b}`), s = w.secs[c - 1]; return { ...window.__lib.page(s.parts.join(''), s.bc), h: w.title, n: w.toc.length }; }", [k, bk, ch])
        at(h, f'library/cm/{k}/{bk}/{ch}'); h.wait_for_selector(f'.uhtml[data-sec="{ch - 1}"]'); z = h.evaluate(READ, ch - 1)
        assert flat(a['t']) == flat(z['t']) and len(a['t']) > 200, (k, bk, ch, a['t'][:200], z['t'][:200]); d = same(a['l'], z['l']); assert not d, (k, bk, ch, d[:6]); links += len(z['l'])
        assert h.get_by_role('heading', level=1).inner_text() == a['h'], a['h']
    print('ok', len(CM), 'chapters of commentary,', links, 'links the same')
    # --- articles and introductions
    n = 0
    for k, l in (('ty', TY), ('sm', SM), ('in', INTRO)):
        for i in l:
            a = g.evaluate("""async ([k, i]) => { const L = window.__lib, A = __vbApp; if (k === 'in') return L.paras((await L.get(() => 0) .catch(() => 0), (await L.dataGet('data/intros1.gz'))[i].p), '');
              if (k === 'ty') { const X = await L.dataGet('data/tyn/ix1.gz'); while (X[i].length > 2) i = X[i][2]; return L.paras((await L.dataGet(A.tyF(i)))[i % 150][1], 't'); }
              const S = await L.get(() => A.smData() || (A.smVals(() => true, {}), 0)); for (let n = 0; n < 4; n++) { const j = A.smSee(i); if (j == null) break; i = j; } return L.paras(S[i][1].map(t => t.replace(/, \\u201c (?=[a-z])/g, ',\\u201d ').replace(/\\bch\\. (?=\\()/g, '')), 's'); }""".replace("(await L.get(() => 0) .catch(() => 0), (await L.dataGet('data/intros1.gz'))[i].p)", "(await L.dataGet('data/intros1.gz'))[i].p"), [k, i])
            at(h, f'library/{"intro/" + str(i) if k == "in" else "dict/" + k + "/" + str(i)}'); h.wait_for_function("n => document.querySelectorAll('.art > *').length === n", arg=len(a)); z = art(h); assert [flat(x) for x in a] == [flat(x) for x in z], (k, i, a[:2], z[:2]); n += 1
            s = note(h); assert ('Tyndale House Publishers. CC BY-SA 4.0' if k != 'sm' else 'Smith’s Bible Dictionary, 1884. Public domain') in s, (k, i)
    # Easton's, by the names in the list
    for w, k in (('Aaron', 'p0'), ('Abana', 'pl0'), ('Zion', None), ('Paul', None)):
        at(h, 'library/dict/ea'); q = h.get_by_label('Find a word, person or place'); q.fill(w); h.locator('main li button').first.click(); h.wait_for_selector('.art'); i = int(h.url.split('/')[-1]); z = art(h)
        a = g.evaluate("""async i => { const L = window.__lib, A = __vbApp, pl = i >= 10000, k = pl ? i - 10000 : i; await L.dataGet('data/eas.json'); const f = A._fx.list[A._fxIx[(pl ? 'fl' : 'fp') + k]]; let e; for (let n = 0; n < 60; n++) { e = A.pgEasParas(pl ? 'l' : 'p', k, f.desc); if (!e.wait) break; await new Promise(r => setTimeout(r, 100)); } return L.paras(e.ps, 'e'); }""", i)
        assert [flat(x) for x in a] == [flat(x) for x in z], (w, i, a, z); n += 1; at(h, 'library/dict/ea'); h.get_by_label('Find a word, person or place').fill('')
    print('ok', n, 'articles and introductions the same')
    # --- classics: the same sections, words, notes and links
    n = 0
    for bk, secs in (('pre-pilgrims-progress', None), ('pre-confessions', None), ('pre-morning-and-evening', (0, 1, 200, 367)), ('pre-antiquities', (0, 3, 20, 26)), ('pre-wars', (0, 1, 60, 112))):
        a = g.evaluate("""async id => { const L = window.__lib, p = L.PRELOAD.find(x => x.id === id), w = L.w = await L.convertEpub(await (await fetch('./data/books/' + p.file)).arrayBuffer()); return { order: w.order, toc: w.toc.map(x => [x.t, x.sec, x.id, x.lvl]) }; }""", bk)
        for s in (secs if secs is not None else a['order'])[:8]:
            if s not in a['order']: continue
            x = g.evaluate("([s, id]) => { const w = window.__lib.w.secs[s], e = window.__lib.page(w.parts.join(''), null, id); return { ...e, n: w.title }; }", [s, bk])
            at(h, f'library/bk/{bk}/{s}'); h.wait_for_selector(f'.uhtml[data-sec="{s}"]', timeout=60000); z = h.evaluate(READ, s); assert flat(x['t']) == flat(z['t']), (bk, s, x['t'][:300], z['t'][:300]); d = same(x['l'], z['l']); assert not d, (bk, s, d[:5]); q = h.locator('header h1 + p').inner_text(); assert flat(q).lower() == flat(x['n']).lower() or re.match(r'Section \d+ of \d+$', q), (bk, s, x['n'], q); n += 1
        h.get_by_role('button', name=re.compile('^Contents')).click(); got = h.locator('dialog button').count(); assert got >= min(40, len([y for y in a['toc'] if y[3] == 0])), (bk, got); h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('dialog', state='detached')
    print('ok', n, 'sections of classics the same')
    # --- words and topics: the same rows in the same order
    for l, kd in (('a', 'all'), ('m', 'G'), ('z', 'H')):
        a = g.evaluate("""async ([l, k]) => { const A = __vbApp, s = Object.assign({}, A.state, { lexQ: '', lexL: l, lexK: k }); await window.__lib.get(() => A.lexAllList()); A._lz = {}; const r = A.dcVals(s); return (r.dcSecs || r.lexSecs || Object.values(r).find(v => Array.isArray(v) && v[0] && v[0].rows))[0].rows.slice(0, 40).map(x => x.lemma + x.tr + x.gl + x.sub); }""", [l, kd])
        at(h, 'library/words'); h.get_by_role('button', name={'all': 'All', 'G': 'Greek', 'H': 'Hebrew'}[kd], exact=True).click(); sl = h.get_by_role('slider'); sl.wait_for(timeout=60000); sl.focus()
        while sl.get_attribute('aria-valuetext').lower() != l: h.keyboard.press('ArrowDown')
        h.wait_for_function("l => document.querySelector('main section h2').textContent === l", arg=l.upper()); z = h.evaluate("() => [...document.querySelectorAll('main li button')].slice(0, 40).map(b => b.textContent)"); assert [flat(x) for x in a] == [flat(x) for x in z[:len(a)]] and len(a) == 40, [(x, y) for x, y in zip(a, z) if flat(x) != flat(y)][:4]
    for q in ('love', 'G26', '5055', 'agape', 'λόγος'):
        a = g.evaluate("""async q => { const A = __vbApp, s = Object.assign({}, A.state, { lexQ: q, lexL: 'a', lexK: 'H' }); s.lexK = 'all'; if (/^[a-z]+$/.test(q)) await window.__lib.dataGet('data/conc/en/' + q[0] + '.json'); let r; for (let i = 0; i < 25; i++) { r = A.dcVals(s); await new Promise(z => setTimeout(z, 80)); } const S = Object.values(r).find(v => Array.isArray(v) && v[0] && v[0].rows); return S.filter(x => x.t !== 'Bible dictionary').map(x => [x.t, x.rows.slice(0, 10).map(y => y.lemma + y.tr + y.gl + y.sub)]); }""", q)
        h.get_by_role('button', name='All', exact=True).click(); h.get_by_label('Find a word, meaning or number').fill(q); h.wait_for_timeout(1500); z = h.evaluate("() => [...document.querySelectorAll('main section')].map(s => [s.querySelector('h2').textContent, [...s.querySelectorAll('li button')].slice(0, 10).map(b => b.textContent)])")
        assert [[flat(x[0]), [flat(y) for y in x[1]]] for x in a] == [[flat(x[0]), [flat(y) for y in x[1]]] for x in z], (q, a, z)
    print('ok words')
    at(h, 'library/topics')
    for kd, nm in (('p', 'People'), ('l', 'Places')):
        a = g.evaluate("async k => { const A = __vbApp, T = await window.__lib.dataGet('data/topics/index.json'); await window.__lib.get(() => A.tpNK()); return T.map((t, i) => [t[0], t[1], A.tpKind(i)]).filter(x => x[2] === k && x[0][0] === 'J').map(x => x[0]); }", kd)
        h.get_by_role('button', name=nm, exact=True).click(); sl = h.get_by_role('slider'); sl.wait_for(); sl.focus()
        while sl.get_attribute('aria-valuetext') != 'J': h.keyboard.press('ArrowDown')
        for _ in range(8): h.evaluate("() => { const e = document.querySelector('main .overflow-y-auto'); e.scrollTop = e.scrollHeight; }"); h.wait_for_timeout(120)
        z = h.evaluate("() => [...document.querySelectorAll('main li button')].map(b => b.querySelector('span span').textContent)"); print('   topics J,', nm, len(a), len(z), sorted(set(a) ^ set(z))[:8]); assert len(set(a) ^ set(z)) <= 0.02 * len(a) + 2
    h.locator('main li button').first.click(); h.wait_for_selector('dialog'); print('ok topics'); c.close(); t.close()

    # --- reading: opens at the verse, a page turns into the next section, the place is kept, and another size of the text keeps it
    t, h = trial(b); at(h, 'library/cm/mhc/42/3/16'); h.wait_for_selector('.uhtml[data-sec="2"] p'); h.wait_for_timeout(1500)
    SC = '[role=region]:has(> .uhtml)'
    TOPW = "() => { const t = document.querySelector('.uhtml'), y = t.parentElement.getBoundingClientRect().top + 19; for (const b of t.children) { const r = b.getBoundingClientRect(); if (r.bottom > y + 2) return [t.dataset.sec, b.textContent.slice(0, 60), Math.round(r.top - y)]; } }"
    PL = "() => JSON.parse(localStorage.getItem('vnext-shelf')).places['cm-mhc-42']"
    def contents(): h.get_by_role('button', name=re.compile('^Contents')).click(); h.locator('dialog').get_by_role('button', name='Close', exact=True).wait_for(); h.wait_for_timeout(400)
    def verse(q): contents(); h.get_by_role('button', name='Go to verse', exact=True).click(); f = h.get_by_label('Book or reference'); f.fill(q); h.wait_for_timeout(200); f.press('Enter'); h.wait_for_selector('dialog', state='detached')
    w = h.evaluate(TOPW); assert w[0] == '2' and w[1].startswith('John 3:1'), w
    a = h.evaluate(TOPW); h.wait_for_timeout(1200); assert h.evaluate(TOPW) == a, 'the page moved by itself'
    n = 0
    while h.evaluate(TOPW)[0] == '2': h.keyboard.press('ArrowRight'); h.wait_for_timeout(260); n += 1; assert n < 200
    assert h.evaluate(TOPW)[:2] == ['3', 'John 4'] and h.evaluate("document.querySelector('.uhtml').parentElement.scrollTop") == 0; h.keyboard.press('ArrowLeft'); h.wait_for_function("() => { const t = document.querySelector('.uhtml'), s = t.parentElement; return t.dataset.sec === '2' && s.scrollTop + s.clientHeight > s.scrollHeight - 4 }"); print('ok', n, 'pages turned, into the next chapter and back to its end')
    box = h.locator(SC); box.hover(); [h.mouse.wheel(0, -500) or h.wait_for_timeout(70) for _ in range(5)]; h.wait_for_timeout(1100); w = h.evaluate(TOPW); s0 = h.evaluate(PL); assert w[0] == '2' and s0['s'] == 2, (s0, w)
    h.get_by_role('button', name='Text and display').click(); [h.get_by_role('button', name='Larger text').click() for _ in range(3)]; h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('dialog', state='detached'); h.wait_for_timeout(500); assert h.evaluate(TOPW)[:2] == w[:2], (w, h.evaluate(TOPW))
    h.reload(); h.wait_for_selector('.uhtml p'); h.wait_for_timeout(1200); assert h.evaluate(TOPW)[:2] == w[:2], ('after a reload', w, h.evaluate(TOPW))
    # to the Bible chapter and Back: the same words
    contents(); h.get_by_role('button', name='Read John 3', exact=True).click(); h.wait_for_selector('.verse'); h.go_back(); h.wait_for_selector('.uhtml p'); h.wait_for_timeout(1200); assert h.evaluate(TOPW)[:2] == w[:2], ('after Back', w, h.evaluate(TOPW))
    h.get_by_role('button', name='Back', exact=True).click(); h.get_by_role('heading', name='Library', exact=True).wait_for(); r = (h.get_by_role('button', name='My study', exact=True).click(), h.get_by_role('region', name='Continue'))[1].get_by_role('button', name=re.compile('^Matthew Henry')); r.click(); h.wait_for_selector('.uhtml p'); h.wait_for_timeout(1200); assert h.evaluate(TOPW)[:2] == w[:2], ('from Continue', w, h.evaluate(TOPW))
    # another chapter, another book, one the commentary doesn't have
    verse('John 3'); h.wait_for_timeout(900); assert h.evaluate(TOPW)[1] == 'John 3', h.evaluate(TOPW)
    verse('Ruth 2'); h.get_by_role('heading', name='Matthew Henry on Ruth').wait_for(); h.wait_for_selector('.uhtml[data-sec="1"]'); h.wait_for_timeout(900); assert h.evaluate(TOPW)[1] == 'Ruth 2', h.evaluate(TOPW)
    h.go_back(); h.get_by_role('heading', name='Library', exact=True).wait_for()
    at(h, 'library/cm/kd/42/3'); h.get_by_text('covers the Old Testament only').wait_for(); h.get_by_role('heading', name='Keil and Delitzsch on Genesis').wait_for()
    # verses and notes open in a small drawer; nothing in a book runs
    at(h, 'library/cm/cal/44/9'); h.wait_for_selector('.uhtml[data-sec="8"] .uref'); h.locator('.uhtml[data-sec="8"] .uref').first.click(); h.wait_for_selector('dialog'); h.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('dialog', state='detached')
    n1 = h.locator('.uhtml[data-sec="8"] .ufn').first; want = n1.get_attribute('data-h'); n1.click(); h.locator('dialog[aria-label="Note"]').wait_for(); h.wait_for_timeout(400); assert flat(re.sub('<[^>]+>', '', want))[:30] in flat(h.locator('dialog').inner_text()).replace('&', '&amp;') or '&' in want; h.keyboard.press('Escape'); h.wait_for_selector('dialog', state='detached')
    t.close(); t, h = trial(b); h.route('**/cm/mhc2/7.gz', lambda r: r.fulfill(status=200, content_type='application/octet-stream', body=json.dumps({'1': [[1, 22, '<p onclick="window.__bad=1">one<script>window.__bad=2</script><img src=x onerror="window.__bad=3"><iframe srcdoc="<script>parent.__bad=4</script>"></iframe><a href="javascript:window.__bad=5">go</a><svg onload="window.__bad=6"><script>window.__bad=7</script></svg><style>*{display:none}</style><a class="ufn" data-h="&lt;img src=x onerror=&quot;window.__bad=8&quot;&gt;note">1</a></p>']]})))
    at(h, 'library/cm/mhc/7/1'); h.wait_for_selector('.uhtml[data-sec="0"]'); h.locator('.uhtml p').first.click(); h.locator('.ufn').click(); h.locator('dialog').get_by_text('note', exact=True).wait_for(); h.wait_for_timeout(400); x = h.evaluate("() => [window.__bad, document.querySelectorAll('.uhtml script,.uhtml iframe,.uhtml svg,.uhtml style,.uhtml img,.uhtml [onclick],.uhtml a[href]').length]"); assert x == [None, 0], x
    # a file that can't load says so, and Try again gets it
    h.keyboard.press('Escape'); h.wait_for_selector('dialog', state='detached'); st = {'n': 0}
    def fail(r): st['n'] += 1; r.abort() if st['n'] == 1 else r.continue_()
    h.route('**/tyn/c2-1.gz', fail); at(h, 'library/dict/ty/300'); h.get_by_text('This article couldn’t be loaded').wait_for(); h.get_by_role('button', name='Try again').click(); h.wait_for_selector('.art'); print('ok reading'); t.close()

    # --- accessibility and room, in the themes and at the largest text
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    for th, w, hh, ts in (('eink', 390, 844, 1), ('dark', 390, 844, 1), ('white', 320, 640, 1.4), ('eink', 1366, 1024, 1)):
        t, h = trial(b, th, w, hh, reduced_motion='reduce'); h.evaluate("([t, s]) => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t, ts: s }))", [th, ts]); h.reload(); h.get_by_role('heading', name='Library', exact=True).wait_for(); h.evaluate(AX)
        def ax(n):
            h.wait_for_timeout(500); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.length, v.nodes.slice(0, 3).map(n => n.html.slice(0, 220) + ' ' + (n.any[0] ? n.any[0].message : ''))]))"); r = [v for v in r if v[0] != 'heading-order']; assert not r, (th, n, r)
            o = h.evaluate("() => { const m = document.querySelector('main').getBoundingClientRect(); return [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); if (r.width < 1 || r.right <= m.right + 1 || r.left >= innerWidth + 4000) return false; for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX) && p.scrollWidth > p.clientWidth + 1 && p.matches('.row0,.utw,.cov,.truncate')) return false; return !e.closest('.cov,.truncate'); }).slice(0, 3).map(e => e.outerHTML.slice(0, 160)); }"); assert not o, (th, w, n, 'too wide', o)
        ax('shelf'); h.get_by_role('button', name='List view').click(); ax('list'); h.get_by_role('button', name=re.compile('^Adam Clarke')).click(); ax('title'); h.get_by_role('button', name='Open', exact=True).click(); h.wait_for_selector('.uhtml[data-sec]'); ax('commentary'); h.get_by_role('button', name=re.compile('^Contents')).click(); ax('contents'); h.keyboard.press('Escape'); h.wait_for_selector('dialog', state='detached')
        for p, q in (('dict/ty', 'li button'), ('dict/ty/300', '.art'), ('dict/ea/0', '.art'), ('words', 'li button'), ('topics', '.card'), ('intro', 'li button'), ('intro/42', '.art'), ('bk/pre-pilgrims-progress/1', '.uhtml[data-sec]')): at(h, 'library/' + p); h.locator('main ' + q).first.wait_for(timeout=60000); ax(p)
        t.close(); print('ok accessibility', th, w, ts)
    left = [e for e in page_errors if not noise(e)]; assert not left, left
print('ALL OK', flush=True); os._exit(0)
