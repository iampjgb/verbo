import type { Work } from '../Book'

// How long a book is and where a page of it starts, by the live app's own rules (urLens, urPpc, scrLoc and scrSnip in app.js): a page is as many letters as fit on this screen with this text size
export type Lens = { order: number[]; cum: number[]; len: number[]; tot: number } // cum goes by the place in order, len by the section
const made = new WeakMap<Work, Lens>(), plain = new WeakMap<Work, Map<number, string>>()
export const order = (w: Work) => lens(w).order
export const source = (w: Work, i: number) => w.secs[i]?.html?.() ?? ''
const letters = (h: string) => h.replace(/<[^>]*>/g, '').length
export function lens(w: Work): Lens {
  const had = made.get(w); if (had) return had
  const L: Lens = { order: [], cum: [], len: [], tot: 0 }
  w.secs.forEach((s, i) => {
    L.len[i] = 0; if (!s.html) return
    if (w.long) L.len[i] = w.long(i)
    else { const h = s.html(); L.len[i] = letters(h) + 450 * (h.match(/<img (?!class="uico)/g) ?? []).length + 40 * (h.match(/<(?:tr|li|h\d)[ >]/g) ?? []).length } // pictures and table rows take room too
    L.order.push(i); L.cum.push(L.tot); L.tot += L.len[i]
  })
  made.set(w, L); return L
}
// the letters of a section as its page counts them
export const size = (w: Work, i: number) => letters(source(w, i))
// the words of a section, for the search in this book
export function words(w: Work, i: number): string {
  let m = plain.get(w); if (!m) plain.set(w, m = new Map())
  let t = m.get(i)
  if (t === undefined) { t = w.secs[i].txt ?? (w.secs[i].html ? new DOMParser().parseFromString(source(w, i).replace(/<\/(?:p|h\d|li|td|th|tr|div|blockquote|figcaption|dd|dt)>|<br\s*\/?>/gi, '$& '), 'text/html').body.textContent!.replace(/\s+/g, ' ').trim() : ''); m.set(i, t) }
  return t
}

// the name of a section: one without a name of its own is counted
export function called(w: Work, i: number): string {
  const same = (x: string) => x.toLowerCase().replace(/\bsaint\b|\bst\b/g, 'st').replace(/[^a-z0-9]+/g, ' ').trim(), O = order(w)
  let t = (w.secs[i]?.t ?? '').replace(/\s+/g, ' ').trim(); const n = same(t)
  if (!n || n === same(w.title) || n === 'cover') return `Section ${O.indexOf(i) + 1} of ${O.length}`
  if (t.length > 3 && t === t.toUpperCase() && /[A-Z]/.test(t)) t = t.toLowerCase().split(' ').map(x => /^[ivxlcdm]+$/.test(x) ? x.toUpperCase() : x.charAt(0).toUpperCase() + x.slice(1)).join(' ')
  return t
}

// how many pages one letter takes
let gauge: CanvasRenderingContext2D | null = null, last = { k: '', n: .0006 }
export function perLetter(sc: HTMLElement | null, text: HTMLElement | null): number {
  if (!sc?.clientWidth) return last.n
  const c = getComputedStyle(text ?? sc), fs = parseFloat(c.fontSize) || 17, lh = parseFloat(c.lineHeight) || fs * 1.6, k = [c.fontFamily, fs, lh, sc.clientWidth, sc.clientHeight].join('|')
  if (last.k === k) return last.n
  const t = 'the quick brown fox jumps over a lazy dog and then rests by the old river bank'; let w = fs * .5
  gauge ??= document.createElement('canvas').getContext('2d'); if (gauge) { gauge.font = `${fs}px ${c.fontFamily}`; const m = gauge.measureText(t).width / t.length; if (m > 2) w = m }
  const line = Math.max(8, Math.floor(Math.min(640, sc.clientWidth - 44) / w)), lines = Math.max(4, Math.floor((sc.clientHeight - 48) / lh))
  last = { k, n: 1 / Math.max(200, line * lines * .88) }; return last.n
}
export const pagesOf = (w: Work, n: number) => Math.max(1, Math.round(lens(w).tot * n))
export const pageAt = (w: Work, sec: number, letter: number, n: number) => { const L = lens(w), k = L.order.indexOf(sec); return Math.max(1, Math.min(pagesOf(w, n), Math.round((L.cum[Math.max(0, k)] + letter) * n) + 1)) }
// the section a page is in, and how many letters into it the page starts
export function findPage(w: Work, page: number, n: number): { sec: number; at: number } {
  const L = lens(w), end = L.order.length - 1; let i = end
  for (let k = 0; k < end; k++) if (Math.round(L.cum[k + 1] * n) >= page) { i = k; break }
  const nth = Math.max(1, page - Math.round(L.cum[i] * n)), long = L.len[L.order[i]]
  return { sec: L.order[i], at: Math.max(0, Math.min(Math.max(0, long - 1), Math.round((nth - 1) / n))) }
}

// ---- a page as a small picture: the piece of the section's source that starts there ----
const marks = new WeakMap<Work, Map<number, number[]>>()
function steps(w: Work, sec: number, h: string): number[] { // pairs: letters so far, place in the source
  let m = marks.get(w); if (!m) marks.set(w, m = new Map())
  const had = m.get(sec); if (had) return had
  const out: number[] = [], re = /<[^>]*>|[^<]+/g; let x: RegExpExecArray | null, s = 0
  while ((x = re.exec(h))) if (x[0].charCodeAt(0) !== 60) { out.push(s, x.index); s += x[0].length }
  m.set(sec, out); return out
}
const before = (c: number[], v: number, k: 0 | 1) => { let lo = 0, hi = c.length / 2 - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c[m * 2 + k] <= v) lo = m; else hi = m - 1 } return lo }
const PICTURE = '<div class="blank">Picture</div>', TABLE = '<div class="blank">Table</div>'
export function glimpse(w: Work, page: number, n: number): { sec: number; at: number; html: string } | null {
  if (page < 1 || page > pagesOf(w, n)) return null
  const { sec, at } = findPage(w, page, n), h = source(w, sec), c = steps(w, sec, h), full = 1 / n
  const long = letters(h), raw = (o: number) => { if (!c.length) return 0; const i = before(c, o, 0); return c[i * 2 + 1] + (o - c[i * 2]) }
  const count = (r: number) => { if (!c.length) return 0; const i = before(c, r, 1), nx = i < c.length / 2 - 1 ? c[(i + 1) * 2] : long; return Math.min(nx, c[i * 2] + Math.max(0, r - c[i * 2 + 1])) }
  const r = raw(at); let start = Math.max(0, ...['<p', '<h', '<li', '<bl', '<fig', '<div', '<img'].map(t => h.lastIndexOf(t, r))), to = count(start), open = ''
  if (at - to > full * .3) { const seg = h.slice(r, r + 80), lt = seg.indexOf('<'), m = seg.search(/\s/); start = m >= 0 && (lt < 0 || m < lt) ? r + m + 1 : r; to = count(start); open = '<p>' }
  let out = h.slice(start, start + Math.min(14000, Math.ceil(full * 2.4) + 700)); const k = out.lastIndexOf('<'); if (k > out.lastIndexOf('>')) out = out.slice(0, k)
  return { sec, at: to, html: open + out.replace(/<(script|style)[\s\S]*?(?:<\/\1>|$)/gi, '').replace(/\s(?:id|name)="[^"]*"/g, '').replace(/<img\b[^>]*>/gi, PICTURE).replace(/<table\b[\s\S]*?(?:<\/table>|$)/gi, TABLE) }
}

// ---- places on the page that is open ----
const caret = (x: number, y: number): { n: Node; o: number } | null => {
  const d = document as Document & { caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null }
  if (d.caretRangeFromPoint) { const r = d.caretRangeFromPoint(x, y); return r && { n: r.startContainer, o: r.startOffset } }
  const p = d.caretPositionFromPoint?.(x, y); return p ? { n: p.offsetNode, o: p.offset } : null
}
export const lettersTo = (box: Node, n: Node, o: number) => { const r = document.createRange(); r.setStart(box, 0); r.setEnd(n, o); return r.toString().length }
// how many letters of the section are above the top of the page, or null where there is no text there
export function topLetter(sc: HTMLElement, text: HTMLElement): number | null {
  const r = sc.getBoundingClientRect(), c = caret(r.left + r.width * .5, r.top + 22); return c && text.contains(c.n) ? lettersTo(text, c.n, c.o) : null
}
// the words on the page now
export function pageWords(sc: HTMLElement): string {
  const r = sc.getBoundingClientRect(), a = caret(r.left + 40, r.top + 22), b = caret(r.left + 40, r.top + sc.clientHeight - 30); if (!a || !b) return ''
  try { const g = document.createRange(); g.setStart(a.n, a.o); g.setEnd(b.n, b.o); return g.toString().replace(/\s+/g, ' ').trim() } catch { return '' }
}
// the line of text at a height
function lineAt(sc: HTMLElement, y: number): DOMRect | null {
  const r = sc.getBoundingClientRect()
  for (const f of [.5, .3, .7, .15]) { const c = caret(r.left + r.width * f, y - 1); if (c?.n.nodeType === 3 && sc.contains(c.n)) { const g = document.createRange(); g.selectNodeContents(c.n); for (const q of g.getClientRects()) if (q.top <= y && q.bottom > y) return q } }
  return null
}
const TOP = 18, END = 24
// where the next or the last page of the section starts, so that no line is cut; null at its end
export function pageTo(sc: HTMLElement, dir: 1 | -1): number | null {
  const r = sc.getBoundingClientRect(), max = Math.max(0, sc.scrollHeight - sc.clientHeight), now = sc.scrollTop, cut = (q: DOMRect | null, y: number) => q && q.top < y - 1 && q.bottom > y + .5 ? q : null
  if (dir > 0) {
    if (now >= max - 2) return null
    const y = r.top + sc.clientHeight - END; let to = now + ((cut(lineAt(sc, y), y)?.top ?? y) - (r.top + TOP))
    if (to <= now + 40) to = now + sc.clientHeight - TOP - END
    return Math.min(max, to)
  }
  if (now <= 2) return null
  sc.scrollTop = Math.max(0, now - (sc.clientHeight - TOP - END))
  const y = r.top + sc.clientHeight - END, a = cut(lineAt(sc, y), y); let to = a ? Math.max(0, sc.scrollTop - (y - a.top)) : sc.scrollTop
  sc.scrollTop = to; const t = r.top + TOP, b = cut(lineAt(sc, t), t); if (b) to = Math.max(0, to - (t - b.top))
  sc.scrollTop = now; return Math.min(max, to)
}
// puts a letter of the section at the top of the page
export function placeLetter(sc: HTMLElement, text: HTMLElement, at: number, long: number): boolean {
  const all = text.textContent!.length, want = Math.min(Math.max(0, all - 1), Math.max(0, Math.round(at * all / Math.max(1, long)))), w = document.createTreeWalker(text, NodeFilter.SHOW_TEXT)
  let n: Text | null, sum = 0, hit: { n: Text; p: number } | null = null
  while ((n = w.nextNode() as Text | null)) {
    const L = n.data.length; if (!hit && sum + L > want) hit = { n, p: want - sum }
    if (hit && /\S/.test(n.data.slice(n === hit.n ? hit.p : 0))) { if (n !== hit.n) hit = { n, p: 0 }; break }
    sum += L
  }
  if (!hit) return false
  const g = document.createRange(); g.setStart(hit.n, Math.min(hit.p, hit.n.data.length)); g.setEnd(hit.n, Math.min(hit.n.data.length, hit.p + 1))
  let r: DOMRect | undefined = g.getClientRects()[0]; if (!r?.height) r = hit.n.parentElement!.getBoundingClientRect()
  const top = sc.getBoundingClientRect().top; sc.scrollTop = Math.max(0, sc.scrollTop + r.top - top - TOP)
  const y = top + TOP, q = lineAt(sc, y); if (q && q.top < y - 1 && q.bottom > y + .5) sc.scrollTop = Math.max(0, sc.scrollTop - (y - q.top))
  return true
}
