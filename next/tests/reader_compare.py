"""Compare and word by word (src/read/Compare.tsx) beside v3: the same picture, dot by dot, and what every button does.
  python3 next/tests/reader_compare.py            ONLY=pictures|grammar|functions   LOOK=dark   CASE=grk   OUT=/tmp/pictures   VERBO_TEST_ENGINE=webkit
Only the part between the top bar and the bottom menu is compared: those two belong to the reader and the app."""
import os, re
os.environ.setdefault('OUT', '/tmp/reader-compare')
from pair import *
ONLY, LOOK, CASE = (os.environ.get(k, '') for k in ('ONLY', 'LOOK', 'CASE'))
BK = [x[0] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books']]
IL = {'tr': True, 'me': True, 'gr': False, 'side': False}
HL = {'John 3:16': 'gold', 'John 3:18': 'blue', 'Matthew 17:20': 'green', 'Matthew 17:21': 'pink'}
# name: (book, chapter, verse), left, right, what else
CASES = {
    'kjv': (('John', 3, 16), 'BSB', 'KJV', {}), 'red-hl': (('John', 3, 14), 'BSB', 'WEB', {'hl': HL}),
    'heads': (('Genesis', 1, 24), 'BSB', 'ASD', {}), 'joined': (('Genesis', 5, 1), 'ASD', 'CEB', {}), 'joined-b': (('Genesis', 10, 1), 'BSB', 'HIL', {}),
    'psalm': (('Psalms', 51, 1), 'ASD', 'KJV', {}), 'ilo': (('1 Chronicles', 6, 76), 'ILO', 'BSB', {}), 'gap': (('Matthew', 17, 19), 'BSB', 'KJV', {'hl': HL}),
    'about': (('Luke', 1, 1), 'BSB', 'KJV', {}), 'small': (('John', 3, 16), 'BSB', 'KJV', {'fs': 14}), 'big': (('John', 3, 16), 'BSB', 'KJV', {'fs': 26}),
    'grk': (('John', 3, 16), 'BSB', 'GRK', {}), 'grk-plain': (('John', 3, 16), 'BSB', 'GRK', {'il': {'tr': False, 'me': False}}), 'grk-all': (('John', 3, 16), 'KJV', 'GRK', {'il': {'gr': True}, 'hl': HL}),
    'grk-side': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True}}), 'grk-side-all': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True, 'gr': True}}), 'grk-side-plain': (('John', 3, 16), 'BSB', 'GRK', {'il': {'side': True, 'tr': False, 'me': False}}),
    'grk-about': (('John', 1, 1), 'BSB', 'GRK', {}), 'heb': (('Genesis', 1, 1), 'BSB', 'GRK', {}), 'heb-all': (('Genesis', 1, 3), 'BSB', 'GRK', {'il': {'gr': True}}), 'heb-plain': (('Psalms', 23, 1), 'BSB', 'GRK', {'il': {'tr': False, 'me': False}}),
    'aram': (('Daniel', 2, 4), 'BSB', 'GRK', {}), 'aram-side': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True}}), 'aram-side-all': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True, 'gr': True}}), 'aram-side-plain': (('Daniel', 2, 4), 'BSB', 'GRK', {'il': {'side': True, 'tr': False, 'me': False}}),
    'aram-only': (('Daniel', 3, 1), 'BSB', 'GRK', {}),
}
WIDE = ['kjv', 'heads', 'joined', 'about', 'grk', 'grk-side', 'grk-side-all', 'heb', 'heb-all', 'aram', 'aram-side', 'aram-side-all', 'aram-side-plain']
TURN = []
LIMIT = .0005 # the edge of a letter here and there

def go_live(g, at, a, b2, x):
    il = {**IL, **x.get('il', {})}
    g.evaluate("""([at, a, b, il, fs, hl]) => new Promise(r => __vbApp.setState({ tab: 'read', stack: [], overlay: null, sel: null, toast: null, playing: false, layout: 'compare', ver: a, ver2: b, fs, hl, ilSay: il.tr, ilM: il.me, ilG: il.gr, ilSide: il.side }, () => { __vbApp.barsOn(); __vbApp.openPassage(at[0], at[1], at[2], { quiet: 1 }); r(); }))""", [list(at), a, b2, il, x.get('fs', 18), x.get('hl', {})])
