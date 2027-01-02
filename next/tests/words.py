"""Concordance, Most used words and the letters of the trial, beside the real live app: the same rows, forms, counts, filters, verses and order, for words chosen at random.  VERBO_TEST_ENGINE=webkit for Safari's engine.
Give a name to run one part:  python3 next/tests/words.py conc      (conc, orig, used, letters, pages, look, speed)     SEED=, N= how many words"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); N = int(os.environ.get('N', 300)); ONLY = sys.argv[1:]
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
# every fault is gathered, so one run shows all of them
BAD = []
part = lambda k: not ONLY or k in ONLY
DATA = R / 'data'; IX = json.loads((DATA / 'conc/en-index.json').read_text()); VM = json.loads((DATA / 'conc/vmap.json').read_text()); OT = sum(sum(b) for b in VM[:39])
BK = json.loads((R / 'next/src/gen/app.json').read_text())['books']
MIX = {'destroy', 'place', 'places', 'against', 'made', 'than'}  # one number stands for a Hebrew and for a Greek word: the live app counts them as one

# the lists on their own, so hundreds of answers can be compared
tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
(tmp / 'all.ts').write_text(f"export * as D from '{S}/words/data'\nexport * as F from '{S}/lib/files'\nexport * as T from '{S}/study/text'\nexport * as E from '{S}/study/data'\n")
subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
LIB = (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')

def live(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(60000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    g.evaluate("""async () => { const A = __vbApp; A.stLoad(); await A.nedFact(); A.push('conc', { ccTab: 'G', ccQ: '', ccL: 'a' });
      window.wait = async f => { for (let i = 0; i < 600; i++) { const v = f(); if (v) return v; await new Promise(r => setTimeout(r, 50)); } throw new Error('no answer: ' + f); };
      // one page as it would be drawn, with every row
      window.A0 = () => A._fx; window.look = (st, all) => { const k = A.lzN; if (all) A.lzN = (p, key) => ({ key, n: 1e5, more: false }); const was = {}; for (const x in st) was[x] = A.state[x]; Object.assign(A.state, st); try { const o = A.xVals(st.stack[st.stack.length - 1]); return o; } finally { A.lzN = k; Object.assign(A.state, was); } }; }""")
    g.evaluate("() => wait(() => { const o = look({ stack: ['conc'], ccTab: 'G', ccQ: '', ccL: 'a' }); return o.ccORows.length && A0() && look({ stack: ['conc'], ccTab: 'en', ccQ: '', ccL: 'a' }).ccRows.length; })"); return c, g
def trial(b, hash='', th='eink', w=390, h=844, **k):
    c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', bypass_csp=True, **k); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs'))localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s'}))" % th); g.goto(NEXT + hash); return c, g
def lib(b):
    c, g = trial(b); g.evaluate(LIB + ';window.S = S'); g.evaluate("b => { window.BK = b; }", [x[0] for x in BK])
    g.evaluate("""async () => { window.need = async (...f) => { for (const x of f) { await S.F.want(x); if (!S.F.held(x)) throw new Error('no ' + x); } return S.F.held(f[f.length - 1]); };
      window.IX = await need('conc/en-index.json'); window.VM = await need('conc/vmap.json'); window.L = { G: await need('lex/G.json'), H: await need('lex/H.json') }; await S.D.prepare(L.G); await S.D.prepare(L.H); window.E = await S.E.loadEnts(); }"""); return c, g
def same(a, z, what):
    if a == z: return
    if isinstance(a, dict): bad = {k: (a[k], z[k]) for k in a if a[k] != z.get(k)}; k = next(iter(bad)); a, z = bad[k]; what = (what, k)
    if isinstance(a, list) and isinstance(z, list): i = next((i for i, (x, y) in enumerate(zip(a, z)) if x != y), min(len(a), len(z))); raise AssertionError((what, 'row', i, 'of', len(a), len(z), 'live', a[i:i + 2], 'trial', z[i:i + 2]))
    raise AssertionError((what, 'live', a, 'trial', z))

with sync_playwright() as pw:
    b = launch(pw)
    if any(part(k) for k in ('conc', 'orig', 'used', 'letters')): cl, g = live(b); c2, m = lib(b)

    if part('conc'): # --- the lists of English words: every letter, and searches
        qs = [''] * 26 + ['lov', 'love', 'loved', 'a', 'god', 'zz', 'baptiz', 'the'] + [rnd.choice(IX)[0][:rnd.randint(2, 6)] for _ in range(60)]
        n = tags = 0; NUM = dict(IX); HAVE = {w for f in (DATA / 'conc/en').glob('*.json') for w in json.loads(f.read_text())}
        for i, q in enumerate(qs):
            l = 'abcdefghijklmnopqrstuvwxyz'[i] if i < 26 else 'a'
            a = g.evaluate("([l, q]) => look({ stack: ['conc'], ccTab: 'en', ccQ: q, ccL: l }, true).ccRows.map(r => [r.a, r.c, r.tag])", [l, q])
            z = m.evaluate("([l, q]) => { const f = S.D.forms(IX); return S.D.english(IX, l, q).map(([w, n]) => { const L = E.by[S.D.cap(w)] || [], k = L[0] && S.D.cap(L[0].kind), one = L.every(f => f.kind === L[0].kind); return [S.D.cap(w), S.D.lineOf(f, w, n), L.length === 1 ? k : L.length && one ? L.length + ' ' + (k === 'Person' ? 'people' : k.toLowerCase() + 's') : '']; }); }", [l, q])
            z = z[:300] if q else z
            for x, y in zip(a, z): # which words have no list of verses: here as the data says, in the live app by a guess
                w = y[0].lower()
                if NUM[w] >= 1000: assert ('too common' in y[1]) == (w not in HAVE), y; x[1] = y[1] = ''
            same(a, z, (l, q)); n += len(z); tags += sum(1 for x in z if x[2])
        print('ok', n, 'rows of English words,', tags, 'with a person, place or event')
        # --- the page of a word: forms, filters, cards, most in, and every verse with its Greek or Hebrew word
        ws = ['love', 'god', 'abba', 'grace', 'the', 'jesus', 'aaron', 'lord'] + sorted(MIX) + [x[0] for x in rnd.sample(IX, N)]; vs = 0
        READ = """async ([w, f]) => { const st = { stack: ['concW'], ccW: w, ccF: f.k === 'all' ? 'all' : f.k ? f.k.slice(1) : '0', ccT: f.t, ccB: f.b, ccMore: 1e6, ccBOpen: true }; await wait(() => !look(st).cwWait); const A = __vbApp, seg = A.ccSegs; A.ccSegs = () => []; const o = look(st); A.ccSegs = seg;
          return { sub: o.cwSub, common: o.cwCommon, forms: o.cwForms.map(x => x.name + ' ' + x.n), pills: o.cwPills.map(x => x.n), books: o.cwBooks.map(x => x.name), senses: o.cwSenses.map(x => [x.id, x.lemma, x.t.replace(' \\u00b7 ', '|'), x.n]), more: o.cwSensesN || '', most: o.cwMost ? o.cwMost.map(x => x.name) : [], heads: o.cwGroups.map(x => [x.name, x.n, x.lines.length]), lines: [].concat(...o.cwGroups.map(x => x.lines.map(y => [y.ref, y.s]))) }; }"""
        MINE = """async ([w, f]) => { const F = await need('conc/en/' + w[0] + '.json'), D = S.D, U = D.usesOf(F, VM, w), n = (IX.find(x => x[0] === w) || [0, 0])[1], fm = D.forms(IX), num = x => x.toLocaleString('en-US'), W = k => D.word(L, k), base = { sub: n ? D.count(n, 'verse') + ' in the King James Version' : '', common: !U && n > 0, forms: D.family(fm, w).map(x => x + ' ' + num(fm.n.get(x) || 0)) };
          if (!U) return { ...base, pills: [], books: [], senses: [], more: '', most: [], heads: [], lines: [] };
          const V = D.filtered(U, f), se = D.senses(U), none = U.filter(u => !u.k).length, heads = []; for (const u of V.show) { const h = heads[heads.length - 1]; if (h && h[0] === BK[u.b]) h[2]++; else heads.push([BK[u.b], D.count(V.books.find(x => x[0] === u.b)[1], 'verse'), 1]); }
          return { ...base, pills: [V.all, V.ot, V.nt].map(num), books: V.books.map(x => BK[x[0]] + ' ' + x[1]), senses: se.slice(0, 10).map(([k, c]) => { const x = W(k); return [k, x ? x.lem : k, x ? [x.tr, x.gl.split(':')[0].trim()].filter(Boolean).join('|') : '', D.count(c, 'verse')]; }).concat(none ? [['', '', 'No Greek or Hebrew word matched', D.count(none, 'verse')]] : []), more: se.length > 10 ? 'The 10 found most, of ' + se.length + ' words.' : '', most: f.b === null && V.most.length > 1 ? V.most.map(x => BK[x[0]] + ' ' + x[1]) : [], heads, lines: V.show.map(u => [BK[u.b] + ' ' + u.c + ':' + u.v, u.k ? (W(u.k) || {}).tr || u.k : '']) }; }"""
        for w in ws:
            F = json.loads((DATA / f'conc/en/{w[0]}.json').read_text()).get(w); fs = [dict(k='all', t='all', b=None)]
            if F and w not in MIX:
                p = 0; u = []
                for d, s in zip(*F): p += d; u.append((p < OT, s))
                x = rnd.choice(u); y = rnd.choice(u); fs += [dict(k=('H' if x[0] else 'G') + str(x[1]) if x[1] else '', t='all', b=None), dict(k='all', t='ot' if y[0] else 'nt', b=None)]
            for f in fs:
                a = g.evaluate(READ, [w, f]); z = m.evaluate(MINE, [w, f])
                if w in MIX: a['senses'] = z['senses'] = a['more'] = z['more'] = 0  # shown apart here
                same(a, z, (w, f)); vs += len(z['lines'])
                if f['t'] != 'all' and z['heads']:
                    f = {**f, 'b': [x[0] for x in BK].index(rnd.choice(z['heads'])[0])}; same(g.evaluate(READ, [w, f]), m.evaluate(MINE, [w, f]), (w, f))
        for w in MIX: d = m.evaluate("async w => { const U = S.D.usesOf(await need('conc/en/' + w[0] + '.json'), VM, w); return S.D.senses(U).every(([k, n]) => U.filter(u => u.k === k).every(u => (u.b < 39) === (k[0] === 'H'))); }", w); assert d, w
        print('ok the pages of', len(ws), 'English words,', vs, 'verses')
        # --- the words of a verse: what is marked, and which names are links. A name that is the word itself is a link in both, and is marked as well here
        # The live reference has a few KJV chapters built in. Some verses differ from data/kjv (a comma, Judea for Judæa). Compare the marks against the actual text in each source, not a different spelling.
        OLD = {}
        for bk, cs in json.loads(next(R.glob('data/embed*.json')).read_text())['L']['kjv'].items():
            K_ = json.loads((R / f'data/kjv/{[x[0] for x in BK].index(bk)}.json').read_text())
            for c_, vs_ in cs.items():
                now = K_[c_] if isinstance(K_, dict) else K_[int(c_)]
                for i_, old in enumerate(vs_):
                    if old != now[i_]: OLD[(bk, c_, i_ + 1)] = re.sub(r'\s', '', old)
        assert 0 < len(OLD) < 40, len(OLD)
        k = 0; ligature_checked = False
        for w in rnd.sample([x[0] for x in IX if len(x[0]) > 2], 40) + ['love', 'aaron', 'jerusalem', 'ans']:
            a = g.evaluate("async w => { const st = { stack: ['concW'], ccW: w, ccF: 'all', ccT: 'all', ccB: null, ccMore: 0 }, rd = () => look(st).cwGroups.flatMap(x => x.lines).slice(0, 6); await wait(() => !look(st).cwWait && rd().every(l => l.segs[0].t !== 'Loading…')); return rd().map(l => [l.ref, l.segs.map(x => x.t + (x.isLink ? x.post || '' : '')).join(''), l.segs.filter(x => x.isHit).map(x => x.t), l.segs.filter(x => x.isLink).map(x => x.t)]); }", w)
            for r, t, hit, links in a:
                bk, cv = r.rsplit(' ', 1); ch, v = cv.split(':'); z = m.evaluate("async ([w, b, c, v]) => { const t = (await need('kjv/' + b + '.json'))[c][v - 1], s = S.T.link(E, [t])[0], rx = new RegExp(S.D.hitOf(w).source, 'gi'); return [t, s.filter(x => !x.to).flatMap(x => x.t.match(rx) || []), s.filter(x => x.to).map(x => x.t), rx.test(t)]; }", [w, [x[0] for x in BK].index(bk), ch, int(v)])
                if OLD.get((bk, ch, int(v))) == re.sub(r'\s', '', t):
                    # Run the same Trial highlighting/segmentation against the
                    # live embedded text. A ligature can change an ASCII word
                    # boundary; comparing marks from different text is invalid.
                    old_hit = m.evaluate("([w, t]) => { const s = S.T.link(E, [t])[0], rx = new RegExp(S.D.hitOf(w).source, 'gi'); return s.filter(x => !x.to).flatMap(x => x.t.match(rx) || []); }", [w, t])
                    assert hit == old_hit, (w, r, t, hit, old_hit, z)
                    if w == 'ans' and r == 'John 4:45':
                        assert hit == [] and z[1] == ['ans'] and z[3], (t, hit, z)
                        ligature_checked = True
                    k += 1; continue
                assert re.sub(r'\s', '', t) == re.sub(r'\s', '', z[0]) and hit == z[1] and links == z[2], (w, r, t, hit, links, z); assert z[3], ('not in the verse', w, r); k += 1
        assert ligature_checked, 'the embedded/full KJV ligature regression was not exercised'
        print('ok the words marked and the names linked in', k, 'verses (including both KJV spellings of John 4:45)')

    if part('orig'): # --- Hebrew and Greek: every letter, every group of numbers, and searches
        n = 0
        for t in 'HG':
            L = json.loads((DATA / f'lex/{t}.json').read_text()); gl = [str(e[3]).lower() for e in L.values()]; tr = [e[1] for e in L.values()]
            Q = [(l, '') for l in 'abcdefghijklmnopqrstuvwxyz'] + [(str(i), '') for i in range(1, 8674 if t == 'H' else 5624, 500)] + [('a', q) for q in ('love', '26', t.lower() + '7', '430', 'king', 'agap')] + [(rnd.choice(('a', '501')), (re.findall('[a-z]+', rnd.choice(gl)) or ['god'])[0] if i % 3 else rnd.choice(tr)[:4].lower().strip() or 'a') for i in range(50)]
            for by, q in Q:
                a = g.evaluate("([t, by, q]) => look({ stack: ['conc'], ccTab: t, ccQ: q, ccL: by }, true).ccORows.map(r => [r.lemma, r.tr, r.gl, r.sub, r.x || '', r.hasTag ? r.tag : ''])", [t, by, q]); z = m.evaluate("([t, by, q]) => S.D.original(L[t], by, q.trim().toLowerCase()).map(f => { const r = f(); return [r.lem, r.tr, r.gl, r.sub, r.also, r.tag]; })", [t, by, q])
                same(a, z[:300 if q else 1500], (t, by, q)); n += len(z)
        print('ok', n, 'rows of Hebrew and Greek words')

    if part('used'): # --- the counts, in order, for the Bible, a testament and a book, with and without the small words
        g.evaluate("async () => { __vbApp.push('words', { tw: { l: 'or' } }); await wait(() => __vbApp.twAll('or') && __vbApp.twAll('en')); }"); m.evaluate("async () => { for (const k of ['en', 'orig']) await S.D.readCounts(await need('words/' + k + '.json')); window.A = { en: S.D.counts(await need('words/en.json')), or: S.D.counts(await need('words/orig.json')) }; }")
        # two numbers of five figures (G20447, G20833) have no entry: the live app shows them as other words, G447 and G833. Here they stand under their number
        assert m.evaluate("() => ['G20447', 'G20833'].every(k => A.or.some(x => x.w === k) && S.D.word(L, k) === null)"); g.evaluate("() => { const C = __vbApp._twC; C.or = C.or.filter(x => x.w.length < 6); __vbApp._twL = {}; }"); m.evaluate("() => { A.or = A.or.filter(x => x.w.length < 6); }")
        n = 0; ens = ['love', 'son', 'king', 'x', 'wat']
        for l in ('en', 'or'):
            for s, bk in [('all', 0), ('old', 0), ('new', 0)] + [('book', i) for i in rnd.sample(range(66), 8)]:
                for sm in (False, True):
                    o = rnd.choice(('most', 'least', 'az')); q = rnd.choice(['', ''] + ens)
                    a = g.evaluate("T => { const o = {}, A = __vbApp, was = A.state.tw; A.state.tw = T; A.twVals(n => n === 'words', o); A.state.tw = was; return o.twR.map(r => [r.k, r.w, r.sub, r.n, r.pc]); }", dict(s=s, b=bk, l=l, sm=sm, n=1e6, q=q, o=o))
                    z = m.evaluate("([l, s, b, sm, o, q]) => { const X = l === 'or' ? L : null, all = S.D.ranked(A[l], X, s, b, sm), top = all[0].n; return S.D.arranged(all, X, q, o).map(y => { const w = X && S.D.word(X, y.x.w); return [String(y.r), w ? w.lem : y.x.w, w ? w.tr + ', ' + w.gl : '', y.n.toLocaleString('en-US'), Math.max(1.5, y.n / top * 100).toFixed(1) + '%']; }); }", [l, s, bk, sm, o, q])
                    same(a, z, (l, s, bk, sm, o, q)); n += len(z)
        print('ok', n, 'rows of the most used words')
        W = {l: [x.split('|') for x in json.loads((DATA / f'words/{f}.json').read_text())['w']] for l, f in (('en', 'en'), ('or', 'orig'))}; n = k = 0
        for l in ('en', 'or'):
            for w, c in rnd.sample([x for x in W[l] if len(x[0]) < 6 or l == 'en'], N // 3) + [x for x in W[l] if x[0] in ('Lord', 'love', 'H430', 'G26')]:
                bk = int(rnd.choice(c.split(',')).split('.')[0])
                a = g.evaluate("async ([l, w, b]) => { const V = await wait(() => __vbApp.twVerses({ l, w }, b)); return V.map(v => [v.r, v.p.map(p => [p.t, p.m])]); }", [l, w, bk]); z = m.evaluate("async ([l, w, b]) => S.D.versesOf(w, b, await need('bsb/' + b + '.json'), l === 'or' ? await need('ilx/' + b + '.json') : null).map(v => [BK[b] + ' ' + v.c + ':' + v.v, v.p.filter(p => p.t).map(p => [p.t, p.m])])", [l, w, bk])
                same(a, z, (l, w, bk)); assert z, (l, w, bk); n += len(z); k += 1
        print('ok', n, 'verses of', k, 'words by book')

    if part('letters'): # --- the letters, the words that begin with them, and numbers written with letters
        g.evaluate("async () => { __vbApp.push('alph', { al: null }); __vbApp.alWords('h0'); await wait(() => __vbApp.alWords('h0')); }"); r = 0
        for he, ln in ((True, 22), (False, 24)):
            for i in range(ln):
                a = g.evaluate("k => __vbApp.alWords(k).map(w => [w.l, w.t, w.g, w.s])", ('h' if he else 'g') + str(i)); z = m.evaluate("async ([he, i]) => S.D.begins(await need('words/roots1.json'), L, he, (he ? S.D.HE : S.D.GR)[i][0]).map(w => [w.lem, w.tr, w.gl, w.pos + ' · ' + S.D.count(w.n, 'time')])", [he, i]); same(a, z, (he, i)); r += len(z)
        a = g.evaluate("() => { const A = __vbApp, out = []; const o = {}, was = A.state.al; for (let n = 1; n < 10000; n += 7) { A.state.al = { v: 'n', q: String(n) }; A.alVals(p => p === 'alph', o); out.push([o.alH, o.alHp, o.alG, o.alGp]); } A.state.al = was; return out; }"); z = m.evaluate("() => { const j = p => p.map(x => x.toLocaleString('en-US')).join(' + '), out = []; for (let n = 1; n < 10000; n += 7) { const h = S.D.hebrew(n), k = S.D.greek(n); out.push([h.r, j(h.p), k.r, j(k.p)]); } return out; }"); same(a, z, 'numbers')
        print('ok 46 letters,', r, 'words that begin with them,', len(a), 'numbers')
    if any(part(k) for k in ('conc', 'orig', 'used', 'letters')): cl.close(); c2.close()

    if part('pages'): # --- the pages themselves, as a person uses them
        c, h = trial(b, '#library'); B = lambda n, **k: h.get_by_role('button', name=n, **k); H1 = lambda n: h.get_by_role('heading', name=n, level=1, exact=True).wait_for()
        rows = lambda: h.locator('main ul > li').count(); word = lambda: h.get_by_role('dialog', name='Word study'); shut = lambda: (h.locator('dialog[open]').last.get_by_role('button', name='Close', exact=True).click(), h.wait_for_timeout(400))
        h.get_by_label('Search your library').fill('concordance'); B(re.compile('^Concordance')).first.click(); H1('Concordance'); B(re.compile('^Aaronites? ')).first.wait_for(); assert rows() <= 81, rows()
        s = h.get_by_role('slider', name='Jump to letter'); s.focus(); h.keyboard.press('ArrowDown'); h.get_by_role('heading', name='B', exact=True).wait_for(); assert s.get_attribute('aria-valuetext') == 'B'
        for _ in range(60): # more rows come as the end comes near, then the button for the next letter
            if B('Next: C', exact=True).count(): break
            h.evaluate("() => { const e = document.querySelector('main .overflow-y-auto'); e.scrollTop = e.scrollHeight; }"); h.wait_for_timeout(60)
        B('Next: C', exact=True).click(); h.get_by_role('heading', name='C', exact=True).wait_for(); assert h.evaluate("document.querySelector('main .overflow-y-auto').scrollTop") == 0
        f = h.get_by_label('Find an English word'); f.fill('qqq'); h.get_by_text('No KJV word starts with “qqq”.').wait_for(); f.fill('lov'); B(re.compile('^Love ?Forms')).click()
        d = h.locator('dialog[open]'); d.get_by_text('verses in the King James Version').wait_for(); d.get_by_text('Greek and Hebrew behind it').wait_for(); d.get_by_role('button', name=re.compile('H157')).click(); word().get_by_text('Strong’s H157').wait_for(); shut(); B(re.compile(r'^See all \d+ verses')).click()
        h.get_by_role('heading', name='Love', exact=True).wait_for(); h.locator('mark').first.wait_for(); assert h.evaluate("[...document.querySelectorAll('main mark')].every(m => m.textContent.toLowerCase() === 'love')")
        B(re.compile('^New Testament')).click(); h.wait_for_function("document.querySelector('main ul h3').textContent.startsWith('Matthew')"); B(re.compile('G25 ')).first.click(); h.wait_for_function("[...document.querySelectorAll('main li [aria-label*=\"Strong’s\"]')].every(x => x.getAttribute('aria-label').includes('G25.'))"); B('Book', exact=True).click(); h.get_by_role('group', name='Book', exact=True).get_by_role('button', name=re.compile(r'^John \d')).click(); h.wait_for_function("document.querySelectorAll('main ul h3').length === 1 && document.querySelector('main ul h3').textContent.startsWith('John')")
        h.locator('main li button[aria-label$="Show the verse"]').first.click(); h.get_by_role('dialog', name='Verse', exact=True).wait_for(); shut(); h.locator('main li button[aria-label$="Show the word"]').first.click(); word().get_by_text('Strong’s G25').wait_for(); shut()
        B(re.compile('^loved ')).click(); h.get_by_role('heading', name='Loved', exact=True).wait_for(); assert '/loved' in h.url; h.go_back(); f.wait_for(); assert f.input_value() == 'lov'
        h.goto(NEXT + '#library/conc/the'); h.get_by_text('too common to list every verse').wait_for(); h.goto(NEXT + '#library/conc/zzz'); h.get_by_text('doesn’t have the word').wait_for(); h.goto(NEXT + '#library/conc/aaron'); h.locator('main li mark').first.click(); h.get_by_role('dialog', name='Person').wait_for(); shut(); B('Back', exact=True).click(); H1('Concordance')
        B('Hebrew', exact=True).click(); h.locator('main li button').first.wait_for(); h.locator('main li button').first.click(); word().get_by_text(re.compile('Strong’s H')).wait_for(); shut(); B('By number', exact=True).click(); h.get_by_role('heading', name='1–500', exact=True).wait_for(); n = h.get_by_role('slider', name='Jump to number'); n.focus(); [h.keyboard.press('ArrowDown') for _ in range(17)]; h.get_by_role('heading', name='8501–8674', exact=True).wait_for(); h.get_by_text('H8501 ').first.wait_for(); h.get_by_label('Number, word or meaning').fill('H430'); B(re.compile('H430 ')).first.wait_for(); print('ok the concordance')
        h.goto(NEXT + '#library/used'); H1('Most used words'); h.wait_for_function("document.querySelectorAll('main ul > li').length === 10"); assert 'LORD' in h.locator('main li').first.inner_text().upper()
        B(re.compile('^Show the full list')).click(); h.wait_for_function("document.querySelectorAll('main ul > li').length >= 40"); B(re.compile(r'^\d+ Lord\b')).click(); d = h.locator('dialog[open]'); d.get_by_text('stands for God’s name').wait_for(); d.get_by_role('button', name=re.compile('^See all')).click(); H1('Lord'); B(re.compile(r'^\d+ Psalms')).click(); h.locator('main mark').first.wait_for(); h.locator('main li li button').first.click(); h.get_by_role('dialog', name='Verse', exact=True).wait_for(); shut(); h.go_back(); H1('Most used words')
        h.get_by_label('Order').select_option('az'); h.get_by_role('switch').click(); B('Hebrew, Greek', exact=True).click(); h.get_by_label('Order').select_option('most'); B('One book', exact=True).click(); h.get_by_label('Book', exact=True).select_option('18'); h.locator('main li button').first.click(); h.locator('dialog[open]').get_by_role('button', name='Word study').click(); word().get_by_text('Strong’s').first.wait_for(); shut(); h.locator('dialog[open]').get_by_role('button', name=re.compile('^See ')).click(); h.locator('main li button').first.click(); h.locator('main li li button').first.wait_for(); print('ok most used words')
        h.goto(NEXT + '#library/letters'); H1('Hebrew and Greek'); assert h.locator('main ul').first.locator('li').count() == 22; B(re.compile(' Bet ')).click(); H1('Bet'); p = h.get_by_label('The letter Bet, to trace with a finger'); p.scroll_into_view_if_needed(); q = p.bounding_box(); ink = "() => { const v = document.querySelector('canvas'), d = v.getContext('2d').getImageData(0, 0, v.width, v.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; }"
        h.mouse.move(q['x'] + 60, q['y'] + 60); h.mouse.down(); h.mouse.move(q['x'] + 200, q['y'] + 120, steps=6); h.mouse.up(); n = h.evaluate(ink); assert n > 900, n; h.set_viewport_size({'width': 430, 'height': 844}); h.wait_for_timeout(300); assert h.evaluate(ink) > 900; B('Clear', exact=True).click(); assert h.evaluate(ink) == 0
        h.evaluate("window.speechSynthesis && (SpeechSynthesis.prototype.getVoices = () => [{ lang: 'en-US', name: 'x' }])"); B('Listen', exact=True).click(); h.get_by_text(re.compile('no Hebrew voice yet|cannot read aloud')).wait_for(); h.locator('main ul').first.locator('button').first.click(); word().wait_for(); shut(); B(re.compile('^Psalms 119:9–16')).click(); h.get_by_role('dialog', name='Verse', exact=True).wait_for(); shut()
        B('Letter before').click(); H1('Aleph'); B('Letter before').click(); H1('Tav'); h.go_back(); H1('Hebrew and Greek'); B('Greek', exact=True).click(); B(re.compile(' Iota ')).wait_for(); B('Numbers', exact=True).click(); h.get_by_label('A number from 1 to 9,999').fill('10000'); h.get_by_text('Choose a number from 1 to 9,999.').wait_for(); h.get_by_label('A number from 1 to 9,999').fill('16'); h.get_by_text('9 + 7', exact=True).wait_for(); B('153', exact=True).click(); h.get_by_text('John 21:11, fish in the net').wait_for(); B(re.compile('^7 in Hebrew')).click(); word().wait_for(); shut(); print('ok the letters')
        left = h.evaluate("Object.keys(localStorage).filter(k => !k.startsWith('vnext-'))"); assert not left, left; c.close()
        # without the files, the page says so and tries again
        c, h = trial(b); h.route('**/data/conc/**', lambda r: r.abort()); h.goto(NEXT + '#library/conc/grace'); h.get_by_text('couldn’t be loaded').first.wait_for(); h.unroute('**/data/conc/**'); h.get_by_role('button', name='Try again').click(); h.locator('main mark').first.wait_for(); c.close(); print('ok a file that failed is asked for again')

    if part('look'): # --- axe, touch areas, sideways overflow, small text, all-caps
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text(); VIEW = [('#library/conc', 'main li button', None), ('#library/conc', 'main li button', 'Greek'), ('#library/conc/love', 'main mark', None), ('#library/used', 'main li', None), ('#library/used/en/love', 'main li', re.compile(r'^\d+ Psalms')), ('#library/letters', 'main li', None), ('#library/letters', 'main li', 'Numbers'), ('#library/letters/g17', 'main canvas', None)]
        for th, w, ht, ts in (('eink', 390, 844, 1), ('dark', 390, 844, 1), ('eink', 1366, 1024, 1), ('white', 320, 640, 1.5)):
            c, h = trial(b, th=th, w=w, h=ht, reduced_motion='reduce'); h.evaluate("([t, s]) => localStorage.setItem('vnext-prefs', JSON.stringify({ theme: t, ts: s }))", [th, ts])
            for u, sel, tap in VIEW:
                h.goto('about:blank'); h.goto(NEXT + u); h.locator(sel).first.wait_for()
                if tap: h.get_by_role('button', name=tap, exact=True).first.click() if isinstance(tap, str) else h.get_by_role('button', name=tap).first.click()
                h.wait_for_timeout(900); r = h.evaluate("""() => { const o = [], m = document.querySelector('main'), s = m.querySelector('[data-body]'); if (s.scrollWidth > s.clientWidth + 1) o.push('wider than the page ' + s.scrollWidth);
                  const tapOf = e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'), on = a.content !== 'none' && a.position === 'absolute'; return [Math.max(r.width, on ? parseFloat(a.width) || 0 : 0), Math.max(r.height, on ? parseFloat(a.height) || 0 : 0)] }; // what answers a finger can be larger than what is drawn; a link in a sentence is as high as its line
                  for (const e of m.querySelectorAll('button,select,input,a')) { const r = e.getBoundingClientRect(), [w, h] = tapOf(e); if (r.width && !e.matches('.inline') /* a name inside a sentence */ && getComputedStyle(e).display !== 'inline' && (h < 43.5 || w < 40)) o.push('small ' + w + 'x' + h + ' ' + e.outerHTML.slice(0, 120)); }
                  for (const e of m.querySelectorAll('*')) if ([...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) { const c = getComputedStyle(e); if (parseFloat(c.fontSize) < 11) o.push('tiny ' + c.fontSize + e.textContent.slice(0, 40)); if (c.textTransform === 'uppercase') o.push('caps'); } return o.slice(0, 5); }"""); BAD.append((th, w, u, tap, r)) if r else None
                h.evaluate(AX); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.length, v.nodes.slice(0, 2).map(n => n.html.slice(0, 200) + ' ' + (n.any[0] ? n.any[0].message : ''))]))"); BAD.append((th, w, u, tap, r)) if r else None
            for u, tap in (('#library/conc', re.compile('^Aaron ')), ('#library/used', re.compile(r'^\d+ Lord\b'))):
                h.goto('about:blank'); h.goto(NEXT + u); h.get_by_role('button', name=tap).first.click(); h.locator('dialog[open] li').first.wait_for(); h.wait_for_timeout(700); h.evaluate(AX); r = h.evaluate("axe.run('dialog', { resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 2).map(n => n.html.slice(0, 200))]))"); BAD.append((th, w, u, r)) if r else None
            c.close()
        assert not BAD, '\n'.join(str(x)[:900] for x in BAD); print('ok axe, touch areas and widths')

    if part('speed') and not WEBKIT: # --- on a computer slowed down 4 times: how long a tap takes, and the longest time the page stands still
        c, h = trial(b, '#library'); h.get_by_role('heading', name='Library', exact=True).wait_for(); c.new_cdp_session(h).send('Emulation.setCPUThrottlingRate', {'rate': 4})
        h.evaluate("() => { window.LT = []; new PerformanceObserver(l => LT.push(...l.getEntries().map(e => Math.round(e.duration)))).observe({ type: 'longtask' }); }")
        def t(name, go, see, slow):
            h.evaluate("() => { LT.length = 0; }"); r = h.evaluate("([go, see]) => new Promise(r => { const t = performance.now(), f = () => { if ((0, eval)(see)) requestAnimationFrame(() => setTimeout(() => r(Math.round(performance.now() - t)))); else performance.now() - t > 30000 ? r(-1) : setTimeout(f, 8); }; (0, eval)(go); f(); })", [go, see]); h.wait_for_timeout(1500); lt = h.evaluate("LT"); assert r >= 0, name; print(f'   {name}: {r} ms, longest stop {max(lt, default=0)} ms'); assert max(lt, default=0) < slow, (name, lt)
        P = lambda p: f"history.pushState({{in:1}}, '', '#{p}'); dispatchEvent(new PopStateEvent('popstate'))"; K = lambda n: f"[...document.querySelectorAll('main button')].find(b => b.textContent.startsWith('{n}')).click()"; Hd = lambda n: f"[...document.querySelectorAll('main h2')].some(e => e.textContent === '{n}') && document.querySelectorAll('main li').length > 5"
        TY = lambda q: f"(() => {{ const i = document.querySelector('main input'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, '{q}'); i.dispatchEvent(new Event('input', {{ bubbles: true }})); }})()"
        t('open the concordance', P('library/conc'), Hd('A'), 900); h.wait_for_timeout(4000)
        t('letter S', "(() => { const s = document.querySelector('[role=slider]'), r = s.getBoundingClientRect(), o = { bubbles: true, pointerId: 1, clientX: r.x + 10, clientY: r.y + r.height * 18.5 / 26 }; s.setPointerCapture = () => {}; s.dispatchEvent(new PointerEvent('pointerdown', o)); s.dispatchEvent(new PointerEvent('pointerup', o)); })()", Hd('S'), 500)
        t('type "lo"', TY('lo'), "document.querySelector('main li').textContent.startsWith('Lo')", 500); t('Hebrew, first time', K('Hebrew'), Hd('A'), 900); t('Hebrew by number', K('By number'), Hd('1–500'), 500); t('search Hebrew', TY('king'), "document.querySelectorAll('main li').length && !document.querySelector('main h2')", 500)
        t('open the word man', P('library/conc/man'), "document.querySelector('main mark')", 900); h.wait_for_timeout(1500); t('New Testament', K('New Testament'), "document.querySelector('main ul h3').textContent.startsWith('Matthew')", 500); t('scroll the verses', "(() => { let n = 0; const f = () => { const e = document.querySelector('main .overflow-y-auto'); e.scrollTop += 900; if (++n < 40) requestAnimationFrame(f); else window.DONE = 1; }; f(); })()", 'window.DONE', 500)
        t('most used words', P('library/used'), "document.querySelectorAll('main li').length === 10", 900); t('the full list', K('Show the full list'), "document.querySelectorAll('main li').length >= 40", 500); t('New Testament words', K('New'), "document.querySelectorAll('main li').length", 500); t('Hebrew and Greek words', K('Hebrew, Greek'), "document.querySelector('main li bdi[lang]')", 900); t('one letter', P('library/letters/h0'), "document.querySelectorAll('main ul li').length > 5", 900); c.close()
    print('ok all', seed); finish(b)
