"""Edit Home and the share designer, as the live app has them.
Edit Home: the parts of Home in order (drag and arrow keys), switched off, the cards of Today, Add a widget, Reset; a widget that repeats a card
of Today isn't drawn twice. The share designer: from the verse of the day, + Verse and − Verse, shapes, the colour of the words, the Verbo mark,
backgrounds (scenes, colours, your photo with Darken and moving it), Save image, Copy text, the Lock Screen picture at 9:16, and the verse on your
own picture. Then the layout and the choices of the live app: brought over on the same device, and into a backup for the live app.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, re, struct, sys, tempfile, zlib
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block', accept_downloads=True)
def png(w, h):
    raw = b''.join(b'\0' + b''.join(bytes((20, 40, 60) if x < w // 2 else (230, 220, 200)) for x in range(w)) for _ in range(h))
    ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b'')
(tmp / 'mine.png').write_bytes(png(60, 40))
(tmp / 'one.json').write_text(json.dumps({'app': 'verbo', 'kind': 'backup', 'v': 1, 'meta': {'notes': [{'id': 'one', 'title': 'One note', 'body': 'Grace', 'html': '<p>Grace</p>', 'kind': 'note', 'book': 'Other', 'method': 'Blank', 'tags': [], 'createdAt': 1790000000000, 'updatedAt': 1790000000005}]}}))
LS = "k => JSON.parse(localStorage.getItem(k) || 'null')"
NOSHARE = "try { delete Navigator.prototype.share; delete Navigator.prototype.canShare } catch (e) {}"
# a few dots of the preview, to see that it was drawn again
DOTS = "() => { const c = document.querySelector('dialog canvas'); const x = c.getContext('2d'); return [[4, 4], [c.width / 2, c.height / 2], [c.width - 6, c.height - 6]].map(([a, b]) => [...x.getImageData(a | 0, b | 0, 1, 1).data].join()).join(' ') }"

def page(c, h=''):
    g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.add_init_script(NOSHARE); g.goto(NEXT + h)
    if not h: g.get_by_role('button', name='Edit Home').wait_for()
    return g
def dlg(g, name): return g.get_by_role('dialog', name=name)
def toast(g, t): g.locator('[role=status]', has_text=t).first.wait_for()
def secs(g): return g.locator('[role=dialog][aria-label="Edit Home"] [data-sec], dialog[aria-label="Edit Home"] [data-sec]').evaluate_all('l => l.map(e => e.dataset.sec)')
def top(g, loc): return g.locator(loc).first.bounding_box()['y']
def widgets(g): return g.locator('main [data-widget]').evaluate_all('l => l.map(e => e.dataset.widget)')
def size(b): return int.from_bytes(b[16:20], 'big'), int.from_bytes(b[20:24], 'big')

with sync_playwright() as pw:
    b = launch(pw)
    # --- 1. Edit Home: the parts as they come, then moved with the keys and dragged, switched off, and the cards of Today
    c = b.new_context(**OPT); g = page(c)
    assert g.evaluate(LS, 'vnext-home') is None
    assert top(g, 'section:is([aria-label="Continue reading"], [aria-label="Start reading"])') < top(g, '[data-votd]') < top(g, 'section[aria-label=Explore]'), 'Continue, Today, Explore'
    g.get_by_role('button', name='Edit Home').click(); d = dlg(g, 'Edit Home'); d.wait_for()
    d.get_by_text('Drag to reorder. Switch off what you don’t need.').wait_for()
    assert secs(g) == ['cont', 'today', 'widgets', 'recent', 'chap'], secs(g)
    assert d.get_by_role('switch', checked=True).count() == 5
    assert d.locator('[data-sec=recent]').get_by_text('Notes, highlights, searches').count() == 1 and d.locator('[data-sec=widgets]').get_by_text('Word and person of the day').count() == 1
    picks = d.get_by_role('group', name='Cards in Today')
    assert [x.get_attribute('aria-label') for x in picks.get_by_role('button', pressed=True).all()] == ['Verse of the day', 'Devotion', 'Memorize', 'Question of the day']
    grip = d.get_by_role('button', name='Move Today. Use the up and down arrow keys.'); grip.focus(); g.keyboard.press('ArrowUp'); g.wait_for_timeout(200)
    assert g.evaluate(LS, 'vnext-home')['order'] == ['today', 'cont', 'widgets', 'recent', 'chap'] and g.evaluate(LS, 'vnext-home')['v'] == 3
    g.wait_for_timeout(200); assert g.evaluate('document.activeElement.getAttribute("aria-label")') == 'Move Today. Use the up and down arrow keys.', 'the focus stays on the row that moved'
    # dragging by the grip: In this chapter goes to the top
    gb = d.get_by_role('button', name='Move In this chapter. Use the up and down arrow keys.').bounding_box(); t0 = d.locator('[data-sec=today]').bounding_box()
    g.mouse.move(gb['x'] + gb['width'] / 2, gb['y'] + gb['height'] / 2); g.mouse.down(); g.mouse.move(gb['x'] + 10, t0['y'] + 4, steps=10); g.mouse.up(); g.wait_for_timeout(300)
    assert g.evaluate(LS, 'vnext-home')['order'] == ['chap', 'today', 'cont', 'widgets', 'recent'], g.evaluate(LS, 'vnext-home')
    d.get_by_role('switch', name='Show Explore').click(); assert g.evaluate(LS, 'vnext-home')['off'] == {'widgets': 1}
    assert d.get_by_role('switch', name='Show Explore', checked=False).count() == 1
    picks.get_by_role('button', name='Verse of the day').click(); picks.get_by_role('button', name='Reading plan').click()
    assert g.evaluate(LS, 'vnext-home')['today'] == ['dev', 'mem', 'plan', 'triv'], 'the cards keep the order of the list'
    assert picks.get_by_role('button', name='Reading plan', pressed=True).inner_text().startswith('✓')
    d.get_by_role('button', name='Done').click(); g.wait_for_timeout(500); assert not d.count()
    assert not g.locator('section[aria-label=Explore]').count() and not g.locator('[data-votd]').count(), 'Explore and the verse card are off'
    assert top(g, 'text=Devotion ·') < top(g, 'section:is([aria-label="Continue reading"], [aria-label="Start reading"])'), 'Today above Continue'
    g.get_by_text('Question of the day').click(); g.wait_for_function("() => location.hash.startsWith('#library/trivia')"); g.go_back()
    g.get_by_role('button', name='Edit Home').wait_for()
    g.reload(); g.get_by_role('button', name='Edit Home').wait_for(); assert not g.locator('section[aria-label=Explore]').count(), 'kept after a reload'
    print('ok edit home')

    # --- 2. Add a widget from Edit Home, a widget that repeats a card of Today, and Reset
    g.get_by_role('button', name='Edit Home').click(); d = dlg(g, 'Edit Home')
    d.get_by_role('switch', name='Show Explore').click()
    d.get_by_role('button', name='Add a widget').click(); a = dlg(g, 'Add a widget'); a.wait_for()
    a.get_by_role('checkbox', name=re.compile('^Verse of the day')).click(); a.get_by_role('checkbox', name=re.compile('^Memorize')).click(); a.get_by_role('button', name='Add 2 widgets').click()
    toast(g, 'Added 2 widgets'); e = dlg(g, 'Edit widgets'); e.wait_for(); e.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(500)
    assert widgets(g) == ['person', 'word', 'votd'], 'Memorize is a card of Today, so its widget isn’t drawn twice: ' + str(widgets(g))
    g.get_by_role('button', name='Edit Home').click(); dlg(g, 'Edit Home').get_by_role('group', name='Cards in Today').get_by_role('button', name='Memorize').click()
    dlg(g, 'Edit Home').get_by_role('button', name='Done').click(); g.wait_for_timeout(500); assert widgets(g) == ['person', 'word', 'votd', 'memorize'], widgets(g)
    g.get_by_role('button', name='Edit Home').click(); d = dlg(g, 'Edit Home'); d.get_by_role('button', name='Reset Home to the usual layout').click(); toast(g, 'Home is back to the usual layout')
    assert g.evaluate("() => localStorage.getItem('vnext-home')") is None and secs(g) == ['cont', 'today', 'widgets', 'recent', 'chap']
    g.keyboard.press('Escape'); g.wait_for_timeout(500); assert g.locator('[data-votd]').count() == 1 and widgets(g) == ['person', 'word'], widgets(g)
    print('ok add, twice and reset')

    # --- 3. the share designer from the verse of the day
    card = g.locator('[data-votd]'); ref = card.locator('span').filter(has_text=re.compile(r'\d+:\d+$')).first.inner_text()
    card.get_by_role('button', name='Share the verse').click(); s = dlg(g, 'Share verse'); s.wait_for()
    s.get_by_role('heading', name='Share verse').wait_for(); cv = s.get_by_role('img', name='Preview of the verse picture: ' + ref); cv.wait_for()
    s.get_by_text('Sea, from Scenes').wait_for(); assert s.get_by_role('button', name=re.compile('^Square'), pressed=True).count() == 1
    assert cv.evaluate('c => [c.style.width, c.style.height]') == ['300px', '300px']
    g.wait_for_timeout(400); before = g.evaluate(DOTS)
    s.get_by_role('button', name='Add the next verse').click(); n = int(ref.split(':')[1])
    s.get_by_text(f'{n}–{n + 1}', exact=True).wait_for(); s.get_by_role('img', name=f'Preview of the verse picture: {ref}–{n + 1}').wait_for()
    s.get_by_role('button', name='Remove the last verse').click(); s.get_by_text(f'Verse {n}', exact=True).wait_for()
    assert s.get_by_role('button', name='Remove the last verse').get_attribute('aria-disabled') == 'true'
    s.get_by_role('button', name=re.compile('^Story')).click(); assert g.evaluate(LS, 'vnext-share')['shape'] == '9:16'
    assert cv.evaluate('c => [c.style.width, c.style.height]') == ['169px', '300px']
    s.get_by_role('group', name='Text colour').get_by_role('button', name='Dark').click(); assert g.evaluate(LS, 'vnext-share')['txt'] == 'dark'
    s.get_by_role('switch', name='Verbo mark').click(); assert g.evaluate(LS, 'vnext-share')['mark'] is False
    s.get_by_role('switch', name='Verbo mark').click(); assert g.evaluate(LS, 'vnext-share')['mark'] is True
    s.get_by_role('button', name=re.compile('^Background')).click(); s.get_by_role('heading', name='Background').wait_for()
    assert s.get_by_role('tab', name='Scenes', selected=True).count() == 1 and s.get_by_role('button', name='Sea', pressed=True).count() == 1
    s.get_by_role('tab', name='Colors').click(); s.get_by_role('button', name='Navy').click(); s.get_by_text('Navy, from Colours').wait_for()
    assert g.evaluate(LS, 'vnext-share')['bg'] == 'c:navy'; g.wait_for_timeout(300); assert g.evaluate(DOTS) != before, 'drawn again'
    # Back from Background, and Save image: a PNG 1080 by 1920
    s.get_by_role('button', name=re.compile('^Background')).click(); s.get_by_role('button', name='Back').click(); s.get_by_role('heading', name='Share verse').wait_for()
    with g.expect_download() as dl: s.get_by_role('button', name='Save image').click()
    f = tmp / 'pic.png'; dl.value.save_as(f); toast(g, 'Image saved to your downloads')
    assert dl.value.suggested_filename == 'verbo-' + re.sub(r'[^A-Za-z0-9]+', '-', ref).strip('-') + '.png', dl.value.suggested_filename
    assert f.read_bytes()[:4] == b'\x89PNG' and size(f.read_bytes()) == (1080, 1920), size(f.read_bytes())
    print('ok share designer')

    # --- 4. your photo: chosen, darkened, moved with the keys, used; then a JPEG
    s.get_by_role('button', name=re.compile('^Background')).click(); s.get_by_role('tab', name='Your photo').click()
    s.get_by_text('The photo stays on this phone. It is never uploaded.').wait_for()
    with g.expect_file_chooser() as fc: s.get_by_role('button', name=re.compile('Choose photo')).click()
    fc.value.set_files(str(tmp / 'mine.png')); s.get_by_role('heading', name='Your photo').wait_for()
    s.get_by_text('42%').wait_for(); sl = s.get_by_role('slider', name='Darken for readability'); sl.fill('60'); s.get_by_text('60%').wait_for()
    ph = s.get_by_role('img', name=re.compile('^Photo preview')); ph.focus(); g.wait_for_timeout(200); was = g.evaluate(DOTS)
    g.keyboard.press('+'); g.keyboard.press('+'); g.keyboard.press('ArrowRight'); g.wait_for_timeout(200); assert g.evaluate(DOTS) != was, 'moved and zoomed'
    s.get_by_role('button', name='Use this').click(); s.get_by_text('Your photo', exact=True).wait_for()
    assert g.evaluate(LS, 'vnext-share')['bg'] == 'c:navy', 'the photo itself is never kept'
    with g.expect_download() as dl: s.get_by_role('button', name='Save image').click()
    f = tmp / 'pic.jpg'; dl.value.save_as(f); assert dl.value.suggested_filename.endswith('.jpg') and f.read_bytes()[:2] == b'\xff\xd8'
    s.get_by_role('button', name=re.compile('^Background')).click(); s.get_by_role('tab', name='Your photo').click(); s.get_by_role('button', name='Use the photo you chose').wait_for()
    g.keyboard.press('Escape'); g.wait_for_timeout(500); assert not dlg(g, 'Share verse').count()
    print('ok your photo')

    # --- 5. Copy text, where the browser lets a page write to the clipboard
    if not WEBKIT:
        c.grant_permissions(['clipboard-read', 'clipboard-write'], origin=URL.split('/v3/')[0])
        card.get_by_role('button', name='Share the verse').click(); s = dlg(g, 'Share verse'); s.wait_for()
        s.get_by_role('button', name='Copy text').click(); toast(g, 'Copied ' + ref); g.wait_for_timeout(300); assert not dlg(g, 'Share verse').count()
        t = g.evaluate('navigator.clipboard.readText()'); assert t.endswith('\n' + ref + ' (BSB)') and len(t) > len(ref) + 10, t
        print('ok copy text')

    # --- 6. the Lock Screen picture opens the designer at 9:16; the verse on your own picture starts on that picture
    g.evaluate("() => localStorage.setItem('vnext-share', JSON.stringify({ bg: 's:sea', shape: '1:1', txt: 'auto', mark: true }))"); g.reload(); g.get_by_role('button', name='Edit Home').wait_for()
    card.get_by_role('button', name='More for the verse of the day').click(); g.locator('dialog').last.get_by_role('button', name=re.compile('^Use as a widget')).click()
    dlg(g, 'Use as a widget').get_by_role('button', name=re.compile('^Lock Screen picture')).click(); s = dlg(g, 'Share verse'); s.wait_for()
    assert s.get_by_role('button', name=re.compile('^Story'), pressed=True).count() == 1 and g.evaluate(LS, 'vnext-share')['shape'] == '1:1'
    g.keyboard.press('Escape'); g.wait_for_timeout(500)
    card.get_by_role('button', name='More for the verse of the day').click(); g.locator('dialog').last.get_by_role('button', name=re.compile('^Background')).click(); bg = dlg(g, 'Background')
    with g.expect_file_chooser() as fc: bg.get_by_role('button', name='Add').first.click()
    fc.value.set_files(str(tmp / 'mine.png')); toast(g, 'Your picture is set'); bg.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(500)
    card.get_by_role('button', name='Share the verse').click(); s = dlg(g, 'Share verse'); s.get_by_text('Your photo', exact=True).wait_for()
    g.keyboard.press('Escape'); g.wait_for_timeout(500)
    print('ok lock screen and own picture')

    # --- 7. a backup from the trial: the live app takes the layout and the choices
    def journal_sheet(h): h.get_by_role('button', name='Bring in or save notes').click()
    def shut(h): h.locator('dialog').last.get_by_role('button', name='Close', exact=True).click(); h.wait_for_timeout(400)
    g.get_by_role('button', name='Edit Home').click(); d = dlg(g, 'Edit Home'); d.get_by_role('switch', name='Show Explore').click(); d.get_by_role('button', name='Done').click(); g.wait_for_timeout(400)
    g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); journal_sheet(g)
    g.locator('dialog input[type=file]').set_input_files(str(tmp / 'one.json')); g.get_by_text('1 note added').wait_for(timeout=30000); shut(g); journal_sheet(g)
    with g.expect_download() as dl: g.get_by_role('button', name=re.compile('^Save the trial')).click()
    dl.value.save_as(tmp / 'back.json'); shut(g); j = json.loads((tmp / 'back.json').read_text())
    assert json.loads(j['local']['verbo-home']) == {'order': ['cont', 'today', 'widgets', 'recent', 'chap'], 'off': {'widgets': 1}, 'today': ['votd', 'dev', 'mem', 'triv'], 'v': 3}, j['local'].get('verbo-home')
    assert json.loads(j['local']['verbo-share']) == {'bg': 's:sea', 'shape': '1:1', 'txt': 'auto', 'mark': True}, j['local'].get('verbo-share')
    c.close()
    c = b.new_context(**OPT); h = c.new_page(); h.set_default_timeout(30000); h.on('pageerror', lambda e: page_errors.append(str(e))); h.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); h.goto(URL); h.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); h.wait_for_timeout(1000)
    h.evaluate("() => { const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }")
    h.locator('#qa').set_input_files(str(tmp / 'back.json'))
    for _ in range(20):
        h.wait_for_timeout(600)
        try:
            if h.evaluate('!window.__old'): break
        except Exception: continue # asked just while the page was loading again
        x = h.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    h.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=60000); h.wait_for_timeout(1500)
    live = h.evaluate("() => [JSON.parse(localStorage.getItem('verbo-home') || 'null'), JSON.parse(localStorage.getItem('verbo-share') || 'null'), __vbApp.hmCfg()]")
    assert live[0]['off'] == {'widgets': 1} and live[2]['off'] == {'widgets': 1} and live[1]['shape'] == '1:1', live
    print('ok a backup for the live app')

    # --- 8. from the live app on the same device: an older layout (no version, no trivia yet) and its choices come over; the live app stays as it was
    h.evaluate("() => { localStorage.setItem('verbo-home', JSON.stringify({ order: ['widgets', 'cont', 'nope', 'today', 'widgets'], off: { recent: 1, nope: 1 }, today: ['plan', 'votd', 'xx'] })); localStorage.setItem('verbo-share', JSON.stringify({ bg: 'c:rose', shape: '4:5', txt: 'light', mark: false })) }")
    lv = h.evaluate("() => [localStorage.getItem('verbo-home'), localStorage.getItem('verbo-share')]"); h.goto('about:blank'); h.close()
    g = page(c, '#journal'); g.get_by_role('heading', name='Journal').wait_for(); journal_sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click()
    g.get_by_text(re.compile('The real Verbo is just as it was.|Nothing was changed')).first.wait_for(timeout=120000); say = g.locator('dialog [data-low-panel] [role=status]').inner_text(); shut(g)
    assert 'Your Home layout came over.' in say and 'Your choices for sharing a verse as a picture came over.' in say, say
    H = g.evaluate(LS, 'vnext-home'); assert H['order'] == ['widgets', 'cont', 'today', 'recent', 'chap'] and H['off'] == {'recent': 1} and H['today'] == ['plan', 'votd', 'triv'], H
    assert g.evaluate(LS, 'vnext-share') == {'bg': 'c:rose', 'shape': '4:5', 'txt': 'light', 'mark': False}
    g.goto(NEXT); g.get_by_role('button', name='Edit Home').wait_for(); assert top(g, 'section[aria-label=Explore]') < top(g, 'section:is([aria-label="Continue reading"], [aria-label="Start reading"])'), 'Explore first, as in the live app'
    assert g.evaluate("() => [localStorage.getItem('verbo-home'), localStorage.getItem('verbo-share')]") == lv, 'the live app\'s own names stay as they were'
    c.close(); print('ok brought over')

    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left
print('ok share')
