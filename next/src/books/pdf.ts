import { V3 } from '../lib/data'
import { esc } from '../library/html'
import { line, table, type Made, type Told } from './make'
import { counted, hurt } from './pdfcheck'
import { Bad, breathe } from './zip'
import type { Pic, Sec, Toc } from './db'

// PDF: the pages are drawn by pdf.js (the live app's copy, Apache 2.0), and their words, headings, tables and pictures are put in order as text, by the live app's rules (convertPdf in app.js)
type M6 = number[]
type View = { width: number; height: number; transform: M6 }
type Store = { get: (id: string, f: (v: unknown) => void) => void; has: (id: string) => boolean }
type Item = { str?: string; transform: M6; width: number; height: number; fontName: string }
type PageProxy = { ref: unknown; getViewport: (o: { scale: number }) => View; getOperatorList: () => Promise<{ fnArray: number[]; argsArray: unknown[][] }>; getTextContent: () => Promise<{ items: Item[] }>; render: (o: object) => { promise: Promise<void>; cancel: () => void }; commonObjs: Store & { get: (id: string) => { name?: string; bold?: boolean; black?: boolean; italic?: boolean } }; objs: Store; cleanup: () => void }
type Out = { title?: string; dest?: string | unknown[] | null; items?: Out[] }
export type Doc = { numPages: number; getPage: (n: number) => Promise<PageProxy>; getMetadata: () => Promise<{ info?: { Title?: string; Author?: string } }>; getOutline: () => Promise<Out[] | null>; getDestination: (d: string) => Promise<unknown[] | null>; getPageIndex: (r: unknown) => Promise<number>; loadingTask: { destroy: () => Promise<void> } }
type Lib = { GlobalWorkerOptions: { workerSrc: string }; OPS: Record<string, number>; getDocument: (o: object) => { promise: Promise<Doc>; onPassword: unknown; destroy: () => Promise<void> } }

const DIR = V3 + 'data/pdfjs/'
let lib: Promise<Lib> | null = null
export class NoReader extends Error {} // pdf.js itself couldn't be fetched
const reader = () => lib ??= (import(/* @vite-ignore */ DIR + 'pdf.min.mjs') as Promise<Lib>).then(m => { m.GlobalWorkerOptions.workerSrc = DIR + 'pdf.worker.min.mjs'; return m }, () => { lib = null; throw new NoReader('no PDF reader') })
export async function openPdf(b: Blob): Promise<Doc> {
  const m = await reader(), t = m.getDocument({ data: new Uint8Array(await b.arrayBuffer()), cMapUrl: DIR + 'cmaps/', cMapPacked: true, standardFontDataUrl: DIR + 'fonts/', wasmUrl: DIR + 'wasm/', useWorkerFetch: false, useSystemFonts: false, enableXfa: false, isEvalSupported: false }); let locked = false
  t.onPassword = () => { locked = true; void t.destroy() }
  try { return await t.promise } catch (e) {
    const n = (e as Error)?.name
    if (locked || n === 'PasswordException') throw new Bad('password')
    throw n === 'InvalidPDFException' ? new Bad('cut') : e
  }
}

