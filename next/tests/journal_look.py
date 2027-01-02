"""The Journal of the trial beside the live app, box against box, with the rules of study_look.py: the list and cards by every group, search, filters, the calendar and its day, notebooks, folders, and every drawer.
python3 next/tests/journal_look.py [name,name]   LOOK=eink,dark,paper,tablet,side,large,largest   LINES=how many differences to print   OUT=a folder for pictures, live and trial side by side   SOFT=1 only tells"""
import base64, difflib, io, json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from testsite import *
from PIL import Image
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
SRC = (R / 'next/tests/study_look.py').read_text(); exec(SRC[SRC.index('\nREAD = '):SRC.index('\ndef both(')]); exec(SRC[SRC.index('\nKNOWN = '):SRC.index('\nbad = {}')])
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = [x for x in (sys.argv[1] if len(sys.argv) > 1 else '').split(',') if x]; LINES = int(os.environ.get('LINES') or 30); OUT = Path(os.environ.get('OUT') or '/tmp/out'); OUT.mkdir(parents=True, exist_ok=True)
LOOKS = {'eink': ('eink', 390, 1100, 1), 'dark': ('dark', 390, 1100, 1), 'small': ('white', 320, 700, 1), 'paper': ('paper', 1280, 1000, 1), 'tablet': ('white', 820, 1180, 1), 'side': ('eink', 844, 390, 1), 'large': ('white', 390, 1100, 1.3), 'largest': ('dark', 390, 1400, 1.75)}
# what is written: the same notes, folders and templates in both
MADE = """now => { const d = (n, h = 9) => { const t = new Date(now); return new Date(t.getFullYear(), t.getMonth(), t.getDate() - n, h, 30).getTime() }, N = (id, n, o) => Object.assign({ id, title: '', body: '', html: '', ref: '', book: 'Other', kind: 'note', method: 'Blank', tags: [], createdAt: d(n), updatedAt: d(n) + 60000 }, o), P = (t, more) => ({ body: t, html: '<p>' + t + '</p>', ...more });
  return { folders: [{ id: 'fa', n: 'Church', p: null, cv: 'g' }, { id: 'fb', n: 'Sermons', p: 'fa' }, { id: 'fc', n: 'A notebook with a rather long name', p: null, cv: 'k' }],
    notes: [N('n1', 0, P('Ask about the youth camp and who can drive.', { title: 'To do this week', tags: ['hope'] })), N('d1', 1, P('I saw that He gives first, and that changes how I ask.', { kind: 'dev', title: 'He gives first', ref: 'John 3:16', book: 'John', method: 'SOAP', tags: ['hope', 'prayer'], completedAt: d(1) })), N('d2', 2, P('The shepherd leads beside still waters, a place to stop.', { kind: 'dev', ref: 'Psalms 23:2', book: 'Psalms', method: 'Inductive', fold: 'fa' })),
      N('n2', 4, P('Three points from Sunday, with a long line that goes on and on so that a card needs a second line for it and then stops with dots at the end of the second one.', { title: 'Sunday sermon on the good shepherd and the sheep who know his voice', ref: 'John 10:11', book: 'John', fold: 'fb' })), N('n3', 9, P('In the beginning God.', { title: 'Creation', ref: 'Genesis 1:1', book: 'Genesis', tags: ['hope'] })), N('d3', 40, P('Be still.', { kind: 'dev', title: 'Be still', ref: 'Psalms 46:10', book: 'Psalms', method: 'Lectio Divina', completedAt: d(40), createdAt: d(35), date: d(40, 12) })), N('n4', 400, P('An old note.', { title: 'Old one', fold: 'fc' }))] } }"""
PUT = "x => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction(['notes', 'meta'], 'readwrite'); t.objectStore('meta').put({ folders: x.folders, tpls: [], prefs: null }, 'lib'); const s = t.objectStore('notes'); s.clear(); for (const n of x.notes) s.put({ id: n.id, n, base: 0 }); t.oncomplete = () => { q.result.close(); r() } } })"
# the same tap in both: the visible one of that name, the last when a drawer lies over the page
def hit(g, n, k=0):
    rx = re.compile(n) if isinstance(n, str) and n.startswith('^') else n
    for role in ('button', 'menuitem', 'tab', 'radio'):
        l = g.get_by_role(role, name=rx, exact=isinstance(rx, str)).locator('visible=true')
        if l.count(): l.nth(k if k >= 0 else l.count() + k).click(); return
    raise Exception(f'nothing called {n}')
