// What a person marked in a book, shown on the section that is open (urPaint and nedMarkReader in app.js).
// A highlight stands where it was made; when the text there is another one, its words are looked for in the section. What can't be found stays in My marks.
import { get } from '../../lib/store'
import type { Note } from '../../notes/db'
import { lettersTo } from './measure'

export const flat = (t: string) => t.replace(/\s+/g, ' ').trim()
// every letter of the section with one space for many, and where it is
function read(box: HTMLElement) {
  let s = '', white = true; const at: number[] = [], all = box.textContent!
  for (let i = 0; i < all.length; i++) { const w = /\s/.test(all[i]); if (w && white) continue; s += w ? ' ' : all[i]; at.push(i); white = w }
  return { all, s, at }
}
type Read = ReturnType<typeof read>
// from the words to their place; the same words in other capitals count too
export function findWords(R: Read, q: string, near = 0): [number, number] | null {
  const k = flat(q); if (!k) return null
  let p = -1, best = -1; const low = R.s.toLowerCase(), l = k.toLowerCase()
  if (low.length !== R.s.length) best = R.s.indexOf(k); else while ((p = low.indexOf(l, p + 1)) >= 0) if (best < 0 || Math.abs(R.at[p] - near) < Math.abs(R.at[best] - near)) best = p
  return best < 0 ? null : [R.at[best], R.at[best + k.length - 1] + 1]
}
export function paint(box: HTMLElement, work: string, sec: number) {
  box.querySelectorAll('mark.uhx').forEach(m => m.replaceWith(...m.childNodes)); box.normalize()
  const list = get('bookhl').list.filter(h => h.work === work && h.sec === sec); if (!list.length) return
  const R = read(box), put = list.flatMap(h => {
    const a = h.s ?? -1, z = h.e ?? -1, same = a >= 0 && z > a && flat(R.all.slice(a, z)).startsWith(flat(h.q).slice(0, 200)), at = same ? [a, z] as const : findWords(R, h.q, Math.max(0, a))
    return at ? [{ h, a: at[0], z: at[1] }] : []
  }).sort((x, y) => y.a - x.a)
  for (const { h, a, z } of put) {
    const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hit: [Text, number, number][] = []; let p = 0
    for (let n = w.nextNode() as Text | null; n && p < z; n = w.nextNode() as Text | null) { const x = Math.max(a, p), y = Math.min(z, p + n.length); if (x < y) hit.push([n, x - p, y - p]); p += n.length }
    for (const [n, x, y] of hit) { const r = document.createRange(), m = document.createElement('mark'); m.className = `uhx c-${h.c}`; m.dataset.h = h.id; r.setStart(n, x); r.setEnd(n, y); try { r.surroundContents(m) } catch { /* a piece that can't be wrapped stays as it is */ } }
  }
}
export const wordsAt = (box: HTMLElement, q: string) => findWords(read(box), q)

// the notes that belong to a paragraph of this book, or link to one: a round sign after it
const plain = (t: string) => t.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
export function linked(notes: Note[], work: string): { id: string; sec: number; q: string }[] {
  const out: { id: string; sec: number; q: string }[] = []
  for (const n of notes) {
    for (const [m] of (n.html ?? '').matchAll(/<span class="blink"[^>]*>/g)) { const g = (k: string) => plain(new RegExp(`${k}="([^"]*)"`).exec(m)?.[1] ?? ''); if (g('data-w') === work) out.push({ id: n.id, sec: +g('data-sec'), q: g('data-q') }) }
    const w = n.work as { id?: string; sec?: number } | undefined; if (w?.id === work && n.quote) out.push({ id: n.id, sec: w.sec ?? 0, q: n.quote })
  }
  return out
}
export function signs(box: HTMLElement, l: { id: string; q: string }[]) {
  box.querySelectorAll('.nsign').forEach(x => x.remove())
  const by = new Map<string, string[]>()
  for (const x of l) { const k = flat(x.q).slice(0, 50).toLowerCase(); if (!k) continue; const g = by.get(k) ?? []; if (!g.includes(x.id)) g.push(x.id); by.set(k, g) }
  if (!by.size) return
  const P = [...box.querySelectorAll('p,li,dd,dt,pre,blockquote,h1,h2,h3,h4,h5,h6')]
  for (const [k, ids] of by) {
    const p = P.find(x => flat(x.textContent!).toLowerCase().includes(k.slice(0, 40))); if (!p) continue
    const b = document.createElement('button'), i = document.createElement('i'); b.type = 'button'; b.className = 'nsign'; b.dataset.notes = ids.join('|'); b.setAttribute('aria-label', ids.length === 1 ? '1 note links here' : `${ids.length} notes link here`); b.append(i)
    if (ids.length > 1) b.dataset.n = String(ids.length) // drawn by the style, so it is no part of the book's own words
    p.append(b)
  }
}

// ---- what is selected ----
export type Pick = { s: number; e: number; q: string }
export function picked(box: HTMLElement): Pick | null {
  const g = getSelection(); if (!g?.rangeCount || g.isCollapsed || !box.contains(g.anchorNode) || !box.contains(g.focusNode)) return null
  const r = g.getRangeAt(0), s = lettersTo(box, r.startContainer, r.startOffset), e = lettersTo(box, r.endContainer, r.endOffset), q = flat(g.toString())
  return e > s && q ? { s, e, q: q.slice(0, 1500) } : null
}
export function select(a: Node, z: Node = a, inside = true) { const r = document.createRange(); if (inside && a === z) r.selectNodeContents(a); else { r.setStartBefore(a); r.setEndAfter(z) } const g = getSelection()!; g.removeAllRanges(); g.addRange(r) }
