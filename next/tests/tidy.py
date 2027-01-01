"""Tidy in notes, beside the real live app: the same lines, the same shape and the same safety check on thousands of made-up notes, the same result of typing and pasting, and the drawer.
SEED=number repeats one round   VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); seed = int(os.environ.get('SEED') or random.randrange(10**6)); X = random.Random(seed); print('seed', seed, flush=True)
def lib():
    tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix(); (tmp / 'all.ts').write_text(f"export * as tidy from '{S}/notes/tidy'\nexport {{ want }} from '{S}/lib/data'\n")
    subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
    return (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')
# ---------- made-up notes: lines as people type them, with every mark, wrong order, spaces, links and pictures
W = 'grace and peace to you God loves the world faith comes by hearing prayer for the family Moses went up walk in love be kind the seed fell on good soil Panginoon mahal kita salamat po'.split()
def words(n): return ' '.join(X.choice(W) for _ in range(max(1, n)))
def text():
    k = X.random(); n = X.choice([1, 2, 3, 5, 8, 14])
    if k < .08: return words(n).upper()
    if k < .16: return words(min(n, 5)).capitalize() + ':'
    if k < .24: return '“%s” %s' % (words(n + 3), X.choice(['John 3:16', '- Romans 8:28 (KJV)', '~ 1 John 4:8', 'said Paul', '(Psalm 23:1)', '']))
    if k < .32: return X.choice(['December 21, 2026', 'Sunday, 21 December 2026', '12/21/2026', 'Dis. 3', '21. December', 'John 3:16', '1 John 4:8', '1. John 3:16', '2. Peter 1:4'])
    return words(n).capitalize() + X.choice(['', '.', '?', ':', ','])
MARKS = ['- ', '* ', '• ', '◦ ', '▪ ', '– ', '-', '•', '✓ ', '-> ', '[] ', '[ ] ', '[x] ', '- [ ] ', '☐ ', '☑ ', '# ', '## ', '### ', '> ', '(1) ', 'I. ', 'II. ', 'i. ', 'A. ', 'B. ', 'C. ', 'a) ', 'b) ', '- $', '1.', '7. ', '']
def rows():
    out = []; n = 1
    for _ in range(X.randrange(1, 12)):
        k = X.random(); ind = X.choice(['', '', '', '  ', '    ', '\t', '      '])
        if k < .12: out.append(X.choice(['', ' ', '\u00a0'])); continue
        if k < .35: out.append(ind + f'{n}{X.choice([". ", ") "])}' + text()); n += X.choice([1, 1, 1, 2]); continue
        if k < .40: n = 1; out.append('1) ' + words(2) + ' 2) ' + words(3) + ' 3) ' + words(2)); continue
        if k < .43: out.append('• ' + words(2) + ' • ' + words(3)); continue
        out.append(ind + X.choice(MARKS) + text() + X.choice(['', '', '  ']))
    return out
E = lambda t: t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
def rich(t):
    t = E(t)
    if X.random() < .3 and len(t) > 6: a = X.randrange(0, len(t) - 3); b = X.randrange(a + 1, len(t)); g = X.choice(['b', 'i', 'u', 's', 'mark']); t = t if '&' in t else t[:a] + ('<mark class="h-gold">' if g == 'mark' else f'<{g}>') + t[a:b] + f'</{g}>' + t[b:]
    return re.sub(r'((?:1 )?John \d+:\d+)', r'<span class="ref" data-r="\1">\1</span>', t) if X.random() < .5 else t
def note():
    L = rows(); out = []; i = 0
    while i < len(L):
        k = X.random()
        if k < .15 and i + 1 < len(L): out.append('<p>' + '<br>'.join(rich(x) for x in L[i:i + 3]) + '</p>'); i += 3; continue
        t = rich(L[i]).replace('\t', '    ').replace('  ', '\u00a0 '); g = X.choice(['p', 'p', 'p', 'p', 'div', '']); out.append(f'<{g}>{t or "<br>"}</{g}>' if g else t + '<br>'); i += 1
        if X.random() < .06: out.append(X.choice(['<h2>Kept heading</h2>', '<ul><li>kept</li><li>list</li></ul>', '<ol start="3"><li>three</li></ol>', '<hr>', '<blockquote>kept</blockquote>', '<figure class="natt" data-file="nf1" data-kind="img"><img alt="Photo"></figure>', '<p style="text-align: center">middle</p>', '<p>Date: <span class="ndt nolk" contenteditable="false">1 December 2026</span></p>', '<ul class="chk"><li data-done="1">done</li></ul>', '<p class="sm">small</p>']))
    h = ''.join(out)
    return f'<section class="ntpl" data-tpl="b:x"><div class="ntpl-h">SOAP</div><h2>Scripture</h2><p data-hint="Write"><br></p>{h}</section>' if X.random() < .12 else h
RUN = "([_, l]) => l.map(([h, part]) => { const L = A.plan(h, part), b = A.build(L), ok = A.safe(L, h, b); return [b.innerHTML, ok, L.map(x => [x.k, x.lvl ?? 0, x.pre ?? '', x.t ?? '']), A.has(L)] })"

with sync_playwright() as pw:
    b = launch(pw)
    def page(url):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))}"); g.goto(url); return g
    g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800); h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.add_script_tag(content=lib())
    g.evaluate("() => { const T = __vbApp.tdyApi(); window.A = { ...T, plan: (h, part) => T.plan(h, part ? { part: true } : undefined) } }"); h.evaluate("() => { const T = S.tidy; window.A = { ...T, has: T.shaped } }")
    N = 6000; notes = [(note(), X.random() < .2) for _ in range(N)]; diff = 0
    for i in range(0, N, 300):
        x, y = (q.evaluate(RUN, [0, notes[i:i + 300]]) for q in (g, h))
        for n, p, z in zip(notes[i:], x, y):
            if p != z: diff += 1; print('DIFF', json.dumps(n[0])[:700], '\n live ', json.dumps(p, ensure_ascii=False)[:900], '\n trial', json.dumps(z, ensure_ascii=False)[:900], flush=True) if diff < 6 else None
    assert not diff, f'{diff} of {N} notes differ, seed {seed}'; assert sum(1 for p in x if p[1]) > 250; print('ok', N, 'notes get the same shape')

    # ---------- typing: the same HTML as in the live app after the same keys
    KEYS = [['- one', 'Enter', 'two', 'Enter', 'Enter', 'after'], ['1. first', 'Enter', 'second'], ['3. third'], ['a. letter'], ['[] box', 'Enter', 'next'], ['[x] done'], ['# Heading', 'Enter', 'text'], ['## Smaller'], ['* star'], ['-no space'], ['1.no']]
    def fresh(q):
        q.bring_to_front()
        if q is g: q.evaluate("() => __vbApp.setState({ stack: [] })"); q.wait_for_timeout(350); q.evaluate("() => { const a = __vbApp; a._z = (a._z || 0) + 1; a.push('note', { edit: { id: 'x' + a._z, title: '', body: '', html: '<p><br></p>', kind: 'note', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }, nedStatus: '', nedAa: false, nedMenu: false }) }"); q.wait_for_timeout(350)
        else:
            if q.locator('.ned').count(): q.get_by_role('button', name='Close', exact=True).click(); q.wait_for_selector('.ned', state='detached')
            q.get_by_role('button', name='New', exact=True).click(); q.get_by_role('menuitem', name='Note', exact=True).click()
        try: q.wait_for_selector('.ned')
        except Exception: raise AssertionError(('no note', q is g, q.evaluate('document.body.innerText.slice(0, 600)'), page_errors))
        q.locator('.ned').click(); q.wait_for_timeout(150)
    # what a person sees: the lines and their kind. The live app's browser commands may leave an empty line or a <div> where the trial has none
    SEEN = "() => { const o = [], go = (e, d) => { for (const c of e.children) { if (c.closest('nc-card,.nc-card')) continue; if (/^(UL|OL)$/.test(c.nodeName)) { let i = +(c.getAttribute('start') || 1); for (const li of c.children) { const own = li.cloneNode(true); own.querySelectorAll('ul,ol').forEach(x => x.remove()); o.push([d, c.classList.contains('chk') ? 'chk' + (li.dataset.done === '1' ? 1 : 0) : c.nodeName === 'OL' ? 'ol' + (c.getAttribute('type') || '1') + (+li.getAttribute('value') || i) : 'ul', own.textContent.trim()]); i++; go(li, d + 1) } } else if (/^(P|DIV|H1|H2|H3|BLOCKQUOTE)$/.test(c.nodeName) && !c.classList.contains('bare')) { if (c.textContent.trim()) o.push([d, /^H/.test(c.nodeName) ? c.nodeName : c.nodeName === 'BLOCKQUOTE' ? 'q' : 'p', c.textContent.trim()]) } else go(c, d) } }; go(document.querySelector('.ned'), 0); return o }"
    for keys in KEYS:
        out = []
        for q in (g, h):
            fresh(q)
            for k in keys: q.keyboard.press(k) if k == 'Enter' else q.keyboard.type(k)
            q.wait_for_timeout(120); out.append(q.evaluate(SEEN))
        assert out[0] == out[1], (keys, out)
    print('ok typing', len(KEYS), 'beginnings of a line')
    # ---------- pasting: plain text, and text with the page it came from
    PASTE = "([t, h]) => { const d = new DataTransfer(); d.setData('text/plain', t); if (h) d.setData('text/html', h); const e = document.querySelector('.ned'); e.focus(); e.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })) }"
    for t in ('SUNDAY SERVICE\n\nDecember 21, 2026\n\nPoints:\n1. Grace\n2. Faith\n  a. small\n  b. more\n\n“For God so loved the world” John 3:16', '- milk\n- bread\n- eggs', 'one line only', 'two\nlines', '[] buy\n[x] pay\nCall Mom:\nat noon') + tuple('\n'.join(rows()) for _ in range(12)):
        out = []
        for q in (g, h): fresh(q); q.evaluate(PASTE, [t, '']); q.wait_for_timeout(250); out.append(q.evaluate(SEEN))
        if not out[0] and len([x for x in t.split('\n') if x.strip()]) < 2: continue # the browser pastes one line by itself, and only for a real key
        assert out[0] == out[1], (t, out)
    print('ok pasting')
    fresh(h); h.evaluate(PASTE, ['SERVICE\n\n- one\n- two', '']); h.get_by_role('button', name='Keep plain').click(); h.wait_for_timeout(300); assert [x[1:] for x in h.evaluate(SEEN)] == [['p', 'SERVICE'], ['p', '- one'], ['p', '- two']], h.evaluate(SEEN); print('ok Keep plain')
    # ---------- the drawer: before and after, another style for a line, and one Undo
    fresh(h); K = h.keyboard; K.type('MY SERMON'); K.press('Enter'); K.press('Enter'); h.evaluate("() => localStorage.setItem('vnext-tidy', '0')"); K.type('1) Pray'); K.press('Enter'); K.type('2) Read'); K.press('Enter'); K.type('Notes:'); K.press('Enter'); K.type('some words here'); was = h.evaluate(SEEN)
    h.get_by_role('button', name='Tidy this note').click(); d = h.get_by_role('dialog', name='Tidy this note'); d.wait_for(); assert d.locator('.tdyb h1').inner_text() == 'MY SERMON' and d.locator('.tdyb ol li').count() == 2 and d.locator('.tdyb h2').inner_text() == 'Notes:'
    d.get_by_role('tab', name='Before').click(); assert not d.locator('.tdyb ol').count(); d.get_by_role('tab', name='After').click(); d.get_by_role('button', name='some words here').click(); d.get_by_role('button', name='Quote', exact=True).click(); h.wait_for_function("() => document.querySelector('.tdyb blockquote')"); d.get_by_role('button', name='Tidy note').click(); h.wait_for_selector('dialog', state='detached')
    assert [x[1:] for x in h.evaluate(SEEN)] == [['H1', 'MY SERMON'], ['ol11', 'Pray'], ['ol12', 'Read'], ['H2', 'Notes:'], ['q', 'some words here']], h.evaluate(SEEN)
    h.get_by_role('status').get_by_role('button', name='Undo').click(); h.wait_for_timeout(200); assert h.evaluate(SEEN) == was; h.get_by_role('button', name='Tidy this note').click(); sw = h.get_by_role('switch', name='Shape text as I type and paste'); assert sw.get_attribute('aria-checked') == 'false'; sw.click(); assert h.evaluate("localStorage.getItem('vnext-tidy')") == '1'; h.get_by_role('button', name='Cancel').click(); h.wait_for_selector('dialog', state='detached')
    fresh(h); h.get_by_role('button', name='Tidy this note').click(); h.get_by_text('Write something first, then tidy it').wait_for(); K.type('just words'); h.get_by_role('button', name='Tidy this note').click(); h.get_by_text('Nothing to tidy.').wait_for(); print('ok the drawer')
    finish(b)
print('tidy passed', flush=True); os._exit(0)
