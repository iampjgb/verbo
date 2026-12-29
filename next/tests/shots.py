"""Pictures of the live app and the trial, side by side:  python3 next/tests/shots.py OUT_FOLDER"""
import sys, json, os
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
from PIL import Image
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); out = Path(sys.argv[1]); out.mkdir(exist_ok=True)
def pair(b, th, w, h, tag):
    c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=2, is_mobile=True, has_touch=True, timezone_id='Asia/Manila', service_workers='block'); F = {}
    g = c.new_page(); g.clock.set_fixed_time(FIXED_DATE); g.on('pageerror', lambda e: print('ERR', e))
    plan = {'id': 'john21', 'start': '2026-12-19', 'read': {'John.1': '2026-12-19', 'John.2': '2026-12-20'}}
    g.add_init_script("if(!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','" + th + "');S('verbo-welcomed','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}});S('verbo-reading-plans',[" + json.dumps({**plan, 'remind': {'on': True, 'time': '07:00'}}) + "]);S('vnext-prefs',{theme:'" + th + "'});S('vnext-place',{b:42,c:3,v:16});S('vnext-plan'," + json.dumps(plan) + ")}")
    g.goto(URL); g.locator('.hqtab').first.wait_for(); g.wait_for_timeout(3000); F['home-a'] = g.screenshot()
    g.evaluate("document.querySelector('.hqx').scrollTop=700"); g.wait_for_timeout(500); F['home2-a'] = g.screenshot()
    g.locator('.navb', has_text='Read').click(); g.wait_for_timeout(3000); F['read-a'] = g.screenshot()
    g.goto(NEXT); g.wait_for_timeout(1500); F['home-b'] = g.screenshot()
    g.evaluate("document.querySelector('main .overflow-y-auto').scrollTop=9999"); g.wait_for_timeout(400); F['home2-b'] = g.screenshot()
    g.locator('nav button', has_text='Read').click(); g.wait_for_timeout(1500); F['read-b'] = g.screenshot()
    from io import BytesIO
    ks = ['home-a', 'home-b', 'home2-a', 'home2-b', 'read-a', 'read-b']; im = [Image.open(BytesIO(F[k])).convert('RGB') for k in ks]; W = Image.new('RGB', (sum(i.width + 24 for i in im), im[0].height), '#fff'); x = 0
    for i in im: W.paste(i, (x, 0)); x += i.width + 24
    W.save(out / f'{tag}.png'); c.close()
with sync_playwright() as p:
    b = launch(p)
    for th in ('eink', 'dark'): pair(b, th, 390, 844, 'phone-' + th)
    b.close()
os._exit(0)
