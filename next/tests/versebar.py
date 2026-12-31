"""The menu of a picked verse in the trial, beside the real v3: the menu and every drawer behind it.
  ONLY=pictures,functions,axe   SIZE=390,1280   LOOK=eink,white,dark   VERBO_TEST_ENGINE=webkit for Safari's engine (functions and axe).   OUT=folder keeps the pictures"""
import re
import os; os.environ['VERBO_TEST_ARGS'] = '--disable-lcd-text' # coloured letter edges only exist on some computers' screens, and only on some layers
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
    A.evaluate("() => { if (__vbApp.state.toast) __vbApp.setState({ toast: null, toastAct: null }); }"); A.wait_for_timeout(80) # v3's hints come by themselves, over its own menu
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


# ---------- what the buttons do. Every page here runs by the real clock
SAID3 = "() => { const w = window.__said = []; const f = __vbApp.toast.bind(__vbApp), a = __vbApp.toastAct.bind(__vbApp); __vbApp.toast = m => { if (m) w.push(m); f(m); }; __vbApp.toastAct = (m, l, g) => { w.push(m); a(m, l, g); }; }"
SAID = "() => { window.__said = []; let was = ''; new MutationObserver(() => { const e = document.querySelector('div[role=status].pointer-events-none p'), t = e ? e.firstChild.textContent : ''; if (t && t !== was) window.__said.push(t); was = t; }).observe(document.body, { childList: true, subtree: true, characterData: true }); }"
def start(b, v3=False, theme='white', marks=None, size=(390, 844), view=None, place=(42, 3, 16), prefs=None, **k):
    c = b.new_context(viewport={'width': size[0], 'height': size[1]}, accept_downloads=True, **k); g = c.new_page(); g.set_default_timeout(15000); g.on('dialog', lambda d: d.accept())
    g.on('pageerror', lambda e: None if noise(e) else page_errors.append(('v3: ' if v3 else 'trial: ') + str(e)[:900])); m = marks or {}
    if v3:
        g.add_init_script("if (!localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-eink', '1'); S('verbo-welcomed', '1'); S('verbo-me', { skip: 1 }); S('verbo-swtip', 1); S('verbo-theme', '%s'); S('verbo-read', %s); }" % (theme, json.dumps({'book': 'John', 'ch': 3, 'v': 16, 'hl': {}, **m})))
        g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.evaluate("([a, b, c]) => __vbApp.openPassage(a, b, c, { quiet: 1 })", ['John', 3, 16]); g.wait_for_timeout(1500); g.evaluate(SAID3)
    else:
        g.add_init_script(GUARD); s = {'prefs': {'theme': theme, **(prefs or {})}, 'place': dict(zip('bcv', place)), 'view': view or {}}
        if m: s |= {'hl': m.get('hl', {}), 'marks': {'bm': m.get('marks', {}), 'tags': m.get('vtags', {}), 'list': m.get('tagList', []), 'names': m.get('hlNames', {}), 'fav': m.get('hlFav')}}
        g.add_init_script("if (!localStorage.getItem('vnext-place')) for (const [k, v] of Object.entries(%s)) localStorage.setItem('vnext-' + k, JSON.stringify(v))" % json.dumps(s))
        g.goto(NEXT + '#read'); g.wait_for_selector('[data-reader] [role=button]'); g.wait_for_timeout(1500); g.evaluate(SAID)
    return c, g
def ls(g, k): return g.evaluate("k => JSON.parse(localStorage.getItem(k) || 'null')", k)
def kept(g, v3):
    if v3: g.wait_for_timeout(500); r = ls(g, 'verbo-read'); return {k: r.get(k) for k in ('hl', 'marks', 'vtags', 'tagList', 'hlNames', 'hlFav')}
    m = ls(g, 'vnext-marks') or {'bm': {}, 'tags': {}, 'list': [], 'names': {}, 'fav': None}; return {'hl': ls(g, 'vnext-hl') or {}, 'marks': m['bm'], 'vtags': m['tags'], 'tagList': m['list'], 'hlNames': m['names'], 'hlFav': m['fav']}
def on(g, name, exact=True): return g.locator('.vbar,.sheet,%s,dialog.low' % BAR).get_by_role('button', name=name, exact=exact).last
def step(name): print('ok', name, flush=True)
def verse(g, n): g.evaluate(PICK3 if g.evaluate('!!window.__vbApp') else PICK, n); g.wait_for_timeout(200)

