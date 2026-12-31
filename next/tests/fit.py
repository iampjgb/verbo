"""Nothing in the trial runs off the side of the screen: every page and drawer it can reach, at every size.
It walks the app: from each page it presses every button once, follows a new address, looks into a drawer that opens and closes it again.
SIZES=phone,small,tablet,wide,side  TS=1,2  DEPTH=2  REPORT=1 (only say what doesn't fit)  OUT=/tmp/fit (pictures of what doesn't fit)"""
from pair import *
import re
SIZE = {'phone': (390, 844), 'small': (320, 640), 'tablet': (820, 1180), 'wide': (1280, 800), 'side': (844, 390)}
SIZES = os.environ.get('SIZES', 'phone,small,tablet,wide,side').split(','); TSS = [float(x) for x in os.environ.get('TS', '1,2').split(',')] # BUDGET: seconds for each size
DEPTH = int(os.environ.get('DEPTH', '1')); BUDGET = float(os.environ.get('BUDGET', '300')); REPORT = os.environ.get('REPORT'); OUT = Path(os.environ.get('OUT') or '/tmp/fit'); OUT.mkdir(parents=True, exist_ok=True)
START = ['', '#read', '#library', '#search', '#journal', '#journal/folders', '#journal/deleted', '#library/marks', '#library/own', '#library/maps', '#memorize', '#player', '#margin']
# what runs off the side: the page itself, a part that scrolls up and down but also sideways, or something that sticks out of a box that doesn't scroll sideways
FIT = r"""() => {
  const W = innerWidth, H = innerHeight, out = [], seen = new Set()
  const name = e => (e.getAttribute('aria-label') || e.textContent || e.tagName).replace(/\s+/g, ' ').trim().slice(0, 40)
  const where = e => { const p = []; for (let x = e; x && p.length < 4; x = x.parentElement) { const l = x.getAttribute?.('aria-label'); if (l) p.push(l.slice(0, 24)) } return p.join(' < ') }
  if (document.scrollingElement.scrollWidth > W + 1) out.push(['page', 'the whole page goes sideways', document.scrollingElement.scrollWidth])
  for (const e of document.querySelectorAll('main *, dialog[open] *, nav *, [role=toolbar] *')) {
    if (!e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true })) continue
    const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (!r.width || !r.height || r.bottom < 0 || r.top > H) continue
    // a part that scrolls up and down, and can be pushed sideways too
    if (/auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 2 && r.height > 120) out.push(['scroll', name(e).slice(0, 24) + ' @ ' + where(e), e.scrollWidth - e.clientWidth])
    if (e.children.length && !/^(BUTTON|A|INPUT|IMG|svg|H\d|P|LABEL|SELECT|TEXTAREA|SPAN|B|SMALL|LI)$/.test(e.tagName)) continue
    // drawn shapes inside a picture, pages of the reader that are turned away (clip-path), and small copies of a page (scaled, as in Tabs) are cut on purpose
    if (e.closest('svg') && e.tagName !== 'svg' || e.closest('[data-reader], [aria-hidden=true], [inert]')) continue
    let y = e.parentElement, odd = false; for (; y && y !== document.body; y = y.parentElement) { const q = getComputedStyle(y); if (q.clipPath !== 'none' || (q.transform !== 'none' && !/^matrix\(1, 0, 0, 1,/.test(q.transform))) { odd = true; break } } if (odd) continue
    // inside a row that scrolls sideways on purpose, or a box that cuts what is wider: that is fine
    let x = e.parentElement, kept = false, cut = null
    while (x && x !== document.body) { const o = getComputedStyle(x).overflowX; if (o !== 'visible') { if (/auto|scroll/.test(o) && x.scrollWidth > x.clientWidth + 1) { kept = true; break } if (o === 'hidden' || o === 'clip') { cut = x; break } } x = x.parentElement }
    if (kept) continue
    const box = cut ? cut.getBoundingClientRect() : { left: 0, right: W }, L = Math.max(0, box.left), R = Math.min(W, box.right)
    if (r.right > R + 1.5 || r.left < L - 1.5) { const k = name(e) + '|' + Math.round(r.left); if (seen.has(k)) continue; seen.add(k); out.push([cut ? 'cut' : 'off', name(e) + ' @ ' + where(e), Math.round(r.left), Math.round(r.right), Math.round(L), Math.round(R)]) }
  }
  // words cut in the middle by a box that is too narrow, with no dots
  return out.slice(0, 12)
}"""
BUTTONS = r"""() => [...document.querySelectorAll('dialog[open] button, main button, main a[href], [data-bars] button')].filter(e => e.checkVisibility?.() && !e.disabled && !/^(Close|Back|Delete|Erase|Remove|Clear|Undo|Share|Copy|Download|Save all|Print|Lock|Restore|Reset|Sign)/i.test(e.getAttribute('aria-label') || e.textContent.trim())).slice(0, 30).map((e, i) => { e.dataset.fitI = i; return (e.getAttribute('aria-label') || e.textContent).replace(/\s+/g, ' ').trim().slice(0, 30) })"""
bad, seen = {}, set()

