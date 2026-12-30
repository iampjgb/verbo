"""Pictures of the four newer parts, phone and wide, beside the live app where it has one page for it."""
import io, json, os, re, sys, zipfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(sys.argv[1]); OUT.mkdir(exist_ok=True)
MD = '# The Sower\n\nA small book about Matthew 13:3.\n\n## The Path\n\nSome seed fell along the path, as in Luke 8:5.\n\n## The Good Soil\n\nIt gave a crop, a hundredfold. See Mark 4:20.\n'
with sync_playwright() as pw:
    b = launch(pw)
    for tag, w, h in (('phone', 390, 844), ('wide', 1180, 820)):
        for th in ('eink', 'dark'):
            c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2 if w < 500 else 1, service_workers='block', reduced_motion='reduce'); c.route('https://openbible.com/**', lambda r: r.abort()); g = c.new_page(); g.set_default_timeout(15000); g.on('pageerror', lambda e: print('ERR', e))
            g.add_init_script("if(!localStorage.getItem('vnext-place')){localStorage.setItem('vnext-prefs','" + json.dumps({'theme': th}) + "');localStorage.setItem('vnext-place','" + json.dumps(dict(b=42, c=3, v=16)) + "')}")
            def at(k, name, wait=1800):
                try: g.goto(NEXT + '#' + k); g.reload(); g.wait_for_timeout(wait); g.screenshot(path=str(OUT / f'{tag}-{th}-{name}.png'))
                except Exception as e: print('MISS', name, str(e)[:200])
            at('', 'home'); at('read', 'read'); at('library', 'library'); at('library/maps', 'maps'); at('library/map', 'map', 3000); at('memorize', 'memorize'); at('player', 'player')
            try:
                g.goto(NEXT + '#library/own'); g.reload(); g.get_by_role('button', name='Add a book or file').first.click(); g.wait_for_timeout(500); g.screenshot(path=str(OUT / f'{tag}-{th}-own-add.png'))
                n = g.locator('input[data-pick]').evaluate_all('l => l.map(e => e.dataset.pick)'); print('kinds', n)
                g.locator('input[data-pick=Documents]').set_input_files({'name': 'sower.md', 'mimeType': 'text/markdown', 'buffer': MD.encode()}); g.wait_for_timeout(2500); g.screenshot(path=str(OUT / f'{tag}-{th}-own.png'))
                g.evaluate("location.hash = '#library/own'"); g.wait_for_timeout(800); g.locator('main button', has_text='Sower').first.click(); g.wait_for_timeout(1500); g.screenshot(path=str(OUT / f'{tag}-{th}-own-open.png'))
            except Exception as e: print('MISS own', str(e)[:400]); g.screenshot(path=str(OUT / f'{tag}-{th}-own-err.png'))
            c.close()
    b.close()
print('done'); sys.stdout.flush(); os._exit(0)
