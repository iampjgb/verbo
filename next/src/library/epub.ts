import { useSyncExternalStore } from 'react'
import { V3 } from '../lib/data'
import type { Section } from './Book'
import { esc } from './html'

// Turns the EPUB files that come with the app into sections, on the device, by the live app's rules (convertEpub in app.js).
// Only for those files: a book of one's own can't be added in the trial.
export type Made = { secs: Section[]; toc: { t: string; sec: number; id: string; lvl: number }[] }

async function unzip(buf: ArrayBuffer) {
  const v = new DataView(buf), u = new Uint8Array(buf), dec = new TextDecoder(), at = new Map<string, [number, number, number]>()
  let e = buf.byteLength - 22
  while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--
  if (e < 0) throw new Error('not a zip')
  for (let n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true); n--;) {
    if (v.getUint32(p, true) !== 0x02014b50) throw new Error('damaged')
    const a = v.getUint16(p + 28, true)
    at.set(dec.decode(u.subarray(p + 46, p + 46 + a)), [v.getUint16(p + 10, true), v.getUint32(p + 20, true), v.getUint32(p + 42, true)])
    p += 46 + a + v.getUint16(p + 30, true) + v.getUint16(p + 32, true)
  }
  const get = async (name: string): Promise<Uint8Array<ArrayBuffer> | null> => {
    const x = at.get(name)
    if (!x) return null
    const s = x[2] + 30 + v.getUint16(x[2] + 26, true) + v.getUint16(x[2] + 28, true), raw = u.slice(s, s + x[1])
    return x[0] ? new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : raw
  }
  return { get, text: async (name: string) => { const b = await get(name); return b ? dec.decode(b) : '' } }
}
type Zip = Awaited<ReturnType<typeof unzip>>
function path(base: string, href: string) { const out: string[] = []; for (const x of base.split('/').slice(0, -1).concat(decodeURIComponent(href.split('#')[0]).split('/'))) if (x === '..') out.pop(); else if (x && x !== '.') out.push(x); return out.join('/') }
const parse = (t: string) => { const d = new DOMParser().parseFromString(t, 'application/xhtml+xml'); return d.getElementsByTagName('parsererror').length ? new DOMParser().parseFromString(t, 'text/html') : d }
const tidy = (s: string | null) => (s ?? '').replace(/[\uFEFF\u2060]/g, '').replace(/([\d\u2010-\u2015\u2212-])\u200B/g, '$1').replace(/\u200B([\d\u2010-\u2015\u2212-])/g, '$1').replace(/(\d)[\u2010\u2011\u2012\u2015\u2212](?=\d)/g, '$1–')
const line = (s: string | null) => (s ?? '').replace(/\s+/g, ' ').trim()
const set = (s: string) => new Set(s.split(' '))
const SKIP = set('script style head nav title meta link audio video object iframe form input button')
const KEPT = set('ruby rt rp rb p h1 h2 h3 h4 h5 h6 blockquote ul ol li em i strong b sup sub pre code dl dt dd small cite figure figcaption thead tbody tfoot tr td th caption')
const INL = set('ruby math a em i strong b sup sub small cite code span abbr q u s mark time dfn kbd var'), BOX = set('body section div article main header footer aside hgroup')

