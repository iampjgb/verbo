"""Home's widgets: Explore with the widgets the person chose, Edit widgets, Add a widget, every widget's tap, and the verse of the day's
More, Background (scenes, colours, the person's own pictures), Use as a widget (a Lock Screen picture, Keep on Verbo's Home).
Then the widgets and pictures of the live app: brought over on the same device and by a backup, and back into the live app by a backup.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, re, struct, sys, tempfile, zlib
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block', accept_downloads=True)
# a picture of 40 by 30 dots, half dark and half light
def png(w, h):
    raw = b''.join(b'\0' + b''.join(bytes((20, 40, 60) if x < w // 2 else (230, 220, 200)) for x in range(w)) for _ in range(h))
    ch = lambda t, d: struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw)) + ch(b'IEND', b'')
PNG = png(40, 30)
(tmp / 'mine.png').write_bytes(PNG)
(tmp / 'one.json').write_text(json.dumps({'app': 'verbo', 'kind': 'backup', 'v': 1, 'meta': {'notes': [{'id': 'one', 'title': 'One note', 'body': 'Grace', 'html': '<p>Grace</p>', 'kind': 'note', 'book': 'Other', 'method': 'Blank', 'tags': [], 'createdAt': 1790000000000, 'updatedAt': 1790000000005}]}, 'local': {}}))
LS = "k => JSON.parse(localStorage.getItem(k) || 'null')"
FILE = "id => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('files'), x = t.objectStore('files').get(id); t.oncomplete = () => { q.result.close(); r(x.result ? (x.result.size ?? x.result.buf?.byteLength ?? 1) : 0); }; }; })"
# no sharing sheet in these browsers: the picture is downloaded, as on a computer
NOSHARE = "try { delete Navigator.prototype.share; delete Navigator.prototype.canShare } catch (e) {}"

def page(c, h=''):
    g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.add_init_script(NOSHARE); g.goto(NEXT + h)
    if not h: g.get_by_role('heading', name='Explore').wait_for()
    return g
def dlg(g, name): return g.get_by_role('dialog', name=name)
def shut(g): g.locator('dialog').last.get_by_role('button', name='Close', exact=True).click(); g.wait_for_timeout(400)
def order(g): return g.locator('main [data-widget]').evaluate_all('l => l.map(e => e.dataset.widget)')
def toast(g, t): g.locator('[role=status]', has_text=t).first.wait_for()
def ids(g): return [w['id'] for w in g.evaluate(LS, 'vnext-widgets')['list']]

with sync_playwright() as pw:
    b = launch(pw)
    # --- 1. Explore as it comes, Edit widgets: show, move with the keyboard, remove
    c = b.new_context(**OPT); g = page(c)
    assert order(g) == ['person', 'word'], order(g)
    g.get_by_role('button', name='Edit', exact=True).click(); d = dlg(g, 'Edit widgets'); d.wait_for()
    d.get_by_text('Drag to reorder.').wait_for(); assert d.get_by_role('switch', checked=True).count() == 2 and d.get_by_role('switch', checked=False).count() == 6
    d.get_by_role('switch', name='Show Reading plan').click(); toast(g, 'Added Reading plan'); assert ids(g) == ['person', 'word', 'plan']
    d.get_by_role('switch', name='Show Latest note').click(); assert ids(g) == ['person', 'word', 'plan', 'note']
    grip = d.get_by_role('button', name='Move Reading plan. Use the arrow keys.'); grip.focus(); g.keyboard.press('ArrowUp'); g.keyboard.press('ArrowUp')
    assert ids(g) == ['plan', 'person', 'word', 'note'], ids(g)
    assert g.evaluate('document.activeElement.getAttribute("aria-label")') == 'Move Reading plan. Use the arrow keys.', 'the focus stays on the row that moved'
    d.get_by_role('switch', name='Remove Word of the day').click(); toast(g, 'Removed Word of the day'); assert ids(g) == ['plan', 'person', 'note']
    assert d.get_by_role('switch', name='Show Word of the day', checked=False).count() == 1
    d.locator('[data-wid=plan]').get_by_text('already in Today').wait_for()
    # dragging by the grip: the note goes to the top
    gb = d.get_by_role('button', name='Move Latest note. Use the arrow keys.').bounding_box(); top = d.locator('[data-wid=plan]').bounding_box()
    g.mouse.move(gb['x'] + gb['width'] / 2, gb['y'] + gb['height'] / 2); g.mouse.down(); g.mouse.move(gb['x'] + 10, top['y'] + 4, steps=8); g.mouse.up(); g.wait_for_timeout(300)
    assert ids(g) == ['note', 'plan', 'person'], ids(g)
    shut(g); assert order(g) == ['note', 'plan', 'person'], order(g)
    g.reload(); g.get_by_role('heading', name='Explore').wait_for(); assert order(g) == ['note', 'plan', 'person'], 'kept after a reload'
    print('ok edit widgets')

    # --- 2. none left: Add a widget, pick two, then back to Edit widgets
    g.get_by_role('button', name='Edit', exact=True).click(); d = dlg(g, 'Edit widgets')
    for n in ('Latest note', 'Reading plan', 'Person of the day'): d.get_by_role('switch', name='Remove ' + n).click()
    shut(g); assert order(g) == []
    g.get_by_role('button', name='Add a widget').click(); a = dlg(g, 'Add a widget'); a.get_by_text('Tap the widgets you want, then Add.').wait_for()
    assert not a.get_by_role('button', name=re.compile('^Add ')).count()
    for n in ('Memorize', 'Cross-references', 'People in this chapter'): a.get_by_role('checkbox', name=re.compile('^' + n)).click()
    a.get_by_role('checkbox', name=re.compile('^People in this chapter')).click(); assert a.get_by_role('checkbox', checked=True).count() == 2
    a.get_by_role('button', name='Add 2 widgets').click(); toast(g, 'Added 2 widgets'); dlg(g, 'Edit widgets').wait_for(); assert ids(g) == ['memorize', 'refs']
    g.get_by_role('button', name='Edit', exact=True).wait_for(); shut(g)
    g.get_by_role('button', name='Edit', exact=True).click(); dlg(g, 'Edit widgets').get_by_role('switch', name='Show Verse of the day').click(); shut(g)
    g.get_by_role('button', name='Edit', exact=True).click(); dlg(g, 'Edit widgets').wait_for(); shut(g)
    # Add a widget shows the ones on Home as On Home
    for n in ('People in this chapter', 'Latest note', 'Person of the day', 'Word of the day', 'Reading plan'):
        g.get_by_role('button', name='Edit', exact=True).click(); dlg(g, 'Edit widgets').get_by_role('switch', name='Show ' + n).click(); shut(g)
    assert len(ids(g)) == 8 and not g.get_by_role('button', name='Add a widget').count()
    print('ok add a widget')

    # --- 3. what each widget does. The verse of the day and Memorize are cards of Today as Home comes, so their widgets aren't drawn twice:
    # take them out of Today for this part, as Edit Home does, and put Home back as it comes after it
    g.evaluate("() => localStorage.setItem('vnext-home', JSON.stringify({ order: ['cont', 'today', 'widgets', 'recent', 'chap'], off: { recent: 1, chap: 1 }, today: ['dev'], v: 3 }))"); g.reload(); g.get_by_role('heading', name='Explore').wait_for()
    def tap(w):
        g.locator(f'main [data-widget={w}]').get_by_role('button').first.click(); g.wait_for_timeout(700)
    tap('memorize'); assert 'memorize' in g.evaluate('location.hash'), g.evaluate('location.hash'); g.go_back(); g.get_by_role('heading', name='Explore').wait_for()
    tap('refs'); g.locator('dialog').first.wait_for(); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    tap('people'); g.locator('dialog').first.wait_for(); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    tap('note'); g.get_by_role('heading', name='Journal').wait_for(); g.go_back(); g.get_by_role('heading', name='Explore').wait_for()
    tap('plan'); assert 'plans' in g.evaluate('location.hash'), g.evaluate('location.hash')
    g.goto(NEXT); g.get_by_role('heading', name='Explore').wait_for()
    tap('votd'); assert 'read' in g.evaluate('location.hash'); g.goto(NEXT); g.get_by_role('heading', name='Explore').wait_for()
    g.locator('main [data-widget=person]').click(); g.locator('dialog h2').first.wait_for(); g.keyboard.press('Escape'); g.wait_for_timeout(500)
    g.evaluate("() => localStorage.removeItem('vnext-home')"); g.reload(); g.get_by_role('heading', name='Explore').wait_for()
    assert 'votd' not in order(g) and 'memorize' not in order(g) and g.locator('[data-votd]').count() == 1, 'in Today, so not drawn twice'
    print('ok each widget')

    # --- 4. the verse of the day: More, other days, Background, own pictures, Use as a widget
    card = g.locator('[data-votd]'); first = card.inner_text()
    card.get_by_role('button', name='More for the verse of the day').click(); m = g.locator('dialog').last
    for t in ('Background', 'Save as a bookmark', 'Use as a widget', 'Open in Bible'): m.get_by_text(t, exact=True).wait_for()
    assert m.get_by_role('button', name='Later day').is_disabled()
    m.get_by_role('button', name='Earlier day').click(); card.get_by_text('Verse of the day · Yesterday').wait_for(); assert card.inner_text() != first
    m.get_by_role('button', name='Today').click(); card.get_by_text(re.compile('^Verse of the day$')).wait_for()
    m.get_by_role('button', name=re.compile('^Background')).click(); bg = dlg(g, 'Background'); bg.get_by_text('Scenes').wait_for()
    assert bg.get_by_role('button', name='Sea', pressed=True).count() == 1 and bg.get_by_role('button', pressed=False).count() >= 15
    was = card.evaluate('e => getComputedStyle(e).backgroundImage')
    bg.get_by_role('button', name='Night').click(); g.wait_for_timeout(300); assert g.evaluate(LS, 'vnext-votd')['bg'] == 's:night'
    now = card.evaluate('e => getComputedStyle(e).backgroundImage'); assert now != was and 'data:image' in now and 'gradient' in now, now[:80]
    bg.get_by_role('button', name='Paper').click(); g.wait_for_timeout(300); assert g.evaluate(LS, 'vnext-votd')['bg'] == 'c:paper'
    assert card.evaluate('e => getComputedStyle(e).color') != 'rgb(255, 255, 255)', 'dark words on a light colour'
    with g.expect_file_chooser() as fc: bg.get_by_role('button', name='Add').first.click()
    fc.value.set_files(str(tmp / 'mine.png')); toast(g, 'Your picture is set')
    V = g.evaluate(LS, 'vnext-votd'); assert len(V['pics']) == 1 and V['bg'] == 'p:' + V['pics'][0]['id'] and V['pics'][0]['th'].startswith('data:image/'), V
    pid = V['pics'][0]['id']; assert g.evaluate(FILE, pid) > 0, 'the picture is kept in the files store'
    prev = bg.get_by_role('img', name=re.compile('Your picture behind the verse')); prev.focus(); g.keyboard.press('ArrowRight'); g.keyboard.press('ArrowDown'); g.wait_for_timeout(300)
    p = g.evaluate(LS, 'vnext-votd')['pics'][0]; assert (p['x'], p['y']) == (55, 55), p
    bg.get_by_role('button', name='Remove').click(); toast(g, 'Picture removed'); assert g.evaluate(LS, 'vnext-votd')['pics'] == [] and g.evaluate(LS, 'vnext-votd')['bg'] == 's:sea'
    bg.get_by_role('button', name='Undo').click(); g.wait_for_timeout(300); V = g.evaluate(LS, 'vnext-votd'); assert [x['id'] for x in V['pics']] == [pid] and V['bg'] == 'p:' + pid, V
    shut(g); assert 'blob:' in card.evaluate('e => getComputedStyle(e).backgroundImage') or 'data:image' in card.evaluate('e => getComputedStyle(e).backgroundImage')
    g.reload(); g.get_by_role('heading', name='Explore').wait_for(); g.wait_for_timeout(800); assert 'url(' in card.evaluate('e => getComputedStyle(e).backgroundImage'), 'the picture after a reload'
    card.get_by_role('button', name='More for the verse of the day').click(); g.locator('dialog').last.get_by_role('button', name=re.compile('^Use as a widget')).click(); w = dlg(g, 'Use as a widget')
    w.get_by_text('Already on Verbo’s Home').wait_for(); w.get_by_text('needs an app from the App Store').wait_for()
    # the Lock Screen picture: the share designer at 9:16, as in the live app; Save image gives a tall picture on the verse's own picture
    w.get_by_role('button', name=re.compile('^Lock Screen picture')).click(); sd = dlg(g, 'Share verse'); sd.get_by_text('Your photo', exact=True).wait_for()
    assert sd.get_by_role('button', name=re.compile('^Story'), pressed=True).count() == 1
    with g.expect_download() as dl: sd.get_by_role('button', name='Save image').click()
    f = tmp / 'lock.jpg'; dl.value.save_as(f); assert dl.value.suggested_filename.endswith('.jpg') and f.read_bytes()[:2] == b'\xff\xd8', dl.value.suggested_filename
    toast(g, 'Image saved to your downloads'); shut(g)
    card.get_by_role('button', name='More for the verse of the day').click(); g.locator('dialog').last.get_by_role('button', name=re.compile('^Use as a widget')).click(); w = dlg(g, 'Use as a widget')
    w.get_by_role('button', name=re.compile('^Already on Verbo’s Home')).click(); dlg(g, 'Edit widgets').wait_for(); shut(g)
    g.get_by_role('button', name='Edit', exact=True).click(); dlg(g, 'Edit widgets').get_by_role('switch', name='Remove Verse of the day').click(); shut(g)
    card.get_by_role('button', name='More for the verse of the day').click(); g.locator('dialog').last.get_by_role('button', name=re.compile('^Use as a widget')).click()
    dlg(g, 'Use as a widget').get_by_role('button', name=re.compile('^Keep on Verbo’s Home')).click(); toast(g, 'Added to Explore'); assert ids(g)[0] == 'votd' and 'votd' not in order(g), 'first in the list, and drawn in Today only'
    print('ok verse of the day')

    # --- 5. a backup from the trial: the live app takes the widgets, the background and the picture
    def journal_sheet(h): h.get_by_role('button', name='Bring in or save notes').click()
    g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); journal_sheet(g) # a note first: the trial saves a file only with notes in it
    g.locator('dialog input[type=file]').set_input_files(str(tmp / 'one.json')); g.get_by_text('1 note added').wait_for(timeout=30000); shut(g); journal_sheet(g)
    with g.expect_download() as dl: g.get_by_role('button', name=re.compile('^Save the trial')).click()
    dl.value.save_as(tmp / 'back.json'); shut(g); j = json.loads((tmp / 'back.json').read_text())
    assert json.loads(j['local']['verbo-widgets'])[0] == {'id': 'votd', 'size': 'w'} and j['local']['verbo-votdbg'] == 'p:' + pid and json.loads(j['local']['verbo-votdpics'])[0]['id'] == pid, j['local']
    assert j['files'][pid]['size'] > 0, list(j['files'])
    mine = ids(g); c.close()
    c = b.new_context(**OPT); h = c.new_page(); h.set_default_timeout(30000); h.on('pageerror', lambda e: page_errors.append(str(e))); h.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); h.goto(URL); h.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); h.wait_for_timeout(1000)
    h.evaluate("() => { const i = document.createElement('input'); i.type = 'file'; i.id = 'qa'; i.onchange = e => void __vbApp.bkRestore(e); document.documentElement.append(i); window.confirm = () => true; window.__old = 1; }")
    h.locator('#qa').set_input_files(str(tmp / 'back.json'))
    for _ in range(20):
        h.wait_for_timeout(600)
        if h.evaluate('!window.__old'): break
        x = h.get_by_role('button', name=re.compile('^Restore everything'))
        if x.count(): x.first.click()
    h.wait_for_function('!window.__old && window.__vbApp && __vbApp.state.notesReady', timeout=60000); h.wait_for_timeout(1500)
    live = h.evaluate("() => [JSON.parse(localStorage.getItem('verbo-widgets') || 'null'), localStorage.getItem('verbo-votdbg'), JSON.parse(localStorage.getItem('verbo-votdpics') || '[]')]")
    assert [w['id'] for w in live[0]] == mine and len(live[2]) == 1, live[:2]
    print('ok a backup for the live app')

    # --- 6. from the live app on the same device: its widgets, its background and its picture come over; the live app stays as it was
    h.evaluate("() => { localStorage.setItem('verbo-widgets', JSON.stringify([{ id: 'refs', size: 's' }, { id: 'nope', size: 'w' }, { id: 'word', size: 'w' }, { id: 'refs', size: 's' }])); }")
    lv = h.evaluate("() => [localStorage.getItem('verbo-widgets'), localStorage.getItem('verbo-votdbg'), localStorage.getItem('verbo-votdpics')]")
    h.goto('about:blank'); h.close()
    g = page(c, '#journal'); g.get_by_role('heading', name='Journal').wait_for(); journal_sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click()
    g.get_by_text(re.compile('The real Verbo is just as it was.|Nothing was changed')).first.wait_for(timeout=120000); say = g.locator('dialog [data-low-panel] [role=status]').inner_text(); shut(g)
    assert 'Your widgets on Home came over.' in say and '1 picture for the verse of the day added.' in say and 'verse of the day picture' not in say, say
    g.wait_for_timeout(1000)
    assert g.evaluate(LS, 'vnext-widgets')['list'] == [{'id': 'refs', 'size': 's'}, {'id': 'word', 'size': 'w'}], 'unknown and repeated widgets left out'
    V = g.evaluate(LS, 'vnext-votd'); assert len(V['pics']) == 1 and V['bg'] == 'p:' + V['pics'][0]['id'] and g.evaluate(FILE, V['pics'][0]['id']) > 0, V
    g.goto(NEXT); g.get_by_role('heading', name='Explore').wait_for(); assert order(g) == ['refs', 'word']
    x = c.new_page(); x.goto(NEXT + '#journal'); assert x.evaluate("() => [localStorage.getItem('verbo-widgets'), localStorage.getItem('verbo-votdbg'), localStorage.getItem('verbo-votdpics')]") == lv, 'the live app\'s own names stay as they were'
    c.close(); print('ok brought over')

    # --- 7. a backup from the live app, opened in the trial: a choice made in the trial stays
    c = b.new_context(**OPT); g = page(c)
    g.get_by_role('button', name='Edit', exact=True).click(); dlg(g, 'Edit widgets').get_by_role('switch', name='Show Memorize').click(); shut(g)
    g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); journal_sheet(g); g.locator('dialog input[type=file]').set_input_files(str(tmp / 'back.json'))
    g.get_by_text(re.compile('added|You already have')).first.wait_for(timeout=60000); shut(g); g.wait_for_timeout(1000)
    assert ids(g) == ['person', 'word', 'memorize'], 'the widgets chosen here stay'
    V = g.evaluate(LS, 'vnext-votd'); assert len(V['pics']) == 1 and V['bg'] == 'p:' + pid and g.evaluate(FILE, pid) > 0, V
    c.close(); print('ok from a backup')

    left = [e for e in page_errors if not noise(e) and not re.search('Access is denied|operation is insecure', e)]; assert not left, left # about:blank can't read storage (as in carry.py)
print('ok widgets')