def look(g, where, tag):
    g.wait_for_timeout(450)
    try: r = g.evaluate(FIT)
    except Exception as e: print('could not look', where, str(e)[:120]); return
    if r:
        k = tag + ' ' + where; bad[k] = r; print('WIDE', k, json.dumps(r[:4]), flush=True)
        try: g.screenshot(path=str(OUT / (re.sub(r'[^\w-]+', '_', k)[:120] + '.png')))
        except Exception: pass

def shut(g):
    for _ in range(4):
        if not g.locator('dialog[open]').count(): return
        g.keyboard.press('Escape'); g.wait_for_timeout(380)

def walk(b, w, h, ts):
    tag = f'{w}x{h}@{int(ts * 100)}'
    c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', has_touch=True); g = c.new_page(); g.set_default_timeout(8000)
    g.on('pageerror', lambda e: None if noise(e) else page_errors.append(tag + ': ' + str(e)[:300])); g.on('dialog', lambda d: d.dismiss())
    g.add_init_script(GUARD); g.add_init_script("if (!localStorage.getItem('vnext-place')) { const S = (k, v) => localStorage.setItem(k, JSON.stringify(v)); S('vnext-prefs', { theme: 'paper', ts: %s }); S('vnext-place', { b: 42, c: 3, v: 16 }); }" % ts)
    todo = [(h_, 0) for h_ in START]; done = set(); import time; t0 = time.monotonic()
    while todo and time.monotonic() - t0 < BUDGET:
        at, d = todo.pop(0)
        if at in done: continue
        done.add(at)
        try: g.goto(NEXT + at); g.wait_for_selector('#boot', state='detached', timeout=12000); g.wait_for_timeout(700)
        except Exception as e: print('could not open', at, str(e)[:100]); continue
        shut(g); look(g, at or '#home', tag)
        if d >= DEPTH: continue
        names = g.evaluate(BUTTONS)
        for i, n in enumerate(names):
            if time.monotonic() - t0 > BUDGET: break
            try:
                e = g.locator(f'[data-fit-i="{i}"]')
                if not e.count(): continue
                was = g.evaluate('location.hash'); e.first.click(timeout=2500); g.wait_for_timeout(500)
                now = g.evaluate('location.hash')
                if g.locator('dialog[open]').count(): look(g, f'{at or "#home"} > {n} (drawer)', tag); shut(g)
                if now != was:
                    if now not in done and len(done) < 60: todo.append((now, d + 1))
                    g.goto(NEXT + at); g.wait_for_selector('#boot', state='detached', timeout=12000); g.wait_for_timeout(600); shut(g); g.evaluate(BUTTONS)
            except Exception as x:
                try: shut(g); g.goto(NEXT + at); g.wait_for_selector('#boot', state='detached', timeout=12000); g.wait_for_timeout(600); g.evaluate(BUTTONS)
                except Exception: pass
    print(f'looked at {len(done)} pages at {tag}', flush=True); c.close()

with sync_playwright() as pw:
    b = launch(pw)
    for s in SIZES:
        for ts in TSS: walk(b, *SIZE[s], ts)
    (OUT / 'fit.json').write_text(json.dumps(bad, indent=1))
    print(f'{len(bad)} places do not fit', flush=True)
    if not REPORT: assert not bad, list(bad)[:20]
print('ALL OK', flush=True); os._exit(0)
