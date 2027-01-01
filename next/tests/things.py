"""Things, Media and Food in the Bible of the trial beside the real live app: the same lists in the same order, counts, verses, words, credits and recipes.  VERBO_TEST_ENGINE=webkit for Safari's engine.
Give a name to run one part:  python3 next/tests/things.py media   (data, things, media, food, own, axe)"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
RAW = json.loads((R / 'data/things.json').read_text())['l']; BOOKS = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
D = 'dialog[open]'
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__fd = { FD_ML, FD_RC, FD_GR, FD_KN, ccUrl }; }, 0);\nconst RED = {", 1)

def lib():  # the lists themselves, without the pages
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(f"export * as things from '{S}/things/data'\nexport * as mine from '{S}/things/mine'\nexport * as data from '{S}/study/data'\nexport * as words from '{S}/study/words'\nexport * as text from '{S}/study/text'\nexport * as tpl from '{S}/notes/tpl'\nexport {{ default as food }} from '{S}/things/food.json'\n")
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { cssCodeSplit: false, lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
def ctx(b, **k): c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
def live(b, **k):
    c, g = ctx(b, **k); g.add_init_script("localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:21,v:9,hl:{}}))"); g.goto(URL); g.wait_for_function('window.__vbApp && window.__fd && __vbApp.state.notesReady')
    g.evaluate("async () => { const a = __vbApp; a.stLoad(); await a.nedFact(); a.setState({ tab: 'library', stack: ['media'], mdT: 'pics' }) }"); g.wait_for_function("() => __vbApp.thData() && __vbApp.mdAll() && __vbApp._mdN === 5", timeout=60000); return c, g
def trial(b, hash='', prefs=None, place=None, seen=None, **k): c, g = ctx(b, **k); seen is not None and g.on('request', lambda r: seen.append(r.url) if '.webp' in r.url or '.jpg' in r.url else None); g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=42, c=21, v=9))}')}}"); g.goto(NEXT + hash); return c, g
# every fault is gathered, so one run shows all of them
BAD = []
def part(k): return not ONLY or ONLY == k
def btn(g, n, box=''): return (g.locator(box) if box else g).get_by_role('button', name=n, exact=isinstance(n, str)).first
def title(g, t): g.locator(D + ' h2', has_text=t).last.wait_for()
def shut(g): btn(g, 'Close', D).click(); g.wait_for_function("!document.querySelector('dialog[open]')")
def h1(g, t): g.locator('h1', has_text=re.compile('^' + re.escape(t) + '$')).wait_for()
def eq(a, z, what):
    if a == z: return
    if isinstance(a, list) and isinstance(z, list): i = next((i for i in range(min(len(a), len(z))) if a[i] != z[i]), min(len(a), len(z))); raise AssertionError((what, 'lengths', len(a), len(z), 'first difference at', i, 'live', a[i:i + 2], 'trial', z[i:i + 2]))
    raise AssertionError((what, 'live', a, 'trial', z))
REL = "u => String(u || '').replace(/^.*?data\\//, 'data/')"

with sync_playwright() as pw:
    b = launch(pw)
    if part('data'):
        c, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); M.evaluate("async () => { const T = S.things; window.E = await S.data.loadEnts(); for (const f of [...T.FILES, 'conc/vmap.json']) await S.data.need(f); S.text.setCounts(S.data.file('conc/vmap.json')); window.F = f => S.data.file(f); window.T = F('things.json').l }");
        # --- the list of things: every group and filter, and searches for every word of the names and some of the descriptions
        qs = [''] + sorted({w.lower() for x in RAW for w in re.findall(r"[A-Za-z’']+", x['t'])}) + ['a', 'lamp or', '(', 'st', 'zzz', '  fig '] + rnd.sample(sorted({w.lower() for x in RAW for w in re.findall('[a-z]{4,}', x['l'])}), 80); n = 0
        L.evaluate("() => { __vbApp.setState({ stack: ['things'] }) }"); L.wait_for_timeout(300)
        ask = "([q, k, c]) => { const a = __vbApp, o = {}; Object.assign(a.state, { thQ: q, thK: k, thC: c }); a._lz = { things: { key: k + '|' + c + '|' + q.trim().toLowerCase(), n: 9999 } }; a.thVals('things', o); return [o.thRows.map(r => [r.t, r.sub, (/sheet(\\d+).*position:-(\\d+)px -(\\d+)px/.exec(r.th) || []).slice(1).map(Number)]), o.thCs.map(x => x.name)] }"
        mine = "([q, k, c]) => S.things.find(T, q.trim().toLowerCase(), k, c).map(x => [x.t, S.things.line(x), x.g == null ? [] : [Math.floor(x.g / 100), x.g % 10 * 60, Math.floor(x.g % 100 / 10) * 60]])"
        KS = M.evaluate('S.things.KINDS')
        for k, cc in [('all', ''), ('o', ''), ('a', ''), ('p', '')] + [('o', x) for x in KS]:
            for q in (qs if k == 'all' else [''] + rnd.sample(qs, 12)):
                a, z = L.evaluate(ask, [q, k, cc]), M.evaluate(mine, [q, k, cc]); eq(a[0], z, (q, k, cc)); n += 1
                if k == 'o': eq(a[1], KS, 'kinds of objects')
        # --- every thing: its pictures and captions, what it says and where the links go, key verses, all verses, words, credit
        L.evaluate("() => { __vbApp.setState({ stack: ['thing'], thId: 'o11.6.2.4' }) }"); L.wait_for_timeout(300)
        LK = "a => a ? a.kind === 'verse' ? BK[a.b] + ' ' + a.c + ':' + a.v : a.id : null"; L.evaluate("b => { window.BK = b }", BOOKS); M.evaluate("b => { window.BK = b }", BOOKS)
        one = """key => { const a = __vbApp, f = (tab, more) => { const o = {}; Object.assign(a.state, { stack: ['thing'], thId: key, thTab: tab, thMore: more || {} }); a._lz = { thing: { key: key + '|' + tab, n: 1e5 } }; a.thVals('thing', o); return o }, o = f('about'), all = f('about', { d: 1, u: 1, m: 1, s: 1 }), v = f('verses'), w = f('words'), segs = l => l.map(p => p.segs.map(s => (s.t || '') + (s.post || '')).join(''));
          return { t: o.thT, lead: o.thLead, keys: o.thKeys.map(k => k.ref), pics: o.thPic1.concat(o.thPic2).map(p => [p.src, p.alt, p.cap]), secs: all.thSecs.map(s => [s.h, segs(s.ps), s.ps.map(p => p.segs.filter(x => x.isLink).map(x => x.t))]), short: o.thSecs.map(s => [s.ps.length, s.more]), src: o.thSrc, verses: v.thVs.map(r => [r.bk, r.ref]), words: w.thWs.map(x => [x.l, x.dir, x.tr, x.sub, x.can]), tabs: o.thTabs.map(t => [t.label, t.n.trim()]) } }"""
        n2 = 0; PG = {}
        for x in RAW:
            l = L.evaluate(one, x['key']); z = M.evaluate("""key => { const x = T.find(t => t.key === key), G = S.things; return { lead: x.l, all: G.refsOf(x), src: G.credit(x), segs: ['d', 'u', 'm', 's'].filter(k => x[k]).map(k => x[k].map(t => S.words.refs(S.things.plain(t)).map(s => [s.t, !!s.to]))), pics: x.p.map(G.picture) } }""", x['key']); nm = lambda r: f'{BOOKS[r[0]]} {r[1]}:{r[2]}'
            eq(l['lead'], z['lead'], x['t']); eq([v[1] for v in l['verses']], [nm(r) for r in z['all']], x['t']); eq([v[0] for v in l['verses'] if v[0]], [BOOKS[r[0]] for i, r in enumerate(z['all']) if not i or z['all'][i - 1][0] != r[0]], x['t']); eq(l['src'], z['src'], x['t'])
            PS = lambda o: json.loads(re.sub(r'\bPsalm(?= \d)', 'Psalms', json.dumps(o))); eq(PS([s[1] for s in l['secs']]), [[''.join(p[0] for p in ps) for ps in s] for s in z['segs']], x['t']); eq(PS([s[2] for s in l['secs']]), [[[p[0] for p in ps if p[1]] for ps in s] for s in z['segs']], ('links', x['t'])); n2 += 1; PG[x['key']] = l
        # --- the things of a verse and of a chapter
        CH = [(0, 6, 14), (1, 25, 31), (39, 6, 28), (42, 21, 9), (7, 2, 14), (65, 21, 0)] + [(b0, rnd.randint(1, 5), 0) for b0 in rnd.sample([0, 1, 2, 3, 4, 8, 9, 10, 11, 18, 22, 23, 25, 39, 40, 41, 43], 9)]
        for bk, ch, v in CH: eq(L.evaluate("([b, c, v]) => { const a = __vbApp; Object.assign(a.state, { book: b, ch: c, studyV: v, studyScope: v ? 'verse' : 'chapter' }); return a.thHere() }", [BOOKS[bk], ch, v]), M.evaluate("([b, c, v]) => S.things.thingsHere(T, b, c, v).map(([x, n]) => [T.indexOf(x), n])", [bk, ch, v]), ('here', bk, ch, v))
        print('ok', len(RAW), 'things,', n, 'searches and filters, things of', len(CH), 'passages')

        # --- Media: every picture in the same order, with its words, credit, licence and verse; and what the filters and searches leave
        a = L.evaluate("() => { const rel = %s, TH = __vbApp.thData().l; return __vbApp.mdAll().map(x => [x.i, x.c, x.t, x.d || '', rel(x.src), rel(x.th), x.by, x.lic, x.pg, !!x.ai, x.id || '', x.r ? x.r[0] + ' ' + x.r[1] + ':' + x.r[2] : '', x.thing != null ? TH[x.thing].key : '']) }" % REL)
        z = M.evaluate("() => { const rel = %s, J = F('scene/scenes5.json'), G = S.things; window.ALL = G.join(E, J, F('place/pics1.json'), T); return ALL.map(x => [x.i, x.c, x.t, x.d, rel(x.src), rel(x.th), x.by, x.lic, x.pg, x.ai, x.id, G.where(x), x.thing]) }" % REL)
        eq(a, z, 'media'); PICS = a
        cnt = "([c, q]) => { const a = __vbApp, o = {}; Object.assign(a.state, { stack: ['media'], mdT: 'pics', mdC: c, mdQ: q, mdN: 1e5 }); a.mdVals(p => p === 'media', o); return [o.mdCount, o.mdGrid.map(x => x.a)] }"
        ws = ['', 'moses', 'john', 'Genesis 1', 'a likely site', 'zzzz'] + rnd.sample(sorted({w.lower() for x in a for w in re.findall('[A-Za-z]{3,}', x[2])}), 40)
        for c0 in ('all', 'p', 'e', 'l', 't'):
            for q in ws: l = L.evaluate(cnt, [c0, q]); m = M.evaluate("([c, q]) => S.things.show(ALL, c, q.trim().toLowerCase()).map(x => x.t + (x.r ? ', ' + BK[x.r[0]] + ' ' + x.r[1] : ''))", [c0, q]); eq(l[1], m, (c0, q)); assert int(l[0].split()[0].replace(',', '')) == len(m)
        big = "k => { const a = __vbApp, o = {}, n = a.mdAll().length; Object.assign(a.state, { stack: ['media', 'mview'], mv: { l: [...Array(n).keys()], k } }); a.mdVals(p => p === 'mview', o); return [o.mvT, o.mvD, o.mvR, o.mvL, o.mvBy, o.mvPg] }"
        for k in range(len(a)): l = L.evaluate(big, k); m = M.evaluate("k => { const x = ALL[k], G = S.things; return [x.t, G.said(x), G.where(x), G.by(x), x.pg] }", k); eq([l[0], l[1], l[2], l[4], l[5]], m, ('large view', k)); assert l[3] == (('Open person', 'Open event', 'Open place', 'Open this thing')['pelt'.index(a[k][1])] if a[k][10] or a[k][12] else ''), (k, l)
        L.evaluate("() => { const a = __vbApp; a.setState({ stack: [], mv: null }) }")
        for lic in sorted({x[7] for x in a if x[7]}): eq(L.evaluate('l => __fd.ccUrl(l)', lic), M.evaluate('l => S.data.licence(l)', lic), lic)
        print('ok', len(a), 'pictures:', {n: sum(x[1] == k for x in a) for k, n in dict(p='people', e='events', l='places', t='things').items()}, 'and', sum(x[9] for x in a), 'made with AI')

        # --- food: the lists taken over, and the verses, foods and facts of each meal
        f = L.evaluate("() => ({ meals: __fd.FD_ML, recipes: __fd.FD_RC, groups: __fd.FD_GR.map(g => [g[0], g[1].split('|')]), facts: __fd.FD_KN })"); eq(f, M.evaluate('S.food'), 'food.json is older than app.js: run node next/src/things/food.mjs')
        names = {x['t'] for x in RAW}; missing = [n for n in [y for g in f['groups'] for y in g[1]] + [y for m in f['meals'] for y in m['f']] if n not in names]; assert not missing, missing
        for r in [m['r'] for m in f['meals']] + [k[1] for k in f['facts']]:
            m = re.match(r'(.+) (\d+):(\d+)(?:-(\d+))?$', r); v = M.evaluate('r => S.text.parse(r)', r); assert (BOOKS[v['b']], v['c'], v['v'], v.get('z')) == (m[1], int(m[2]), int(m[3]), int(m[4]) if m[4] else None), (r, v)
        print('ok', len(f['meals']), 'meals,', len(f['recipes']), 'recipes,', sum(len(g[1]) for g in f['groups']), 'foods,', len(f['facts']), 'facts')

        # --- what is in a person's notes: photos, videos, recordings, drawings, files, and the name each one gets
        fig = lambda id, k, nm='', d=0: f'<figure data-file="{id}" data-kind="{k}" data-name="{nm}" data-size="99"{" class=ndraw" if d else ""}></figure>'
        N = [dict(id='n1', title='Trip', html='<p>x</p>' + fig('a', 'img', 'IMG_1.jpg') + fig('b', 'vid', 'IMG_22.MOV') + fig('c', 'aud', 'recording 3.m4a'), body='x', updatedAt=9e11), dict(id='n2', title='SOAP', ref='John 3:16', html=fig('d', 'vid', 'Baptism.mp4') + fig('e', 'img', 'x', 1) + fig('f', 'file', 'Plan.pdf'), body='', updatedAt=8e11), dict(id='n3', title='', html=fig('g', 'aud', 'Song.mp3') + fig('h', 'other'), body='', updatedAt=7e11), dict(id='n4', title='None', html='<p>no files</p>', body='', updatedAt=6e11)]
        l = L.evaluate("n => { const a = __vbApp; a.state.notes = n; a._mdMn = null; const M = a.mdMine(), o = {}; a.state.stack = ['media']; a.state.mdT = 'mine'; a.mdVals(p => p === 'media', o); return [Object.fromEntries(Object.entries(M).map(([k, l]) => [k, l.map(x => [x.id, x.nm, x.n.id, x.t])])), o.mdLists.map(x => [x.t, x.p.map(p => p.n)])] }", N)
        m = M.evaluate("n => { const M = S.mine.mine(n, S.tpl.all([]).map(t => t.name)), f = (l, d) => l.map(x => S.mine.nameOf(x, d)); return [Object.fromEntries(Object.entries(M).map(([k, l]) => [k, l.map(x => [x.id, x.name, x.n.id, x.t])])), [['Videos', M.vid.map(S.mine.film)], ['Recordings', f(M.aud, 'Voice recording')], ['Drawings', f(M.draw, 'Drawing')], ['Files', f(M.file, 'File')]]] }", N); eq(l, m, 'notes'); c.close(); c2.close(); print('ok the files of notes')

    if part('things'): # --- the list, the small drawer, and the page of one thing
        c, g = trial(b, '#library'); asked = []; g.on('request', lambda r: asked.append(r.url) if '/data/' in r.url else None); btn(g, re.compile('^Things')).click(); h1(g, 'Things'); LI = g.locator('main ul button'); g.get_by_text(f'{len(RAW)} things', exact=True).wait_for()
        assert LI.count() == 40, LI.count(); g.wait_for_timeout(500); s = {u.split('/')[-1] for u in asked if 'sheet' in u}; assert 1 <= len(s) < 4, ('sheets far down are not fetched', s); assert not any('/things/' in u and 'sheet' not in u and '/lib-' not in u for u in asked)
        g.locator('main .overflow-y-auto').last.evaluate('e => { e.scrollTop = e.scrollHeight }'); g.wait_for_function("document.querySelectorAll('main ul button').length > 100")
        btn(g, 'Objects').click(); g.get_by_text(f"{sum(x['k'] == 'o' for x in RAW)} things").wait_for(); btn(g, 'Music').click(); g.get_by_text('13 things').wait_for(); btn(g, 'Music').click(); g.get_by_text(f"{sum(x['k'] == 'o' for x in RAW)} things").wait_for(); btn(g, 'Animals').click(); g.get_by_text('98 things').wait_for(); assert not btn(g, 'Music').count()
        g.get_by_role('searchbox').fill('zzz'); g.get_by_text('Nothing matches. Try one word').wait_for(); g.get_by_role('searchbox').fill('fish'); btn(g, re.compile('^Fish Animal')).click(); title(g, 'Fish'); d = g.locator(D); d.get_by_text('In John 21').wait_for(); d.get_by_text('Key verses').wait_for(); d.get_by_text(re.compile('CC BY-SA 4.0')).last.wait_for()
        btn(g, re.compile('^John 21:'), D).click(); title(g, 'John 21'); btn(g, re.compile('^Back to '), D).click(); title(g, 'Fish'); btn(g, 'Open full page', D).click(); h1(g, 'Fish'); assert g.evaluate("location.hash").startswith('#library/things/a') and not g.locator(D).count()
        x = next(x for x in RAW if x['t'] == 'Fish'); g.locator('figure img').first.wait_for(); assert g.locator('figure').count() == len(x['p']); btn(g, re.compile('^Verses')).click(); g.get_by_role('heading', name=BOOKS[int(x['r'].split(':')[0])], exact=True).wait_for(); btn(g, re.compile('^Words')).click(); g.get_by_text('Tap one to study it.').wait_for(); assert g.locator('main ul li').count() == len(x['w'])
        g.locator('main ul button').first.click(); g.locator(D).get_by_text(re.compile('Strong’s')).first.wait_for(); shut(g); g.go_back(); h1(g, 'Things'); assert g.get_by_role('searchbox').input_value() == 'fish'
        # the pages of things chosen at random say what the data says; a long part opens
        for x in rnd.sample(RAW, 8) + [next(x for x in RAW if x['t'] == 'Bath'), next(x for x in RAW if x['t'] == 'Ark, ship')]:
            g.goto(NEXT + '#library/things/' + x['key']); g.reload(); h1(g, x['t']); t = g.locator('main').inner_text(); assert ' '.join(x['l'].split()) in ' '.join(t.split()) and ('Easton’s' in t) == ('e' in x), x['t']; assert '3D' not in t and not re.search(r'Psalm \d', t)
            for r in x['q']: p = [int(y) for y in r.split('.')]; assert f'{BOOKS[p[0]]} {p[1]}:{p[2]}' in t, (x['t'], r)
            for m in g.get_by_role('button', name=re.compile('^Read more')).all()[::-1]: m.click()
            t = re.sub(r'\s', '', g.locator('main').inner_text())
            for k in 'dums':
                for y in x.get(k, []): assert re.sub(r'\s', '', re.sub(r'\bPsalm(?= \d)', 'Psalms', y))[:60] in t or re.search(r'\d:\d', y[:80]), (x['t'], k, y[:80])
        g.goto(NEXT + '#library/things/nothing'); g.reload(); g.get_by_text('Verbo has no page for this.').wait_for(); btn(g, 'Back').click(); g.wait_for_function("!location.hash.includes('nothing')"); c.close()
        c, g = ctx(b); g.route('**/data/things.json', lambda r: r.abort()); g.goto(NEXT + '#library/things'); g.get_by_text('Things couldn’t be loaded').wait_for(); g.unroute('**/data/things.json'); btn(g, 'Try again').click(); g.get_by_text(f'{len(RAW)} things').wait_for(); c.close(); print('ok the pages of Things')

    if part('media'): # --- pictures: only the ones near are fetched, filters, the large view by swipe, buttons and keys
        asked = []; c, g = trial(b, '#library/media', has_touch=True, seen=asked); G = g.locator('main ul img'); G.first.wait_for(); g.wait_for_timeout(700); assert g.locator('main ul button').count() == 60; near = len(set(asked)); assert 15 <= near < 45, ('all pictures were fetched at once', near)
        total = g.locator('main [role=status]').first.inner_text(); btn(g, 'Show more').click(); g.wait_for_function("document.querySelectorAll('main ul button').length === 150"); btn(g, 'Events').click(); btn(g, re.compile('^Creation|, Genesis 1$')).wait_for(); g.get_by_role('searchbox').fill('moses'); g.wait_for_function("t => { const e = document.querySelector('main [role=status]'); return e && e.textContent !== t && document.querySelectorAll('main ul button').length < 60 }", arg=total); B = g.locator('main ul button'); n = B.count(); assert n > 3
        first = g.locator('main ul button').first.get_attribute('aria-label'); g.locator('main ul button').first.click(); h1(g, 'Picture'); g.get_by_text(f'1 of {n}', exact=True).wait_for(); assert first.startswith(g.locator('main h2').inner_text()); assert g.get_by_role('button', name='Previous picture').is_disabled()
        def pic(): return g.locator('main h2').inner_text(), g.evaluate('location.hash')
        def swipe(dx, dy=0): # one finger, over the picture
            g.evaluate("async ([dx, dy]) => { const e = document.querySelector('.touch-pan-y'), r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, f = (t, k) => e.dispatchEvent(new PointerEvent('pointer' + t, { pointerId: 7, isPrimary: true, clientX: x + dx * k, clientY: y + dy * k, bubbles: true, pointerType: 'touch' })); e.setPointerCapture = () => {}; f('down', 0); for (let i = 1; i <= 8; i++) { f('move', i / 8); await new Promise(q => setTimeout(q, 16)) } f('up', 1) }", [dx, dy]); g.wait_for_timeout(320)
        a = pic(); swipe(-160); g.get_by_text(f'2 of {n}', exact=True).wait_for(); assert pic()[1] != a[1]; swipe(-14); g.get_by_text(f'2 of {n}', exact=True).wait_for(); swipe(-30, 160); g.get_by_text(f'2 of {n}', exact=True).wait_for(); swipe(170); assert pic() == a; swipe(170); assert pic() == a, 'nothing before the first one'
        btn(g, 'Next picture').click(); g.keyboard.press('ArrowRight'); g.get_by_text(f'3 of {n}', exact=True).wait_for(); g.keyboard.press('ArrowLeft'); g.get_by_text(f'2 of {n}', exact=True).wait_for(); t = g.locator('main').inner_text(); assert 'Picture: ' in t and 'resized.' in t
        g.wait_for_timeout(400); assert g.evaluate("(() => { const b = document.querySelector('.touch-pan-y').getBoundingClientRect(); return [...document.querySelectorAll('.touch-pan-y img')].filter(i => { const r = i.getBoundingClientRect(); return r.left >= b.left - 1 && r.right <= b.right + 1 }).length })()") == 1
        r = btn(g, re.compile('^Read ')); u = r.inner_text(); r.click(); g.locator('.verse').first.wait_for(); g.wait_for_function("location.hash === '#read'"); g.go_back(); h1(g, 'Picture'); g.go_back(); h1(g, 'Media'); assert g.get_by_role('searchbox').input_value() == 'moses' and B.count() == n
        g.reload(); G.first.wait_for(); btn(g, 'Things').click(); g.get_by_role('searchbox').fill('acacia'); g.wait_for_function("document.querySelectorAll('main ul button').length < 9"); g.locator('main ul button').first.click(); btn(g, 'Open this thing').click(); h1(g, 'Acacia'); g.go_back(); h1(g, 'Picture'); g.go_back()
        g.get_by_role('searchbox').fill(''); btn(g, 'People').click(); btn(g, 'Jesus Christ').click(); g.get_by_text('Made with AI').wait_for() if g.get_by_text('Made with AI').count() else None; btn(g, 'Open person').click(); title(g, 'Jesus'); shut(g)
        g.goto(NEXT + '#library/media/99999'); g.reload(); g.get_by_text('Verbo has no picture with this address.').wait_for(); c.close()
        # a picture made with AI says so
        c, g = trial(b, '#library/media'); G = g.locator('main ul img'); G.first.wait_for(); btn(g, 'Events').click(); ai = 0
        g.locator('main ul button').first.click(); h1(g, 'Picture')
        for _ in range(12): ai += 'Made with AI and checked by people' in g.locator('main').inner_text(); btn(g, 'Next picture').click(); g.wait_for_timeout(60)
        assert ai, 'the first scenes are made with AI'; g.wait_for_timeout(700); L = g.evaluate("[...document.querySelectorAll('main a')].map(a => a.textContent.trim() + ' ' + a.href)"); T = g.locator('main').inner_text(); assert re.search(r'Picture: .+ · (CC BY(-SA)? \d\.\d|CC0|Public domain) · resized', T) and sum(x.startswith('Source') for x in L) == 1, (T, L); c.close() # as in the live app: the licence by name and a link to the source, which links the licence
        # without internet: the ones that can't be had say so, and come once it's back
        c, g = ctx(b); g.route('**/data/scene/t/*', lambda r: r.abort()); g.goto(NEXT + '#library/media'); g.get_by_text('Some pictures need internet.').wait_for(); g.unroute('**/data/scene/t/*'); g.evaluate("dispatchEvent(new Event('online'))"); g.wait_for_function("(() => { const i = [...document.querySelectorAll('main ul img')].slice(0, 9); return i.length === 9 && i.every(x => x.naturalWidth && x.style.visibility !== 'hidden') })()"); assert not g.get_by_text('Some pictures need internet.').count(); c.close()
        c, g = trial(b, '#library/media'); btn(g, 'Sound').click(); btn(g, re.compile('^Listen to John 21 Berean')).wait_for(); btn(g, 'Videos').click(); g.get_by_text('No videos yet.').wait_for(); btn(g, 'From my notes').click(); g.get_by_text('Photos, recordings, videos and drawings you add').wait_for(); c.close(); print('ok Media')

    if part('own'): # --- the photos and files in the person's own notes
        from PIL import Image; import io
        def png(c0): o = io.BytesIO(); Image.new('RGB', (60, 40), c0).save(o, 'PNG'); return list(o.getvalue())
        c, g = trial(b, '#journal'); g.get_by_text('Your devotions and notes will appear here.').wait_for()
        g.evaluate("""async ([p, q]) => { const d = await new Promise((ok, no) => { const r = indexedDB.open('vnext-lib'); r.onsuccess = () => ok(r.result); r.onerror = no }), t = d.transaction(['notes', 'files'], 'readwrite'), F = t.objectStore('files'), now = Date.now(), fig = (id, k, n, c = '') => `<figure data-file="${id}" data-kind="${k}" data-name="${n}" class="${c}"></figure>`;
          F.put({ buf: new Uint8Array(p).buffer, type: 'image/png', name: 'a.png' }, 'nfa'); F.put({ buf: new Uint8Array(q).buffer, type: 'image/png', name: 'b.png' }, 'nfb'); F.put({ strokes: [] }, 'nfd'); F.put({ buf: new Uint8Array(9).buffer, type: 'video/mp4', name: 'v.mp4' }, 'nfv');
          const N = (id, title, html, x = {}) => t.objectStore('notes').put({ id, base: 0, ...x, n: { id, title, body: title, html, kind: 'note', createdAt: now, updatedAt: now } });
          N('n1', 'Our trip', '<p>x</p>' + fig('nfa', 'img', 'a.png') + fig('nfb', 'img', 'b.png') + fig('gone', 'img', 'c.png')); N('n2', 'Choir', fig('nfr', 'aud', 'recording 1.m4a') + fig('nfv', 'vid', 'Baptism.mp4') + fig('nfd', 'img', '', 'ndraw') + fig('nff', 'file', 'Plan.pdf')); N('n3', 'Deleted', fig('nfa', 'img', 'a.png'), { gone: now }); await new Promise(ok => { t.oncomplete = ok }); d.close() }""", [png('#b33'), png('#36a')])
        g.goto(NEXT + '#library/media'); g.reload(); btn(g, 'From my notes').click(); g.locator('section[aria-label=Photos] li').nth(2).wait_for(); assert g.locator('section[aria-label=Photos] li').count() == 3, 'a deleted note shows nothing'
        g.wait_for_function("[...document.querySelectorAll('section[aria-label=Photos] img')].filter(i => i.naturalWidth === 60).length === 2"); g.get_by_text('Not on this device').wait_for()
        for s, t in (('Videos', 'Baptism'), ('Recordings', 'Voice recording'), ('Drawings', 'Drawing'), ('Files', 'Plan.pdf')): assert t in g.locator(f'section[aria-label={s}]').inner_text(), s
        btn(g, 'Play Baptism').click(); g.locator(D).get_by_text('This phone can’t play this kind of video.').wait_for(); btn(g, 'Open the note', D).click(); g.locator('#root .ned').wait_for(); assert g.evaluate('location.hash') == '#note-n2'; g.go_back(); h1(g, 'Media'); btn(g, 'Photo in Our trip').click(); g.wait_for_function("location.hash === '#note-n1'"); g.go_back(); h1(g, 'Media'); btn(g, 'Videos').click(); btn(g, 'Play Baptism. In the note “Choir”').click(); h1(g, 'Video'); btn(g, 'Open the note').wait_for(); g.get_by_text('This phone can’t play this kind of video.').wait_for(); g.go_back(); h1(g, 'Media'); btn(g, 'Sound').click(); g.locator('section', has_text='Recordings in your notes').first.wait_for(); c.close(); print('ok the person’s own')

    if part('videos'): # --- a video of one's own, as in the live app: a YouTube link with a title and a verse, a file of the phone, its page, edit, remove and undo
        c, g = trial(b, '#library/media'); g.route(re.compile(r'https://(www\.youtube\.com|i\.ytimg\.com|www\.youtube-nocookie\.com)/'), lambda r: r.fulfill(status=200, content_type='text/html', body='<!doctype html><title>video</title>') if 'nocookie' in r.request.url else r.fulfill(status=404, body=''))
        btn(g, 'Videos').click(); g.get_by_text('No videos yet. Add one from your phone, or paste a YouTube link.').wait_for()
        btn(g, 'Add a video').click(); S = g.locator(D); S.get_by_role('heading', name='Add a video').wait_for(); btn(g, 'Add', D).click(); S.get_by_role('alert').filter(has_text='Choose a video or paste a link first.').wait_for()
        S.get_by_label('Video link').fill('example.com/page'); btn(g, 'Add', D).click(); S.get_by_role('alert').filter(has_text='Paste a YouTube link, or a link that ends in .mp4 or .mov.').wait_for()
        S.get_by_label('Video link').fill('https://youtu.be/dQw4w9WgXcQ?t=1m5s'); S.get_by_label('Title', exact=True).fill('The sermon'); S.get_by_label('Verse, optional').fill('jn 3 16'); S.get_by_text('YouTube can see that you watched it.').wait_for(); btn(g, 'Add', D).click()
        g.get_by_text('Added “The sermon”').wait_for(); g.wait_for_selector('dialog', state='detached'); v = g.evaluate("JSON.parse(localStorage.getItem('vnext-videos')).list[0]"); assert v['k'] == 'yt' and v['yt'] == 'dQw4w9WgXcQ' and v['st'] == 65 and v['ref'] == 'John 3:16', v
        card = btn(g, 'Play The sermon. YouTube · needs internet · John 3:16'); card.click(); h1(g, 'Video'); assert g.evaluate('location.hash') == '#library/media/v/' + v['id']
        g.locator('iframe[src*="youtube-nocookie.com/embed/dQw4w9WgXcQ"][src*="start=65"]').wait_for(state='attached'); assert g.get_by_role('link', name='Open in YouTube').get_attribute('href') == 'https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=65'
        btn(g, 'Edit title and verse').click(); S.get_by_role('heading', name='Edit video').wait_for(); assert not S.get_by_label('Video link').count(); S.get_by_label('Title', exact=True).fill('Sunday sermon'); btn(g, 'Save', D).click(); g.get_by_role('heading', name='Sunday sermon').wait_for()
        btn(g, 'Read John 3:16').click(); g.wait_for_function("location.hash === '#read'"); g.go_back(); g.get_by_role('heading', name='Sunday sermon').wait_for()
        btn(g, 'Remove this video').click(); h1(g, 'Media'); g.get_by_text('Removed “Sunday sermon”').wait_for(); btn(g, 'Undo').click(); btn(g, re.compile('^Play Sunday sermon')).wait_for()
        btn(g, 'Add a video').click(); g.locator('input[aria-label="Choose a video"]').set_input_files({'name': 'IMG_0042.mp4', 'mimeType': 'video/mp4', 'buffer': bytes(2048)}); S.get_by_text('2 KB will be saved on this phone').wait_for(); assert S.get_by_label('Title', exact=True).input_value() == '', 'a camera name is no title'
        S.get_by_text('It plays without internet and goes in your backups.').wait_for(); btn(g, 'Add', D).click(); g.get_by_text('Added “My video”').wait_for(timeout=15000)
        assert [x['k'] for x in g.evaluate("JSON.parse(localStorage.getItem('vnext-videos')).list")] == ['file', 'yt']; btn(g, 'Play My video. On this phone · 2 KB').click(); g.get_by_text('This phone can’t play this kind of video.').wait_for(); c.close(); print('ok videos')

    if part('food'): # --- meals, foods, facts, a recipe saved as a note
        c, g = trial(b, '#library'); btn(g, re.compile('^Food in the Bible')).click(); h1(g, 'Food in the Bible'); g.locator('main ul button').first.wait_for(); assert g.locator('main ul button').count() == 19 and g.locator('main ul button', has_text='Recipe').count() == 4
        btn(g, re.compile('^Ezekiel’s bread')).click(); h1(g, 'Ezekiel’s bread'); t = g.locator('main').inner_text(); assert 'It is not a recipe from the Bible, and we have not kitchen-tested it.' in t and 'Contains wheat, barley and spelt.' in t; g.get_by_text('take wheat, barley, beans').wait_for(); assert g.locator('main ul button').count() == 5
        btn(g, re.compile('^Ezekiel 4:9')).click(); title(g, 'Ezekiel 4:9'); shut(g); btn(g, re.compile('^Millet')).click(); title(g, 'Millet'); shut(g); btn(g, 'Save as a note').click(); g.wait_for_function("location.hash.startsWith('#note-')"); g.locator('.ned h2', has_text='You need').wait_for(); g.locator('.ned li', has_text='50 g millet flour').wait_for(); assert g.locator('.ned ol li').count() == 5; g.go_back(); h1(g, 'Ezekiel’s bread'); g.go_back()
        btn(g, 'Foods').click(); g.get_by_role('heading', name='Bread and grain').wait_for(); assert g.locator('main section').count() == 6; btn(g, re.compile('^Olive oil')).first.click(); title(g, 'Olive oil'); shut(g); btn(g, 'Did you know?').click(); assert g.locator('main ul button').count() == 17; btn(g, re.compile('Judges 14:8$')).click(); title(g, 'Judges 14:8'); c.close()
        c, g = trial(b, '#library/food/abra'); g.get_by_text('Genesis 18:6–8').wait_for(); assert g.get_by_role('button', name='Save as a note').count() == 0; c.close(); print('ok Food')

    if part('axe'):
        AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text(); K = "async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + (n.any[0]?.message || ''))])"; SMALL = "(() => { const tapOf = e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'), on = a.content !== 'none' && a.position === 'absolute'; return [Math.max(r.width, on ? parseFloat(a.width) || 0 : 0), Math.max(r.height, on ? parseFloat(a.height) || 0 : 0)] }; return [...document.querySelectorAll('main button, dialog button')].filter(e => { const [w, h] = tapOf(e); return w && e.offsetParent && !e.matches('.inline') && getComputedStyle(e).display !== 'inline' && (h < 43.5 || w < 43.5) }).map(e => e.outerHTML.slice(0, 120)) })()"
        Pg = [('#library/things', 'main ul button'), ('#library/things/o11.6.2.4', 'figure img, h2'), ('#library/things/' + next(x['key'] for x in RAW if x['t'] == 'Acacia'), 'figure img'), ('#library/media', 'main ul img'), ('#library/media/0', '.touch-pan-y img'), ('#library/food', 'main ul button'), ('#library/food/stew', 'main ul button')]
        for th in ('eink', 'dark'):
            for vp in ((390, 844), (1366, 1024)):
                c, g = trial(b, '', prefs=dict(theme=th), viewport=dict(width=vp[0], height=vp[1])); g.locator('nav button').first.wait_for(); g.evaluate(AXE)
                def ok(w): g.wait_for_timeout(350); v = g.evaluate(K); BAD.append((th, vp, w, v)) if v else None; None if g.evaluate("document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('main .overflow-y-auto')].every(e => e.scrollWidth <= e.clientWidth)") else BAD.append((th, vp, w, 'too wide')); s = g.evaluate(SMALL); BAD.append((th, vp, w, 'small', s)) if s else None
                for h, w in Pg:
                    g.evaluate("h => { history.pushState({ in: 1 }, '', h); dispatchEvent(new PopStateEvent('popstate')) }", h)
                    try: g.locator(w).first.wait_for()
                    except TimeoutError: raise AssertionError((th, vp, h, 'nothing to see', g.locator('main').inner_text()[:300]))
                    ok(h)
                    if h.endswith('acacia') or 'o11' in h: [(btn(g, re.compile(t)).click(), ok(h + t)) for t in ('^Verses', '^Words')]
                    if h == '#library/things': g.locator(w).first.click(); btn(g, 'Open full page', D).wait_for(); g.wait_for_timeout(350); ok('the drawer'); shut(g)
                    if h == '#library/food': [(btn(g, t).click(), ok(t)) for t in ('Foods', 'Did you know?')]
                    if h == '#library/media': [(btn(g, t).click(), ok(t)) for t in ('Videos', 'Sound', 'From my notes', 'Pictures')]
                c.close()
        for h, w in Pg: # the largest text
            c, g = trial(b, h, prefs=dict(ts=2)); g.locator(w).first.wait_for(); g.wait_for_timeout(300); r = g.evaluate("[...document.querySelectorAll('main .overflow-y-auto'), ...document.querySelectorAll('main button')].filter(e => e.scrollWidth > e.clientWidth + 2 && !/filters$/.test(e.getAttribute('aria-label') ?? '') /* the round arrow: its wider part is only for the finger */).map(e => e.outerHTML.slice(0, 160))"); BAD.append((h, 'too wide at the largest text', r)) if r else None; c.close()
        assert not BAD, '\n'.join(str(x)[:900] for x in BAD); print('ok axe')
    b.close()
assert not [e for e in page_errors if not noise(e)], page_errors[:3]; print('ok')
