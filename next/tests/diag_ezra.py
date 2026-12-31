"""Diagnostic: Ezra 4 BSB beside GRK, words side by side, 320 wide: where a line is cut, and the edges of each column then."""
import os, re, json
os.environ.setdefault('OUT', '/tmp/diag')
import reader_compare as RC
from pair import *
MORE = """i => { const s = document.querySelector('[data-reader]'), b = s.firstElementChild, P = b.style.clipPath.match(/-?[\\d.]+px/g).map(parseFloat), r = b.getBoundingClientRect();
 const bars = [...s.parentElement.children].filter(e => e !== s && getComputedStyle(e).position === 'absolute' && e.getBoundingClientRect().top < 200).map(e => [e.tagName, e.getAttribute('aria-label'), e.getAttribute('role'), Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().bottom)]);
 return { P: P.map(Math.round), rtop: Math.round(r.top), st: s.scrollTop, bars, clip: b.style.clipPath.slice(0, 400) } }"""
with sync_playwright() as pw:
    b = launch(pw)
    at, a, b2, x = ('Ezra', 4, 1), 'BSB', 'GRK', {'il': {'gr': True, 'side': True}}
    c = b.new_context(viewport={'width': 320, 'height': 640}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); g.set_default_timeout(15000)
    g.add_init_script(GUARD); g.goto(NEXT); RC.go_trial(g, at, a, b2, x, 'eink'); g.wait_for_timeout(1500); i = int(RC.ids(at)[1][1:])
    for n in range(150):
        p = g.evaluate(RC.PAGE, i)
        if p['cut']:
            print('CUT at page', n, p['cut'][:3], flush=True); print('  now', json.dumps(g.evaluate(MORE, i)), flush=True)
            g.wait_for_timeout(800); p2 = g.evaluate(RC.PAGE, i); print('  after 800 ms cut:', p2['cut'][:3], json.dumps(g.evaluate(MORE, i))[:300], flush=True)
        g.keyboard.press(('ArrowRight', 'ArrowDown', 'PageDown', ' ')[n % 4]); g.wait_for_timeout(60)
        if g.evaluate(RC.PAGE, i + 1)['title']: break
    print('pages', n, flush=True); print('ALL OK', flush=True); os._exit(0)
