// Small tests of the parts that keep data safe, taken straight from app.js. No browser and no network.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const h = readFileSync(new URL('../../app.js', import.meta.url), 'utf8');
const cut = (a, b) => { const i = h.indexOf(a), j = h.indexOf(b, i); assert.ok(i > 0 && j > i, 'not found: ' + a); return h.slice(i, j); };
const { bkJoinNotes, idJoin, ntJoin, rdJoin, wkPlain, xEsc } = new Function(cut('function bkJoinMeta(', 'const bkFull') + cut('const jEq =', 'function libClean(') + cut('const WK_TAG =', 'function wkHtml(') + cut('function uEsc(', '\n') + '\n' + cut('function xEsc(', '\n') + '\nreturn { bkJoinNotes, idJoin, ntJoin, rdJoin, wkPlain, xEsc };')();
// two windows
const was = { hl: { a: 1, b: 1 }, tagList: ['x'], fs: 18, book: 'John', ch: 3, v: 1 };
assert.deepEqual(rdJoin(was, { ...was, ch: 4 }, { ...was, hl: { a: 1, b: 1, c: 2 }, fs: 20 }), { ...was, ch: 4, hl: { a: 1, b: 1, c: 2 }, fs: 20 }, 'a turned page keeps the other window\u2019s highlight');
assert.deepEqual(rdJoin(was, { ...was, hl: { b: 1 } }, { ...was, hl: { a: 1, b: 1, c: 2 } }).hl, { b: 1, c: 2 }, 'a removed highlight stays removed');
assert.deepEqual(rdJoin(was, { ...was, tagList: ['y'] }, { ...was, tagList: ['x', 'z'] }).tagList, ['z', 'y']);
assert.deepEqual(rdJoin(null, was, null), was);
const A = { id: 'A' }, B = { id: 'B' }, C = { id: 'C' };
assert.deepEqual(idJoin([A], [A, B], [C, A]), [C, A, B]); assert.deepEqual(idJoin([A, B], [B], [A, B, C]), [C, B]); assert.deepEqual(idJoin([A, B], [A, B], [A]), [A]); assert.deepEqual(idJoin([A], [{ id: 'A', t: 1 }], [{ id: 'A', t: 0 }]), [{ id: 'A', t: 1 }]);
// notes in two windows
{ const n = (id, body, at, x) => ({ id, title: id, body, html: '<p>' + body + '</p>', updatedAt: at, ...x }), a = n('a', 'one', 1), b = n('b', 'two', 1), c = n('c', 'three', 1), a2 = n('a', 'one more', 5), b2 = n('b', 'two more', 6), W = [a, b, c], ids = r => r.out.map(x => x.id).sort().join();
  let r = ntJoin(W, [a, b2, c], [a2, b]); assert.deepEqual(r.out.map(x => x.body).sort(), ['one more', 'two more'], 'an old list keeps the newer note and leaves the deleted one out');
  r = ntJoin([a], [a, b], [a, c]); assert.equal(ids(r), 'a,b,c', 'two new notes at once');
  r = ntJoin(W, [n('a', 'mine', 7), b, c], [a2, b, c]); assert.equal(r.out.find(x => x.id === 'a').body, 'mine'); assert.equal(r.out.find(x => /^a-c/.test(x.id)).body, 'one more'); assert.equal(r.copies.length, 1);
  r = ntJoin(r.out, [n('a', 'mine 2', 9), ...r.out.slice(1)], r.out); assert.equal(r.copies.length, 0, 'no copy of our own writing');
  r = ntJoin(W, [n('a', 'one more and more', 7), b, c], [a2, b, c]); assert.equal(r.copies.length, 0, 'no copy when it is all in there');
  r = ntJoin([a], [{ ...a, tags: ['x'], updatedAt: 8 }], [a2]); assert.deepEqual([r.out[0].body, r.out[0].tags], ['one more', ['x']], 'a tag here and writing there');
  r = ntJoin([a, b], [{ ...a, updatedAt: 9 }, b], [b]); assert.equal(ids(r), 'b', 'only opened: stays deleted'); r = ntJoin([a, b], [a2, b], [b]); assert.equal(ids(r), 'a,b'); assert.deepEqual(r.back, ['a']);
  r = ntJoin(W, [a2, b, c], undefined); assert.equal(ids(r), 'a,b,c'); assert.equal(ids(ntJoin([a, b], [b], [a, b, c])), 'b,c'); }
