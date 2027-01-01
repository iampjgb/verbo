"""Links that appear by themselves in notes, beside the real live app: names, Greek and Hebrew words and topics, the menu at a word, cards, Which John?, and words that stay plain.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
ROWS = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(t.result.map(x => x.n)); }; }; })"
LINKS = "p => [...document.querySelectorAll(p + ' span')].filter(s => /\\b(ent|amb|word|topic|nolk)\\b/.test(s.className) && !s.closest('.nc-card')).map(s => [s.className.replace(' nctap', ''), s.textContent, s.dataset.id ?? s.dataset.k ?? s.dataset.t ?? '', s.dataset.amb ?? ''])"
TEXT = ['Paul wrote to Timothy about grace and faith, and grace again.', 'Moses at Mount Sinai, then Bethel and Jerusalem.', 'John baptized Jesus in the Jordan.', 'agape, Logos and shalom, not agapes.', '1 John 4:8 and John 3:16, then Mary and James.', 'Peter’s boat, Simon Peter and Mary Magdalene. God is love.', 'David, Goliath and King Saul in Hebron. The Holy Spirit.', 'PRAYER and Prayer. Peace, joy, hope.', 'Daniel 4 friends, Mark said to Luke, Ruth and Boaz.', 'Resurrection of Lazarus in Bethany near Jericho.']
with sync_playwright() as pw:
    b = launch(pw)
    def page(url):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e)))
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}));localStorage.setItem('vnext-place',JSON.stringify({b:42,c:3,v:16}))}"); g.goto(url); return c, g
    c, g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(1000)
    g.evaluate("t => { const a = __vbApp, n = { id: 'x1', title: '', body: 'x', html: t.map(x => '<p>' + x + '</p>').join(''), kind: 'note', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }; a.push('note', { edit: n, nedStatus: '', nedAa: false, nedMenu: false }); }", TEXT)
    g.wait_for_selector('.ned'); g.wait_for_function('!!__vbApp._fx'); g.wait_for_timeout(1500); LIVE = g.evaluate(LINKS, '.ned')
    t, h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); K = h.keyboard
    for x in TEXT: K.insert_text(x); K.press('Enter')
    h.wait_for_function("() => document.querySelector('.ned span.ent')"); h.get_by_label('Title', exact=True).click(); h.wait_for_timeout(900); MINE = h.evaluate(LINKS, '.ned')
    assert LIVE == MINE, ([x for x in LIVE if x not in MINE], [x for x in MINE if x not in LIVE], len(LIVE), len(MINE)); print('ok', len(LIVE), 'links, the same as in the live app')
    # kept as the live app keeps them
    HTML = "() => [...document.querySelectorAll('.ned > p')].map(p => { const d = p.cloneNode(true); d.querySelectorAll('nc-card,.nc-card').forEach(x => x.remove()); d.querySelectorAll('span').forEach(s => { const a = [...s.attributes].map(x => x.name + '=' + x.value).sort().join(' '); s.replaceWith('{' + a + '|' + s.textContent + '}') }); return d.textContent }).filter(x => x.trim())"
    for x, y in zip(g.evaluate(HTML), h.evaluate(HTML)): assert x == y, (x, y)
    print('ok the same marks in the note')
    # the word at the cursor waits; a changed word is plain again, and comes back
    P = h.locator('.ned > p'); P.last.click(); K.type('koinonia'); h.wait_for_timeout(800); assert not P.last.locator('span.word').count(); K.type(' x'); h.wait_for_function("() => document.querySelector('.ned > p:last-child span.word')"); K.press('Backspace'); K.press('Backspace'); K.press('Backspace'); h.wait_for_timeout(100); assert not P.last.locator('span.word').count(), 'koinoni is no word'; K.type('a '); h.wait_for_function("() => document.querySelector('.ned > p:last-child span.word')"); assert P.last.inner_text().strip() == 'koinonia'; print('ok while typing')
    # ---------- the menu at a word: the same rows as in the live app
    MENU = "() => [...document.querySelectorAll('[role=menu] [role=menuitem]')].map(b => b.innerText.replace(/\\s*\\n\\s*/g, ' / ').trim())"
    # the live app listens for Escape a moment after its menu is there, so a key pressed at once can come too early
    def away(q, what):
        for _ in range(6):
            q.keyboard.press('Escape'); q.wait_for_timeout(250)
            if not q.locator('[role=menu]').count(): return
        raise AssertionError(('the menu stays', q is g, what))
    def both(sel, held=False):
        out = []
        for q in (g, h):
            q.bring_to_front(); e = q.locator('.ned ' + sel).first; e.scroll_into_view_if_needed(); q.wait_for_timeout(150)
            e.click(button='right' if held else 'left'); q.wait_for_selector('[role=menu]'); out.append(q.evaluate(MENU)); away(q, (sel, held))
        assert out[0] == out[1], (sel, held, out); return out[0]
    for s in ('span.ent[data-name=Paul]', 'span.ent[data-name=Jerusalem]', 'span.amb', 'span.word', 'span.topic', 'span.ref'): both(s); both(s, True)
    print('ok the menus')
    # ---------- the cards: the same words as in the live app
    CARD = "live => { const c = document.querySelector(live ? 'nc-card' : '.nc-card'), r = live ? c?.shadowRoot?.querySelector('.ncc') : c?.querySelector('.ncc'); if (!r) return null; const d = r.cloneNode(true); d.querySelectorAll('svg,style').forEach(x => x.remove()); return d.textContent.replace(/\\s+/g, ' ').trim() }"
    for s in ('span.ref', 'span.ent[data-name=Moses]', 'span.ent[data-name=Jerusalem]', 'span.word[data-name=agape]', 'span.topic[data-name=grace]'):
        out = []
        for q in (g, h):
            q.bring_to_front(); q.locator('.ned ' + s).first.click(); mi = q.get_by_role('menuitem', name=re.compile('^Show '))
            try: mi.wait_for(timeout=4000)
            except Exception: q.keyboard.press('Escape'); q.wait_for_timeout(400); q.locator('.ned ' + s).first.click() # when the menu didn't open, close what is open and tap once more
            mi.click(); last = None
            for _ in range(40):
                q.wait_for_timeout(300); x = q.evaluate(CARD, q is g)
                if x and x == last and 'Getting' not in x: break
                last = x
            out.append(re.sub(r'\s', '', x or '')); q.locator('.ned ' + s).first.click(); q.get_by_role('menuitem', name='Hide the card').click(); q.wait_for_timeout(200); assert not q.evaluate(CARD, q is g)
        assert out[0] == out[1] and out[0], (s, out)
    print('ok the cards')
    # a card is kept with the note and never becomes part of its words; Show all and Hide all
    h.get_by_role('button', name='Show all').click(); h.wait_for_timeout(500); n = h.locator('.nc-card').count(); assert n > 15, n; h.wait_for_timeout(700); r = h.evaluate(ROWS)[0]; assert r['html'].count('data-open="1"') == n and 'nc-card' not in r['html'] and 'Open in drawer' not in r['body']
    h.reload(); h.wait_for_selector('.nc-card'); assert h.locator('.nc-card').count() == n; h.get_by_role('button', name='Hide all').click(); h.wait_for_selector('.nc-card', state='detached'); print('ok all cards at once, also after opening the note again')
    # a verse card: another version, a name in it, the drawer
    h.locator('.ned span.ref', has_text='John 3:16').click(); h.get_by_role('menuitem', name='Show verse here').click(); h.wait_for_function("() => /For God so loved/.test(document.querySelector('.nc-card')?.textContent ?? '')"); h.get_by_role('button', name='BSB, change the version').click(); h.wait_for_function("() => /only begotten/.test(document.querySelector('.nc-card')?.textContent ?? '')"); h.get_by_role('button', name='Open in drawer').click(); h.wait_for_selector('dialog[open]'); h.locator('dialog[open]').last.get_by_role('button', name='Close', exact=True).click(); h.wait_for_selector('dialog', state='detached'); print('ok a verse card')
    # ---------- Which John? The same people in the same order, and the choice is for the whole note
    WHO = "() => [...document.querySelectorAll('[role=radio]')].map(b => b.innerText.replace(/\\s*\\n\\s*/g, ' / ').trim())"; out = []
    for q in (g, h): q.bring_to_front(); q.locator('.ned span.amb').first.click(); q.get_by_role('menuitem', name=re.compile('^Choose who')).click(); q.wait_for_function("() => document.querySelectorAll('[role=radio]').length > 2"); q.wait_for_timeout(400); out.append(q.evaluate(WHO))
    assert out[0] == out[1], out
    name = h.locator('dialog h2').inner_text()[6:-1]; h.get_by_role('radio').first.click(); h.get_by_role('button', name='Link', exact=True).click(); h.wait_for_selector('dialog', state='detached'); L = [x for x in h.evaluate(LINKS, '.ned') if x[1] == name]; assert L and all(x[0] == 'ent' and x[3] == '1' for x in L), L; h.wait_for_timeout(800); assert name in h.evaluate(ROWS)[0]['entPick']
    P.last.click(); K.press('Control+End'); K.type(f'{name} and'); K.press('Enter'); h.wait_for_timeout(900); x = h.evaluate(LINKS, '.ned > p:nth-last-child(2)'); assert x[-1:] == [L[0]], ('the same one again further on', x, L[0], h.evaluate("() => [...document.querySelectorAll('.ned > p')].slice(-4).map(p => p.innerHTML.slice(0, 200))")); print('ok Which', name)
    # ---------- words that stay plain: one, all in this note, and linked again
    h.locator('.ned span.topic', has_text='faith').click(); h.get_by_role('menuitem', name='Don’t link this').click(); h.get_by_text('“faith” stays plain text').wait_for(); h.locator('.ned span.nolk', has_text='faith').click(button='right'); h.get_by_role('menuitem', name=re.compile('^Link this again')).click(); h.wait_for_function("() => [...document.querySelectorAll('.ned span.topic')].some(s => s.textContent === 'faith')")
    # a second hold within a second of the first is taken as one that slipped
    h.wait_for_timeout(1000); h.locator('.ned span.ent', has_text='Moses').click(button='right'); h.get_by_role('menuitem', name='Don’t link “Moses” in this note').click(); K.press('Control+End'); P.last.click(); K.type('Moses again'); K.press('Enter'); h.wait_for_timeout(900); assert not h.locator('.ned span', has_text='Moses').count(); h.reload(); h.wait_for_selector('.ned span.ent'); h.wait_for_timeout(900); assert not h.locator('.ned span', has_text='Moses').count(); print('ok words that stay plain')
    # a note that is only opened isn't saved again
    r = h.evaluate(ROWS)[0]; h.reload(); h.wait_for_selector('.ned span.ent'); h.wait_for_timeout(1500); h.get_by_role('button', name='Back to Journal').click(); h.wait_for_selector('.ned', state='detached'); assert h.evaluate(ROWS)[0]['updatedAt'] == r['updatedAt']; print('ok opening changes nothing')
    finish(b)
print('all links by themselves passed', flush=True); os._exit(0)
