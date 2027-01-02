"""The Margin Bible outside its own page, beside the real live app.  VERBO_TEST_ENGINE=webkit for Safari's engine.
One chapter written in (a pen stroke, a typed note, an underline, a highlight on the words, a picture), put into both apps' own stores, then:
the pencils in Read, in Compare and word by word stand at the same verses as the live app's own pencils, the Margin pencils switch hides them, a pencil opens the drawer "Your margin"
and that opens the Margin Bible at the place; a margin is taken out of its chapter (asked first, as the live app asks), comes back with Undo and from Recently deleted, and is deleted for good; the Journal's Margins and All say the same words as the live app's; Search finds a typed word and opens it;
an axe check of the Journal's Margins in the e-ink and dark looks."""
import json, re, sys, time
from pathlib import Path
from urllib.parse import quote
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block')
K = 'mb/BSB/m/42/3'
PUT = """([db, k, r]) => new Promise((ok, no) => { const q = indexedDB.open(db); q.onsuccess = () => { const d = q.result, t = d.transaction('meta', 'readwrite'); t.objectStore('meta').put(r, k); t.oncomplete = () => { d.close(); ok() }; t.onerror = () => no(t.error) } })"""
GET = "([db, k]) => new Promise((ok, no) => { const q = indexedDB.open(db); q.onsuccess = () => { const d = q.result, r = d.transaction('meta').objectStore('meta').get(k); r.onsuccess = () => { d.close(); ok(r.result ?? null) }; r.onerror = () => no(r.error) } })"
WORD = 'zephyrine' # a word of a typed note, found by Search and nowhere in the Bible

