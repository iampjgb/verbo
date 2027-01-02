"""Check spelling in notes, beside the real live app: the same words are asked about, with the same suggestions, in thousands of made-up lines, and the drawer does the same to the note.
SEED=number repeats one round   VERBO_TEST_ENGINE=webkit for Safari's engine."""
import os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); seed = int(os.environ.get('SEED') or random.randrange(10**6)); X = random.Random(seed); print('seed', seed, flush=True)
def lib():
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(f"export * from '{S}/notes/spell'\n")
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
W = ("grace peace faith world because believe received their separate definitely friend beautiful Jerusalem Nebuchadnezzar Moses Thessalonians commandment righteousness covenant prophet disciples forgive tomorrow necessary "
     "Panginoon mahal salamat pag-ibig mag-aral nakakatuwa kapayapaan pananampalataya simbahan pagkakaibigan I'm don't God's Paul's co-worker well-known self-control teh recieve alot thier wich untill occured begining beleive").split()
def slip(w):
    for _ in range(X.choice([0, 0, 1, 1, 1, 2])):
        i = X.randrange(len(w)); k = X.random()
        w = w[:i] + w[i + 1:] if k < .25 and len(w) > 2 else w[:i] + w[i] + w[i:] if k < .5 else w[:i] + X.choice('aeioustrnlhcky') + w[i + 1:] if k < .75 else w[:i] + w[i + 1:i + 2] + w[i] + w[i + 2:]
    return X.choice([w, w, w, w, w.capitalize(), w.upper()])
def line():
    L = [slip(X.choice(W)) for _ in range(X.randrange(3, 16))]
    if X.random() < .3: L.insert(X.randrange(len(L)), X.choice(['John 3:16', 'Gen. 1:1', '1 Jn 4:8', 'https://exampel.com/abc', 'me@exmaple.com', '#blesed', 'NIV', '12th', 'Ἀγάπη', 'niño', 'iPhone', '“Quoet”']))
    return re.sub(r'(\w) (\w)', lambda m: m[1] + X.choice([' '] * 12 + ['. ', ', ', '? ', '\n', ': ']) + m[2], ' '.join(L))