def functions(b):
    parts = os.environ.get('PART', 'same,share,more,note,colors,search,backup').split(',')
    for k, f in (('same', taps), ('share', sharing), ('more', others), ('note', quick), ('colors', colors), ('search', search), ('backup', backups)):
        if k in parts: f(b)

def taps(b):
    # the same taps in both apps: the same things saved, the same messages
    (c1, A), (c2, B) = start(b, True), start(b)
    def do(f):
        for g in (A, B): f(g); g.wait_for_timeout(420)
        a, z = kept(A, True), kept(B, False); assert a == z, (a, z)
    def tap(name, exact=True): do(lambda g: on(g, name, exact).click())
    def check(name): do(lambda g: g.get_by_role('checkbox', name=name).click())
    def esc(): do(lambda g: g.keyboard.press('Escape'))
    do(lambda g: verse(g, 16)); assert on(B, 'More').get_attribute('aria-expanded') == 'false'; tap('Highlight Gold'); assert ls(B, 'vnext-hl') == {'John 3:16': 'gold'} and on(B, 'Highlight Gold').get_attribute('aria-pressed') == 'true', 'the menu stays open'; tap('Highlight Blue'); tap('Highlight Blue'); assert ls(B, 'vnext-hl') == {}
    do(lambda g: verse(g, 18)); assert B.get_by_text('John 3:16–18', exact=True).count(); tap('Highlight Pink'); tap(re.compile('^Bookmark'), False); assert len(ls(B, 'vnext-marks')['bm']) == 3; do(lambda g: verse(g, 17)); assert B.get_by_text('John 3:17', exact=True).count(), 'a third tap begins anew'
    tap(re.compile('^Bookmark'), False); tap('More'); tap('Extend'); tap('Highlight Green'); tap('Remove'); tap('Less')
    tap('More highlight colors'); tap('Highlight Teal'); assert B.locator(BAR).count() and not B.locator('dialog.low').count(), 'the menu is back after a color'; assert ls(B, 'vnext-hl')['John 3:17'] == 'teal'
    tap('More highlight colors'); tap('Edit'); do(lambda g: g.get_by_label('Name for Gold highlights').fill('Promises')); do(lambda g: g.keyboard.press('Enter')); tap('Edit Amber'); do(lambda g: g.get_by_role('switch', name='Show in the verse bar').click()); assert ls(B, 'vnext-marks')['fav'] is None
    tap('Edit Purple'); do(lambda g: g.get_by_role('switch', name='Show in the verse bar').click()); tap('Edit Amber'); do(lambda g: g.get_by_role('switch', name='Show in the verse bar').click()); do(lambda g: g.get_by_label('Name for Amber highlights').fill('Prayer')); tap('Done'); esc()
    assert [x.get_attribute('aria-label') for x in B.locator(BAR + ' button[aria-label^=Highlight]').element_handles()] == ['Highlight Promises', 'Highlight Green', 'Highlight Blue', 'Highlight Pink', 'Highlight Prayer'] == [x.get_attribute('aria-label') for x in A.locator('.vbar button[aria-label^=Highlight]').element_handles()]
    tap('Tags'); check(re.compile('^Promises')); check(re.compile('^Prayer')); check(re.compile('^Prayer'))
    for w in ('Journeys', 'prayer', '  Hope for all  '): do(lambda g: g.get_by_label('New tag').fill(w)); tap('Add')
    do(lambda g: (g.get_by_label('New tag').fill('Water'), g.keyboard.press('Enter'))); check(re.compile('^Water')); check(re.compile('^Prayer')); check(re.compile('^Journeys'))
    a, z = [g.get_by_role('checkbox').evaluate_all("l => l.map(e => e.textContent + e.getAttribute('aria-checked'))") for g in (A, B)]; assert a == z and len(a) == 5, (a, z)
    tap('Done'); tap('Highlight Promises'); tap('Highlight Promises'); tap('Close verse tools'); assert not B.locator(BAR).count()
    a, z = [[t for t in g.evaluate('window.__said') if not t.startswith(('Ready', 'Hold Journal'))] for g in (A, B)]; assert a == z and len(a) > 6, (a, z); c1.close(); step('the same taps, the same things saved')

    # closing it, and the ways a drawer goes back
    c, g = c2, B; verse(g, 16); verse(g, 16); assert not g.locator(BAR).count(), 'the same verse again'; verse(g, 16); g.keyboard.press('Escape'); assert not g.locator(BAR).count(); verse(g, 16)
    for w in ('More highlight colors', 'Tags', 'Share'): on(g, w).click(); g.locator('dialog.low').wait_for(); assert not g.locator(BAR).count(); g.wait_for_timeout(350); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached'); assert g.locator(BAR).count(), w
    on(g, 'Share').click(); g.wait_for_timeout(350); g.get_by_role('button', name='Close', exact=True).click(); g.wait_for_selector('dialog.low', state='detached'); assert not g.locator(BAR).count(), 'as in v3, Close on Share closes everything'; c.close(); step('closing')

