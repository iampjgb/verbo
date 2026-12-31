"""Go to passage, the versions, Reading options and Text and display beside v3: pictures compared dot by dot, and what they do.  OUT=folder  ONLY=pictures|functions  VERBO_TEST_ENGINE=webkit"""
import re
import os; os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from pair import *
ONLY = os.environ.get('ONLY', ''); bad = []
def btn(g, n, exact=True): return g.get_by_role('button', name=n, exact=exact)
def lsv(g, k): return json.loads(g.evaluate('k => localStorage.getItem(k)', k) or 'null')
HIDE = '.tabsq, .vb > div[role=status], dialog > [role=status].fixed { display: none !important }'
def same(k, A, B, sel, lim=.002):
    settle(A); settle(B); a, z = [g.evaluate("q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round) }", q) for g, q in ((A, '.sheet'), (B, sel))]
    if a != z: print('  not the same box', k, a, z)
    p = compare(k, A, B, [a[0], a[1], a[2], min(a[3], z[3])]); (p > lim or a != z) and bad.append((k, p, a, z))
def shut(A, B): A.evaluate("() => __vbApp.setState({ overlay: null })"); btn(B, 'Close').click(); settle(A); settle(B)
SH = 'dialog.low > :nth-child(2)'
def pictures(b):
    for th in ('eink', 'dark'):
        for ver in ('BSB', 'ASD'):
            (c1, A), (c2, B) = pair(b, th, live={'ver': ver, 'mbPen': False}, prefs={'ver': ver, 'pen': False}, reduced_motion='reduce')
            if ver != 'BSB': A.evaluate("v => __vbApp.setState({ ver: v })", ver); settle(A, 3)
            for g in (A, B): g.add_style_tag(content=HIDE + 'p.bg-bar { visibility: hidden !important } [role=status]:not(dialog *):not(.sheet *) { visibility: hidden !important }')
            A.locator('.rpass').first.click(); B.locator('[data-bars] [aria-label$="go to a chapter"]').click(); settle(A, 2); settle(B, 2)
            if os.environ.get('M'): print([g.evaluate('q => [...document.querySelector(q).querySelectorAll(":scope,*")].map(e => [e.tagName, e.getBoundingClientRect().height, getComputedStyle(e).font])', q) for g, q in ((A, '.bgh'), (B, '[data-head]'))])
            k = f'{th}-{ver}'; same(k + '-passage', A, B, SH, .04) # one dot of the scroll place
            for t in ('jon 3', 'jn3.99', 'sam', 'bereshit', 'zzz'):
                A.locator('.pqf').fill(t); B.get_by_label('Book or reference').fill(t); same(f'{k}-{t.replace(" ", "")}', A, B, SH)
            shut(A, B)
            if ver == 'BSB':
                A.evaluate("() => __vbApp.setState({ overlay: 'version', pickFor: 'main' })"); btn(B, 'BSB, Berean Standard Bible, change Bible version').click(); same(k + '-versions', A, B, SH)
                shut(A, B)
                A.evaluate("() => __vbApp.setState({ overlay: 'ropts' })"); btn(B, 'Reading options').click(); same(k + '-options', A, B, SH)
                A.evaluate("() => __vbApp.setState({ overlay: 'display', dsOn: 1 })"); btn(B, 'Text and display', False).click(); settle(B, 2); same(k + '-display', A, B, SH)
            c1.close(); c2.close()
def functions(b):
    (c1, A), (c2, B) = pair(b); A.close(); g = B
    P = lambda: (g.locator('[data-bars] [aria-label$="go to a chapter"]').click(), settle(g)); I = lambda: g.get_by_label('Book or reference')
    P(); I().fill('Jn3.99'); g.get_by_text('John 3 has 36 verses.').wait_for(); assert not g.get_by_role('button', name=re.compile('^Go to ')).count(); I().press('Enter'); assert g.locator('dialog').count() == 1
    I().fill('Jn3.16'); btn(g, 'Go to John 3:16').wait_for(); I().press('Enter'); settle(g, 2); assert lsv(g, 'vnext-place') == {'b': 42, 'c': 3, 'v': 16}, lsv(g, 'vnext-place')
    P(); btn(g, 'Old Testament').click(); settle(g); assert not g.get_by_role('button', name='John, 21 chapters').count(); btn(g, 'Minor prophets').click(); settle(g, 2); btn(g, 'Obadiah, 1 chapter').click(); settle(g, 2); assert lsv(g, 'vnext-place')['b'] == 30
    P(); I().fill('ruth'); btn(g, 'Ruth, 4 chapters, History').click(); btn(g, re.compile('^About Ruth')).click(); settle(g, 2); assert g.evaluate('location.hash') == '#library/intro/7'; g.go_back(); settle(g, 2)
    P(); I().fill('John'); btn(g, 'John, 21 chapters, Gospels').click(); btn(g, 'John 3').click(); settle(g, 3)
    # a letter opens Study at Cross-refs, and reading stays where it was
    g.locator('.verse .x').first.click(); settle(g, 3); t = g.locator('[aria-label="Study sections"] [aria-pressed=true], [aria-label="Study sections"] [aria-selected=true]'); assert t.first.inner_text().startswith('Cross-refs'), t.first.inner_text(); g.keyboard.press('Escape'); settle(g, 2)
    btn(g, 'BSB, Berean Standard Bible, change Bible version').click(); settle(g); assert g.get_by_text('Tagalog · Biblica Open 2025, CC BY-SA 4.0').count(); g.get_by_role('button', name=re.compile('^KJV')).last.click(); settle(g, 2); assert lsv(g, 'vnext-prefs')['ver'] == 'KJV'
    btn(g, 'KJV, King James Version, change Bible version').click(); settle(g); btn(g, 'Get more Bibles').click(); settle(g, 3); btn(g, 'Bibles').wait_for(); assert btn(g, 'Bibles').get_attribute('aria-pressed') == 'true'; g.go_back(); settle(g, 2)
    btn(g, 'Reading options').click(); settle(g); g.get_by_label('Brightness').fill('60'); settle(g); assert lsv(g, 'vnext-disp')['b'] == 60
    btn(g, 'Text and display', False).click(); settle(g, 2); g.get_by_role('switch', name='Change theme by itself').click(); btn(g, 'By time').click(); settle(g); d = lsv(g, 'vnext-disp'); assert d['auto'] and d['by'] == 'clock', d
    g.locator('dialog [data-open]').first.click(); g.get_by_role('listbox').get_by_role('option', name='Cream').click(); settle(g); assert lsv(g, 'vnext-disp')['day'] == 'paper'; g.get_by_role('switch', name='Dim a little at night').click(); assert lsv(g, 'vnext-disp')['dim']
    g.keyboard.press('Escape'); settle(g, 2); assert not g.locator('dialog[open]').count(); btn(g, 'Reading options').click(); settle(g); g.get_by_role('radio', name='Compare').click(); settle(g, 3); assert not btn(g, 'KJV, King James Version, change Bible version').count(); assert g.locator('[data-cmpver]').count()
    c2.close(); c1.close(); print('functions ok', flush=True)
with sync_playwright() as pw:
    b = launch(pw)
    for f in (pictures, functions):
        if not ONLY or f.__name__ in ONLY.split(','): f(b)
    b.close()
print('page errors', page_errors, '\nbad', bad); os._exit(1 if page_errors or bad else 0)