with sync_playwright() as pw:
    b = launch(pw)
    def page(url):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))}"); g.goto(url); return g
    g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800); h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.add_script_tag(content=lib())
    g.wait_for_function('() => { const D = __vbApp.spDict(); return D && (window.D = D) }', timeout=60000)
    h.evaluate("async base => { const f = async p => new Response((await fetch(base + 'data/spell/' + p)).body.pipeThrough(new DecompressionStream('gzip'))).json(), z = await Promise.all([f('en1.gz'), f('ph1.gz')]); window.D = S.make(z[0], z[1]) }", URL)
    size = 'D => [D.m.size, D.cap.size, D.ph.size, Object.keys(D.by).length, Object.keys(D.f).length]'; x, y = (q.evaluate(f'({size})(D)') for q in (g, h)); assert x == y and x[0] > 20000, (x, y); print('ok the same lists', x)
    N = 2400; T = [line() for _ in range(N)]; diff = 0
    for i in range(0, N, 200):
        part = T[i:i + 200]; mine = ['exampel', 'kapayapan'] if i % 400 else []
        x = g.evaluate("([L, mine]) => { const a = __vbApp, old = a.spMine; a.spMine = () => new Set(mine); try { return L.map(t => { const S = { ti: '', box: document.createElement('div') }; t.split('\\n').forEach(l => { const p = document.createElement('p'); p.textContent = l; S.box.appendChild(p) }); a.spStart(S, D); return S.Q.map(q => [q.w, q.n, q.a, q.z, a.spSug ? 0 : 0]) }) } finally { a.spMine = old } }", [part, mine])
        y = h.evaluate("([L, mine]) => L.map(t => { const b = document.createElement('div'); t.split('\\n').forEach(l => { const p = document.createElement('p'); p.textContent = l; b.append(p) }); return S.questions(D, ['', S.textOf(b).t], new Set(mine)).map(q => [q.w, q.n, q.a, q.z, 0]) })", [part, mine])
        for t, p, z in zip(part, x, y):
            if p != z: diff += 1; print('DIFF', repr(t), '\n live ', p, '\n trial', z, flush=True) if diff < 6 else None
    assert not diff, f'{diff} of {N} texts differ, seed {seed}'; assert sum(map(len, x)) > 200; print('ok', N, 'texts, the same questions')

    # ---------- the drawer, in both: the same words on it at every step, and the same note at the end
    HTML = '<p>I <b>beleive</b> in the Lord and recieve grace. We recieve it alot.</p><blockquote>teh quoted wrod stays</blockquote><ul><li>teh <i>begin</i>ing of wisdom</li></ul><p>Nebukadnezar was a king, and Jeruselam a city. My zorvexa is new.</p>'
    g.evaluate("t => __vbApp.push('note', { edit: { id: 'sp', title: 'My frist note', body: 'x', html: t, kind: 'note', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }, nedStatus: '', nedAa: false, nedMenu: false })", HTML); g.wait_for_selector('.ned'); g.wait_for_timeout(900)
    h.evaluate("() => localStorage.setItem('vnext-tidy', '0')"); h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); h.get_by_label('Title', exact=True).fill('My frist note'); h.locator('.ned').click()
    h.evaluate("t => { const d = new DataTransfer(); d.setData('text/html', t); d.setData('text/plain', 'x'); const e = document.querySelector('.ned'); e.focus(); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) }", HTML); h.wait_for_timeout(500)
    WORDS = "() => { const c = [...document.querySelectorAll('[role=dialog][aria-label=\"Check spelling\"], dialog[aria-label=\"Check spelling\"]')].pop().cloneNode(true); c.querySelectorAll('svg').forEach(x => x.remove()); return [...c.querySelectorAll('h2,p,button,s,b')].map(e => e.textContent.trim()).filter(Boolean) }"
    NOTE = "() => { const c = document.querySelector('.ned').cloneNode(true); c.querySelectorAll('nc-card,.nc-card').forEach(x => x.remove()); return [document.querySelector('input[aria-label=\"Title\"], .ned-title, [aria-label=\"Title\"]')?.value ?? '', [...c.querySelectorAll('p,li,blockquote')].map(e => e.textContent.trim()).filter(Boolean)] }"
    def start(q):
        q.bring_to_front(); q.get_by_role('button', name=re.compile('^(More|Note options|Note actions|Note menu|More actions)')).last.click(); q.get_by_role('menuitem', name='Check spelling').click(); q.get_by_role('dialog', name='Check spelling').wait_for(); q.wait_for_timeout(700)
    def same(what):
        x, y = g.evaluate(WORDS), h.evaluate(WORDS); assert x == y, (what, x, y); return y
    def tap(name, exact=True):
        for q in (g, h): q.bring_to_front(); q.get_by_role('dialog', name='Check spelling').get_by_role('button', name=name, exact=exact).first.click(); q.wait_for_timeout(200)
    was = [q.evaluate(NOTE) for q in (g, h)]; assert was[0][1] == was[1][1], was
    for q in (g, h): start(q)
    seen = [same('first')]; assert 'frist' in ' '.join(seen[0]), seen
    did = 0
    while not any('All done' in x or 'No spelling' in x for x in seen[-1]):
        t = ' '.join(seen[-1])
        if 'zorvexa' in t: tap('Add to my words')
        elif 'Jeruselam' in t: tap('Type it'); [(q.bring_to_front(), q.get_by_label('The right word').fill('Jerusalem'), q.get_by_label('The right word').press('Enter'), q.wait_for_timeout(200)) for q in (g, h)]; did += 1
        else:
            pick = next(x for x in seen[-1][seen[-1].index('Did you mean') + 1:]); tap(pick); did += 1
        seen.append(same(len(seen))); assert len(seen) < 20, seen
    print('ok', len(seen) - 1, 'words, the same drawer at each one'); assert did >= 5
    for q in (g, h): assert q.evaluate("n => JSON.parse(localStorage.getItem(n))", 'verbo-words' if q is g else 'vnext-words') == ['zorvexa']
    x, y = g.evaluate(NOTE), h.evaluate(NOTE); assert x[1] == y[1] and y[1] != was[1][1] and 'teh quoted wrod stays' in y[1] and h.get_by_label('Title', exact=True).input_value() == 'My first note', (x, y); assert h.locator('.ned b').first.inner_text() == 'believe', h.locator('.ned').inner_html()
    tap(re.compile('^My words')); same('my words'); tap('Undo all')
    for q in (g, h): q.wait_for_timeout(500)
    assert g.evaluate(NOTE)[1] == was[0][1] and h.evaluate(NOTE)[1] == was[1][1] and h.get_by_label('Title', exact=True).input_value() == 'My frist note'; print('ok the note changes as in the live app, and comes back')
    # closed halfway: what was changed stays, with Undo in the message, and one Undo step in the note
    start(h); h.get_by_role('dialog', name='Check spelling').get_by_role('button', name='first', exact=True).click(); h.wait_for_timeout(150); h.get_by_role('dialog', name='Check spelling').get_by_role('button', name='believe', exact=True).click(); h.wait_for_timeout(150); h.get_by_role('button', name='Close', exact=True).last.click(); h.get_by_text('2 words fixed').wait_for(); assert h.locator('.ned b').first.inner_text() == 'believe'
    h.get_by_role('status').get_by_role('button', name='Undo').click(); h.wait_for_timeout(300); assert h.locator('.ned b').first.inner_text() == 'beleive' and h.get_by_label('Title', exact=True).input_value() == 'My frist note'; print('ok closed halfway')
    finish(b)
print('spell passed', flush=True); os._exit(0)
