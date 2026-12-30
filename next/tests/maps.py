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
JER, DAM = (next(i for i, p in enumerate(FACT) if p[0] == n) for n in ('Jerusalem', 'Damascus'))

def lib():  # the drawing itself, on its own, so hundreds of maps can be compared
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(f"export * as engine from '{S}/maps/engine'\nexport * as atlas from '{S}/maps/atlas'\nexport * as data from '{S}/study/data'\n")
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
def ctx(b, **k): c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
def live(b):
    c, g = ctx(b); g.add_init_script("localStorage.setItem('verbo-welcomed','1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("async () => { const a = __vbApp; a.stLoad(); await a.nedFact(); a.setState({ tab: 'library', stack: ['atlas'], atQ: '', atK: 'all', atM: 'maps' }); }")
    g.wait_for_function("() => { const a = __vbApp, q = n => a.mapSvg({ W: 390, H: 600, lat: 31.8, lon: 35.2, span: n ? .9 : 8, uid: 'w', era: 'nt', now: !!n }); return /terrain/.test(q(0)) && /stroke=\"#A9744A\"/.test(q(0)) && q(1).includes('Map, today') && a.atGet('exodus') }", timeout=60000); return c, g
def trial(b, hash='', prefs=None, place=None, **k): c, g = ctx(b, **k); g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=1, c=14, v=1))}')}}"); g.goto(NEXT + hash); return c, g
def part(k): return not ONLY or ONLY == k
CLEAN = lambda s: re.sub(r'font:500 max\([^;]*?\) Inter', 'font:500 Inter', re.sub(r'href="[^"]*data/map', 'href="data/map', s))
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
    b.close()
assert not page_errors, page_errors[:3]; print('ok')
