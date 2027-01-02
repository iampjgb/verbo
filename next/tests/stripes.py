"""Zee's rule for the whole app: "Never ever use bordered like this whether side or top or bottom throughout the app."
No coloured line along one edge of a card, a quote, a mark or anything else: a border on some sides and not the others,
or a shadow that draws one. Checked in the code, and on the pages as the browser draws them, in the e-ink and dark looks.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import json, re, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); tmp = Path(tempfile.mkdtemp())

# --- in the code: Tailwind's one-side borders, the same in CSS, and inset shadows that draw one edge
ONE = re.compile(r"""(?x)
  (?<![\w-])border-(?:[ltrbsexy]|block|inline)(?:-[\w\[\].%/-]+)?(?![\w-])    # border-l, border-b-2, border-s-primary, border-x
| border-(?:left|right|top|bottom|inline-start|inline-end|block-start|block-end|inline|block)(?:-(?:width|color|style))?\s*:
| inset[_ ]-?\d+(?:\.\d+)?px[_ ]-?\d                                       # shadow-[inset_3px_0...] or inset 3px 0
""")
bad = []
for p in sorted((R / 'next/src').rglob('*')):
    if p.suffix not in ('.ts', '.tsx', '.css'): continue
    for i, line in enumerate(p.read_text().splitlines(), 1):
        for m in ONE.finditer(line):
            t = m.group(0)
            if re.match(r'inset[_ ]0(px)?[_ ]0', t): continue # a ring on every side
            bad.append(f'{p.relative_to(R)}:{i}: {t}')
for p in sorted((R / 'next/dist/assets').glob('*.css')):
    css = p.read_text()
    for m in re.finditer(r'border-(?:left|right|top|bottom|inline-start|inline-end|block-start|block-end)(?:-width)?:\s*([^;}]+)', css):
        rule = css[css.rfind('}', 0, m.start()) + 1:css.find('{', css.rfind('}', 0, m.start()))].strip()
        if rule == 'hr': continue # Tailwind's starting rule for a dividing line; any that shows is checked on the page below
        if not re.match(r'\s*(0|none|0px)\s*$', m.group(1)): bad.append(f'{p.name}: {rule} {m.group(0)[:80]}')
assert not bad, 'one-sided borders in the code:\n' + '\n'.join(bad)
# and every colour of the screens comes from the tokens in styles.css, not written into a class
loose = [f'{p.relative_to(R)}:{i}: {m.group(0)}' for p in sorted((R / 'next/src').rglob('*.tsx')) for i, line in enumerate(p.read_text().splitlines(), 1) for m in re.finditer(r'(?<![\w-])(?:bg|text|border|fill|stroke|from|to|via|ring|outline|decoration|shadow)-\[(?:#|rgb|hsl)[^\]]*\]', line)]
assert not loose, 'colours written into classes; add a token to styles.css:\n' + '\n'.join(loose)
print('ok code')

# --- on the page: every element and its ::before and ::after
LOOK = """() => { const out = [], px = v => parseFloat(v) || 0;
 const seen = (e, pseudo) => { const s = getComputedStyle(e, pseudo); if (pseudo && (s.content === 'none' || s.content === 'normal')) return; if (s.display === 'none' || s.visibility === 'hidden') return;
  if (pseudo && s.transform && s.transform !== 'none') return; // a tick drawn with two borders and turned: not an edge
  const w = ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' || s['border' + k + 'Style'] === 'hidden' ? 0 : px(s['border' + k + 'Width']));
  const on = w.filter(x => x > 0).length; let why = '';
  if (on && on < 4) why = 'border ' + w.join(' ');
  for (const m of (s.boxShadow || '').matchAll(/inset[^,]*|[^,]*inset/g)) { const n = (m[0].match(/-?\\d*\\.?\\d+px/g) || []).map(px); if (n.length >= 2 && (n[0] || n[1]) && !(n[3] > 0)) why = 'inset shadow ' + m[0].trim(); }
  if (why) { const r = e.getBoundingClientRect(); if (r.width && r.height) out.push((e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\\s+/).slice(0, 4).join('.') : '') + (pseudo || '')) + ': ' + why + ' «' + (e.textContent || '').trim().slice(0, 30) + '»'); } };
 for (const e of document.querySelectorAll('body *')) { seen(e); seen(e, '::before'); seen(e, '::after'); }
 return out; }"""
NOTE = {'app': 'verbo', 'kind': 'backup', 'v': 1, 'meta': {'notes': [{'id': 'look', 'title': 'Every kind of mark', 'body': '', 'kind': 'note', 'book': 'Other', 'method': 'Blank', 'tags': ['hope'], 'createdAt': 1790000000000, 'updatedAt': 1790000000005,
    'html': '<h1>Big</h1><p>See <span class="ref" data-r="John 3:16">John 3:16</span> and <mark class="h-gold">gold</mark> <mark class="h-blue">blue</mark></p><blockquote>quoted words</blockquote><ul class="chk"><li data-done="0">one</li><li data-done="1">two</li></ul><hr><p class="sm">small</p>'}]}, 'local': {'verbo-read': json.dumps({'hl': {'John 1:1': 'gold', 'John 1:2': 'blue'}})}}
(tmp / 'look.json').write_text(json.dumps(NOTE))
PAGES = ['', '#read', '#search', '#library', '#journal', '#journal/folders', '#memorize', '#player', '#library/own']

with sync_playwright() as pw:
    b = launch(pw); found = {}
    for theme in ('eink', 'dark'):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.goto(NEXT + '#journal'); g.evaluate("t => { const p = JSON.parse(localStorage.getItem('vnext-prefs') || '{}'); localStorage.setItem('vnext-prefs', JSON.stringify({ ...p, theme: t })) }", theme)
        g.reload(); g.get_by_role('heading', name='Journal').wait_for()
        g.get_by_role('button', name='Bring in or save notes').click(); g.locator('dialog input[type=file]').set_input_files(str(tmp / 'look.json')); g.get_by_text('1 note added').wait_for(timeout=30000); found[theme + ' sheet'] = g.evaluate(LOOK)
        g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
        for h in PAGES:
            g.evaluate("h => { location.hash = h; dispatchEvent(new PopStateEvent('popstate')); }", h); g.wait_for_timeout(1500); found[theme + ' ' + (h or 'home')] = g.evaluate(LOOK)
        g.evaluate("() => { location.hash = '#note-look'; dispatchEvent(new PopStateEvent('popstate')); }"); g.wait_for_selector('.ned'); g.wait_for_timeout(800); found[theme + ' note'] = g.evaluate(LOOK)
        g.evaluate("() => { location.hash = '#read'; dispatchEvent(new PopStateEvent('popstate')); }"); g.wait_for_selector('.verse'); g.wait_for_timeout(800); g.locator('.verse').nth(2).locator('.t').first.click(); g.wait_for_timeout(900); found[theme + ' verse chosen'] = g.evaluate(LOOK)
        c.close()
    left = {k: v for k, v in found.items() if v}
    assert not left, 'one-sided borders on the page:\n' + '\n'.join(f'{k}: {x}' for k, v in left.items() for x in v[:20])
    print('ok pages:', ', '.join(found))
    errs = [e for e in page_errors if not noise(e)]; assert not errs, errs
print('ok stripes')
