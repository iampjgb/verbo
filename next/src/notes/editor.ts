import { baseKeymap, chainCommands, setBlockType, splitBlockAs, toggleMark } from 'prosemirror-commands'
import { history, redo, undo, undoDepth, redoDepth } from 'prosemirror-history'
import { InputRule, inputRules } from 'prosemirror-inputrules'
import { keymap } from 'prosemirror-keymap'
import { DOMSerializer, Fragment, Slice, type Node as PM } from 'prosemirror-model'
import { EditorState, Selection, TextSelection, type Command, type Transaction } from 'prosemirror-state'
import { canSplit, findWrapping, insertPoint } from 'prosemirror-transform'
import { EditorView, type NodeView } from 'prosemirror-view'
import type { Ents } from '../study/data'
import { auto, runAt, type Run, type Said } from './auto'
import { file } from './db'
import { read, schema, write } from './html'
import { link, links, LINK } from './links'
import { clean, doc } from './plain'
import { pasted, plan, build as shape, safe } from './tidy'
import { small } from '../lib/store'
import { dateChip } from './tpl'

const N = schema.nodes, M = schema.marks
export type ListKind = 'ul' | 'ol' | 'chk'
export type Now = { block: string; list: ListKind | null; quote: boolean; b: boolean; i: boolean; u: boolean; s: boolean; hl: string; al: string; undo: boolean; redo: boolean }
const kindOf = (l: PM): ListKind => l.attrs.t === 'ol' ? 'ol' : /\bchk\b/.test(l.attrs.a.class ?? '') ? 'chk' : 'ul'
const listOf = (k: ListKind) => ({ t: k === 'ol' ? 'ol' : 'ul', a: k === 'chk' ? { class: 'chk' } : {} })
const itemA = (k: ListKind) => ({ a: k === 'chk' ? { 'data-done': '0' } : {} })

// where the cursor is, counted in lines of text, so it can be put back after blocks were rebuilt around it
function places(d: PM, from: number, to: number) { const l: { pos: number; n: PM }[] = []; d.nodesBetween(from, to, (n, pos) => { if (n.isTextblock) { l.push({ pos, n }); return false } return true }); return l }
function rebuild(s: EditorState, from: number, to: number, nodes: PM[]): Transaction {
  const L = places(s.doc, from, to), at = (p: number) => { let k = L.findIndex(x => p <= x.pos + 1 + x.n.content.size); if (k < 0) k = L.length - 1; return [k, Math.max(0, p - L[k].pos - 1)] }
  const a = at(s.selection.from), b = at(s.selection.to), tr = s.tr.replaceWith(from, to, nodes), size = Fragment.from(nodes).size, L2 = places(tr.doc, from, from + size)
  const go = ([k, o]: number[]) => { const x = L2[Math.min(k, L2.length - 1)]; return x.pos + 1 + Math.min(o, x.n.content.size) }
  return tr.setSelection(TextSelection.create(tr.doc, go(a), go(b)))
}
const bareOf = (n: PM) => N.bare.create(null, n.content), paraOf = (n: PM) => N.para.create(null, n.content)