def live(b):
    c = b.new_context(**OPT); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) { localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-read', JSON.stringify({ book: 'John', ch: 3, v: 1, hl: {} })); localStorage.setItem('verbo-mb', JSON.stringify({ side: 'right', mw: 128, size: 'm', set: 1 })) }")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); return c, g

def lines(b): # the page as the live app lays it out for a new chapter
    c, g = live(b); g.evaluate("__vbApp.openPassage('John', 3)"); g.wait_for_timeout(900)
    g.evaluate("__vbApp.mbOpen()"); g.wait_for_function("__vbApp._mb && __vbApp._mb.rkey && __vbApp._mb.rec && __vbApp._mb.rec.lines.length")
    k, L = g.evaluate("[__vbApp._mb.rkey, __vbApp._mb.rec.lines]"); c.close(); assert k == K, k; return L

def record(L): # marks beside verses 16 and 5, an underline on verse 10, a highlight on the words of verse 3: that one gets no pencil
    at = {}
    for i, P in enumerate(L):
        for l in P:
            if l.get('n'): at.setdefault(l['v'], (i, l))
    ink = [[] for _ in L]
    i, l = at[16]; ink[i].append({'i': 'pen16', 't': 'pen', 'c': 'blue', 'w': 2.1, 'p': [336, l['y'] + 6, 360, l['y'] + 4, 392, l['y'] + 9]})
    i, l = at[5]; ink[i].append({'i': 'tx5', 't': 'tx', 'c': 'ink', 'w': 14, 'p': [330, l['y']], 'u': 110, 'm': 'The wind is ' + WORD})
    i, l = at[10]; ink[i].append({'i': 'ul10', 't': 'ul', 'c': 'red', 'w': 1.8, 'p': [20, l['y'] + l['h'] - 3, 160, l['y'] + l['h'] - 3]})
    i, l = at[3]; ink[i].append({'i': 'hl3', 't': 'hl', 'c': 'yellow', 'w': 14, 'b': 1, 'p': [0, l['y'] + l['h'] / 2, 200, l['y'] + l['h'] / 2]})
    i, l = at[21]; ink[i].append({'i': 'md21', 't': 'md', 'c': 'ink', 'w': 1, 'p': [330, l['y']], 'd': 'doc', 'f': 'mbfnotthere', 'u': 90, 'h': 40, 'm': 'notes.pdf'})
    return {'v': 1, 'lines': L, 'ink': ink, 'bl': [0 for _ in L], 'gone': {}, 'sd': {'s': 'right', 'l': 128, 'r': 128}, 'at': int(time.time() * 1000) - 3 * 86400000}

def trial(b, theme='eink', hash='#read', rec=None, more=()): # the trial on John 3:16, with the record put into its own database before it starts
    c = b.new_context(**OPT); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
    g.goto(URL + 'licences.txt'); g.evaluate("th => { localStorage.setItem('vnext-place', JSON.stringify({ b: 42, c: 3, v: 16 })); const q = JSON.parse(localStorage.getItem('vnext-prefs') || '{}'); localStorage.setItem('vnext-prefs', JSON.stringify({ ...q, theme: th, ver: 'BSB' })) }", theme)
    g.goto(NEXT + '#journal'); g.get_by_role('heading', name='Journal').wait_for(); g.wait_for_timeout(500) # the trial's database is made
    if rec: g.evaluate(PUT, ['vnext-lib', K, rec])
    for k in more: g.evaluate(PUT, ['vnext-lib', k, {**rec, 'at': rec['at'] - 86400000}])
    g.goto(NEXT + hash); g.reload(); return c, g

def pins(g): return sorted(int(x) for x in g.eval_on_selector_all('[data-pin]', 'e => e.map(x => x.dataset.pin)'))

with sync_playwright() as pw:
    b = launch(pw)
    rec = record(lines(b))

    # --- the live app with the same record: its pencils, and its Journal's words
    lc, lg = live(b)
    lg.evaluate(PUT, ['verbo-lib', K, rec]); lg.evaluate("k => localStorage.setItem('verbo-mbx', JSON.stringify({ [k]: 5 }))", K)
    lg.reload(); lg.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
    lg.evaluate("() => { __vbApp.setState({ tab: 'read', stack: [], overlay: null }); __vbApp.openPassage('John', 3) }")
    lg.wait_for_function("() => document.querySelectorAll('.mbp[data-mb]').length > 0", timeout=20000); lg.wait_for_timeout(600)
    want = sorted({int(x.split('|')[2]) for x in lg.eval_on_selector_all('.mbp[data-mb]', 'e => e.map(x => x.dataset.mb)') if x.startswith('John|3|')})
    assert 16 in want and 5 in want and 3 not in want, want
    # its pencils in Compare (beside KJV) and word by word (GRK)
    side = {}
    for b2 in ('KJV', 'GRK'):
        lg.evaluate("b2 => __vbApp.setState({ layout: 'compare', ver2: b2 })", b2)
        lg.wait_for_function("() => document.querySelectorAll('.mbp[data-mb]').length > 0", timeout=30000); lg.wait_for_timeout(800)
        side[b2] = sorted({int(x.split('|')[2]) for x in lg.eval_on_selector_all('.mbp[data-mb]', 'e => e.filter(x => x.offsetParent).map(x => x.dataset.mb)') if x.startswith('John|3|')})
        assert side[b2] == want, (b2, side[b2], want)
    lg.evaluate("__vbApp.setState({ layout: 'single' })")
    lg.evaluate("__vbApp.jnGo('mg', { tab: 'notes', dvHistory: false, jnFold: false, jnSOn: false })")
    lg.wait_for_function("() => (__vbApp.renderVals().mgRows || []).length > 0", timeout=20000)
    mg = lg.evaluate("__vbApp.renderVals().mgRows.map(r => ({ a: r.a, t: r.t, v: r.v, k: r.k, m: r.m, da: r.da }))")
    lg.evaluate("__vbApp.mbAsk('BSB/42/3')"); ask = lg.evaluate("[__vbApp.state.ntrAsk.t, __vbApp.state.ntrAsk.s]"); lg.evaluate("__vbApp.setState({ ntrAsk: null })")
    lg.evaluate("__vbApp.jnGo('all')"); lg.wait_for_function("() => (__vbApp.renderVals().dvItems || []).some(d => d.isM)", timeout=20000)
    allM = lg.evaluate("__vbApp.renderVals().dvItems.filter(d => d.isM).map(d => d.aria)")
    lc.close()
    assert len(mg) == 1 and len(allM) == 1, (mg, allM)
    print('the live app:', want, mg[0]['a'], flush=True)

    # --- Read: the pencils, at the same verses
    c, g = trial(b, rec=rec)
    g.wait_for_selector('[data-pin]', timeout=20000); g.wait_for_timeout(400)
    assert pins(g) == want, (pins(g), want)
    p = g.locator('[data-pin="16"]'); assert p.get_attribute('aria-label') == 'You wrote beside verse 16. See your margin'
    bx = p.bounding_box(); assert bx and bx['width'] >= 24 and bx['height'] >= 20, bx
    assert g.locator('[data-v="16"] [data-pin]').count() == 1, 'the pencil is not in its verse'
    print('ok pencils', pins(g), flush=True)
    # the switch in Reading options hides them, and shows them again
    g.get_by_role('button', name='Reading options').click(); sw = g.get_by_role('switch', name='Margin pencils'); assert sw.get_attribute('aria-checked') == 'true'
    sw.click(); assert sw.get_attribute('aria-checked') == 'false'; g.keyboard.press('Escape'); g.wait_for_timeout(500)
    assert g.locator('[data-pin]').count() == 0, 'the pencils did not hide'
    assert json.loads(g.evaluate("localStorage.getItem('vnext-prefs')"))['pen'] is False
    g.get_by_role('button', name='Reading options').click(); g.get_by_role('switch', name='Margin pencils').click(); g.keyboard.press('Escape')
    g.wait_for_selector('[data-pin="16"]'); assert pins(g) == want
    print('ok the switch', flush=True)
    # Compare and word by word: the same pencils, on the first Bible's verses, one each
    for b2 in ('KJV', 'GRK'):
        g.evaluate("b2 => { const v = JSON.parse(localStorage.getItem('vnext-view') || '{}'); v.layout = 'compare'; v.ver2 = b2; localStorage.setItem('vnext-view', JSON.stringify(v)) }", b2)
        g.reload(); g.wait_for_selector('[data-pin]', timeout=30000); g.wait_for_timeout(600)
        assert pins(g) == side[b2], (b2, pins(g), side[b2])
        assert g.locator('[data-pin="16"]').count() == 1, 'two pencils on one verse'
        assert g.locator('[data-pin="16"]').get_attribute('aria-label') == 'You wrote beside verse 16. See your margin'
        bx = g.locator('[data-pin="16"]').bounding_box(); assert bx and bx['width'] >= 24, bx
        g.locator('[data-pin="16"]').click(); g.get_by_role('dialog', name='Your margin, John 3:16').wait_for(); g.keyboard.press('Escape'); g.wait_for_timeout(400)
        print('ok pencils in', 'word by word' if b2 == 'GRK' else 'Compare', pins(g), flush=True)
    g.evaluate("() => { const v = JSON.parse(localStorage.getItem('vnext-view') || '{}'); v.layout = 'single'; localStorage.setItem('vnext-view', JSON.stringify(v)) }"); g.reload(); g.wait_for_selector('[data-pin]', timeout=30000)
    # a tap: the drawer "Your margin", with a picture of the page, and Open in Margin Bible goes to the place
    sel = g.locator('[aria-pressed=true][data-go]').count()
    g.locator('[data-pin="16"]').click()
    d = g.get_by_role('dialog', name='Your margin, John 3:16'); d.wait_for()
    assert g.locator('[aria-pressed=true][data-go]').count() == sel, 'the tap picked the verse too'
    g.wait_for_function("() => document.querySelectorAll('dialog[open] svg g path').length > 0", timeout=10000) # the picture of the page, with the pen stroke
    d.get_by_role('button', name='Open in Margin Bible').click()
    g.wait_for_function("k => location.hash.startsWith('#margin/' + k + '@')", arg=quote(K, safe=''))
    h = g.evaluate('location.hash'); i, y = h.split('@')[1].split(','); assert int(i) == next(n for n, P in enumerate(rec['ink']) if any(s['i'] == 'pen16' for s in P)), h
    g.get_by_role('dialog', name='Margin Bible').wait_for(timeout=20000)
    print('ok a pencil opens the Margin Bible at', h, flush=True)
    c.close()

    # --- the Journal: All, and Margins, in the live app's words
    c, g = trial(b, hash='#journal', rec=rec)
    row = g.locator(f'button[data-mb="{K}"]'); row.wait_for(timeout=20000)
    assert g.get_by_role('button', name=allM[0], exact=True).count() == 1, (row.inner_text(), allM[0]) # its name for a screen reader, in the live app's words
    g.get_by_role('group', name='Show').get_by_role('button', name='Margins').click()
    g.get_by_role('group', name='Show').get_by_role('button', name='Margins', pressed=True).wait_for(); g.wait_for_function('!document.documentElement.dataset.mv'); g.wait_for_timeout(400) # the list slides to its side first
    card = g.locator(f'button[data-mb="{K}"]'); card.wait_for(timeout=20000)
    assert g.get_by_role('button', name=mg[0]['a'], exact=True).count() == 1, (card.inner_text(), mg[0]['a'])
    t = card.locator('[data-words]').inner_text().split('\n'); assert t == [x for x in (mg[0]['t'], mg[0]['v'], mg[0]['k'], mg[0]['m']) if x], (t, mg[0])
    g.wait_for_function("() => document.querySelectorAll('[data-mb] svg g path').length > 0", timeout=10000) # its picture
    assert g.get_by_role('button', name='Write in margin').count() == 1
    card.click(); g.wait_for_function("k => location.hash.startsWith('#margin/' + k + '@')", arg=quote(K, safe=''))
    print('ok the Journal', mg[0]['a'], flush=True)
    c.close()

    # --- taking the margin out of the chapter: asked first, in the live app's words; it goes to Recently deleted, Undo and Restore put it back
    c, g = trial(b, hash='#journal', rec=rec)
    g.get_by_role('group', name='Show').get_by_role('button', name='Margins').click(); g.locator(f'button[data-mb="{K}"]').wait_for(timeout=20000)
    rm = g.get_by_role('button', name=mg[0]['da'], exact=True); assert rm.count() == 1, mg[0]['da']
    bx = rm.bounding_box(); assert bx and bx['width'] >= 44 and bx['height'] >= 44, bx
    rm.click(); d = g.get_by_role('dialog', name=ask[0]); d.wait_for(); d.get_by_text(ask[1]).wait_for()
    d.get_by_role('button', name='Cancel').click(); d.wait_for(state='detached'); assert g.locator(f'button[data-mb="{K}"]').count() == 1, 'Cancel removed it'
    rm.click(); g.get_by_role('dialog', name=ask[0]).get_by_role('button', name='Remove').click()
    g.get_by_text('Removed the margin from John 3 (BSB)').wait_for(); g.locator(f'button[data-mb="{K}"]').wait_for(state='detached', timeout=10000)
    assert g.evaluate(GET, ['vnext-lib', K]) is None, 'the chapter is still there'
    gone = g.evaluate(GET, ['vnext-lib', 'mgbin']); assert len(gone) == 1 and gone[0]['title'] == 'John 3 (BSB) margin' and K in gone[0]['mg'] and gone[0]['mg'][K]['ink'] == rec['ink'], gone
    g.get_by_role('button', name='Undo').click(); g.get_by_text('Margin restored').wait_for(); g.locator(f'button[data-mb="{K}"]').wait_for(timeout=10000)
    assert g.evaluate(GET, ['vnext-lib', K])['ink'] == rec['ink'] and g.evaluate(GET, ['vnext-lib', 'mgbin']) == [], 'Undo did not put it back'
    # again, and back from Recently deleted
    rm.click(); g.get_by_role('dialog', name=ask[0]).get_by_role('button', name='Remove').click(); g.locator(f'button[data-mb="{K}"]').wait_for(state='detached', timeout=10000)
    g.get_by_role('group', name='Show').get_by_role('button', name='All').click()
    g.get_by_role('button', name=re.compile('^Recently deleted')).click(); a = g.get_by_role('article', name='John 3 (BSB) margin'); a.wait_for(timeout=10000)
    a.get_by_text('30 days left').wait_for(); a.get_by_role('button', name='Restore').click(); g.get_by_text('Margin restored').wait_for(); a.wait_for(state='detached')
    assert g.evaluate(GET, ['vnext-lib', K])['ink'] == rec['ink'], 'Restore did not put it back'
    # and deleted for good
    g.goto(NEXT + '#journal'); g.get_by_role('group', name='Show').get_by_role('button', name='Margins').click(); g.locator(f'button[data-mb="{K}"]').wait_for(timeout=20000)
    rm.click(); g.get_by_role('dialog', name=ask[0]).get_by_role('button', name='Remove').click(); g.locator(f'button[data-mb="{K}"]').wait_for(state='detached', timeout=10000)
    g.goto(NEXT + '#journal/deleted'); a = g.get_by_role('article', name='John 3 (BSB) margin'); a.wait_for(timeout=10000)
    a.get_by_role('button', name='Delete forever').click(); g.get_by_role('dialog', name='Delete “John 3 (BSB) margin” for good?').get_by_role('button', name='Delete').click()
    g.get_by_text('Deleted for good').wait_for(); assert g.evaluate(GET, ['vnext-lib', 'mgbin']) == [] and g.evaluate(GET, ['vnext-lib', K]) is None
    print('ok removing a margin', ask[0], flush=True)
    c.close()

    # --- Search finds a typed word and opens the Margin Bible there
    c, g = trial(b, hash='#search', rec=rec)
    g.get_by_role('searchbox', name='Search').fill(WORD); g.keyboard.press('Enter') # sent: the suggestions close
    sec = g.get_by_role('region', name='Notes'); sec.wait_for(timeout=30000)
    hit = sec.get_by_role('button').filter(has_text='Margin Bible').first; hit.wait_for()
    assert 'John 3' in hit.inner_text() and WORD in hit.inner_text(), hit.inner_text()
    hit.click(); g.wait_for_function("k => location.hash.startsWith('#margin/' + k + '@')", arg=quote(K, safe=''))
    print('ok Search', flush=True)
    c.close()

    # --- everyone: axe on the Journal's Margins, in the e-ink and dark looks, and no coloured edge
    AX = (R / 'next/node_modules/axe-core/axe.min.js').read_text()
    EDGE = """() => { const out = []; for (const e of document.querySelectorAll('body *')) { const s = getComputedStyle(e); const w = ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' ? 0 : parseFloat(s['border' + k + 'Width']) || 0); const n = w.filter(x => x > 0).length; if (n && n < 4) out.push(e.tagName + ' ' + w.join(' ')); } return out; }"""
    for th in ('eink', 'dark'):
        c, g = trial(b, theme=th, hash='#journal', rec=rec, more=('mb/KJV/m/42/3', 'mb/BSB/s/42/3')) # two versions, so the filters show, and an older copy under the card
        g.get_by_role('group', name='Show').get_by_role('button', name='Margins').click(); g.locator(f'button[data-mb="{K}"]').wait_for(timeout=20000)
        g.get_by_role('button', name='Show 1 older page').click(); g.locator('button[data-mb="mb/BSB/s/42/3"]').wait_for()
        assert g.get_by_role('combobox', name='Filter by version').count() == 1; g.wait_for_timeout(600)
        g.evaluate(AX)
        v = g.evaluate("axe.run({ resultTypes: ['violations'] }).then(r => r.violations.map(v => [v.id, v.nodes.slice(0, 3).map(n => n.html.slice(0, 200) + (n.any[0]?.message ?? ''))]))"); assert not v, (th, v)
        e = g.evaluate(EDGE); assert not e, (th, e)
        print('ok axe', th, flush=True); c.close()
    finish(b)
print('ok margin read')
