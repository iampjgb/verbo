"""The side menu and the update notice of the trial beside the live app: the same pages, picture against picture.  ONLY=name,name runs some of the pages. OUT=folder keeps the pictures."""
import base64, io, json, os, re, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ['VERBO_TEST_ARGS'] = '--disable-lcd-text' # coloured letter edges only exist on some computers' screens, and only on some layers
from testsite import *
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops, ImageDraw
DIST = R / 'next/dist'; (Path(site.name) / 'next').symlink_to(DIST, target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(os.environ.get('OUT') or '/tmp/menu'); OUT.mkdir(parents=True, exist_ok=True); ONLY = [x for x in os.environ.get('ONLY', '').split(',') if x]
NOW = datetime(2026, 12, 30, 4, 30, tzinfo=timezone.utc)

# every name the trial saves under is its own
GUARD = """(() => { const bad = n => { throw new Error('a name of the live app: ' + n); }, mine = n => String(n).startsWith('vnext-');
 for (const k of ['setItem', 'removeItem']) { const f = Storage.prototype[k]; Storage.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; }
 for (const k of ['open', 'deleteDatabase']) { const f = IDBFactory.prototype[k]; IDBFactory.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; }
 if (window.CacheStorage) for (const k of ['open', 'delete']) { const f = CacheStorage.prototype[k]; CacheStorage.prototype[k] = function (n, ...a) { if (!mine(n)) bad(n); return f.call(this, n, ...a); }; } })();"""
def pair(b, theme='eink', size=(390, 844), ts=1, **k):
    theme = {'tablet': 'paper', 'side': 'eink', 'large': 'white', 'largest': 'dark'}.get(theme, theme)
    out = []
    for live in (True, False):
        c = b.new_context(viewport={'width': size[0], 'height': size[1]}, **k); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e, w='live' if live else 'trial': page_errors.append(w + ': ' + str(e) + ' ' + str(e.stack)[:900])); g.clock.install(time=NOW)
        if live:
            g.add_init_script("if (!localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-eink', '1'); S('verbo-welcomed', '1'); S('verbo-me', { skip: 1 }); S('verbo-swtip', 1); S('verbo-offready', '1'); S('verbo-theme', '%s'); S('verbo-disp', { ts: TS }); S('verbo-read', { book: 'John', ch: 3, v: 16, hl: { 'John 3:16': 'gold' } }); }".replace('TS', str(ts)) % theme)
            g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
        else:
            g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', { theme: '%s', ts: TS }); S('vnext-place', { b: 42, c: 3, v: 16 }); S('vnext-hl', { 'John 3:16': 'gold' }); localStorage.setItem('vnext-offready', '1'); }".replace('TS', str(ts)) % theme)
            g.goto(NEXT)
            g._trial = True
            try: g.wait_for_selector('button[aria-label="Open menu"]', timeout=9000)
            except Exception: print('NOT UP', g.evaluate("document.body.innerHTML.slice(0, 900)")); [print('ERROR', e) for e in page_errors]; [print('CSP', e) for e in csp_hits]; raise
        g.wait_for_timeout(1200); out.append((c, g))
    return out
# the live app's classes, and what marks the same part in the trial
SAME = {'.drawer': '[data-drawer]', '.updbar': '[data-update]', '.sheet': '[data-low]', '.page': '[data-page]', '.sbody': '[data-body]', '.pbody': '[data-body]', '.rpl-row': '[data-page] button[data-plan]', '.rpl-top': '[data-open-plan]', '.plb input': '[data-low] input[type=text]', '.plb button.plo': '[data-add]', '.abv, .offss, .abfold:has(.aball) .abnm, .wn-d': '[data-own]'}
def S(g, sel): return SAME.get(sel, sel) if getattr(g, '_trial', 0) else sel
def row(g, name): g.get_by_role('button', name='Open menu').first.click(); g.wait_for_selector(S(g, '.drawer')); settle(g); g.locator(S(g, '.drawer') + ' button').filter(has_text=re.compile('^\\s*' + name)).first.click(); settle(g)
def settle(g): g.clock.run_for(900); g.wait_for_timeout(500)
def shot(g, sel): return Image.open(io.BytesIO((g.locator(S(g, sel)).last if sel else g).screenshot(animations='disabled'))).convert('RGB')
def compare(name, A, B, sel, most=.0):
    a, b_ = shot(A, sel), shot(B, sel); w, h = max(a.width, b_.width), max(a.height, b_.height); n = Image.new('RGB', (w * 2 + 10, h), 'red'); n.paste(a, (0, 0)); n.paste(b_, (w + 10, 0)); n.save(OUT / (name + '.png'))
    if a.size != b_.size: print('DIFF', name, 'size', a.size, b_.size); return 1.
    if sel and sel != '.page': # behind the round corners and above a drawer is the trial's own page
        for im in (a, b_): d = ImageDraw.Draw(im); [d.rectangle(r, fill='red') for r in ((0, 0, w, 1), (0, 0, 24, 24), (w - 25, 0, w, 24), (0, h - 25, 24, h), (w - 25, h - 25, w, h))]
    d = ImageChops.difference(a, b_).convert('L').point(lambda v: 255 if v > 24 else 0); part = sum(1 for v in d.getdata() if v) / (w * h); box = d.getbbox(); print('same' if part <= most else 'DIFF', name, f'{part:.5f}', box or ''); return part

