import { esc } from '../library/html'
import { img, drawing, line, TBAR, thumb, type Made, type Told } from './make'
import { picture, shot, shots, type Shots } from './pictures'
import { Bad, breathe, openZip, path, unescape } from './zip'
import type { Sec, Toc } from './db'

// EPUB to sections, on the device, by the live app's rules (convertEpub, uBlocks, uWalk in app.js). tests/books.py compares the two.
const parse = (t: string) => { const d = new DOMParser().parseFromString(t, 'application/xhtml+xml'); return d.getElementsByTagName('parsererror').length ? new DOMParser().parseFromString(t, 'text/html') : d }
const tidy = (s: string | null) => (s ?? '').replace(/[\uFEFF\u2060]/g, '').replace(/([\d\u2010-\u2015\u2212-])\u200B/g, '$1').replace(/\u200B([\d\u2010-\u2015\u2212-])/g, '$1').replace(/(\d)[\u2010\u2011\u2012\u2015\u2212](?=\d)/g, '$1–')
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
type Ctx = Shots & { map: Map<string, number>; css: Looks; path: string; notes: Map<Document, Set<string>>; tabs: number; drawn: number }
function look(n: Element, c: Ctx, t: string) {
  let f = ''
  for (const k of (n.getAttribute('class') || '').split(/\s+/)) if (k) f += (c.css['.' + k] || '') + (c.css[`${t}.${k}`] || '')
  const st = n.getAttribute('style'); if (st) f += looks(`.z{${st}}`, Object.create(null))['.z'] || ''
  return n.getAttribute('align') === 'center' ? f + 'c' : f
}
const kind = (n: Element) => n.getAttribute('epub:type') || n.getAttributeNS('http://www.idpf.org/2007/ops', 'type') || ''
// a footnote kept beside its number opens in the drawer, so its text is left out of the page. One that no number points to stays in the page
function isNote(n: Element, c: Ctx) {
  const id = n.getAttribute('id'), d = n.ownerDocument
  if (!id || !/(^|\s)footnote(\s|$)/.test(kind(n))) return false
  let s = c.notes.get(d)
  if (!s) { s = new Set(); for (const a of d.getElementsByTagNameNS('*', 'a')) { const h = a.getAttribute('href') || ''; if (h[0] === '#' && /noteref/.test(kind(a))) s.add(unescape(h.slice(1))) } c.notes.set(d, s) }
  return s.has(id)
}
const MATH = /^(math|semantics|mrow|mi|mn|mo|ms|mtext|mspace|mfrac|msqrt|mroot|mstyle|merror|mpadded|mphantom|menclose|mfenced|msub|msup|msubsup|munder|mover|munderover|mmultiscripts|mprescripts|none|mtable|mtr|mtd|mlabeledtr)$/
const MAT = ['display', 'mathvariant', 'stretchy', 'open', 'close', 'separators', 'linethickness', 'columnalign', 'rowspan', 'columnspan', 'accent', 'displaystyle', 'notation', 'width']
function math(n: Node): string {
  if (n.nodeType === 3) return esc(n.nodeValue ?? '')
  if (n.nodeType !== 1) return ''
  const e = n as Element, t = e.localName.toLowerCase()
  if (/^annotation/.test(t)) return ''
  const inner = [...e.childNodes].map(math).join('')
  return MATH.test(t) ? `<${t}${MAT.map(k => { const v = e.getAttribute(k); return v ? ` ${k}="${esc(v)}"` : '' }).join('')}>${inner}</${t}>` : inner
}
const XL = 'http://www.w3.org/1999/xlink', hrefOf = (x: Element) => x.getAttribute('href') || x.getAttributeNS(XL, 'href')
async function svg(n: Element, c: Ctx) {
  const ims = [...n.getElementsByTagNameNS('*', 'image')]
  if (ims.length === 1 && ![...n.getElementsByTagName('*')].some(e => /^(path|rect|circle|ellipse|line|poly|text|use)/.test(e.localName))) return picture(c, c.path, hrefOf(ims[0]), '')
  const q = n.cloneNode(true) as Element
  for (const e of [...q.getElementsByTagNameNS('*', 'script'), ...q.getElementsByTagNameNS('*', 'foreignObject')]) e.remove()
  for (const im of q.getElementsByTagNameNS('*', 'image')) { // a drawing in an <img> can't fetch its pictures, so they go inside it
    const h = hrefOf(im), x = h && !/^data:/.test(h) ? await shot(c, c.path, h) : null, p = x && c.pics[x.n]
    if (p) { im.removeAttributeNS(XL, 'href'); im.setAttribute('href', typeof p === 'string' ? p : await new Promise<string>((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result)); f.onerror = no; f.readAsDataURL(p) })) }
  }
  const vb = (q.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number), px = (v: string | null) => /^[\d.]+(px)?$/.test(v || '') ? parseFloat(v!) : 0, w = px(q.getAttribute('width')) || vb[2] || 0, h = px(q.getAttribute('height')) || vb[3] || 0
  if (w && h) { q.setAttribute('width', String(w)); q.setAttribute('height', String(h)); if (vb.length !== 4) q.setAttribute('viewBox', `0 0 ${w} ${h}`) }
  c.pics.push(drawing(new XMLSerializer().serializeToString(q))); c.drawn++
  const at = w && h ? ` width="${Math.round(w)}" height="${Math.round(h)}"` : ''
  return img(c.pics.length - 1, ` class="${w >= 60 ? 'udraw' : 'uico'}"${at}`, n.getAttribute('aria-label') || n.getElementsByTagNameNS('*', 'title')[0]?.textContent || 'Drawing')
}
async function walk(n: Node, c: Ctx): Promise<string> {
  if (n.nodeType === 3) return esc(tidy(n.nodeValue))
  if (n.nodeType !== 1) return ''
  const e = n as Element, t = e.localName.toLowerCase()
  if (SKIP.has(t) || (t === 'aside' && isNote(e, c))) return ''
  if (t === 'svg') return svg(e, c)
  if (t === 'math') return math(e)
  if (t === 'img') return picture(c, c.path, e.getAttribute('src'), e.getAttribute('alt'))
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
    const [f, frag] = href.split('#'), si = c.map.get(f ? path(c.path, f) : c.path), ref = /noteref/.test(kind(e))
    if (si === undefined) return inner
    if (ref && !f && frag) {
      const fn = e.ownerDocument.getElementById(unescape(frag))
      if (fn && fn !== e && fn.localName === 'aside' && isNote(fn, c)) {
        let h = ''; for (const x of [...fn.childNodes]) h += await walk(x, c)
        return `<sup><a class="ufn"${idA} data-h="${esc(h.replace(/<a[^>]*data-sec[^>]*>\s*[\u21A9\u21B5\u2191\uFE0E\uFE0F]+\s*<\/a>/g, '').replace(/^\s*<p>|<\/p>\s*$/g, ''))}">${inner}</a></sup>`
      }
    }
    const a = `<a${idA} data-sec="${si}"${frag ? ` data-id="${esc(unescape(frag))}"` : ''}>${inner}</a>`
    return ref ? `<sup>${a}</sup>` : a
  }
  if (t === 'table') { c.tabs++; return `<div class="utbl"><div class="utw"><table${idA}>${inner}</table></div>${TBAR}</div>` }
  const lk = look(e, c, t), some = !/^\s*$/.test(inner), grid = /^(table|tr|thead|tbody|ul|ol|dl|figure)$/.test(t)
  if (/i/.test(lk) && !/^(em|i|cite)$/.test(t) && some && !grid) inner = `<em>${inner}</em>`
  if (/b/.test(lk) && !/^(h\d|strong|b|th)$/.test(t) && some && !grid) inner = `<strong>${inner}</strong>`
  if (/s/.test(lk) && some) inner = `<span class="usc">${inner}</span>`
  if (KEPT.has(t)) {
    const cl = /^(p|h\d|td|th|figcaption|blockquote|li|figure|caption)$/.test(t) ? /c/.test(lk) ? ' class="uctr"' : /r/.test(lk) ? ' class="urgt"' : '' : ''
    const num = (k: string, rx: RegExp) => { const v = e.getAttribute(k) || ''; return rx.test(v) ? ` ${k}="${v}"` : '' }
    return `<${t}${idA}${cl}${t === 'ol' ? num('start', /^\d+$/) + num('type', /^[1aAiI]$/) : ''}${t === 'td' || t === 'th' ? num('colspan', /^\d+$/) + num('rowspan', /^\d+$/) : ''}>${inner}</${t}>`
  }
  return id && t === 'span' ? `<span${idA}>${inner}</span>` : inner
}
async function blocks(n: Element, c: Ctx, out: string[]) {
  let buf = ''
  const flush = () => { if (buf.replace(/<[^>]+>|&nbsp;|\s/g, '')) out.push(`<p>${buf.trim()}</p>`); else if (/<img|<math/.test(buf)) out.push(buf); buf = '' }
  for (const x of [...n.childNodes]) {
    if (x.nodeType === 3) { buf += esc(tidy(x.nodeValue)); continue }
    if (x.nodeType !== 1) continue
    const e = x as Element, t = e.localName.toLowerCase()
    if (SKIP.has(t) || (t === 'aside' && isNote(e, c))) continue
    if (BOX.has(t)) { flush(); const id = e.getAttribute('id'); if (id) out.push(`<span id="${esc(id)}"></span>`); await blocks(e, c, out); continue }
    if (INL.has(t)) { buf += await walk(e, c); continue }
    flush(); const h = await walk(e, c); if (h) out.push(h)
    await breathe()
  }
  flush()
}
const id = (s?: string) => s ? unescape(s) : ''
export async function epub(buf: ArrayBuffer, told: Told): Promise<Made> {
  const z = await openZip(buf)
  if (/CipherReference[^>]*URI="[^"]+\.x?html?"/i.test(await z.text('META-INF/encryption.xml'))) throw new Bad('locked')
  const opf = /full-path="([^"]+)"/.exec(await z.text('META-INF/container.xml'))?.[1]
  if (!opf) throw new Bad('not')
  const doc = new DOMParser().parseFromString(await z.text(opf), 'application/xml'), tags = (t: string) => [...doc.getElementsByTagNameNS('*', t)], items = tags('item'), by = new Map(items.map(i => [i.getAttribute('id'), i]))
  const spine = tags('itemref').map(r => by.get(r.getAttribute('idref'))).filter(x => !!x), at = (x: Element) => path(opf, x.getAttribute('href') ?? ''), mt = (x: Element) => x.getAttribute('media-type') || ''
  const named = tags('meta').find(x => x.getAttribute('name') === 'cover')?.getAttribute('content')
  let cv = items.find(i => /(^|\s)cover-image(\s|$)/.test(i.getAttribute('properties') || '')) ?? (named ? items.find(i => i.getAttribute('id') === named) : undefined), cover: string | null = null
  if (!cv || !/^image\//.test(mt(cv))) cv = items.find(i => /^image\//.test(mt(i)) && /cover/i.test((i.getAttribute('id') || '') + (i.getAttribute('href') || '')))
  if (cv) try { const b = await z.get(at(cv)); if (b) cover = await thumb(b, mt(cv)) } catch { /* a cover is made from the title */ }
  const c: Ctx = { ...shots(z), map: new Map(spine.map((x, i) => [at(x), i])), css: Object.create(null), path: '', notes: new Map(), tabs: 0, drawn: 0 }, secs: Sec[] = []
  for (const x of items) if (/css/.test(mt(x))) try { looks(await z.text(at(x)), c.css) } catch { /* the book without that style sheet */ }
  let hurt = 0, gone = 0
  for (const x of spine) {
    let s: Sec = { t: '', html: null }
    c.path = at(x)
    try {
      const b = await z.get(c.path)
      if (!b) gone++
      else if (/xml|html/.test(mt(x))) {
        const raw = new TextDecoder().decode(b), d = parse(raw), body = d.getElementsByTagNameNS('*', 'body')[0] || d.documentElement, out: string[] = []
        if (/<style/i.test(raw.slice(0, 20000))) for (const y of d.getElementsByTagNameNS('*', 'style')) looks(y.textContent ?? '', c.css)
        await blocks(body, c, out)
        const html = out.join('')
        if (line(body.textContent) || /<img/.test(html)) s = { t: line(body.querySelector('h1,h2,h3')?.textContent), html }
      }
    } catch (e) { if (!(e instanceof Bad)) gone++; else if (e.why === 'big') throw e; else hurt++ }
    secs.push(s); told(secs.length, spine.length); await breathe()
  }
  if (hurt) throw new Bad('text', hurt, spine.length)
  if (!secs.some(s => s.html !== null)) throw new Bad(gone ? 'cut' : 'empty')
  let toc: Toc = []
  const add = (base: string, a: string, t: string | null, lvl: number) => { const [f, frag] = a.split('#'); toc.push({ t: line(t), sec: c.map.get(f ? path(base, f) : base) ?? -1, id: id(frag), lvl }) }
  const nav = items.find(i => /(^|\s)nav(\s|$)/.test(i.getAttribute('properties') || ''))
  if (nav) try {
    const np = at(nav), navs = [...parse(await z.text(np)).getElementsByTagNameNS('*', 'nav')], nv = navs.find(n => /toc/.test(kind(n))) || navs[0]
    const rec = (ol: Element, lvl: number) => { for (const li of ol.children) { if (li.localName !== 'li') continue; const a = [...li.children].find(x => /^(a|span)$/.test(x.localName)), sub = [...li.children].find(x => x.localName === 'ol'); if (a) add(np, a.getAttribute('href') || '', a.textContent, lvl); if (sub) rec(sub, lvl + 1) } }
    const ol = nv && [...nv.children].find(x => x.localName === 'ol'); if (ol) rec(ol, 0)
  } catch { /* the older list, or the sections themselves */ }
  const ncx = toc.length ? null : items.find(i => mt(i) === 'application/x-dtbncx+xml')
  if (ncx) try {
    const np = at(ncx), nm = new DOMParser().parseFromString(await z.text(np), 'application/xml').getElementsByTagNameNS('*', 'navMap')[0]
    const rec = (el: Element, lvl: number) => { for (const p of el.children) { if (p.localName !== 'navPoint') continue; const lab = p.getElementsByTagNameNS('*', 'text')[0], ct = [...p.children].find(x => x.localName === 'content'); if (lab && ct) add(np, ct.getAttribute('src') || '', lab.textContent, lvl); rec(p, lvl + 1) } }
    if (nm) rec(nm, 0)
  } catch { /* the sections themselves */ }
  toc = toc.filter(x => x.t && secs[x.sec]?.html != null)
  if (!toc.length) toc = secs.flatMap((s, i) => s.html === null ? [] : [{ t: s.t || `Section ${i + 1}`, sec: i, id: '', lvl: 0 }])
  secs.forEach((s, i) => { const e = toc.find(x => x.sec === i && !x.id) || toc.find(x => x.sec === i); if (e) s.t = e.t; else if (!s.t && s.html !== null) s.t = line(s.html.replace(/<[^>]*>/g, '')).length < 20 && /<img/.test(s.html) ? 'Cover' : `Section ${i + 1}` })
  const txt = (t: string) => (tags(t)[0]?.textContent || '').trim()
  return { title: txt('title'), author: txt('creator'), cover, secs, toc, pics: c.pics, npic: [...c.had.values()].filter(Boolean).length + c.drawn, ntab: c.tabs, flaw: { pics: c.bad, gone } }
}