export const list = (k: ListKind): Command => (s, go) => {
  const { $from, $to } = s.selection
  for (let d = $from.depth; d > 0; d--) if ($from.node(d).type === N.list) {
    const l = $from.node(d), pos = $from.before(d)
    if (kindOf(l) !== k) { // another kind: the whole list changes, ticks go or come
      const items: PM[] = []; l.forEach(i => { const a = { ...i.attrs.a }; delete a['data-done']; items.push(N.item.create({ a: { ...a, ...itemA(k).a } }, i.content)) })
      go?.(rebuild(s, pos, pos + l.nodeSize, [N.list.create(listOf(k), items)])); return true
    }
    if ($to.depth < d || $to.before(d) !== pos) return false
    const x = $from.index(d), y = $to.index(d), out: PM[] = [], cut = (a: number, b: number) => { const i: PM[] = []; for (let q = a; q < b; q++) i.push(l.child(q)); if (i.length) out.push(N.list.create(l.attrs, i)) }
    cut(0, x); for (let q = x; q <= y; q++) l.child(q).forEach(c => out.push(c.type === N.bare ? paraOf(c) : c)); cut(y + 1, l.childCount)
    const up = $from.node(d - 1); if (!up.canReplaceWith($from.index(d - 1), $from.index(d - 1) + 1, N.para)) return false
    go?.(rebuild(s, pos, pos + l.nodeSize, out)); return true
  }
  const r = $from.blockRange($to); if (!r) return false
  const L: PM[] = []; for (let q = r.startIndex; q < r.endIndex; q++) L.push(r.parent.child(q))
  if (L.some(n => !n.isTextblock)) return false
  go?.(rebuild(s, r.start, r.end, [N.list.create(listOf(k), L.map(n => N.item.create(itemA(k), bareOf(n))))])); return true
}
export const quote: Command = (s, go) => {
  const { $from, $to } = s.selection
  for (let d = $from.depth; d > 0; d--) if ($from.node(d).type === N.quote) { const q = $from.node(d), o: PM[] = []; q.forEach(c => o.push(c.type === N.bare ? paraOf(c) : c)); go?.(rebuild(s, $from.before(d), $from.after(d), o)); return true }
  const r = $from.blockRange($to), w = r && findWrapping(r, N.quote); if (!r || !w) return false
  const L: PM[] = []; for (let q = r.startIndex; q < r.endIndex; q++) L.push(r.parent.child(q))
  go?.(rebuild(s, r.start, r.end, [N.quote.create(null, L.map(n => n.type === N.para && !Object.keys(n.attrs.a).length ? bareOf(n) : n))])); return true
}
export const style = (k: string): Command => (s, go, v) => { // in a list or a quote: out of it first
  const n = now(s); if (!v || !go) return true
  if (n.quote) quote(v.state, v.dispatch); if (n.list) list(n.list)(v.state, v.dispatch)
  return setTo(k)(v.state, v.dispatch)
}
const setTo = (k: string): Command => k[0] === 'h' ? setBlockType(N.head, { l: +k[1], a: {} }) : setBlockType(N.para, { t: 'p', a: k === 'sm' ? { class: 'sm' } : {} })
export const mark = (k: 'b' | 'i' | 'u' | 's') => toggleMark(M[k])
export const paint = (c: string): Command => (s, go) => {
  const { from, to, empty } = s.selection; if (empty) return false
  if (go) { const tr = s.tr; s.doc.nodesBetween(from, to, (n, p) => { for (const m of n.marks) if (m.type === M.wrap && m.attrs.t === 'mark') tr.removeMark(Math.max(from, p), Math.min(to, p + n.nodeSize), m) }); if (c) tr.addMark(from, to, M.wrap.create({ t: 'mark', a: { class: 'h-' + c } })); go(tr) }
  return true
}
export const rule: Command = (s, go) => { const { $from } = s.selection, d = $from.depth; if (!d || !$from.node(d - 1).canReplaceWith($from.index(d - 1), $from.index(d - 1), N.rule)) return false; if (go) { const at = $from.after(d), tr = s.tr.insert(at, [N.rule.create(), N.para.create()]); go(tr.setSelection(TextSelection.create(tr.doc, at + 2)).scrollIntoView()) } return true }

// left, center or right, and further in or out. In a list an item goes under the one before it, or back out; a line of its own moves 40 px
const lines = (s: EditorState, f: (css: CSSStyleDeclaration) => void): Transaction | null => {
  const tr = s.tr; s.doc.nodesBetween(s.selection.from, s.selection.to, (n, p) => { if (n.type !== N.para && n.type !== N.head && n.type !== N.item && n.type !== N.quote) return true; if (n.type === N.quote && n.firstChild?.type !== N.bare) return true
    const e = document.createElement('i'), a = { ...n.attrs.a }; e.style.cssText = a.style ?? ''; f(e.style); if (e.style.cssText) a.style = e.style.cssText; else delete a.style; tr.setNodeMarkup(p, null, { ...n.attrs, a }, n.marks); return false }); return tr.docChanged ? tr : null }
