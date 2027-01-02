"""Your own templates, beside the real live app: what a template writes and what is read back out of a note, for thousands of odd ones; and the pages where one is made, changed, moved,
pinned, hidden, shared, brought in and chosen for new notes. VERBO_TEST_ENGINE=webkit for Safari's engine. SEED=n repeats a round."""
import json, os, random, re, subprocess, sys, tempfile
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); seed = int(os.environ.get('SEED') or random.randrange(10 ** 6)); rnd = random.Random(seed); print('seed', seed)
tmp = Path(tempfile.mkdtemp()); S = (R / 'next/src').as_posix()
(tmp / 'all.ts').write_text(f"export {{ own, partsOf }} from '{S}/notes/tpl'\n")
subprocess.run(['node', '--input-type=module', '-e', "import { build } from 'vite'; await build({ configFile: false, logLevel: 'error', define: { 'process.env.NODE_ENV': '\"production\"' }, build: { lib: { entry: '%s', formats: ['iife'], name: 'S', fileName: () => 's.js' }, outDir: '%s' } })" % (tmp / 'all.ts', tmp / 'out')], cwd=R / 'next', check=True)
LIB = (tmp / 'out/s.js').read_text().replace('var S =', 'window.S =').replace('var S=', 'window.S=')

TX = ['', 'Notes', 'What I saw', 'Tom & Jerry', '<b>x</b>', '"said"', 'Passage', 'Bible text', 'Date', 'Started', '  spaces ', 'Ano ang sinasabi?']
def part():
    t = rnd.choice(['h', 'field', 'verse', 'date', 'ul', 'ol', 'chk', 'draw', 'hr', 'odd']); p = {'t': t}
    if rnd.random() < .9: p['title'] = rnd.choice(TX)
    if rnd.random() < .7: p['hint'] = rnd.choice(TX)
    if rnd.random() < .6: p['n'] = rnd.choice([0, 1, 2, 3, 10, 25, '4'])
    if rnd.random() < .3: p['sub'] = True
    return p
def row(): # a line of a note as someone may have written it
    w = rnd.choice(TX); e = w.replace('&', '&amp;').replace('<', '&lt;')
    return rnd.choice([f'<h1>{e}</h1>', f'<h2>{e}</h2>', f'<h3>{e}</h3>', f'<p>{e}</p>', f'<p data-hint="{e.replace(chr(34), "&quot;")}"><br></p>', f'<p><b>{e}:</b> {e}</p>', f'<p><b>{e}: </b></p>', f'<p>a <b>{e}:</b></p>', '<hr>', f'<ul><li>{e}</li><li data-hint="h"><br></li></ul>', f'<ol><li data-hint="{e.replace(chr(34), "&quot;")}"><br></li></ol>',
        f'<ul class="chk"><li data-done="1">{e}</li></ul>', '<figure class="ndraw ndraw-empty"></figure>', '<figure class="natt"><img></figure>', f'<blockquote data-hint="q">{e}</blockquote>', f'<ul><li>a<ul><li>b</li></ul></li></ul>', f'<section class="ntpl"><div class="ntpl-h">T</div><h2>{e}</h2><p data-hint="x"><br></p></section>'])

