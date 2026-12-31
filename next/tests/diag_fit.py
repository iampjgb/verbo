"""Diagnostic: what makes a part of a page wider than the screen."""
from pair import *
import re
CASES = [((320, 640), 2, '#journal'), ((390, 844), 2, '#margin'), ((320, 640), 2, '#margin'), ((320, 640), 2, '#player'), ((390, 844), 2, '#library/maps'), ((320, 640), 1, '#library')]
WHO = r"""() => { const W = innerWidth, out = []
  for (const s of document.querySelectorAll('main *, nav *, [data-page] *')) { const q = getComputedStyle(s); if (/auto|scroll/.test(q.overflowX) && s.scrollWidth > s.clientWidth + 2) out.push(['scroller', s.tagName, s.className.slice(0, 120), s.getAttribute('aria-label'), s.scrollWidth, s.clientWidth]) }
  for (const e of document.querySelectorAll('main *, nav *, [data-page] *')) { const r = e.getBoundingClientRect(); if (r.width && r.right > W + 1.5 && e.checkVisibility?.()) out.push(['wide', e.tagName, (e.className.baseVal ?? e.className).slice(0, 140), (e.getAttribute('aria-label') || e.textContent).replace(/\s+/g, ' ').slice(0, 50), Math.round(r.left), Math.round(r.right), Math.round(r.width)]) }
  return out.slice(0, 25) }"""
with sync_playwright() as pw:
    b = launch(pw)
    for (w, h), ts, at in CASES:
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', has_touch=True); g = c.new_page(); g.set_default_timeout(12000)
        g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', { theme: 'paper', ts: %s }); S('vnext-place', { b: 42, c: 3, v: 16 }); }" % ts)
        g.goto(NEXT + at); g.wait_for_selector('#boot', state='detached', timeout=12000); g.wait_for_timeout(1200)
        print('CASE', w, h, ts, at, flush=True)
        for x in g.evaluate(WHO): print('  ', json.dumps(x), flush=True)
        c.close()
    print('ALL OK', flush=True); os._exit(0)