// formatting counts as writing, and every version of a note survives however many windows changed it
{ const n = (id, html, at, x) => ({ id, title: id, body: html.replace(/<[^>]*>/g, ''), html, updatedAt: at, ...x }), P = x => '<p>' + x + '</p>', a = n('a', P('one'), 1), bold = P('<b>one</b>');
  for (const [mine, there] of [[{ tags: ['t'] }, { html: bold }], [{ html: bold }, { tags: ['t'] }]]) { const o = ntJoin([a], [{ ...a, ...mine, updatedAt: 3 }], [{ ...a, ...there, updatedAt: 2 }]).out; assert.equal(o.length, 1); assert.equal(o[0].html, bold, 'bold stays'); assert.deepEqual(o[0].tags, ['t']); }
  let r = ntJoin([a], [{ ...a, html: P('<span class="ref">one</span>'), tags: ['x'], updatedAt: 3 }], [{ ...a, html: bold, updatedAt: 2 }]); assert.equal(r.out[0].html, bold, 'a link made on opening is not a change'); assert.equal(r.copies.length, 0);
  r = ntJoin([a], [n('a', P('one two'), 3)], [{ ...a, html: bold, updatedAt: 2 }]); assert.deepEqual(r.out.map(x => x.html).sort(), [bold, P('one two')].sort(), 'words here and bold there: both stay');
  let seed = 7; const R = k => (seed = (seed * 48271) % 2147483647) % k;
  for (let t = 0; t < 400; t++) { let disk = [n('a', P('start'), 1)]; const win = [0, 1, 2, 3].map(() => ({ was: disk, now: disk })), said = new Set(); let at = 2;
    for (let s = 0; s < 14; s++) { const w = win[R(4)]; if (R(4) === 0) { w.was = w.now = disk; continue; } const txt = 'w' + t + 's' + s + '.'; said.add(txt); w.now = w.now.map(x => x.id === 'a' ? n('a', R(3) ? P(txt) : P('<b>' + txt + '</b>'), at++) : x); const before = disk.concat(w.was).map(x => x.html).join(), o = ntJoin(w.was, w.now, disk); assert.equal(new Set(o.out.map(x => x.id)).size, o.out.length, 'one name each');
      // what was saved and unknown to this window, and what it wrote, are both there afterwards
      disk.forEach(x => { if (!w.was.some(y => y.html === x.html)) assert.ok(o.out.some(y => y.html === x.html), 'lost ' + x.html); }); assert.ok(o.out.some(x => x.html.includes(txt))); disk = o.out; w.was = w.now = disk; } } }
// margins: erased words stay erased, words come with writing that is new here
{ const mbJoin = new Function(cut('function mbJoin(', '\n// a joined passage') + '\nreturn mbJoin;')(), s = i => ({ i, t: 'pen' }), m = (ink, wd, at, gone) => ({ lines: [[{ k: 't' }]], bl: [0], ink: [ink], gone: gone || {}, at, ...(wd ? { wd } : {}) });
  assert.equal(mbJoin(m([], '', 9, { x: 1 }), m([s('x')], 'old', 5)).wd, undefined); assert.equal(mbJoin(m([s('x')], 'new', 9), m([s('x')], 'old', 5)).wd, 'new'); assert.equal(mbJoin(m([s('x')], '', 3), m([s('x')], 'said', 5)).wd, 'said'); assert.equal(mbJoin(m([s('x')], 'grace', 9), m([s('y')], 'peace', 5)).wd, 'grace peace'); }
// a locked backup: a file is the same only when every byte is, however big it is
{ const S = await new Function('const BK_BIT = 4096, bkRand = n => crypto.getRandomValues(new Uint8Array(n)); let _crcT = null;' + cut('const badFile =', '\n') + '\n' + cut('function crc32(', '\n') + '\n' + cut('const bkTie =', '\nasync function bkOpenBlob(') + '\nreturn { bkSealBlob, bkSameSealed };')(), key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  const u = new Uint8Array(10000).map((_, i) => i * 7), v = u.slice(); v[9999] ^= 1; const x = await S.bkSealBlob(key, 'b', 'files/a', new Blob([u])), box = x instanceof Blob ? x : x.b || x.blob || x[0], same = (b, h) => S.bkSameSealed(key, 'b', 'files/a', b, new Blob([h]));
  assert.equal(await same(box, u), true); assert.equal(await same(box, v), false, 'same size, one byte differs'); assert.equal(await same(box, u.slice(1)), false); assert.equal(await same(box.slice(0, 6000), u), null, 'can\u2019t be read'); }