const mul = (a: M6, b: M6) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]]
// where the pictures of a page are, in page points; strips of one picture are joined
type Box = [number, number, number, number]
function boxes(ops: { fnArray: number[]; argsArray: unknown[][] }, O: Record<string, number>, vt: M6, W: number, H: number) {
  const st: M6[] = [], out: Box[] = []; let m = vt.slice()
  for (let i = 0; i < ops.fnArray.length; i++) {
    const f = ops.fnArray[i], a = ops.argsArray[i]
    if (f === O.save) st.push(m)
    else if (f === O.restore || f === O.paintFormXObjectEnd) m = st.pop() ?? m
    else if (f === O.transform) m = mul(m, a as M6)
    else if (f === O.paintFormXObjectBegin) { st.push(m); if (a?.[0]) m = mul(m, a[0] as M6) }
    else if (f === O.paintImageXObject || f === O.paintInlineImageXObject || f === O.paintImageXObjectRepeat) {
      const xs = [m[4], m[4] + m[0], m[4] + m[2], m[4] + m[0] + m[2]], ys = [m[5], m[5] + m[1], m[5] + m[3], m[5] + m[1] + m[3]], b: Box = [Math.max(0, Math.min(...xs)), Math.max(0, Math.min(...ys)), Math.min(W, Math.max(...xs)), Math.min(H, Math.max(...ys))]
      if (b[2] - b[0] > 3 && b[3] - b[1] > 3) out.push(b)
    }
  }
  for (let k = 0; k < out.length; k++) for (let j = k + 1; j < out.length; j++) { const p = out[k], q = out[j]; if (p[0] <= q[2] + 2 && q[0] <= p[2] + 2 && p[1] <= q[3] + 2 && q[1] <= p[3] + 2) { out[k] = [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])]; out.splice(j, 1); j = k } }
  return out.filter(b => b[2] - b[0] > 36 && b[3] - b[1] > 30)
}
// the words of one page as lines
type Font = { b: boolean; i: boolean }
type Word = { x0: number; x1: number; y: number; t: string; s: number; f: Font; sp?: boolean }
type Line = { x0: number; x1: number; y: number; s: number; w: Word[]; mt: number; sp: boolean; pi?: number }
function lines(items: Item[], vt: M6, font: (id: string) => Font) {
  const L: Line[] = []; let cur: Line | null = null
  for (const it of items) {
    if (it.str == null) continue
    const m = mul(vt, it.transform), sz = Math.hypot(m[2], m[3]) || it.height || 10
    if (Math.abs(m[1]) > Math.abs(m[0]) * .3) continue
    if (!it.str.trim()) { if (cur && it.str) cur.sp = true; continue }
    const w: Word = { x0: m[4], x1: m[4] + it.width, y: m[5], t: it.str, s: sz, f: font(it.fontName) }
    if (cur && Math.abs(w.y - cur.y) < Math.max(sz, cur.s) * .55 && w.x0 >= cur.x1 - Math.max(sz, cur.s) * .6) {
      w.sp = cur.sp || w.x0 - cur.x1 > sz * .16 || /\s$/.test(cur.w[cur.w.length - 1].t) || /^\s/.test(w.t)
      cur.w.push(w); cur.x1 = Math.max(cur.x1, w.x1); if (w.t.length > cur.mt) { cur.mt = w.t.length; cur.s = sz; cur.y = w.y } cur.sp = false
    } else { cur = { x0: w.x0, x1: w.x1, y: w.y, s: sz, w: [w], mt: w.t.length, sp: false }; L.push(cur) }
  }
  return L
}
const said = (l: Line) => line(l.w.map((w, i) => (i && w.sp ? ' ' : '') + w.t.trim()).join(''))
function html(l: { s: number; y: number; w: Word[] }, noB = false) {
  let o = ''
  l.w.forEach((w, i) => { let t = esc(w.t.trim()); if (/^\d{1,3}$/.test(t) && w.s < l.s * .8 && w.y < l.y - l.s * .15) t = `<sup>${t}</sup>`; else { if (w.f.i) t = `<em>${t}</em>`; if (w.f.b && !noB) t = `<strong>${t}</strong>` } o += (i && w.sp ? ' ' : '') + t })
  return o.replace(/<\/em>( ?)<em>/g, '$1').replace(/<\/strong>( ?)<strong>/g, '$1')
}
// rows of short cells that line up in columns are a table
type Col = { x0: number; x1: number; w: Word[] }
type RowT = { y: number; s: number; cells: Col[]; li: number[]; at?: number[] }
type Tab = { li: Set<number>; y: number; rows: string[][] }
function tables(L: Line[], W: number): Tab[] {
  const rows: RowT[] = []
  L.forEach((l, i) => {
    const cells: Col[] = []; let c: Col | null = null
    for (const w of l.w) if (!c || w.x0 - c.x1 > Math.max(w.s, l.s) * 1.1) { c = { x0: w.x0, x1: w.x1, w: [w] }; cells.push(c) } else { c.w.push(w); c.x1 = Math.max(c.x1, w.x1) }
    const r = rows.find(r => Math.abs(r.y - l.y) < l.s * .5 && i - r.li[r.li.length - 1] < 12)
    if (r) { r.cells = r.cells.concat(cells); r.li.push(i) } else rows.push({ y: l.y, s: l.s, cells, li: [i] })
  })
  rows.forEach(r => r.cells.sort((a, b) => a.x0 - b.x0)); rows.sort((a, b) => a.y - b.y)
  const out: Tab[] = []; let i = 0
  while (i < rows.length) {
    if (rows[i].cells.length < 2) { i++; continue }
    const cols = rows[i].cells.map(c => [c.x0, c.x1]), T = [rows[i]]; let j = i + 1, multi = 1
    const fit = (c: Col) => { let b = -1, bo = -1e9; cols.forEach((q, k) => { const v = Math.abs(q[0] - c.x0) < 5 ? 1e6 : Math.min(q[1], c.x1) - Math.max(q[0], c.x0); if (v > bo) { bo = v; b = k } }); return bo > 0 ? b : -1 }
    while (j < rows.length) {
      const r = rows[j]
      if (r.y - T[T.length - 1].y > r.s * 3.4) break
      const at = r.cells.map(fit)
      if (at.some(k => k < 0) || new Set(at).size !== at.length) break
      if (r.cells.length === 1 && at[0] === 0 && r.cells[0].x1 > cols[1][0] - 4) break
      r.at = at; at.forEach((k, q) => { cols[k][0] = Math.min(cols[k][0], r.cells[q].x0); cols[k][1] = Math.max(cols[k][1], r.cells[q].x1) })
      if (r.cells.length > 1) multi++
      T.push(r); j++
    }
    while (T.length && T[T.length - 1].cells.length < 2 && T[T.length - 1].at?.[0] === 0) T.pop()
    const wide = cols.filter(q => q[1] - q[0] > W * .33).length, ln = T.flatMap(r => r.cells.map(c => c.w.map(w => w.t).join(' ').length)), avg = ln.reduce((a, b) => a + b, 0) / ln.length
    const gap = cols.every((q, k) => !k || q[0] > cols[k - 1][1] - 2), bul = T.every(r => r.cells.length === 2 && /^([\u2022\u25CF\u25E6\u25AA\u2013*-]|\(?\w{1,3}[.)])$/.test(r.cells[0].w.map(w => w.t).join('').trim()))
    if (multi >= 3 && gap && !bul && !(cols.length === 2 && wide === 2) && !(avg > 60 && cols.length < 4)) {
      T[0].at = T[0].cells.map((_, k) => k); const R: { y: number; c: (string | null)[] }[] = []
      for (const r of T) {
        const cells: (string | null)[] = cols.map(() => null), pv = R[R.length - 1]; r.cells.forEach((c, q) => { cells[r.at![q]] = html({ s: r.s, y: r.y, w: c.w }) })
        if (pv && !cells[0] && r.y - pv.y < r.s * 1.6) { cells.forEach((h, k) => { if (h) pv.c[k] = (pv.c[k] ? pv.c[k] + ' ' : '') + h }); pv.y = r.y } else R.push({ y: r.y, c: cells })
      }
      if (R.length > 1) { out.push({ li: new Set(T.flatMap(r => r.li)), y: T[0].y, rows: R.map(r => r.c.map(h => h || '')) }); i = j; continue }
    }
    i++
  }
  return out
}

