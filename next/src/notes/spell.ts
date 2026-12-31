// Check spelling, as in the live app (its SP): the words no list knows, and the likeliest right ones. The two lists are data/spell/en1.gz (English and Bible names, with
// how common each word is, and slips people often make) and ph1.gz (words of the Philippine languages, only so they aren't asked about). All of it runs on the phone.
export type Lists = { m: Map<string, number>; cap: Map<string, string>; by: Record<string, string[]>; bits: Record<string, Int32Array>; ph: Set<string>; f: Record<string, string[]> }
export type En = { w: string[]; f?: Record<string, string[]> }

// a list is packed as: how many letters are the same as in the word before (in base 36), then the rest
function unpack(s: string, each: (w: string) => void) { let was = ''; for (const x of s.split(' ')) if (x) { was = was.slice(0, parseInt(x[0], 36)) + x.slice(1); each(was) } }
const letters = (w: string) => { let b = 0; for (let i = 0; i < w.length; i++) { const c = w.charCodeAt(i) - 97; if (c >= 0 && c < 26) b |= 1 << c } return b }
const count = (x: number) => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0xF0F0F0F) * 0x1010101) >>> 24 }
export function make(E: En, P: string): Lists {
  const m = new Map<string, number>(), cap = new Map<string, string>(), by: Lists['by'] = {}, bits: Lists['bits'] = {}, ph = new Set<string>()
  E.w.forEach((t, k) => unpack(t, w => { const l = w.toLowerCase(), had = m.get(l); if (had === undefined || k < had) m.set(l, k); if (l === w) cap.set(l, ''); else if (!cap.has(l)) cap.set(l, w); (by[l[0]] ??= []).push(l) }))
  for (const h in by) bits[h] = Int32Array.from(by[h], letters)
  unpack(P, w => ph.add(w)); return { m, cap, by, bits, ph, f: E.f ?? {} }
}
const plain = (w: string) => w.toLowerCase().replace(/[\u2019\u02bc]/g, "'")
const RUDE = /^(shag|fuck|shit|cunt|cock(s|ed)?$|dick(s|head)?$|piss|bitch|bastard|slut|whor|wank|twat|tit(s|ty|ties)?$|arse|bugger|bollock|fag|nigg|dyke|poof|porn|sex(y|ier|ed|ing)$|orgasm|penis|vagina|dildo|crap|turd|boob|bimbo|tart)/ // never offered, unless it was typed
const TL = /^(nag|mag|nakaka|naka|maka|pag|pagka|pang|pam|pan|pina|ipag|i|ka|ma|na|napaka|pinaka|taga|tag|um|in|mang|nang|makaka|nagpa|magpa|naki|maki|pa|nagka|magka|nai|mai)-/
const PART = /^(co|re|pre|non|anti|self|ex|un|mid|post|sub|semi|multi|ness|like|less|wide|ish|al|el|beth|en|ben|baal|er)$/
// right: in a list, with 's, or in parts joined by a hyphen that are each right
export function right(D: Lists, w: string, mine?: Set<string>): boolean {
  const l = plain(w); if (mine?.has(l)) return true; if (Object.hasOwn(D.f, l)) return false; if (D.m.has(l) || D.ph.has(l)) return true
  const own = l.replace(/'s?$/, ''); if (own && own !== l && right(D, own, mine)) return true
  if (TL.test(l) && l.split('-').slice(1).every(x => right(D, x, mine))) return true
  return l.indexOf('-') > 0 && l.split('-').every(x => !x || PART.test(x) || right(D, x, mine))
}

const VOW = 'aeiouy', LIKE = new Set(['ck', 'cs', 'sz', 'fv', 'mn', 'dt', 'gj', 'bp', 'kq'])
// how far a is from b: slips people often make (two letters swapped, a doubled letter, one vowel for another, letters that sound alike) count less. 99: farther than max
export function far(a: string, b: string, max: number) {
  let two: number[] = [], up = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const x = a[i - 1], row = [i === 1 ? 1.3 : up[0] + 1]; let low = row[0]
    for (let j = 1; j <= b.length; j++) {
      const y = b[j - 1], swap = x === y ? 0 : i === 1 && j === 1 ? 1.4 : VOW.includes(x) && VOW.includes(y) ? .7 : LIKE.has(x < y ? x + y : y + x) ? .75 : 1
      let v = up[j - 1] + swap
      v = Math.min(v, up[j] + (x === a[i - 2] || x === y ? .5 : x === 'e' || x === 'h' ? .8 : 1), row[j - 1] + (y === b[j - 2] || y === x ? .5 : y === 'h' || VOW.includes(y) ? .8 : .9))
      if (i > 1 && j > 1 && x !== y && x === b[j - 2] && y === a[i - 2]) v = Math.min(v, two[j - 2] + .6)
      row[j] = v; if (v < low) low = v
    }
    if (low > max) return 99
    two = up; up = row
  }
  return up[b.length]
}
const FIRST: Record<string, string> = { c: 'k', k: 'c', s: 'c', f: 'p', n: 'k', r: 'w', j: 'g', g: 'j', e: 'i', i: 'e', a: 'e', u: 'a', o: 'a' } // the first letters people mix up
export function suggest(D: Lists, w: string, mine?: Set<string>): string[] {
  const l = plain(w), own = /^(.{3,})('s)$/.exec(l), q = own ? own[1] : l, n = q.length, max = n <= 3 ? 1.2 : n <= 5 ? 1.7 : n <= 8 ? 2.2 : 2.7, O = new Map<string, number>(), qb = letters(q)
  const put = (x: string, s: number) => { const o = O.get(x); if (o === undefined || s < o) O.set(x, s) }
  if (Object.hasOwn(D.f, q)) D.f[q].forEach((x, i) => put(x, i - 9))
  const near = [q[0], q[1], FIRST[q[0]]].filter((x, i, a) => x && a.indexOf(x) === i)
  const scan = (h: string, off: boolean, max: number) => { const L = D.by[h] ?? [], B = D.bits[h]; for (let i = 0; i < L.length; i++) { const x = L[i]; if (Math.abs(x.length - n) > (n > 6 ? 3 : 2) || count((B[i] ^ qb) | 0) > max * 2 + .9) continue; const d = far(q, x, max); if (d <= max) put(x, d + (off ? .15 : 0) + D.m.get(x)! * .19 + (x[x.length - 1] === q[n - 1] ? 0 : .12) + (RUDE.test(x) && !RUDE.test(q) ? 9 : 0)) } }
  near.forEach((h, i) => scan(h, i > 0, max)); if (!O.size && n > 3) for (const h of Object.keys(D.by)) if (!near.includes(h)) scan(h, true, Math.min(max, 1.9))
  mine?.forEach(x => { const d = far(q, x, max); if (d <= max) put(x, d + .6) })
  for (let i = 1; i < n - 1; i++) { const a = q.slice(0, i), b = q.slice(i), t = D.m.get(a), u = D.m.get(b); if (t !== undefined && u !== undefined && t <= 4 && u <= 4 && (i > 1 || a === 'a' || a === 'i')) put(a + ' ' + b, 1.15 + (t + u) * .22) } // two words typed as one
  const dress = w.length > 1 && w === w.toUpperCase() ? (x: string) => x.toUpperCase() : w[0] !== w[0].toLowerCase() ? (x: string) => x[0].toUpperCase() + x.slice(1) : (x: string) => x.split(' ').map(y => y === 'i' ? 'I' : D.cap.get(y) || y).join(' ')
  return [...new Set([...O].filter(x => x[1] < 8 && x[0] !== q).sort((a, b) => a[1] - b[1]).slice(0, 4).map(x => dress(x[0]) + (own ? w.slice(-2) : '')))]
}

// the words of a text with their places, without what isn't plain writing: references, addresses, numbers, capitals that stand for something, Greek and Hebrew
export function words(t: string): [number, string][] {
  const out: [number, string][] = [], skip = [...t.matchAll(/https?:\S+|www\.\S+|\S+@\S+\.\S+|[#@][\w-]+/g)].map(m => [m.index, m.index + m[0].length])
  for (const m of t.matchAll(/[A-Za-z\u00c0-\u024f]+(?:['\u2019\u02bc-][A-Za-z\u00c0-\u024f]+)*/g)) {
    const w = m[0], a = m.index, z = a + w.length
    if (w.length < 2 || w.length > 28 || skip.some(s => a < s[1] && z > s[0]) || /[0-9_]/.test(t[a - 1] ?? '') || /[0-9_]/.test(t[z] ?? '') || (w.length <= 5 && w === w.toUpperCase()) || /[\u0100-\u024f]/.test(w) || /[a-z][A-Z]/.test(w)) continue
    if ((t[z] === '.' && w.length <= 4 && /^\s*\d/.test(t.slice(z + 1))) || /^\s*\d+:\d/.test(t.slice(z, z + 9))) continue
    out.push([a, w])
  }
  return out
}
// a capital inside a sentence is a name: asked about only when it is close to a name the list knows (Jeruselam)
const asks = (D: Lists, t: string, [at, w]: [number, string], mine?: Set<string>) => {
  if (right(D, w, mine)) return false
  if (w[0] === w[0].toLowerCase() || Object.hasOwn(D.f, w.toLowerCase()) || /(^|[.!?:\u2026\n\u201c"(*\u2022-])\s*$/.test(t.slice(Math.max(0, at - 6), at))) return true
  const s = suggest(D, w, mine)[0]; return !!s && !!D.cap.get(s.toLowerCase()) && far(w.toLowerCase(), s.toLowerCase(), 3) <= 1.5
}
export type Ask = { w: string; l: string; n: number; a: string; z: string } // the word, how often, and the sentence before and after it
export function questions(D: Lists, texts: string[], mine?: Set<string>): Ask[] {
  const out: Ask[] = [], had = new Map<string, Ask>()
  for (const t of texts) for (const x of words(t)) {
    if (!asks(D, t, x, mine)) continue
    const [at, w] = x, f = at + w.length, l = w.toLowerCase(), o = had.get(l); if (o) { o.n++; continue }
    let a = at, z = f; while (a > 0 && t[a - 1] !== '\n' && !/[.!?]\s/.test(t.slice(Math.max(0, a - 2), a)) && at - a < 110) a--
    while (z < t.length && t[z] !== '\n' && !/[.!?]\s/.test(t.slice(z - 1, z + 1)) && z - f < 110) z++
    const q = { w, l, n: 1, a: (at - a >= 110 ? '…' : '') + t.slice(a, at).trimStart(), z: t.slice(f, z).trimEnd() + (z - f >= 110 ? '…' : '') }; had.set(l, q); out.push(q)
  }
  return out
}
// the text of a copy of the note with the place of every piece of it; a new line between blocks, and nothing from quotes, dates, pictures and files, which aren't checked
export type Text = { t: string; at: [number, globalThis.Text][] }
export function textOf(box: Element): Text {
  let t = ''; const at: Text['at'] = [], line = () => { if (t && !t.endsWith('\n')) t += '\n' }
  const go = (n: Node) => {
    if (n.nodeType === 3) { at.push([t.length, n as globalThis.Text]); t += (n as globalThis.Text).data; return }
    if (n.nodeType !== 1) return
    const e = n as Element; if (e.nodeName === 'BR' || e.getAttribute('contenteditable') === 'false' || e.classList.contains('ndt') || /^(FIGURE|AUDIO|VIDEO|SCRIPT|STYLE|BLOCKQUOTE)$/.test(e.nodeName)) { t += '\n'; return }
    const own = /^(P|DIV|LI|UL|OL|H[1-6]|SECTION|TABLE|TR|TD)$/.test(e.nodeName); if (own) line(); e.childNodes.forEach(go); if (own && !t.endsWith('\n')) t += '\n'
  }
  box.childNodes.forEach(go); return { t, at }
}
// the same change at every place of a word, keeping its capitals
const fits = (q: Ask, x: string) => (w: string) => w[0] === q.w[0] ? x : (w[0] !== w[0].toLowerCase() ? x[0].toUpperCase() : x[0].toLowerCase()) + x.slice(1)
const places = (t: string, q: Ask) => words(t).filter(k => k[1].toLowerCase() === q.l).reverse()
export const swapIn = (t: string, q: Ask, x: string) => { const fit = fits(q, x); for (const [a, w] of places(t, q)) t = t.slice(0, a) + fit(w) + t.slice(a + w.length); return t }
export function swapBox(T: Text, q: Ask, x: string) {
  const fit = fits(q, x); for (const [a, w] of places(T.t, q)) { const z = a + w.length; let first = true; for (const [s, n] of T.at) { const u = Math.max(a, s), v = Math.min(z, s + n.data.length); if (u >= v) continue; n.data = n.data.slice(0, u - s) + (first ? fit(w) : '') + n.data.slice(v - s); first = false } }
}
