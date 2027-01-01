"""The note page of the trial beside the live app, box against box, with the rules of study_look.py.
python3 next/tests/note_look.py [name,name]   LOOK=eink,dark,paper,tablet,side,large   LINES=how many differences to print   PICS=1 prints pictures into the log   SOFT=1 only tells"""
import base64, difflib, json, os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci')); os.environ.setdefault('VERBO_TEST_ARGS', '--disable-lcd-text')
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
SRC = (R / 'next/tests/study_look.py').read_text(); exec(SRC[SRC.index('\nREAD = '):SRC.index('\ndef both(')]); exec(SRC[SRC.index('\nKNOWN = '):SRC.index('\nbad = {}')])
NEXT = URL.replace('/v3/', '/next/trial.html'); ONLY = [x for x in (sys.argv[1] if len(sys.argv) > 1 else '').split(',') if x]; LINES = int(os.environ.get('LINES') or 40)
LOOKS = {'eink': ('eink', 390, 1000, 1), 'dark': ('dark', 390, 1000, 1), 'paper': ('paper', 1280, 1000, 1), 'tablet': ('white', 820, 1180, 1), 'side': ('eink', 844, 390, 1), 'large': ('white', 390, 1000, 1.3), 'largest': ('dark', 390, 1100, 1.75)}
DAY = 1798000000000; Q = 'For God so loved the world that He gave His one and only Son.'
RICH = '<h1>A title</h1><p>Some <b>bold</b> and <i>slanted</i> words, <u>under</u> and <s>struck</s>, with <mark class="h-gold">gold</mark> and <mark class="h-blue">blue</mark>.</p><h2>A heading</h2><p>A line that is long enough to go on to the next line of the page, and then a bit more.</p><h3>A smaller one</h3><ul><li>one</li><li>two<ul><li>under two</li></ul></li></ul><ol><li>first</li><li>second</li></ol><ul class="chk"><li data-done="1">done</li><li data-done="0">to do</li></ul><blockquote>Words of someone else, long enough for two lines on a phone, I hope.</blockquote><hr><p class="sm">small print</p><p>See <span class="ref" data-r="John 3:16">John 3:16</span>.</p>'
TPL = '<section class="ntpl" data-tpl="soap"><div class="ntpl-h">SOAP</div><h2>Scripture</h2><p data-hint="Write the verse"><br></p><h2>Observation</h2><p>What I saw.</p></section>'
N = lambda i, **k: dict(dict(id=i, title='', body='x', html='<p>One line.</p>', kind='note', book='Other', method='Blank', tags=[], createdAt=DAY, updatedAt=DAY), **k)
rich = N('rich', title='Every kind of mark', html=RICH); dev = N('dev', kind='dev', title='My morning', ref='John 3:16', quote=Q, method='SOAP', html=TPL)
tap = lambda n: lambda g: g.locator('.ned-page button, #root button, dialog button', has=g.locator('xpath=self::*[@aria-label="%s"]' % n)).locator('visible=true').first.click()
aria = lambda n: lambda g: g.locator(f'[aria-label="{n}"]').locator('visible=true').first.click()
OWN = [{'id': 'u:own', 'name': 'Morning walk', 'show': 'both', 'parts': [{'t': 'verse', 'title': 'Passage'}, {'t': 'h', 'title': 'What I noticed', 'hint': 'Look for one thing.'}, {'t': 'ul', 'title': 'To thank God for', 'hint': 'Be specific', 'n': 3}, {'t': 'draw', 'title': '', 'sub': True}, {'t': 'hr'}], 'updated': DAY}]
item = lambda n: lambda g: g.get_by_role('menuitem', name=n, exact=True).click()
btn = lambda n, k=0: lambda g: g.get_by_role('button', name=n, exact=isinstance(n, str)).locator('visible=true').nth(k).click()
TPLS = [aria('More'), item('Template')]
PAGES = [('rich', rich, []), ('verse', N('verse', title='With a verse', ref='John 3:16', quote=Q), []), ('devotion', dev, []), ('lines', dict(rich, id='lines', pg={'l': 2, 'p': 'l'}), []), ('dots', dict(rich, id='dots', pg={'l': 1.4, 'p': 'd'}), []), ('wide', dict(rich, id='wide', pg={'l': 2, 'p': 'p'}), []),
    ('text', N('text'), [aria('Text format')]), ('spacing', N('spacing'), ['pg']), ('emoji', N('emoji'), ['emo']), ('more', N('more'), [aria('More')]), ('moredev', dict(dev, id='moredev'), [aria('More')]), ('template', dict(dev, id='template', kind='note', quote='', ref=''), [lambda g: g.locator('button[aria-label^="Template: "]').first.click()]),
    ('verses', dict(dev, id='verses'), [btn('Change verse')]), ('add', N('add'), [aria('Add photo, video, voice note or file')]), ('date', N('date'), [btn(re.compile('^Note date'))]),
    ('tpls', N('tpls', ref='John 3:16'), TPLS), ('tpl', N('tpl'), TPLS + [btn(re.compile('^SOAP|^SO'))]), ('mng', N('mng'), TPLS + [aria('Manage templates')]), ('mytpl', N('mytpl'), TPLS + [aria('Manage templates'), btn(re.compile('^Morning walk'))]),
    ('part', N('part'), TPLS + [aria('Manage templates'), btn(re.compile('^Morning walk')), btn(re.compile('^To thank God for'))]), ('addpart', N('addpart'), TPLS + [aria('Manage templates'), btn(re.compile('^Morning walk')), btn('Add part')])]