def step(f, L, M):
    for g in (L, M):
        g.bring_to_front()
        if callable(f): f(g)
        else: hit(g, *(f if isinstance(f, tuple) else (f,)))
        g.wait_for_timeout(700)
typed = lambda label, t: lambda g: g.get_by_label(label, exact=True).locator('visible=true').last.fill(t)
blur = lambda g: g.evaluate('document.activeElement?.blur()')
bar = '^By |^No groups'; shut = lambda g: (g.locator('[role=dialog]:visible, dialog[open]').last.get_by_role('button', name='Close', exact=True).click(), g.wait_for_timeout(500))
def by(name): return [bar, name, shut]
def hold(name):
    def f(g): b = g.get_by_role('button', name=re.compile(name)).locator('visible=true').last; r = b.bounding_box(); g.mouse.move(r['x'] + 40, r['y'] + 20); g.mouse.down(); g.wait_for_timeout(800); g.mouse.up()
    return f
# name, what is tapped, and 1 when only the drawer on top is compared
PAGES = [('list', [], 0), ('devotions', ['Devotions'], 0), ('notes', ['Notes'], 0), ('margins', ['Margins'], 0), ('bybook', by('Bible book'), 0), ('bytag', by('Tag'), 0), ('byfolder', by('Folder'), 0), ('bytpl', by('Template'), 0), ('ungrouped', by('Nothing'), 0), ('cards', ['Show as cards'], 0), ('cardsbook', by('Bible book') + ['Show as cards'], 0),
    ('search', ['Search your journal', typed('Search your journal', 'still'), blur], 0), ('searchdev', ['Devotions', 'Search your journal', blur], 0), ('nothing', ['Search your journal', typed('Search your journal', 'xyzzy'), blur], 0), ('filter', [bar], 1), ('dates', [bar, 'Choose dates'], 1), ('filtered', [bar, 'Drafts', shut], 0), ('nomatch', ['Notes', bar, 'Drafts', shut], 0),
    ('calendar', ['Calendar'], 0), ('calnotes', ['Notes', 'Calendar'], 0), ('calbefore', ['Calendar', 'Previous month'], 0), ('day', ['Calendar', ('^.*, 1 devotion$', 0)], 1), ('dayempty', ['Calendar', ('^.*nothing written$', 3)], 1),
    ('shelf', ['Notebooks and folders'], 0), ('folders', ['Notebooks and folders', 'List'], 0), ('folder', ['Notebooks and folders', 'List', '^Church'], 0), ('select', ['Notebooks and folders', 'List', '^Church', 'Select', '^Psalms 23'], 0), ('cover', ['Notebooks and folders', 'Options for Church'], 1), ('mine', ['Notebooks and folders', 'Options for My notebook'], 1), ('options', ['Notebooks and folders', 'List', '^Church', 'Folder options'], 1), ('rename', ['Notebooks and folders', 'List', '^Church', 'Folder options', 'Rename', blur], 1), ('newbook', ['Notebooks and folders', 'New notebook', blur], 1), ('move', ['Notebooks and folders', 'List', '^Church', 'Folder options', 'Move folder'], 1), ('newin', ['Notebooks and folders', 'List', '^Church', '^New in'], 0),
    ('newdev', ['Choose another template or verse'], 1), ('newown', ['Choose another template or verse', 'Choose verse', blur], 1), ('preview', ['Choose another template or verse', hold('^SOAP')], 1), ('circle', ['New'], 0), ('done', [], 0), ('draft', [], 0), ('empty', [], 0)]
