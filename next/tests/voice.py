"""Add to note and voice notes, beside the real live app: the same tiles, the same recorder, and the same thing kept in the note. The microphone is a sound made on the page.
VERBO_TEST_ENGINE=webkit for Safari's engine."""
import os, re, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html')
NOTE = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const t = q.result.transaction('notes').objectStore('notes').getAll(); t.onsuccess = () => { q.result.close(); r(t.result.map(x => x.n)); }; }; })"
FILE = "([db, id]) => new Promise(r => { const q = indexedDB.open(db); q.onsuccess = () => { const t = q.result.transaction('files').objectStore('files').get(id); t.onsuccess = () => { q.result.close(); let b = t.result; if (b && !(b instanceof Blob)) b = b.b ?? b.file ?? b.data ?? b; r(b ? [b.size ?? b.byteLength ?? 0, b.type ?? ''] : null); }; }; })"
MIC = """(() => { window.__mic = { on: 0, deny: false }; // a plain object in place of the browser's own: Safari's engine may drop what is put on its object
 const md = { getUserMedia: async () => { if (window.__mic.deny) throw new Error('no'); window.__mic.on++; return { getTracks: () => [{ stop() { window.__mic.on-- } }] } }, enumerateDevices: async () => [], addEventListener() {}, removeEventListener() {} }; Object.defineProperty(Navigator.prototype, 'mediaDevices', { get: () => md, configurable: true });
 const wav = () => { const n = 8000, d = new DataView(new ArrayBuffer(44 + n)), s = (o, t) => [...t].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0))); s(0, 'RIFF'); d.setUint32(4, 36 + n, true); s(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); s(36, 'data'); d.setUint32(40, n, true); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128 + 60 * Math.sin(i / 3)); return new Blob([d.buffer], { type: 'audio/webm' }) };
 window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm' } static isTypeSupported(t) { return t === 'audio/webm' } start() { this.state = 'recording' } stop() { if (this.state === 'inactive') return; this.state = 'inactive'; setTimeout(() => { this.ondataavailable?.({ data: wav() }); this.onstop?.() }) } } })()"""

