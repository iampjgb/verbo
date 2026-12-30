"""Pictures of the study pages, the live app on the left and the trial on the right:  python3 next/tests/study_shots.py OUT_FOLDER [name,name]
Nothing is checked here; each picture's line says how much of it differs."""
import base64, io, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from testsite import *
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True); ONLY = [x for x in (sys.argv[2] if len(sys.argv) > 2 else '').split(',') if x]
tap = lambda n: lambda g: g.locator('button', has_text=re.compile(r'^\s*' + n)).locator('visible=true').first.click()
# name, the live app's page and what it needs, the trial's address, what is tapped in both
PAGES = [('people', 'people', {}, 'people', []), ('places', 'people', {}, 'people', [tap('Places')]), ('person', 'profile', {'profId': 'fp671', 'pgTab': 'about'}, 'people/fp671', []), ('family', 'profile', {'profId': 'fp671', 'pgTab': 'family'}, 'people/fp671/family', []), ('verses', 'profile', {'profId': 'fp671', 'pgTab': 'verses'}, 'people/fp671/verses', []), ('place', 'profile', {'profId': 'fl637', 'pgTab': 'about'}, 'people/fl637', []), ('event', 'profile', {'profId': 'fe100', 'pgTab': 'about'}, 'people/fe100', []),
    ('events', 'events', {}, 'events', []), ('lives', 'events', {}, 'events', [tap('Lives')]), ('gen', 'gen', {}, 'gen', []), ('genlist', 'gen', {}, 'gen', [tap('List')]),
    ('things', 'things', {}, 'things', []), ('food', 'food', {}, 'food', []), ('recipe', 'food', {}, 'food', [tap('Ezekiel’s bread')]), ('media', 'media', {}, 'media', []),
    ('conc', 'conc', {}, 'conc', []), ('word', 'concW', {'ccW': 'grace', 'ccF': 'all', 'ccT': 'all', 'ccB': None, 'ccMore': 0}, 'conc/grace', []), ('used', 'words', {}, 'used', []), ('letters', 'alph', {}, 'letters', []), ('letter', 'alph', {}, 'letters', [tap('(ב\\s*)?Bet')]),
    ('charts', 'charts', {}, 'charts', []), ('harmony', 'harmony', {}, 'charts/harmony', []), ('money', 'money', {}, 'charts/money', []), ('hcal', 'hcal', {}, 'hcal', []), ('trivia', 'triv', {}, 'trivia', [])]
def shot(g): return Image.open(io.BytesIO(g.screenshot(animations='disabled'))).convert('RGB')
with sync_playwright() as pw:
    b = launch(pw)
    for th in os.environ.get('LOOK', 'eink,dark').split(','):
        c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, service_workers='block', timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
        for g in (L, M): g.set_default_timeout(20000); g.clock.set_fixed_time(FIXED_DATE); g.on('pageerror', lambda e: page_errors.append(str(e)))
        L.add_init_script("if(!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % th); 
        M.add_init_script("if(!localStorage.getItem('vnext-prefs'))localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s'}))" % th)
        for name, page, st, to, do in PAGES:
            if ONLY and name not in ONLY: continue
            try:
                L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(600); L.evaluate("([p, s]) => __vbApp.setState({ tab: 'library' }, () => __vbApp.push(p, s))", [page, st]); L.wait_for_timeout(2500); [(f(L), L.wait_for_timeout(1500)) for f in do]
                M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT + '#library/' + to); M.wait_for_timeout(2500); [(f(M), M.wait_for_timeout(1500)) for f in do]
            except Exception as e: print('FAIL', th, name, str(e)[:200].replace('\n', ' '))
            L.bring_to_front(); x = shot(L); M.bring_to_front(); y = shot(M); W = Image.new('RGB', (x.width + y.width + 24, x.height), '#888'); W.paste(x, (0, 0)); W.paste(y, (x.width + 24, 0)); W.save(out / f'{th}-{name}.png')
            if os.environ.get('PRINT'): o = io.BytesIO(); W.resize((W.width // 2, W.height // 2), Image.LANCZOS).save(o, 'WEBP', quality=82); print(f'PIC {th}-{name} ' + base64.b64encode(o.getvalue()).decode()) # where files can't be fetched, the picture is read from the run's log
            d = ImageChops.difference(x, y).convert('L').point(lambda v: 255 if v > 24 else 0); print(f'{th} {name} {sum(1 for v in d.getdata() if v) / (x.width * x.height):.4f}', d.getbbox(), flush=True)
        c.close()
    print([e for e in page_errors if not noise(e)][:5])
os._exit(0)
