import { DOMSerializer, Schema, type Mark, type Node as PM } from 'prosemirror-model'
import { clean, doc } from './plain'

// Notes are kept in the live app's own HTML. Three rules make sure that opening a note here never costs a word or a link:
// 1. A top-level part that wasn't edited is written back exactly as it came (`from`).
// 2. A part is only editable when the editor can write it back with the same words, formatting and attributes (`canon`).
// 3. Everything else stays in the note as it is, shown but locked (`raw`, and `chip` inside a line).
type A = Record<string, string>
const attrs = (n: PM | Mark) => n.attrs.a as A
const a0 = { a: { default: {} } }
const flag = (tag: string) => ({ attrs: { t: { default: tag } }, excludes: '', toDOM: (m: Mark) => [m.attrs.t as string, 0] as const })

export const schema = new Schema({
  nodes: {
    doc: { content: 'block+', attrs: { m: { default: null } } }, // m: the name of the template that was chosen, so Undo takes it back too
    para: { group: 'block', content: 'inline*', attrs: { t: { default: 'p' }, ...a0 }, toDOM: n => [n.attrs.t, attrs(n), 0] },
    head: { group: 'block', content: 'inline*', defining: true, attrs: { l: { default: 2 }, ...a0 }, toDOM: n => ['h' + n.attrs.l, attrs(n), 0] },
    // words that stand directly in a list item or a quote, with no paragraph around them
    bare: { content: 'inline*', toDOM: () => ['div', { class: 'bare' }, 0] },
    quote: { group: 'block', content: '(bare | block)+', defining: true, attrs: a0, toDOM: n => ['blockquote', attrs(n), 0] },
    list: { group: 'block', content: 'item+', attrs: { t: { default: 'ul' }, ...a0 }, toDOM: n => [n.attrs.t, attrs(n), 0] },
    item: { content: '(bare | block)+', defining: true, attrs: a0, toDOM: n => ['li', attrs(n), 0] },
    sect: { group: 'block', content: 'block+', isolating: true, attrs: a0, toDOM: n => ['section', attrs(n), 0] },
    rule: { group: 'block', attrs: a0, toDOM: n => ['hr', attrs(n)] },
    raw: { group: 'block', atom: true, attrs: { h: {} }, toDOM: () => ['div', { class: 'raw' }] },
    text: { group: 'inline' },
    br: { group: 'inline', inline: true, selectable: false, toDOM: () => ['br'] },
    chip: { group: 'inline', inline: true, atom: true, attrs: { h: {} }, toDOM: () => ['span'] },
  },
  marks: {
    wrap: { attrs: { t: {}, a: {} }, excludes: '', inclusive: false, toDOM: m => [m.attrs.t, attrs(m), 0] }, // links to verses, people and words, and highlights
    b: flag('b'), i: flag('i'), u: flag('u'), s: flag('s'),
  },
})
const N = schema.nodes, M = schema.marks

const BLOCK = /^(P|DIV|H[1-6]|UL|OL|LI|BLOCKQUOTE|SECTION|HR|FIGURE|TABLE|PRE|NC-CARD|HEADER|FOOTER|ARTICLE|DL|DETAILS)$/
const FLAG: Record<string, keyof typeof M> = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's' }
const WRAP = /^(SPAN|MARK|A|FONT|SUB|SUP|CODE|SMALL)$/
const own = (e: Element): A => Object.fromEntries([...e.attributes].map(x => [x.name, x.value]))
const isBlock = (n: Node) => n.nodeType === 1 && BLOCK.test((n as Element).tagName)
const flat = (t: string) => t.replace(/[\n\r\t]/g, ' ')
class Cannot extends Error {}