def go_trial(g, at, a, b2, x, theme, **more):
    g.evaluate("""([p, q, v, hl]) => { for (const [k, o] of [['place', p], ['prefs', q], ['view', v], ['hl', hl]]) localStorage.setItem('vnext-' + k, JSON.stringify(o)); }""",
        [{'b': BK.index(at[0]), 'c': at[1], 'v': at[2]}, {'theme': theme, 'ver': a, 'fs': x.get('fs', 18), **more}, {'layout': 'compare', 'ver2': b2, 'il': {**IL, **x.get('il', {})}}, x.get('hl', {})])
    g.goto(NEXT + '?' + str(TURN.append(1) or len(TURN)) + '#read'); g.wait_for_selector('[data-reader] section [data-go]')
# the text above has parts of a dot in its height, and v3 keeps other chapters above than the trial: both verses are put on the same part of a dot
FRAC = """([id, y]) => { const s = document.querySelector('.cmpsc') || document.querySelector('[data-reader]'), e = document.getElementById(id) || s.querySelector(id); if (!e) return null;
 const t = () => e.getBoundingClientRect().top; if (y == null) return t(); const f = s.firstElementChild; f.style.paddingTop = parseFloat(getComputedStyle(f).paddingTop) + ((y - t()) % 1 + 1) % 1 + 'px'; const d = Math.round(t() - y); s.scrollTop += d; return [t(), d]; }"""
def place(g): return g.evaluate("""() => { const s = document.querySelector('[data-reader]'); return s.scrollTop; }""")
def ids(at): i = sum(x[1] for x in json.loads((R / 'next/src/gen/app.json').read_text())['books'][:BK.index(at[0])]) + at[1] - 1; return f'v{i}-{at[2]}', f'c{i}'

def pictures(b):
    bad = []
    for theme, size, names in (('eink', (390, 844), list(CASES)), ('dark', (390, 844), list(CASES)), ('eink', (1280, 800), WIDE), ('dark', (1280, 800), WIDE), ('eink', (320, 640), ['kjv', 'joined', 'grk', 'aram-side-all'])):
        if LOOK and LOOK != theme: continue
        names = [n for n in names if not CASE or n in CASE.split(',')]
        if not names: continue
        (c1, A), (c2, B) = pair(b, theme, size)
        for n in names:
            at, a, b2, x = CASES[n]; go_live(A, at, a, b2, x); go_trial(B, at, a, b2, x, theme)
            for g in (A, B): settle(g, 4)
            for g in (A, B): g.add_style_tag(content='[role=status],.vbtoast,.updbar{visibility:hidden!important}'); g.mouse.move(5, 5)
            v, ch = ids(at); sel = f'[data-chh="{at[0]} {at[1]}"]' if at[2] == 1 else f'[data-v="{at[2]}"]:not([data-i])'
            y = A.evaluate(FRAC, [sel, None]); y2, off = B.evaluate(FRAC, [ch if at[2] == 1 else v, y]); settle(A); settle(B)
            wide = size[0] > 999; clip = (92 if wide else 0, 57, size[0] - (92 if wide else 0), size[1] - 57 - (0 if wide else 72))
            part = compare(f'{n}-{theme}-{size[0]}', A, B, clip)
            if part > LIMIT or abs(off) > 1: bad.append((n, theme, size[0], round(part, 5), off))
        c1.close(); c2.close()
    print('pictures that differ:', bad or 'none'); return bad

if __name__ == '__main__':
    with sync_playwright() as pw:
        b = launch(pw); bad = []
        if ONLY in ('', 'pictures'): bad = pictures(b)
        b.close()
    assert not page_errors, page_errors[:3]
    assert not bad, bad
