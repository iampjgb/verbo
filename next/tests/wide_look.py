"""Wide screens beside the live app, box against box (the rules of study_look.py): Study and the small drawers beside the text, the journal's list beside a note, the contents beside a book, and a phone on its side.
python3 next/tests/wide_look.py [name,name]   LOOK=wide,dark,wider,side   LINES, OUT, SOFT, SHOW as in book_look.py"""
from pathlib import Path
SRC0 = (Path(__file__).parent / 'book_look.py').read_text(); HEAD = SRC0[SRC0.index('import base64'):SRC0.index('\nbad = {}')].replace('Path(__file__)', 'Path(FILE)')
FILE = __file__; exec(HEAD)
LOOKS = {'wide': ('white', 1280, 820, 1), 'dark': ('dark', 1280, 820, 1), 'wider': ('eink', 1600, 1000, 1), 'just': ('paper', 1024, 700, 1), 'side': ('white', 844, 390, 1), 'sidebig': ('white', 932, 430, 1.3), 'upright': ('white', 820, 1180, 1), 'big': ('white', 1280, 820, 1.3)}
LIVE, MINE = '.vb', 'body'
VERSE = """n => { const l = [...document.querySelectorAll((document.querySelector('[data-go]') ? '[data-go$="-' + n + '"]' : '[data-v="' + n + '"]'))].filter(e => !e.closest('.sheet,dialog')); for (const e of l) for (const r of e.getClientRects()) if (r.width > 20 && r.left > 60 && r.right < innerWidth && r.top > 60 && r.bottom < innerHeight) { const x = r.left + Math.min(r.width / 2, 60), y = r.top + r.height / 2, t = document.elementFromPoint(x, y); if (t && e.contains(t) && !t.closest('button:not([data-go]),a')) return [x, y] } return null }"""
def verse(n):
    def f(g): p = g.evaluate(VERSE, n); assert p, ('no verse', n); g.mouse.click(*p); g.wait_for_timeout(900)
    return f
def still(g): g.mouse.move(5, 5); g.evaluate('document.activeElement?.blur()')
TAB = {'read': 'read', 'home': '', 'library': 'library', 'search': 'search', 'notes': 'journal'}
PAGES = [('read', 'read', []), ('study', 'read', [verse(16)]), ('studyrefs', 'read', [verse(16), '^Cross-refs']), ('studychap', 'read', [verse(16), 'Whole chapter']), ('studynext', 'read', [verse(16), 'Next verse']), ('crossref', 'read', [verse(16), '^Cross-refs', '^Romans 5:8']), ('word', 'read', [verse(16), '^ἠγάπησεν|^ἀγαπάω|loved']), ('again', 'read', [verse(16), verse(16)]), ('book', 'b:cm-mhc-42', []), ('booktoc', 'b:cm-mhc-42', ['^Contents']), ('tocgo', 'b:cm-mhc-42', ['^Contents', '^John 5']), ('tocmarks', 'b:cm-mhc-42', ['^Contents', '^My marks']), ('home', 'home', []), ('library', 'library', []), ('search', 'search', []), ('journal', 'notes', [])]
def both(L, M, page):
    L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.evaluate("t => t === 'read' ? __vbApp.openPassage('John', 3, 16, { quiet: 1 }) : t[0] === 'b' ? __vbApp.openWork(t.slice(2), 2) : __vbApp.goTab(t)", page[1]); L.wait_for_timeout(2600)
    M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT + '#' + (TAB.get(page[1]) if page[1] in TAB else 'library/cm/mhc/42/3')); M.wait_for_timeout(2500)
    for f in page[2]: step(f, L, M)
    for g in (L, M): still(g); g.wait_for_timeout(400)
BODY = SRC0[SRC0.index('\nbad = {}'):]
a = BODY.index("x = L.evaluate(READ,"); z = BODY.index("\n            except", a)
BODY = BODY[:a] + "x = L.evaluate(READ, LIVE); M.bring_to_front(); y = M.evaluate(READ, MINE)" + BODY[z:]
BODY = BODY.replace("n, low = page[0], page[3]", "n, low = page[0], 1").replace("localStorage.setItem('vnext-place'", "localStorage.setItem('vnext-gs','{\\\"off\\\":1}');localStorage.setItem('vnext-me','{\\\"skip\\\":1}');localStorage.setItem('vnext-place'")
exec(BODY)