function line(nodes: Node[], marks: readonly Mark[] = []): PM[] {
  const out: PM[] = []
  for (const n of nodes) {
    if (n.nodeType === 3) { if (n.nodeValue) out.push(schema.text(flat(n.nodeValue), marks)); continue }
    if (n.nodeType !== 1) { if (n.nodeType === 8) continue; throw new Cannot() }
    const e = n as Element
    if (e.tagName === 'BR') { if (e.attributes.length) throw new Cannot(); out.push(N.br.create(null, null, marks)); continue }
    if (e.getAttribute('contenteditable') === 'false' || e.classList.contains('blink') || e.tagName === 'IMG') { out.push(N.chip.create({ h: e.outerHTML }, null, marks)); continue }
    if (isBlock(e)) throw new Cannot()
    const f = FLAG[e.tagName]
    if (f && !e.attributes.length) out.push(...line([...e.childNodes], M[f].create({ t: e.tagName.toLowerCase() }).addToSet(marks)))
    else if (f || WRAP.test(e.tagName)) out.push(...line([...e.childNodes], M.wrap.create({ t: e.tagName.toLowerCase(), a: own(e) }).addToSet(marks)))
    else throw new Cannot()
  }
  return out
}
// an empty line is written with a <br>, which is not a line break of its own
const words = (e: Element | Node[]) => { const l = Array.isArray(e) ? e : [...e.childNodes]; return line(l.length === 1 && l[0].nodeName === 'BR' && !(l[0] as Element).attributes.length ? [] : l) }

function inside(e: Element): PM[] { // the contents of a list item or a quote
  const out: PM[] = []; let run: Node[] = []
  const end = () => { if (run.length) { const w = words(run); if (w.length || !out.length) out.push(N.bare.create(null, w)) } run = [] }
  for (const n of e.childNodes) if (isBlock(n)) { end(); out.push(...blocks(n)) } else run.push(n)
  end()
  return out.length ? out : [N.bare.create()]
}
function one(e: Element): PM {
  const t = e.tagName, a = own(e)
  if (t === 'HR') return N.rule.create({ a })
  if (e.getAttribute('contenteditable') === 'false' || e.classList.contains('ntpl-h')) throw new Cannot()
  if (t === 'P' || t === 'DIV') return N.para.create({ t: t.toLowerCase(), a }, words(e))
  if (/^H[1-6]$/.test(t)) return N.head.create({ l: +t[1], a }, words(e))
  if (t === 'BLOCKQUOTE') return N.quote.create({ a }, inside(e))
  if (t === 'UL' || t === 'OL') {
    const l = [...e.childNodes].filter(x => x.nodeType !== 3 || x.nodeValue!.trim())
    if (!l.length || l.some(x => x.nodeName !== 'LI')) throw new Cannot()
    return N.list.create({ t: t.toLowerCase(), a }, l.map(x => N.item.create({ a: own(x as Element) }, inside(x as Element))))
  }
  if (t === 'SECTION') { const l = group([...e.childNodes]); return N.sect.create({ a }, l.length ? l : [N.para.create()]) }
  throw new Cannot()
}
// what this node came from, for as long as nobody edits it: an edit always makes a new node
const from = new WeakMap<PM, string>()
function blocks(n: Node): PM[] {
  const e = n as Element, h = e.outerHTML
  let r: PM
  try { r = one(e); r.check(); if (canon(doc(write(r))) !== canon(doc(h))) r = N.raw.create({ h }) } catch (x) { if (!(x instanceof Cannot) && !(x instanceof RangeError)) throw x; r = N.raw.create({ h }) }
  from.set(r, h)
  return [r]
}
function group(nodes: Node[]): PM[] {
  const out: PM[] = []; let run: Node[] = []
  const end = () => {
    if (run.some(n => n.nodeType !== 3 || n.nodeValue!.trim())) {
      const h = run.map(n => n.nodeType === 3 ? esc(n.nodeValue!) : (n as Element).outerHTML ?? '').join('')
      let r: PM; try { r = N.para.create({ t: 'div' }, words(run)) } catch { r = N.raw.create({ h }) }
      from.set(r, h); out.push(r)
    }
    run = []
  }
  for (const n of nodes) if (isBlock(n)) { end(); out.push(...blocks(n)) } else run.push(n)
  end()
  return out
}
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\u00a0/g, '&nbsp;')
const quot = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/\u00a0/g, '&nbsp;')