// italics, bold and centring that live only in a style sheet: class name -> i, b, s (small capitals), c (centred), r (right)
type Looks = Record<string, string>
function looks(css: string, M: Looks) {
  for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const y = m[2], f = (/font-style\s*:\s*(italic|oblique)/i.test(y) ? 'i' : '') + (/font-weight\s*:\s*(bold|[6-9]00)/i.test(y) ? 'b' : '') + (/font-variant(?:-caps)?\s*:\s*[^;]*small-caps/i.test(y) ? 's' : '') + (/text-align\s*:\s*center/i.test(y) ? 'c' : /text-align\s*:\s*right/i.test(y) ? 'r' : '')
    if (f) for (const x of m[1].split(',')) { const q = /^\s*([a-z][a-z0-9]*)?\.([\w-]+)\s*$/i.exec(x); if (q) { const k = (q[1] || '').toLowerCase() + '.' + q[2]; M[k] = (M[k] || '') + f } }
  }
  return M
}
type Ctx = { z: Zip; map: Map<string, number>; css: Looks; path: string; img: Map<string, string>; notes: Map<Document, Set<string>> }
function look(n: Element, c: Ctx, t: string) {
  let f = ''
  for (const k of (n.getAttribute('class') || '').split(/\s+/)) if (k) f += (c.css['.' + k] || '') + (c.css[`${t}.${k}`] || '')
  const st = n.getAttribute('style'); if (st) f += looks(`.z{${st}}`, {})['.z'] || ''
  return n.getAttribute('align') === 'center' ? f + 'c' : f
}
const kind = (n: Element) => n.getAttribute('epub:type') || n.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || ''
// a footnote kept beside its number opens in a small sheet, so its text is left out of the page
function isNote(n: Element, c: Ctx) {
  const id = n.getAttribute('id'), d = n.ownerDocument
  if (!id || !/(^|\s)footnote(\s|$)/.test(kind(n))) return false
  let s = c.notes.get(d)
  if (!s) { s = new Set(); for (const a of d.getElementsByTagNameNS('*', 'a')) { const h = a.getAttribute('href') || ''; if (h[0] === '#' && /noteref/.test(kind(a))) s.add(decodeURIComponent(h.slice(1))) } c.notes.set(d, s) }
  return s.has(id)
}
async function picture(c: Ctx, href: string | null, alt: string | null) {
  if (!href) return ''
  const p = path(c.path, href)
  if (!c.img.has(p)) {
    const b = await c.z.get(p), ty = /\.png$/i.test(p) ? 'png' : /\.gif$/i.test(p) ? 'gif' : /\.webp$/i.test(p) ? 'webp' : /\.jpe?g$/i.test(p) ? 'jpeg' : ''
    c.img.set(p, b && ty ? await new Promise<string>(r => { const f = new FileReader(); f.onload = () => r(String(f.result)); f.onerror = () => r(''); f.readAsDataURL(new Blob([b], { type: 'image/' + ty })) }) : '')
  }
  return c.img.get(p) ? `<img src="${c.img.get(p)}" alt="${esc(alt || '')}">` : ''
}
async function walk(n: Node, c: Ctx): Promise<string> {
  if (n.nodeType === 3) return esc(tidy(n.nodeValue))
  if (n.nodeType !== 1) return ''
  const e = n as Element, t = e.localName.toLowerCase()
  if (SKIP.has(t) || (t === 'aside' && isNote(e, c))) return ''
  if (t === 'svg') { const im = e.getElementsByTagNameNS('*', 'image')[0]; return im ? picture(c, im.getAttribute('href') || im.getAttributeNS('http://www.w3.org/1999/xlink', 'href'), '') : '' }
  if (t === 'img') return picture(c, e.getAttribute('src'), e.getAttribute('alt'))
  if (t === 'br') return '<br>'
  if (t === 'hr') return '<hr>'
  let inner = ''
  for (const x of [...e.childNodes]) inner += await walk(x, c)
  const id = e.getAttribute('id'), idA = id ? ` id="${esc(id)}"` : ''
  if (t === 'a') {
    const href = e.getAttribute('href') || ''
    if (/^https?:/i.test(href)) return `<a${idA} href="${esc(href)}">${inner}</a>`
    if (!href) return id ? `<span${idA}>${inner}</span>` : inner
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return inner
    const [file, frag] = href.split('#'), si = c.map.get(file ? path(c.path, file) : c.path), ref = /noteref/.test(kind(e))
    if (si === undefined) return inner
    if (ref && !file && frag) {
      const fn = e.ownerDocument.getElementById(decodeURIComponent(frag))
      if (fn && fn !== e && fn.localName === 'aside' && isNote(fn, c)) {
        let h = ''; for (const x of [...fn.childNodes]) h += await walk(x, c)
        return `<sup><a class="ufn"${idA} data-h="${esc(h.replace(/<a[^>]*data-sec[^>]*>\s*[\u21A9\u21B5\u2191\uFE0E\uFE0F]+\s*<\/a>/g, '').replace(/^\s*<p>|<\/p>\s*$/g, ''))}">${inner}</a></sup>`
      }
    }
    const a = `<a${idA} data-sec="${si}"${frag ? ` data-id="${esc(decodeURIComponent(frag))}"` : ''}>${inner}</a>`
    return ref ? `<sup>${a}</sup>` : a
  }
  if (t === 'table') return `<div class="utbl"><div class="utw"><table${idA}>${inner}</table></div></div>`
  const lk = look(e, c, t), full = !/^\s*$/.test(inner), grid = /^(table|tr|thead|tbody|ul|ol|dl|figure)$/.test(t)
  if (/i/.test(lk) && !/^(em|i|cite)$/.test(t) && full && !grid) inner = `<em>${inner}</em>`
  if (/b/.test(lk) && !/^(h\d|strong|b|th)$/.test(t) && full && !grid) inner = `<strong>${inner}</strong>`
  if (/s/.test(lk) && full) inner = `<span class="usc">${inner}</span>`
  if (KEPT.has(t)) {
    const cl = /^(p|h\d|td|th|figcaption|blockquote|li|figure|caption)$/.test(t) ? /c/.test(lk) ? ' class="uctr"' : /r/.test(lk) ? ' class="urgt"' : '' : ''
    const num = (k: string, rx: RegExp) => { const v = e.getAttribute(k) || ''; return rx.test(v) ? ` ${k}="${v}"` : '' }
    return `<${t}${idA}${cl}${t === 'ol' ? num('start', /^\d+$/) + num('type', /^[1aAiI]$/) : ''}${t === 'td' || t === 'th' ? num('colspan', /^\d+$/) + num('rowspan', /^\d+$/) : ''}>${inner}</${t}>`
  }
  return id && t === 'span' ? `<span${idA}>${inner}</span>` : inner
}
async function blocks(n: Element, c: Ctx, out: string[]) {
  let buf = ''
  const flush = () => { if (buf.replace(/<[^>]+>|&nbsp;|\s/g, '')) out.push(`<p>${buf.trim()}</p>`); else if (/<img/.test(buf)) out.push(buf); buf = '' }
  for (const x of [...n.childNodes]) {
    if (x.nodeType === 3) { buf += esc(tidy(x.nodeValue)); continue }
    if (x.nodeType !== 1) continue
    const e = x as Element, t = e.localName.toLowerCase()
    if (SKIP.has(t) || (t === 'aside' && isNote(e, c))) continue
    if (BOX.has(t)) { flush(); const id = e.getAttribute('id'); if (id) out.push(`<span id="${esc(id)}"></span>`); await blocks(e, c, out); flush(); continue }
    if (INL.has(t)) { buf += await walk(e, c); continue }
    flush(); const h = await walk(e, c); if (h) out.push(h)
  }
  flush()
}
async function convert(buf: ArrayBuffer): Promise<Made> {
  const z = await unzip(buf), opf = (/full-path="([^"]+)"/.exec(await z.text('META-INF/container.xml')) || [])[1]
  if (!opf) throw new Error('no package file')
  const doc = new DOMParser().parseFromString(await z.text(opf), 'application/xml'), items = [...doc.getElementsByTagNameNS('*', 'item')], by = new Map(items.map(i => [i.getAttribute('id'), i]))
  const spine = [...doc.getElementsByTagNameNS('*', 'itemref')].map(r => by.get(r.getAttribute('idref'))).filter(x => !!x), href = (x: Element) => path(opf, x.getAttribute('href')!)
  const c: Ctx = { z, map: new Map(spine.map((x, i) => [href(x), i])), css: {}, path: '', img: new Map(), notes: new Map() }, secs: Section[] = []
  for (const x of items) if (/css/.test(x.getAttribute('media-type') || '')) looks(await z.text(href(x)), c.css)
  let pause = performance.now()
  for (const x of spine) {
    c.path = href(x)
    const raw = await z.text(c.path), d = parse(raw), body = d.getElementsByTagNameNS('*', 'body')[0] || d.documentElement, out: string[] = []
    if (/<style/i.test(raw.slice(0, 20000))) for (const s of d.getElementsByTagNameNS('*', 'style')) looks(s.textContent ?? '', c.css)
    await blocks(body, c, out)
    const html = out.join(''), hd = body.querySelector('h1,h2,h3'), words = line(body.textContent)
    secs.push({ t: line(hd?.textContent ?? ''), html: words || /<img/.test(html) ? () => html : null, txt: words })
    if (performance.now() - pause > 40) { await new Promise(r => setTimeout(r, 0)); pause = performance.now() }
  }
  if (!secs.some(s => s.html)) throw new Error('empty')
  let toc: Made['toc'] = []
  const nav = items.find(i => /(^|\s)nav(\s|$)/.test(i.getAttribute('properties') || ''))
  if (nav) {
    const np = href(nav), navs = [...parse(await z.text(np)).getElementsByTagNameNS('*', 'nav')], nv = navs.find(n => /toc/.test(kind(n))) || navs[0]
    const rec = (ol: Element, lvl: number) => { for (const li of [...ol.children]) { if (li.localName !== 'li') continue; const a = [...li.children].find(x => /^(a|span)$/.test(x.localName)), sub = [...li.children].find(x => x.localName === 'ol'); if (a) { const [f, id] = (a.getAttribute('href') || '').split('#'); toc.push({ t: line(a.textContent), sec: c.map.get(f ? path(np, f) : np) ?? -1, id: id ? decodeURIComponent(id) : '', lvl }) } if (sub) rec(sub, lvl + 1) } }
    const ol = nv && [...nv.children].find(x => x.localName === 'ol'); if (ol) rec(ol, 0)
  }
  toc = toc.filter(x => secs[x.sec]?.html && x.t)
  if (!toc.length) toc = secs.flatMap((s, i) => s.html ? [{ t: s.t || `Section ${i + 1}`, sec: i, id: '', lvl: 0 }] : [])
  secs.forEach((s, i) => { const e = toc.find(x => x.sec === i && !x.id) || toc.find(x => x.sec === i); if (e) s.t = e.t; else if (!s.t) s.t = s.html && line(s.html().replace(/<[^>]*>/g, '')).length < 20 && /<img/.test(s.html()) ? 'Cover' : `Section ${i + 1}` })
  return { secs, toc }
}

// ---- the books opened so far; one stays in memory ----
let now: { file: string; made?: Made; bad?: boolean } | null = null, n = 0
const subs = new Set<() => void>()
function load(file: string) {
  const me = now = { file } as NonNullable<typeof now>
  fetch(V3 + 'data/books/' + file).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))).then(convert).then(m => { me.made = m }, () => { me.bad = true }).finally(() => { n++; subs.forEach(f => f()) })
}
export const again = (file: string) => { load(file); n++; subs.forEach(f => f()) }
export function useEpub(file: string) {
  useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => n)
  if (now?.file !== file) load(file)
  return now!
}
// a book as text, for where the Bible is cited (study/cites.ts); it does not take the place of the open one
export const once = (file: string) => fetch(V3 + 'data/books/' + file).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))).then(convert)
