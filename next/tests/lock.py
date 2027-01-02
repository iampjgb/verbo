"""The app lock: the screen that hides Verbo until Face ID or a fingerprint (a passkey on this device), the backup passphrase or the recovery key,
and bringing a person's lock over from the live app on the same device, so a person who locked Verbo stays locked.
PART=lock (both engines): the lock screen, 5 minutes away, and the carry with every case. VERBO_TEST_ENGINE=webkit for Safari's engine.
PART=passkey (Chromium only): a passkey made by the live app opens the trial after the carry, on a virtual authenticator.
PART=same (Chromium only): the lock screen of the live app and of the trial, picture against picture, in every look.
The passphrase and recovery key here are made up for the test. The live app's own data is written only to set up a test, before the trial opens;
after that it must stay exactly as it was."""
import io, json, os, re, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(R / 'tools/ci'))
from testsite import *
from playwright.sync_api import sync_playwright
(Path(site.name) / 'next').symlink_to(R / 'next/dist', target_is_directory=True)
NEXT = URL.replace('/v3/', '/next/trial.html'); OUT = Path(os.environ.get('OUT') or '/tmp/lock'); OUT.mkdir(parents=True, exist_ok=True)
PARTS = (os.environ.get('PART') or ('lock' if WEBKIT else 'lock,passkey,same')).split(',')
OPT = dict(viewport={'width': 390, 'height': 844}, service_workers='block', bypass_csp=True)
PASS, OTHER, ID = 'seven quiet harbor lamps', 'a trial passphrase of its own', 'dGhlIGxpdmUgYXBwcyBwYXNza2V5'

# a backup lock in the live app's own shape and way (bkLockNew in app.js): returns the recovery key
SEAL = """async ([db, phrase]) => {
  const rand = n => crypto.getRandomValues(new Uint8Array(n)), b64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1] || ''); f.readAsDataURL(new Blob([b])); });
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', rec = Array.from(rand(24), x => A[x & 31]).join('').match(/.{4}/g).join('-');
  const wrap = async (secret, raw) => { const s = rand(16), i = rand(12), base = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: s, iterations: 600000 }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    return { s: await b64(s), i: await b64(i), n: 600000, c: await b64(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: i }, k, raw)) }; };
  const raw = rand(32), lock = { v: 1, pass: await wrap(phrase.normalize('NFC').trim(), raw), rec: await wrap(rec.replace(/[^A-Z0-9]/g, ''), raw), key: await crypto.subtle.importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']) };
  const d = await new Promise(r => { const q = indexedDB.open(db); q.onupgradeneeded = () => { for (const s of ['notes', 'files', 'meta']) if (!q.result.objectStoreNames.contains(s)) q.result.createObjectStore(s, s === 'notes' && db.startsWith('vnext-') ? { keyPath: 'id' } : undefined); }; q.onsuccess = () => r(q.result); });
  await new Promise(r => { const t = d.transaction('meta', 'readwrite'); t.objectStore('meta').put(lock, 'bkLock'); t.oncomplete = r; }); d.close(); return rec; }"""
HAS_SEAL = "() => new Promise(r => { const q = indexedDB.open('vnext-lib'); q.onsuccess = () => { const g = q.result.transaction('meta').objectStore('meta').get('bkLock'); g.onsuccess = () => { q.result.close(); r(!!g.result); }; }; })"
# everything of the live app's: its settings and its database
ALL = """async () => { const o = { ls: {}, db: {} };
 for (const k of Object.keys(localStorage)) if (!k.startsWith('vnext-')) o.ls[k] = localStorage[k];
 const db = await new Promise((r, j) => { const q = indexedDB.open('verbo-lib'); q.onsuccess = () => r(q.result); q.onerror = j; });
 for (const s of db.objectStoreNames) { const t = db.transaction(s).objectStore(s), g = q => new Promise(r => { q.onsuccess = () => r(q.result); }); const [k, v] = await Promise.all([g(t.getAllKeys()), g(t.getAll())]);
  o.db[s] = JSON.stringify([k, v.map(x => x && x.key instanceof CryptoKey ? { ...x, key: [x.key.type, x.key.extractable, x.key.algorithm.name, x.key.usages] } : x)]); }
 db.close(); return o; }"""
LS = "k => localStorage.getItem(k)"