export function read(html: string): PM {
  const l = group([...doc(clean(html)).childNodes])
  return N.doc.create(null, l.length ? l : [N.para.create()])
}

const ser = DOMSerializer.fromSchema(schema)
function inline(n: PM): string {
  if (!n.childCount) return '<br>'
  const box = document.createElement('div'), chips: string[] = []
  n.forEach(c => { if (c.type === N.chip) chips.push(c.attrs.h) })
  // chips are put in as they came
  const s = new DOMSerializer({ ...ser.nodes, chip: () => { const x = document.createElement('x-chip'); return x } }, ser.marks)
  box.append(s.serializeFragment(n.content))
  let k = 0
  return box.innerHTML.replace(/<x-chip><\/x-chip>/g, () => chips[k++])
}
const open = (t: string, a: A) => `<${t}${Object.entries(a).map(([k, v]) => ` ${k}="${quot(v)}"`).join('')}>`
export function write(n: PM): string {
  const old = from.get(n)
  if (old !== undefined) return old
  const kids = () => { let s = ''; n.forEach((c, _, i) => { s += c.type === N.bare ? i ? `<div>${inline(c)}</div>` : inline(c) : write(c) }); return s }
  switch (n.type) {
    case N.doc: return kids()
    case N.para: return open(n.attrs.t, attrs(n)) + inline(n) + `</${n.attrs.t}>`
    case N.head: return open('h' + n.attrs.l, attrs(n)) + inline(n) + `</h${n.attrs.l}>`
    case N.quote: return open('blockquote', attrs(n)) + kids() + '</blockquote>'
    case N.list: return open(n.attrs.t, attrs(n)) + kids() + `</${n.attrs.t}>`
    case N.item: return open('li', attrs(n)) + kids() + '</li>'
    case N.sect: return open('section', attrs(n)) + kids() + '</section>'
    case N.rule: return open('hr', attrs(n))
    case N.raw: return n.attrs.h
  }
  throw new Error('No way to write ' + n.type.name)
}

// Two pieces of HTML are the same note when this is the same: the blocks with their attributes, and for each run of letters its formatting, in any nesting order
export function canon(e: Element): string {
  const at = (x: Element) => [...x.attributes].map(a => a.name + '=' + a.value).sort().join('|')
  const out: string[] = []; let run: [string, string][] = []
  const end = () => {
    if (run.length === 1 && run[0][0] === '\n' && !run[0][1]) run = []
    const j: [string, string][] = []; for (const r of run) if (j.length && j[j.length - 1][1] === r[1]) j[j.length - 1][0] += r[0]; else j.push([...r])
    if (j.length) out.push(JSON.stringify(j)); run = []
  }
  const go = (n: Node, w: string[]) => {
    if (n.nodeType === 3) { if (n.nodeValue) run.push([flat(n.nodeValue), [...new Set(w)].sort().join(' ')]); return }
    if (n.nodeType !== 1) return
    const x = n as Element
    if (x.tagName === 'BR') { run.push(['\n', [...new Set(w)].sort().join(' ')]); return }
    if (isBlock(x)) { end(); out.push('<' + x.tagName + ' ' + at(x)); x.childNodes.forEach(c => go(c, [])); end(); out.push('>'); return }
    if (x.getAttribute('contenteditable') === 'false' || x.namespaceURI !== 'http://www.w3.org/1999/xhtml' || x.classList.contains('blink') || x.tagName === 'IMG') { run.push(['\u0001' + x.outerHTML, w.join(' ')]); return }
    const k = x.tagName + '{' + at(x) + '}'
    x.childNodes.forEach(c => go(c, [...w, k]))
  }
  e.childNodes.forEach(n => go(n, [])); end()
  return out.join('\n')
}

export const locked = (d: PM) => { let n = 0; d.descendants(x => { if (x.type === N.raw && !/class="ntpl-h"/.test(x.attrs.h) && !/^<(figure|nc-card)/i.test(x.attrs.h)) n++ }); return n }
