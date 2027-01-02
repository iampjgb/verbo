"""What Study took over from Pro, beside the real live app: trivia, things, parallels, themes, word families and John 3's own links give the same lists; then the drawers themselves.
VERBO_TEST_ENGINE=webkit for Safari's engine.  python3 next/tests/study_more.py [lists|ui|axe]"""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = sys.argv[1] if len(sys.argv) > 1 else ''
seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
BK = json.loads((R / 'next/src/gen/app.json').read_text())['books']; VM = json.loads((R / 'data/conc/vmap.json').read_text())
def part(k): return not ONLY or ONLY == k
def trial(b, hash='', prefs=None, place=None, more='', **k):
    c = b.new_context(**{'viewport': {'width': 390, 'height': 844}, 'service_workers': 'block', 'bypass_csp': True, **k}); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script(f"if(!localStorage.getItem('vnext-place')){{localStorage.setItem('vnext-prefs','{json.dumps(prefs or {})}');localStorage.setItem('vnext-place','{json.dumps(place or dict(b=42, c=3, v=16))}');{more}}}"); g.goto(NEXT + hash); return c, g

with sync_playwright() as pw:
    b = launch(pw)
    if part('lists') and os.environ.get('VERBO_TEST_ENGINE') != 'webkit': # v3's own functions are read out of its code, which Safari's engine doesn't allow on a page with v3's security rule
        tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
        (tmp / 'all.ts').write_text(''.join(f"export * as {k} from '{S}/study/{f}'\n" for k, f in (('data', 'data'), ('trivia', 'Trivia'), ('tabs', 'Tabs2'), ('themes', 'themes'), ('topics', 'topics'), ('roots', 'roots'), ('words', 'words'))) + f"export {{ default as john3 }} from '{S}/study/john3.json'\nexport {{ refBook }} from '{S}/search/refs'\n")
        subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
        LIB = (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); L = c.new_page(); L.set_default_timeout(60000)
        L.add_init_script("localStorage.setItem('verbo-welcomed','1');if(!localStorage.getItem('verbo-read'))localStorage.setItem('verbo-read',JSON.stringify({book:'Genesis',ch:14,v:14,hl:{}}))")
        L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.evaluate("async () => { const a = __vbApp; a.stLoad(); await a.nedFact(); await a.stVix(); a.xWordOpen('G26') }"); L.wait_for_function("__vbApp.state.lk"); L.wait_for_timeout(1500)
        FILES = ['data/triv-facts3.json', 'data/triv-rare1.json', 'data/things.json', 'data/harmony.json', 'data/dbt/ix1.gz', 'data/words/roots1.json', 'data/topics/index.json', 'data/conc/vmap.json']
        # the live app's functions are asked through a state of our own, and what they still wait for is tried again
        ASK = """async ([list, what]) => { const a = __vbApp, B = a.constructor, wait = ms => new Promise(r => setTimeout(r, ms)), out = [], keep = a.state;
          for (const x of list) { let r = null; for (let i = 0; i < 60 && r == null; i++) { a.state = { ...keep, overlay: 'study', tab: 'read', stack: [], lk: null, ...x.s }; try { r = new Function('a', 'x', 'return (' + what + ')')(a, x) } finally { a.state = keep } if (r == null) await wait(80) } out.push(r) } return out }"""
        c2, M = trial(b); M.evaluate(LIB + ';window.S = S'); M.evaluate("async () => { window.need = async (...f) => { for (const x of f) { await S.data.need(x); if (!S.data.file(x)) throw new Error('no ' + x) } }; window.E = await S.data.loadEnts(); await need('triv-facts3.json', 'triv-rare1.json', 'things.json', 'harmony.json', 'dbt/ix1.gz', 'words/roots1.json', 'lex/G.json', 'lex/H.json', 'topics/index.json') }")

        l = L.evaluate("""async () => { const t = await (await fetch('app.js')).text(), k = t.split('\\n').find(x => x.startsWith('const D = {')); const D = new Function(k + ';return D')(); return Object.fromEntries(Object.entries(D.links).map(([v, l]) => [v, l.map(x => x.ref.replace(/-/g, '–'))])) }""")
        m = {k: [f"{BK[r[0]][0]} {r[1]}:{r[2]}" + ('' if len(r) < 5 else f"–{r[4]}" if r[3] == r[1] else f"–{r[3]}:{r[4]}") for r in v] for k, v in M.evaluate('S.john3').items()}
        assert m == l and len(m['3:16']) == 4, [(k, l[k], m.get(k)) for k in l if l[k] != m.get(k)][:3]; print('ok John 3 has the 4 links of the live app, and so on for its', len(m), 'verses')

        ch = [(i, c) for i in range(66) for c in range(1, BK[i][1] + 1)]
        l = L.evaluate(ASK, [[{'s': {'book': BK[i][0], 'ch': c}} for i, c in ch], "(m => m && m.all && a.fxRare() ? [m.chap.map(f => [f[3], f[4], f[5] || []]), m.vs, m.vs.map(v => m.own[v].map(f => [f[3], f[4], f[5] || [], f[6] || '']))] : null)((a._fxMk = null, a.fxMine()))"])
        m = M.evaluate("ch => { const F = S.data.file('triv-facts3.json'), R = S.data.file('triv-rare1.json'); return ch.map(([b, c]) => { const m = S.trivia.mine(F, R, b, c, true); return [m.chap.map(f => [f.t, f.ref || '', f.at || []]), m.vs, m.vs.map(v => m.own.get(v).map(f => [f.t, f.ref || '', f.at || [], f.id || '']))] }) }", ch)
        bad = [(ch[i], l[i], m[i]) for i in range(len(ch)) if l[i] != m[i]]; assert not bad, str(bad[0])[:900]
        ts = [f[0] for x in m for f in x[0]] + [f[0] for x in m for v in x[2] for f in v]; ts = [t for t in ts if '{' in t]
        for im in (False, True):
            L.evaluate("im => im ? localStorage.setItem('verbo-units', '\"im\"') : localStorage.removeItem('verbo-units')", im); assert L.evaluate("t => t.map(x => __vbApp.fxTxt(x))", ts) == M.evaluate("([t, im]) => t.map(x => S.trivia.units(x, im))", [ts, im])
        print('ok trivia of all', len(ch), 'chapters, and', len(ts), 'measures in both units')

        vs = [(0, 1, 26), (42, 3, 16), (1, 20, 3), (18, 23, 1), (44, 5, 8), (0, 7, 11)] + [(i, c, rnd.randint(1, VM[i][c - 1])) for i, c in rnd.sample(ch, 50)] + [(i, c, 0) for i, c in rnd.sample(ch, 25) + [(0, 22), (42, 3)]]
        st = [{'s': {'book': BK[i][0], 'ch': c, 'studyV': v or 1, 'v': 1, 'studyScope': 'verse' if v else 'chapter', 'studyTab': 'topics', 'chapTab': 'topics', 'stThA': {f'{i}|{c}|{v}|{g}': 1 for g in range(9)}}, 'b': i} for i, c, v in vs]
        l = L.evaluate(ASK, [st, "(h => h && h.map(z => [a.thData().l[z[0]].t, z[1]]))((a._thH = null, a.thHere()))"]); m = M.evaluate("vs => { const T = S.data.file('things.json').l; return vs.map(([b, c, v]) => T.map(x => [x, S.tabs.refsOf(x).filter(r => r[0] === b && r[1] === c && (!v || r[2] === v)).length]).filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(x => [x[0].t, x[1]])) }", vs); assert l == m, [x for x in zip(vs, l, m) if x[1] != x[2]][:1]
        l = L.evaluate(ASK, [st, "((o, T) => T && a.xStTop() ? [o.stThG.map(g => [g.h, g.rows.map(r => [r.t, r.s])]), T.n, a.thmRest(a.xStTop().ids, T)] : null)(...(o => [o, a.thmStVals(o, true)])({}))"])
        m = M.evaluate("""async vs => { const I = S.data.file('dbt/ix1.gz'), TI = S.data.file('topics/index.json'), out = []; for (const [b, c, v] of vs) { await need('dbt/v/' + b + '-1.gz', 'topics/v/' + b + '.json'); const T = S.themes.themesOf(I, S.data.file('dbt/v/' + b + '-1.gz'), c, v); out.push([T.G.map(g => [g.h, g.l.map(h => { const s = S.themes.says(I, h, v); return [s.t, s.s] })]), T.n, S.topics.topicsOf(S.data.file('topics/v/' + b + '.json'), TI, c, v).filter(t => !(S.topics.kindOf(E, TI, t) === 't' && T.pages.has(S.themes.themeOf(I, t))))]) } return out }""", vs)
        bad = [x for x in zip(vs, l, m) if x[1] != x[2]]; assert not bad, str(bad[0])[:1500]; print('ok things and topics of', len(vs), 'verses and chapters')
        g4 = [(i, c) for i, c in ch if 39 <= i <= 42]; l = L.evaluate(ASK, [[{'s': {}, 'b': BK[i][0], 'c': c} for i, c in g4], "(e => e && e.map(x => x.n))(a.xParFor(x.b, x.c))"]); m = M.evaluate("([g, n]) => { const H = S.data.file('harmony.json'); return g.map(([b, c]) => H.filter(e => e.s[n[b]] && e.s[n[b]][0] <= c && e.s[n[b]][2] >= c && Object.keys(e.s).length > 1).map(e => e.n)) }", [g4, [x[0] for x in BK]]); assert l == m; print('ok parallels of', len(g4), 'chapters')

        lex = {k: json.loads((R / f'data/lex/{k}.json').read_text()) for k in 'GH'}; nums = sorted({k[0] + str(int(k[1:5])) for k in [*lex['G'], *lex['H']]}); ws = ['G26', 'G25', 'H6718', 'H430', 'G2424', 'H1', 'G1161'] + rnd.sample(nums, 150)
        l = L.evaluate(ASK, [[{'s': {}, 'k': k} for k in ws], "(f => f && { F: f.F.map(x => [x.root || '', x.text, x.words, x.names]), par: f.par, heb: f.heb, root: f.root, self: f.self, all: f.all, any: f.any })(a.wfOf(x.k))"]); m = M.evaluate("ws => { const R = S.data.file('words/roots1.json'), X = { G: S.data.file('lex/G.json'), H: S.data.file('lex/H.json') }; return ws.map(k => { const f = S.roots.family(R, X, k); return { F: f.list.map(x => [x.root || '', x.text, x.words, x.names]), par: f.par, heb: f.heb, root: f.root, self: f.self, all: f.all, any: f.any } }) }", ws)
        bad = [x for x in zip(ws, l, m) if x[1] != x[2]]; assert not bad, str(bad[0])[:900]
        Q = ['1 jo', 'jn', 'john 3', 'john 3:1', 'Gen', 'psa 11', '1 cor 13', 'second tim', 'xyz', 'rom 8:3', '2', 'heb 1', 'jhon 15', 'acts']
        l = L.evaluate("""async Q => { const a = __vbApp, r = []; for (const q of Q) { a.setState({ lk: { ...a.state.lk, stack: [{ k: 'word', id: 'G25', tab: 'uses', uq: q }] }, overlay: 'lk' }); let v; for (let i = 0; i < 60; i++) { v = a.lkView(); if (v.wsHasC) break; await new Promise(x => setTimeout(x, 100)) } r.push([v.wsUSug.map(x => [x.a, x.b]), v.wsGroups.map(g => [g.name, g.n]), v.wsGroups.length ? '' : v.wsUNoneT]) } return r }""", Q)
        m = M.evaluate("""async Q => { await need('conc/s/G0.json', 'conc/vmap.json'); const at = S.data.counter(S.data.file('conc/vmap.json')), by = new Map(); for (const g of S.data.undelta(S.data.file('conc/s/G0.json')[25][0])) { const r = at(g); by.has(r[0]) ? by.get(r[0]).push(r) : by.set(r[0], [r]) } const names = %s, n = x => x + (x === 1 ? ' verse' : ' verses');
          return Q.map(q => { const F = S.roots.findIn(q, by, names, t => S.refBook(t, true)); return [F.sug.map(x => [x.a, n(x.n)]), F.bs.map(b => [names[b], n(by.get(b).filter(x => S.roots.fits(F, x)).length)]), F.bs.length ? '' : F.no] }) }""" % json.dumps([x[0] for x in BK]), Q)
        bad = [x for x in zip(Q, l, m) if x[1] != x[2]]; assert not bad, bad[0]; print('ok families of', len(ws), 'words, and the box to find a verse'); c.close(); c2.close()

    # --- the drawers
    D = 'dialog.sheet'; BACK = re.compile('^Back to ')
    def btn(g, n): return g.locator(D).get_by_role('button', name=n, exact=isinstance(n, str))
    def tab(g, t, name='Study sections'): g.locator(f'{D} [aria-label="{name}"] button').filter(has_text=re.compile('^' + t)).first.click(); g.wait_for_timeout(250)
    def tabs(g, name='Study sections'): return [re.sub(r' [\d,]+$', '', t) for t in g.locator(f'{D} [aria-label="{name}"] button').all_text_contents()]
    def title(g, t): g.locator(D + ' h2').filter(has_text=t).first.wait_for()
    def study(g, v): g.wait_for_selector('.verse'); g.locator(f'[data-go$="-{v}"].t').first.evaluate('e => e.click()'); g.get_by_role('button', name='Study', exact=True).click(); g.locator(D).wait_for()
    def det(g): return g.get_by_role('group', name='Details')
    if part('ui'):
        c, g = trial(b, '#read', has_touch=True); g.evaluate("() => { window.__said = []; const P = window.SpeechSynthesis?.prototype; if (P) { P.speak = u => __said.push([u.text, u.lang]); P.getVoices = () => [] } window.SpeechSynthesisUtterance ??= class { constructor(t) { this.text = t } } }"); study(g, 16); title(g, 'John 3:16')
        assert tabs(g) == ['Words', 'Cross-refs', 'Trivia', 'Commentary', 'Compare', 'Notes', 'People', 'Events', 'Topics', 'Media', 'Library'], tabs(g)
        # cross-references: the picture, one book, and the arrows through the list
        tab(g, 'Cross-refs'); g.get_by_text('4 linked verses. All in the New Testament.').wait_for(); assert g.locator(D + ' .xpw svg rect').count() == 66 and [x for x in g.locator(D + ' .xpw text').all_text_contents()] == ['John', 'Romans', '1 John', 'Genesis']
        btn(g, 'Romans 2').click(); g.get_by_text('2 links in Romans.').wait_for(); btn(g, 'All 4').click(); btn(g, re.compile('^Romans 5:8')).click(); title(g, 'Romans 5:8'); g.get_by_text('1 of 4', exact=True).wait_for(); btn(g, 'Next cross-reference').click(); title(g, '1 John 4:9–10'); assert btn(g, 'Open 1 John 4').is_visible()
        if not WEBKIT:
            g.locator(D + ' .font-serif p').first.evaluate("e => { const t = x => new Touch({ identifier: 1, target: e, clientX: x, clientY: 300 }); e.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [t(300)], changedTouches: [t(300)] })); e.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], changedTouches: [t(120)] })) }"); g.get_by_text('3 of 4', exact=True).wait_for()
        btn(g, BACK).click(); title(g, 'John 3:16'); assert g.locator('[aria-label="Study sections"] [aria-pressed=true]').inner_text() == 'Cross-refs'
        tab(g, 'Events'); btn(g, re.compile('Jesus and Nicodemus')).click(); title(g, 'John 3:1–21'); g.get_by_text('Jesus and Nicodemus · BSB').wait_for(); btn(g, 'Open John 3').wait_for(); assert det(g).locator('p').filter(has_text='night').count(); btn(g, BACK).click(); print('ok cross-references and an event')
        # trivia and its way back
        tab(g, 'Trivia'); g.get_by_text('The Greek word monogenēs').wait_for(); btn(g, 'See all verses with this word').click(); g.locator('[aria-label="Word sections"] [aria-pressed=true]').filter(has_text='Verses').wait_for(); btn(g, BACK).click(); btn(g, 'Whole chapter').click(); title(g, re.compile('^John 3$')); g.get_by_text('Verses with their own trivia').wait_for(); btn(g, 'Trivia for verse 14').click(); title(g, 'John 3:14'); btn(g, 'Back to All trivia in John 3').click(); title(g, re.compile('^John 3$'))
        assert tabs(g) == ['Outline', 'Trivia', 'Notes', 'People', 'Map', 'Things', 'Events', 'Topics', 'Background', 'Media'], tabs(g); tab(g, 'Background'); g.get_by_text('A short guide to John 3').wait_for(); tab(g, 'Things'); det(g).locator('button').first.click(); g.locator(D + ' h3', has_text='Key verses').wait_for(); btn(g, BACK).click(); btn(g, 'This verse').click(); print('ok trivia, background, things')
        # plain notes: rows in one card, each with a page of its own
        title(g, 'John 3:16'); tab(g, 'Commentary'); btn(g, re.compile('^For God so loved')).click(); title(g, 'John 3:16'); assert g.locator(D + ' .cm').count() == 1; btn(g, BACK).click(); assert det(g).locator('section.card').count() >= 1
        # themes, then Nave's; the drawer and the page
        tab(g, 'Topics'); g.locator(D + ' h3', has_text='Jesus Christ').first.wait_for(); btn(g, re.compile('^Love of God')).click(); title(g, 'Love of God'); g.locator(D + ' h3', has_text='God’s love for the world').wait_for(); btn(g, 'Open full topic').click(); g.locator(D).wait_for(state='detached'); g.locator('h1', has_text='God').wait_for(); g.get_by_role('button', name=re.compile('^Love of God')).wait_for(); g.get_by_label('Find in God').fill('fatherless'); g.get_by_role('button', name=re.compile('Deuteronomy 10:18|fatherless', re.I)).or_(g.get_by_text('Nothing in God matches')).first.wait_for(); g.go_back(); title(g, 'Love of God'); g.keyboard.press('Escape'); title(g, 'John 3:16'); g.keyboard.press('Escape'); g.locator(D).wait_for(state='detached'); print('ok plain notes, a theme and its page')
        # the tools: a color, a bookmark, memorize; the choice of tabs is a page of the menu, and Study comes back
        study(g, 16); btn(g, 'Highlight Green').click(); btn(g, 'Bookmark').click(); btn(g, 'Memorize').click(); btn(g, 'Memorizing').wait_for(); s = g.evaluate("['hl', 'marks', 'mem'].map(k => JSON.parse(localStorage['vnext-' + k]))"); assert s[0] == {'John 3:16': 'green'} and s[1]['bm'] == {'John 3:16': True} and s[2]['list'][0]['v'] == 16; btn(g, 'Memorizing').click(); btn(g, 'Memorize').wait_for()
        btn(g, 'Share').click(); P = g.locator('dialog.low').last; P.locator('canvas').first.wait_for(); P.get_by_role('button', name='Close', exact=True).click(); g.wait_for_function("document.querySelectorAll('dialog').length === 1"); title(g, 'John 3:16')
        btn(g, 'Choose what to show').click(); g.get_by_role('dialog', name='Edit Study').wait_for(); g.get_by_role('switch', name='Show Trivia').click(); g.get_by_role('button', name='Done', exact=True).click(); g.locator(D).wait_for(); title(g, 'John 3:16'); g.wait_for_timeout(300); assert 'Trivia' not in tabs(g) and 'Words' in tabs(g); print('ok tools and Edit Study')
        # a word: Strong's own entry in John 3, and the word in its verse
        tab(g, 'Words'); btn(g, re.compile('loved')).click(); g.locator(D + ' h2', has_text='ἀγαπάω').wait_for(); assert tabs(g, 'Word sections') == ['This verse', 'Meaning', 'Word family', 'Stats', 'Verses']; det(g).filter(has_text='In John 3:16').filter(has_text='Aorist').filter(has_text='3rd person').wait_for(); btn(g, 'Show the grammar code').click(); g.get_by_text('Grammar code: V-AAI-3S').wait_for()
        btn(g, re.compile('^Hear ')).click(); assert g.evaluate('__said') == [['ἀγαπάω', 'el-GR']]; tab(g, 'Meaning', 'Word sections'); g.get_by_text('Say it: ' + json.loads((R / 'next/src/study/strong.json').read_text())['G25'][2]).wait_for(); tab(g, 'Word family', 'Word sections'); g.get_by_text('Words from this root').wait_for(); tab(g, 'Stats', 'Word sections'); g.get_by_text('Verses per book').wait_for(); btn(g, re.compile('^1 John ?\\d+ verses')).click(); btn(g, re.compile('^1 John 2:10')).wait_for(); g.get_by_label('Find a book or verse').fill('eph 5'); btn(g, re.compile('^Ephesians 5 ?\\d+ verses')).click(); btn(g, re.compile('^Ephesians 5:2')).first.wait_for(); c.close(); print('ok a word')
        # the ark, where Genesis tells of it
        c, g = trial(b, '#read', place=dict(b=0, c=7, v=11)); study(g, 11); tab(g, 'Things'); btn(g, re.compile('^See the ark in 3D')).wait_for(); g.get_by_text('Opens at Genesis 7:11').wait_for(); btn(g, re.compile('^See the ark')).click(); g.locator('h1', has_text='Noah’s ark').wait_for(); g.locator('.ak').first.wait_for(timeout=60000); g.go_back(); g.wait_for_timeout(500); c.close(); print('ok the ark')
        # a search result: the words marked, and the next result
        c, g = trial(b, '#search'); g.fill('input[type=search]', 'shepherd'); g.keyboard.press('Enter'); r = g.locator('section button').filter(has_text=re.compile(r'\d+:\d+ · BSB')).first; r.wait_for(); g.wait_for_timeout(1500); r.click(); g.locator(D).get_by_text(re.compile('^Result 1 of ')).wait_for(); assert 'hepherd' in g.locator(D + ' mark').first.inner_text(); btn(g, 'Next result').click(); g.locator(D).get_by_text(re.compile('^Result 2 of ')).wait_for(); btn(g, 'Highlight').click(); btn(g, 'Unhighlight').wait_for()
        assert len(g.evaluate("localStorage['vnext-search'] || ''")) < 2000, 'the list is not kept with a recent search'; btn(g, 'New tab').click(); g.locator(D).wait_for(state='detached'); g.wait_for_selector('.verse'); g.wait_for_timeout(500)
        T = json.loads(g.evaluate("Object.entries(localStorage).find(([k]) => /tabs/.test(k))[1]")); assert len(T['list']) == 2 and T['cur'] == T['list'][1]['id'], T; c.close()
        c, g = trial(b, '#search'); g.fill('input[type=search]', 'shepherd'); g.keyboard.press('Enter'); r = g.locator('section button').filter(has_text=re.compile(r'\d+:\d+ · BSB')).first; r.wait_for(); g.wait_for_timeout(1500); r.click(); btn(g, 'Open chapter').click(); g.locator(D).wait_for(state='detached'); g.wait_for_selector('.verse'); c.close(); print('ok a search result')
        c, g = trial(b, '#library/topics'); g.get_by_role('button', name=re.compile('^Creation')).click(); g.locator('h1', has_text='Creation').wait_for(); g.go_back(); g.get_by_role('button', name='A to Z').click(); g.get_by_role('button', name=re.compile('^Abba')).click(); title(g, 'Abba'); btn(g, 'Close').click(); g.locator(D).wait_for(state='detached'); g.get_by_role('button', name='People', exact=True).click(); g.get_by_role('button', name=re.compile('^Aaron')).first.click(); title(g, 'Aaron'); c.close(); print('ok Topics in the Library')
    if part('axe'):
        AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
        for th, w, h, ts in (('eink', 390, 844, 1), ('dark', 390, 844, 1), ('white', 320, 640, 1.4)):
            c, g = trial(b, '#read', {'theme': th, 'ts': ts}, viewport={'width': w, 'height': h}, reduced_motion='reduce'); g.evaluate(AX)
            def ax(n, at='dialog'):
                g.wait_for_timeout(400); r = g.evaluate("at => axe.run(at, { resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + ' ' + (n.any[0]?.message ?? ''))]))", at); assert not r, (th, n, r)
                o = g.evaluate("[...document.querySelectorAll('dialog, dialog [aria-label=Details], main > div')].map(e => e.scrollWidth - e.clientWidth)"); assert max(o or [0]) <= 1, (th, n, o)
            study(g, 16)
            for t in tabs(g): tab(g, t); ax(t)
            tab(g, 'Cross-refs'); btn(g, re.compile('^Romans 5:8')).click(); title(g, 'Romans 5:8'); ax('a verse'); btn(g, BACK).click(); tab(g, 'Topics'); btn(g, re.compile('^Love of God')).click(); title(g, 'Love of God'); ax('a theme'); btn(g, BACK).click(); tab(g, 'Commentary'); btn(g, re.compile('^For God so loved')).click(); ax('a note'); btn(g, BACK).click()
            tab(g, 'Words'); btn(g, re.compile('loved')).click(); g.locator('[aria-label="Word sections"]').wait_for()
            for t in tabs(g, 'Word sections'): tab(g, t, 'Word sections'); ax('word ' + t)
            btn(g, BACK).click(); btn(g, 'Whole chapter').click()
            for t in tabs(g): tab(g, t); ax('chapter ' + t)
            btn(g, 'Close study').click(); g.locator(D).wait_for(state='detached')
            for p in ('library/topics', 'library/themes/0', 'library/theme/0/3'): g.evaluate("h => { history.pushState({ in: 1 }, '', '#' + h); dispatchEvent(new PopStateEvent('popstate')) }", p); g.locator('h1').wait_for(); g.wait_for_timeout(700); ax(p, 'main')
            c.close()
        print('ok accessibility, room')
    left = [e for e in page_errors if not noise(e)]; assert not left, left[:3]; assert not csp_hits, csp_hits[:4]
print('ALL OK', flush=True); os._exit(0)
