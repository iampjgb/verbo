import { esc } from '../library/html'
import { bind, line, pieces, table, type Cell, type Made, type Par } from './make'
import { picture, shots } from './pictures'
import { Bad, breathe, openZip } from './zip'

// A Word file in reading order: headings, lists, tables with merged cells, pictures, links, footnotes, by the live app's rules (convertDocx in app.js)
const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
type El = Element | null | undefined
const all = (n: El, t: string) => n ? [...n.getElementsByTagNameNS('*', t)] : [], kid = (n: El, t: string) => n ? [...n.children].find(x => x.localName === t) : undefined
const at = (n: El, k: string) => n ? n.getAttributeNS(W, k) || n.getAttribute('w:' + k) || n.getAttribute(k) || '' : '', on = (pr: El, t: string) => { const e = kid(pr, t); return !!e && !/^(0|false|none|off)$/.test(at(e, 'val')) }

// Word's own formulas as MathML, the common shapes; anything else keeps its characters
function omml(n: Element): string {
  const row = (e: El): string => `<mrow>${e ? [...e.children].map(go).join('') : ''}</mrow>`
  const go = (e: Element): string => {
    const t = e.localName, k = (x: string) => row(kid(e, x))
    if (t === 'r') return (all(e, 't').map(q => q.textContent).join('').match(/\d+(?:\.\d+)?|[A-Za-z\u0370-\u03ff]|\s+|[^\sA-Za-z\d]/g) ?? []).map(q => /^\s/.test(q) ? '' : /^\d/.test(q) ? `<mn>${q}</mn>` : /^[A-Za-z\u0370-\u03ff]$/.test(q) ? `<mi>${q}</mi>` : `<mo>${esc(q)}</mo>`).join('')
    if (t === 'f') return `<mfrac>${k('num')}${k('den')}</mfrac>`
    if (t === 'sSup') return `<msup>${k('e')}${k('sup')}</msup>`
    if (t === 'sSub') return `<msub>${k('e')}${k('sub')}</msub>`
    if (t === 'sSubSup') return `<msubsup>${k('e')}${k('sub')}${k('sup')}</msubsup>`
    if (t === 'rad') return kid(e, 'deg')?.textContent ? `<mroot>${k('e')}${k('deg')}</mroot>` : `<msqrt>${k('e')}</msqrt>`
    if (t === 'd') return `<mo>(</mo>${k('e')}<mo>)</mo>`
    return /Pr$/.test(t) ? '' : row(e)
  }
  return `<math>${n.localName === 'oMathPara' ? [...n.children].filter(x => x.localName === 'oMath').map(row).join('') : row(n)}</math>`
}

