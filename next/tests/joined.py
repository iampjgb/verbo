"""The areas together: Search, Library, Notes and the reader open the same drawers, and Back leads home.  joined.py [picture folder]"""
import json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else None; D = 'dialog[open], [role=dialog]'
if OUT: OUT.mkdir(exist_ok=True)
with sync_playwright() as pw:
    b = launch(pw); errs = []
    for th in ('eink', 'dark'):
        c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, service_workers='block'); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: noise(e) or errs.append(str(e)))
        g.add_init_script("if(!localStorage.getItem('vnext-place')){localStorage.setItem('vnext-prefs','" + json.dumps({'theme': th}) + "');localStorage.setItem('vnext-place','" + json.dumps(dict(b=42, c=3, v=16)) + "')}")
        def pic(k):
            g.wait_for_timeout(700)
            if OUT: g.screenshot(path=str(OUT / f'{th}-{k}.png'))
        dr = lambda: g.locator(D).last
        def shut(): g.keyboard.press('Escape'); g.locator(D).first.wait_for(state='detached')
        g.goto(NEXT); pic('home')
        # Home: the person and the word of the day, today's devotion begun and then continued, not begun twice
        for k in ('Person of the day', 'Word of the day'): g.locator(f'main button[aria-label^="{k}"]').click(); dr().locator('h2').wait_for(); g.wait_for_timeout(500); assert not dr().locator('text=/no such|isn’t in/').count(); shut()
        g.locator('main button', has_text='Devotion · ').click(); g.locator('.ProseMirror').wait_for(); g.locator('.ProseMirror').click(); g.keyboard.type('Thankful'); pic('devotion'); g.wait_for_timeout(1200); g.go_back(); g.wait_for_timeout(500)
        g.locator('nav button', has_text='Home').click(); g.locator('main button', has_text='Devotion · ').click(); g.locator('.ProseMirror', has_text='Thankful').wait_for(); g.go_back(); g.wait_for_timeout(500)
        # Read: Study of the chapter, by a verse as in v3: the top bar has no Study
        g.locator('nav button', has_text='Read').click(); pic('read'); g.locator('#v999-16 .n').click(); g.locator('[role=toolbar] button', has_text='Study').click(); dr().locator('button', has_text='Whole chapter').click(); dr().locator('h2', has_text=re.compile('^John 3$')).wait_for(); pic('chapter'); shut()
        def ask(q): g.locator('nav button', has_text='Search').click(); g.locator('input[type=search], main input').first.fill(q); g.wait_for_timeout(1500); g.keyboard.press('Enter'); g.locator('#sr-sug').wait_for(state='detached')
        # a person, a word with a sense letter, a topic, from Search
        ask('Melchizedek'); pic('search'); g.locator('main button', has_text='Open profile').click(); dr().locator('h2', has_text='Melchi').wait_for(); pic('person'); shut()
        ask('agape'); g.locator('main button', has_text='Open word study').click(); dr().locator('h2', has_text=re.compile('agap', re.I)).wait_for(); assert not dr().locator('text=isn’t in the dictionary').count(); pic('word'); shut()
        ask('John 3:16'); g.locator('main button', has_text=re.compile('^Study$')).first.click(); dr().locator('h2', has_text='John 3:16').wait_for(); pic('study'); shut()
        # a verse in a commentary of the Library
        g.locator('nav button', has_text='Library').click(); pic('library')
        ask('John 3:16'); g.locator('main button', has_text=re.compile('^Study$')).first.click(); g.locator('[aria-label="Study sections"] button', has_text='Commentary').click(); dr().get_by_role('button', name='Matthew Henry', exact=True).or_(dr().get_by_role('button', name=re.compile('^MH( Complete)?$'))).first.click(); dr().locator('article').first.wait_for(); dr().locator('button', has_text=re.compile('^Open Matthew Henry')).click(); g.locator(D).first.wait_for(state='detached'); g.wait_for_selector('section[data-sec]'); a = g.locator('main section a', has_text=re.compile(r'\d+[:.]\s?\d+')).first; a.wait_for(); pic('book'); a.click(); dr().locator('h2').wait_for(); pic('verse')
        t = dr().locator('h2').inner_text(); dr().locator('button', has_text=re.compile('^Open (in Bible|[1-3A-Z].* \\d+)$')).last.click(); g.locator(D).first.wait_for(state='detached'); g.wait_for_timeout(1500); assert t.split(':')[0] in g.locator('[data-bars] [aria-label$="go to a chapter"]').get_attribute('aria-label'), t
        # a note with a typed reference
        g.locator('nav button', has_text='Journal').click(); pic('journal'); c.close(); print('ok', th)
    # the newer parts: from Home, the Library and the verse bar, and the small player with every page
    for th in ('eink', 'dark'):
        c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, service_workers='block'); c.route('https://openbible.com/**', lambda r: r.abort()); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: noise(e) or errs.append(str(e)))
        g.add_init_script("if(!localStorage.getItem('vnext-place')){localStorage.setItem('vnext-prefs','" + json.dumps({'theme': th}) + "');localStorage.setItem('vnext-place','" + json.dumps(dict(b=42, c=3, v=16)) + "')}")
        def pic(k):
            g.wait_for_timeout(1200)
            if OUT: g.screenshot(path=str(OUT / f'{th}-{k}.png'))
        g.goto(NEXT + '#read'); g.locator('.verse').first.wait_for(); pic('bar'); g.locator('nav button', has_text='Library').click(); g.locator('main button', has_text='Maps and journeys').click(); pic('atlas')
        g.go_back(); g.get_by_role('heading', name='Library', exact=True).wait_for(); pic('shelf')
        g.goto(NEXT + '#library/map'); g.reload(); pic('map'); g.goto(NEXT + '#memorize'); g.reload(); pic('memorize'); assert g.get_by_role('button', name='Back').first.is_visible()
        g.goto(NEXT + '#player'); g.reload(); pic('player'); c.close(); print('ok newer parts', th)
    # the study pages: each opens from its tile in the Library, shows its own title, and Back returns to the shelf
    c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, service_workers='block'); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: errs.append(str(e))); g.goto(NEXT + '#library')
    for t, h in (('People and places', 'People and places'), ('Events', None), ('Genealogy', 'Genealogy'), ('Things', 'Things'), ('Food in the Bible', 'Food in the Bible'), ('Media', 'Media'), ('Concordance', 'Concordance'), ('Most used words', 'Most used words'), ('Hebrew and Greek', 'Hebrew and Greek'), ('Study charts', None), ('Hebrew calendar', 'Hebrew calendar'), ('Bible trivia', 'Bible trivia')):
        g.locator('section[aria-label="Study tools"] button, section[aria-label="Explore"] button', has_text=re.compile('^' + t)).click()
        if h: g.locator('h1', has_text=h).first.wait_for()
        g.wait_for_timeout(900); assert not g.locator('text=isn’t part of this trial').count(), t
        if OUT: g.screenshot(path=str(OUT / f'tool-{t[:6].strip()}.png'))
        g.get_by_role('button', name='Back').first.click(); g.get_by_role('heading', name='Library', exact=True).wait_for()
    c.close(); print('ok study pages')
    # links corrected by data/cm/fix1.json: the right verse, or plain words
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: noise(e) or errs.append(str(e)))
    g.goto(NEXT + '#library/cm/bar/41/15/25'); g.locator('section a', has_text='Jud 11:34').first.click(); g.locator(D + ' h2', has_text='Judges 11:34').wait_for()
    g.goto(NEXT + '#library/cm/mhc/44/12/1'); g.reload(); g.locator('.nolk', has_text='xiv. 34').first.wait_for(state='attached'); assert not g.locator('.nolk a').count(); c.close(); print('ok corrected links')
    b.close(); assert not errs, errs
print('ALL OK'); sys.stdout.flush(); os._exit(0)