# What is right to differ: the version, what the last version brought, and how much this phone has saved
def same_saved(g): # the live app also keeps the King James chapter beside the one that is read
    if not getattr(g, '_trial', 0): g.evaluate("caches.keys().then(ks => Promise.all(ks.map(k => caches.open(k).then(c => c.keys().then(l => Promise.all(l.filter(r => /\\/kjv\\//.test(r.url)).map(r => c.delete(r))))))))")
def norm(g): # their own words can be longer or shorter: one line each
    g.locator(S(g, '.abv, .offss, .abfold:has(.aball) .abnm, .wn-d')).evaluate_all("l => l.forEach(e => Object.assign(e.style, { visibility: 'hidden', whiteSpace: 'nowrap', overflow: 'hidden' }))"); g.locator('.drawer button').filter(has_text='Two pages side by side').evaluate_all("l => l.forEach(e => { e.style.display = 'none'; })") # the trial has no second column yet
def quiet(g): # the first word about offline use comes and goes
    for i in range(12):
        if i > 3 and not g.locator('[role=status]').filter(has_text='offline.').locator('visible=true').count(): break
        g.clock.run_for(1500); g.wait_for_timeout(120)
def tap(g, name, n=-1, exact=False):
    l = g.locator(', '.join(S(g, x) for x in ('.drawer', '.sheet', '.page', '.updbar', '[role=dialog]'))).locator('visible=true').get_by_role('button', name=name if exact else re.compile(name), exact=exact).locator('visible=true'); l.nth(n if n >= 0 else l.count() - 1).click(); settle(g)
def end(g, sel='.sbody'): g.locator(S(g, sel)).last.evaluate('e => { e.scrollTop = 1e6; }'); settle(g)
def up(g, sel, y): g.locator(S(g, sel)).last.evaluate('(e, y) => { e.scrollTop = y; }', y); settle(g)