def live_seed(c, seal=True, app=True):
    """the live app opened once, so its database is its own, then its locks set while it is closed"""
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append('live: ' + str(e)))
    g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
    g.goto(URL); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady'); g.wait_for_timeout(800)
    g.goto(NEXT + '?seed'); rec = None
    if seal: rec = g.evaluate(SEAL, ['verbo-lib', PASS]); g.evaluate("() => localStorage.setItem('vblock-on', '1')")
    if app: g.evaluate("id => localStorage.setItem('vblock-app', JSON.stringify({ id }))", ID)
    g.close(); return rec

errs = []
def trial(c, hash='#journal'):
    g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e))); g.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' else None)
    g.on('dialog', lambda d: d.accept()); g.goto(NEXT + hash); return g
LOCKED = lambda g: g.get_by_role('dialog', name='Verbo is locked')
def journal(g): g.get_by_role('heading', name='Journal').wait_for()
def sheet(g): g.get_by_role('button', name='Bring in or save notes').click()
def shut(g): g.get_by_role('button', name='Close', exact=True).last.click(); g.wait_for_selector('dialog', state='detached')
def carry(g):
    journal(g); sheet(g); g.get_by_role('button', name='Bring over my notes and settings').click()
    g.get_by_text(re.compile('The real Verbo is just as it was.|Nothing was changed')).first.wait_for(timeout=120000)
    s = g.locator('dialog [data-low-panel] [role=status]').inner_text(); shut(g); assert 'Nothing was changed' not in s, (s, errs[-5:]); return s
def unlock(g, word, ok=True):
    d = LOCKED(g); d.wait_for(); alt = d.get_by_role('button', name='Use passphrase instead')
    if alt.is_visible(): alt.click()
    box = d.get_by_label('Passphrase or recovery key'); box.fill(word); d.get_by_role('button', name='Unlock', exact=True).click()
    if ok: d.wait_for(state='detached', timeout=30000); assert not g.evaluate('document.body.inert'), 'the page can be used again'
    else: d.get_by_text('That passphrase or key doesn’t match.').wait_for(timeout=30000); box.fill('')
def away(g, ms):
    g.evaluate("""ms => { const n = Date.now.bind(Date), h = v => Object.defineProperty(document, 'hidden', { get: () => v, configurable: true });
      h(true); document.dispatchEvent(new Event('visibilitychange')); Date.now = () => n() + ms; h(false); document.dispatchEvent(new Event('visibilitychange')); Date.now = n; delete document.hidden; }""", ms)