def sharing(b):
    c, g = start(b); verse(g, 16); verse(g, 17); on(g, 'Share').click(); g.wait_for_timeout(400)
    with g.expect_download() as d: on(g, 'Save image').click()
    from PIL import Image as I; f = d.value; im = I.open(f.path()); assert im.size == (1080, 1080) and im.format == 'PNG' and f.suggested_filename == 'verbo-John-3-16-17.png', (im.size, f.suggested_filename)
    on(g, re.compile('^Story'), False).click(); on(g, re.compile('^Background'), False).click(); g.get_by_role('tab', name='Your photo').click(); p = OUT / 'photo.png'; I.new('RGB', (1600, 900), (240, 240, 235)).save(p); g.locator('dialog.low input[type=file]').set_input_files(str(p)); g.get_by_role('heading', name='Your photo').wait_for(); cv = g.locator('dialog.low canvas'); u = "e => e.toDataURL()"
    s = cv.evaluate(u); g.get_by_role('slider').fill('0'); g.wait_for_timeout(100); assert cv.evaluate(u) != s; on(g, 'Use this').click()
    with g.expect_download() as d: on(g, 'Save image').click()
    im = I.open(d.value.path()); assert im.size == (1080, 1920) and im.format == 'JPEG' and im.getpixel((5, 5))[0] > 235, 'the photo, in the shape of a story'
    s = ls(g, 'vnext-share'); assert s == {'bg': 's:sea', 'shape': '9:16', 'txt': 'auto', 'mark': True}, s
    for _ in range(6): on(g, 'Add the next verse').click()
    assert on(g, 'Add the next verse').get_attribute('aria-disabled') == 'true'; on(g, 'Add the next verse').click(force=True)
    assert g.get_by_text('16–23', exact=True).count(), 'eight verses at most'; p.unlink(); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached')
    on(g, 'Close verse tools').click(); step('share')
    if not WEBKIT:
        c.grant_permissions(['clipboard-read', 'clipboard-write']); clip = "navigator.clipboard.readText()"; verse(g, 16); on(g, 'Copy').click(); g.wait_for_timeout(300); t = g.evaluate(clip); assert t.startswith('For God so loved') and t.endswith('eternal life.\n— John 3:16 (BSB)') and not g.locator(BAR).count(), t
        verse(g, 16); verse(g, 17); on(g, 'Share').click(); on(g, 'Copy text').click(); g.wait_for_timeout(500); t = g.evaluate(clip); assert t.startswith('¹⁶ For God') and ' ¹⁷ For God did not' in t and t.endswith('\nJohn 3:16–17 (BSB)'), t; step('copy')
    c.close()

def others(b):
    # cross references, comparing, a devotion, Memorize
    c, g = start(b); verse(g, 16); on(g, 'More').click(); on(g, 'Cross refs').click(); g.locator('dialog').get_by_text(re.compile('linked verses')).wait_for(); g.keyboard.press('Escape'); g.wait_for_selector('dialog', state='detached')
    verse(g, 16); verse(g, 17); on(g, 'More').click(); on(g, 'Memorize').click(); g.get_by_text('Added John 3:16–17').wait_for(); assert on(g, 'Memorizing').get_attribute('aria-pressed') == 'true'; on(g, 'Memorizing').click(); assert not ls(g, 'vnext-mem')['list']
    on(g, 'Devotion').click(); g.wait_for_selector('.ned'); g.wait_for_timeout(300); assert g.get_by_text('John 3:16-17').count() or 'John 3:16' in g.locator('main').inner_text(), g.locator('main').inner_text()[:300]; assert g.locator('.ned .ntpl').count(); c.close()
    c, g = start(b); verse(g, 16); on(g, 'More').click(); on(g, 'Compare').click(); g.get_by_text('Comparing BSB with KJV').wait_for(); assert ls(g, 'vnext-view')['layout'] == 'compare' and not g.locator(BAR).count(); c.close(); step('More')