export const align = (v: string): Command => (s, go) => { const t = lines(s, c => { c.textAlign = v }); if (!t) return false; go?.(t); return true }
export const indent = (d: 1 | -1): Command => (s, go) => {
  const { $from, $to } = s.selection; let k = $from.depth; while (k > 0 && $from.node(k).type !== N.item) k--
  if (!k) { const t = lines(s, c => { const x = Math.max(0, Math.min(200, (parseFloat(c.marginLeft) || 0) + d * 40)); c.marginLeft = x ? x + 'px' : '' }); if (!t) return false; go?.(t); return true }
  const l = $from.node(k - 1), at = $from.before(k - 1), i = $from.index(k - 1), j = $to.depth >= k && $to.before(k - 1) === at ? $to.index(k - 1) : i, L: PM[] = []; l.forEach(x => L.push(x))
  if (d > 0) { // under the item before it, in the list that is already there
    if (!i) return false; const up = L[i - 1], tail = up.lastChild!, move = L.slice(i, j + 1), into = tail.type === N.list && kindOf(tail) === kindOf(l) ? [...up.children.slice(0, -1), N.list.create(tail.attrs, [...tail.children, ...move])] : [...up.children, N.list.create(l.attrs, move)]
    go?.(rebuild(s, at, at + l.nodeSize, [N.list.create(l.attrs, [...L.slice(0, i - 1), N.item.create(up.attrs, into), ...L.slice(j + 1)])])); return true
  }
  const out = k >= 3 && $from.node(k - 2).type === N.item ? $from.node(k - 2) : null; if (!out) return list(kindOf(l))(s, go)
  // out of the item it stood under. What came after it in the inner list goes with it
  const top = $from.node(k - 3), ta = $from.before(k - 3), n = $from.index(k - 3), after = $from.index(k - 2), T: PM[] = []; top.forEach(x => T.push(x))
  const rest = L.slice(j + 1), move = L.slice(i, j + 1).map(x => kindOf(top) === kindOf(l) ? x : N.item.create(itemA(kindOf(top)), x.content)), end = [...(rest.length ? [N.list.create(l.attrs, rest)] : []), ...out.children.slice(after + 1)]
  if (end.length) { const q = move[move.length - 1]; move[move.length - 1] = N.item.create(q.attrs, [...q.children, ...end]) }
  const keep = [...out.children.slice(0, after), ...(i ? [N.list.create(l.attrs, L.slice(0, i))] : [])]; if (!keep.length) return false
  go?.(rebuild(s, ta, ta + top.nodeSize, [N.list.create(top.attrs, [...T.slice(0, n), N.item.create(out.attrs, keep), ...move, ...T.slice(n + 1)])])); return true
}

// Enter in a list: a new item. In an empty one: out of the list. The new line never takes over a hint or a tick
const enter: Command = (s, go) => {
  const { $from, $to, empty } = s.selection, d = $from.depth
  if (d < 2 || $from.node(d).type !== N.bare) return false
  const up = $from.node(d - 1)
  if (up.type === N.item) {
    const k = kindOf($from.node(d - 2))
    if (empty && up.childCount === 1 && !$from.parent.content.size) return list(k)(s, go)
    if ($from.node(d) !== $to.node($to.depth)) return false
    const tr = s.tr.deleteSelection(), at = tr.mapping.map($from.pos), types = [{ type: N.item, attrs: itemA(k) }, { type: N.bare }]
    if (!canSplit(tr.doc, at, 2, types)) return false
    go?.(tr.split(at, 2, types).scrollIntoView()); return true
  }
  if (empty && up.type === N.quote && !$from.parent.content.size && $from.indexAfter(d - 1) === up.childCount) { // an empty last line ends the quote
    if (go) { const tr = up.childCount > 1 ? s.tr.delete($from.before(d), $from.after(d)) : s.tr, at = tr.mapping.map($from.after(d - 1)); tr.insert(at, N.para.create()); go(tr.setSelection(TextSelection.create(tr.doc, at + 1)).scrollIntoView()) }
    return true
  }
  return false
}
const back: Command = (s, go) => { const { $from, empty } = s.selection, d = $from.depth; return empty && !$from.parentOffset && d > 2 && $from.node(d - 1).type === N.item && $from.index(d - 1) === 0 ? list(kindOf($from.node(d - 2)))(s, go) : false }
const soft: Command = (s, go) => { go?.(s.tr.replaceSelectionWith(N.br.create()).scrollIntoView()); return true }

export function now(s: EditorState): Now {
  const { $from, from, to, empty } = s.selection, r: Now = { block: 'p', list: null, quote: false, b: false, i: false, u: false, s: false, hl: '', al: '', undo: undoDepth(s) > 0, redo: redoDepth(s) > 0 }
  for (let d = $from.depth; d > 0; d--) { const n = $from.node(d); if (n.type === N.head) r.block = 'h' + n.attrs.l; if (n.type === N.para && /\bsm\b/.test(n.attrs.a.class ?? '')) r.block = 'sm'; if (n.type === N.list && !r.list) r.list = kindOf(n); if (n.type === N.quote) r.quote = true; if (!r.al) r.al = /text-align:\s*(center|right)/.exec(n.attrs.a?.style ?? '')?.[1] ?? '' }
  const ms = empty ? s.storedMarks ?? $from.marks() : []
  for (const k of ['b', 'i', 'u', 's'] as const) r[k] = empty ? ms.some(m => m.type === M[k]) : s.doc.rangeHasMark(from, to, M[k])
  if (!empty) s.doc.nodesBetween(from, to, n => { for (const m of n.marks) if (m.type === M.wrap && m.attrs.t === 'mark') r.hl = (/h-(\w+)/.exec(m.attrs.a.class ?? '') ?? ['', 'x'])[1] })
  return r
}

