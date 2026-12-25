// Small tests of the parts that keep data safe, taken straight from index.html. No browser and no network.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const h = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const cut = (a, b) => { const i = h.indexOf(a), j = h.indexOf(b, i); assert.ok(i > 0 && j > i, 'not found: ' + a); return h.slice(i, j); };
const { idJoin, rdJoin, wkPlain, xEsc } = new Function(cut('const jEq =', 'function libClean(') + cut('const WK_TAG =', 'function wkHtml(') + cut('function uEsc(', '\n') + '\n' + cut('function xEsc(', '\n') + '\nreturn { idJoin, rdJoin, wkPlain, xEsc };')();
// two windows
const was = { hl: { a: 1, b: 1 }, tagList: ['x'], fs: 18, book: 'John', ch: 3, v: 1 };
assert.deepEqual(rdJoin(was, { ...was, ch: 4 }, { ...was, hl: { a: 1, b: 1, c: 2 }, fs: 20 }), { ...was, ch: 4, hl: { a: 1, b: 1, c: 2 }, fs: 20 }, 'a turned page keeps the other window\u2019s highlight');
assert.deepEqual(rdJoin(was, { ...was, hl: { b: 1 } }, { ...was, hl: { a: 1, b: 1, c: 2 } }).hl, { b: 1, c: 2 }, 'a removed highlight stays removed');
assert.deepEqual(rdJoin(was, { ...was, tagList: ['y'] }, { ...was, tagList: ['x', 'z'] }).tagList, ['z', 'y']);
assert.deepEqual(rdJoin(null, was, null), was);
const A = { id: 'A' }, B = { id: 'B' }, C = { id: 'C' };
assert.deepEqual(idJoin([A], [A, B], [C, A]), [C, A, B]); assert.deepEqual(idJoin([A, B], [B], [A, B, C]), [C, B]); assert.deepEqual(idJoin([A, B], [A, B], [A]), [A]); assert.deepEqual(idJoin([A], [{ id: 'A', t: 1 }], [{ id: 'A', t: 0 }]), [{ id: 'A', t: 1 }]);
// books
for (const s of ['<p id="x">a &lt; b</p>', '<a class="uext" href="https://a.test/" target="_blank" rel="noopener">x</a>', '<a data-sec="1" data-id="y">x</a>', '<img src="data:image/png;base64,AA" alt="">', '<math><mi>x</mi></math>', 'a<br>b<hr/>']) assert.ok(wkPlain(s), s);
for (const s of ['<img src="x">', '<img src="https://a.test/a.png">', '<p onclick="x">', '<p style="x">', '<a href="' + 'java' + 'script:x">', '<a href=x>', '<script>', '<svg>', '<!--x-->', '<P>', 'a < b', '<p x', '<a href="https://a.test/']) assert.ok(!wkPlain(s), s);
assert.equal(xEsc('"<&>'), '&quot;&lt;&amp;&gt;');
console.log('PASS: joins and book check');
