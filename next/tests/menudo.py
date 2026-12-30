"""What the side menu and the update notice of the trial do: each setting, a plan, the calendar, a backup to and from the live app, an update, erasing, and Back.  ONLY=name,name runs some."""
import json, os, re, sys, traceback
import menu as M
from menu import *
DOC = "document.documentElement"
STEPS = []
def step(f): STEPS.append(f); return f
PLACE = [None] # what the server gives out as the newest version
_get = QuietHandler.do_GET
def _swap(self):
    n = self.path.split('?')[0]
    if PLACE[0] and n in ('/next/sw.js', '/next/whatsnew.json'):
        t = (DIST / n[6:]).read_text(); v = json.loads((DIST / 'whatsnew.json').read_text())['versions'][0]['v']
        if n.endswith('.js'): assert v in t; t = t.replace(v, PLACE[0]) + '\n// new'
        else: j = json.loads(t); j['versions'].insert(0, {'v': PLACE[0], 'date': '2026-12-31', 'title': 'A test version', 'items': ['One thing changed']}); t = json.dumps(j)
        o = t.encode(); self.send_response(200); self.send_header('Content-Type', 'text/javascript' if n.endswith('.js') else 'application/json'); self.send_header('Cache-Control', 'no-cache'); self.send_header('Content-Length', str(len(o))); self.end_headers(); self.wfile.write(o); return
    _get(self)
QuietHandler.do_GET = _swap
def trial(b, clock=True, **k):
    c = b.new_context(viewport={'width': 390, 'height': 844}, accept_downloads=True, **k); g = c.new_page(); g.set_default_timeout(12000); g.on('dialog', lambda d: (print('ASKED', d.message[:200].replace('\n', ' ')), d.accept())); g.on('pageerror', lambda e: page_errors.append('trial: ' + str(e) + ' ' + str(e.stack)[:700]))
    if clock: g.clock.install(time=NOW)
    else: # only the waiting runs as usual
        g.wait = 1
    g.add_init_script(GUARD); g.goto(NEXT); g._trial = True; g.wait_for_selector('button[aria-label="Open menu"]'); g.wait_for_timeout(700); return c, g
def ls(g, k): return json.loads(g.evaluate("k => localStorage.getItem(k)", k) or 'null')
def row2(g, name):
    g.get_by_role('button', name='Open menu').first.click(); g.wait_for_selector(S(g, '.drawer')); g.wait_for_timeout(450); g.locator(S(g, '.drawer') + ' button').filter(has_text=re.compile('^\\s*' + name)).first.click(); g.wait_for_timeout(500)

@step
def settings(b):
    c, g = trial(b); row(g, 'Settings'); at = g.locator('[data-low]').last
    at.get_by_role('button', name=re.compile('Dark')).first.click(); settle(g); assert g.evaluate(DOC + '.dataset.theme') == 'dark', 'the theme goes to the whole trial'
    sl = at.get_by_role('slider', name='Brightness'); sl.fill('60'); settle(g); assert abs(float(g.evaluate(DOC + ".style.getPropertyValue('--vdim')")) - .6) < .01 and g.evaluate(DOC + ".hasAttribute('data-dim')"); sl.fill('100'); settle(g); assert not g.evaluate(DOC + ".hasAttribute('data-dim')")
    at.get_by_role('button', name='Larger app text').click(); settle(g); assert ls(g, 'vnext-prefs')['ts'] > 1 and g.evaluate(DOC + '.style.fontSize') != '16px', 'app text'
    at.get_by_role('button', name=re.compile('^Larger text')).click(); settle(g); assert ls(g, 'vnext-prefs')['fs'] == 19
    at.get_by_role('button', name=re.compile('Lora')).first.click(); at.get_by_role('button', name=re.compile('Airy|Wide|Relaxed', re.I)).first.click(); settle(g); p = ls(g, 'vnext-prefs'); assert p['font'] == 'Lora' and p['sp'] == 'airy', p
    for sw, k in (('Verse numbers', 'nums'), ('Words of Jesus in red', 'red')): at.get_by_role('switch', name=sw).click(); settle(g); assert ls(g, 'vnext-prefs')[k] is False, k
    g.keyboard.press('Escape'); settle(g); g.keyboard.press('Escape'); settle(g); assert not g.locator('[data-low], [data-drawer]').locator('visible=true').count(), 'Escape closes it'
    g.get_by_role('button', name='Read', exact=True).click(); g.wait_for_selector('.verse'); st = g.evaluate("(() => { const s = document.querySelector('section[data-ch]').style; return [s.fontFamily, s.fontSize, s.lineHeight, document.querySelectorAll('.verse .n').length]; })()"); assert 'Lora' in st[0] and st[1:] == ['19px', '1.95', 0], st; c.close()