PAGES = [ # name, how to get there from Home, what is looked at
    ('menu', None, '.drawer'), ('settings', 'Settings', '.sheet'), ('plans', 'Reading plans', '.page'), ('calendar', 'Calendar', '.page'), ('offline', 'Offline and backup', '.page'), ('about', 'About and sources', '.page'), ('details', 'Your details', '.sheet'), ('reminder', 'Daily reminder', '.sheet'), ('share', 'Share Verbo', '.page'), ('tour', 'Quick tour', '[role=dialog]'),
]
# Longer ways through the pages: from the menu's row, then (what is done, the picture's name, what is looked at)
WAYS = {
    'settings': ('Settings', [(lambda g: g.locator(S(g, '.sheet') + ' [role=switch]').first.click(), 'auto', '.sheet'), (lambda g: g.locator(S(g, '.sheet') + ' [role=switch]').first.click(), None, None), (lambda g: up(g, '.sbody', 420), 'middle', '.sheet'), (lambda g: end(g), 'end', '.sheet'),
        (lambda g: (up(g, '.sbody', 0), tap(g, '^Basic or Pro')), 'study', '.sheet'), (lambda g: tap(g, '^Basic'), 'basic', '.sheet'), (lambda g: tap(g, '^Whole chapter'), 'chapter', '.sheet'), (lambda g: end(g), 'studyend', '.sheet'), (lambda g: (up(g, '.sbody', 0), tap(g, '^This verse'), tap(g, 'Choose commentaries')), 'comms', '.sheet')]),
    'plans': ('Reading plans', [(lambda g: g.locator(S(g, '.rpl-row')).nth(0 if getattr(g, '_trial', 0) else 1).click(), 'ready', '[role=dialog]'), (lambda g: tap(g, '^Start today'), 'started', '.page'), (lambda g: tap(g, 'Mark read'), 'read', '.page'), (lambda g: g.go_back(), None, None), (lambda g: tap(g, 'Change$'), 'remind', '[role=dialog]'), (lambda g: g.go_back(), None, None),
        (lambda g: g.locator(S(g, '.rpl-top')).first.click(), 'open', '[role=dialog]'), (lambda g: tap(g, 'Show all'), 'all', '[role=dialog]'), (lambda g: g.locator('[role=dialog]').last.get_by_role('button', name=re.compile('Edit or delete')).first.click(), 'edit', '[role=dialog]')]),
    'own': ('Reading plans', [(lambda g: tap(g, 'Make your own'), 'form', '.sheet'), (lambda g: (g.locator(S(g, '.plb input')).first.fill('Morning psalms'), settle(g)), None, None), (lambda g: g.locator(S(g, '.plb button.plo')).first.click(), 'books', '.sheet')]),
    'calendar': ('Calendar', [(lambda g: tap(g, 'Month before'), 'november', '.page')]),
    'offline': ('Offline and backup', [(lambda g: end(g, '.pbody'), 'end', '.page'), (lambda g: tap(g, 'Erase Verbo'), 'erase', '.sheet'), (lambda g: tap(g, 'without a new backup|Go on'), 'erase2', '.sheet'), (lambda g: tap(g, 'Cancel', exact=True), None, None), (lambda g: g.locator(S(g, '.pbody')).get_by_text(re.compile('passphrase|Protect your backups|Lock', re.I)).first.click(), 'lock', '.sheet')]),
    'about': ('About and sources', [(lambda g: end(g, '.pbody'), 'end', '.page'), (lambda g: (up(g, '.pbody', 0), tap(g, '^Privacy')), 'privacy', '.page'), (lambda g: end(g, '.pbody'), 'privacyend', '.page')]),
    'tour': ('Quick tour', [(lambda g: tap(g, '^Next'), 'two', '[role=dialog]'), (lambda g: tap(g, '^Next'), 'three', '[role=dialog]')]),
    'share': ('Share Verbo', [(lambda g: end(g, '.pbody'), 'end', '.page')]),
    'reminder': ('Daily reminder', [(lambda g: tap(g, 'Memory verses'), 'three', '.sheet')]),
}
PLACE = [None] # what the server gives out as the newest version, of both apps
_get = QuietHandler.do_GET
def _swap(self):
    n = self.path.split('?')[0]
    if PLACE[0] and n in ('/next/sw.js', '/next/whatsnew.json', '/v3/sw.js', '/v3/whatsnew.json'):
        at = DIST if n.startswith('/next/') else ROOT; f = n.split('/')[-1]; t = (at / f).read_text(); v = json.loads((at / 'whatsnew.json').read_text())['versions'][0]['v']; new = PLACE[0] if at == DIST else v + '-new' # the live app checks that its files carry the number in its version
        if f == 'sw.js': assert v in t; t = t.replace(v, new) + '\n// new'
        else: j = json.loads(t); j['versions'].insert(0, {'v': new, 'date': '2026-12-31', 'title': 'A test version', 'items': ['One thing changed']}); t = json.dumps(j)
        o = t.encode(); self.send_response(200); self.send_header('Content-Type', 'text/javascript' if f == 'sw.js' else 'application/json'); self.send_header('Cache-Control', 'no-cache'); self.send_header('Content-Length', str(len(o))); self.end_headers(); self.wfile.write(o); return
    _get(self)