with sync_playwright() as pw:
    b = launch(pw)
    def page(url):
        c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True); g = c.new_page(); g.set_default_timeout(20000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.add_init_script(MIC)
        g.add_init_script("if(location.protocol!=='about:'&&!localStorage.getItem('verbo-read')){localStorage.setItem('verbo-welcomed','1');localStorage.setItem('verbo-read',JSON.stringify({book:'John',ch:3,v:16,hl:{}}))}"); g.goto(url); return g
    g = page(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(1000)
    g.evaluate("() => __vbApp.push('note', { edit: { id: 'x1', title: '', body: 'Before', html: '<p>Before</p>', kind: 'note', tags: [], createdAt: 1790000000000, updatedAt: 1790000000000 }, nedStatus: '', nedAa: false, nedMenu: false })"); g.wait_for_selector('.ned')
    h = page(NEXT + '#journal'); h.get_by_role('heading', name='Journal').wait_for(); h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); h.locator('.ned').click(); h.keyboard.type('Before')
    # ---------- the drawer: the same tiles in the same places
    def opened(q):
        if q is g: q.evaluate("() => { __vbApp.setState({ nedAtt: true, nedAa: false, nedPx: null }); __vbApp.nedStoreLine() }")
        else: q.get_by_role('button', name='Add photo, video, voice note or file').click()
        q.get_by_role('dialog', name='Add to note').wait_for(); q.wait_for_timeout(600)
    TILES = "() => { const d = [...document.querySelectorAll('[role=dialog][aria-label=\"Add to note\"], dialog[aria-label=\"Add to note\"]')].pop(), top = d.getBoundingClientRect().top; return [...d.querySelectorAll('button')].filter(b => b.innerText.trim().length > 3 && b.innerText.trim() !== 'Keep them safe').map(b => { const r = b.getBoundingClientRect(), s = b.querySelector('svg').getBoundingClientRect(); return [b.innerText.trim(), Math.round(r.x), Math.round(r.width), Math.round(r.height), Math.round(s.x), Math.round(s.width), getComputedStyle(b).backgroundColor, getComputedStyle(b).fontSize] }) }"
    out = []
    for q in (g, h): q.bring_to_front(); opened(q); out.append(q.evaluate(TILES))
    assert out[0] == out[1], out; print('ok', len(out[0]), 'tiles, the same as in the live app')
    # ---------- the recorder
    def begun(q):
        try: q.get_by_role('timer').wait_for()
        except Exception: raise AssertionError(('no recording', q is g, q.evaluate("() => [JSON.stringify(__mic), [...document.querySelectorAll('[role=status],.toast,[role=alert],[role=dialog],dialog')].map(e => e.innerText.slice(0, 200))]"), page_errors))
        q.wait_for_function("() => document.querySelector('[role=timer]').textContent.trim() === '0:01'")
    SAY = "() => [...document.querySelectorAll('[role=dialog][aria-label=\"Voice note\"], dialog[aria-label=\"Voice note\"]')].pop().innerText.replace(/\\d:\\d\\d/, 'T').replace(/\\s+/g, ' ').trim()"; out = []
    for q in (g, h): q.bring_to_front(); q.get_by_role('button', name='Voice note', exact=True).click(); begun(q); assert q.evaluate('__mic.on') == 1; out.append(q.evaluate(SAY))
    assert out[0] == out[1], out
    h.keyboard.press('Escape'); h.wait_for_timeout(300); assert h.get_by_role('timer').count(), 'a recording is only ended by its own buttons'
    FIG = "() => { const f = document.querySelector('.ned figure.natt').cloneNode(true); f.querySelectorAll('button,.natt-ok').forEach(x => x.remove()); f.querySelectorAll('[src]').forEach(x => x.removeAttribute('src')); f.dataset.file = 'ID'; return [f.outerHTML.replace(/ contenteditable=\"\\w+\"| draggable=\"\\w+\"/g, '').replace(/Voice note \\d+:\\d+/g, 'Voice note T').replace(/=\"\"/g, '')] }"; out = []
    for q in (g, h): q.bring_to_front(); q.get_by_role('button', name='Stop and add').click(); q.wait_for_selector('.ned figure[data-kind=aud] audio[src]'); q.get_by_text('Saved on this phone').first.wait_for(); assert q.evaluate('__mic.on') == 0; out.append(q.evaluate(FIG))
    assert out[0] == out[1], out; print('ok the same voice note in the note')
    h.get_by_text('Saved', exact=True).wait_for(); h.wait_for_timeout(500); n = h.evaluate(NOTE)[0]; fid = re.search(r'data-file="([^"]+)"', n['html'])[1]; assert 'natt-ok' not in n['html'] and 'blob:' not in n['html'] and 'Saved on this phone' not in n['body'], n['html']
    f = h.evaluate(FILE, ['vnext-lib', fid]); assert f and f[0] == 8044, f
    # it is still there after opening Verbo again, and can be played
    h.reload(); h.wait_for_selector('.ned audio[src]'); h.wait_for_function("() => document.querySelector('.ned audio').duration > .9"); print('ok kept and playable')
    # Cancel adds nothing and lets go of the microphone; Back while recording keeps what was said
    opened(h); h.get_by_role('button', name='Voice note', exact=True).click(); h.get_by_role('timer').wait_for(); h.get_by_role('button', name='Cancel').click(); h.wait_for_selector('dialog', state='detached'); h.wait_for_timeout(300); assert h.locator('.ned figure').count() == 1 and h.evaluate('__mic.on') == 0
    opened(h); h.get_by_role('button', name='Voice note', exact=True).click(); h.get_by_role('timer').wait_for(); h.evaluate("() => document.querySelector('[aria-label=\"Back to Journal\"]').click()"); h.wait_for_selector('.ned', state='detached'); assert h.evaluate(NOTE)[0]['html'].count('<figure') == 2 and h.evaluate('__mic.on') == 0; print('ok Cancel, and Back while recording')
    # no permission
    h.evaluate("() => { __mic.deny = true }"); h.get_by_role('button', name='New', exact=True).click(); h.get_by_role('menuitem', name='Note', exact=True).click(); h.wait_for_selector('.ned'); opened(h); h.get_by_role('button', name='Voice note', exact=True).click(); h.get_by_text('Verbo needs microphone access to record. You can allow it in Settings.').wait_for(); assert not h.get_by_role('timer').count(); print('ok without permission')
    finish(b)
print('voice notes passed', flush=True); os._exit(0)
