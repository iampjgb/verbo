"""Where every line of words stands in v3 and in the trial, for the same page: what is missing, what moved, what has another size or weight.
It says it in words, so it can be read where pictures can't be seen.  PAGES=home,home2,read,library,search,journal  SIZE=390x844  LOOK=eink  TS=1"""
from pair import *
import base64, re
_S = (Path(__file__).parent / 'study_look.py').read_text(); exec(_S[_S.index('\nOVER = '):_S.index('\ndef line(')]) # over(): the two pictures laid on each other
PAGES = os.environ.get('PAGES', 'home,home2,read,library,search,journal,study,studych,menu').split(','); W, H = map(int, os.environ.get('SIZE', '390x844').split('x')); LOOK = os.environ.get('LOOK', 'eink'); TS = float(os.environ.get('TS', '1'))
# every piece of words that can be seen, with its box and how it is written
BOXES = r"""(sel) => {
  const root = (sel && document.querySelector(sel)) || document.body, out = [], W = innerWidth, H = innerHeight, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  for (let n; (n = w.nextNode());) {
    const t = n.textContent.replace(/\s+/g, ' ').trim(); if (!t) continue
    const e = n.parentElement; if (!e || e.closest('script, style, template, #boot, svg, .sr-only')) continue // words shown but hidden from screen readers count; words only said don't
    if (!e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true })) continue
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (!b.width || !b.height || b.bottom <= 0 || b.top >= H || b.right <= 0 || b.left >= W) continue
    const s = getComputedStyle(e); out.push({ t: t.slice(0, 48), x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), f: s.fontSize, g: s.fontWeight, fam: s.fontFamily.split(',')[0].replace(/["']/g, ''), c: s.color, lh: s.lineHeight })
  }
  // and the controls without words: their names and boxes
  for (const e of root.querySelectorAll('button[aria-label], [role=button][aria-label], input')) { if (!e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) || e.closest('[aria-hidden=true], #boot')) continue; const b = e.getBoundingClientRect(); if (!b.width || b.bottom <= 0 || b.top >= H) continue; out.push({ t: '[' + (e.getAttribute('aria-label') || e.placeholder || e.type).slice(0, 40) + ']', x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height), f: '', g: '', fam: '', c: '', lh: '' }) }
  return out
}"""
def norm(t): return re.sub(r'[’‘]', "'", t).lower()
def report(name, A, B, sa=None, sb=None):
    a, b = A.evaluate(BOXES, sa), B.evaluate(BOXES, sb); print(f'\n=== {name}: v3 {len(a)} pieces, trial {len(b)}', flush=True)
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

V3TAB = {'ropts': 'read', 'display': 'read', 'passage': 'read', 'version': 'read', 'verse': 'read', 'home': 'home', 'home2': 'home', 'read': 'read', 'library': 'library', 'search': 'search', 'journal': 'notes', 'study': 'read', 'studych': 'read', 'menu': 'home'}
HASH = {'ropts': '#read', 'display': '#read', 'passage': '#read', 'version': '#read', 'verse': '#read', 'home': '', 'home2': '', 'read': '#read', 'library': '#library', 'search': '#search', 'journal': '#journal', 'study': '#read', 'studych': '#read', 'menu': ''}
with sync_playwright() as pw:
    b = launch(pw)
    for p in PAGES:
        (c1, A), (c2, B) = pair(b, LOOK, (W, H), reduced_motion='reduce', prefs={'ts': TS} if TS != 1 else None)
        A.evaluate("t => __vbApp.setState({ tab: t, stack: [], overlay: null, toast: null, welcome: false })", V3TAB[p])
        B.evaluate("() => { localStorage.setItem('vnext-me', '{\"skip\":1}'); localStorage.setItem('vnext-gs', '{\"off\":1}'); }"); B.goto(NEXT + HASH[p]); settle(A, 3); settle(B, 4)
        if p == 'home2':
            A.evaluate("() => { document.querySelector('.hqx').scrollTop = 560 }"); B.evaluate("() => { document.querySelector('main .overflow-y-auto').scrollTop = 560 }"); settle(A); settle(B)
        try:
            if p in ('study', 'studych'):
                A.evaluate("s => __vbApp.setState({ tab: 'read', stack: [], overlay: 'study', studyScope: s, studyV: 16 })", 'verse' if p == 'study' else 'chapter')
                B.locator('.t[data-go$="-16"]').first.evaluate('e => e.click()'); settle(B); B.get_by_role('button', name='Study', exact=True).click(); settle(B, 2)
                if p == 'studych': B.locator('dialog[open]').get_by_role('button', name=re.compile('^(Whole chapter|Chapter)')).first.click()
            if p in ('ropts', 'display', 'passage', 'version'):
                A.evaluate("o => __vbApp.setState(o === 'passage' ? { overlay: o, pFor: null, pStep: 'chapters', pBook: __vbApp.state.book, pQuery: '' } : { overlay: o })", p)
                B.get_by_role('button', name={'ropts': 'Reading options', 'display': 'Reading options', 'passage': re.compile(', go to a chapter$'), 'version': re.compile(', change Bible version$')}[p]).first.click(); settle(B, 2)
                if p == 'display': B.locator('dialog[open]').get_by_role('button', name=re.compile('Text and display')).click(); settle(B, 2)
            if p == 'verse':
                A.evaluate("() => __vbApp.setState({ sel: 16, selR: null, overlay: 'verse', flash: null, studyScope: 'verse', studyV: 16, vmore: false })"); B.locator('.t[data-go$="-16"]').first.evaluate('e => e.click()'); settle(B, 2)
            if p == 'menu': A.evaluate("() => __vbApp.setState({ overlay: 'menu' })"); B.get_by_role('button', name='Open menu').first.click()
            settle(A, 2); settle(B, 2)
        except Exception as e: print('could not open', p, str(e)[:200], flush=True)
        R = {'ropts': ('.sheet', 'dialog[open]'), 'display': ('.sheet', 'dialog[open]'), 'passage': ('.sheet', 'dialog[open]'), 'version': ('.sheet', 'dialog[open]'), 'verse': ('.vbar', '[role=toolbar][aria-label="Verse tools"]'), 'study': ('.sheet[aria-label="Study"]', 'dialog[open]'), 'studych': ('.sheet[aria-label="Study"]', 'dialog[open]'), 'menu': ('.drawer', 'nav[data-drawer]')}.get(p, (None, None))
        for g in (A, B): g.evaluate("() => { document.activeElement?.blur(); window.__vbApp?.setState({ toast: null }) }")
        settle(A); settle(B); report(f'{p} {W}x{H} {LOOK}', A, B, *R)
        o = over(A, B) if os.environ.get('OVER') else []
        if o: print(f'OVER {p} {W}x{H} {LOOK}: {len(o)} squares differ', o[:30], flush=True)
        if os.environ.get('PICS'):
            for w, g in (('live', A), ('trial', B)): g.bring_to_front(); print(f'PIC {p}-{W}-{w} ' + base64.b64encode(g.screenshot(type='jpeg', quality=60, animations='disabled')).decode(), flush=True)
        c1.close(); c2.close()
print('ALL OK', flush=True); os._exit(0)
