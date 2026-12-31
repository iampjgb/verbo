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
    h.get_by_role('button', name='New note').click(); h.wait_for_selector('.ned')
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

    for q, js in ((g, LIVE), (h, MINE)): ask(q, 'paul', js)
    L = g.evaluate("""() => { const a = __vbApp, w = (__vbApp.nedWorks().find(x => /Pilgrim/.test(x.w.title || x.it.title || '')) || {}).w; if (!w) return __vbApp.nedWorks().map(x => x.id); const cl = a.urLens(w);
      return { ppc: a._ppc || null, order: w.order, rows: w.order.map((id, k) => { const sc = w.secs[id], H = (sc.parts || []).join(''); return [k, id, (sc.title || '').slice(0, 30), cl.cum[k], cl.len[id], H.length, (sc.txt || '').length, (sc.parts || []).length] }) } }""")
    T = h.evaluate("""() => { const t = [...__shelfGot.values()].find(x => x && /Pilgrim/.test(x.title)); if (!t) return null; let at = 0;
      return t.secs.map((s, i) => { const h = s.html() ?? '', mine = h.replace(/>\\s+</g, '><').replace(/<[^>]*>/g, '').replace(/\\s+/g, ' ').length + 450 * (h.match(/<img (?!class="uico)/g) ?? []).length + 40 * (h.match(/<(?:tr|li|h\\d)[ >]/g) ?? []).length, live = h.replace(/<[^>]*>/g, '').length + 450 * (h.match(/<img (?!class="uico)/g) ?? []).length + 40 * (h.match(/<(?:tr|li|h\\d)[ >]/g) ?? []).length, was = at; at += mine; return [i, (s.t || '').slice(0, 30), was, mine, live, h.length, (h.match(/<img/g) ?? []).length, (h.match(/&[a-z#0-9]+;/g) ?? []).length] }) }""")
    print('LIVE ppc', L.get('ppc') if isinstance(L, dict) else L)
    if isinstance(L, dict):
        for r in L['rows']: print('L', r)
    for r in T or []: print('T', r)
    G = g.evaluate("""() => { const w = (__vbApp.nedWorks().find(x => /Pilgrim/.test(x.w.title || x.it.title || '')) || {}).w, id = w.order[3], H = w.secs[id].parts.join(''); return H.slice(0, 1500) }""")
    M = h.evaluate("""() => { const t = [...__shelfGot.values()].find(x => x && /Pilgrim/.test(x.title)); return (t.secs[3].html() ?? '').slice(0, 1500) }""")
    print('LIVE SEC3 HTML', G); print('TRIAL SEC3 HTML', M)