@step
def basic(b):
    c, g = trial(b); row(g, 'Settings'); tap(g, '^Basic or Pro'); tap(g, '^Basic'); assert ls(g, 'vnext-stx')['t'] == 'basic', ls(g, 'vnext-stx')
    tap(g, '^Done'); g.go_back(); settle(g); g.go_back(); settle(g)
    g.evaluate("localStorage.setItem('vnext-place', JSON.stringify({ b: 42, c: 3, v: 16 }))"); g.goto('about:blank'); g.wait_for_timeout(200); g.goto(NEXT + '#read'); g.wait_for_selector('.verse'); g.wait_for_timeout(800)
    g.locator('[data-go$="-16"].t').first.click(); g.wait_for_timeout(300); g.locator('dialog').get_by_role('button', name=re.compile('^Study')).first.click(); g.wait_for_selector('dialog [role=tab], dialog [aria-label="Study sections"] button'); g.wait_for_timeout(1500)
    t = g.locator('dialog [aria-label="Study sections"] button').all_inner_texts(); assert t[0].startswith('Commentary') and not any(x.startswith(('People', 'Topics')) for x in t), t; c.close()
@step
def plan(b):
    c, g = trial(b); row(g, 'Reading plans'); g.locator('button[data-plan]').first.click(); settle(g); tap(g, '^Start today'); assert ls(g, 'vnext-plans')['list'][0]['id'], 'a plan started'
    tap(g, '^Read '); g.wait_for_timeout(1200); assert g.evaluate('location.hash') == '#read' and not g.locator('[data-page]').count() and ls(g, 'vnext-place')['c'] == 1, 'the plan opens its chapter in the reader'
    g.clock.run_for(21000); g.wait_for_timeout(300); g.clock.run_for(1000); assert ls(g, 'vnext-days')['list'] == ['2026-12-30'], 'a day of reading'
    g.get_by_role('button', name='Home', exact=True).click(); g.get_by_text(re.compile('day 1')).wait_for(); assert g.get_by_role('button', name='Mark read').count() or g.get_by_text('Today’s plan').count()
    row(g, 'Calendar'); assert g.get_by_role('img', name=re.compile('read$')).count() == 1, 'the calendar fills the day'; c.close()
@step
def details(b):
    c, g = trial(b); row(g, 'Your details'); f = g.locator('[data-low]').last; f.locator('input').first.fill('Ana'); f.locator('input').last.fill('John 3:16'); f.locator('select').select_option('KJV') if f.locator('select').count() else (f.get_by_role('button', name=re.compile('Berean')).click(), settle(g), g.get_by_role('option', name=re.compile('King James')).click(), settle(g)); tap(g, '^Save$'); g.wait_for_timeout(800)
    assert ls(g, 'vnext-me')['name'] == 'Ana' and ls(g, 'vnext-prefs')['ver'] == 'KJV', [ls(g, 'vnext-me'), ls(g, 'vnext-prefs')['ver']]; g.get_by_role('heading', name=re.compile('Ana')).wait_for(); g.get_by_text(re.compile('For God so loved.*John 3:16')).wait_for()
    row(g, 'Daily reminder')
    with g.expect_download() as d: g.locator('[data-low]').last.get_by_role('button', name='Add to calendar').click()
    assert 'RRULE:FREQ=DAILY' in Path(d.value.path()).read_text(); settle(g); g.keyboard.press('Escape'); settle(g); assert ls(g, 'vnext-remind')['time'] == '06:00'; g.get_by_text(re.compile('reminder at 6:00 AM')).first.wait_for(); c.close()
@step
def back(b):
    c, g = trial(b); g.wait_for_function("localStorage.getItem('vnext-offready') === '1'"); g.clock.run_for(9000); g.wait_for_timeout(500); was = g.screenshot(animations='disabled'); row(g, 'Reading plans'); g.go_back(); settle(g); assert g.locator('[data-drawer]').locator('visible=true').count(), 'Back from a page shows the menu it came from'; g.go_back(); settle(g); assert not g.locator('[data-drawer]').locator('visible=true').count(); now = g.screenshot(animations='disabled'); (OUT / 'do-home.png').write_bytes(now); assert ImageChops.difference(*[Image.open(io.BytesIO(x)).convert('RGB') for x in (was, now)]).getbbox() is None, 'Home looks as before'
    row(g, 'Quick tour'); g.go_back(); settle(g); assert not g.get_by_role('dialog').locator('visible=true').count(), 'Back ends the tour'
    g.get_by_role('button', name='Library', exact=True).click(); row(g, 'About and sources'); tap(g, '^All updates'); assert g.get_by_text('This copy').count(); g.go_back(); settle(g); g.go_back(); settle(g); g.go_back(); settle(g); assert g.evaluate('location.hash') == '#library' and not g.locator('[data-drawer], [data-page]').locator('visible=true').count(); g.go_back(); g.wait_for_timeout(300); assert g.evaluate('location.hash') == ''; c.close()