QuietHandler.do_GET = _swap
def notice(b, theme, size, ts, k): # the update notice above the tabs, and over a page: the same picture at the same place
    PLACE[0] = None; (c1, A), (c2, B) = pair(b, theme, size, ts); most = 0
    try:
        for g in (A, B): g.wait_for_function('navigator.serviceWorker.controller'); quiet(g)
        PLACE[0] = 'trial-99-test'
        for g in (A, B): row(g, 'About and sources'); tap(g, '^Check for updates'); g.get_by_text('A new version is ready.').first.wait_for(timeout=30000); settle(g); g.clock.run_for(6000)
        for at in ('page', 'home')[:1 if theme == 'side' else 2]: # on a phone on its side the live app has its tabs on the left; the trial still has them below, and the notice stays above them
            for g in (A, B):
                if at == 'page': tap(g, '^Privacy')
                else: g.go_back(); settle(g); g.go_back(); settle(g); g.go_back(); settle(g)
                settle(g)
            for g in (A, B): # on purpose: the trial's Update button is the bar's own light colour, so it reads in the dark theme too (Zee, Jan 1); in the light themes that is the live app's colour
                if not getattr(g, '_trial', 0): g.locator('.updbar button').last.evaluate("e => Object.assign(e.style, { background: 'var(--on-bar)', color: 'var(--bar)', borderColor: 'var(--on-bar)' })")
            boxes = [{n: round(v, 1) for n, v in g.locator(S(g, '.updbar')).last.bounding_box().items()} for g in (A, B)]
            if boxes[0] != boxes[1]: print('DIFF', k, at, *boxes); most = 1.
            most = max(most, compare(f'{k}-{at}', A, B, '.updbar', DOTS))
    except Exception as e:
        print('FAIL', k, getattr(g, '_trial', 0) and 'trial' or 'live', str(e)[:500].replace('\n', ' ')); most = 1.
        try: print('STATE', g.evaluate("navigator.serviceWorker.getRegistration().then(r => [r?.installing?.state, r?.waiting?.state, r?.active?.state])")); compare(f'{k}-fail', A, B, None)
        except Exception: pass
    PLACE[0] = None; c1.close(); c2.close(); return 0 if most <= DOTS else most
DOTS = .00006 # a few dots at the edge of an icon or a round corner, where the same line is drawn a hair differently
OK = {'reminder-dark': .001, 'reminder-largest': .004} # on a computer the clock in the time box is black on black in the live app; phones have none
if __name__ == '__main__':
    look = os.environ.get('LOOK', ''); looks = {'eink': (390, 844, 1), 'dark': (390, 844, 1), 'paper': (1280, 800, 1), 'white': (375, 667, 1), 'tablet': (820, 1180, 1), 'side': (844, 390, 1), 'large': (390, 844, 1.3), 'largest': (390, 844, 1.75)}; worst = {}
    with sync_playwright() as pw:
        b = launch(pw)
        def fail(k, e, A, B):
            print('FAIL', k, str(e)[:500].replace('\n', ' ')); worst[k] = 1.
            for n, g in (('live', A), ('trial', B)):
                try: g.screenshot(path=str(OUT / f'{k}-{n}-fail.png'))
                except Exception: pass
        if look in looks or not look:
            for theme, (w_, h_, ts) in looks.items():
                size = (w_, h_)
                if look and theme != look: continue
                if not ONLY or 'notice' in ONLY: worst['notice-' + theme] = notice(b, theme, size, ts, f'notice-{theme}-{size[0]}')
                for name, to, sel in PAGES:
                    if ONLY and name not in ONLY: continue
                    k0 = f'{name}-{theme}'; (c1, A), (c2, B) = pair(b, theme, size, ts); k = f'{name}-{theme}-{size[0]}'
                    try:
                        for g in (A, B): quiet(g); same_saved(g); row(g, to) if to else (g.get_by_role('button', name='Open menu').first.click(), settle(g)); quiet(g); norm(g)
                        worst[k] = compare(k, A, B, sel, OK.get(k0, DOTS))
                        if worst[k] <= OK.get(k0, DOTS): worst[k] = 0
                    except Exception as e: fail(k, e, A, B)
                    c1.close(); c2.close()
        for name, (to, steps) in WAYS.items():
            if (look and look != 'way') or (ONLY and name not in ONLY): continue
            (c1, A), (c2, B) = pair(b); k = k0 = name
            try:
                for g in (A, B): quiet(g); same_saved(g); row(g, to); quiet(g)
                for do, pic, sel in steps:
                    k = f'{name}-{pic or "step"}'
                    for g in (A, B): do(g); settle(g); quiet(g); norm(g)
                    if pic: r = compare('way-' + k, A, B, sel, OK.get(k0, DOTS)); worst[k] = 0 if r <= OK.get(k0, DOTS) else r
            except Exception as e: fail(k, e, A, B)
            c1.close(); c2.close()
        for e in page_errors: print('ERROR', e[:700])
        for e in csp_hits: print('CSP', e[:300])
        bad = [k for k, v in worst.items() if v > 0]; print('different:', bad)
        if not os.environ.get('SOFT'): assert not bad and not page_errors, 'the menu is not the same as in the live app'