def quick(b):
    # a quick note: saved while typing, found again, emptied, put back, and opened whole
    NOTES = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const a = q.result.transaction('notes').objectStore('notes').getAll(); a.onsuccess = () => { q.result.close(); r(a.result.map(x => ({ ...x.n, gone: !!x.gone }))); }; }; })"
    c, g = start(b); verse(g, 16); on(g, 'Note').click(); box_ = g.get_by_label('Your note'); g.wait_for_function("document.activeElement.tagName === 'TEXTAREA'"); g.keyboard.type('Loved <first>'); g.keyboard.press('Enter'); g.keyboard.type('and given'); g.get_by_text('Saved', exact=True).wait_for(); g.wait_for_timeout(200)
    n = g.evaluate(NOTES); assert len(n) == 1 and n[0]['html'] == '<p>Loved &lt;first&gt;</p><p>and given</p>' and n[0]['title'] == 'Loved <first>' and n[0]['ref'] == 'John 3:16' and n[0]['kind'] == 'verse' and n[0]['method'] == 'Verse note', n
    on(g, 'Tag').click(); g.get_by_label('New tag').fill('Grace'); g.keyboard.press('Enter'); g.wait_for_timeout(700); assert g.evaluate(NOTES)[0]['tags'] == ['Grace']; on(g, 'Done').click(); g.wait_for_selector('dialog.low', state='detached'); assert not g.locator(BAR).count()
    verse(g, 16); on(g, 'Tags').click(); g.get_by_role('checkbox', name=re.compile('^Grace · 1')).wait_for(); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached'); on(g, 'Note').click(); g.wait_for_timeout(500); assert box_.input_value() == 'Loved <first>\nand given'; box_.fill(''); g.wait_for_timeout(700); g.keyboard.press('Escape'); g.get_by_text('Empty note moved to Recently deleted').wait_for(); g.wait_for_timeout(300); assert g.evaluate(NOTES)[0]['gone']
    g.get_by_role('button', name='Undo').click(); g.get_by_text('Note restored').wait_for(); n = g.evaluate(NOTES); assert len(n) == 1 and not n[0]['gone'] and n[0]['body'] == 'Loved <first>\nand given', n
    verse(g, 16); on(g, 'Note').click(); g.wait_for_timeout(500); box_.fill('Loved and more'); on(g, 'Full note').click(); g.wait_for_selector('.ned'); assert 'Loved and more' in g.locator('.ned').inner_text(); g.locator('.ned').click(); g.keyboard.press('End'); g.keyboard.press('ControlOrMeta+a'); g.keyboard.press('ControlOrMeta+b'); g.wait_for_timeout(1500)
    n = g.evaluate(NOTES); assert len(n) == 1, 'one note, no copy'; g.goto(NEXT + '#read'); g.reload(); g.wait_for_selector('.verse .t'); g.wait_for_timeout(1500)
    if '<b>' in n[0]['html'] or '<strong>' in n[0]['html']: verse(g, 16); on(g, 'Note').click(); g.wait_for_selector('.ned'); assert not g.locator('dialog.low').count(), 'a note with more than plain lines opens in the editor'
    c.close(); step('quick note')

    # a tag is taken off everywhere by pulling its row to the left, and Undo brings it back
    c, g = start(b, marks=MINE); verse(g, 16); on(g, 'Tags').click(); g.wait_for_timeout(450)
    g.get_by_role('checkbox', name=re.compile('^Journeys')).evaluate("e => { const r = e.getBoundingClientRect(), y = r.y + 20, f = (t, x) => e.dispatchEvent(new PointerEvent(t, { bubbles: true, isPrimary: true, pointerId: 1, pointerType: 'touch', clientX: x, clientY: y })), s = Element.prototype.setPointerCapture; Element.prototype.setPointerCapture = () => {}; f('pointerdown', 330); for (let x = 320; x > 40; x -= 20) f('pointermove', x); f('pointerup', 40); Element.prototype.setPointerCapture = s; }")
    g.get_by_text('Deleted the tag “Journeys”').wait_for(); m = ls(g, 'vnext-marks'); assert not m['list'] and not m['tags'], m; g.get_by_role('button', name='Undo').dispatch_event('click'); g.wait_for_timeout(300); m = ls(g, 'vnext-marks'); assert m['list'] == ['Journeys'] and m['tags'] == MINE['vtags'], m; c.close(); step('deleting a tag')