// Photos and files: the live app's own markup (nedFigure), so it can be read and changed there
const KIND: Record<string, string> = { img: 'photo', vid: 'video', aud: 'voice note' }
export const sizeOf = (n: number) => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'
export function figure(id: string, name: string, size: number, type: string): string {
  const k = /^image\//.test(type) ? 'img' : /^video\//.test(type) ? 'vid' : /^audio\//.test(type) ? 'aud' : 'file', f = document.createElement('figure'), t = document.createElement('i'); t.textContent = name || 'File'
  for (const [a, v] of [['class', 'natt'], ['contenteditable', 'false'], ['data-kind', k], ['data-file', id], ['data-name', name], ['data-size', String(size)], ['data-type', type]]) f.setAttribute(a, v)
  f.innerHTML = (k === 'img' ? '<img alt="Photo">' : k === 'vid' ? '<video controls playsinline preload="metadata"></video>' : k === 'aud' ? '<audio controls preload="metadata"></audio>' : `<div class="natt-file" data-act="fopen" role="button" tabindex="0"><svg class="ic" width="26" height="26" aria-hidden="true"><use href="#i-n-file"/></svg><span>${t.innerHTML}<small>${sizeOf(size)} · tap to open</small></span></div>`) + `<button type="button" class="natt-x" data-act="fdel" aria-label="Remove this ${KIND[k] ?? 'file'}">×</button>`
  return f.outerHTML
}
export const insertFigure = (h: string): Command => (s, go) => { // under the line with the cursor, or in its place when that line is empty
  const { $from } = s.selection; let d = $from.depth; while (d > 0 && $from.node(d - 1).type !== N.doc && $from.node(d - 1).type !== N.sect) d--
  if (!go) return true
  const f = N.raw.create({ h }), tr = s.tr
  if (!d) { const at = insertPoint(tr.doc, s.selection.to, N.raw) ?? tr.doc.content.size; tr.insert(at, [f, N.para.create()]); go(tr.setSelection(Selection.near(tr.doc.resolve(at + 2))).scrollIntoView()); return true }
  const b = $from.node(d), up = $from.node(d - 1), nx = up.maybeChild($from.index(d - 1) + 1), empty = b.type === N.para && b.attrs.t === 'p' && !b.content.size, a = empty ? $from.before(d) : $from.after(d), P = nx?.type === N.para && nx.attrs.t === 'p'
  tr.replaceWith(a, $from.after(d), P ? [f] : [f, N.para.create()]); go(tr.setSelection(TextSelection.create(tr.doc, a + 2)).scrollIntoView()); return true
}

