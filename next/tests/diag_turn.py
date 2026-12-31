"""Diagnostic: in Compare, opening a drawer must not move the page. Prints scrollTop around each step."""
import os, re
os.environ.setdefault('OUT', '/tmp/diag')
from pair import *
BK = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
with sync_playwright() as pw:
    b = launch(pw)
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', reduced_motion='reduce'); g = c.new_page(); g.set_default_timeout(30000)
    g.add_init_script(GUARD); g.goto(NEXT)
    g.evaluate("""([p, q, v]) => { for (const [k, o] of [['place', p], ['prefs', q], ['view', v]]) localStorage.setItem('vnext-' + k, JSON.stringify(o)); }""", [{'b': 42, 'c': 3, 'v': 1}, {'theme': 'eink', 'ver': 'BSB', 'fs': 18}, {'layout': 'compare', 'ver2': 'KJV'}])
    g.goto(NEXT + '?1#read'); g.wait_for_selector('[data-reader] section [data-go]'); g.wait_for_timeout(1200)
    g.evaluate("""() => { window.__log = []; const s = document.querySelector('[data-reader]'); let last = s.scrollTop;
      const o = () => { if (s.scrollTop !== last) { __log.push([performance.now() | 0, last, s.scrollTop, (document.activeElement || {}).tagName + '.' + ((document.activeElement || {}).getAttribute?.('aria-label') || ''), !!document.querySelector('dialog[open]'), new Error().stack.split('\\n').slice(1, 4).join(' | ')]); last = s.scrollTop } requestAnimationFrame(o) }; o()
      const d = Object.getOwnPropertyDescriptor(Element.prototype, 'scrollTop'); Object.defineProperty(s, 'scrollTop', { get() { return d.get.call(this) }, set(v) { __log.push(['set', d.get.call(this), v, new Error().stack.split('\\n').slice(1, 5).join(' | ')]); d.set.call(this, v) } })
      for (const k of ['scrollTo', 'scrollBy', 'scrollIntoView']) { const f = Element.prototype[k]; Element.prototype[k] = function (...a) { if (this === s || s.contains(this)) __log.push([k, this.tagName, JSON.stringify(a), new Error().stack.split('\\n').slice(1, 4).join(' | ')]); return f.apply(this, a) } }
    }""")
    for i in range(24): g.keyboard.press('Tab'); g.wait_for_timeout(40)
    g.wait_for_timeout(500); print('after tabs', g.evaluate("document.querySelector('[data-reader]').scrollTop"), g.evaluate('__log.length'), flush=True); g.evaluate('__log.length = 0')
    g.evaluate('document.activeElement.blur()'); g.wait_for_timeout(300)
    print('before', g.evaluate("document.querySelector('[data-reader]').scrollTop"), flush=True)
    g.get_by_role('button', name=re.compile('^Right version')).click(); g.locator('dialog[open]').wait_for(); g.wait_for_timeout(400)
    print('open', g.evaluate("document.querySelector('[data-reader]').scrollTop"), json.dumps(g.evaluate('__log'))[:3000], flush=True); g.evaluate('__log.length = 0')
    g.keyboard.press('ArrowRight'); g.wait_for_timeout(300)
    print('arrow', g.evaluate("document.querySelector('[data-reader]').scrollTop"), json.dumps(g.evaluate('__log'))[:3000], flush=True)
    print('ALL OK', flush=True); os._exit(0)
