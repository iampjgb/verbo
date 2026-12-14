import sys, json, asyncio
from playwright.sync_api import sync_playwright
steps = json.loads(sys.argv[1]); out = sys.argv[2] if len(sys.argv) > 2 else '/tmp/pw'
import os; os.makedirs(out, exist_ok=True)
W, H = (int(x) for x in (os.environ.get('VP', '390x844').split('x')))
with sync_playwright() as p:
    prof = os.environ.get('PROFILE')
    if prof:
        ctx = p.chromium.launch_persistent_context(prof, args=['--no-proxy-server'], viewport={'width': W, 'height': H}, device_scale_factor=1, color_scheme=os.environ.get('SCHEME', 'light'), service_workers='allow', accept_downloads=True); b = ctx
    else:
        b = p.chromium.launch(args=['--no-proxy-server'])
        ctx = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=1, color_scheme=os.environ.get('SCHEME', 'light'), service_workers='allow')
    mp3 = os.environ.get('MP3')
    if mp3:
        body = open(mp3, 'rb').read(); hits = []
        def rt(route):
            hits.append(route.request.url); route.fulfill(status=200, body=body, headers={'content-type': 'audio/mpeg', 'access-control-allow-origin': '*'})
        ctx.route('https://openbible.com/audio/**', rt)
    ls = os.environ.get('LSEED')
    if ls: ctx.add_init_script("try{if(!sessionStorage.getItem('__seeded')){const o=%s;for(const k in o)localStorage.setItem(k,o[k]);sessionStorage.setItem('__seeded','1')}}catch(e){}" % open(ls).read())
    pg = ctx.pages[0] if (prof and ctx.pages) else ctx.new_page(); errs = []
    pg.on('download', lambda d: (d.save_as(out + '/' + d.suggested_filename), print('DOWNLOAD', d.suggested_filename)))
    pg.on('pageerror', lambda e: errs.append('ERR ' + str(e)[:300]))
    pg.on('console', lambda m: m.type in ('error','warning') and errs.append('CON ' + m.text[:300]))
    pg.goto(os.environ.get('URL', 'http://127.0.0.1:8765/verbo/v2/')); pg.wait_for_timeout(2500)
    n = 0
    for s in steps:
        if s.startswith('#'):
            pg.screenshot(path=f'{out}/{s[1:]}.png'); print('SHOT', s[1:])
        elif s.startswith('wait:'): pg.wait_for_timeout(int(s[5:]))
        elif s.startswith('sh:'):
            import subprocess; subprocess.run(s[3:], shell=True); print('SH done')
        elif s == 'reload': pg.reload(); pg.wait_for_timeout(2500)
        elif s.startswith('chooser:'):
            fp = s[8:]; pg.once('filechooser', lambda fc, fp=fp: fc.set_files(fp)); print('CHOOSER', fp)
        elif s.startswith('type:'):
            pg.keyboard.type(s[5:]); print('TYPED')
        elif s == 'offline': ctx.set_offline(True)
        else:
            try: print('EVAL', str(pg.evaluate(s))[:300])
            except Exception as e: print('EVALERR', str(e)[:300])
    print('\n'.join(errs[:15]))
    if mp3: print('AUDIO REQUESTS', len(hits))
    b.close()
