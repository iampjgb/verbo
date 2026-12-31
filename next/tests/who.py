"""People and places, Events, the Timeline of lives, profiles and Genealogy of the trial beside the real live app: the same people in the same order, facts, families, counts, years and trees.
VERBO_TEST_ENGINE=webkit for Safari's engine, SEED= for the same samples again. Give a name to run one part:  python3 next/tests/who.py tree"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright, expect
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
FACT = json.loads((R / 'data/fact.json').read_text()); NP, NL, NE = 3136, 1296, len(FACT['ev'])
# every fault is gathered, so one run shows all of them
BAD = []
def part(k): return not ONLY or ONLY == k

def lib():  # what works the lists and trees out, on its own, so thousands of answers can be compared
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
    (tmp / 'all.ts').write_text(''.join(f"export * as {k.split('/')[1]} from '{S}/{k}'\n" for k in ('study/data', 'study/text', 'study/topics', 'who/line', 'who/lists', 'who/nave', 'who/tree', 'who/fam', 'who/lives', 'who/names')))
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
def ctx(b, **k): c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); return c, g
# live: a person with nothing but a verse has its words there; the page of the trial looks them up as it draws the row
VW = lambda l: [[n, 'verse' if re.match('[“‘].*[”’]$|\\d+ verses?$', w) else w] for n, w in l]
def live(b):
    c, g = ctx(b); g.add_init_script("localStorage.setItem('verbo-welcomed','1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("""async () => { const a = __vbApp; a.stLoad(); await a.nedFact(); await a.stVix(); window.PV = (id, o) => { Object.assign(a.state, { stack: ['profile'], profId: id, pgTab: 'about', pgAll: 99, pgVBy: 'order', pgDic: null, pgChOpen: {}, pgSeeOpen: {}, pgTopAll: {} }, o); return a.pgVals('profile') }
      const t = a.pgTopics; a.pgTopics = function (...x) { const r = t.apply(this, x); if (!x[7]) window.TT = r; return r }; a.setState({ tab: 'library', stack: ['gen'], gnV: 'tree', gnQ: '' }) }""")
    g.wait_for_function("() => { const a = __vbApp; return a._gt && a._gt.N().length && a.nmAll() }"); g.evaluate("__vbApp.setState({ stack: ['events'], evV: 'lives' })"); g.wait_for_function("() => __vbApp._tl && __vbApp._tl.P.length"); g.wait_for_function("i => /Abraham$/.test(__vbApp.navLab('Divine call of', i))", arg=next(i for i, t in enumerate(json.loads((R / 'data/topics/index.json').read_text())) if t[0] == 'Abraham')); return c, g
def trial(b, hash='', prefs=None, **k): c, g = ctx(b, **k); g.add_init_script(f"if(!localStorage.getItem('vnext-prefs')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}')}}"); g.goto(NEXT + hash); return c, g
HELP = """async () => { const get = async p => { await S.data.need(p); return S.data.file(p) }; window.E = await S.data.loadEnts(); window.LN = await get('gen/lines1.json'); window.G = S.line.lineOf(E, LN); window.VMAP = await get('conc/vmap.json'); S.text.setCounts(VMAP); window.AT = S.data.counter(VMAP)
  window.I = await get('topics/index.json'); window.TN = await get('topics/name.json'); window.WD = await get('world.json'); window.MN = await get('gen/mean1.json'); for (const x of S.data.ART_FILES) await get(x); window.get = get; window.F = id => E.get(id) }"""
def eq(a, z, w):  # the first place where the two differ
    if a == z: return
    if isinstance(a, (list, dict)) and type(a) is type(z):
        for k in (range(min(len(a), len(z))) if isinstance(a, list) else a):
            if isinstance(a, dict) and k not in z: raise AssertionError((w, k, 'missing in the trial'))
            eq(a[k], z[k], (w, k))
        raise AssertionError((w, 'live has', len(a), 'trial has', len(z), str(a[len(z):][:3] if isinstance(a, list) else '')[:300], str(z[len(a):][:3] if isinstance(z, list) else '')[:300]))
    raise AssertionError((w, 'live', str(a)[:400], 'trial', str(z)[:400]))

with sync_playwright() as pw:
    b = launch(pw)
    if any(part(k) for k in ('lists', 'profile', 'topics', 'line', 'tree', 'family', 'lives')): c1, L = live(b); c2, M = trial(b); M.evaluate(lib() + ';window.S = S'); M.evaluate(HELP)

    if part('lists'): # --- everyone, every place and every event: who is in the list, in which order, and what stands under the name
        Q = "([t, l, q]) => { const a = __vbApp, o = {}; Object.assign(a.state, { ppT: t, ppL: l, ppQ: q }); a.lzN = () => ({ n: 9999 }); a.ppVals('people', o); return [o.ppRows.map(r => [r.name, r.sub]), o.ppTop.map(x => x.name), o.ppNote] }"
        T = "([t, l, q]) => { const all = S.lists.named(E, t === 'l' ? 'place' : 'person'); return (q ? S.lists.find(all, q.trim().toLowerCase()) : all.filter(f => f.name[0].toUpperCase() === l)).map(f => [S.lists.title(f), S.lists.who(f) || 'verse']) }"; n = 0
        for t in 'pl':
            for l in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ': x = L.evaluate(Q, [t, l, '']); eq(VW(x[0]), M.evaluate(T, [t, l, '']), (t, l)); n += len(x[0])
        for q in ['john', 'mary', 'king', 'son of', 'zz', 'saul', 'Beth', 'river', 'Jerusalem', 'a', 'prophet '] + [''.join(rnd.choice('abeimnrsz') for _ in range(2)) for _ in range(12)]:
            for t in 'pl': eq(VW(L.evaluate(Q, [t, 'A', q])[0]), M.evaluate(T, [t, 'A', q]), (t, q))
        eq(L.evaluate(Q, ['p', 'A', ''])[1], M.evaluate("() => S.lists.known(E).map(f => f.name.replace(/\\s*\\(.*$/, '').replace('Jesus Christ', 'Jesus').replace('Simon Peter', 'Peter'))"), 'well known')
        FL = "([t, l]) => { const a = __vbApp, o = {}; Object.assign(a.state, { ppT: t, ppL: l, ppQ: '' }); a.ppVals('people', o); return o.ppRows.map(r => [r.name, r.st.replace(/.*url\\((.*)\\)/, '$1'), r.ini]) }"; faces = 0
        L.evaluate(FL, ['p', 'A']); L.wait_for_timeout(3000) # the lists of pictures come with the first rows
        for t in 'pl':
            for l in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
                x = L.evaluate(FL, [t, l]); faces += sum(bool(r[1]) for r in x); eq(x, M.evaluate("([t, l]) => S.lists.named(E, t === 'l' ? 'place' : 'person').filter(f => f.name[0].toUpperCase() === l).map(f => { const a = f.kind === 'person' ? S.data.personArt(f.n)?.face ?? '' : ''; return [S.lists.title(f), a.replace(/^.*\\/data\\//, 'data/'), a ? '' : f.name[0].toUpperCase()] })", [t, l]), ('faces', t, l))
        assert faces > 100, faces; print('ok the round pictures of', faces, 'people; everyone else has a letter in both')
        QE = "([k, q]) => { const a = __vbApp, o = {}; Object.assign(a.state, { evV: 'events', evK: k, evQ: q }); a.lzN = () => ({ n: 9999 }); a.ppVals('events', o); return o.evGs.flatMap(g => [[g.h, g.n], ...g.rows.map(r => [r.y, r.name, r.sub, r.th.replace(/.*data\\//, '').replace(')', '')])]) }"
        TE = "([k, q]) => S.lists.ERAS.flatMap(([e, t]) => { const l = S.lists.events(E).filter(x => (k === 'all' || x.e === k) && x.e === e && x.f.name.toLowerCase().includes(q)); return l.length ? [[t, l.length], ...l.map(x => [S.data.year(x.y), x.f.name, S.data.refOf(x.f.verses[0]).t, ''])] : [] })"
        for k, q in [('all', ''), ('jes', ''), ('kin', ''), ('chu', 'paul'), ('all', 'birth'), ('beg', 'zzz')]: x, y = L.evaluate(QE, [k, q]), M.evaluate(TE, [k, q]); eq([r[:3] for r in x], [r[:3] for r in y], (k, q))
        print('ok', n, 'people and places,', len(L.evaluate(QE, ['all', ''])) - 8, 'events')

    if part('profile'): # --- the facts, tabs, key verses, life and people of a profile
        ids = ['fp%d' % i for i in [57, 671, 1576, 2094, 1924, 79, 1701, 312, 810, 831] + rnd.sample(range(NP), 400)] + ['fl%d' % i for i in rnd.sample(range(NL), 200)] + ['fe%d' % i for i in rnd.sample(range(NE), 150)]
        for i in range(0, len(ids), 40):
            k = ids[i:i + 40]
            x = L.evaluate("ids => ids.map(id => { const o = PV(id); return { name: o.pgTitle, tags: o.pgTags.map(t => t.t), facts: o.pgHasHead ? o.pgFacts.map(f => [f.l, f.v]) : [], keys: o.pgKeys.map(k => k.t), who: o.pgWho, tabs: o.pgTabs.map(t => [t.label, t.n.trim()]), life: o.pgEvents.map(e => [e.t, e.sub]), people: o.pgPeople.map(p => p.name), places: o.pgPlaces.map(p => p.name) } })", k)
            y = M.evaluate("""ids => ids.map(id => { const f = F(id), all = S.lists.allOf(E, f, AT), t = S.lists.factsOf(E, f, all), P = E.prof, nm = k => i => E.get(k + i)?.name, evs = (f.kind === 'person' ? P.p : f.kind === 'place' ? P.pl : {})[f.n]?.e ?? [], ppl = f.kind === 'person' ? [] : S.lists.peopleOf(E, f), pls = S.lists.placesOf(E, f), fam = f.kind === 'person' ? ['f', 'm', 's', 'sib', 'hs', 'c'].reduce((n, k) => n + (P.p[f.n]?.[k]?.length ?? 0), 0) : 0, n = (l, x) => x ? [[l, x > 1 ? x.toLocaleString('en-US') : '']] : []
              return { name: f.name, tags: t.tags, facts: f.kind === 'place' ? [] : t.facts.map(x => [x.l, x.v]), keys: S.lists.keysOf(E, f, all), who: f.who, tabs: [['About', ''], ...(f.kind === 'person' ? [...n('Family', fam), ...n('Life', evs.length)] : f.kind === 'place' ? [...n('Events', evs.length), ...n('People', ppl.length)] : [...n('People', ppl.length), ...n('Places', pls.length)]), ...n('Verses', all.length || (S.nave.topicOf(I, f) >= 0 ? 1 : 0))],
                life: evs.map(e => { const x = E.get('fe' + e), p = P.ev[e]; return x && [x.name, [p?.y != null ? 'about ' + S.data.year(p.y) : '', p?.pl?.length ? nm('fl')(p.pl[0]) : '', x.verses[0] ? S.data.refOf(x.verses[0]).t : ''].filter(Boolean).join(' · ')] }).filter(Boolean), people: ppl.map(nm('fp')).filter(Boolean), places: pls.map(nm('fl')).filter(Boolean) } })""", k)
            for id, p, q in zip(k, x, y):
                for z in p:
                    if z == 'facts' and id[1] == 'l': continue # a place has no card at the top
                    eq(p[z], q[z], (id, z))
        print('ok', len(ids), 'profiles')

    if part('topics'): # --- By topic: which entries are this person's, in which part of the life, others of the name, and the single entry above the verses
        names = {t[0] for t in json.loads((R / 'data/topics/index.json').read_text())}; bare = lambda n: re.sub(r'\s*\(.*\)\s*$', '', n)
        have = ['fp%d' % i for i, p in enumerate(FACT['p']) if bare(p[0]) in names]; pl = ['fl%d' % i for i, p in enumerate(FACT['pl']) if bare(p[0]) in names]; ids = ['fp57', 'fp671', 'fp1576', 'fp2094', 'fp2453', 'fp2304'] + rnd.sample(have, 220) + rnd.sample(pl, 110); lone = 0
        for id in ids:
            L.evaluate("id => { PV(id, { pgTab: 'verses', pgVBy: 'topic' }) }", id); L.wait_for_function("id => { PV(id, { pgTab: 'verses', pgVBy: 'topic' }); const l = (__vbApp._fx.list[__vbApp._fxIx[id]].name.toLowerCase().replace(/[^a-z]/g, '')[0] || 'x'); return !TT.wait && !__vbApp.pgVals('profile').pgSumLoading }", arg=id)
            x = L.evaluate("id => { const o = PV(id, { pgTab: 'verses', pgVBy: 'order' }), a = __vbApp, all = l => l.map(r => r.note ? r.note : [a.navShort(r.t), r.x[1]]); return { note: TT.note, n: TT.n, named: TT.named, groups: TT.groups.map(g => [g.isParts, g.cards.map(c => [c.name, c.n || 0, all(c.all)]), g.see.map(s => s.label)]), others: (() => { PV(id, { pgTab: 'verses', pgVBy: 'topic', pgTopAll: new Proxy({}, { get: () => true }) }); return TT.others.map(o => [o.title, o.sub]) })(), lone: (o.pgVerses.find(v => v.hasTag) || {}).tag || '', tags: o.pgVerses.filter(v => v.hasTag).length } }", id)
            y = M.evaluate("""async id => { const f = F(id), l = f.name.toLowerCase().replace(/[^a-z]/g, '')[0] || 'x', sum = (await get('sum/' + l + '.json'))?.[id]?.[0] ?? E.sum[id]?.[0] ?? '', files = {}; let t = S.nave.topicsFor(E, f, I, TN, VMAP, AT, sum, p => files[p]); while (t.need) { files[t.need] = await get(t.need); t = S.nave.topicsFor(E, f, I, TN, VMAP, AT, sum, p => files[p]) }
              const all = l => l.map(r => 'note' in r ? r.note : [r.t, r.refs]), v = S.lists.allOf(E, f, AT); return { note: t.note, n: t.n, named: t.named, groups: t.groups.map(g => [g.parts, g.cards.map(c => [c.name, c.n, all(c.rows)]), g.see.map(s => 'See ' + S.nave.seeName(s))]), others: t.others.map(o => [o.t, o.s]), lone: t.lone?.t ?? '', tags: !t.lone ? 0 : t.lone.all ? 1 : v.filter(r => t.lone.seen.has(r.join('.'))).length } }""", id)
            lone += bool(x['lone'])
            for z in x: eq(x[z], y[z], (id, z))
        print('ok by topic for', len(ids), 'pages,', lone, 'with a single entry')

    if part('line'): # --- the line to Jesus, everyone's place in it, counting between two people, and what names mean
        x = L.evaluate("() => { const G = __vbApp._gt; return [G.T, G.M, G.K, Object.keys(G.on), [...Array(%d).keys()].map(i => [G.name(i), (r => r ? r[0] + ' ' + r[1] + ':' + r[2] : '')(G.ref(i)), G.cnt(i), G.has(i), G.kids(i), G.note(i), __vbApp.nmSub(i)])] }" % NP)
        eq(x[4], M.evaluate("() => [...Array(%d).keys()].map(i => [G.name(i), G.ref(i)?.t ?? '', G.cnt(i), G.has(i), G.kids(i), G.note(i), S.names.meanOf(MN, i)])" % NP), 'everyone'); eq(x[:4], M.evaluate("() => [G.T, G.M, G.K, Object.keys(G.on)]"), 'the line')
        ins = [i for i, r in enumerate(x[4]) if r[3]]
        a = L.evaluate("l => l.map(i => { const o = {}; __vbApp.gcPlace(o, i); return [o.pgLnH, o.pgLnS.map(s => [s.t, s.c]), o.pgLnT] })", ins); eq(a, M.evaluate("l => l.map(i => { const s = S.line.spotOf(G, i); return [s.h, s.line.map(x => 'n' in x ? [x.n, ''] : [x.name, x.me ? 'me' : '']), s.t] })", ins), 'places in the line')
        line = [int(i) for i in x[3]]; pairs = [[79, 671], [671, 1576], [1576, 671], [1701, 79], [671, 671], [1477, 1715], [57, 1576]] + [[rnd.choice(ins), rnd.choice(ins)] for _ in range(700)] + [[rnd.choice(line), rnd.choice(line)] for _ in range(300)]
        a = L.evaluate("l => l.map(([p, q]) => { const o = {}; Object.assign(__vbApp.state, { overlay: 'gc', gc: { a: p, b: q, k: '', q: '' } }); __vbApp.gcVals(o); return [o.gcN, o.gcH, o.gcS, o.gcRows, o.gcNotes.map(n => n.t), o.gcGoOn, o.gcGoOn ? o.gcGoL : '', o.gcK.map(k => [k.t, k.v])] })", pairs)
        eq(a, M.evaluate("l => l.map(([p, q]) => { const c = S.line.count(G, p, q); return [c.n, c.h, c.s, c.rows, c.notes, !!c.go, c.go ? c.go.both ? 'Show both lines in the tree' : 'Show this line in the tree' : '', S.line.QUICK.map(x => { const k = S.line.quick(G, x); return [k.t, String(k.n)] })] })", pairs), 'counts')
        for q in ['', 'john', 'judah', 'mar', 'pontius', 'xyz', 'a', 'eli', 'simon'] + [''.join(rnd.choice('abeijmnrs') for _ in range(2)) for _ in range(12)]:
            eq(L.evaluate("q => { const o = {}; Object.assign(__vbApp.state, { overlay: 'gc', gc: { a: 79, b: 671, k: 'b', q } }); __vbApp.gcVals(o); return [o.gcL.map(x => [x.n, x.s]), o.gcNo] }", q), M.evaluate("q => { const c = S.lists.choose(E, G, q); return [c.l.map(f => [G.name(f.n), f.who]), c.note] }", q), ('choose', q))
            if q: eq(L.evaluate("q => { const o = {}; Object.assign(__vbApp.state, { overlay: null, gnQ: q, stack: ['gen'] }); __vbApp.gnVals(k => k === 'gen', o); return o.gnHits.map(x => [x.n, x.s]) }", q), M.evaluate("q => S.lists.findKin(E, q).slice(0, 40).map(f => [f.name, S.lists.kinLine(E, f)])", q), ('find', q))
        who = [312, 1701, 1576, 671, 1826, 3009, 1981, 1397] + rnd.sample(range(NP), 500) # the short card of a person
        a = L.evaluate("l => l.map(i => { const o = {}; Object.assign(__vbApp.state, { overlay: 'gtP', gtId: i, stack: ['events'] }); __vbApp.gpVals(o); return [o.gtN, o.gtW, o.gtR, o.gtNo, o.gtRows.map(r => [r.t, r.l.map(c => c.n)]), o.gtMo ? [o.gtMf, o.gtMwO ? o.gtMw + o.gtMt : '', o.gtMa] : 0] })", who)
        eq(a, M.evaluate("l => l.map(i => { const m = S.names.meaning(MN, i); return [G.name(i), F('fp' + i).who, G.ref(i)?.t ?? '', G.note(i) || S.lists.famNote(i), S.lists.kinRows(E, G, i).map(([t, l]) => [t, l.map(x => G.name(x.i) + (x.r ? ' · ' + x.r : ''))]), m ? [m.full, m.word && m.word + m.how, m.note] : 0] })", who), 'cards')
        L.evaluate("__vbApp.setState({ overlay: null, gnQ: '' })"); print('ok', NP, 'people in the line,', len(ins), 'places in it,', len(pairs), 'counts,', len(who), 'cards')

    if part('tree'): # --- the big tree: the same boxes on the same spots, closed and with families opened at random
        L.evaluate("__vbApp.setState({ stack: ['gen'], gnV: 'tree', gnQ: '' })"); L.wait_for_function("() => __vbApp._gt.el.isConnected && __vbApp._gt.el.clientWidth"); GET = "() => __vbApp._gt.N().map(n => [n.id, Math.round(n.x * 100) / 100, n.r, n.t || 0, n.hid || 0, n.t ? 0 : n.cnt]).sort((a, b) => a[0] - b[0])"; opens = []; nb = 0
        for k in range(60):
            x = L.evaluate(GET); y = M.evaluate("o => S.tree.layout(G, Object.fromEntries(o.map(k => [k, true]))).N.map(n => [n.id, Math.round(n.x * 100) / 100, n.r, n.t || 0, n.hid || 0, n.t ? 0 : n.cnt]).sort((a, b) => a[0] - b[0])", L.evaluate("() => Object.keys(__vbApp._gt.S.open).filter(k => __vbApp._gt.S.open[k])")); eq(x, y, ('tree', k)); nb = max(nb, len(x))
            L.evaluate("r => { const b = [...document.querySelectorAll('.gtb')]; __vbApp._gt.toggle(b[Math.floor(r * b.length)].dataset.op) }", rnd.random())
        print('ok 61 trees of up to', nb, 'people')

    if part('family'): # --- the tree of one person, with ancestors, spouses and children opened at random
        who = [57, 671, 1576, 1701, 79, 312, 1319] + rnd.sample([i for i in range(3069)], 90); nb = 0; L.evaluate("() => { const d = document.createElement('div'); d.className = 'vb'; d.style.cssText = 'position:fixed;inset:0;width:390px'; d.innerHTML = '<div class=ftw></div>'; document.body.append(d); window.FT = d.firstChild }")
        for i in who:
            L.evaluate("i => { __vbApp._ftS = {}; Object.assign(__vbApp.state, { stack: ['profile'], profId: 'fp' + i, pgTab: 'family' }); const o = __vbApp.pgVals('profile'); FT._k = null; o.pgFtSet(FT) }", i)
            for _ in range(rnd.randint(1, 6)):
                x = L.evaluate("() => { const B = FT._ftG.box(); return Object.keys(B).map(k => { const n = B[k]._n; return [k, n.id, Math.round(n.x * 100) / 100, n.r, n.dn || 0, n.un || 0, n.more || 0] }).sort((a, b) => a[0] < b[0] ? -1 : 1) }"); s = L.evaluate("() => { const s = FT._ftG.S; return { up: s.up, open: s.open, all: s.all, sib: s.sib } }")
                y = M.evaluate("([i, s]) => { const { t, r0 } = S.fam.layout(E, G, i, s); return t.N.map(n => [n.key, n.id, Math.round(n.x * 100) / 100, n.r - r0, n.dn || 0, n.un || 0, n.more || 0]).sort((a, b) => a[0] < b[0] ? -1 : 1) }", [i, s]); eq(x, y, ('family', i, s)); nb = max(nb, len(x))
                if not L.evaluate("r => { const b = [...FT.querySelectorAll('[data-act]')]; if (!b.length) return false; const x = b[Math.floor(r * b.length)]; x.click(); return true }", rnd.random()): break
        print('ok the trees of', len(who), 'people, up to', nb, 'in one')

    if part('lives'): # --- the timeline: every life, event and age, and who was alive in a year
        L.evaluate("__vbApp.setState({ stack: ['events'], evV: 'lives', overlay: null })"); L.wait_for_function("() => document.querySelector('.tlv .tli h3')")
        eq(L.evaluate("() => __vbApp._tl.P.map(x => [x.i, x.n, x.a, x.b, x.t, x.age])"), M.evaluate("() => S.lives.livesOf(E, G).map(x => [x.i, x.n, x.a, x.b, x.t, x.age])"), 'lives'); eq(L.evaluate("() => __vbApp._tl.EV.map(x => [x.id, x.n, x.y])"), M.evaluate("() => S.lives.marksOf(E).map(x => [x.id, x.n, x.y])"), 'events'); eq(L.evaluate("() => __vbApp._tl.PL.map(p => [p.n, p.l.map(x => [x.n, x.a, x.b, x.t])])"), M.evaluate("() => S.lives.agesOf(WD).map(p => [p.n, p.l.map(x => [x.n, x.a, x.b, x.t])])"), 'world')
        L.evaluate("() => { __vbApp._tl.world(true) }"); M.evaluate("() => { const d = document.createElement('div'); d.className = 'tlv'; d.style.cssText = 'position:fixed;inset:0;width:390px;height:600px'; document.body.append(d); window.TL = S.lives.lives(d, E, G, WD, true, {}); window.TD = d }")
        for y in [-4003, -2347, 0, 1, 30] + [rnd.randint(-4000, 90) for _ in range(120)]:
            s = rnd.choice([.17, .6, 2, 6]); P = lambda a: re.sub(r'\s+', ' ', a).strip()
            x = L.evaluate("([y, s]) => { const t = __vbApp._tl; t.S.S = s; t.S.L = .5; t.lay(); const w = t.el ? 0 : document.querySelector('.tlv').clientWidth; t.S.X = y - .5 * w / s; t.paint(); return [document.querySelector('.tli').textContent, t.P.map(p => [p.i, p.r, p.out])] }", [y, s])
            z = M.evaluate("([y, s]) => { const t = S.lives.state; t.S = s; t.L = .5; t.X = y - .5 * 390 / s; TL.world(true); return TD.querySelector('.tli').textContent }", [y, s]); eq(P(x[0]), P(z), ('year', y, s))
        print('ok the timeline in 125 years')
    if 'L' in dir(): c1.close(); c2.close()

    btn = lambda g, n, **k: g.get_by_role('button', name=n, **k).first; D = 'dialog[open]'; h1 = lambda g, t: g.locator('header h1', has_text=t).last.wait_for()
    if part('pages'): # --- the pages themselves: lists open the drawer, its button the profile, and Back returns to the same place
        # the pictures are there without a tap, and the button at the foot of the tree is one line high
        c, g = trial(b, '#library/people'); g.locator('li', has_text=re.compile('^Aaron')).locator('.pic').wait_for()
        SEEN = "async () => { const l = [...document.querySelectorAll('main .pic')].filter(i => i.getBoundingClientRect().top < innerHeight && getComputedStyle(i).backgroundImage.startsWith('url')); return Promise.all(l.map(e => new Promise(ok => { const i = new Image(), s = getComputedStyle(e).backgroundImage.slice(5, -2); i.onload = () => ok(i.naturalWidth > 0 ? '' : 'empty ' + s); i.onerror = () => ok('failed ' + s); setTimeout(() => ok('slow ' + s), 5000); i.src = s }))) }"
        for _ in range(8): # Safari's engine fetches the pictures one after the other, so on a busy computer the first look can be too early
            r = g.evaluate(SEEN)
            if len(r) > 3 and not any(r): break
            g.wait_for_timeout(500)
        assert len(r) > 3 and not any(r), r
        g.goto(NEXT + '#library/gen'); g.locator('.gtf .go').wait_for(); r = g.evaluate("[document.querySelector('.gtf .go').offsetHeight, ...[...document.querySelectorAll('.gtf button')].map(b => b.getBoundingClientRect().right)]"); assert r[0] <= 46 and r[1] < r[2] - 60 and r[3] <= 375, r; c.close()
        c, g = trial(b, '#library'); btn(g, re.compile('^People and places')).click(); h1(g, 'People and places'); btn(g, 'David').click(); g.locator(D + ' h2', has_text='David').first.wait_for(); btn(g, 'Open profile').click(); g.locator('h1', has_text='David').wait_for(); assert g.url.endswith('#library/people/fp671') and not g.locator(D).count()
        g.locator('figcaption', has_text='Open Bible Images').first.wait_for(); btn(g, re.compile('^Family')).click(); g.locator('.ftw .gtn.t', has_text='David').wait_for(); assert g.url.endswith('/family'); btn(g, 'Name meanings').count(); g.get_by_role('switch', name='Name meanings').click(); g.locator('.ftw .gtn.t small', has_text=re.compile('beloved', re.I)).wait_for()
        n = g.locator('.ftw .gtp').count(); g.locator('.ftw .gtb', has_text='↑').first.click(); g.wait_for_timeout(500); assert g.locator('.ftw .gtp').count() > n; g.locator('.ftw .gtn', has_text='Jesse').first.click(); g.locator(D + ' h2', has_text='Jesse').wait_for(); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        btn(g, 'Count generations').click(); g.locator(D + ' [role=status]', has_text='32').wait_for(); btn(g, re.compile('^David to Jesus, in Matthew')).click(); g.locator(D + ' [role=status]', has_text='27').wait_for(); btn(g, re.compile('^Show')).click(); h1(g, 'Genealogy'); g.locator('.gtc.ph').wait_for(state='attached'); assert g.locator('.gtn.pt').count() > 28
        g.go_back(); g.locator('.ftw .gtn.t', has_text='David').wait_for(); btn(g, re.compile('^Verses')).click(); btn(g, 'By topic').click(); g.get_by_role('heading', name='Reign').wait_for(); btn(g, re.compile('^A shepherd')).click(); g.locator(D, has_text='1 Samuel 16:11').wait_for(); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        g.go_back(); h1(g, 'People and places'); btn(g, 'Places').click(); g.get_by_role('slider', name='Jump to letter').focus(); g.keyboard.press('ArrowDown'); btn(g, re.compile('^Baal')).wait_for(); g.fill('input[type=search]', 'jericho'); btn(g, re.compile('^Jericho')).click(); btn(g, 'Open profile').click(); h1(g, 'Jericho'); g.locator('[aria-label^="Map of Jericho"] svg').first.wait_for(); g.go_back(); h1(g, 'People and places'); assert g.input_value('input[type=search]') == 'jericho'
        g.goto(NEXT + '#library/events'); btn(g, 'Patriarchs').click(); btn(g, re.compile('Birth of Isaac|Covenant')).click(); g.locator(D).wait_for(); btn(g, 'Open profile').click(); g.locator('section', has_text='Summary').first.wait_for(); g.go_back(); h1(g, 'Events'); assert btn(g, 'Patriarchs').get_attribute('aria-pressed') == 'true'; c.close()
        c, g = trial(b, '#library/people/fp99999'); g.get_by_text('Verbo has no page for this.').wait_for(); c.close(); print('ok the pages')

    T = "([s, k, p]) => { const e = document.querySelector(s); for (const [i, x, y] of p) (document.elementFromPoint(x, y) ?? e).dispatchEvent(new PointerEvent('pointer' + k, { pointerId: i, clientX: x, clientY: y, bubbles: true, pointerType: 'touch' })) }"
    if part('touch'): # --- the tree and the timeline under fingers: drag, pinch, follow the line, open a family, count, meanings
        c, g = trial(b, '#library/gen', has_touch=True); g.locator('.gtn').first.wait_for(); pos = lambda i: g.locator(f'.gtn[data-id="{i}"]').bounding_box(); ev = lambda k, *p: g.evaluate(T, ['.gtv', k, [list(x) for x in p]])
        a = pos(79); ev('down', (1, 200, 600)); [ev('move', (1, 200, 600 - 20 * i)) or g.wait_for_timeout(16) for i in range(1, 11)]; g.wait_for_timeout(120); ev('up', (1, 200, 400)); g.wait_for_timeout(500); z = pos(79); assert 150 <= a['y'] - z['y'] <= 260, (a, z)
        ev('down', (1, 150, 500)); ev('down', (2, 250, 500)); [ev('move', (1, 150 - 5 * i, 500), (2, 250 + 5 * i, 500)) for i in range(1, 9)]; ev('up', (1, 110, 500), (2, 290, 500)); g.wait_for_timeout(400); w = pos(79)['width']; assert 150 < w < 199, w
        btn(g, 'See the whole tree').click(); g.wait_for_timeout(700); assert g.locator('.gtn[data-id="1576"]').is_visible() and pos(1576)['y'] < 844; btn(g, 'Zoom back in').click(); g.wait_for_timeout(700)
        for _ in range(3):
            if btn(g, 'Back to Adam').count(): btn(g, 'Back to Adam').click(); g.wait_for_timeout(1100)
        btn(g, 'Follow the line to Jesus').click(); btn(g, 'Stop').wait_for(); g.wait_for_timeout(1500); assert pos(79)['y'] < 60; btn(g, 'Back to Adam').wait_for(timeout=40000); assert abs(pos(1576)['x'] + 55 - 195) < 60
        btn(g, 'Back to Adam').click(); g.wait_for_timeout(1200); btn(g, re.compile('Open the family of Cain')).click(); g.locator('.gtn', has_text='Enoch').first.wait_for(); g.wait_for_timeout(600); btn(g, 'Close the family of Cain').wait_for()
        g.get_by_role('button', name='Meanings').click(); g.locator('.gtn[data-id="79"] small', has_not_text='Genesis').wait_for(); g.reload(); g.locator('.gtn[data-id="79"] small', has_not_text='Genesis').wait_for(); g.locator('.gtn[data-id="79"]').click(); g.locator(D, has_text='Name means').wait_for(); g.locator(D).get_by_role('button', name='Seth').click(); g.wait_for_timeout(900); assert not g.locator(D).count() and 'on' in g.locator('.gtn[data-id="2484"]').get_attribute('class')
        g.fill('input[type=search]', 'ruth'); btn(g, re.compile('^Ruth')).click(); g.locator(D + ' h2', has_text='Ruth').wait_for(); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached'); g.fill('input[type=search]', 'esau'); btn(g, re.compile('^Esau')).click(); g.locator('.gtn.on', has_text='Esau').wait_for()
        btn(g, 'List').click(); btn(g, 'Kings').click(); btn(g, re.compile('^Jehoshaphat')).click(); g.locator(D + ' h2', has_text='Jehoshaphat').wait_for(); assert g.locator(D + ' [aria-pressed=true]', has_text='Family').count(); g.reload(); btn(g, 'Twelve tribes').wait_for(); assert not g.locator('.gtv').count(); c.close()
        c, g = trial(b, '#library/events', has_touch=True); btn(g, 'Lives').click(); g.locator('.tlb').first.wait_for(); yr = lambda: g.locator('.tli h2').inner_text(); a = yr(); ev = lambda k, *p: g.evaluate(T, ['.tlv', k, [list(x) for x in p]])
        ev('down', (1, 300, 500)); [ev('move', (1, 300 - 12 * i, 500)) for i in range(1, 9)]; g.wait_for_timeout(120); ev('up', (1, 204, 500)); g.wait_for_timeout(500); assert yr() != a; btn(g, 'David', exact=True).click(); g.wait_for_timeout(900); assert yr() == '1085 BC', yr(); g.locator('.tli button', has_text='Samuel').count(); btn(g, 'World').click(); g.locator('.tli', has_text='World:').wait_for(); g.locator('.tlw .tlb:visible').first.click(); g.locator(D + ' p').first.wait_for(); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        g.get_by_role('slider', name='Year').focus(); g.keyboard.press('PageDown'); assert yr() == '1135 BC', yr(); btn(g, 'Zoom in').click(); g.wait_for_timeout(500); g.locator('.tli button').first.click(); g.locator(D, has_text='Open profile').wait_for(); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached'); btn(g, 'About these dates').click(); g.locator(D, has_text='Floyd Nolen Jones').wait_for(); c.close(); print('ok under fingers')

    if part('axe'): # --- accessibility and room, in two themes, on a phone and a tablet, and with the largest text
        AXE = (R / 'next/node_modules/axe-core/axe.min.js').read_text(); K = "async () => (await axe.run(document, { resultTypes: ['violations'] })).violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + (n.any[0]?.message || ''))])"
        def check(g, w): g.wait_for_timeout(500); g.evaluate(AXE); v = g.evaluate(K); BAD.append((w, v)) if v else None; None if g.evaluate("document.documentElement.scrollWidth <= innerWidth") else BAD.append((w, 'too wide'))
        small = "(() => { const tapOf = e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'), on = a.content !== 'none' && a.position === 'absolute'; return [Math.max(r.width, on ? parseFloat(a.width) || 0 : 0), Math.max(r.height, on ? parseFloat(a.height) || 0 : 0)] }; return [...document.querySelectorAll('main button, main a, main input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.top < innerHeight && tapOf(e)[1] < 43.5 && !e.closest('.gtv,.ftw,.tlv,figcaption') && !e.matches('.inline') && getComputedStyle(e).display !== 'inline' }).map(e => e.outerHTML.slice(0, 160)) })()"
        for th in ('eink', 'dark'):
            for vp in ((390, 844), (1366, 1024)):
                for h, w, do in (('people', 'ul button', None), ('events', 'ul button', None), ('events', 'ul button', 'Lives'), ('gen', '.gtn', None), ('gen', '.gtn', 'List'), ('people/fp671', 'figure', None), ('people/fp671/family', '.ftw .gtn', None), ('people/fp671/verses', 'main .font-serif', 'By topic'), ('people/fl637', '[aria-label^="Map of"] svg', None), ('people/fe100', 'main section', None)):
                    c, g = trial(b, '#library/' + h, prefs=dict(theme=th), viewport=dict(width=vp[0], height=vp[1])); g.locator(w).first.wait_for()
                    if do: btn(g, do).click(); g.wait_for_timeout(500)
                    check(g, (th, vp, h, do)); s = g.evaluate(small); BAD.append((th, vp, h, do, s)) if s else None; c.close()
            c, g = trial(b, '#library/gen', prefs=dict(theme=th)); g.locator('.gtn[data-id="79"]').click(); g.locator(D, has_text='Open profile').wait_for(); check(g, 'card'); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached'); btn(g, 'Count generations').click(); g.locator(D).wait_for(); check(g, 'count'); btn(g, re.compile('^To')).click(); check(g, 'choose'); c.close()
        for h, w in (('people', 'ul button'), ('events', 'ul button'), ('people/fp671/family', '.ftw .gtn'), ('gen', '.gtn')): c, g = trial(b, '#library/' + h, prefs=dict(ts=2), viewport=dict(width=340, height=700)); g.locator(w).first.wait_for(); check(g, ('large', h)); c.close()
        assert not BAD, '\n'.join(str(x)[:900] for x in BAD); print('ok axe')
    if part('data'): # --- only names of the trial are used
        c, g = trial(b, '#library/gen'); g.locator('.gtn').first.wait_for(); g.get_by_role('button', name='Meanings').click(); btn(g, 'List').click(); g.goto(NEXT + '#library/events'); btn(g, 'Lives').click(); btn(g, 'World').click(); k = g.evaluate("Object.keys(localStorage)"); assert all(x.startswith('vnext-') for x in k) and {'vnext-names', 'vnext-gnview', 'vnext-evview', 'vnext-tlworld'} <= set(k), k; c.close(); print('ok saved names')
    b.close()
left = [e for e in page_errors if not noise(e)]; assert not left, left[:3]; print('ok')
