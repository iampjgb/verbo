"""Maps of the trial beside the real live app: the same drawings, down to every name and its spot, the same Atlas, and the pages themselves.  VERBO_TEST_ENGINE=webkit for Safari's engine.
Give a name to run one part:  python3 next/tests/maps.py draw"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
ATL = json.loads((R / 'data/map/atlas2.json').read_text()); IDS = [m['id'] for m in ATL['maps']] + [j['id'] for j in ATL['jy']]; FACT = json.loads((R / 'data/fact.json').read_text())['pl']; GEO = [i for i, p in enumerate(FACT) if len(p) > 6 and p[5]]
JER, DAM, JRC = (next(i for i, p in enumerate(FACT) if p[0] == n) for n in ('Jerusalem', 'Damascus', 'Jericho'))

def lib():  # the drawing itself, on its own, so hundreds of maps can be compared
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(f"export * as engine from '{S}/maps/engine'\nexport * as atlas from '{S}/maps/atlas'\nexport * as data from '{S}/study/data'\n")
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
def ctx(b, **k): c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
def live(b):
    c, g = ctx(b); g.add_init_script("localStorage.setItem('verbo-welcomed','1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("async () => { const a = __vbApp; a.stLoad(); await a.nedFact(); a.setState({ tab: 'library', stack: ['atlas'], atQ: '', atK: 'all', atM: 'maps' }); }")
    g.wait_for_function("() => { const a = __vbApp, q = n => a.mapSvg({ W: 390, H: 600, lat: 31.8, lon: 35.2, span: n ? .9 : 8, uid: 'w', era: 'nt', now: !!n }); return /terrain/.test(q(0)) && /stroke=\"#A9744A\"/.test(q(0)) && q(1).includes('Map, today') && a.atGet('exodus') }", timeout=60000); return c, g
def trial(b, hash='', prefs=None, place=None, **k): c, g = ctx(b, **k); g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=1, c=14, v=1))}')}}"); g.goto(NEXT + hash); g.wait_for_selector('#boot', state='detached'); return c, g
def part(k): return not ONLY or ONLY == k
CLEAN = lambda s: re.sub(r'font:500 (?:max\([^;]*?\)|11px) Inter', 'font:500 Inter', re.sub(r'href="[^"]*data/map', 'href="data/map', s))
def same(a, z, what):
    a, z = CLEAN(a), CLEAN(z)
    if a == z: return
    N = lambda s: re.findall(r'<text[^>]*?x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]+)</text>', s); i = next(i for i in range(min(len(a), len(z)) + 1) if a[i:i + 1] != z[i:i + 1])
    raise AssertionError((what, 'only live', sorted(set(N(a)) - set(N(z)))[:8], 'only trial', sorted(set(N(z)) - set(N(a)))[:8], a[max(0, i - 90):i + 90], z[max(0, i - 90):i + 90]))

with sync_playwright() as pw:
    b = launch(pw)
    if part('draw'): # --- the same drawing, letter for letter: places at every size, Then and Now, both times, measuring, chapters, every map and journey
        c, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); L.evaluate("() => Promise.all(['500 12px Inter','600 12px Inter','700 12px Inter','italic 500 12px Literata','600 12px Literata'].map(f => document.fonts.load(f)))")
        M.evaluate("""async () => { await S.engine.fonts(); const E = await S.data.loadEnts(), F = async p => (await fetch('../v3/data/map/' + p + '.json')).json(), D = { base: await F('base3'), anc: await F('anc'), now: await F('now'), terr: await F('terrain/index2') }, P = S.engine.placesOf(E, (await F('places')).cap), A = await F('atlas2');
          window.T = { P, A, E, svg: o => S.engine.make({ ...o, at: o.at ? S.atlas.mapOf(A, o.at, o.step) : null }, D, P) } }""")
        ops = [dict(lat=31.8, lon=35.2, span=.35, era='nt'), dict(lat=31.778, lon=35.235, span=.03, era='nt', main=JER)]
        for i in rnd.sample(GEO, 90):
            la, lo = float(FACT[i][5]), float(FACT[i][6]); o = dict(lat=la, lon=lo, span=rnd.choice([.05, .2, .42, .8, 1.6, 2.8, 5, 9, 16, 30]), era=rnd.choice(['ot', 'nt']), now=rnd.random() < .3, main=i if rnd.random() < .6 else None, eraOnly=rnd.random() < .8, roads=rnd.random() < .8)
            if rnd.random() < .2: o['rings'] = [dict(km=1.1, label='Sabbath walk'), dict(km=30, label='A day’s journey')]
            if rnd.random() < .3 and o['main'] is not None: k = rnd.choice(GEO); o['to'] = k; o['line'] = [[la, lo], [float(FACT[k][5]), float(FACT[k][6])], '12 km · 7.5 mi']
            if rnd.random() < .2: o['keep'] = rnd.sample(GEO, 9); o['max'] = 14
            if rnd.random() < .3: o['block'] = [[250, 216, 140, 54], [332, 0, 58, 58]]
            ops.append(o)
        for i in IDS: ops.append(dict(at=i, fit=True)); ops.append(dict(at=i, fit=True, now=True, areas=[])) if rnd.random() < .2 else 0
        for j in ATL['jy']: ops.append(dict(at=j['id'], fit=True, step=rnd.randrange(len(j['steps']))))
        for n, o in enumerate(ops):
            W, H = (350, 210) if n % 3 == 0 else (650, 860) if n % 3 == 1 else (900, 700); view = [130, 130, W - 260, H - 260] if n % 3 else None
            o = {k: v for k, v in dict(o, W=W, H=H, uid='x', **({'view': view, 'vh': H - 260} if view else {})).items() if v is not None}
            if o.pop('fit', 0):
                f = M.evaluate("([i, s, W, H, v]) => { const m = S.atlas.mapOf(T.A, i, s); return { ...S.atlas.fit(m, W, H, v), era: m.e } }", [o['at'], o.get('step'), W, H, 1 if n % 3 == 0 else .56]); l = L.evaluate("([i, s, W, H, v]) => { const m = __vbApp.atGet(i, s), f = __vbApp.atFit(m, W, H, v); return { ...f, era: m.e } }", [o['at'], o.get('step'), W, H, 1 if n % 3 == 0 else .56])
                assert all(abs(f[k] - l[k]) < 1e-9 for k in ('lat', 'lon', 'span')) and f['era'] == l['era'], (o, f, l); o.update(l)
            same(L.evaluate("o => __vbApp.mapSvg({ ...o, at: o.at ? __vbApp.atGet(o.at, o.step) : null })", o), M.evaluate("o => T.svg(o)", o), o)
        print('ok', len(ops), 'maps are drawn the same')
        # --- which map a chapter gets, the journeys through it, what is near a place, and how far things are
        for bi, ch in [(1, 14), (43, 13), (0, 12), (39, 5), (18, 23), (65, 2), (42, 4)] + [(x, rnd.randint(1, y)) for x, y in ((i, k[1]) for i, k in enumerate(json.loads((R / 'next/src/gen/app.json').read_text())['books']))]:
            l = L.evaluate("([b, c]) => { const a = __vbApp, B = Object.keys(a._bkx || {}), n = window.BK[b]; const m = a.atFor(n, c); return [m && m.id, a.jyFor(n, c).map(j => j.id)] }".replace("B = Object.keys(a._bkx || {}), ", '').replace('window.BK[b]', f"{json.dumps([x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']])}[b]"), [bi, ch])
            assert l == M.evaluate("([b, c]) => [S.atlas.mapFor(T.A, b, c)?.id ?? null, S.atlas.journeysOf(T.A, b, c).map(j => j.id)]", [bi, ch]), (bi, ch, l)
        for i in [JER, DAM] + rnd.sample(GEO, 60):
            l = L.evaluate("k => { const a = __vbApp; return [a.mapNear(k, 4).map(x => [x.k, x.km]), a.mapSpanOf(k, .42), a.mapSpanOf(k, 0), a.plEra(k)] }", i); m = M.evaluate("k => [S.atlas.nearTo(T.P, k, 4).map(x => [x.f.n, x.km]), S.atlas.spanOf(T.P.l[k], .42), S.atlas.spanOf(T.P.l[k], 0), T.P.era(k)]", i); assert l == m, (i, FACT[i][0], l, m)
        for km in [.05, .4, 1, 1.1, 4.5, 5.6, 9.99, 30, 44, 45, 46, 99.7, 312, 1087.8] + [rnd.random() * 400 for _ in range(40)]: assert L.evaluate("k => { const a = __vbApp; return [a.pgUnits(k), a.pgWalk(k), a.jyKm(k), a.jyKm(k, 1)] }", km) == M.evaluate("k => [S.atlas.units(k), S.atlas.walk(k), S.atlas.long(k), S.atlas.long(k, true)]", km), km
        c.close(); c2.close(); print('ok chapters, places near by and distances')
    M = '.mp-l svg'; D = 'dialog.sheet'; REC = "() => { window.__n = 0; new MutationObserver(l => { window.__n += l.some(x => x.addedNodes.length) ? 1 : 0 }).observe(document.querySelector('.mp-l'), { childList: true }) }"
    def where(l): return l.evaluate("e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }") # Playwright's own measure is wrong for SVG text in Safari's engine
    def names(g, root='.mp-l'): return g.locator(root + ' svg text').all_text_contents()
    def btn(g, n, root='body'): return g.locator(root).get_by_role('button', name=n, exact=isinstance(n, str))
    def title(g, t): g.locator(D + ' h2', has_text=t).first.wait_for()
    def shut(g): g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
    if part('map'): # --- the full map: moving without a new drawing, zoom, keys, a tap, times, layers, measuring, Back
        c, g = trial(b, f'#library/map/fl{JER}', has_touch=True); g.locator(M).wait_for(); assert 'Jerusalem' in names(g); g.evaluate(REC); box = g.locator('.mp-c').bounding_box(); X, Y = box['x'] + 190, box['y'] + 230
        g.mouse.move(X, Y); g.mouse.down()
        for i in range(12): g.mouse.move(X - 8 * i, Y - 6 * i); g.wait_for_timeout(16)
        g.wait_for_function("document.querySelector('.mp-l').style.transform.includes('-88')", timeout=5000); n = g.evaluate('__n'); assert n == 0, n # the picture slides; a slow computer needs more than 120 ms for the next one
        was = where(g.locator('.mp-l text', has_text=re.compile('^Jerusalem$'))); g.mouse.up(); g.wait_for_timeout(100); now = where(g.locator('.mp-l text', has_text=re.compile('^Jerusalem$')))
        assert g.evaluate('__n') == 1 and abs(was['x'] - now['x']) < 3 and abs(was['y'] - now['y']) < 3, (was, now); assert not g.locator(D).count(), 'a drag is no tap'
        g.evaluate('__n = 0'); at = lambda: where(g.locator('.mp-l text', has_text=re.compile('^Jerusalem$'))); p = at(); g.mouse.move(p['x'], p['y'] + 6)
        for _ in range(5): g.mouse.wheel(0, -60); g.wait_for_timeout(20)
        assert g.evaluate('__n') == 0; g.wait_for_timeout(500); q = at(); assert g.evaluate('__n') == 1 and abs(q['x'] - p['x']) < 9 and abs(q['y'] - p['y']) < 9, ('the wheel zooms where the pointer is', p, q)
        s0 = g.locator('.mp-s').inner_html(); btn(g, 'Zoom out').click(); btn(g, 'Zoom out').click(); assert g.locator('.mp-s').inner_html() != s0; btn(g, 'Back to the place').click(); p = at(); g.locator('.mp-c').focus(); g.keyboard.press('ArrowRight'); g.wait_for_timeout(300); assert abs(p['x'] - 90 - at()['x']) < 3
        g.keyboard.press('0'); g.keyboard.press('+'); g.keyboard.press('Enter'); title(g, 'Jerusalem'); shut(g)
        # two fingers: apart is nearer, and the land between them stays there
        T = "([k, p]) => { const e = document.querySelector('.mp-c'); for (const [i, x, y] of p) e.dispatchEvent(new PointerEvent('pointer' + k, { pointerId: i, clientX: x, clientY: y, bubbles: true, pointerType: 'touch' })) }"
        g.evaluate('__n = 0'); s0 = g.locator('.mp-s').inner_html(); a = at(); cx, cy = a['x'] - 9, a['y'] + 8; g.evaluate(T, ['down', [[5, cx - 40, cy], [6, cx + 40, cy]]])
        for i in range(1, 9): g.evaluate(T, ['move', [[5, cx - 40 - 5 * i, cy], [6, cx + 40 + 5 * i, cy]]]); g.wait_for_timeout(16)
        g.wait_for_function("document.querySelector('.mp-l').style.transform.includes('scale(2')", timeout=5000); n = g.evaluate('__n'); assert n == 0, ('two fingers only stretch the picture', n); g.evaluate(T, ['up', [[5, cx - 80, cy], [6, cx + 80, cy]]]); g.wait_for_timeout(100); z = at(); assert g.evaluate('__n') == 1 and abs(z['x'] - a['x']) < 12 and abs(z['y'] - a['y']) < 12 and g.locator('.mp-s').inner_html() != s0, (a, z, g.evaluate('__n'), s0, g.locator('.mp-s').inner_html())
        btn(g, 'Back to the place').click(); btn(g, 'Zoom out').click(); btn(g, 'Zoom out').click(); k = g.locator('.mp-l text', has_text=re.compile('^Bethlehem$')); r = where(k); g.touchscreen.tap(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2); title(g, 'Bethlehem'); g.locator(D + ' section[aria-label=Map] svg text', has_text=re.compile('^Bethlehem$')).wait_for(); shut(g); g.locator('header h1', has_text='Bethlehem').wait_for()
        g.locator('.mp-sheet a[href*="google.com/maps/search"]').wait_for();  n = names(g); btn(g, 'Old Testament').click(); g.wait_for_timeout(150); assert names(g) != n and not btn(g, 'Roads').count(), 'the Old Testament'; btn(g, 'Time of Jesus').click(); n = g.locator('.mp-l path').count(); btn(g, 'Roads').click(); assert g.locator('.mp-l path').count() < n; btn(g, 'Roads').click()
        n = names(g); btn(g, 'Areas').click(); assert 'Judea' in ' '.join(n) and names(g) != n; btn(g, 'Areas').click(); n = len(names(g)); btn(g, 'This era’s places').click(); assert len(names(g)) != n; btn(g, 'This era’s places').click(); n = g.locator('.mp-l image').count(); assert n; btn(g, 'Off').click(); assert not g.locator('.mp-l image').count(); btn(g, 'Relief on').click()
        btn(g, 'Distance rings').click(); assert any('A day’s journey' in x for x in names(g)); btn(g, 'Measure').click(); g.locator('.mp-sheet', has_text='Tap a place on the map').wait_for(); r = where(g.locator('.mp-l text', has_text=re.compile('^Jerusalem$'))); g.touchscreen.tap(r['x'] + r['width'] / 2, r['y'] + r['height'] / 2); g.locator('.mp-sheet', has_text='In Bible times').wait_for(); assert re.search(r'5\.\d mi', ' '.join(names(g))) and not g.locator(D).count()
        g.locator('.mapnow, [aria-label="Map view"]').first.get_by_role('button', name='Now').click(); g.locator(M + '[aria-label="Map, today"]').wait_for(); assert not btn(g, 'Old Testament').count(); btn(g, 'Measure').click(); s = g.locator('.mp-s').inner_html()
        g.reload(); g.locator(M).wait_for(); g.locator('header h1', has_text='Bethlehem').wait_for(); c.close(); print('ok the full map')
        c, g = trial(b, f'#library/map/fl{JRC}'); g.context.grant_permissions(['clipboard-read', 'clipboard-write']) if not WEBKIT else None; a = g.locator('.mp-sheet a[href*="google.com/maps"]'); a.wait_for(); g.locator('.mp-sheet').get_by_text('Today: Tell es Sultan').wait_for(); a.scroll_into_view_if_needed(); r = a.bounding_box(); u, n = g.url, len(c.pages); g.mouse.move(r['x'] + 60, r['y'] + 20); g.mouse.down(); g.wait_for_timeout(650); g.mouse.up(); g.get_by_text(re.compile('Coordinates copied' if not WEBKIT else 'Coordinates copied|Couldn’t copy')).wait_for(); assert g.url == u and len(c.pages) == n
        if not WEBKIT: assert g.evaluate('navigator.clipboard.readText()').startswith('31.8')
        c.close(); print('ok coordinates')
    if part('atlas'): # --- the Atlas, a map, a journey and its steps
        c, g = trial(b, '#library'); btn(g, re.compile('^Maps and journeys')).click(); g.locator('h1', has_text='Maps and journeys').wait_for(); btn(g, re.compile('^For Exodus 14 in your reader.*The Exodus')).wait_for(); L = g.locator('ul button'); assert L.count() == 23 and g.get_by_text('23 Bible maps in Bible order').count() == 1
        g.wait_for_function("() => { const i = [...document.querySelectorAll('ul img')].slice(0, 4); return i.length === 4 && i.every(x => x.naturalWidth) }")
        g.get_by_role('searchbox').fill('ephesus'); g.wait_for_timeout(200); n = L.count(); assert 3 <= n < 12 and not btn(g, re.compile('^For Exodus')).count(), n; g.get_by_role('searchbox').fill('zzz'); g.get_by_text('Nothing matches').wait_for(); g.get_by_role('searchbox').fill(''); btn(g, 'Journeys').click(); g.get_by_text('66 journeys in Bible order').wait_for(); assert L.count() == 66; btn(g, 'Acts').click(); g.wait_for_timeout(450); assert L.count() < 30; btn(g, 'All').click(); btn(g, 'Maps').click()
        btn(g, re.compile('^For Exodus 14')).click(); title(g, 'The Exodus'); g.locator(D + ' svg text', has_text='Rameses').first.wait_for(); btn(g, re.compile('Succoth'), D).click(); title(g, 'Succoth'); btn(g, re.compile('^Back to '), D).click(); title(g, 'The Exodus'); btn(g, 'Open map', D).click(); g.locator(M).wait_for(); assert not g.locator(D).count() and g.evaluate('location.hash') == '#library/maps/exodus'
        P = {x for x in names(g) if x.strip()}; assert {'Rameses', 'Etham', '12'} <= P, P; assert g.locator('.mp-sheet').get_by_text('Suggested site').count() and g.locator('.mp-sheet').get_by_text('12 stops').count(); btn(g, re.compile('Rephidim'), '.mp-sheet').click(); title(g, 'Rephidim'); shut(g); g.go_back(); g.locator(D).wait_for(); g.wait_for_timeout(500); shut(g); btn(g, re.compile('^Paul’s first journey')).click(); btn(g, 'Open map', D).click(); g.locator('.mp-sheet', has_text='11 steps').wait_for()
        k0 = g.locator('.mp-s').inner_html(); btn(g, 'Zoom in').click(); k1 = g.locator('.mp-s').inner_html(); btn(g, 'Now').click(); g.locator(M + '[aria-label="Map, today"]').wait_for(); assert k0 != k1 == g.locator('.mp-s').inner_html().replace('#2B2B2B', '#2E2618').replace('#F8F4EA', '#F6EEDB'), 'Now keeps the zoom'; btn(g, 'Then').click(); btn(g, re.compile('Seleucia to Salamis')).click(); g.locator('.mp-sheet', has_text='Step 2 of 11').wait_for(); btn(g, 'All steps').click()
        btn(g, 'Follow the journey').click(); g.locator('.mp-sheet', has_text='Step 1 of 11').wait_for(); assert g.evaluate('location.hash').endswith('/paul1/1'); btn(g, 'Next step').click(); btn(g, 'Next step').click(); g.locator('.mp-sheet', has_text='Salamis to Paphos').wait_for(); assert {'Salamis', 'Paphos'} <= set(names(g)); btn(g, re.compile('^Acts 13:6')).click(); title(g, 'Acts 13:6'); shut(g); btn(g, 'Step before').click(); g.locator('.mp-sheet', has_text='Step 2 of 11').wait_for(); btn(g, 'All steps').click(); g.locator('.mp-sheet', has_text='11 steps').wait_for(); btn(g, 'To Rome').click(); g.locator('h1', has_text='voyage to Rome').wait_for()
        g.goto(NEXT + '#library/maps/paul1/11'); g.reload(); g.locator('.mp-sheet', has_text='Step 11 of 11').wait_for(); btn(g, 'Finish').click(); g.locator('.mp-sheet', has_text='11 steps').wait_for(); g.goto(NEXT + '#library/maps/nothing'); g.reload(); g.get_by_text('Verbo has no map with this address.').wait_for(); c.close(); print('ok the Atlas')
    if part('drawers'): # --- the small maps in the drawer of a place or event, and in Study's Places
        c, g = trial(b, '#read'); g.wait_for_selector('.verse'); g.locator('[data-go="14-2"].t').first.evaluate('e => e.click()') if g.locator('[data-go="14-2"].t').count() else g.locator('.verse .t').nth(1).evaluate('e => e.click()'); g.get_by_role('button', name='Study', exact=True).click(); btn(g, 'Whole chapter', D).click(); btn(g, re.compile('^(Map|Places)'), D).click(); S = g.locator(D + ' section[aria-label=Map]'); S.locator('svg').first.wait_for(); assert g.locator(D).get_by_text('The Exodus').count(); S.get_by_role('button', name='Now').click(); S.locator('svg[aria-label="Map, today"]').wait_for()
        btn(g, re.compile('^Egypt'), D).click(); title(g, 'Egypt'); g.locator(D + ' section[aria-label=Map] svg text', has_text=re.compile('^Egypt$')).wait_for(); btn(g, 'Open the full map', D).click(); g.locator('h1', has_text='Egypt').wait_for(); g.locator(M).wait_for(); g.go_back(); g.locator('.verse').first.wait_for(); c.close()
        for path, ok in (('map/base3.json', 'The map couldn’t be loaded'), ('map/atlas2.json', 'The maps couldn’t be loaded')): # a file that can't be had says so, and Try again works
            c, g = trial(b, '#library/maps' if 'atlas' in path else f'#library/map/fl{JER}'); c.close(); c, g = ctx(b); g.route('**/' + path, lambda r: r.abort()); g.goto(NEXT + ('#library/maps' if 'atlas' in path else f'#library/map/fl{JER}')); g.get_by_text(ok).wait_for(); g.unroute('**/' + path); btn(g, 'Try again').click(); (g.locator('ul button') if 'atlas' in path else g.locator(M)).first.wait_for(); c.close()
        print('ok the drawers')
    if part('axe'):
        AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text(); K = "async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + (n.any[0]?.message || ''))])"
        for th in ('eink', 'dark'):
            for vp in ((390, 844), (1366, 1024)):
                for h, w in (('#library/maps', 'ul button'), ('#library/maps/exodus', M), ('#library/maps/paul1/3', M), (f'#library/map/fl{JER}', M)):
                    c, g = trial(b, h, prefs=dict(theme=th), viewport=dict(width=vp[0], height=vp[1])); g.locator(w).first.wait_for(); g.wait_for_timeout(400); g.evaluate(AXE); v = g.evaluate(K); assert not v, (th, vp, h, v); assert g.evaluate("document.documentElement.scrollWidth <= innerWidth"); c.close()
        for h in ('#library/maps/paul1', f'#library/map/fl{JER}'): # the largest text
            c, g = trial(b, h, prefs=dict(ts=2)); g.locator(M).wait_for(); assert g.evaluate("(() => { const r = [...document.querySelectorAll('[data-over] button')].map(e => e.getBoundingClientRect()); return !r.some((a, i) => r.some((b, k) => k > i && a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom)) })()"), 'the buttons on the map cover each other'; assert g.evaluate("[...document.querySelectorAll('.mp-sheet button')].every(b => b.scrollWidth <= b.clientWidth + 1 || getComputedStyle(b).whiteSpace !== 'nowrap')"); c.close()
        c, g = trial(b, '#library/maps', prefs=dict(theme='dark')); btn(g, re.compile('^For Exodus 14')).click(); g.locator(D + ' svg').last.wait_for(); g.wait_for_timeout(600); g.evaluate(AXE); v = g.evaluate(K); assert not v, v; c.close(); print('ok axe')
    b.close()
assert not page_errors, page_errors[:3]; print('ok')