type Rels = Record<string, { t: string; x: boolean }>
export async function docx(buf: ArrayBuffer, name: string): Promise<Made> {
  const z = await openZip(buf), xml = async (p: string) => { const t = await z.text(p); return t ? new DOMParser().parseFromString(t, 'application/xml') : null }, top = (d: Document | null) => d?.documentElement
  let core = ''; try { core = await z.text('docProps/core.xml') } catch { /* the file's name is the title */ }
  const un = (t = '') => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'), title = un(/<dc:title>([^<]*)</.exec(core)?.[1]).trim() || name, author = un(/<dc:creator>([^<]*)</.exec(core)?.[1])
  const doc = await xml('word/document.xml'), body = doc?.getElementsByTagNameNS('*', 'body')[0]
  if (!body) throw new Bad(doc ? 'cut' : 'not')
  if (doc.getElementsByTagName('parsererror').length) throw new Bad('cut')
  const relOf = async (p: string) => { const o: Rels = Object.create(null); for (const r of all(top(await xml(p)), 'Relationship')) o[r.getAttribute('Id') ?? ''] = { t: r.getAttribute('Target') || '', x: r.getAttribute('TargetMode') === 'External' }; return o }
  const rd = await relOf('word/_rels/document.xml.rels'), rf = await relOf('word/_rels/footnotes.xml.rels'), re = await relOf('word/_rels/endnotes.xml.rels')
  // styles: the English name Word keeps for each style ("heading 1") in any language, and list numbering set by a style
  const ST = new Map(all(top(await xml('word/styles.xml')), 'style').map(x => [at(x, 'styleId'), { n: at(kid(x, 'name'), 'val').toLowerCase(), np: kid(kid(x, 'pPr'), 'numPr'), ol: at(kid(kid(x, 'pPr'), 'outlineLvl'), 'val'), up: at(kid(x, 'basedOn'), 'val') }]))
  const nd = top(await xml('word/numbering.xml')), NA = new Map(all(nd, 'abstractNum').map(a => [at(a, 'abstractNumId'), new Map(all(a, 'lvl').map(l => [at(l, 'ilvl'), { f: at(kid(l, 'numFmt'), 'val'), s: +at(kid(l, 'start'), 'val') || 1 }]))])), NU = new Map(all(nd, 'num').map(n => [at(n, 'numId'), at(kid(n, 'abstractNumId'), 'val')]))
  const c = shots(z), notes: [string, string][] = [], count: Record<string, number> = {}

  const pic = async (n: Element, r: Rels) => {
    let o = ''; const seen = new Set<string>()
    for (const id of [...all(n, 'blip').map(x => x.getAttributeNS(R, 'embed')), ...all(n, 'imagedata').map(x => x.getAttributeNS(R, 'id'))]) {
      const x = id ? r[id] : undefined
      if (!id || !x || x.x || seen.has(id)) continue
      seen.add(id); o += await picture(c, 'word/document.xml', x.t[0] === '/' ? '/../' + x.t.slice(1) : x.t, all(n, 'docPr')[0]?.getAttribute('descr') ?? '') || '<em>[A picture in a format this reader can’t show]</em>'
    }
    return o
  }
  const run = async (r: Element, rel: Rels) => {
    const pr = kid(r, 'rPr'); let h = '', im = ''
    for (const x of r.children) {
      const t = x.localName
      if (t === 't') h += esc(x.textContent ?? '')
      else if (t === 'tab') h += ' \u2003'
      else if (t === 'br' || t === 'cr') h += at(x, 'type') === 'page' ? '' : '<br>'
      else if (t === 'noBreakHyphen') h += '\u2011'
      else if (t === 'sym') { const k = parseInt(at(x, 'char'), 16); h += k >= 0xF000 ? '\u2022' : k ? esc(String.fromCharCode(k)) : '' }
      else if (t === 'drawing' || t === 'pict' || t === 'object') im += await pic(x, rel)
      else if (t === 'AlternateContent') im += await pic(kid(x, 'Choice') ?? x, rel)
      else if (t === 'footnoteReference' || t === 'endnoteReference') { const n = notes.push([t.slice(0, -9), at(x, 'id')]); h += `<sup><a data-sec="@@N@@" data-id="xn${n}" id="xr${n}">${n}</a></sup>` }
    }
    if (h && pr) {
      const v = at(kid(pr, 'vertAlign'), 'val')
      if (on(pr, 'b')) h = `<strong>${h}</strong>`
      if (on(pr, 'i')) h = `<em>${h}</em>`
      if (on(pr, 'smallCaps')) h = `<span class="usc">${h}</span>`
      if (v === 'superscript' && !h.includes('<sup>')) h = `<sup>${h}</sup>`
      if (v === 'subscript') h = `<sub>${h}</sub>`
      if (on(pr, 'vanish')) h = ''
    }
    return h + im
  }
  const words = async (p: Element, rel: Rels): Promise<string> => {
    let h = ''
    for (const x of p.children) {
      const t = x.localName
      if (t === 'r') h += await run(x, rel)
      else if (t === 'hyperlink') { const i = await words(x, rel), r = rel[x.getAttributeNS(R, 'id') ?? '']; h += r?.x && /^https?:/i.test(r.t) ? `<a href="${esc(r.t)}">${i}</a>` : i }
      else if (t === 'oMath' || t === 'oMathPara') h += omml(x)
      else if (/^(ins|smartTag|sdt|sdtContent|fldSimple|moveTo|dir|bdo)$/.test(t)) h += await words(x, rel)
    }
    return h.replace(/<\/strong><strong>|<\/em><em>/g, '')
  }
  const style = (p: Element) => {
    const o = { l: 0, np: undefined as El, q: false, toc: false }; let id = at(kid(kid(p, 'pPr'), 'pStyle'), 'val')
    for (let k = 0, x = ST.get(id); x && k < 8; k++, x = ST.get(id)) {
      const m = /^heading (\d)/.exec(x.n)
      if (!o.l && m) o.l = +m[1]
      if (!o.l && x.n === 'title') o.l = .5
      if (!o.l && /^[0-5]$/.test(x.ol) && !/^toc/.test(x.n)) o.l = +x.ol + 1
      if (/quote|^block text/.test(x.n)) o.q = true
      if (/^toc \d|^toc heading/.test(x.n)) o.toc = true
      o.np ??= x.np; id = x.up
    }
    return o
  }
  const blocks = async (root: Element, rel: Rels, cell = false): Promise<Par[]> => {
    const out: Par[] = [], L: string[] = []; let lh = '' // L: the open lists
    const shut = (d: number) => { let h = ''; while (L.length > d) h += `</li></${L.pop()}>`; return h }, end = () => { if (L.length) { out.push({ html: lh + shut(0) }); lh = '' } }
    for (const n of root.children) {
      const t = n.localName
      await breathe()
      if (t === 'sdt') { end(); const q = kid(n, 'sdtContent'); if (q) out.push(...await blocks(q, rel, cell)); continue }
      if (/^(ins|moveTo|customXml)$/.test(t)) { end(); out.push(...await blocks(n, rel, cell)); continue }
      if (t === 'tbl') { end(); out.push({ html: await grid(n, rel) }); continue }
      if (t !== 'p') continue
      const h = (await words(n, rel)).trim()
      if (!h.replace(/<(?!img|math)[^>]+>/g, '').trim()) continue
      const s = style(n), pp = kid(n, 'pPr'), np = kid(pp, 'numPr') ?? s.np, num = np ? at(kid(np, 'numId'), 'val') : '', text = line(h.replace(/<sup>.*?<\/sup>/g, '').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))
      if (s.toc) continue // the file's own contents page: the reader has its own
      if (s.l && text && !cell) { end(); out.push({ h: true, l: s.l, t: text, html: h.replace(/<\/?strong>/g, '') }); continue }
      if (num && num !== '0') {
        const lv = Math.min(12, +at(kid(np, 'ilvl'), 'val') || 0), d = NA.get(NU.get(num) ?? '')?.get(String(lv)) ?? { f: 'bullet', s: 1 }, tg = d.f === 'bullet' || d.f === 'none' ? 'ul' : 'ol', ty = ({ lowerLetter: 'a', upperLetter: 'A', lowerRoman: 'i', upperRoman: 'I' } as Record<string, string>)[d.f], key = `${num}.${lv}`, was = count[key] || d.s - 1
        if (L.length > lv + 1) lh += shut(lv + 1)
        if (L.length === lv + 1 && L[lv] !== tg) lh += shut(lv)
        if (L.length === lv + 1) lh += '</li><li>' + h
        else while (L.length < lv + 1) { const own = L.length === lv; lh += `<${tg}${ty && own ? ` type="${ty}"` : ''}${tg === 'ol' && own && was ? ` start="${was + 1}"` : ''}><li>${own ? h : ''}`; L.push(tg) }
        count[key] = was + 1
        for (const k of Object.keys(count)) { const q = k.split('.'); if (q[0] === num && +q[1] > lv) delete count[k] }
        continue
      }
      end()
      const jc = at(kid(pp, 'jc'), 'val'), cl = jc === 'center' ? ' class="uctr"' : jc === 'right' || jc === 'end' ? ' class="urgt"' : ''
      out.push({ html: s.q ? `<blockquote><p${cl}>${h}</p></blockquote>` : /^(<img[^>]*>)+$/.test(h) ? `<figure>${h}</figure>` : `<p${cl}>${h}</p>` })
    }
    end(); return out
  }
  const grid = async (n: Element, rel: Rels) => {
    const rows: Cell[][] = [], open: Record<number, Cell | null> = {}; let heads = 0
    for (const tr of n.children) {
      if (tr.localName !== 'tr') continue
      const row: Cell[] = []; let col = +at(kid(kid(tr, 'trPr'), 'gridBefore'), 'val') || 0
      if (rows.length === heads && kid(kid(tr, 'trPr'), 'tblHeader')) heads++
      for (const tc of [...tr.children].flatMap(x => x.localName === 'sdt' ? [...(kid(x, 'sdtContent') ?? x).children] : [x])) {
        if (tc.localName !== 'tc') continue
        const pr = kid(tc, 'tcPr'), cs = +at(kid(pr, 'gridSpan'), 'val') || 1, vm = kid(pr, 'vMerge'), up = open[col]
        if (vm && at(vm, 'val') !== 'restart' && up) { up.rs!++; col += cs; continue }
        const h = (await blocks(tc, rel, true)).map(x => x.html).join(''), cell: Cell = { h: /^<p>[^]*<\/p>$/.test(h) && h.split('<p').length === 2 ? h.slice(3, -4) : h, cs, rs: 1 }
        open[col] = vm ? cell : null; row.push(cell); col += cs
      }
      rows.push(row)
    }
    if (!heads && rows.length > 1 && rows[0].length > 1 && rows[0].every(x => /^<strong>.*<\/strong>$/.test(x.h))) heads = 1
    return table(rows, heads)
  }

  const secs = pieces(await blocks(body, rd))
  if (!secs.length) throw new Bad('empty')
  if (notes.length) {
    const src: Record<string, El> = { footnote: top(await xml('word/footnotes.xml')), endnote: top(await xml('word/endnotes.xml')) }, li: string[] = [], n = notes.length
    for (let i = 0; i < n; i++) {
      const [k, id] = notes[i], x = all(src[k], k).find(e => at(e, 'id') === id); let h = ''
      for (const p of all(x, 'p')) h += (h ? '<br>' : '') + (await words(p, k === 'endnote' ? re : rf)).trim()
      li.push(`<p id="xn${i + 1}">${i + 1}. ${h}</p>`); await breathe()
    }
    secs.push({ title: 'Notes', lvl: 0, html: ['<h2>Notes</h2>', ...li], sub: [] })
    const to = String(secs.filter(b => b.html.length).length - 1); for (const b of secs) b.html = b.html.map(h => h.replace(/@@N@@/g, to))
  }
  return bind(title, author, secs, c.pics, { pics: c.bad })
}
