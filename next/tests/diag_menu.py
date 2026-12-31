"""Diagnostic: Escape twice from Settings in the side menu."""
import json, os, re
import menu as M
from menu import *
STATE = """() => ({ hash: location.hash, st: JSON.stringify(history.state), len: history.length, dlg: [...document.querySelectorAll('dialog')].map(d => (d.open ? 'open:' : 'shut:') + d.getAttribute('aria-label') + ':' + d.className.slice(0, 40)), low: [...document.querySelectorAll('[data-low]')].map(e => e.getAttribute('aria-label') + ':' + (e.checkVisibility ? e.checkVisibility() : '?')), drawer: [...document.querySelectorAll('[data-drawer]')].map(e => e.tagName + ':' + (e.checkVisibility ? e.checkVisibility() : '?')), act: document.activeElement && (document.activeElement.tagName + '.' + (document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.slice(0, 20)) + '|' + document.activeElement.outerHTML.slice(0, 200) + '|' + (document.activeElement.parentElement || {}).outerHTML?.slice(0, 200) + '|inlow=' + !!document.activeElement.closest('[data-low]')), mv: document.documentElement.dataset.mv || '' })"""
with sync_playwright() as pw:
    b = launch(pw)
    for clock in (True,):
        c = b.new_context(viewport={'width': 390, 'height': 844}); g = c.new_page(); g.set_default_timeout(12000)
        if clock: g.clock.install(time=NOW)
        g.add_init_script(GUARD); g.goto(NEXT); g._trial = True; g.wait_for_selector('button[aria-label="Open menu"]'); g.wait_for_timeout(700)
        sett = (lambda: (g.clock.run_for(900), g.wait_for_timeout(500))) if clock else (lambda: g.wait_for_timeout(1400))
        g.evaluate("""() => { window.__k = []; document.addEventListener('keydown', e => __k.push(['kd', e.key, e.defaultPrevented, (e.target || {}).tagName]), true); document.addEventListener('keydown', e => __k.push(['kd-bubble', e.key, e.defaultPrevented]));
          addEventListener('popstate', e => __k.push(['pop', e.isTrusted, location.hash, JSON.stringify(history.state)]), true); document.addEventListener('cancel', e => __k.push(['cancel', e.target.getAttribute('aria-label'), e.defaultPrevented]), true); document.addEventListener('close', e => __k.push(['close', e.target.getAttribute('aria-label')]), true) }""")
        g.get_by_role('button', name='Open menu').first.click(); g.wait_for_selector(S(g, '.drawer')); sett()
        print(clock, 'menu', json.dumps(g.evaluate(STATE)), flush=True)
        g.locator(S(g, '.drawer') + ' button').filter(has_text=re.compile('^\\s*Settings')).first.click(); sett()
        print(clock, 'settings', json.dumps(g.evaluate(STATE)), flush=True)
        at = g.locator('[data-low]').last; D = "document.documentElement"
        at.get_by_role('button', name=re.compile('Dark')).first.click(); sett(); print(clock, 'dark', json.dumps(g.evaluate(STATE)), flush=True)
        sl = at.get_by_role('slider', name='Brightness'); sl.fill('60'); sett(); sl.fill('100'); sett(); print(clock, 'slider', json.dumps(g.evaluate(STATE)), flush=True)
        at.get_by_role('button', name='Larger app text').click(); sett(); at.get_by_role('button', name=re.compile('^Larger text')).click(); sett(); print(clock, 'sizes', json.dumps(g.evaluate(STATE)), flush=True)
        at.get_by_role('button', name=re.compile('Lora')).first.click(); sett(); print(clock, 'lora', json.dumps(g.evaluate(STATE)), flush=True)
        at.get_by_role('button', name=re.compile('Airy|Wide|Relaxed', re.I)).first.click(); sett(); print(clock, 'airy', json.dumps(g.evaluate(STATE)), flush=True)
        for sw in ('Verse numbers', 'Words of Jesus in red'): at.get_by_role('switch', name=sw).click(); sett()
        print(clock, 'switches', json.dumps(g.evaluate(STATE)), flush=True); g.evaluate('__k.length = 0')
        g.keyboard.press('Escape'); sett(); print(clock, 'esc1', json.dumps(g.evaluate(STATE)), json.dumps(g.evaluate('__k')), flush=True); g.evaluate('__k.length = 0')
        g.keyboard.press('Escape'); sett(); print(clock, 'esc2', json.dumps(g.evaluate(STATE)), json.dumps(g.evaluate('__k')), flush=True)
        c.close()
    print('ALL OK', flush=True); os._exit(0)