def colors(b):
    # every color, in every layout, by day and by night, is v3's own; and the sign of a bookmark
    COL = ['gold', 'green', 'blue', 'pink', 'purple', 'amber', 'teal', 'coral', 'violet', 'sand', 'sage', 'clay', 'slate']; H = {f'John 3:{i + 1}': k for i, k in enumerate(COL)}; app = json.loads((R / 'next/src/gen/app.json').read_text())['hl']
    rgb = lambda x: 'rgb(%d, %d, %d)' % tuple(int(x[i:i + 2], 16) for i in (1, 3, 5))
    for th, pal in (('white', 'light'), ('dark', 'dark')):
        for w, view in (('single', {}), ('columns', {'col2': True}), ('split', {'layout': 'split'}), ('compare', {'layout': 'compare'}), ('word by word', {'layout': 'compare', 'ver2': 'GRK'})):
            c, g = start(b, theme=th, marks={'hl': H, 'marks': {'John 3:2': True}}, view=view, place=(42, 3, 1)); want = [rgb(app[pal][k]) for k in COL]
            got = g.evaluate("""() => Array.from({ length: 13 }, (_, k) => { let l = [...document.querySelectorAll(`[data-go="999-${k + 1}"]`)].filter(e => !e.dataset.x); for (const e of l) for (let x = e; x && !x.matches('section,[data-reader]'); x = x.parentElement) { const c = getComputedStyle(x).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c; } return ''; })""")
            assert got == want, (th, w, got, want); assert g.get_by_label('Bookmarked').count() == (0 if 'compare' in str(view) else 1), (th, w); c.close()
    step('13 colors in every layout')

def search(b):
    # what is listed elsewhere: Search finds highlights and bookmarks, by the name of a color and by a tag too
    c, g = start(b, marks=MINE); g.get_by_role('button', name='Search', exact=True).click(); q = g.get_by_role('searchbox').or_(g.locator('input[type=search]')).first; q.fill('John 3:1'); q.fill('journeys'); g.get_by_role('button', name=re.compile('John 3:17 · Amber highlight')).wait_for(timeout=40000)
    q.fill('promises'); g.get_by_role('button', name=re.compile('John 3:14 · Promises · Gold highlight')).wait_for(timeout=40000); g.get_by_role('button', name=re.compile('^Bookmarks 1')).wait_for(); c.close(); step('Search')

def backups(b):
    # both ways; and what an older trial had kept aside for the everyday app
    c, g = start(b, marks={**MINE, 'hlFav': ['gold', 'teal']}); page(g); save = lambda g: g.locator('[data-page],.page').get_by_role('button', name=re.compile('^Save a backup')).last.click()
    g.locator('[data-page]').get_by_text(re.compile('3 highlights · 1 bookmark')).wait_for()
    with g.expect_download(timeout=30000) as d: save(g)
    f = OUT / 'trial.json'; d.value.save_as(f); r = json.loads(json.loads(f.read_text())['local']['verbo-read']); want = {**MINE, 'hlFav': ['gold', 'teal']}; assert {k: r[k] for k in want} == want, r; c.close()
    c, A = start(b, True, marks={'hl': {'John 3:14': 'blue'}}); A.evaluate("() => { const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }"); A.locator('#qa').set_input_files(str(f)); A.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=60000); A.wait_for_timeout(1500)
    got = kept(A, True); assert got == {**want, 'hl': {**MINE['hl'], 'John 3:14': 'blue'}}, got
    x = A.evaluate("() => { const r = JSON.parse(localStorage.getItem('verbo-read')); return JSON.stringify({ app: 'verbo', kind: 'backup', v: 1, at: new Date().toISOString(), meta: { notes: [] }, local: { 'verbo-read': JSON.stringify(r), 'verbo-share': JSON.stringify({ bg: 'c:rose', shape: '4:5', txt: 'light', mark: false }) }, files: {}, works: {}, draws: {}, mb: {} }); }"); c.close(); f.write_text(x)
    c, g = start(b, marks={'hl': {'John 3:17': 'pink'}, 'marks': {'John 1:1': True}, 'tagList': ['journeys', 'Mine'], 'hlNames': {'gold': 'Mine first'}}); page(g)
    with g.expect_navigation(timeout=30000): g.locator('input[data-restore]').set_input_files(str(f))
    g.get_by_role('dialog', name='Backup restored').wait_for(); got = kept(g, False); assert got == {'hl': {**MINE['hl'], 'John 3:14': 'blue', 'John 3:17': 'pink'}, 'marks': {'John 1:1': True, 'John 3:14': True}, 'vtags': MINE['vtags'], 'tagList': ['journeys', 'Mine'], 'hlNames': {'gold': 'Mine first'}, 'hlFav': ['gold', 'teal']}, got; assert ls(g, 'vnext-share')['bg'] == 'c:rose'; f.unlink(); c.close()
    c, g = start(b); g.evaluate("m => new Promise(r => { localStorage.removeItem('vnext-marks'); localStorage.removeItem('vnext-marks-in'); const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('meta', 'readwrite'); t.objectStore('meta').put({ local: { 'verbo-read': JSON.stringify(m) }, meta: {}, mb: {}, works: {}, files: [] }, 'aside'); t.oncomplete = () => { q.result.close(); r(); }; }; })", MINE); g.reload(); g.wait_for_function("localStorage.getItem('vnext-marks-in') === '1'"); got = kept(g, False); assert got['marks'] == MINE['marks'] and got['vtags'] == MINE['vtags'] and got['hlNames'] == MINE['hlNames'], got; c.close(); step('backups')