with sync_playwright() as pw:
    b = launch(pw)
    if 'lock' in PARTS:
        # --- 1. a person whose live app is locked brings their things over: both locks come, and the trial opens locked from then on
        c = b.new_context(**OPT); rec = live_seed(c)
        g = trial(c); journal(g); assert not LOCKED(g).count(), 'no lock in the trial before'
        before = g.evaluate(ALL)
        say = carry(g); print(say)
        assert 'Your backup lock came over. Your passphrase and recovery key work here too.' in say and re.search('Your app lock came over. Verbo asks for (Face ID|fingerprint or face) or your passphrase when it opens.', say), say
        assert json.loads(g.evaluate(LS, 'vnext-lock')) == {'id': ID} and g.evaluate(LS, 'vnext-locked') == '1' and g.evaluate(HAS_SEAL)
        g.reload(); d = LOCKED(g); d.wait_for(); assert g.evaluate('document.body.inert'), 'the page under the lock can\'t be used'
        assert d.get_by_text('Your notes are hidden until you unlock.').is_visible() and d.get_by_role('button', name=re.compile('^Unlock with (Face ID|fingerprint or face)$')).is_visible()
        unlock(g, 'not the passphrase', ok=False); unlock(g, PASS); print('ok the live app\'s passphrase opens the trial')
        g.reload(); unlock(g, rec.lower().replace('-', ' ')); print('ok the recovery key opens it, typed any way')
        away(g, 299000); g.wait_for_timeout(300); assert not LOCKED(g).count(), 'under 5 minutes away: still open'
        away(g, 301000); unlock(g, PASS); print('ok locked again after 5 minutes away')

        # --- 2. put back as it was: both locks go, since the trial had neither before
        g = trial(c); journal(g); LOCKED(g).wait_for(); unlock(g, PASS)
        sheet(g); g.get_by_role('button', name='Put the trial back as it was').click(); g.get_by_text('The trial is back as it was').wait_for(); shut(g)
        assert g.evaluate(LS, 'vnext-lock') is None and g.evaluate(LS, 'vnext-locked') is None and not g.evaluate(HAS_SEAL), 'undo takes the carried locks away'
        g.reload(); journal(g); g.wait_for_timeout(500); assert not LOCKED(g).count(); print('ok undo')

        # --- 3. turned off in the trial after a carry: a later carry leaves it off, and says nothing of it
        say = carry(g); assert 'Your app lock came over' in say, say
        g.evaluate("() => localStorage.setItem('vnext-lock', '')") # what Turn off in Offline and backup does (lock/index.ts turnOff)
        say = carry(g); assert 'app lock' not in say and 'backup lock' not in say, say
        assert not g.evaluate(LS, 'vnext-lock'); g.reload(); journal(g); g.wait_for_timeout(500); assert not LOCKED(g).count(); print('ok a choice made in the trial stays')
        after = g.evaluate(ALL); assert before == after, 'the live app\'s data changed: ' + ', '.join(k for s in before for k in set(before[s]) | set(after[s]) if before[s].get(k) != after[s].get(k))
        c.close(); print('ok the live app as it was')

        # --- 4. the trial already has a backup lock of its own: it stays, and the app lock still comes over with it as the way back in
        c = b.new_context(**OPT); live_seed(c)
        g = trial(c); journal(g); g.evaluate(SEAL, ['vnext-lib', OTHER]); g.evaluate("() => localStorage.setItem('vnext-locked', '1')")
        say = carry(g); assert 'backup lock' not in say and 'Your app lock came over' in say, say
        g.reload(); unlock(g, PASS, ok=False); unlock(g, OTHER); c.close(); print('ok the trial\'s own backup lock stays')

        # --- 5. a live app lock with no backup lock anywhere has no way back in but the passkey: it isn't turned on
        c = b.new_context(**OPT); live_seed(c, seal=False)
        g = trial(c); say = carry(g); assert 'lock' not in say.lower().replace('unlock', ''), say
        assert not g.evaluate(LS, 'vnext-lock'); c.close(); print('ok no lock without a passphrase')

        # --- 6. the lock is on before anything shows: the Journal is never seen
        c = b.new_context(**OPT); live_seed(c); g = trial(c); carry(g); g.close()
        g = c.new_page(); g.on('pageerror', lambda e: None if noise(e) else page_errors.append(str(e))); g.goto(NEXT + '#journal', wait_until='commit')
        LOCKED(g).wait_for(); assert g.evaluate("() => { const d = document.querySelector('[aria-label=\"Verbo is locked\"]'); const r = d.getBoundingClientRect(); return r.width >= innerWidth && r.height >= innerHeight && document.elementFromPoint(innerWidth / 2, innerHeight - 5) && d.contains(document.elementFromPoint(innerWidth / 2, innerHeight - 5)) }"), 'the lock covers the whole window'
        c.close(); print('ok the lock covers Verbo from the start')

    if 'passkey' in PARTS and not WEBKIT:
        # WebAuthn needs a name, not a number: localhost, sent to the test's own address
        port = URL.split(':')[2].split('/')[0]; b2 = pw.chromium.launch(args=['--host-resolver-rules=MAP localhost 127.0.0.1'])
        LIVE, TRIAL = URL.replace('127.0.0.1', 'localhost'), NEXT.replace('127.0.0.1', 'localhost')
        c = b2.new_context(**OPT); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e))); g.on('dialog', lambda d: d.accept())
        cd = c.new_cdp_session(g); cd.send('WebAuthn.enable'); cd.send('WebAuthn.addVirtualAuthenticator', {'options': {'protocol': 'ctap2', 'transport': 'internal', 'hasResidentKey': True, 'hasUserVerification': True, 'isUserVerified': True, 'automaticPresenceSimulation': True}})
        g.add_init_script("if (!localStorage.getItem('verbo-welcomed')) localStorage.setItem('verbo-welcomed', '1')")
        g.goto(LIVE); g.wait_for_function('window.__vbApp && __vbApp.state.notesReady')
        g.goto(TRIAL + '?seed'); g.evaluate(SEAL, ['verbo-lib', PASS]); g.evaluate("() => localStorage.setItem('vblock-on', '1')")
        g.goto(LIVE); g.wait_for_function('window.VLOCK && window.__vbApp'); g.evaluate('VLOCK.enable()'); assert g.evaluate('VLOCK.on()'), 'the live app made its passkey'
        g.goto(TRIAL + '#journal'); say = carry(g); assert 'Your app lock came over' in say, say
        g.reload(); d = LOCKED(g); d.wait_for(); d.get_by_role('button', name=re.compile('^Unlock with')).click(); d.wait_for(state='detached'); print('ok the live app\'s passkey opens the trial')
        g.goto(LIVE); g.locator('#vb-lock').wait_for(); g.locator('#vb-lock button').first.click(); g.locator('#vb-lock').wait_for(state='detached'); print('ok and still opens the live app')
        c.close(); b2.close()

    if 'same' in PARTS and not WEBKIT:
        from PIL import Image, ImageChops
        def shot(g): g.evaluate('document.fonts.ready'); g.wait_for_timeout(400); return Image.open(io.BytesIO(g.screenshot(animations='disabled', caret='hide'))).convert('RGB')
        bad, looks = [], []
        # how the passphrase box and its tick are drawn, said when the pictures differ
        STYLE = """() => { const d = document.querySelector('[aria-label="Verbo is locked"]'), i = d.querySelector('input:not([type=checkbox])'), t = d.querySelector('input[type=checkbox]'), k = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'fontFeatureSettings', 'color', 'textAlign', 'height', 'paddingLeft', 'borderTopColor', 'colorScheme', 'appearance', 'margin', 'width', 'accentColor', 'textIndent', 'webkitTextSecurity'], one = (e, p) => { const c = getComputedStyle(e, p); return Object.fromEntries(k.map(x => [x, c[x]])); };
          return { box: one(i), hint: getComputedStyle(i, '::placeholder').color, tick: one(t), html: getComputedStyle(document.documentElement).colorScheme, at: [i.getBoundingClientRect().y, t.getBoundingClientRect().y] }; }"""
        for theme in ('eink', 'paper', 'white', 'dark'):
            pics = []
            for live in (True, False):
                c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, service_workers='block'); g = c.new_page(); g.set_default_timeout(30000); g.on('pageerror', lambda e: page_errors.append(str(e)))
                if live: g.add_init_script("localStorage.setItem('verbo-welcomed', '1'); localStorage.setItem('verbo-eink', '1'); localStorage.setItem('verbo-theme', %s); localStorage.setItem('vblock-app', %s)" % (json.dumps(theme), json.dumps(json.dumps({'id': ID})))); g.goto(URL)
                else: g.add_init_script("localStorage.setItem('vnext-prefs', JSON.stringify({ theme: %s })); localStorage.setItem('vnext-lock', %s)" % (json.dumps(theme), json.dumps(json.dumps({'id': ID})))); g.goto(NEXT)
                d = LOCKED(g); d.wait_for(); one = shot(g); d.get_by_role('button', name='Use passphrase instead').click(); two = shot(g)
                looks.append(('live ' if live else 'trial ') + theme + ' ' + json.dumps(g.evaluate(STYLE)))
                pics.append((one, two)); c.close()
            for n, (a, z) in zip(('first', 'passphrase'), zip(*pics)):
                w = Image.new('RGB', (a.width * 2 + 20, a.height), 'white'); w.paste(a, (0, 0)); w.paste(z, (a.width + 20, 0)); w.save(OUT / f'lock-{theme}-{n}.png')
                x = ImageChops.difference(a, z); box = x.getbbox()
                if box: x.point(lambda v: 255 if v else 0).save(OUT / f'lock-{theme}-{n}-where.png'); bad.append(f'{theme} {n}: differs in {box}, {sum(1 for p in x.getdata() if any(p))} dots; at the corner {a.getpixel((4, 4))} and {z.getpixel((4, 4))}')
            print('ok compared', theme)
        if bad: print('\n'.join(looks))
        assert not bad, 'the lock screens differ (live app left, trial right, in ' + str(OUT) + '):\n' + '\n'.join(bad)
        print('ok the same as the live app, dot by dot')
    finish(b)
print('ok lock')
