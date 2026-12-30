"""Takes the fixed lists the trial needs (book names, colours, verse and word of the day, people) out of the live app, so both show the same.
Run after a change in app.js:  python3 next/tools/extract.py"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
out = ROOT / 'next/src/gen'
src = (ROOT / 'app.js').read_text(encoding='utf-8')
# the lists live inside one function, so the page is given a copy of app.js that also hands them out
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__lists = { books: D.books, themes: THEMES, votd: VOTD, wotd: WOTD, red: RED, tl: TL_BK, bkn: BKN, hl: HL, dots: HL_DOTD, abbr: ABBR, face: faceUrl }; }, 0);\nconst RED = {", 1)
with sync_playwright() as p:
    b = launch(p); c = b.new_context(service_workers='block'); g = c.new_page(); g.on('pageerror', lambda e: print('page error', e)); g.goto(URL)
    g.wait_for_function('window.__vbApp && window.__lists')
    g.evaluate('__vbApp.stLoad()')
    g.wait_for_function("__vbApp._fx && (__vbApp.hmPerson(), __vbApp._hmPpl && __vbApp._hmPpl.length > 5)", timeout=60000)
    g.wait_for_timeout(4000)
    L = g.evaluate("""() => { const l = window.__lists, ppl = __vbApp._hmPpl.map(f => { let w = ''; try { w = f.who || ''; } catch (e) {} const n = +String(f.id).replace(/\\D/g, ''); return [f.name.replace(/\\s*\\(.*\\)\\s*$/, ''), f.count, w, l.face(n) || '', String(f.id)]; });
      return { app: { books: l.books, themes: l.themes, red: l.red, hl: l.hl, dots: l.dots, tl: l.tl, bkn: l.bkn, abbr: l.abbr }, today: { votd: l.votd, wotd: l.wotd, people: ppl } }; }""")
    for k, v in L.items():
        (out / f'{k}.json').write_text(json.dumps(v, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print({k: len(v) for k, v in L['app'].items()}, len(L['today']['people']), L['today']['people'][:3], sum(1 for x in L['today']['people'] if x[3]))
    b.close()
import os; os._exit(0)
