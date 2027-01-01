import os, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
with sync_playwright() as p:
    b = launch(p); c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.on('pageerror', lambda e: print('ERR', e))
    for u in ('#library/cm/mhc/42/3/16', '#library/cm/mh/42/3/16', '#library/cm/mhc/42/3/22'):
        g.goto('about:blank'); g.goto(NEXT + u); g.evaluate("() => { const d = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop'); window.__log = []; Object.defineProperty(Element.prototype, 'scrollTop', { get() { return d.get.call(this) }, set(v) { if (this.querySelector?.(':scope > .uhtml')) window.__log.push([Math.round(performance.now()), Math.round(v), new Error().stack.split('\\n').slice(2, 5).map(x => x.trim().slice(0, 60)).join(' < ')]); d.set.call(this, v) } }) }")
        for t in (300, 700, 2000, 3000): g.wait_for_timeout(t); print(u, t, g.evaluate("() => { const t = document.querySelector('.uhtml'); return t && [location.hash, t.parentElement.scrollTop, t.parentElement.scrollHeight, [...t.querySelectorAll('[id]')].map(e => e.id).slice(0, 5), JSON.stringify(history.state).slice(0, 200)] }"))
        for x in g.evaluate('window.__log')[:12]: print('  ', x)
