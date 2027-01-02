"""Takes the fixed lists Search needs (old and Hebrew book names, Tagalog and other names, corrections) out of the live app, so both read the same.
Run after a change in app.js:  python3 next/tools/extract_search.py"""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
SWAP['app.js'] = lambda t: t.replace('const RED = {', "setTimeout(() => { window.__lists = { abbr: ABBR, abbr2: ABBR2, old: REF_OLD, heb: HEB_BK, tl: TL_IX, groups: BK_GRP.map(g => [g[0], g[2], g[4], g[5]]), lexN: LEX_N, notPl: PL_NOT, newP: PP_NEW.map(x => [x[0], x[1], x[3]]), who: Object.fromEntries(Object.entries(PP_WHO).map(x => [x[0], x[1][0]])), facts: Object.values(D.facts).map(f => f.name.toLowerCase()), colors: HL_NAMES }; }, 0);\nconst RED = {", 1)
with sync_playwright() as p:
    b = launch(p); g = b.new_context(service_workers='block').new_page(); g.on('pageerror', lambda e: print('page error', e)); g.goto(URL)
    g.wait_for_function('window.__lists')
    L = g.evaluate('window.__lists')
    (ROOT / 'next/src/search/lists.json').write_text(json.dumps(L, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    print({k: len(v) for k, v in L.items()}, L['facts'], L['groups'], L['newP'][0][:2])
    b.close()
import os; os._exit(0)