// A locked part: shown as it is, with its photo or recording from this device. A photo, file or drawing can be taken out
type Links = { E: () => Ents | null; said: () => Said; cards: () => void; link: (r: Run, held: boolean) => void }
type Act = { gone: (what: string, back: () => void) => void; tap: (e: HTMLElement) => void }
class Raw implements NodeView {
  dom: HTMLElement; urls: string[] = []; done = false
  constructor(n: PM, tag: string, view: EditorView, at: () => number | undefined, on: Act) {
    this.dom = document.createElement(tag); this.dom.className = tag === 'div' ? 'raw' : 'chip'; this.dom.contentEditable = 'false'; this.dom.innerHTML = clean(n.attrs.h)
    this.dom.querySelectorAll('button').forEach(b => b.remove())
    this.dom.querySelectorAll<HTMLElement>('figure.natt[data-file]').forEach(f => void this.fill(f))
    const f = this.dom.firstElementChild
    if (tag !== 'div' || this.dom.childElementCount !== 1 || !f?.matches('figure.natt,figure.ndraw')) return
    const what = f.classList.contains('nink') ? 'handwriting' : f.classList.contains('ndraw') ? 'drawing' : KIND[(f as HTMLElement).dataset.kind ?? ''] ?? 'file', b = document.createElement('button')
    b.type = 'button'; b.className = 'fdel'; b.textContent = '×'; b.setAttribute('aria-label', `Remove this ${what}`); f.append(b)
    b.onclick = () => {
      const p = at(); if (p === undefined) return
      view.dispatch(view.state.tr.delete(p, p + n.nodeSize)); const now = view.state.doc
      if (!now.childCount || !now.content.size) view.dispatch(view.state.tr.insert(0, N.para.create()))
      on.gone(what[0].toUpperCase() + what.slice(1) + ' removed', () => { // straight away: a real Undo. After more writing: back near its place
        if (view.isDestroyed) return; if (view.state.doc.eq(now)) { undo(view.state, view.dispatch); return }
        const q = insertPoint(view.state.doc, Math.min(p, view.state.doc.content.size), N.raw) ?? view.state.doc.content.size; view.dispatch(view.state.tr.insert(q, n))
      })
    }
    const o = f.querySelector<HTMLElement>('.natt-file') ?? (f.matches('.ndraw') ? f as HTMLElement : null)
    if (o) { o.onclick = e => { if (!(e.target as Element).closest('.fdel')) on.tap(o) }; o.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); on.tap(o) } } }
  }
  async fill(f: HTMLElement) {
    const b = await file(f.dataset.file!).catch(() => undefined), m = f.querySelector<HTMLImageElement | HTMLMediaElement>('img,video,audio'); if (this.done) return
    f.querySelector('.natt-file svg')?.replaceChildren(Object.assign(document.createElementNS('http://www.w3.org/2000/svg', 'path'))); f.querySelector('.natt-file svg')?.setAttribute('viewBox', '0 0 24 24'); f.querySelector('.natt-file path')?.setAttribute('d', 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6')
    if (!(b instanceof Blob)) { const p = document.createElement('p'); p.className = 'miss'; p.textContent = 'This file isn’t on this device.'; m?.remove(); f.append(p); return }
    if (m) { const u = URL.createObjectURL(b); this.urls.push(u); m.src = u; if (m instanceof HTMLImageElement) m.alt ||= 'Photo in this note'; else m.controls = true
      const k = document.createElement('span'); k.className = 'natt-ok'; k.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>Saved on this phone'; f.append(k) } // shown only, never part of the note
  }
  stopEvent(e: Event) { return !!(e.target as Element).closest?.('audio,video,button,.natt-file') }
  ignoreMutation() { return true }
  destroy() { this.done = true; this.urls.forEach(u => URL.revokeObjectURL(u)) }
}
// What was cut or copied in a note goes back in whole: photos, links and hints would get lost on the way through the clipboard. The number tells that it's still the same
let copied: Slice | null = null, stamp = '', whole = false
const out = DOMSerializer.fromSchema(schema)
const clip = { serializeFragment: (f: Fragment, o?: object) => { const d = out.serializeFragment(f, o) as DocumentFragment; if (d.firstChild?.nodeType === 1) (d.firstChild as Element).setAttribute('data-vn', stamp); return d } } as unknown as DOMSerializer

export const tidyOn = () => small('tidy') !== '0'
export function start(host: HTMLElement, from: string, label: string, on: Act & Links & { change: () => void; pasted: (plain: () => boolean) => void; state: (n: Now, m: string | null) => void }) {
  const flip = (v: EditorView, li: Element) => { const p = v.posAtDOM(li, 0), $p = v.state.doc.resolve(p); for (let d = $p.depth; d > 0; d--) if ($p.node(d).type === N.item) { const n = $p.node(d); v.dispatch(v.state.tr.setNodeMarkup($p.before(d), null, { a: { ...n.attrs.a, 'data-done': n.attrs.a['data-done'] === '1' ? '0' : '1' } })); return } }
  const tick: Command = (s, go) => { const { $from } = s.selection; for (let d = $from.depth; d > 1; d--) if ($from.node(d).type === N.item && kindOf($from.node(d - 1)) === 'chk') { const n = $from.node(d); go?.(s.tr.setNodeMarkup($from.before(d), null, { a: { ...n.attrs.a, 'data-done': n.attrs.a['data-done'] === '1' ? '0' : '1' } })); return true } return false }
  // "- ", "1. ", "[] " and "# " at the start of a line, the moment the space is typed. A line right under its list goes on in that list
  const shapes = new InputRule(/^(?:([-*\u2022])|(\d{1,3})[.)]|(a)[.)]|(\[ ?\]|\[[xX]\])|(#{1,3})) $/, (s, m, _a, z) => {
    const $z = s.doc.resolve(z), d = $z.depth, p = $z.parent, up = d > 0 ? $z.node(d - 1) : null; if (!tidyOn() || !up || p.type !== N.para || p.attrs.a.style || (up.type !== N.doc && up.type !== N.sect)) return null
    const rest = p.content.cut($z.parentOffset), at = $z.before(d), i = $z.index(d - 1), tr = s.tr, into = (n: number) => tr.setSelection(TextSelection.create(tr.doc, n))
    if (m[5]) { tr.replaceWith(at, at + p.nodeSize, N.head.create({ l: m[5].length === 1 ? 2 : 3, a: {} }, rest)); return into(at + 1) }
    const k: ListKind = m[4] ? 'chk' : m[2] || m[3] ? 'ol' : 'ul', n = m[2] ? +m[2] : 1, item = N.item.create({ a: k === 'chk' ? { 'data-done': /x/i.test(m[4]) ? '1' : '0' } : {} }, N.bare.create(null, rest))
    const b = i ? up.child(i - 1) : null, on = !!b && b.type === N.list && kindOf(b) === k && (b.attrs.a.type ?? '1') === (m[3] ? 'a' : '1') && (k !== 'ol' || (n > 1 && +(b.attrs.a.start ?? 1) + b.childCount === n))
    if (on) { tr.delete(at, at + p.nodeSize).insert(at - 1, item); return into(at + 1) }
    const l = listOf(k); tr.replaceWith(at, at + p.nodeSize, N.list.create({ t: l.t, a: { ...l.a, ...(m[3] ? { type: 'a' } : {}), ...(k === 'ol' && n !== 1 ? { start: String(n) } : {}) } }, item)); return into(at + 3)
  })
  let view: EditorView | null = null as EditorView | null
  const names = auto({ E: on.E, said: on.said, busy: () => view?.composing ?? false, cards: on.cards })
  // a touch or a click on a link, or a hair above or below it: the menu, before the cursor can move
  const linkAt = (v: EditorView, x: number, y: number, plain = false): Run | null => {
    let best: Element | null = null, d = 99
    v.dom.querySelectorAll('span.ref,span.ent,span.amb,span.word,span.topic' + (plain ? ',span.nolk' : '')).forEach(e => { if (e.closest('.raw,.nc-card')) return; for (const r of e.getClientRects()) { const dx = Math.max(r.left - x, 0, x - r.right), dy = Math.max(r.top - y, 0, y - r.bottom); if (dx <= 2 && dy <= 6 && dx + dy < d) { d = dx + dy; best = e } } })
    return best ? runAt(v.state.doc, v.posAtDOM(best, 0)) : null
  }
  let stood = false // the cursor has been in the note
  let down: { x: number; y: number; t: number } | null = null, hold = 0, held = 0
  const drop = () => { clearTimeout(hold); hold = 0 }
  // pasted text gets its shape as it lands; "Keep plain" puts it back as it was copied
  const paste = (v: EditorView, c: DataTransfer | null): boolean => {
    const t = c?.getData('text/plain') ?? '', h = c?.getData('text/html') ?? ''; if (!tidyOn() || !t) return false
    if (h) { const rows = t.split(/\r?\n/).filter(x => x.trim()).length, ends = (h.match(/<\/(p|div)>|<br/gi) ?? []).length; if (!(rows > 1 && !/<(li|h[1-6]|table|img)\b/i.test(h) && (/<pre\b/i.test(h) || ends < rows - 1))) return false }
    const { $from, $to } = v.state.selection, own = (p: typeof $from) => p.depth && (p.parent.type === N.para || p.parent.type === N.head) && (p.node(p.depth - 1).type === N.doc || p.node(p.depth - 1).type === N.sect); if (!own($from) || !own($to)) return false
    const x = pasted(t, !v.state.doc.textContent.trim() && v.state.doc.childCount < 2); if (!x) return false
    const put = (html: string) => { const tr = v.state.tr.deleteSelection(), $a = tr.selection.$from, P = $a.parent, d = $a.depth, at = $a.before(d), head = P.cut(0, $a.parentOffset), tail = P.cut($a.parentOffset), nodes = read(html).content.content; const l = [...(head.content.size || head.type === N.head ? [head] : []), ...nodes, ...(tail.content.size ? [tail] : [])], size = Fragment.from(nodes).size, a0 = at + (l[0] === head ? head.nodeSize : 0); tr.replaceWith(at, at + P.nodeSize, l); tr.setSelection(Selection.near(tr.doc.resolve(tail.content.size ? a0 + size + 1 : a0 + size), tail.content.size ? 1 : -1)); return { tr, from: a0, size } }
    const { tr, from, size } = put(x.html); v.dispatch(tr.scrollIntoView().setMeta('paste', true).setMeta(LINK, 'made'))
    if (x.plain) { const now = v.state.doc.textContent; on.pasted(() => { if (v.isDestroyed) return true; if (v.state.doc.textContent !== now) return false; v.dispatch(v.state.tr.replaceWith(from, from + size, read(x.plain).content)); return true }) }
    return true
  }
  const v = view = new EditorView(host, {
    state: EditorState.create({ doc: read(from), plugins: [
      history(), links(() => view?.composing ?? false), names.plugin,
      inputRules({ rules: [shapes] }),
      keymap({ 'Mod-z': undo, 'Shift-Mod-z': redo, 'Mod-y': redo, 'Mod-b': mark('b'), 'Mod-i': mark('i'), 'Mod-u': mark('u'), 'Mod-Enter': tick, 'Shift-Enter': soft, Enter: chainCommands(enter, splitPlain), Backspace: back }),
      keymap(baseKeymap),
    ] }),
    attributes: { class: 'ned', role: 'textbox', 'aria-multiline': 'true', 'aria-label': label, autocapitalize: 'sentences' },
    nodeViews: { raw: (n, v, at) => new Raw(n, 'div', v, at, on), chip: (n, v, at) => new Raw(n, 'span', v, at, on) },
    transformCopied: s => { stamp = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); return copied = s }, 
clipboardSerializer: clip,
    handlePaste: (v, e) => { const mine = whole && copied; whole = false; if (!mine) return paste(v, e.clipboardData); v.dispatch(v.state.tr.replaceSelection(mine).scrollIntoView().setMeta('paste', true).setMeta(LINK, 'made')); return true },
    handleDOMEvents: {
      focus: () => { stood = true; return false },
      mousedown: (v, e) => { const li = (e.target as Element).closest?.('ul.chk > li'); if (li && e.clientX - li.getBoundingClientRect().left < 32) { e.preventDefault(); flip(v, li); return true } if (e.button === 0 && linkAt(v, e.clientX, e.clientY)) { e.preventDefault(); return true } return false },
      // a finger: the menu opens when it goes up, and the keyboard stays as it was. Held for half a second: the other menu
      touchstart: (_v, e) => { const p = e.touches[0]; down = e.touches.length === 1 ? { x: p.clientX, y: p.clientY, t: Date.now() } : null; return false },
      touchmove: (_v, e) => { const p = e.touches[0]; if (down && Math.hypot(p.clientX - down.x, p.clientY - down.y) > 10) down = null; return false },
      touchend: (v, e) => { const s = down; down = null; if (!s || !e.cancelable || (e.target as Element).closest?.('.nc-card,.raw')) return false; if (Date.now() - held < 900) { e.preventDefault(); return true } const r = Date.now() - s.t < 500 ? linkAt(v, s.x, s.y) : null; if (!r) return false; e.preventDefault(); on.link(r, false); return true },
      pointerdown: (v, e) => { drop(); if (!e.isPrimary || e.button > 0 || (e.target as Element).closest?.('.nc-card,.raw')) return false; const r = linkAt(v, e.clientX, e.clientY, true); if (!r) return false; const x = e.clientX, y = e.clientY, move = (q: PointerEvent) => { if (Math.hypot(q.clientX - x, q.clientY - y) > 10) end() }, end = () => { drop(); removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end) }; addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end); hold = window.setTimeout(() => { end(); held = Date.now(); if (!v.hasFocus()) getSelection()?.removeAllRanges(); navigator.vibrate?.(10); const now = linkAt(v, x, y, true); if (now) on.link(now, true) }, 500); return false },
      click: (v, e) => { if ((e.target as Element).closest?.('.nc-card,.raw') || e.detail === 0) return false; const r = linkAt(v, e.clientX, e.clientY); if (!r) return false; e.preventDefault(); if (Date.now() - held > 900) on.link(r, false); return true },
      contextmenu: (v, e) => { const r = linkAt(v, e.clientX, e.clientY, true); if (!r) return false; e.preventDefault(); if (Date.now() - held > 900) { drop(); held = Date.now(); on.link(r, true) } return true },
      blur: v => { flush(v); setTimeout(() => { if (!v.hasFocus()) names.link(v, true) }, 0) },
    },
    handleClick: (_v, _p, e) => { const t = (e.target as Element).closest?.<HTMLElement>('span.blink,span.ndt'); if (t) { on.tap(t); return true } return false },
    // pasted text keeps its words, lists and simple formatting, and nothing of the page it came from
    transformPastedHTML: h => { whole = !!stamp && h.includes(`data-vn="${stamp}"`); const b = doc(clean(h)); b.querySelectorAll('svg,img,figure,video,audio,table').forEach(x => x.replaceWith(...x.tagName === 'TABLE' ? [x.textContent ?? ''] : [])); b.querySelectorAll('*').forEach(x => { for (const a of [...x.attributes]) if (!/^data-pm/.test(a.name)) x.removeAttribute(a.name) }); b.querySelectorAll('span,font').forEach(x => { if (!x.attributes.length) x.replaceWith(...x.childNodes) }); const q = b.innerHTML; if (tidyOn() && q.length < 400000 && !whole) try { const L = plan(q, true), d = shape(L); if (L.some(x => x.pre) && safe(L, q, d)) return d.innerHTML } catch { /* as it came */ } return q },
    clipboardParser: { parseSlice: (d: Node) => Slice.maxOpen(read((d as HTMLElement).innerHTML ?? '').content) } as never,
    dispatchTransaction(tr) { v.updateState(v.state.apply(tr)); on.state(now(v.state), v.state.doc.attrs.m); if (tr.docChanged) on.change() },
  })
  // a reference at the very end, with nothing typed after it
  const flush = (v: EditorView) => { const t = link(v.state, true); if (t) v.dispatch(t.setMeta('addToHistory', false)) }
  on.state(now(v.state), null); (v.dom as HTMLElement & { pm?: EditorView }).pm = v // for the tests
  const html = () => { const h = write(v.state.doc); return h === '<p><br></p>' ? '' : h }
  return { view: v, html, run: (c: Command) => { c(v.state, v.dispatch, v); v.focus() }, undo, redo, end: () => v.destroy(), flush: () => flush(v),
    // other contents, such as another template, as one step that Undo takes back. m: the name of the template
    links: (all = true) => names.link(v, all),
    put(h: string, m: string) { const d = read(h), tr = v.state.tr.replaceWith(0, v.state.doc.content.size, d.content).setDocAttribute('m', m); v.dispatch(tr.setSelection(Selection.atStart(tr.doc)).setMeta(LINK, 'off')); names.link(v, true) },
    // a link put in where the cursor is (Add a link), with a space after it; its card comes into view
    link(h: string) {
      const S = read(`<p>${h}\u00a0</p>`).firstChild!.content; if (!stood) v.dispatch(v.state.tr.setSelection(Selection.atEnd(v.state.doc)))
      let tr = v.state.tr.replaceSelection(new Slice(S, 0, 0)); if (tr.selection.empty && tr.selection.$from.marks().length) tr = tr.setStoredMarks([]); v.dispatch(tr.setMeta(LINK, 'made')); v.focus()
    },
    // a drawing drawn again (h) or taken out (null), found by its file; one step that Undo takes back
    swap(key: string | Element, h: string | null) { let at = -1, size = 0; v.state.doc.descendants((n, p) => { if (at < 0 && n.type === N.raw && (typeof key === 'string' ? n.attrs.h.includes(`data-file="${key}"`) : !!(v.nodeDOM(p) as Element | null)?.contains(key))) { at = p; size = n.nodeSize } return at < 0 }); if (at < 0) return false; const tr = h === null ? v.state.tr.delete(at, at + size) : v.state.tr.replaceWith(at, at + size, N.raw.create({ h })); if (!tr.doc.childCount) tr.insert(0, N.para.create()); v.dispatch(tr); return true },
    // the locked parts (photos, drawings, handwriting) and where they are; one changed in its place, as one step that Undo takes back (Words for handwriting)
    pieces() { const o: { at: number; h: string }[] = []; v.state.doc.descendants((n, p) => { if (n.type === N.raw) o.push({ at: p, h: n.attrs.h }); return true }); return o },
    setRaw(at: number, h: string) { const n = v.state.doc.nodeAt(at); if (!n || n.type !== N.raw || n.attrs.h === h) return; v.dispatch(v.state.tr.setNodeMarkup(at, null, { h }, n.marks)) },
    // the date that stands in the note
    dates(x: number) { const tr = v.state.tr, h = dateChip(x); v.state.doc.descendants((n, p) => { if (n.type === N.chip && /^<span[^>]*\bndt\b/.test(n.attrs.h) && doc(n.attrs.h).textContent !== doc(h).textContent) tr.setNodeMarkup(p, null, { h: n.attrs.h.replace(/>[^<]*<\/span>$/, h.slice(h.indexOf('>'))) }, n.marks) }); if (tr.docChanged) v.dispatch(tr) },
  }
}
const splitPlain: Command = (s, go, v) => { const p = s.selection.$from.parent; return p.type === N.para && Object.keys(p.attrs.a).length ? splitBlockAs(() => ({ type: N.para, attrs: { t: 'p', a: {} } }))(s, go, v) : baseKeymap.Enter(s, go, v) }