@step
def update(b):
    PLACE[0] = None; c, g = trial(b, clock=False); g.wait_for_function("navigator.serviceWorker.controller"); g.wait_for_timeout(1500)
    row2(g, 'About and sources'); g.get_by_text(re.compile('Version 6')).first.wait_for(); g.get_by_role('button', name='Check for updates').click(); g.get_by_text('You are up to date').wait_for()
    PLACE[0] = 'trial-99-test'; g.wait_for_timeout(300); g.get_by_role('button', name='Check for updates').click(); g.get_by_text('A new version is ready.').first.wait_for()
    g.locator('[data-page]').get_by_role('button', name='Back').click(); g.wait_for_timeout(600); g.keyboard.press('Escape'); g.wait_for_timeout(600); bar = g.locator('[data-update]'); bar.wait_for(); assert 'A test version' in bar.inner_text(), bar.inner_text(); g.screenshot(path=str(OUT / 'do-notice.png'))
    bar.get_by_role('button', name='Later').click(); g.wait_for_timeout(300); assert not g.locator('[data-update]').count(); row2(g, 'About and sources')
    with g.expect_navigation(): g.locator('[data-page]').get_by_role('button', name=re.compile('^Update')).first.click()
    print('LOOK version', g.evaluate("new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = e => r(e.data.version); setTimeout(() => r('none'), 3000); navigator.serviceWorker.controller ? navigator.serviceWorker.controller.postMessage({ type: 'version' }, [m.port2]) : r('no controller'); })"), g.evaluate("navigator.serviceWorker.getRegistration().then(r => [!!r?.waiting, !!r?.installing, r?.active?.state])"))
    g.get_by_text('Updated. You are back where you were.').wait_for(timeout=20000); g.get_by_text(re.compile('Version 99')).first.wait_for(); g.screenshot(path=str(OUT / 'do-updated.png')); g.get_by_role('button', name='What’s new').last.click(); PLACE[0] = None; c.close()
@step
def backup(b):
    # a real backup of the live app comes in whole, and one of the trial opens in the live app
    c = b.new_context(viewport={'width': 390, 'height': 844}, accept_downloads=True); g = c.new_page(); g.set_default_timeout(15000)
    g.add_init_script("if (!localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-welcomed', '1'); S('verbo-me', { name: 'Ana', verse: 'John 3:16', ver: 'BSB' }); S('verbo-days', ['2026-12-01']); S('verbo-read', { book: 'Romans', ch: 8, v: 28, fs: 21, hl: { 'John 3:16': 'gold' } }); }")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.evaluate("__vbApp.setState({ notes: [{ id: 'keep1', html: '<p>Keep me</p>', title: 'Keep me', body: 'Keep me', createdAt: 1767000000000, updatedAt: 1767000000000 }] })"); g.wait_for_timeout(1500)
    save = lambda g: (row2(g, 'Offline and backup'), g.locator(S(g, '.page')).get_by_role('button', name=re.compile('^Save a backup')).last.click())
    with g.expect_download(timeout=30000) as d: save(g)
    f = OUT / ('live-' + d.value.suggested_filename); d.value.save_as(str(f)); c.close()
    c, g = trial(b, clock=False); row2(g, 'Offline and backup')
    with g.expect_navigation(timeout=30000): g.locator('input[data-restore]').set_input_files(str(f)) # no files in it: it asks once, adds, and opens again
    g._trial = True; g.get_by_role('dialog', name='Backup restored').wait_for(); g.screenshot(path=str(OUT / 'do-restored.png')); g.get_by_role('dialog').last.get_by_role('button', name='Done').click()
    assert ls(g, 'vnext-hl') == {'John 3:16': 'gold'} and ls(g, 'vnext-me')['name'] == 'Ana' and ls(g, 'vnext-prefs')['fs'] == 21, [ls(g, 'vnext-hl'), ls(g, 'vnext-me'), ls(g, 'vnext-prefs')]
    g.goto('about:blank'); g.goto(NEXT + '#journal'); g.get_by_text('Keep me').first.wait_for()
    with g.expect_download(timeout=30000) as d: save(g)
    f = OUT / ('trial-' + d.value.suggested_filename); d.value.save_as(str(f)); c.close(); print('files', sorted(x.name for x in OUT.glob('*') if x.suffix in ('.json', '.zip')))
    c = b.new_context(viewport={'width': 390, 'height': 844}); g = c.new_page(); g.on('dialog', lambda d: d.accept()); g.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); row2(g, 'Offline and backup'); g.locator('#vb-in-restore').set_input_files(str(f)); g.wait_for_timeout(2500)
    for _ in range(3):
        if not g.evaluate("__vbApp.state.notes.length"):
            q = g.locator('.sheet, .page').get_by_role('button', name=re.compile('^(Add|Restore|Bring|Put|Continue|Done|OK)')).locator('visible=true'); q.count() and q.last.click(); g.wait_for_timeout(2500)
    assert g.evaluate("[__vbApp.state.notes.map(n => n.title), __vbApp.state.hl['John 3:16'], __vbApp.state.fs]") == [['Keep me'], 'gold', 21]; c.close()