def both(L, M, page):
    L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(500); x = L.evaluate(MADE, L.evaluate('Date.now()'))
    if page[0] in ('done', 'draft'): x['notes'][0] = dict(x['notes'][1], id='d0', createdAt=x['notes'][0]['createdAt'], updatedAt=x['notes'][0]['updatedAt'], ref='Philippians 4:6' if page[0] == 'draft' else 'Mark 1:35', book='Mark', completedAt=None if page[0] == 'draft' else 1)
    if page[0] == 'empty': x = {'folders': [], 'notes': []}
    L.evaluate("x => { for (const k of ['jnview', 'jntab', 'nbsh']) localStorage.removeItem('verbo-' + k); localStorage.setItem('verbo-folders', JSON.stringify(x.folders)); __vbApp._jnV = null; __vbApp.setState({ nf: null, notes: x.notes, tab: 'notes', stack: [], jnTab: 'all', jnF: null, nbSh: 1 }) }", x); L.wait_for_timeout(1500)
    M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT + '#journal'); M.get_by_role('heading', name='Journal').wait_for(); M.evaluate(PUT, x); M.evaluate("() => { for (const k of ['jnview', 'jntab', 'nbsh']) localStorage.removeItem('vnext-' + k) }"); M.reload(); M.get_by_role('heading', name='Journal').wait_for(); M.wait_for_timeout(1500)
    for f in page[1]: step(f, L, M)
    M.evaluate("() => document.querySelectorAll('button').forEach(b => { if (b.textContent === 'Bring in or save notes') (b.parentElement.children.length === 1 ? b.parentElement : b).style.display = 'none' })") # only the trial has it here
    for g in (L, M): g.mouse.move(5, 5); g.wait_for_timeout(300)
bad = {}
with sync_playwright() as pw:
    b = launch(pw)
    for th in (os.environ.get('LOOK') or 'eink').split(','):
        THEME, W_, H_, TS = LOOKS[th]
        c = b.new_context(viewport={'width': W_, 'height': H_}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
        for g in (L, M): g.set_default_timeout(8000); g.clock.set_fixed_time(FIXED_DATE); g.on('pageerror', lambda e: page_errors.append(str(e)))
        L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-disp',{ts:%s});S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-swtip',1);S('verbo-holdtip','1');S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % (THEME, TS))
        M.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs')){localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s',ts:%s}));localStorage.setItem('vnext-offready','1');localStorage.setItem('vnext-swtip','1');localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}" % (THEME, TS))
        for page in PAGES:
            n, low = page[0], page[2]
            if ONLY and n not in ONLY: continue
            try: both(L, M, page); L.bring_to_front(); x = L.evaluate(READ, '.vb > .sheet:last-of-type' if low else '.vb'); M.bring_to_front(); y = M.evaluate(READ, 'dialog[open] [data-low-panel]' if low else 'body')
            except Exception as e: print('FAIL', th, n, str(e)[:500].replace('\n', ' '), flush=True); bad[f'{th} {n}'] = 'fail'; x = y = None
            if x and y: x, y = ([i for i in z if not (i[0] == 'box' and i[6].startswith(('0.0.0.107', '12.13.11.209')))] for z in (x, y)) # the darker page behind a small menu
            P = []
            for g in (L, M): g.bring_to_front(); P.append(Image.open(io.BytesIO(g.screenshot(animations='disabled'))).convert('RGB'))
            i = Image.new('RGB', (P[0].width * 2 + 12, P[0].height), 'red'); i.paste(P[0], (0, 0)); i.paste(P[1], (P[0].width + 12, 0)); i.save(OUT / f'{th}-{n}.png')
            if n in (os.environ.get('SHOW') or '').split(','): o = io.BytesIO(); i.resize((i.width * 3 // 4, i.height * 3 // 4)).save(o, 'JPEG', quality=60); print('PICTURE', f'{th}-{n}', base64.b64encode(o.getvalue()).decode(), flush=True)
            if x is None: continue
            tall = [g.evaluate("() => { const l = [...document.querySelectorAll('.vb .scroll, main *')].filter(e => e.offsetParent && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > innerHeight / 2); return l[0]?.scrollHeight - l[0]?.clientHeight }") for g in (L, M)] # how far the page goes down
            if not low and tall[0] and abs(tall[0] - tall[1]) > 1: print('LONG', th, n, tall); bad.setdefault(f'{th} {n}', f'{tall} long')
            d, of = compare(x, y, TS != 1); print(f'{"same" if not d else "DIFF"} {th} {n}: {len(d)} of {of}', flush=True); [print(line(o)) for o in d[:LINES]]
            if d: bad[f'{th} {n}'] = len(d)
            if TS == 1:
                o = over(L, M)
                if o: print(f'OVER {th} {n}: {len(o)} squares differ', o[:12], flush=True); bad.setdefault(f'{th} {n}', f'{len(o)} squares')
        c.close()
    print('different:', bad); errs = [e for e in page_errors if not noise(e)]; print(errs[:5])
if not os.environ.get('SOFT'): assert not bad and not errs, bad
