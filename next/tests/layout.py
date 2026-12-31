"""Where every line of words stands in v3 and in the trial, for the same page: what is missing, what moved, what has another size or weight.
It says it in words, so it can be read where pictures can't be seen.  PAGES=home,home2,read,library,search,journal  SIZE=390x844  LOOK=eink  TS=1"""
from pair import *
import re
PAGES = os.environ.get('PAGES', 'home,home2,read,library,search,journal').split(','); W, H = map(int, os.environ.get('SIZE', '390x844').split('x')); LOOK = os.environ.get('LOOK', 'eink'); TS = float(os.environ.get('TS', '1'))
# every piece of words that can be seen, with its box and how it is written
BOXES = r"""() => {
  const out = [], W = innerWidth, H = innerHeight, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let n; (n = w.nextNode());) {
    const t = n.textContent.replace(/\s+/g, ' ').trim(); if (!t) continue
    const e = n.parentElement; if (!e || e.closest('[aria-hidden=true], script, style, template, #boot, svg')) continue
    if (!e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true })) continue
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (!b.width || !b.height || b.bottom <= 0 || b.top >= H || b.right <= 0 || b.left >= W) continue
    const s = getComputedStyle(e); out.push({ t: t.slice(0, 48), x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), f: s.fontSize, g: s.fontWeight, fam: s.fontFamily.split(',')[0].replace(/["']/g, ''), c: s.color, lh: s.lineHeight })
  }
  // and the controls without words: their names and boxes
  for (const e of document.querySelectorAll('button[aria-label], [role=button][aria-label], input')) { if (!e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) || e.closest('[aria-hidden=true], #boot')) continue; const b = e.getBoundingClientRect(); if (!b.width || b.bottom <= 0 || b.top >= H) continue; out.push({ t: '[' + (e.getAttribute('aria-label') || e.placeholder || e.type).slice(0, 40) + ']', x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), f: '', g: '', fam: '', c: '', lh: '' }) }
  return out
}"""
def norm(t): return re.sub(r'[’‘]', "'", t).lower()
def report(name, A, B):
    a, b = A.evaluate(BOXES), B.evaluate(BOXES); print(f'\n=== {name}: v3 {len(a)} pieces, trial {len(b)}', flush=True)
    used = set(); out = []
    for x in a:
        m = [i for i, y in enumerate(b) if i not in used and norm(y['t']) == norm(x['t'])]
        if not m: out.append(f"  only v3   {x['t']!r} at {x['x']},{x['y']} {x['w']}x{x['h']} {x['f']} {x['g']} {x['fam']}"); continue
        i = min(m, key=lambda i: abs(b[i]['y'] - x['y']) + abs(b[i]['x'] - x['x'])); used.add(i); y = b[i]
        d = []
        if abs(x['x'] - y['x']) > 1 or abs(x['y'] - y['y']) > 1: d.append(f"at {x['x']},{x['y']} / {y['x']},{y['y']}")
        if abs(x['w'] - y['w']) > 1 or abs(x['h'] - y['h']) > 1: d.append(f"size {x['w']}x{x['h']} / {y['w']}x{y['h']}")
        for k in ('f', 'g', 'fam', 'c', 'lh'):
            if x[k] != y[k]: d.append(f"{k} {x[k]} / {y[k]}")
        if d: out.append(f"  differs   {x['t']!r}: " + '; '.join(d))
    for i, y in enumerate(b):
        if i not in used: out.append(f"  only trial {y['t']!r} at {y['x']},{y['y']} {y['w']}x{y['h']} {y['f']} {y['g']} {y['fam']}")
    print('\n'.join(out[:80]) or '  the same', flush=True)
    if len(out) > 80: print(f'  … {len(out) - 80} more', flush=True)

V3TAB = {'home': 'home', 'home2': 'home', 'read': 'read', 'library': 'library', 'search': 'search', 'journal': 'notes'}
HASH = {'home': '', 'home2': '', 'read': '#read', 'library': '#library', 'search': '#search', 'journal': '#journal'}
with sync_playwright() as pw:
    b = launch(pw)
    for p in PAGES:
        (c1, A), (c2, B) = pair(b, LOOK, (W, H), reduced_motion='reduce', prefs={'ts': TS} if TS != 1 else None)
        A.evaluate("t => __vbApp.setState({ tab: t, stack: [], overlay: null, toast: null, welcome: false })", V3TAB[p])
        B.evaluate("() => { localStorage.setItem('vnext-me', '{\"skip\":1}'); localStorage.setItem('vnext-gs', '{\"off\":1}'); }"); B.goto(NEXT + HASH[p]); settle(A, 3); settle(B, 4)
        if p == 'home2':
            A.evaluate("() => { document.querySelector('.hqx').scrollTop = 560 }"); B.evaluate("() => { document.querySelector('main .overflow-y-auto').scrollTop = 560 }"); settle(A); settle(B)
        report(f'{p} {W}x{H} {LOOK}', A, B); c1.close(); c2.close()
print('ALL OK', flush=True); os._exit(0)