def page(g): g.get_by_role('button', name='Home', exact=True).click(); g.get_by_role('button', name='Open menu').first.click(); g.wait_for_timeout(500); g.locator('[data-drawer] button, .drawer button, #menu button').filter(has_text=re.compile('^\\s*Offline and backup')).first.click(); g.wait_for_timeout(700)

def axe(b):
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    WIDE = "() => [document.documentElement.scrollWidth <= innerWidth, [...document.querySelectorAll('[role=toolbar] *, dialog.low *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.sr-only,[class*=overflow-x-auto]') && (r.right > innerWidth + 1 || r.left < -1); }).map(e => e.outerHTML.slice(0, 120)), [...document.querySelectorAll('[role=toolbar] :is(button,small,span), dialog.low :is(button,span,p,small)')].filter(e => e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 11).length]"
    HIT = "() => [...document.querySelectorAll('[role=toolbar] button, dialog.low button, dialog.low input:not([hidden])')].filter(e => { const r = e.getBoundingClientRect(), a = getComputedStyle(e, '::after'); const n = p => a.content !== 'none' && a.position === 'absolute' ? -(parseFloat(a[p]) || 0) : 0; return r.width && (r.height + n('top') + n('bottom') < 43.5 || r.width < 43.5); }).map(e => e.outerHTML.slice(0, 160))"
    for th, size, ts in (('eink', (390, 844), 1), ('dark', (390, 844), 1), ('white', (320, 640), 1), ('white', (320, 640), 2)):
        c, g = start(b, theme=th, marks=MINE, size=size, prefs={'ts': ts}); g.evaluate(AX); k = f'{th} {size[0]} {ts}'
        def ax(w): # “Add name” under a color is only a hint, as in v3: a tap highlights, so its spoken name is Highlight Green
            g.wait_for_timeout(450); g.screenshot(path=str(OUT / f'axe-{th}-{size[0]}-{ts}-{w}.png')); r = g.evaluate("w => axe.run(document, { resultTypes: ['violations'], rules: { 'label-content-name-mismatch': { enabled: w !== 'colors' } } }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + ' ' + (n.any[0]?.message || ''))]))", w); assert not r, (k, w, r); r = g.evaluate(WIDE); assert r == [True, [], 0], (k, w, r); r = g.evaluate(HIT); assert not r, (k, w, r)
        verse(g, 14); on(g, 'More').click(); ax('menu'); on(g, 'More highlight colors').click(); ax('colors'); on(g, 'Edit').click(); ax('edit'); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached'); on(g, 'Tags').click(); ax('tags'); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached')
        on(g, 'Share').click(); ax('share'); on(g, re.compile('^Background'), False).click(); ax('background'); g.keyboard.press('Escape'); g.wait_for_selector('dialog.low', state='detached'); on(g, 'Note').click(); ax('note'); c.close(); step('axe ' + k)

with sync_playwright() as pw:
    b = launch(pw)
    for k, f in (('pictures', pictures), ('functions', functions), ('axe', axe)):
        if k in ONLY: f(b)
    b.close()
left = [e for e in page_errors if not noise(e)]; assert not left, left
assert not bad, bad
print('ok versebar'); sys.stdout.flush(); os._exit(0)