with sync_playwright() as pw:
    b = launch(pw)
    def page(url, **k):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True, accept_downloads=True, reduced_motion='reduce', **k); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))}"); g.goto(url); return c, g
    c, g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    t, h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.evaluate(LIB)
    # ---------- what a template writes, and what is read out of a page
    P = [[part() for _ in range(rnd.randrange(6))] for _ in range(1500)]; live = g.evaluate("l => l.map(p => __vbApp.ntbHtml(p))", P); mine = h.evaluate("l => l.map(p => S.own(p))", P)
    for p, x, y in zip(P, live, mine): assert x == y, (p, x, y)
    H = [''.join(row() for _ in range(rnd.randrange(1, 7))) for _ in range(2500)] + g.evaluate("__vbApp.nedTpls().map(t => t.html)") + live; SAME = "l => l.map(p => ({ t: p.t, title: p.title || '', hint: p.hint || '', n: p.n || 0, sub: !!p.sub }))"
    x = g.evaluate("l => l.map(h => (" + SAME + ")(__vbApp.ntbFromHtml(h)))", H); y = h.evaluate("l => l.map(h => (" + SAME + ")(S.partsOf(h)))", H)
    for w, p, q in zip(H, x, y): assert p == q, (w, p, q)
    print('ok', len(P), 'templates written and', len(H), 'pages read back, the same as in the live app')

    # ---------- making one
    B = lambda n, **k: h.get_by_role('button', name=n, **k); K = h.keyboard; LIBQ = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { q.result.transaction('meta').objectStore('meta').get('lib').onsuccess = e => { q.result.close(); r(e.target.result ?? { tpls: [] }) } } })"
    lib = lambda: h.evaluate(LIBQ); said = lambda w: h.get_by_text(w).first.wait_for()
    B('New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); K.type('My own words'); h.get_by_text('Saved', exact=True).wait_for()
    def sheet(): B('More', exact=True).click(); h.get_by_role('menuitem', name='Template', exact=True).click(); d = h.get_by_role('dialog', name='Templates'); d.wait_for(); return d
    sheet().get_by_role('button', name='New template').click(); pg = h.get_by_role('region', name='New template'); pg.wait_for(); h.get_by_role('dialog', name='Templates').wait_for(state='detached')
    pg.get_by_role('button', name='Save', exact=True).click(); said('Give the template a name'); pg.get_by_label('Template name').fill('Walk & talk'); pg.get_by_role('button', name='Books', exact=True).click(); pg.get_by_role('button', name='Both', exact=True).click()
    names = lambda: [x.split('\n')[0] for x in pg.locator('[aria-expanded]').all_inner_texts()]; assert names() == ['Passage', 'Notes']
    for n in ('Checklist', 'Short field', 'Divider'):
        pg.get_by_role('button', name='Add part').click(); d = h.get_by_role('dialog', name='Add part'); d.wait_for(); d.get_by_role('button', name=re.compile('^' + n)).click(); d.wait_for(state='detached')
    assert names() == ['Passage', 'Notes', 'Checklist', 'Name', 'Divider']; pg.get_by_role('button', name=re.compile('^Checklist')).click(); pg.get_by_label('Part title').fill('To do'); pg.get_by_label('Hint').fill('One small thing')
    for _ in range(9): pg.get_by_role('button', name='More items').click()
    assert ' 10 items' in pg.locator('[aria-expanded=true]').inner_text(); pg.get_by_role('button', name='Fewer items').click(); [pg.get_by_role('button', name='Fewer items').click() for _ in range(7)]; pg.get_by_role('button', name='Sub-part').click(); assert pg.get_by_role('button', name='Sub-part').get_attribute('aria-pressed') == 'true'
    pg.get_by_role('button', name='Move up').click(); assert names()[1] == 'To do' and 'To do' in pg.locator('[aria-expanded=true]').inner_text(); pg.get_by_role('button', name='Move down').click()
    # the grip carries a part past the others
    rows = pg.locator('.cursor-grab'); rows.nth(3).scroll_into_view_if_needed(); r0, r4 = rows.nth(3).bounding_box(), rows.nth(0).bounding_box(); h.mouse.move(r0['x'] + 10, r0['y'] + 20); h.mouse.down()
    for k in range(1, 30): h.mouse.move(r0['x'] + 10, r0['y'] + 20 + (r4['y'] - 12 - r0['y']) * k / 29); h.wait_for_timeout(12)
    h.mouse.up(); assert names() == ['Name', 'Passage', 'Notes', 'To do', 'Divider'], names()
    pg.get_by_role('button', name=re.compile('^Divider')).click(); pg.get_by_role('button', name='Remove', exact=True).click(); assert 'Divider' not in names(); B('Undo', exact=True).last.click(); assert names()[-1] == 'Divider'
    pg.get_by_role('button', name='Save', exact=True).click(); said('Saved Walk & talk'); pg.wait_for(state='detached'); h.wait_for_selector('.ned'); u = lib()['tpls'][0]
    assert [p['t'] for p in u['parts']] == ['field', 'verse', 'h', 'chk', 'hr'] and u['show'] == 'both' and u['parts'][3] == {'t': 'chk', 'title': 'To do', 'hint': 'One small thing', 'n': 2, 'sub': True}, u
    # it is used like any other, and the live app reads the note the same
    d = sheet(); row_ = d.get_by_role('button', name=re.compile('^Walk & talk')); assert 'Mine' in row_.inner_text(); row_.click(); h.get_by_role('dialog', name='Templates').get_by_role('button', name='Use template').click(); h.wait_for_selector('.ned section.ntpl')
    assert h.locator('.ned section.ntpl ul.chk > li').count() == 2 and h.locator('.ned section.ntpl h3').inner_text() == 'To do' and 'My own words' in h.locator('.ned').inner_text(); print('ok making one and using it')

    # ---------- a copy of a ready-made one, a pin, and closing without saving
    d = sheet(); d.get_by_role('button', name='Pin Walk & talk').click(); d.get_by_role('button', name='Unpin Walk & talk').wait_for(); assert lib()['prefs']['pins'] == ['b:soap', 'b:ind', u['id']]; assert d.locator('section').first.get_by_role('button', name=re.compile('^Walk')).count() == 1
    d.get_by_role('button', name=re.compile('^Inductive')).click(); d = h.get_by_role('dialog', name='Templates'); d.get_by_role('button', name='Duplicate').click(); pg = h.get_by_role('region', name='New template'); pg.wait_for(); assert pg.get_by_label('Template name').input_value() == 'Inductive (my version)'
    want = g.evaluate("__vbApp.ntbFromHtml(__vbApp.nedTpls().find(t => t.name === 'Inductive').html).length"); assert len(names()) == want; pg.get_by_role('button', name='Close without saving').click(); pg.wait_for(state='detached'); assert len(lib()['tpls']) == 1
    # Save as template: the headings and lists of this note. The phone's own Back closes the page too
    B('More', exact=True).click(); h.get_by_role('menuitem', name='Save as template').click(); pg.wait_for(); assert pg.get_by_label('Template name').input_value() == 'Walk & talk' and names()[:2] == ['Name', 'Passage'], names(); h.go_back(); pg.wait_for(state='detached'); h.wait_for_selector('.ned'); print('ok a copy, a pin and closing')

    # ---------- Manage templates
    def manage(): sheet().get_by_role('button', name='Manage templates').click(); m = h.get_by_role('region', name='Manage templates'); m.wait_for(); return m
    m = manage(); m.get_by_role('button', name=re.compile('^Walk & talk')).click(); pg = h.get_by_role('region', name='Edit template'); pg.wait_for(); pg.get_by_label('Template name').fill('Walk'); pg.get_by_role('button', name='Save', exact=True).click(); said('Updated Walk'); m.wait_for(); m.get_by_role('button', name=re.compile('^Walk')).wait_for(); assert lib()['tpls'][0]['id'] == u['id'] and len(lib()['tpls']) == 1
    m.get_by_role('button', name=re.compile('^Walk')).click(); pg.wait_for(); pg.get_by_role('button', name='Delete template').click(); said('Deleted Walk'); m.wait_for(); assert m.get_by_text('None yet. Make one').count(); B('Undo', exact=True).last.click(); m.get_by_role('button', name=re.compile('^Walk')).wait_for(); assert lib()['tpls'][0]['name'] == 'Walk'
    with h.expect_download() as w: m.get_by_role('button', name='Share mine').click()
    f = json.loads(Path(w.value.path()).read_text()); assert w.value.suggested_filename == 'Verbo templates.json' and f['verbo'] == 'templates' and f['templates'][0]['name'] == 'Walk' and len(f['templates'][0]['parts']) == 5
    file = lambda n, x: m.locator('input[type=file]').set_input_files({'name': n, 'mimeType': 'application/json', 'buffer': x if isinstance(x, bytes) else json.dumps(x).encode()})
    file('a.json', b'not json'); said('That file could not be read'); file('b.json', {'templates': [{'name': 'x'}]}); said('No templates found in that file'); file('c.json', {'templates': f['templates'] + [{'name': 'B' * 90, 'show': 'odd', 'parts': [{'t': 'h', 'title': '<img src=x onerror=alert(1)>', 'n': 'x'}, 5, {'no': 1}]}]}); said('Added 2 templates')
    L = lib()['tpls']; assert len(L) == 3 and len(L[2]['name']) == 60 and L[2]['show'] == 'both' and L[2]['parts'] == [{'t': 'h', 'title': '<img src=x onerror=alert(1)>', 'hint': '', 'n': 1, 'sub': False}], L[2]
    sw = m.get_by_role('switch', name='Show SOAP in the list'); assert sw.get_attribute('aria-checked') == 'true'; sw.click(); h.wait_for_function("() => document.querySelector('[role=switch][aria-label=\"Show SOAP in the list\"]').getAttribute('aria-checked') === 'false'")
    m.locator('[data-open]').first.click(); h.get_by_role('listbox').get_by_role('option', name='Inductive', exact=True).click(); h.wait_for_timeout(300); assert lib()['prefs']['defBible'] == 'b:ind' and lib()['prefs']['hidden'] == ['b:soap']; m.get_by_role('button', name='Back', exact=True).click(); m.wait_for(state='detached')
    d = sheet(); assert not d.get_by_role('button', name=re.compile('^SOAP')).count() and 'Default' in d.get_by_role('button', name=re.compile('^Inductive')).first.inner_text(); d.get_by_role('button', name='Close').click(); d.wait_for(state='detached')
    # a new note begins with the chosen one, as in the live app
    B(re.compile('^Back to Journal')).click(); B('New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned section[data-tpl="b:ind"]'); assert h.get_by_label('Title', exact=True).input_value() == 'Inductive'; h.get_by_text('Saved', exact=True).wait_for()
    B(re.compile('^Back to Journal')).click(); h.get_by_role('heading', name='Journal').wait_for(); print('ok Manage templates')

    # ---------- nothing breaks for people who use a reader, light and dark
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    for th in ('eink', 'white', 'dark'):
        h.evaluate("t => { const p = JSON.parse(localStorage.getItem('vnext-prefs') ?? '{}'); p.theme = t; localStorage.setItem('vnext-prefs', JSON.stringify(p)) }", th); h.reload(); h.get_by_role('heading', name='Journal').wait_for(); h.evaluate(AX); B(re.compile('^Inductive')).first.click(); h.wait_for_selector('.ned')
        def ax(w): h.wait_for_timeout(400); r = h.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.filter(v => v.id !== 'heading-order').map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200))]))"); assert not r, (th, w, r)
        d = sheet(); ax('list'); d.get_by_role('button', name=re.compile('^Inductive')).first.click(); ax('one'); h.get_by_role('button', name='Back to templates').click(); h.get_by_role('button', name='Manage templates').click(); m = h.get_by_role('region', name='Manage templates'); m.wait_for(); ax('manage')
        m.get_by_role('button', name=re.compile('^Walk')).first.click(); pg = h.get_by_role('region', name='Edit template'); pg.wait_for(); pg.get_by_role('button', name=re.compile('^To do')).click(); ax('edit'); pg.get_by_role('button', name='Add part').click(); h.get_by_role('dialog', name='Add part').wait_for(); ax('add'); h.keyboard.press('Escape'); h.wait_for_timeout(300); pg.get_by_role('button', name='Close without saving').click(); m.wait_for(); m.get_by_role('button', name='Back', exact=True).click(); m.wait_for(state='detached')
        B(re.compile('^Back to Journal')).click()
    print('ok accessibility'); c.close(); t.close(); b.close()
errs = [e for e in page_errors if not noise(e)]; assert not errs, errs[:5]
