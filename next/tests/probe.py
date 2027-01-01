import os, sys
sys.argv = ['x', '_none_']; os.environ['SOFT'] = '1'
from pathlib import Path
src = (Path(__file__).parent / 'book_look.py').read_text(); i = src.index('\nbad = {}'); exec(compile(src[:i], 'book_look', 'exec'))
TREE = """s => { const out = [], f = (e, d) => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); out.push(' '.repeat(d) + e.tagName + '.' + String(e.className?.baseVal ?? e.className).slice(0, 60) + ' ' + [r.x, r.y, r.width, r.height].map(n => +n.toFixed(1)).join(',') + ' p' + c.padding + ' m' + c.margin + ' ' + c.fontSize + '/' + c.lineHeight + ' ' + (e.childElementCount ? '' : e.textContent.slice(0, 30))); if (d < 7 && out.length < 60) [...e.children].forEach(k => f(k, d + 1)) }; const e = [...document.querySelectorAll(s)].pop(); if (e) f(e, 0); return out.join('\\n') }"""
with sync_playwright() as pw:
    b = launch(pw); THEME, W_, H_, TS = LOOKS['eink']
    c = b.new_context(viewport={'width': W_, 'height': H_}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
    for g in (L, M): g.set_default_timeout(8000)
    L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-disp',{ts:%s});S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % (THEME, TS))
    M.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs')){localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s',ts:%s}));localStorage.setItem('vnext-offready','1');localStorage.setItem('vnext-swtip','1');localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}" % (THEME, TS))
    P = {p[0]: p for p in PAGES}
    for n in ('foot', 'note', 'aa', 'progress', 'ref'):
        try: both(L, M, P[n])
        except Exception as e: print('FAIL', n, str(e)[:300])
        for g, s in ((L, '.vb > .sheet'), (M, 'dialog[open] [data-low-panel]')): g.bring_to_front(); print('=====', n, 'live' if g is L else 'trial'); print(g.evaluate(TREE, s)[:6000])
        if n == 'ref':
            for g in (L, M): print(g.evaluate("() => [...document.querySelectorAll('#ur-html a.uref, .uhtml a')].slice(0, 4).map(e => e.outerHTML.slice(0, 200))"))
