"""The menu of a picked verse in the trial, beside the real v3: the menu and every drawer behind it.
  ONLY=pictures,functions,axe   SIZE=390,1280   LOOK=eink,white,dark   VERBO_TEST_ENGINE=webkit for Safari's engine (functions and axe).   OUT=folder keeps the pictures"""
import re
from pair import *
ONLY = os.environ.get('ONLY', 'pictures,functions,axe').split(','); LIMIT = .0006; bad = []
SIZES = {'390': (390, 844), '1280': (1280, 800)}
MINE = {'hl': {'John 3:17': 'amber', 'John 3:18': 'slate', 'John 3:14': 'gold'}, 'marks': {'John 3:14': True}, 'hlNames': {'gold': 'Promises'}, 'tagList': ['Journeys'], 'vtags': {'John 3:17': ['t:journeys']}}
def trial_marks(g, m=MINE):
    g.evaluate("m => { localStorage.setItem('vnext-hl', JSON.stringify(m.hl)); localStorage.setItem('vnext-marks', JSON.stringify({ bm: m.marks, tags: m.vtags, list: m.tagList, names: m.hlNames, fav: m.hlFav || null })); }", m)
    g.reload(); settle(g, 3)
PICK3 = "n => { const e = [...document.querySelectorAll(`.verse[data-v='${n}']`)].find(e => e.offsetParent); (e.querySelector('.xrverse-action') || e).click(); }"
PICK = "n => document.querySelector(`#v999-${n} .t`).click()"
def quiet(A): A.evaluate("() => { clearTimeout(__vbApp._toastT); __vbApp.setState({ toast: null, toastAct: null }); __vbApp.toast = () => {}; const s = document.createElement('style'); s.textContent = '.toast,[class*=toast]{display:none!important}'; document.head.append(s); }")
def box(g, q): return g.evaluate("q => { const l = [...document.querySelectorAll(q)], r = l[l.length - 1].getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(n => Math.round(n * 10) / 10); }", q)
def same(name, A, B, qa, qb, inset=0):
    """the same box at the same place, and the same picture inside it"""
    a, b = box(A, qa), box(B, qb); assert all(abs(x - y) <= .6 for x, y in zip(a, b)), (name, 'v3', a, 'trial', b)
    x, y, w, h = a; clip = (int(x + inset), int(y + inset), int(w - 2 * inset), min(int(h - 2 * inset), int(A.viewport_size['height'] - y - inset)))
    d = compare(name, A, B, clip)
    if d > LIMIT: bad.append((name, round(d, 5)))
BAR3, BAR, LOW3, LOW = '.vbar', '[role=toolbar][aria-label="Verse tools"]', '.sheet', 'dialog.low > :nth-child(2)'
def both(A, B, f3, f): f3(A); f(B); settle(A); settle(B)
def press(A, B, name, exact=True):
    both(A, B, lambda g: g.locator('.vbar,.sheet').get_by_role('button', name=name, exact=exact).last.click(), lambda g: g.locator(f'{BAR},dialog.low').get_by_role('button', name=name, exact=exact).last.click())
def shut(A, B): both(A, B, lambda g: g.keyboard.press('Escape'), lambda g: g.keyboard.press('Escape'))

def pictures(b):
    for s in os.environ.get('SIZE', '390,1280').split(','):
        for th in os.environ.get('LOOK', 'eink,white,dark').split(','):
            (c1, A), (c2, B) = pair(b, th, SIZES[s], live=MINE, reduced_motion='reduce'); trial_marks(B); quiet(A); B.add_style_tag(content='div[role=status].pointer-events-none { display: none !important }'); k = f'{s}-{th}-'
            # only the menu and its drawers are compared here: the words of the page would show at their round corners, and they have tests of their own
            for g in (A, B): g.evaluate("() => { const s = document.createElement('style'); s.textContent = 'input,textarea{caret-color:transparent!important}*{scrollbar-width:none!important}.rscroll,[data-reader]{visibility:hidden!important}'; document.head.append(s); }")
            def pick(n): A.evaluate(PICK3, n); s == '1280' and (settle(A), A.evaluate("__vbApp.state.overlay") == 'study' and A.evaluate(PICK3, n)); B.evaluate(PICK, n); settle(A); settle(B)
            def drop(): A.evaluate("__vbApp.setState({ overlay: null, sel: null, selR: null, vmore: false })"); B.get_by_role('button', name='Close verse tools').click(); settle(A); settle(B)
            pick(16); same(k + 'menu', A, B, BAR3, BAR, 1); press(A, B, 'More'); same(k + 'more', A, B, BAR3, BAR, 1)
            press(A, B, 'Bookmark'); press(A, B, 'Highlight Green'); same(k + 'marked', A, B, BAR3, BAR, 1); press(A, B, 'Extend'); same(k + 'two verses', A, B, BAR3, BAR, 1); drop()
            pick(17); same(k + 'other color', A, B, BAR3, BAR, 1)
            press(A, B, 'More highlight colors'); same(k + 'colors', A, B, LOW3, LOW); press(A, B, 'Edit'); same(k + 'colors edit', A, B, LOW3, LOW); press(A, B, 'Edit Slate'); same(k + 'colors slate', A, B, LOW3, LOW); shut(A, B)
            press(A, B, 'Tags'); same(k + 'tags', A, B, LOW3, LOW); shut(A, B)
            press(A, B, 'Share'); settle(A); same(k + 'share', A, B, LOW3, LOW)
            both(A, B, *[lambda g: g.locator('.sheet .sbody, dialog.low .overflow-y-auto').last.evaluate('e => { e.scrollTop = 9999 }')] * 2); same(k + 'share end', A, B, LOW3, LOW)
            press(A, B, re.compile('^Background'), False); same(k + 'background', A, B, LOW3, LOW); both(A, B, *[lambda g: g.get_by_role('tab', name='Colors').click()] * 2); same(k + 'background colors', A, B, LOW3, LOW)
            both(A, B, *[lambda g: g.get_by_role('tab', name='Your photo').click()] * 2); same(k + 'background photo', A, B, LOW3, LOW); press(A, B, 'Back'); press(A, B, 'Add the next verse'); press(A, B, re.compile('^Story'), False); same(k + 'share story', A, B, LOW3, LOW); shut(A, B)
            press(A, B, 'Note'); same(k + 'note', A, B, LOW3, LOW); both(A, B, *[lambda g: g.get_by_label('Your note').fill('Grace\nand truth')] * 2); settle(A); settle(B); both(A, B, *[lambda g: g.get_by_role('button', name='Tag', exact=True).click()] * 2)
            both(A, B, *[lambda g: (g.get_by_label('New tag').fill('Hope'), g.keyboard.press('Enter'))] * 2); same(k + 'note written', A, B, LOW3, LOW)
            c1.close(); c2.close()

with sync_playwright() as pw:
    b = launch(pw)
    if 'pictures' in ONLY: pictures(b)
    b.close()
left = [e for e in page_errors if not noise(e)]; assert not left, left
assert not bad, bad
print('ok versebar'); sys.stdout.flush(); os._exit(0)