def both(L, M, page):
    name, n, do = page
    L.bring_to_front(); L.goto('about:blank'); L.goto(URL); L.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); L.wait_for_timeout(500); L.evaluate("([n, own]) => __vbApp.setState({ tab: 'notes', stack: [], notes: [n], ntpls: own }, () => __vbApp.push('note', { edit: n, nedStatus: '', nedAa: false, nedMenu: false }))", [n, OWN]); L.wait_for_selector('.ned'); L.wait_for_timeout(1500)
    M.bring_to_front(); M.goto('about:blank'); M.goto(NEXT + '#journal'); M.get_by_role('heading', name='Journal').wait_for()
    M.evaluate("([n, own]) => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction(['notes', 'meta'], 'readwrite'); t.objectStore('meta').put({ folders: [], tpls: own, prefs: null }, 'lib'); t.objectStore('notes').put({ id: n.id, n, base: 0 }); t.oncomplete = () => { q.result.close(); r() } } })", [n, OWN]); M.goto(NEXT + '#note-' + n['id']); M.reload(); M.wait_for_selector('.ned'); M.wait_for_timeout(1500)
    for g in (L, M): # both have saved something, so both say Saved
        g.bring_to_front(); t = g.locator('.ned-page input').first; v = t.input_value(); t.fill(v + 'x'); t.fill(v); g.wait_for_timeout(1300); g.evaluate('document.activeElement?.blur()'); g.wait_for_timeout(200)
    for f in do:
        for w, g in (('live', L), ('trial', M)):
            g.bring_to_front()
            if f in ('pg', 'emo') and w == 'live': g.evaluate("k => __vbApp.setState({ nedPx: k, nedAa: false })", f)
            elif f == 'pg':
                if g.locator('button[aria-label="Line spacing and paper"]').count(): aria('Line spacing and paper')(g)
                else: aria('Text format')(g); g.wait_for_timeout(300); g.get_by_role('button', name=re.compile('^Line spacing and paper')).click()
            elif f == 'emo':
                if not g.locator('button[aria-label="Emoji"]').count(): aria('Add photo, video, voice note or file')(g); g.wait_for_timeout(400); g.get_by_role('button', name='Emoji', exact=True).click()
                else: aria('Emoji')(g)
            else: f(g)
            g.wait_for_timeout(120); g.evaluate('document.activeElement?.blur()'); g.wait_for_timeout(700)
SHEETS = ('verses', 'add', 'date', 'tpls', 'tpl'); bad = {}
with sync_playwright() as pw:
    b = launch(pw)
    for th in (os.environ.get('LOOK') or 'eink').split(','):
        THEME, W_, H_, TS = LOOKS[th]
        c = b.new_context(viewport={'width': W_, 'height': H_}, service_workers='block', bypass_csp=True, timezone_id='Asia/Manila'); L = c.new_page(); M = c.new_page()
        for g in (L, M): g.set_default_timeout(15000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        L.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){const S=(k,v)=>localStorage.setItem(k,typeof v=='string'?v:JSON.stringify(v));S('verbo-eink','1');S('verbo-theme','%s');S('verbo-disp',{ts:%s});S('verbo-welcomed','1');S('verbo-me',{skip:1});S('verbo-offready','1');S('verbo-read',{book:'John',ch:3,v:16,hl:{}})}" % (THEME, TS))
        M.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('vnext-prefs')){localStorage.setItem('vnext-prefs',JSON.stringify({theme:'%s',ts:%s}));localStorage.setItem('vnext-offready','1');localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}" % (THEME, TS))
        for page in PAGES:
            n = page[0]
            if ONLY and n not in ONLY: continue
            LV, MV = ('.vb > .sheet:last-of-type', 'dialog[open]') if n == 'verses' else ('.vb > .page:last-of-type .sheet', 'dialog[open]') if n in SHEETS else ('.vb > .page:last-of-type', '#menu [data-page]') if n in ('mng', 'mytpl', 'part') else ('.vb > .page:last-of-type .sheet', '#menu [data-low]') if n == 'addpart' else ('.vb > .page:last-of-type', '.ned-page')
            try: both(L, M, page); L.bring_to_front(); x = L.evaluate(READ, LV) + (L.evaluate(READ, '.rnav') if W_ >= 1000 else []); M.bring_to_front(); y = M.evaluate(READ, MV) + (M.evaluate(READ, 'nav[aria-label=Main]') if W_ >= 1000 else [])
            except Exception as e: print('FAIL', th, n, str(e)[:400].replace('\n', ' '), flush=True); bad[f'{th} {n}'] = 'fail'; continue
            d, of = compare(x, y, TS != 1); print(f'{"same" if not d else "DIFF"} {th} {n}: {len(d)} of {of}', flush=True); [print(line(o)) for o in d[:LINES]]
            if d: bad[f'{th} {n}'] = len(d)
            o = over(L, M) if TS == 1 else []
            if o: print(f'OVER {th} {n}: {len(o)} squares differ', o[:14], flush=True); bad.setdefault(f'{th} {n}', f'{len(o)} squares')
            if os.environ.get('PICS'):
                for w, g in (('live', L), ('trial', M)): g.bring_to_front(); print(f'PIC {th}-{n}-{w} ' + base64.b64encode(g.screenshot(type='jpeg', quality=60, animations='disabled')).decode())
        c.close()
    print('different:', bad); errs = [e for e in page_errors if not noise(e)]; print(errs[:5])
if not os.environ.get('SOFT'): assert not bad and not errs, bad