type Page = { r: number; L: Line[]; pics: { b: Box; h: string }[]; W: number; H: number; bad?: boolean; scan?: boolean; lo?: number; hi?: number }
type Block = { h: string; y: number; x: number; x1: number; mk?: boolean; hd?: string; ly?: number; s?: number; t?: string; li?: boolean }
type Open = { h: string; t: string; l: Line; out: Block[]; at: number; y0: number; x0: number; x1: number; left: number; wmax: number; li: boolean; pj: number; pg: boolean }
const JUNK = /^(\(anonymous\)|untitled|microsoft word|.*\.(docx?|pdf|indd|qxd|tmp)$)/i

export async function pdf(blob: Blob, name: string, told: Told): Promise<Made> {
  const m = await reader(), doc = await openPdf(blob)
  try { return await convert(m, doc, blob, name, told) } finally { await doc.loadingTask.destroy().catch(() => {}) }
}
async function convert(m: Lib, doc: Doc, blob: Blob, name: string, told: Told): Promise<Made> {
  const n = doc.numPages, P: Page[] = [], sizes: Record<number, number> = {}, hit = await hurt(blob).catch(() => ({ words: 0, stray: 0, pics: 0 })), O = m.OPS, pics: Pic[] = []
  let lost = 0, nopic = 0, ntab = 0, cover: string | null = null, meta: { Title?: string; Author?: string } = {}
  try { meta = (await doc.getMetadata()).info ?? {} } catch { /* the file's name is the title */ }
  for (let k = 1; k <= n; k++) {
    let pg: PageProxy
    try { pg = await doc.getPage(k) } catch { const q = P[P.length - 1]; P.push({ r: q?.r ?? .707, L: [], pics: [], W: q?.W ?? 420, H: q?.H ?? 595, bad: true }); lost++; told(k, n); continue }
    const vp = pg.getViewport({ scale: 1 }), W = vp.width, H = vp.height, page: Page = { r: W / H, L: [], pics: [], W, H }
    try {
      let ops, items: Item[]
      // pdf.js puts an empty page, without a place in the file, for a broken first page
      try { ops = await pg.getOperatorList(); items = (await pg.getTextContent()).items; if (!pg.ref && !ops.fnArray.length) throw new Error('no page') } catch (e) { page.bad = true; lost++; throw e }
      // a picture that can't be opened comes back empty; on a page with nothing else, the page is lost
      let no = 0, yes = 0
      for (let i = 0; i < ops.fnArray.length; i++) if (ops.fnArray[i] === O.paintImageXObject) {
        const id = String(ops.argsArray[i][0]), at: Store = id.startsWith('g_') ? pg.commonObjs : pg.objs; let tm = 0
        const v = await Promise.race([new Promise(r => at.get(id, r)), new Promise(r => { tm = window.setTimeout(() => r(1), 4000) })]); clearTimeout(tm)
        if (v) yes++; else { no++; ops.fnArray[i] = 0 }
      }
      if (no && !yes && !items.some(x => (x.str ?? '').trim()) && !ops.fnArray.includes(O.constructPath)) { page.bad = true; lost++ } else nopic += no
      const fc: Record<string, Font> = {}
      page.L = lines(items, vp.transform, id => {
        if (fc[id]) return fc[id]
        let o: { name?: string; bold?: boolean; black?: boolean; italic?: boolean } = {}; try { if (pg.commonObjs.has(id)) o = pg.commonObjs.get(id) } catch { /* a plain font */ }
        const nm = o.name ?? ''; return fc[id] = { b: !!(o.bold || o.black) || /bold|black|heavy|semibold|demi/i.test(nm), i: !!o.italic || /ital|obliq/i.test(nm) }
      })
      let has = 0; for (const l of page.L) { const q = Math.round(l.s * 2) / 2, c = said(l).length; sizes[q] = (sizes[q] ?? 0) + c; has += c }
      const box = boxes(ops, O, vp.transform, W, H).filter(b => { const big = (b[2] - b[0]) * (b[3] - b[1]) > W * H * .8; if (big && has < 40) page.scan = true; return !big })
      if (box.length || k === 1) {
        const sc = Math.min(3, Math.max(1.5, 1100 / W)), v2 = pg.getViewport({ scale: sc }), cv = document.createElement('canvas'); cv.width = Math.ceil(v2.width); cv.height = Math.ceil(v2.height)
        await pg.render({ canvas: cv, canvasContext: cv.getContext('2d'), viewport: v2, background: '#fff' }).promise
        const crop = (b: Box, most: number) => { const w = (b[2] - b[0]) * sc, h = (b[3] - b[1]) * sc, z = Math.min(1, most / w), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * z)); c.height = Math.max(1, Math.round(h * z)); const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(cv, b[0] * sc, b[1] * sc, w, h, 0, 0, c.width, c.height); return c }
        if (k === 1) cover = crop([0, 0, W, H], 300).toDataURL('image/jpeg', .8)
        for (const b of box.slice(0, 12)) {
          const c = crop(b, 1100), f = await new Promise<Blob | null>(r => c.toBlob(r, 'image/jpeg', .82)); if (!f) continue
          pics.push(f); page.pics.push({ b, h: `<figure><img data-pic="${pics.length - 1}" width="${c.width}" height="${c.height}" alt="Picture from page ${k}"></figure>` }); c.width = c.height = 0
        }
        cv.width = cv.height = 0
      }
    } catch { /* what could be read of the page stays */ }
    P.push(page); try { pg.cleanup() } catch { /* still in use */ } told(k, n); await breathe()
  }
  if (lost === n) throw new Bad('text', n, n)
  let of = n
  if (lost) { of = Math.max(n, await counted(blob)); if (of > n) lost += of - n; else if (P[n - 1].bad) of = 0 }

  const body = +(Object.keys(sizes).sort((a, b) => sizes[+b] - sizes[+a])[0] || 11), scan = P.filter(p => p.L.length < 2).length > n * .6
  // running heads, footers and page numbers: the same words near the edge of many pages
  const edge: Record<string, number> = Object.create(null), key = (t: string) => t.replace(/\d+/g, '#').toLowerCase(), lo = (p: Page) => p.lo ??= Math.max(0, ...p.L.map(l => l.y)), hi = (p: Page) => p.hi ??= Math.min(1e9, ...p.L.map(l => l.y))
  const near = (p: Page, l: Line) => l.y < p.H * .09 || l.y > p.H * .92 || (l.y > p.H * .8 && l.y > lo(p) - 2) || (l.y < p.H * .16 && l.y < hi(p) + 2)
  for (const p of P) for (const k of new Set(p.L.filter(l => near(p, l)).map(l => key(said(l))))) edge[k] = (edge[k] ?? 0) + 1
  const off: Record<string, number> = {}, ends = (t: string) => { const q = /^(\d{1,4})\b(?!\.\d)|\b(\d{1,4})$/.exec(t.trim()); return q ? +(q[1] || q[2]) : null }
  P.forEach((p, i) => { for (const l of p.L) if (near(p, l)) { const e = ends(said(l)); if (e !== null) off[e - i] = (off[e - i] ?? 0) + 1 } })
  const best = Object.keys(off).sort((a, b) => off[b] - off[a])[0], sure = best !== undefined && off[best] >= Math.max(3, n * .3)
  const drop = (p: Page, i: number, l: Line) => { if (!near(p, l)) return false; const t = said(l); return (sure && ends(t) === i + +best) || /^[\s\-\u2013|]*(?:page\s*)?(?:\d{1,4}|[ivxlc]{1,6})(?:\s*(?:of|\/)\s*\d+)?[\s\-\u2013|]*$/i.test(t) || (n > 3 && edge[key(t)] >= Math.max(3, n * .25)) }
  let ol: { t: string; p: number; lvl: number }[] = []
  const go = async (list: Out[] | null | undefined, lvl: number): Promise<void> => {
    for (const x of list ?? []) {
      let d = x.dest
      try { if (typeof d === 'string') d = await doc.getDestination(d); if (d && d[0] != null) { const p = typeof d[0] === 'number' ? d[0] : await doc.getPageIndex(d[0]); if (p >= 0 && p < n && (x.title ?? '').trim()) ol.push({ t: line(x.title), p, lvl }) } } catch { /* a line that leads nowhere */ }
      if (lvl < 3 && ol.length < 3000) await go(x.items, lvl + 1)
    }
  }
  try { await go(await doc.getOutline(), 0) } catch { /* no contents list */ }
  const nk = (t: string) => t.toLowerCase().replace(/^[\s\dA-Z.]*\d[.\s)]*/i, '').replace(/[^a-z\u00C0-\uFFFF0-9]+/g, ''), heads = new Set<string>()
  for (const x of ol) { const k = nk(x.t) || x.t; if (k.length > 2) heads.add(x.p + '|' + k) }

  const blocks: Block[][] = P.map(() => []); let open: Open | null = null, lead = body * 1.25
  { const g: Record<string, number> = {}; for (const p of P) p.L.forEach((l, i) => { const q = p.L[i + 1]; if (q && Math.abs(l.s - body) < 1 && q.y > l.y && q.y - l.y < body * 2.4) { const d = Math.round((q.y - l.y) * 2) / 2; g[d] = (g[d] ?? 0) + 1 } }); lead = +(Object.keys(g).sort((a, b) => g[b] - g[a])[0] || lead) }
  const shut = () => { const o = open; open = null; const h = o?.h.trim(); if (o && h) o.out.splice(o.at, 0, { y: o.y0, x: o.x0, x1: o.x1, h: o.li ? `<li>${h}</li>` : `<p>${h}</p>`, li: o.li, t: o.t }) }
  for (let pi = 0; pi < P.length; pi++) {
    const p = P[pi], out = blocks[pi], L = p.L.filter(l => !drop(p, pi, l) && !p.pics.some(q => l.x0 >= q.b[0] - 1 && l.x1 <= q.b[2] + 1 && l.y - l.s * .5 >= q.b[1] && l.y - l.s * .3 <= q.b[3]))
    let T: Tab[] = []; try { T = tables(L, p.W) } catch { /* as lines */ }
    const inT = (i: number) => T.find(t => t.li.has(i)), done = new Set<Tab>(); let mark = `<span class="upg" id="p${pi + 1}"></span>`
    await breathe()
    if (open) {
      const o: Open = open, l0 = L.length && !inT(0) ? L[0] : null
      if (l0 && Math.abs(l0.s - o.l.s) < 1 && !/[.!?:;\u201D"')]$/.test(o.t) && /^[a-z(,\u201C"\d]/.test(said(l0))) { o.h += ' ' + mark; mark = ''; o.pg = true } else shut()
    }
    if (mark) out.push({ y: -1, x: 0, x1: p.W, h: mark, mk: true })
    const right = L.reduce((a, l) => Math.max(a, l.x1), 0)
    L.forEach((l, i) => {
      const tb = inT(i)
      if (tb) {
        shut()
        if (!done.has(tb)) { done.add(tb); ntab++; const rs = tb.rows, hd = rs.length > 1 && rs[0].every(h => /^<strong>.*<\/strong>$/.test(h) || !h) ? 1 : 0; out.push({ y: tb.y, x: l.x0, x1: p.W, h: table(rs.map((r, q) => r.map(h => ({ h: q < hd ? h.replace(/<\/?strong>/g, '') : h }))), hd) }) }
        return
      }
      const t = said(l)
      if (!t) return
      const b = l.w.every(w => w.f.b), named = heads.has(pi + '|' + nk(t)) || (/^(chapter|book|part) /i.test(t) && heads.has(pi + '|' + t)), w0 = l.w[0], w1 = l.w[1], sym = !!w1 && /^[nlqu\u00A7]$/.test(w0.t.trim()) && w0.f !== w1.f, bu = sym || /^([\u2022\u25CF\u25AA\u25E6\u2023\u2043\uF0B7]|[\u2013-](?=\s))\s*/.test(t), big = l.s >= body * 1.17
      const o0 = open as Open | null, pv = o0?.l, gap = pv ? l.y - pv.y : 0, nx = L[i + 1], pn = pv ? /[.!?:\u201D"')]$/.test(o0!.t) : true
      const alone = !nx || nx.y - l.y > lead * 1.25 || nx.y < l.y || Math.abs(nx.s - l.s) > .8 || !nx.w.every(w => w.f.b)
      if ((named && (l.y < p.H * .5 || !near(p, l)) && t.length < 160) || (big && t.length < 160 && /[A-Za-z\u00C0-\uFFFF]/.test(t)) || (b && t.length < 90 && !/[.,;]$/.test(t) && alone && (!pv || gap > lead * 1.15 || gap < 0 || pn) && !bu)) {
        shut()
        const lv = l.s >= body * 1.45 ? 'h2' : 'h3', q = out[out.length - 1]
        if (q && q.hd === lv && l.y - q.ly! < l.s * 1.7 && l.y > q.ly! && Math.abs(q.s! - l.s) < 1) { q.h = q.h.replace(/<\/h[23]>$/, () => ` ${html(l, true)}</${lv}>`); q.ly = l.y; q.t += ' ' + t }
        else out.push({ y: l.y - l.s, ly: l.y, x: l.x0, x1: l.x1, s: l.s, hd: lv, t, h: `<${lv}>${html(l, true)}</${lv}>` })
        return
      }
      const col = !!pv && gap < -lead
      const brk = !pv || !o0 || bu || Math.abs(pv.s - l.s) > Math.max(1, body * .12) || (gap > lead * 1.4 && !(o0.pg && pv.pi !== pi)) || (!col && !o0.li && l.x0 > o0.left + l.s * .9 && pv.x0 <= o0.left + 2 && l.x0 < o0.left + l.s * 4 && pn) || (pn && pv.x1 < (col ? pv.x1 : right) - p.W * .16 && /^[A-Z\u201C"\d(\u00C0-\u00DE]/.test(t) && pv.x1 - pv.x0 < o0.wmax * .84) || (col && pn)
      if (brk || (o0.pj !== pi && !o0.pg)) { shut(); open = { h: '', t: '', l, out, at: out.length, y0: l.y - l.s, x0: l.x0, x1: l.x1, left: l.x0, wmax: 0, li: bu, pj: pi, pg: false } }
      const o = open!; let h = sym ? html({ s: l.s, y: l.y, w: l.w.slice(1) }) : html(l)
      if (bu && !sym && !o.h) h = h.replace(/^((?:<[^>]+>)*)[\u2022\u25CF\u25AA\u25E6\u2023\u2043\uF0B7\u2013-]\s*/, '$1')
      if (o.h && /[a-z\u00DF-\u00FF]-$/.test(o.t) && /^[a-z\u00DF-\u00FF]/.test(t)) o.h = o.h.replace(/-((?:<\/[^>]+>)*)$/, '$1') + h
      else o.h += (o.h && !/ $/.test(o.h) ? /[-\u2014/]((?:<\/[^>]+>)*)$/.test(o.h) ? '' : ' ' : '') + h
      o.t = t; l.pi = pi; o.l = l; if (!o.li) o.left = Math.min(o.left, l.x0); o.wmax = Math.max(o.wmax, l.x1 - l.x0); o.pj = pi; o.pg = false
    })
    for (const q of p.pics) {
      const o = open as Open | null; let at = out.length
      if (o && o.out === out && o.y0 > q.b[1]) at = Math.min(at, o.at)
      for (let i = out.length - 1; i >= 0; i--) { const x = out[i]; if (x.mk) break; if (x.y >= q.b[1] - 2 && x.x < q.b[2] && x.x1 > q.b[0]) at = i }
      if (o && o.out === out && o.at >= at) o.at++
      out.splice(at, 0, { y: q.b[1], x: q.b[0], x1: q.b[2], h: q.h })
    }
    if (pi === P.length - 1) shut()
  }

  // sections: the file's own contents list, or ten pages at a time
  const own = (meta.Title ?? '').trim(), title = (own.length > 2 && !JUNK.test(own) ? own : name).slice(0, 160), by = (meta.Author ?? '').trim()
  let lv = 0; while (lv < 2 && new Set(ol.filter(x => x.lvl === lv).map(x => x.p)).size < 2 && ol.some(x => x.lvl > lv)) lv++
  let cuts: { p: number; t: string }[] = []
  for (const x of ol) if (x.lvl <= lv && (!cuts.length || x.p > cuts[cuts.length - 1].p)) cuts.push({ p: x.p, t: x.t })
  if (cuts.length < 2) { cuts = []; for (let i = 0; i < n; i += 10) { const z = Math.min(n, i + 10); cuts.push({ p: i, t: n <= 10 ? title : i + 1 === z ? `Page ${i + 1}` : `Pages ${i + 1}–${z}` }) } if (ol.length < 2) ol = [] } else if (cuts[0].p > 0) cuts.unshift({ p: 0, t: 'Start' })
  const MK = '(<span class="upg"[^>]*></span>)'
  const wrap = (l: Block[]) => {
    const o: (string | string[])[] = []; let ul: string[] | null = null
    for (const x of l) if (x.li) { if (!ul) { ul = []; o.push(ul) } ul.push(x.h) } else { if (!x.mk) ul = null; if (x.mk && ul) ul.push(x.h); else o.push(x.h) }
    return o.map(x => { if (typeof x === 'string') return x; const s = x.join(''), end = new RegExp(MK + '$').exec(s)?.[0] ?? ''; return `<ul>${s.replace(new RegExp(MK + '(<li>)', 'g'), '$2$1').replace(new RegExp(MK + '$'), '')}</ul>${end}` })
  }
  const sec: number[] = [], secs = cuts.map((c, i): Sec => {
    const l: Block[] = [], say = (k: number, t: string) => blocks[k].push({ h: `<p class="gone">Page ${k + 1} ${t}</p>`, y: 0, x: 0, x1: 0 })
    for (let k = c.p; k < (cuts[i + 1]?.p ?? n); k++) { sec[k] = i; if (P[k].bad) say(k, 'is damaged and can’t be read.'); else if (P[k].scan && blocks[k].length < 2) say(k, 'is a picture. Tap Pages to see it.'); l.push(...blocks[k]) }
    return { t: c.t, p0: c.p, html: wrap(l).join('') }
  })
  const toc: Toc = ol.length ? [...(cuts[0].t === 'Start' ? [{ t: 'Start', sec: 0, id: '', lvl: 0 }] : []), ...ol.map(x => ({ t: x.t, sec: sec[x.p], id: 'p' + (x.p + 1), lvl: x.lvl }))] : cuts.map((c, i) => ({ t: c.t, sec: i, id: 'p' + (c.p + 1), lvl: 0 }))
  return {
    title, author: /^\(?(anonymous|unknown|unspecified|administrator|admin|user|owner)\)?$/i.test(by) ? '' : by.slice(0, 120), cover, secs, toc, pics, npic: pics.length, ntab,
    pdf: { n, rat: P.map(p => Math.round(p.r * 1000) / 1000), scan, sec }, flaw: { pages: lost ? of ? lost : -1 : 0, of, words: hit.words + (lost ? 0 : hit.stray), pdfpics: Math.max(hit.pics, nopic) },
  }
}
