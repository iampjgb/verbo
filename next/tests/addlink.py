"""Add a link in a note, beside the real live app: the same groups, rows and counts for the same words, the same marks in the note for every kind of link, the paragraph of a book,
the cards and drawers of maps, notes and books, Unlink, and Recent. VERBO_TEST_ENGINE=webkit for Safari's engine."""
import os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); BAD = []
OTHER = "{ id: 'n77', title: 'Bethel and Jacob', body: 'A stone for a pillow at Bethel.', html: '<p>A stone for a pillow at Bethel.</p>', kind: 'note', tags: [], ref: 'Genesis 28:11', createdAt: 1789000000000, updatedAt: 1789000000000 }"
PUT = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const n = " + OTHER + ", t = q.result.transaction('notes', 'readwrite'); t.objectStore('notes').put({ id: n.id, n, base: 0 }); t.oncomplete = () => { q.result.close(); r(1); }; }; })"
# [name of the group, how many, its rows as one line each]
LIVE = "() => [...document.querySelectorAll('.nlk-sec')].map(s => [s.getAttribute('aria-label'), s.querySelector('.gsgc').innerText.trim(), [...s.querySelectorAll('.nlk-r,.nlk-hit')].map(r => r.innerText.replace(/\\s+/g, ''))])"
MINE = "() => [...document.querySelectorAll('dialog[aria-label=\"Add a link\"] section')].map(s => { const h = s.querySelector('h3'); return [s.getAttribute('aria-label'), h.nextElementSibling.innerText.trim(), [...s.querySelectorAll('button')].filter(b => !/^See all/.test(b.getAttribute('aria-label') ?? '') && !/^Show all/.test(b.innerText)).map(r => r.innerText.replace(/\\s+/g, ''))]; })"
HTML = "() => [...document.querySelectorAll('.ned > p')].map(p => { const d = p.cloneNode(true); d.querySelectorAll('nc-card,.nc-card,svg').forEach(x => x.remove()); return [...d.querySelectorAll('span')].filter(s => /\\b(ref|ent|topic|word|blink)\\b/.test(s.className)).map(s => [s.className.replace(' nctap', ''), s.dataset.kind ?? '', s.dataset.r ?? '', s.dataset.id ?? '', s.dataset.k ?? '', s.dataset.t ?? '', s.dataset.ti ?? '', s.dataset.name ?? '', s.textContent.trim()].join('|')); }).filter(x => x.length)"
CARDS = "live => [...document.querySelectorAll(live ? 'nc-card' : '.nc-card')].map(c => { const r = (live ? c.shadowRoot : c)?.querySelector('.ncc'); if (!r) return ''; const d = r.cloneNode(true); d.querySelectorAll('svg,style').forEach(x => x.remove()); return d.textContent.replace(/\\s+/g, ''); })"
def bad(*x): BAD.append(x); print('different:', str(x)[:700])
with sync_playwright() as pw:
    b = launch(pw)
    def page(url):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(25000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}));localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}")
        return c, g.goto(url) and g
    c, g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(1000)
    g.evaluate("() => { const a = __vbApp, n = " + OTHER + "; a.setState({ notes: [n] }); }"); g.wait_for_timeout(200)
    g.evaluate("() => { const a = __vbApp, n = { id: 'x1', title: '', body: 'Here', html: '<p>Here </p>', kind: 'note', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }; a.push('note', { edit: n, nedStatus: '', nedAa: false, nedLk: null }); }")
    g.wait_for_selector('.ned'); g.wait_for_function('!!__vbApp._fx')
    t, h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.wait_for_timeout(600); h.evaluate(PUT); h.reload(); h.get_by_role('heading', name='Journal').wait_for()
    h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned')
    K = h.keyboard; h.locator('.ned').click(); K.type('Here '); g.locator('.ned').click(); g.keyboard.press('End')
    BTN = 'Add a link to a verse or a book'; FIELD = 'Search everything in Verbo'
    def open_(q):
        q.bring_to_front(); q.get_by_role('button', name=BTN).click(); q.get_by_label(FIELD).wait_for()
    def ask(q, words, js):
        q.bring_to_front(); q.get_by_label(FIELD).fill(words); last = None; same = 0
        for _ in range(90):
            q.wait_for_timeout(300); x = q.evaluate(js); same = same + 1 if x and x == last else 0; last = x
            if same >= 6: break
        return last or []
    open_(g); open_(h); h.get_by_text('Verses, people, maps, topics, books and notes').wait_for()
    SHELF = [g.locator('.nlk-bkt').all_inner_texts(), h.locator('dialog button span.line-clamp-2').all_inner_texts()]
    if SHELF[0] != SHELF[1]: bad('the shelf', SHELF)
    for words in ('Bethel', 'paul', 'grace', 'agape', 'good shepherd', 'storm', 'zzxq'):
        L, M = ask(g, words, LIVE), ask(h, words, MINE); 
        # the trial's Search has no Commentary and no topics of the Dictionary of Bible Themes yet; it shows places that read alike once, and puts speech inside a quoted verse in single marks
        L, M = [[x for x in l if x[0] not in ('Commentary', 'Topics')] for l in (L, M)]; L = [[k, None if k == 'Places' and len(set(r)) < len(r) else n, list(dict.fromkeys(r))] if k == 'Places' else [k, n, r] for k, n, r in L]
        L, M = [[[k, n, [re.sub('[‘’](?=”)|(?<=“)‘', '', x) for x in r]] for k, n, r in l] for l in (L, M)]
        if words == 'zzxq': h.get_by_text('Nothing found').wait_for(); assert not L and not M; continue
        A, B = {x[0]: x[1:] for x in L}, {x[0]: x[1:] for x in M}
        if [x[0] for x in L] != [x[0] for x in M]: bad(words, 'groups', [x[0] for x in L], [x[0] for x in M])
        for k in A:
            if A[k][0] is None and k in B and set(A[k][1]) <= set(B[k][1]): continue
            if k in B and A[k] != B[k]: bad(words, k, A[k][0], B[k][0], [(x, y) for x, y in zip(A[k][1], B[k][1]) if x != y] or (len(A[k][1]), len(B[k][1])))
        print('looked at', words, [(x[0], x[1]) for x in M])
    # an exact name stands on top, with a look at it first
    for q, js in ((g, LIVE), (h, MINE)): ask(q, 'Bethel', js)
    x = [g.locator('.nlk-best').inner_text(), h.locator('dialog').get_by_role('button', name='Add link').locator('xpath=../..').inner_text()]; x = [re.sub(r'\s+', ' ', i).strip() for i in x]
    if x[0] != x[1]: bad('best match', x)
    h.get_by_role('button', name='Preview').click(); h.locator('dialog[open]').nth(1).wait_for(); h.locator('dialog[open]').nth(1).get_by_role('button', name=re.compile('^Close')).click(); h.wait_for_function("() => document.querySelectorAll('dialog[open]').length === 1")
    print('ok the groups and the best match' if not BAD else 'groups differ')
    # ---------- one link of every kind, the same marks as the live app writes
    def pick(q, words, js, name, chip=None):
        ask(q, words, js)
        if chip: q.get_by_role('group', name='Filter').get_by_role('button', name=re.compile('^' + chip)).click(); q.wait_for_timeout(1500)
        q.get_by_role('button', name=name).first.click(); q.wait_for_timeout(500)
    WANT = [('Bethel', 'Add link', None), ('paul', re.compile('^Add a link to the map '), 'Maps'), ('grace', re.compile('^Add a link to the topic Grace of God'), 'Topics'), ('agape', re.compile('^Add a link to .*Greek word$'), 'Original'), ('good shepherd', re.compile(r'^Add a link to \w+ \d+:\d+$'), 'Bible'), ('stone for a pillow', re.compile('^Add a link to the note Bethel'), None)]
    for i, (words, name, chip) in enumerate(WANT):
        for q, js in ((g, LIVE), (h, MINE)):
            if i: open_(q)
            pick(q, words, js, name, chip); q.get_by_label(FIELD).wait_for(state='detached')
    # a reference typed in the box
    for q in (g, h): open_(q); q.bring_to_front(); q.get_by_label(FIELD).fill('John 3:16'); q.get_by_role('button', name=re.compile(r'^John 3:16')).first.click(); q.wait_for_timeout(500)
    x = [g.evaluate(HTML), h.evaluate(HTML)]
    if x[0] != x[1]: bad('the marks', [(i, j) for i, j in zip(sum(x[0], []), sum(x[1], [])) if i != j], len(sum(x[0], [])), len(sum(x[1], [])))
    else: assert len(sum(x[0], [])) >= 7, x; print('ok the same marks for', len(sum(x[0], [])), 'links')
    for _ in range(20):
        x = [[y for y in q.evaluate(CARDS, q is g)] for q in (g, h)]
        if x[0] == x[1] and not any('Getting' in y for y in x[1]): break
        for q in (g, h): q.bring_to_front(); q.wait_for_timeout(400)
    if x[0] != x[1]: bad('the cards', [(i, j) for i, j in zip(*x) if i != j], len(x[0]), len(x[1]))
    else: print('ok the cards of all of them')
    # ---------- a paragraph of a book
    def para(q):
        q.bring_to_front(); q.locator('dialog button:has(span.line-clamp-2), .nlk-bk').filter(has_text='Pilgrim').click(); d = q.get_by_role('dialog', name='Pick a paragraph'); d.wait_for(); return d
    open_(h); d = para(h); s = d.get_by_label('Chapter'); s.locator('option').nth(3).wait_for(state='attached'); s.select_option(index=2); r = d.get_by_role('radio'); assert d.get_by_role('button', name='Choose a paragraph').is_disabled()
    i = next(i for i in range(r.count()) if len(r.nth(i).inner_text()) > 200); said = r.nth(i).inner_text().strip(); r.nth(i).click(); assert r.nth(i).get_attribute('aria-checked') == 'true'; d.get_by_role('button', name=re.compile(r'^Link · p\. \d+$')).click(); d.wait_for(state='detached')
    B = h.locator('.ned span.blink[data-kind=book]'); assert re.match(r'The Pilgrim’s Progress\s*· p\. \d+$', B.inner_text().strip()), B.inner_text(); assert said.startswith(B.get_attribute('data-q')[:60]), (said[:80], B.get_attribute('data-q'))
    h.wait_for_function("t => [...document.querySelectorAll('.nc-card')].some(c => c.textContent.includes(t) && c.textContent.includes('John Bunyan'))", arg=said[:50]); print('ok a paragraph of a book')
    # by its words: the paragraph found is chosen already
    open_(h); ask(h, 'slough of despond', MINE); h.get_by_role('button', name=re.compile('^Link a paragraph from The Pilgrim')).filter(has_text=re.compile('slough of despond', re.I)).first.click(); d = h.get_by_role('dialog', name='Pick a paragraph'); d.wait_for(); sel = re.sub(r'\s+', ' ', d.locator('[role=radio][aria-checked=true]').inner_text()); assert 'slough of despond' in sel.lower() or sel.endswith('…'), sel # a long paragraph shows only its start here, and the words can come after it
    d.get_by_role('button', name='Back to results').click(); d.wait_for(state='detached'); assert h.get_by_label(FIELD).input_value() == 'slough of despond'; h.get_by_role('dialog', name='Add a link').get_by_role('button', name='Close').click(); h.get_by_label(FIELD).wait_for(state='detached')
    # ---------- the drawers of a map, a note and a book, and Unlink
    DR = {'map': 'Open full map', 'note': 'Open note', 'book': 'Open in book'}
    for k in ('map', 'note', 'book'):
        h.locator(f'.ned span.blink[data-kind={k}]').first.click(); d = h.locator('dialog[open]'); d.get_by_role('button', name=DR[k]).wait_for(); h.wait_for_timeout(900); mine = d.inner_text(); assert d.get_by_role('button', name=DR[k]).is_enabled(), k
        if k != 'book':
            g.bring_to_front(); g.locator(f'.ned span.blink[data-kind={k}]').first.click(); l = g.locator('.sheet').filter(has=g.get_by_role('button', name='Unlink')); l.wait_for(); g.wait_for_timeout(1500); live = l.inner_text(); x = [re.sub(r'\s+', '', i) for i in (live, mine)]
            if x[0] != x[1]: bad('the drawer of a ' + k, x)
            l.get_by_role('button', name='Close').click(); l.wait_for(state='detached'); h.bring_to_front()
        d.get_by_role('button', name='Close').click(); d.wait_for(state='detached')
    N = h.locator('.ned span.blink').count(); T = h.locator('.ned span.blink[data-kind=map]').first.inner_text().strip(); h.locator('.ned span.blink[data-kind=map]').first.click(); h.get_by_role('button', name='Unlink').click(); h.locator('dialog[open]').wait_for(state='detached')
    assert h.locator('.ned span.blink').count() == N - 1 and T in h.locator('.ned').inner_text(); h.locator('.ned').press('Control+z'); assert h.locator('.ned span.blink').count() == N; print('ok the drawers and Unlink')
    # Recent: the last ones first; kept with the note after it is opened again
    open_(h); x = h.locator('dialog h3', has_text='Recent').locator('xpath=following-sibling::button').all_inner_texts(); assert len(x) == 6 and 'Pilgrim' in x[0] and x[1].startswith('John 3:16'), x; h.get_by_role('dialog', name='Add a link').get_by_role('button', name='Close').click(); h.get_by_label(FIELD).wait_for(state='detached')
    h.get_by_text('Saved', exact=True).first.wait_for(); was = h.evaluate(HTML); h.locator('.ned span.blink[data-kind=note]').click(); h.get_by_role('button', name='Open note').click(); h.wait_for_function("() => document.querySelector('.ned')?.textContent.trim() === 'A stone for a pillow at Bethel.'"); print('ok Recent, and to the other note')
    finish(b)
    assert not BAD, f'{len(BAD)} differences'
print('Add a link is ready', flush=True); os._exit(0)
