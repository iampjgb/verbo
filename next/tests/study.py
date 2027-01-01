"""Study and the small drawers of the trial, beside the real live app: the same lists, family records, dictionary texts and meanings.  VERBO_TEST_ENGINE=webkit for Safari's engine.
Give a name to run one part:  python3 next/tests/study.py family"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); NW = int(os.environ.get('WORDS', 60)); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)

# the parts of Study that work out the lists, on their own, so hundreds of answers can be compared
tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
(tmp / 'all.ts').write_text(''.join(f"export * as {k} from '{S}/study/{k}'\n" for k in ('data', 'family', 'text', 'topics', 'words', 'dict')))
subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
LIB = (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
HELP = """window.T = { bk: null,
  async need(...f) { for (const x of f) { await S.data.need(x); if (!S.data.file(x)) throw new Error('no ' + x); } },
  segs: l => l.map(s => s.t).join(''), ref: (a, B) => a ? a.kind === 'verse' ? B[a.b] + ' ' + a.c + ':' + a.v : a.id : null }"""
VERSES = [('Genesis', 14, 14), ('Genesis', 1, 1), ('Exodus', 3, 1), ('Ruth', 4, 17), ('1 Samuel', 17, 49), ('Psalms', 23, 1), ('Isaiah', 9, 6), ('Daniel', 2, 4), ('Matthew', 1, 16), ('Luke', 2, 11), ('John', 4, 7), ('Acts', 13, 13), ('Romans', 16, 3), ('Hebrews', 7, 1), ('Jude', 1, 1), ('Revelation', 22, 21)]

def live(b):
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(60000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'Genesis',ch:14,v:14,hl:{}}))")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.evaluate("""async () => { const a = __vbApp; window.B = a.constructor; a.stLoad(); await a.nedFact(); await a.stVix(); a.setState({ tab: 'read', stack: ['profile'], profId: 'fp57' }); }"""); g.wait_for_timeout(2500); g.evaluate("__vbApp.setState({ stack: [] })"); return c, g
def trial(b, hash='', prefs=None, place=None, **k):
    c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=0, c=14, v=14))}')}}"); g.goto(NEXT + hash); return c, g
def lib(b): c, g = trial(b); g.evaluate(LIB + ';window.S = S'); g.evaluate(HELP); g.evaluate("async () => { window.E = await S.data.loadEnts(); await T.need('conc/vmap.json'); S.text.setCounts(S.data.file('conc/vmap.json')); }"); return c, g
def part(k): return not ONLY or ONLY == k

with sync_playwright() as pw:
    b = launch(pw); BK = json.loads((R / 'next/src/gen/app.json').read_text())['books']; NB = {x[0]: i for i, x in enumerate(BK)}
    if any(part(k) for k in ('lists', 'family', 'dict', 'topics', 'words', 'comm')): c, L = live(b); c2, M = lib(b); M.evaluate("b => { window.BK = b.map(x => x[0]) }", BK)

    if part('lists'): # --- words, cross-references, people, places, events, sections and commentary of verses and chapters
        for bk, ch, v in VERSES:
            for scope in ('verse', 'chapter'):
                L.evaluate("([b, c, v, s]) => { __vbApp.setState({ tab: 'read', stack: [], book: b, ch: c, v, overlay: 'study', studyScope: s, studyTab: 'words', chapTab: 'outline', studyV: v, cmSel: 'mh' }); }", [bk, ch, v, scope])
                L.wait_for_function("() => { const r = __vbApp.renderVals(); return r.stWait === false && __vbApp.xStTop() && (r.swords.length || r.wordsMsg.startsWith('No')) && !r.refsMsg.startsWith('Loading') && !r.noOutlineText.startsWith('Loading') && r.vTabs.length; }", timeout=30000); L.wait_for_timeout(200)
                l = L.evaluate("""() => { const a = __vbApp, r = a.renderVals(); return { words: r.swords.map(w => [w.gk, w.tr, w.en.replace(/<([^>]*)>/g, '($1)'), w.sd]), refs: r.slinks.map(x => x.ref), outline: r.outline.map(o => [o.r, o.t]), top: a.xStTop().ids,
                  ent: (() => { a.state.studyTab = 'people'; a.state.chapTab = 'people'; const p = a.renderVals(); return [p.stPeople.map(x => [x.name, x.desc, x.vv]), p.stPlaces.map(x => [x.name, x.desc]), p.stEvents.map(x => [x.name, x.when, x.r])] })() }; }""")
                m = M.evaluate("""async ([b, c, v]) => { await T.need('vix.json', 'ilx/' + b + '.json', 'xref/' + b + '.json', 'topics/index.json', 'topics/v/' + b + '.json'); const V = S.data.file('vix.json'); if (!window.VX) { window.VX = 1; for (const f of E.list) if (f.kind === 'person' && f.n >= 3069) for (const q of f.verses) { const p = q.split('.'), o = V.v[p[0] + '.' + p[1]] ??= {}; o[p[2]] = (o[p[2]] ? o[p[2]] + ' ' : '') + 'p' + f.n; } }
                  const tag = S.data.named(V, b, c, v), ids = k => [...tag.keys()].filter(t => t[0] === k), by = (x, y) => tag.get(x)[0] - tag.get(y)[0], vv = t => { const L = tag.get(t); return 'v. ' + (L.length > 4 ? L[0] + '–' + L[L.length - 1] : L.join(', ')) }, ent = k => ids(k).sort(by).map(t => E.get('f' + t));
                  return { words: v ? (S.data.file('ilx/' + b + '.json')[c + ':' + v] || []) : [], refs: v ? (S.data.file('xref/' + b + '.json')[c + ':' + v] || []) : [], top: S.topics.topicsOf(S.data.file('topics/v/' + b + '.json'), S.data.file('topics/index.json'), c, v),
                    ent: [ent('p').map(f => [f.name, f.who, v ? '' : vv('p' + f.n)]), ent('l').map(f => [f.name, f.who]), ids('e').sort((x, y) => (V.ev[+x.slice(1)][0] || 0) - (V.ev[+y.slice(1)][0] || 0)).map(t => { const f = E.get('f' + t); return [f.name, S.data.year(V.ev[f.n][1]) ? 'about ' + S.data.year(V.ev[f.n][1]) : 'date unknown', S.data.rangeOf(f.verses)] })] }; }""", [NB[bk], ch, v if scope == 'verse' else 0])
                w = (bk, ch, v, scope); assert m['top'] == l['top'], (w, l['top'][:9], m['top'][:9])
                if scope == 'verse' and (bk, ch) != ('John', 3):
                    W = [[re.sub('[\u00B7\u0387;:,.\u05C3\u05BE]+$', '', x[0]), x[1], re.sub(r'<([^>]*)>', r'(\1)', x[2] or ''), re.sub(r'^([GH])0*(\d+).*', r'\1\2', x[3] or '')] for x in m['words']]; assert W == l['words'], (w, [x for x in zip(W, l['words']) if x[0] != x[1]][:3], len(W), len(l['words']))
                    assert [f"{BK[r[0]][0]} {r[1]}:{r[2]}" + (f"–{r[4]}" if len(r) > 3 and r[3] == r[1] else f"–{r[3]}:{r[4]}" if len(r) > 3 else '') for r in m['refs']] == l['refs'], w
                P, Q = l['ent'], m['ent']; assert [x[0::2] for x in P[0]] == [x[0::2] for x in Q[0]] and [x[0] for x in P[1]] == [x[0] for x in Q[1]], (w, P[:2], Q[:2])
                assert all(a[1] == z[1] for i in (0, 1) for a, z in zip(P[i], Q[i]) if z[1]), w
                assert [x for x in P[2] if not re.match('Before|After', x[1])] == Q[2], (w, P[2], Q[2])
        print('ok lists of', len(VERSES), 'verses and chapters')

    if part('family'): # --- family, key verses, facts and the full list of verses, for people chosen at random and those with corrections
        fixed = [221, 1321, 741, 2409, 3133, 3134, 3135, 1517, 1989, 133, 972, 2593, 1701, 1152, 1826, 591, 3009, 57, 671, 1576, 1744, 609, 2712]; ids = fixed + rnd.sample(range(3136), 160)
        for i in ids:
            l = L.evaluate("""i => { const a = __vbApp; Object.assign(a.state, { profId: 'fp' + i, pgTab: 'family', pgAll: 9, pgEaston: true, pgDic: null }); const o = a.pgVals('profile'), n = x => x.name, kids = k => k.map(x => [x.name, /:/.test(x.n) ? x.n : '']); return { par: kids(o.pgPar), sib: o.pgSibs.map(n), half: o.pgHalf.map(n), fam: o.pgFam.map(g => [g.whoName, kids(g.kids)]), note: o.pgFamNote, keys: o.pgKeys.map(k => k.t), name: o.pgTitle, who: o.pgWho, tabs: o.pgTabs.map(t => [t.label, t.n]), facts: o.pgFacts.filter(f => /Role|Tribe|Lived|Age|Born|Died/.test(f.l)).map(f => [f.l, f.v]), ev: o.pgEvents.map(e => e.t) } }""", i)
            m = M.evaluate("""i => { const P = E.prof.p, f = E.get('fp' + i), k = S.family.familyOf(P, i), n = x => S.data.bare(E.get('fp' + x).name), kids = l => l.map(x => [n(x.n), x.ref || '']), p = P[i] || {}, at = S.data.counter(S.data.file('conc/vmap.json')), all = p.v ? S.data.undelta(p.v).map(at).map(r => BK[r[0]] + ' ' + r[1] + ':' + r[2]) : f.verses.map(v => S.data.refOf(v).t);
              return { par: kids(k.parents), sib: k.sib.map(n), half: k.half.map(n), fam: k.groups.map(g => [g.with != null ? n(g.with) : '', kids(g.kids)]), note: k.note, keys: S.dict.keyVerses(E, f, all), name: f.name, who: f.who, nv: all.length, nf: k.n, ev: (p.e || []).map(e => E.get('fe' + e).name), role: f.role, tribe: f.tribe, lived: S.data.span(p.b, p.d) } }""", i)
            for k in ('par', 'sib', 'half', 'fam', 'note', 'keys', 'name', 'who', 'ev'): assert l[k] == m[k], (i, k, l[k], m[k])
            F = dict(l['facts']); assert (F.get('Role', ''), F.get('Tribe', ''), F.get('Lived', '')) == (m['role'], m['tribe'], m['lived']), (i, F, m)
            N = {a: n.replace(',', '').strip() for a, n in l['tabs']}; assert int(N.get('Family') or 1) == (m['nf'] or 1 if m['nf'] < 2 else m['nf']) and (not m['nv'] or int(N.get('Verses') or 1) == m['nv']), (i, N, m['nf'], m['nv'])
        for i in rnd.sample(range(1296), 60): # places: key verses, and how often they are named
            l = L.evaluate("i => { const a = __vbApp; Object.assign(a.state, { profId: 'fl' + i, pgTab: 'about', pgAll: 9 }); const o = a.pgVals('profile'); return [o.pgTitle, o.pgWho, o.pgKeys.map(k => k.t), o.pgTabs.map(t => [t.label, t.n.trim()])] }", i)
            m = M.evaluate("i => { const f = E.get('fl' + i), p = E.prof.pl[i] || {}, at = S.data.counter(S.data.file('conc/vmap.json')), all = p.v ? S.data.undelta(p.v).map(at).map(r => BK[r[0]] + ' ' + r[1] + ':' + r[2]) : f.verses.map(v => S.data.refOf(v).t); return [f.name, f.who, S.dict.keyVerses(E, f, all), all.length] }", i)
            assert l[:3] == m[:3] and int((dict(l[3]).get('Verses') or '1').replace(',', '')) == max(1, m[3]), (i, l, m)
        print('ok family and facts of', len(ids), 'people, and 60 places')

    if part('dict'): # --- the dictionary article: the same source first, the same words, and links to the same verses and people
        ids = ['fp57', 'fp1744', 'fp671', 'fp2094', 'fl637'] + ['fp%d' % i for i in rnd.sample(range(3069), 70)] + ['fl%d' % i for i in rnd.sample(range(1296), 50)]; seen = {}; nl = 0
        for id in ids:
            for k in ('', 'e', 's'):
                q = "([id, k]) => { const a = __vbApp; Object.assign(a.state, { profId: id, pgTab: 'about', pgEaston: true, pgDic: k || null }); const o = a.pgVals('profile'); return { has: o.pgHasDic, wait: o.pgDicWt, mean: o.pgDicM || '', src: (o.pgDicOne || (o.pgDicSg.find(x => x.p === 'true') || {}).n || '').split(',')[0], p: o.pgDicP.map(p => [p.n || '', p.segs.map(s => (s.pre || '') + (s.t || '') + (s.post || '')).join(''), p.segs.filter(s => s.label).map(s => [s.t, s.label])]) } }"
                l = L.evaluate(q, [id, k])
                if l['wait']: L.wait_for_function("(([id, k]) => { const a = __vbApp; Object.assign(a.state, { profId: id, pgTab: 'about', pgEaston: true, pgDic: k || null }); return !a.pgVals('profile').pgDicWt })", arg=[id, k]); l = L.evaluate(q, [id, k])
                if id == ids[0] and k in ('', 'e'): L.wait_for_timeout(1500); l = L.evaluate(q, [id, k])
                m = M.evaluate("""async ([id, k]) => { await T.need('tyn/map1.json', 'smith-map1.json'); const f = E.get(id), src = S.dict.sources(f, S.data.file('tyn/map1.json'), S.data.file('smith-map1.json')), x = k && src.includes(k) ? k : src[0]; if (!x) return null; const F = S.dict.fileOf(x, f); await T.need(F); const a = S.dict.article(x, f, S.data.file(F));
                  return { src: S.dict.NAME[x][0], mean: a.mean, p: S.text.paras(E, a.ps, S.dict.nearOf(E, f)).map(p => [p.n || '', p.segs.map(s => s.t).join(''), p.segs.filter(s => s.to || s.a != null).map(s => [s.t, s.a != null ? 'article' : s.to.kind === 'verse' ? BK[s.to.b] + ' ' + s.to.c + ':' + s.to.v : E.get(s.to.id).name])]) } }""", [id, k])
                if not l['has']: assert not m or m['src'] == 'Easton’s', (id, k, m); continue
                assert (l['src'], l['mean']) == (m['src'], m['mean']) and [x[:2] for x in l['p']] == [x[:2] for x in m['p']], (id, k, l, m)
                for x, y in zip(l['p'], m['p']):
                    assert [s[0] for s in x[2]] == [s[0] for s in y[2]], (id, k, x[1][:200], x[2], y[2])
                    for (t, lab), (_, to) in zip(x[2], y[2]):
                        nl += 1; a = lab.split('. Show the')[0]
                        if to == 'article': assert 'Open the article' in lab, (id, lab)
                        elif 'Show the verse' in lab:
                            r = re.match(r'(.+?) (\d+)(?::(\d+))?', to), re.search(r'(\d+)(?::(\d+))?', re.sub(r'^[1-3]\s?', '', re.sub(r'\s*[-–—].*', '', a))); assert r[1] and (r[1][2] or '') in (r[0][3], '') and (r[1][1] == r[0][2] or r[0][2] == '1'), (id, lab, to)
        print('ok dictionary articles of', len(ids), 'people and places,', nl, 'links')

    if part('topics'): # --- a topic: Nave's words made plain, in the same way
        I = json.loads((R / 'data/topics/index.json').read_text()); n = 0
        L.wait_for_function("__vbApp.tpNK() && (__vbApp.navLab('x', 0), true)"); L.wait_for_timeout(1500)
        for i in [0, 7, 4584, 3933] + rnd.sample(range(len(I)), 90):
            l, m = L.evaluate("async i => { const a = __vbApp, I = await (await fetch('data/topics/index.json')).json(), c = I[i][0][0].toUpperCase(), F = await (await fetch('data/topics/' + (/[A-Z]/.test(c) ? c : '0') + '.json')).json(); return [a.tpKind(i), (F[i] || []).filter(x => !x[2]).map(x => a.navShort(a.navLab(x[0], i)))] }", i), M.evaluate("async i => { await T.need('topics/index.json', 'topics/name.json'); const I = S.data.file('topics/index.json'), f = S.topics.topicFile(I, i); await T.need(f); return [S.topics.kindOf(E, I, i), (S.data.file(f)[i] || []).filter(x => !x[2]).map(x => S.topics.short(S.topics.label(E, I, S.data.file('topics/name.json'), x[0], i)))] }", i)
            assert l == m, (i, [x for x in zip(l[1], m[1]) if x[0] != x[1]][:3], l[0], m[0]); n += len(l[1])
        for bk, ch, v in VERSES: # and why a verse is listed there
            ids = M.evaluate("async ([b, c, v]) => { await T.need('topics/v/' + b + '.json'); return S.topics.topicsOf(S.data.file('topics/v/' + b + '.json'), S.data.file('topics/index.json'), c, v).slice(0, 12) }", [NB[bk], ch, v])
            for i in ids:
                L.evaluate("([i, b, c, v]) => { __vbApp.xTopWhy(i, b, c, v) }", [i, NB[bk], ch, v]); t = I[i][0][0].upper(); L.wait_for_function("f => fetch('data/topics/' + f + '.json').then(r => r.json()).then(() => true)", arg=t if t.isalpha() else '0')
                m = M.evaluate("async ([i, b, c, v]) => { const I = S.data.file('topics/index.json'), f = S.topics.topicFile(I, i); await T.need(f); return S.topics.why(E, I, S.data.file('topics/name.json'), S.data.file(f)[i], i, b, c, v) }", [i, NB[bk], ch, v]); l = ''
                for _ in range(30):
                    l = L.evaluate("([i, b, c, v]) => __vbApp.xTopWhy(i, b, c, v)", [i, NB[bk], ch, v])
                    if l == m: break
                    L.wait_for_timeout(100)
                assert l == m, (bk, ch, v, I[i][0], l, m)
        print('ok topics,', n, 'entries')

    if part('words'): # --- a Greek or Hebrew word: meaning, uses, King James words and its verses by book
        L.evaluate("__vbApp.xWordOpen('G26')"); L.wait_for_function("__vbApp.state.lk && __vbApp.state.lk.stack[0].k === 'word'"); L.wait_for_timeout(2500)
        lex = {k: json.loads((R / f'data/lex/{k}.json').read_text()) for k in 'GH'}; keys = [k for k in ('G0026', 'G3056', 'G2316', 'H7225', 'H8085G', 'H2617A', 'H0430G', 'G1161') if k in lex[k[0]]] + rnd.sample([k for k in lex['G'] if int(k[1:5]) < 5624], NW) + rnd.sample([k for k in lex['H'] if int(k[1:5]) < 8674], NW); n = 0
        for k in keys:
            q = "k => { const a = __vbApp; a.xWordOpen(k); const t = a.state.lk.stack[a.state.lk.stack.length - 1], v = a.lkView(), S = l => l.map(s => s.t + (s.post || '')).join(''), N = l => l.filter(s => s.isLink).map(s => s.t); return { sub: v.lkSub, lem: v.lkTitle, tr: v.lkTrl, credit: v.lkCredit, wait: !v.wsHasC && !!v.wsWait, big: (v.wsMBig || []).map(x => x.n + ' ' + x.l), head: v.wsHead, sen: v.wsSen.map(x => [x.n, S(x.title), x.subs.map(u => [u.tag, S(u.segs), N(u.segs)])]), par: v.wsParas.map(x => S(x.segs)), notes: S(v.wsNotes) } }"
            l = L.evaluate(q, k); f = f"conc/s/{k[0]}{int(k[1:5]) // 500}.json"
            if (R / 'data' / f).exists() and not l['big']:
                L.wait_for_timeout(700); l = L.evaluate(q, k)
            m = M.evaluate("""async ([k, f]) => { const p = S.words.parts(k), X = 'lex/' + p.L + '.json'; await T.need(X); await S.data.need(f); const h = S.words.entryOf(S.data.file(X), k), m = S.words.meaning(h.e, p.L), t = l => l.map(s => s.t).join(''), N = l => l.filter(s => s.to).map(s => s.t), F = S.data.file(f), c = F && F[p.n], n = x => x.toLocaleString('en-US'), kj = c && c[1].find(x => x[0] !== 'o');
              return { sub: [h.e[3].split(':')[0].trim(), h.e[3].trim(), S.words.kind(h.e[2], p.L) + ' · Strong’s ' + S.words.num(k)], lem: h.e[0], tr: S.words.letters(h.e[1]), big: c ? [n(c[2]) + (c[2] === 1 ? ' use' : ' uses'), n(c[0].length) + (c[0].length === 1 ? ' verse' : ' verses')].concat(kj ? [kj[0] + ' KJV, most often'] : []) : [], head: m.head, sen: m.senses.map(x => [x.n, t(x.title), x.subs.map(u => [u.tag || '', t(u.segs), N(u.segs)])]), par: m.paras.map(t), notes: t(m.notes) } }""", [k, f])
            if 'STEP' not in l['credit']: continue # the live app shows Strong's own entry for the 165 words of John 3
            base = lex[k[0]].get(k[:5]); own = len(k) > 5 and base and base[2] != lex[k[0]][k][2] # the live app names the part of speech of the number's first sense, the trial that of the sense itself
            assert own or l['sub'].endswith(m['sub'][2]) or 'masculine' in m['sub'][2] or 'feminine' in m['sub'][2] or 'neuter' in m['sub'][2], (k, l['sub'], m['sub']); n += 1
            assert (l['lem'], l['tr']) == ((m['lem'], m['tr']) if m['lem'] else (m['tr'], '')) and l['big'] == m['big'], (k, l, m)
            if l['sen'] or l['par']: assert (l['head'], l['sen'], l['par'], l['notes']) == (m['head'], m['sen'], m['par'], m['notes']), (k, l, m)
        print('ok', n, 'words')
    if part('comm'): # --- the commentary on a verse: the same entries for every commentary that covers it
        n = 0
        for bk, ch, v in [('Genesis', 14, 14), ('Psalms', 23, 1), ('Isaiah', 9, 6), ('Matthew', 1, 16), ('John', 4, 7), ('Romans', 16, 3), ('Jude', 1, 3)]:
            for C in M.evaluate("([b, c]) => S.data.commsFor(b, c).map(x => x.id)", [NB[bk], ch]):
                L.evaluate("([b, c, v, id]) => __vbApp.setState({ tab: 'read', stack: [], book: b, ch: c, v, overlay: 'study', studyScope: 'verse', studyTab: 'comm', studyV: v, cmSel: id })", [bk, ch, v, C]); L.wait_for_function("() => { const r = __vbApp.renderVals(); return r.cmOpenL && !r.cmMsg.startsWith('Getting') }")
                l = L.evaluate("() => { const r = __vbApp.renderVals(); return [r.scomm.map(x => [x.by, x.work]), r.pnL.length ? r.pnL.map(x => x.t).sort() : []] }")
                m = M.evaluate(r"""async ([b, c, v, id]) => { const f = S.data.commFile(id, b); await T.need(f); const l = S.data.onVerse(id, S.data.entries(id, S.data.file(f), c), v), txt = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.trim() }; return id === 'otn' ? [[], l.filter(x => !x.part).flatMap(x => x.html.split(/(?=<h4>)/)).map(h => txt((/^<h4>(.*?)<\/h4>/.exec(h) || ['', ''])[1])).sort()] : [l.map(x => [BK[b] + ' ' + c + ':' + x.a + (x.z > x.a ? '–' + x.z : ''), x.part]), []] }""", [NB[bk], ch, v, C]); assert l == m, (bk, ch, v, C, l, m); n += 1
        print('ok', n, 'commentaries on a verse')
    if any(part(k) for k in ('lists', 'family', 'dict', 'topics', 'words', 'comm')): c.close(); c2.close()

    # --- the drawers themselves
    D = 'dialog.sheet'
    BK = re.compile('^Back to ')
    def btn(g, n): return g.locator(D).get_by_role('button', name=n, exact=isinstance(n, str))
    def tab(g, t): btn(g, re.compile('^' + t)).and_(g.locator('[role=group] > button')).first.click(); g.wait_for_timeout(150)
    def study(g, i='13', v=14): g.wait_for_selector('.verse'); g.locator(f'[data-go="{i}-{v}"].t').evaluate('e => e.click()'); g.get_by_role('button', name='Study', exact=True).click(); g.locator(D).wait_for()
    def title(g, t): g.locator(D + ' h2', has_text=t).wait_for()
    if part('ui'):
        c, g = trial(b, '#read'); study(g); title(g, 'Genesis 14:14'); btn(g, re.compile('and he heard')).wait_for(); assert g.locator('[aria-label="Study sections"] button').all_text_contents()[:3] == ['Words', 'Cross-refs', 'Trivia']
        # The version picker changes only this Study drawer; the reader keeps its translation.
        btn(g, re.compile('^Bible version:')).click()
        picker = g.get_by_role('dialog', name='Bible version for Study')
        shots = Path(os.environ['STUDY_SHOTS']) if os.environ.get('STUDY_SHOTS') else None
        if shots: shots.mkdir(parents=True, exist_ok=True); g.screenshot(path=shots/'01-picker.png', animations='disabled')
        picker.get_by_role('searchbox').fill('King James')
        picker.get_by_role('button', name=re.compile('KJV.*King James')).click()
        picker.wait_for(state='detached')
        btn(g, re.compile('^Bible version: KJV — King James')).wait_for()
        g.locator(D + ' p.font-serif', has_text='trained servants').first.wait_for()
        assert g.locator('[aria-label="Study sections"] [aria-pressed=true]').inner_text() == 'Words'
        if shots: g.screenshot(path=shots/'02-selected-translation.png', animations='disabled')
        btn(g, 'Next verse').click(); title(g, 'Genesis 14:15'); btn(g, re.compile('^Bible version: KJV — King James')).wait_for()
        btn(g, 'Previous verse').click(); title(g, 'Genesis 14:14')
        tab(g, 'Compare')
        g.locator('[data-compare-version=KJV] p.font-serif').wait_for()
        g.locator('[data-compare-version=BSB] p.font-serif').wait_for()
        assert g.locator('[data-compare-version]').first.get_attribute('data-compare-version') == 'KJV'
        if shots: g.screenshot(path=shots/'03-compare.png', animations='disabled')
        btn(g, re.compile('^Bible version:')).click()
        picker = g.get_by_role('dialog', name='Bible version for Study')
        picker.get_by_role('button', name='Close', exact=True).click()
        picker.wait_for(state='detached')
        assert g.locator('[aria-label="Study sections"] [aria-pressed=true]').inner_text() == 'Compare'
        btn(g, re.compile('^Bible version: KJV — King James')).wait_for()
        g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        study(g); btn(g, re.compile('^Bible version: BSB — Berean Standard')).wait_for()
        tab(g, 'Words')
        btn(g, 'Next verse').click(); title(g, 'Genesis 14:15'); btn(g, 'Previous verse').click(); title(g, 'Genesis 14:14')
        tab(g, 'Cross-refs'); btn(g, re.compile('^Judges 18:29')).first.wait_for(); B = g.get_by_role('group', name='Details'); B.evaluate('e => { e.scrollTop = 300 }'); g.wait_for_timeout(200); y = B.evaluate('e => e.scrollTop'); r = btn(g, re.compile('^Genesis 17:27')).first; r.click(); title(g, 'Genesis 17:27')
        n = int(g.locator(D + ' [aria-live=polite]').inner_text().split(' of ')[1]); assert n > 3 and g.locator(D + ' .font-serif p').count() == 1; btn(g, 'Next cross-reference').click(); g.locator(D + ' h2', has_text='Genesis 17:27').wait_for(state='detached'); btn(g, 'Previous cross-reference').click(); title(g, 'Genesis 17:27')
        btn(g, 'KJV, King James Version').click(); g.locator(D + ' .font-serif p', has_text='all the men of his house').wait_for(); btn(g, BK).click(); title(g, 'Genesis 14:14'); assert g.locator('[aria-label="Study sections"] [aria-pressed=true]').inner_text() == 'Cross-refs' and abs(B.evaluate('e => e.scrollTop') - y) < 3, 'Back keeps the tab and the place'
        g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached'); print('ok Study, a linked verse and Back')
        study(g); btn(g, 'Whole chapter').click(); title(g, re.compile('^Genesis 14$')); btn(g, re.compile('The War of the Kings')).wait_for(); tab(g, 'People 14'); btn(g, re.compile('^Abraham')).click(); title(g, 'Abraham'); tab(g, 'Family'); btn(g, re.compile('^Terah')).click(); title(g, 'Terah'); btn(g, BK).click(); title(g, 'Abraham'); assert g.locator('[aria-label="Sections"] [aria-pressed=true]').inner_text().startswith('Family')
        tab(g, 'About'); btn(g, 'Read more').click(); btn(g, 'Show less').wait_for(); btn(g, 'Easton’s').click(); g.locator(D, has_text='1897').wait_for(); btn(g, BK).click(); tab(g, 'Map'); btn(g, re.compile('^Damascus')).click(); title(g, 'Damascus'); g.locator(D + ' a[href*="google.com/maps"]').wait_for(); btn(g, BK).click()
        btn(g, 'This verse').click(); tab(g, 'Words'); btn(g, re.compile('and he heard')).click(); g.locator(D + ' h2', has_text='shama').wait_for(); tab(g, 'Verses'); btn(g, re.compile('^Jeremiah')).first.click(); btn(g, re.compile('^Jeremiah 1:15|^Jeremiah 2:4')).first.wait_for(); btn(g, BK).click()
        tab(g, 'Topics'); btn(g, re.compile('^Abraham ?Defeats')).first.click(); g.locator(D, has_text='The entries on Genesis 14:14 come first.').wait_for(); assert 'Defeats Chedorlaomer' in g.locator(D + ' h3').first.inner_text(); btn(g, BK).click()
        tab(g, 'Commentary'); btn(g, 'MH Concise').click(); g.locator(D + ' article', has_text='Genesis 14:13–16').wait_for(); g.locator(D + ' .cm a', has_text='Lot').first.click(); title(g, 'Lot'); btn(g, BK).click(); assert g.locator(D + ' article').count() == 1; print('ok person, place, word, topic, commentary')
        tab(g, 'Notes'); btn(g, re.compile('New note on Genesis 14:14')).click(); g.locator('.ProseMirror').wait_for(); g.locator('.ProseMirror').click(); g.keyboard.type('Trained men'); g.wait_for_timeout(1500); g.go_back(); title(g, 'Genesis 14:14'); assert g.locator('[aria-label="Study sections"] [aria-pressed=true]').inner_text().startswith('Notes'), 'as in v3, Back opens Study again at the same tab'; g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        g.get_by_role('button', name='Read', exact=True).click(); study(g); g.locator('[aria-label="Study sections"] button', has_text='Notes 1').click(); btn(g, re.compile('^Trained men')).click(); g.locator('.ProseMirror', has_text='Trained men').wait_for(); assert not g.locator(D).count(); print('ok notes'); g.go_back(); title(g, 'Genesis 14:14'); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached')
        g.get_by_role('button', name='Read', exact=True).click(); study(g); btn(g, 'Whole chapter').click(); btn(g, re.compile('Melchizedek Blesses')).click(); g.locator(D).wait_for(state='detached'); g.wait_for_timeout(1200); assert g.locator('.verse.flash').get_attribute('id') == 'v13-17'
        study(g); tab(g, 'Cross-refs'); btn(g, re.compile('^Judges 18:29')).first.click(); title(g, 'Judges 18:29'); btn(g, 'Open Judges 18').click(); g.locator(D).wait_for(state='detached'); g.wait_for_timeout(1500); assert 'Judges 18' in g.locator('[data-bars] [aria-label$="go to a chapter"]').get_attribute('aria-label'); c.close(); print('ok going to the Bible')

        # a Bible in another language keeps its own names, and shows the English under the verse
        c, g = trial(b, '#read', {'ver': 'ASD'}); study(g); tab(g, 'Cross-refs'); btn(g, re.compile('^Mga Hukom 18:29')).first.click(); g.locator(D, has_text='BSB · Judges 18:29').wait_for(); c.close()
        # a file that can't be had says so, and Try again works
        for pat, t in (('**/data/xref/0.json', 'Cross-refs'), ('**/data/fact.json', 'People'), ('**/data/ilx/0.json', 'Words'), ('**/data/cm/*/0.gz', 'Commentary')):
            c, g = trial(b, '#read'); g.route(pat, lambda r: r.abort()); g.reload(); study(g); tab(g, t)
            if t == 'Commentary': btn(g, 'JFB').click()
            btn(g, 'Try again').first.wait_for(); assert g.locator(D + ' .cm').count() == 0; g.unroute(pat); btn(g, 'Try again').first.click(); btn(g, 'Try again').first.wait_for(state='detached'); g.locator({'Cross-refs': D + ' button:has-text("Judges 18:29")', 'People': D + ' button:has-text("Son of Terah")', 'Words': D + ' button:has-text("and he heard")', 'Commentary': D + ' article'}[t]).first.wait_for(); c.close()
        print('ok other languages, Try again')

    if part('axe'): # --- accessibility and room: every kind of drawer, light and dark, a small phone with large letters, a tablet
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th, w, h, ts in (('eink', 390, 844, 1), ('dark', 390, 844, 1), ('paper', 320, 640, 1.4), ('white', 1366, 1024, 1)):
            c, g = trial(b, '#read', {'theme': th, 'ts': ts}, viewport={'width': w, 'height': h}, reduced_motion='reduce'); study(g); g.evaluate(AX)
            def ax(n):
                g.wait_for_timeout(500); r = g.evaluate("axe.run('dialog', { resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, n, r)
                o = g.evaluate("[...document.querySelectorAll('dialog, dialog [aria-label=Details]')].map(e => e.scrollWidth - e.clientWidth)"); assert max(o) <= 1, (th, n, o)
                s = g.evaluate("[...document.querySelectorAll('dialog button, dialog a[role=button], dialog a[href]')].filter(e => e.offsetHeight && !e.classList.contains('lk') && !e.closest('figcaption') && e.offsetHeight < 32).map(e => e.outerHTML.slice(0, 120))"); assert not s, (th, n, s)
            btn(g, re.compile('and he heard')).wait_for(); ax('words')
            for t in ('Cross-refs', 'Commentary', 'Compare', 'Notes', 'People', 'Map', 'Trivia', 'Things', 'Topics', 'Media', 'Library'): tab(g, t); g.wait_for_timeout(500); ax(t)
            tab(g, 'Topics'); btn(g, re.compile('^Abraham ?Defeats')).first.click(); title(g, 'Abraham'); g.wait_for_timeout(500); ax('topic'); btn(g, re.compile('^Abraham')).first.click(); btn(g, 'Read more').click(); ax('person')
            for t in ('Family', 'Life', 'Verses'): tab(g, t); ax('person ' + t)
            tab(g, 'Life'); btn(g, re.compile('^Abraham enters Canaan')).click(); title(g, 'Abraham enters Canaan'); ax('event'); btn(g, BK).click(); tab(g, 'Verses'); btn(g, re.compile('^Genesis 11:26')).click(); title(g, 'Genesis 11:26'); ax('verse')
            for _ in range(3): btn(g, BK).click(); g.wait_for_timeout(200)
            tab(g, 'Words'); btn(g, re.compile('and he heard')).click(); btn(g, re.compile('^Verses')).wait_for(); g.wait_for_timeout(500); ax('word'); [(tab(g, t), ax('word ' + t)) for t in ('This verse', 'Word family', 'Stats', 'Verses')]; btn(g, BK).click(); tab(g, 'Map'); btn(g, re.compile('^Dan')).first.click(); title(g, 'Dan'); g.wait_for_timeout(500); ax('place'); btn(g, BK).click(); btn(g, 'Whole chapter').click(); tab(g, 'Outline'); ax('outline'); c.close()
        print('ok accessibility, room')
    left = [e for e in page_errors if not noise(e)]; assert not left, left[:3]; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
