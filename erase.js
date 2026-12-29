// Erases what this Verbo (v3) keeps on the phone, on a page of its own, so the app isn't running and can't save anything back.
// The older Verbo versions sit at the same web address and keep their own data there: only names of v3 are touched (vbMine*).
(function () {
  'use strict';
  // names in localStorage and sessionStorage. The older v2 has names like verbo-john-pilot-v6, and everything else older starts with verbo. or verbo2.
  function vbMineKey(k) { return /^(verbo-|vb-|vb2-|vblock-)/.test(k) && !/-pilot-v\d+$/.test(k); }
  // saved files: verbo-v3-shell-…, verbo-v3-data-… and the saved Bible audio
  function vbMineCache(n) { return n.indexOf('verbo-v3-') === 0 || n === 'verbo-audio-opq'; }
  const DB = 'verbo-lib', ASK = 'vb-erase', GONE = 'vb-gone', $ = i => document.getElementById(i), wait = ms => new Promise(r => setTimeout(r, ms));
  const say = (t, a, b, go, f) => { $('t').textContent = t; $('a').textContent = a; $('b').hidden = !b; $('b').textContent = b || ''; const g = $('go'); g.hidden = !go; g.textContent = go || ''; g.onclick = f || null; document.title = t; };
  const open = () => { location.replace('./'); };
  let ask = null; try { ask = JSON.parse(sessionStorage.getItem(ASK) || 'null'); } catch (e) {}
  // the look of the theme that was on
  if (ask && ask.css) Object.keys(ask.css).forEach(k => { if (/^--[a-z-]+$/.test(k)) document.documentElement.style.setProperty(k, String(ask.css[k])); });
  const keys = s => { const o = []; for (let i = 0; i < s.length; i++) o.push(s.key(i)); return o; };
  const dbThere = async () => { if (!indexedDB.databases) return true; try { return (await indexedDB.databases()).some(d => d.name === DB); } catch (e) { return true; } };
  // the shelves are emptied, not taken away: taking the database away waits for other open windows and could then hit new notes
  const base = f => new Promise((res, rej) => { const r = indexedDB.open(DB, 2), t = setTimeout(() => rej(new Error('busy')), 15000); r.onupgradeneeded = () => { ['works', 'meta', 'files'].forEach(n => { if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n); }); }; r.onerror = () => { clearTimeout(t); rej(r.error); };
    r.onsuccess = () => { clearTimeout(t); const d = r.result; d.onversionchange = () => d.close(); f(d).then(x => { d.close(); res(x); }, e => { d.close(); rej(e); }); }; });
  const empty = d => new Promise((res, rej) => { const n = Array.from(d.objectStoreNames), t = d.transaction(n, 'readwrite'); n.forEach(x => t.objectStore(x).clear()); t.oncomplete = () => res(true); t.onerror = t.onabort = () => rej(t.error || new Error('not erased')); });
  const count = d => new Promise((res, rej) => { const n = Array.from(d.objectStoreNames), t = d.transaction(n); let c = 0; n.forEach(x => { const q = t.objectStore(x).count(); q.onsuccess = () => { c += q.result; }; }); t.oncomplete = () => res(c); t.onerror = t.onabort = () => rej(t.error); });
  async function once() {
    // the worker first, or it goes on saving files. It stays, because it keeps nothing of its own, and taking it away while another window is open left the next start without an offline copy
    if (navigator.serviceWorker) { const here = new URL('./', location.href).href; for (const r of await navigator.serviceWorker.getRegistrations()) if (r.scope === here) for (const w of [r.installing, r.waiting, r.active]) if (w) await Promise.race([wait(1500), new Promise(ok => { const c = new MessageChannel(); c.port1.onmessage = () => ok(); w.postMessage({ type: 'gone' }, [c.port2]); })]); }
    if (await dbThere()) await base(empty);
    keys(localStorage).forEach(k => { if (vbMineKey(k) && k !== GONE) localStorage.removeItem(k); });
    keys(sessionStorage).forEach(k => { if (vbMineKey(k) && k !== ASK) sessionStorage.removeItem(k); });
    if (window.caches) for (const n of await caches.keys()) if (vbMineCache(n)) await caches.delete(n);
  }
  async function left() {
    let n = keys(localStorage).filter(k => vbMineKey(k) && k !== GONE).length; if (await dbThere()) n += await base(count);
    if (window.caches) n += (await caches.keys()).filter(vbMineCache).length; return n;
  }
  const done = () => { const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    say('Verbo is erased', 'Your notes, books and settings are gone from ' + (ios ? 'this app' : 'this phone') + '. Backup files you saved elsewhere are still there.' + (ios ? ' If you also used Verbo in Safari, or added it to your Home Screen, erase it there too.' : ''),
      'To remove Verbo itself, delete its icon from your Home Screen. To use it again, start again here. That needs internet.', 'Start again', open); $('t').focus(); };
  async function run() {
    say('Erasing Verbo', 'Keep this page open for a moment.');
    let bad = true;
    try {
      // other windows of Verbo hear this, stop saving and leave
      localStorage.setItem(GONE, String(Date.now())); await wait(700);
      // a download that was on its way may still put a file down, so it looks again until nothing is there
      for (let i = 0; i < 5 && bad; i++) { await once(); await wait(i ? 900 : 500); bad = (await left()) > 0; }
      localStorage.setItem(GONE, String(Date.now()));
    } catch (e) { bad = true; }
    if (bad) { say('Not everything was erased', 'Something is still saved on this phone. Close other Verbo windows, then try again.', '', 'Try again', run); $('t').focus(); return; }
    try { sessionStorage.removeItem(ASK); } catch (e) {} done();
  }
  // only when the person just asked for it in the app; opening this page by its address erases nothing
  if (ask && Math.abs(Date.now() - ask.at) < 300000) run();
  // another window may be erasing right now, so this one looks for a while before it says anything
  else (async () => { const gone = () => { try { return +localStorage.getItem(GONE) || 0; } catch (e) { return 0; } }, some = () => { try { return keys(localStorage).some(k => vbMineKey(k) && k !== GONE); } catch (e) { return true; } };
    for (let i = 0; i < 40 && some() && Date.now() - gone() < 20000; i++) { if (!i) say('Erasing Verbo', 'Keep this page open for a moment.'); await wait(500); }
    if (gone() && !some()) done(); else say('Nothing was erased', 'To erase Verbo, open it and go to Offline and backup.', '', 'Open Verbo', open); })();
})();
