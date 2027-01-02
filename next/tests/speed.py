"""Times the trial and the live app in the same way, on a computer slowed down 4 times (Chrome).  The trial does much less, so its numbers show a lower limit, not a like-for-like win."""
import json, os, statistics as st, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); N = int(os.environ.get('N', 5))
SEE = "s => new Promise(r => { const t = performance.now(), f = () => { const e = document.querySelector(s); if (e && e.getClientRects().length) requestAnimationFrame(() => requestAnimationFrame(() => r(performance.now() - t))); else setTimeout(f, 4); }; f(); })"
TAP = "([a, s]) => new Promise(r => { const t = performance.now(); document.querySelector(a).click(); const f = () => { const e = document.querySelector(s); if (e && e.getClientRects().length) requestAnimationFrame(() => requestAnimationFrame(() => r(performance.now() - t))); else setTimeout(f, 4); }; f(); })"
APPS = {'live': (URL, '.hqx .hqc', '.navb[aria-label=Read]', '.rinf .verse[data-v="16"]', '.rinf .verse[data-v="16"] .xrverse-action', '.vbar', '.rinf'),
        'trial': (NEXT, 'section[aria-label="Continue reading"]', 'nav button[aria-label=Read]', '#v999-16', '#v999-16 .t', '[role=toolbar]', '[data-reader]')}
out = {}
with sync_playwright() as p:
    b = launch(p)
    for name, (u, home, read, verse, tap, bar, sc) in APPS.items():
        c = b.new_context(viewport={'width': 390, 'height': 844}); g = c.new_page(); g.set_default_timeout(20000); T = {k: [] for k in ('start', 'read', 'tap', 'longest wait while scrolling', 'memory MB')}
        g.add_init_script("if (location.protocol !== 'about:') localStorage.removeItem('verbo-where'); if (location.protocol !== 'about:' && !localStorage.getItem('verbo-read')) { const S = (k, v) => localStorage.setItem(k, typeof v == 'string' ? v : JSON.stringify(v)); S('verbo-welcomed', '1'); S('verbo-read', { book: 'John', ch: 3, v: 16, hl: {} }); S('vnext-place', { b: 42, c: 3, v: 16 }); }")
        g.goto(u); g.wait_for_selector(home); g.wait_for_timeout(15000) # the first visit, and its offline copy
        cd = c.new_cdp_session(g); cd.send('Emulation.setCPUThrottlingRate', {'rate': 4})
        for _ in range(N):
            g.goto('about:blank'); g.goto(u + '', wait_until='commit'); g.evaluate(SEE, home); T['start'].append(g.evaluate('performance.now()')); g.wait_for_timeout(5000)
            T['read'].append(g.evaluate(TAP, [read, verse])); g.wait_for_timeout(3000); T['tap'].append(g.evaluate(TAP, [tap, bar])); g.wait_for_timeout(600); g.keyboard.press('Escape')
            T['longest wait while scrolling'].append(g.evaluate("""s => new Promise(r => { const e = document.querySelector(s); let m = 0, l = performance.now(), n = 0; e.dispatchEvent(new WheelEvent('wheel')); const f = t => { m = Math.max(m, performance.now() - l); l = performance.now(); e.scrollTop += 60; if (++n < 240) requestAnimationFrame(f); else r(m); }; requestAnimationFrame(f); })""", sc))
            cd.send('HeapProfiler.collectGarbage'); T['memory MB'].append(g.evaluate('performance.memory.usedJSHeapSize / 1e6'))
        out[name] = {k: [round(st.median(v)), round(max(v))] for k, v in T.items()}; c.close()
    print(json.dumps(out, indent=1), flush=True)
os._exit(0)
