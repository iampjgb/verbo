import base64, io, json, os, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from PIL import Image
from playwright.sync_api import sync_playwright
ST = """() => { const s = __vbApp.state, h = document.documentElement, sh = [...document.querySelectorAll('.vb>.sheet')].filter(e => e.offsetHeight).pop(); return { ov: s.overlay, ch: s.ch, sel: s.sel, sv: s.studyV, tab: s.studyTab, lay: s.layout, at: [...h.attributes].map(a => a.name + '=' + a.value.slice(0, 20)).filter(a => /data-(dock|jn|toc|wd|ls|scrim)/.test(a)).join(' '), sheet: sh && [sh.getAttribute('aria-label'), sh.querySelector('h2')?.textContent, ...Object.values(sh.getBoundingClientRect().toJSON()).slice(0, 4)], lit: [...document.querySelectorAll('.verse[aria-pressed=true],.verse [aria-pressed=true]')].length, tab0: s.tab, st: s.stack.join('/'), foc: document.activeElement?.tagName + '.' + (document.activeElement?.getAttribute('aria-label') || document.activeElement?.className || ''), n: [...document.querySelectorAll('.leafno,[class*=leafn]')].filter(e => e.offsetHeight).map(e => e.textContent).join('|') } }"""
def pic(g, n): o = io.BytesIO(); i = Image.open(io.BytesIO(g.screenshot(animations='disabled'))).convert('RGB'); i.resize((i.width * 2 // 3, i.height * 2 // 3)).save(o, 'JPEG', quality=60); print('PICTURE', n, base64.b64encode(o.getvalue()).decode(), flush=True)
with sync_playwright() as pw:
    b = launch(pw); c = b.new_context(viewport={'width': 1280, 'height': 820}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); L.set_default_timeout(8000)
    L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-theme','white');S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}")
    L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.evaluate("() => __vbApp.goTab('read')"); L.wait_for_timeout(2500)
    say = lambda t: (L.wait_for_timeout(900), print(t, json.dumps(L.evaluate(ST)), flush=True))
    def verse(n): 
        p = L.evaluate("n => { const l = [...document.querySelectorAll('[data-v=\"' + n + '\"]')].filter(e => !e.closest('.sheet')); for (const e of l) for (const r of e.getClientRects()) if (r.width > 20 && r.left > 92 && r.right < innerWidth && r.top > 60 && r.bottom < innerHeight) { const x = r.left + Math.min(r.width / 2, 60), y = r.top + r.height / 2; if (document.elementFromPoint(x, y)?.closest('[data-v]') === e) return [x, y] } return null }", n); assert p, n; L.mouse.click(*p)
    def go(t, f):
        try: f(); say(t)
        except Exception as e: print('FAIL', t, str(e)[:300].replace('\n', ' '), flush=True)
    say('start'); K = L.keyboard; B = lambda n, **k: L.get_by_role('button', name=n, exact=True, **k).locator('visible=true').last.click()
    go('tap a verse', lambda: verse(16)); pic(L, 'dock-study')
    go('another verse', lambda: verse(17)); go('next verse in Study', lambda: B('Next verse')); go('ArrowRight', lambda: K.press('ArrowRight')); go('ArrowRight 2', lambda: K.press('ArrowRight')); go('ArrowRight 3', lambda: K.press('ArrowRight')); go('ArrowLeft 3', lambda: [K.press('ArrowLeft'), L.wait_for_timeout(700), K.press('ArrowLeft'), L.wait_for_timeout(700), K.press('ArrowLeft')])
    go('verse 16 again', lambda: verse(16)); go('the same verse', lambda: verse(16)); pic(L, 'same-verse'); go('another one', lambda: verse(17)); go('Escape', lambda: K.press('Escape'))
    go('verse 16', lambda: verse(16)); go('Cross-refs', lambda: L.get_by_role('tab', name='Cross-refs').click()); go('a cross-ref', lambda: L.locator('.sheet .sbody button, .sheet .pbody button').filter(has_text=':').first.click()); pic(L, 'dock-verse'); go('Escape', lambda: K.press('Escape')); go('verse 18 with a small drawer shown before', lambda: verse(18)); go('Close', lambda: B('Close study')); 
    go('person', lambda: L.evaluate("() => __vbApp.lkOpen('ent', 'fp1')")); pic(L, 'dock-person'); go('verse with person open', lambda: verse(16)); go('Back', lambda: L.go_back()); go('options', lambda: B('Reading options')); pic(L, 'options'); go('Escape', lambda: K.press('Escape'))
    for lay in ('compare', 'split', 'double'):
        go('layout ' + lay, lambda: L.evaluate("l => __vbApp.setState({ layout: l, overlay: null, sel: null })", lay)); L.wait_for_timeout(1200); pic(L, 'lay-' + lay); go('verse in ' + lay, lambda: verse(3)); pic(L, 'lay-' + lay + '-dock'); go('Escape', lambda: K.press('Escape'))
    print([k for k in L.evaluate("Object.keys(__vbApp.state)") if 'ay' in k or 'col' in k.lower()])
    L.evaluate("() => __vbApp.setState({ layout: 'single' })"); go('journal', lambda: L.evaluate("() => __vbApp.goTab('notes')")); pic(L, 'jn0')
    go('new note', lambda: L.evaluate("() => __vbApp.push('note', { edit: { id: 'n1', title: 'First', body: 'One', html: '<p>One</p>', ref: 'John 3:16', book: 'John', method: 'Blank', tags: [], when: 'Just now' } })")); L.wait_for_timeout(1500); pic(L, 'jn-note'); go('back', lambda: L.evaluate("() => document.querySelector('.ned-page .hd [aria-label=Back]').click()")); pic(L, 'jn-list')
    go('open it', lambda: L.locator('.vb>.scroll [data-sw] button').first.click()); pic(L, 'jn-open'); go('hide the list', lambda: B('Hide the list')); pic(L, 'jn-hide'); go('Escape', lambda: K.press('Escape'))
    b.close()