// zips: a name used twice, a part under another name, a locked part
{ const Z = new Function('let _crcT = null; const BK_BIT = 4096, BIG_OUT = 1e6, BIG_TXT = 5e4;' + ['const badFile =', 'const tooBig', 'function crc32(', 'async function crcBlob('].map(k => k === 'const tooBig' ? 'const tooBig = () => new Error("big");' : cut(k, '\n')).join('\n') + '\n' + cut('function zipJoin(', '// EPUB and Word files').replace(/const BIG_TXT[^\n]*/, '') + cut('async function zipOpen(', 'function zipText(') + 'return { zipJoin, zipLazy, zipOpen, crcBlob };')();
  const part = async (n, s) => { const b = new Blob([s]); return { n, b, crc: await Z.crcBlob(b) }; }, zip = async (...L) => Z.zipJoin(await Promise.all(L.map(x => part(...x)))), bad = f => assert.rejects(f, e => !!e.bad), edit = async (z, f) => { const u = new Uint8Array(await z.arrayBuffer()); f(u, new DataView(u.buffer)); return new Blob([u]); };
  const ok = await zip(['backup.json', '{"a":1}'], ['files/x', 'hey']), o = await Z.zipLazy(ok); assert.equal(await (await o.get('backup.json')).text(), '{"a":1}'); assert.equal(o.has('constructor'), false);
  const two = await zip(['backup.json', '1'], ['backup.json', '2']); await bad(() => Z.zipLazy(two)); const w = await Z.zipOpen(await two.arrayBuffer()); await bad(() => w.get('backup.json'));
  assert.equal((await (await Z.zipOpen(await (await zip(['a', '1'], ['a', '1'])).arrayBuffer())).get('a')).length, 1, 'the same part twice is fine'); assert.equal(await (await Z.zipOpen(await ok.arrayBuffer())).get('toString'), null);
  await bad(async () => (await Z.zipLazy(await edit(ok, u => { u[30] = 65; }))).get('backup.json')); await bad(async () => Z.zipLazy(await edit(ok, (u, d) => { const at = d.getUint32(u.length - 6, true); u[at + 8] |= 1; })));
  await bad(async () => (await Z.zipLazy(await zip(['backup.json', 'x'.repeat(60000)]))).get('backup.json')); assert.throws(() => Z.zipJoin(Array.from({ length: 65001 }))); }
// saved audio: the part a phone asks for, out of a copy that can be read
{ const sw = readFileSync(new URL('../../sw.js', import.meta.url), 'utf8'), at = sw.indexOf('async function part('), part = new Function(sw.slice(at, sw.indexOf('\n}\n', at) + 2) + '\nreturn part;')(), hit = () => new Response(new Blob(['0123456789']), { headers: { 'content-type': 'audio/mpeg' } }), ask = async x => { const q = await part(hit(), x); return [q.status, q.headers.get('content-range'), await q.text()].join('|'); };
  assert.equal(await ask('bytes=2-4'), '206|bytes 2-4/10|234'); assert.equal(await ask('bytes=0-1'), '206|bytes 0-1/10|01'); assert.equal(await ask('bytes=7-'), '206|bytes 7-9/10|789'); assert.equal(await ask('bytes=-3'), '206|bytes 7-9/10|789'); assert.equal(await ask('bytes=8-99'), '206|bytes 8-9/10|89'); assert.equal(await ask('bytes=10-'), '416|bytes */10|'); assert.equal(await ask(null), '200||0123456789'); const o = { type: 'opaque' }; assert.equal(await part(o, 'bytes=0-1'), o); }