@step
def lock(b):
    c, g = trial(b, clock=False); row2(g, 'Offline and backup'); g.locator('[data-page] [data-body]').get_by_text('Lock them').click(); g.locator('#lock1').fill('four quiet river stones'); g.locator('#lock2').fill('four quiet river stones'); g.locator('[data-low]').last.get_by_role('button', name=re.compile('^(Next|Go on|Continue)')).click(); g.get_by_text('Save your recovery key').first.wait_for(); g.wait_for_timeout(400); g.get_by_role('checkbox').last.check(); g.locator('[data-low]').last.get_by_role('button', name='Turn on protection').click(); g.wait_for_timeout(2500)
    with g.expect_download(timeout=30000) as d: g.locator('[data-page]').get_by_role('button', name=re.compile('^Save a backup')).last.click()
    t = Path(d.value.path()).read_bytes(); assert b'John' not in t and json.loads(t)['kind'] == 'backup-locked', 'the file is locked'
    # it opens again with the passphrase, here and in the live app, and not with another one
    f = OUT / 'locked.json'; f.write_bytes(t); g.locator('input[data-restore]').set_input_files(str(f)); q = g.locator('#lockopen'); q.fill('not the right words'); g.get_by_role('button', name='Open backup').click(); g.get_by_text('doesn’t open this backup').wait_for(timeout=20000); q.fill('four quiet river stones')
    with g.expect_navigation(timeout=30000): g.get_by_role('button', name='Open backup').click()
    g.get_by_role('dialog', name='Backup restored').wait_for(); c.close()
    c = b.new_context(viewport={'width': 390, 'height': 844}); g = c.new_page(); g.set_default_timeout(20000); g.on('dialog', lambda d: d.accept()); g.add_init_script("localStorage.setItem('verbo-welcomed', '1')"); g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); row2(g, 'Offline and backup'); g.locator('#vb-in-restore').set_input_files(str(f)); g.locator('#vb-enc-open').fill('four quiet river stones')
    with g.expect_navigation(timeout=30000): g.get_by_role('button', name='Open backup').click()
    c.close()
@step
def erase(b):
    c, g = trial(b, clock=False); g.evaluate("localStorage.setItem('verbo-read', '{\"live\":1}'.slice()) || 0") if 0 else None
    row2(g, 'Offline and backup'); g.locator('[data-page]').get_by_role('button', name=re.compile('Erase Verbo')).click(); g.wait_for_timeout(500); g.locator('[data-low]').last.get_by_role('button', name=re.compile('without a new backup|Go on')).click(); g.wait_for_timeout(400); g.locator('[data-low] input').last.fill('erase'); g.locator('[data-low]').last.get_by_role('button', name='Erase everything').click()
    g.get_by_role('heading', name='Verbo is erased').wait_for(timeout=20000); g.screenshot(path=str(OUT / 'do-erased.png')); assert g.evaluate("Object.keys(localStorage).length") == 0 and g.evaluate("caches.keys()") == [], g.evaluate("Object.keys(localStorage)"); g.get_by_role('button', name='Start again').click(); g.get_by_role('button', name='Open menu').wait_for(); c.close()

if __name__ == '__main__':
    bad = []
    with sync_playwright() as pw:
        b = launch(pw)
        for f in STEPS:
            if ONLY and f.__name__ not in ONLY: continue
            try: f(b); print('ok', f.__name__)
            except Exception as e:
                bad.append(f.__name__); print('FAIL', f.__name__, 'line', traceback.extract_tb(e.__traceback__)[1 if len(traceback.extract_tb(e.__traceback__)) > 1 else 0].lineno, str(e)[:900].replace('\n', ' '))
                try: [p.screenshot(path=str(OUT / f'do-{f.__name__}-fail.png')) for c in b.contexts for p in c.pages][:1]; [c.close() for c in b.contexts]
                except Exception: pass
        for e in page_errors: print('ERROR', e[:900])
        for e in csp_hits: print('CSP', e[:300])
        print('failed:', bad)
        if not os.environ.get('SOFT'): assert not bad and not page_errors and not csp_hits
