import type { Pdf, Pic, Sec, Toc } from './db'
import { esc } from '../library/html'

// What every converter gives: the sections of a book, its contents list, and its pictures apart from the text (data-pic is the number of the picture).
// flaw: what is wrong inside a file that can still be read
export type Flaw = { pics?: number; gone?: number; pages?: number; of?: number; words?: number; pdfpics?: number }
export type Made = { title: string; author: string; cover: string | null; secs: Sec[]; toc: Toc; pics: Pic[]; npic: number; ntab: number; flaw: Flaw; pdf?: Pdf }
export type Told = (done: number, total: number) => void

export const line = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim()
export const plain = (h: string) => line(h.replace(/<\/(?:p|h\d|td|th|li|tr|pre|figcaption)>/g, ' ').replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
export const TBAR = '<div class="utb"><span>Scroll sideways to see all columns</span><button type="button" data-full="1">Full size</button></div>'
export type Cell = { h: string; cs?: number; rs?: number }
export const table = (rows: Cell[][], heads: number) => '<div class="utbl"><div class="utw"><table>' + rows.map((r, i) => { const t = i < heads ? 'th' : 'td'; return '<tr>' + r.map(x => `<${t}${(x.cs ?? 1) > 1 ? ` colspan="${x.cs}"` : ''}${(x.rs ?? 1) > 1 ? ` rowspan="${x.rs}"` : ''}>${x.h}</${t}>`).join('') + '</tr>' }).join('') + `</table></div>${TBAR}</div>`

// ---- text in paragraphs becomes sections: at the main headings when there are any, otherwise about 6000 characters each. Smaller headings stay in the text and are listed under their section ----
export type Par = { h?: true; l?: number; t?: string; html: string }
export type Piece = { title: string; lvl: number; html: string[]; sub: { t: string; id: string; lvl: number }[] }
export function pieces(ps: Par[]): Piece[] {
  const hs = ps.filter(p => p.h), top = hs.length ? Math.min(...hs.map(p => p.l || 1)) : 0, many = hs.filter(p => (p.l || 1) === top).length > 1 ? top : top + 1, out: Piece[] = []
  let cur: Piece | null = null, size = 0, k = 0
  const next = (title: string, lvl: number) => { cur = { title, lvl, html: [], sub: [] }; out.push(cur); size = 0; return cur }
  for (const p of ps) {
    const l = p.l || 1
    if (p.h && l <= many) { next(p.t!, Math.max(0, Math.floor(l - top))).html.push(`<h2>${p.html}</h2>`); continue }
    const c: Piece = !cur || (!hs.length && size > 6000) ? next('', 0) : cur
    if (p.h) { const id = 'xh' + ++k; c.sub.push({ t: p.t!, id, lvl: Math.max(1, Math.floor(l - top)) }); c.html.push(`<h3 id="${id}">${p.html}</h3>`); continue }
    c.html.push(p.html); size += p.html.replace(/data-pic="\d+"/g, '').length
  }
  if (hs.length && out.length && !out[0].title) out[0].title = 'Start'
  return out
}
export function bind(title: string, author: string, list: Piece[], pics: Pic[] = [], flaw: Flaw = {}): Made {
  const L = list.filter(b => b.html.length), secs = L.map((b, i): Sec => ({ t: b.title || `Part ${i + 1}`, html: b.html.join('') })), all = secs.map(s => s.html).join('')
  return { title, author, cover: null, secs, pics, flaw, toc: L.flatMap((b, i) => [{ t: secs[i].t, sec: i, id: '', lvl: b.lvl }, ...b.sub.map(q => ({ t: q.t, sec: i, id: q.id, lvl: q.lvl }))]), npic: (all.match(/<img /g) ?? []).length, ntab: (all.match(/<div class="utbl">/g) ?? []).length }
}

// ---- pictures: made smaller when they are very wide, as in the live app ----
const file = (c: HTMLCanvasElement, type: string, q?: number) => new Promise<Blob>((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('no picture')), type, q))
export async function shrink(b: Uint8Array<ArrayBuffer>, type: string) {
  const bm = await createImageBitmap(new Blob([b], { type })), sc = Math.min(1, 1400 / bm.width), w = Math.max(1, Math.round(bm.width * sc)), h = Math.max(1, Math.round(bm.height * sc)), c = document.createElement('canvas'), png = type === 'image/png' && b.length < 200000
  c.width = w; c.height = h
  const x = c.getContext('2d')!
  if (!png) { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h) }
  x.drawImage(bm, 0, 0, w, h); bm.close()
  const out = await file(c, png ? 'image/png' : 'image/jpeg', .82); c.width = c.height = 0
  return { b: out, w, h }
}
export async function thumb(b: Uint8Array<ArrayBuffer>, type: string) {
  const bm = await createImageBitmap(new Blob([b], { type: type || 'image/jpeg' })), c = document.createElement('canvas')
  c.width = 300; c.height = Math.max(1, Math.round(bm.height / bm.width * 300)); c.getContext('2d')!.drawImage(bm, 0, 0, 300, c.height); bm.close()
  const u = c.toDataURL('image/jpeg', .82); c.width = c.height = 0; return u
}
export const drawing = (svg: string) => 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27')
export const img = (n: number, more: string, alt: string) => `<img data-pic="${n}"${more} alt="${esc(alt)}">`