// books
for (const s of ['<p id="x">a &lt; b</p>', '<a class="uext" href="https://a.test/" target="_blank" rel="noopener">x</a>', '<a data-sec="1" data-id="y">x</a>', '<img src="data:image/png;base64,AA" alt="">', '<math><mi>x</mi></math>', 'a<br>b<hr/>']) assert.ok(wkPlain(s), s);
for (const s of ['<img src="x">', '<img src="https://a.test/a.png">', '<p onclick="x">', '<p style="x">', '<a href="' + 'java' + 'script:x">', '<a href=x>', '<script>', '<svg>', '<!--x-->', '<P>', 'a < b', '<p x', '<a href="https://a.test/']) assert.ok(!wkPlain(s), s);
assert.equal(xEsc('"<&>'), '&quot;&lt;&amp;&gt;');
// Erase Verbo: every name this version saves under goes, and nothing of the older versions at the same address
{ const e = readFileSync(new URL('../../erase.js', import.meta.url), 'utf8'), fn = n => new Function(e.match(new RegExp('function ' + n + '\\(.*'))[0] + ' return ' + n)(), key = fn('vbMineKey'), cache = fn('vbMineCache'), page = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
  const names = [...(h + page).matchAll(/(?:local|session)Storage\.setItem\('([^']+)'/g)].map(x => x[1]); assert.ok(names.length > 40); names.forEach(n => assert.ok(key(n), 'Erase Verbo would leave ' + n));
  ['verbo2.marks.v1', 'verbo2.reader.position.v1', 'verbo.home.v1', 'verbo.tabs.v1', 'verbo-john-pilot-v6', 'verbo-1corinthians-pilot-v5', 'theo.bkpass', 'biblestudy.v1'].forEach(n => assert.ok(!key(n), 'Erase Verbo would take ' + n + ' of an older version'));
  assert.ok(cache('verbo-v3-shell-x') && cache('verbo-v3-data-v5') && cache('verbo-audio-opq')); ['verbo2-data-v1', 'verbo2-audio', 'verbo-data-v1', 'verbo-meta', 'bs-files', 'verbo-shell-1'].forEach(n => assert.ok(!cache(n), n));
  [...(h + readFileSync(new URL('../../sw.js', import.meta.url), 'utf8')).matchAll(/caches\.open\('([^']+)'\)/g)].forEach(x => assert.ok(cache(x[1]), x[1])); }
console.log('PASS: joins and book check');
{ // notes from a backup: nothing written on either device is lost, and a note that only came from a backup is simply brought up to date
  const n = (body, t) => ({ id: 'a', title: 'A', html: '<p>' + body + '</p>', body, createdAt: 1, updatedAt: t }), J = (c, i, s) => bkJoinNotes([c], [i], s), T = r => r.out.map(x => x.body).sort().join('|');
  let r = J(n('mine', 5), n('there', 9)); assert.equal(T(r), 'mine|there'); assert.equal(r.out[0].body, 'there'); assert.equal(r.copies.length, 1);
  assert.equal(T(bkJoinNotes(r.out, [n('there', 9)], {})), 'mine|there', 'a second time adds nothing');
  assert.equal(T(J(n('Grace', 5), n('Grace and peace', 9))), 'Grace and peace', 'all of it is in the newer one');
  assert.equal(T(J(n('from a backup', 5), n('reworded', 9), { a: 5 })), 'reworded', 'not changed here since the last restore');
  assert.equal(T(J(n('changed here', 6), n('reworded', 9), { a: 5 })), 'changed here|reworded', 'changed here since');
  r = J(n('newer', 9), n('older', 5)); assert.equal(T(r), 'newer'); assert.equal(r.older.length, 1); assert.equal(J(n('same', 5), n('same', 5)).older.length, 0);
  // the same time on both: neither is newer, both stay, also after a second restore; one that holds all of the other is enough
  r = J(n('mine', 5), n('there', 5)); assert.equal(T(r), 'mine|there'); assert.equal(r.out[0].body, 'mine'); assert.equal(T(bkJoinNotes(r.out, [n('there', 5)], { a: 5 })), 'mine|there', 'a second time adds nothing');
  assert.equal(T(J(n('Grace', 5), n('Grace and peace', 5))), 'Grace and peace'); assert.equal(T(J(n('Grace and peace', 5), n('Grace', 5))), 'Grace and peace');
  const g = id => ({ ...n('x', 5), html: '<p>x</p><figure data-file="' + id + '"></figure>' }); r = J(g('f'), g('f-b1')); assert.equal(r.out.length, 2, 'a photo that differs stays with a note of its own'); assert.equal(J(g('f'), g('f')).out.length, 1);
  // the same word twice: bold on the second is not bold on the first
  const h = (html, t, x) => ({ id: 'a', title: 'A', html, body: html.replace(/<[^>]*>/g, ''), createdAt: 1, updatedAt: t, ...x }), H = r => r.out.map(x => x.html).sort().join('|'), p0 = '<p>one one</p>', p1 = '<p><b>one</b> one</p>', p2 = '<p>one <b>one</b></p>';
  assert.equal(H(ntJoin([h(p0, 1)], [h(p2, 3)], [h(p1, 2)])), [p1, p2].sort().join('|'), 'bold in two places: both stay');
  r = ntJoin([h(p1, 1)], [h(p1, 3, { tags: ['x'] })], [h(p2, 2)]); assert.equal(H(r), p2, 'moved bold stays'); assert.deepEqual(r.out[0].tags, ['x']);
  const l = i => '<ul>' + [0, 1].map(k => '<li' + (k === i ? ' data-done="1"' : '') + '>pray</li>').join('') + '</ul>'; assert.equal(ntJoin([h(l(9), 1)], [h(l(0), 3)], [h(l(1), 2)]).out.length, 2, 'ticks on two equal lines');
  assert.equal(ntJoin([h(p0, 1)], [h('<p>So, one&nbsp;<b>one</b> more</p>', 3)], [h('<p>one <b>one</b></p>', 2)]).out.length, 2, 'the space differs in the text, so both stay');
  assert.equal(ntJoin([h(p0, 1)], [h('<p>So, one <b>one</b> more</p>', 3)], [h(p2, 2)]).out.length, 1, 'all of it is in there, further on');
  console.log('PASS: notes from a backup'); }
{ // comparing notes always ends, whatever is in them. It runs with a clock beside it, because a loop without an end would hang this test too (v358 had one)
  const src = cut('function bkLocal(', 'const bkFull') + cut('const jEq =', 'const RD_MAPS'), ctx = vm.createContext({ assert, console, TextEncoder });
  const run = (code, ms) => vm.runInContext('(() => {' + src + code + '})()', ctx, { timeout: ms || 20000 });
  run(`const N = (html, body) => ({ id: 'a', title: 'A', html, body, createdAt: 1, updatedAt: 2 }), F = '<figure class="ndraw">x</figure>';
    for (const e of ['&#160;', '&#xA0;', '&nbsp;', '\u200b', '\u2060', '\ufeff', '&#8203;', '&shy;', ' ', '', '<br>']) for (const w of ['<b>' + e + '</b>', '<ul><li data-done="1">' + e + '</li></ul>', '<h2><i>' + e + '</i></h2>']) {
      assert.equal(ntFmt(N(w, '')).length, 0, 'nothing to see is no formatting: ' + escape(w)); assert.equal(ntIn(N(F + w, ''), N(F + '<p>x</p>', 'x')), true); assert.equal(ntIn(N('<p>x</p>', 'x'), N(w, '')), false); assert.equal(ntFmt(N('<b>one' + e.replace('<br>', '') + '</b>', 'one'))[0].replace(/ /g, ''), '0|<b>one</>'); }`);
  run(`let sd = 7; const R = n => (sd = (sd * 48271) % 2147483647) % n, W = ['one', 'one', 'a', 'pray', '\u200b', '&nbsp;', '&#160;', '&#8203;', '&amp;', '', ' ', '\u05d0\u05b8', 'x&lt;y', '\ud83d\ude4f', '<', '&'], T = ['b', 'i', 'u', 'mark class="c1"', 'h2', 'blockquote', 'p', 'div', 'span', 'li', 'li data-done="1"', 'ul', 'section'];
    const piece = d => { let o = ''; for (let i = R(5); i >= 0; i--) { const g = T[R(T.length)]; o += R(3) && d < 4 ? '<' + g + '>' + piece(d + 1) + (R(12) ? '</' + g.split(' ')[0] + '>' : '') : W[R(W.length)]; } return o; }, note = h => ({ id: 'a', title: 'A', html: h, body: h.replace(/<[^>]*>/g, ''), createdAt: 1, updatedAt: 2 });
    let yes = 0; for (let k = 0; k < 20000; k++) { const a = note(piece(0)), b = note(piece(0)), c = note('<p>before </p>' + a.html + '<p> after</p>'); assert.ok(ntIn(a, a), a.html); if (/<\\/[a-z0-9]+>$/.test(a.html) && ntPos(note(a.html + '|')).f.length === ntPos(a).f.length && a.html.split('<').length % 2) { assert.ok(ntIn(a, c), a.html); yes++; } ntIn(a, b); ntIn(b, a); }
    assert.ok(yes > 2000, 'enough of them say yes: ' + yes);`);
  // long notes with the same line many times stay quick
  run(`const N = h => ({ id: 'a', html: h, body: h.replace(/<[^>]*>/g, '') }), a = N('<p>aaaa</p>'.repeat(20000) + '<b>a</b>'), b = N('<p>aaaa</p>'.repeat(40000)), c = N('<ul><li>a</li></ul>'.repeat(4000)), d = N('<ul><li>a</li></ul>'.repeat(8000) + '<p>b</p>'); assert.equal(ntIn(a, b), false); assert.equal(ntIn(c, d), true); assert.equal(ntIn(c, N('<ul><li>a</li></ul>'.repeat(3999) + 'a')), false);`, 8000);
  // restores one after another: the version written here is never replaced without a copy
  run(`const n = (body, t, x) => ({ id: 'a', title: 'A', html: '<p>' + body + '</p>', body, createdAt: 1, updatedAt: t, ...x }), dev = () => { let notes, seen; return { set: v => { notes = [v]; }, put: (...inc) => { const r = bkJoinNotes(notes, inc, seen); seen = bkSeenJoin(seen, inc, r.out); notes = r.out; return r; }, all: () => notes.map(x => x.body).sort().join('|') }; };
    let D = dev(); D.set(n('local', 2)); D.put(n('remote', 2)); assert.equal(D.all(), 'local|remote'); D.put(n('revised', 3)); assert.equal(D.all(), 'local|remote|revised', 'a newer backup after one with the same time'); D.put(n('revised', 3)); D.put(n('remote', 2)); assert.equal(D.all(), 'local|remote|revised', 'again adds nothing');
    D = dev(); D.set(n('mine', 5)); D.put(n('old', 3)); D.put(n('new', 9)); assert.equal(D.all(), 'mine|new', 'an older backup first');
    D = dev(); D.set(n('first', 2)); D.put(n('second', 4)); assert.equal(D.all(), 'first|second'); D.put(n('third', 6)); assert.equal(D.all(), 'first|third', 'what only came from a backup is brought up to date');
    D = dev(); D.set(n('x', 2, { title: 'Mine', tags: ['l', 'b'] })); let r = D.put(n('x', 2, { title: 'Theirs', tags: ['b', 'r'] })); assert.deepEqual([r.out.length, r.out[0].title, r.out[0].tags.join()], [1, 'Mine', 'l,b,r']); assert.equal(r.titles[0].off, 'Theirs'); r = D.put(n('x', 2, { title: 'Mine', tags: ['b', 'r'] })); assert.deepEqual([r.out[0].tags.join(), r.titles.length], ['l,b,r', 0]);
    D.set(n('x', 2)); D.put(n('x', 2, { fold: 'f1' })); assert.equal(D.put(n('x', 2, { fold: 'f2' })).out[0].fold, 'f1', 'a folder is taken when there is none here, never changed'); D.set(n('x', 2, { title: 'Mine', tags: ['l', 'b', 'r'] }));
    r = D.put(n('x and y', 2, { title: 'Mine', tags: ['z'] })); assert.deepEqual([r.out[0].body, r.out[0].tags.join()], ['x and y', 'z,l,b,r']);`);
  // settings put back: what can't be is named, and a second try helps when room comes free
  run(`const room = (m, max) => ({ getItem: k => k in m ? m[k] : null, removeItem(k) { delete m[k]; }, setItem(k, v) { const o = { ...m, [k]: v }; if (Object.values(o).join('').length > max()) throw new Error('full'); m[k] = v; } }); let max = 99, m = { a: 'old!' }, L = bkLocal(room(m, () => max));
    L.put('b', 'xxxx'); L.put('a', 'n'); max = 6; assert.equal(L.undo().length, 0); assert.deepEqual({ ...m }, { a: 'old!' }); max = 99; L.put('a', 'n'); max = 2; let q = L.undo(); assert.deepEqual(q.map(x => [...x]), [['a', 'old!', 'n']]); assert.equal(m.a, 'n'); max = 99; assert.equal(L.undo().length, 0); assert.equal(m.a, 'old!'); L.put('a', 'n'); m.a = 'changed since'; assert.equal(L.undo().length, 0); assert.equal(m.a, 'changed since');`);
  console.log('PASS: odd notes, restores in a row, settings put back'); }
