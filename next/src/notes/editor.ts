import { baseKeymap, chainCommands, setBlockType, splitBlockAs, toggleMark } from 'prosemirror-commands'
import { history, redo, undo, undoDepth, redoDepth } from 'prosemirror-history'
import { InputRule, inputRules } from 'prosemirror-inputrules'
import { keymap } from 'prosemirror-keymap'
import { Fragment, Slice, type Node as PM } from 'prosemirror-model'
import { EditorState, Selection, TextSelection, type Command, type Transaction } from 'prosemirror-state'
import { canSplit, findWrapping } from 'prosemirror-transform'
import { EditorView, type NodeView } from 'prosemirror-view'
import { file } from './db'
import { read, schema, write } from './html'
import { clean, doc } from './plain'

const N = schema.nodes, M = schema.marks
export type ListKind = 'ul' | 'ol' | 'chk'
export type Now = { block: string; list: ListKind | null; quote: boolean; b: boolean; i: boolean; u: boolean; s: boolean; hl: string; undo: boolean; redo: boolean }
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
  const { $from, from, to, empty } = s.selection, r: Now = { block: 'p', list: null, quote: false, b: false, i: false, u: false, s: false, hl: '', undo: undoDepth(s) > 0, redo: redoDepth(s) > 0 }
  for (let d = $from.depth; d > 0; d--) { const n = $from.node(d); if (n.type === N.head) r.block = 'h' + n.attrs.l; if (n.type === N.para && /\bsm\b/.test(n.attrs.a.class ?? '')) r.block = 'sm'; if (n.type === N.list && !r.list) r.list = kindOf(n); if (n.type === N.quote) r.quote = true }
  const ms = empty ? s.storedMarks ?? $from.marks() : []
  for (const k of ['b', 'i', 'u', 's'] as const) r[k] = empty ? ms.some(m => m.type === M[k]) : s.doc.rangeHasMark(from, to, M[k])
  if (!empty) s.doc.nodesBetween(from, to, n => { for (const m of n.marks) if (m.type === M.wrap && m.attrs.t === 'mark') r.hl = (/h-(\w+)/.exec(m.attrs.a.class ?? '') ?? ['', 'x'])[1] })
  return r
}

// A locked part: shown as it is, with its photo or recording from this device
class Raw implements NodeView {
  dom: HTMLElement; urls: string[] = []
  constructor(n: PM, tag: string) {
    this.dom = document.createElement(tag); this.dom.className = tag === 'div' ? 'raw' : 'chip'; this.dom.contentEditable = 'false'; this.dom.innerHTML = clean(n.attrs.h)
    this.dom.querySelectorAll('button').forEach(b => b.remove())
    this.dom.querySelectorAll<HTMLElement>('figure.natt[data-file]').forEach(f => void this.fill(f))
  }
  async fill(f: HTMLElement) {
    const b = await file(f.dataset.file!).catch(() => undefined), m = f.querySelector<HTMLImageElement | HTMLMediaElement>('img,video,audio')
    if (!(b instanceof Blob)) { const p = document.createElement('p'); p.className = 'miss'; p.textContent = 'This file isn’t on this device.'; m?.remove(); f.append(p); return }
    if (m) { const u = URL.createObjectURL(b); this.urls.push(u); m.src = u; if (m instanceof HTMLImageElement) m.alt ||= 'Photo in this note'; else m.controls = true }
  }
  stopEvent(e: Event) { return !!(e.target as Element).closest?.('audio,video') }
  ignoreMutation() { return true }
  destroy() { this.urls.forEach(u => URL.revokeObjectURL(u)) }
}

export function start(host: HTMLElement, html: string, label: string, on: { change: () => void; state: (n: Now) => void; tap: (e: HTMLElement) => void }) {
  const flip = (v: EditorView, li: Element) => { const p = v.posAtDOM(li, 0), $p = v.state.doc.resolve(p); for (let d = $p.depth; d > 0; d--) if ($p.node(d).type === N.item) { const n = $p.node(d); v.dispatch(v.state.tr.setNodeMarkup($p.before(d), null, { a: { ...n.attrs.a, 'data-done': n.attrs.a['data-done'] === '1' ? '0' : '1' } })); return } }
  const tick: Command = (s, go) => { const { $from } = s.selection; for (let d = $from.depth; d > 1; d--) if ($from.node(d).type === N.item && kindOf($from.node(d - 1)) === 'chk') { const n = $from.node(d); go?.(s.tr.setNodeMarkup($from.before(d), null, { a: { ...n.attrs.a, 'data-done': n.attrs.a['data-done'] === '1' ? '0' : '1' } })); return true } return false }
  const starts = (rx: RegExp, c: Command) => new InputRule(rx, (s, _m, a, b) => { let out: Transaction | null = null; const cut = s.tr.delete(a, b), t = s.apply(cut); c(t, x => { x.steps.forEach(z => cut.step(z)); out = cut.setSelection(Selection.near(cut.doc.resolve(x.selection.from))) }); return out })
  const plain = (s: EditorState) => s.selection.$from.parent.type === N.para
  const view = new EditorView(host, {
    state: EditorState.create({ doc: read(html), plugins: [
      history(),
      inputRules({ rules: [starts(/^[-*] $/, (s, g) => plain(s) && list('ul')(s, g)), starts(/^1[.)] $/, (s, g) => plain(s) && list('ol')(s, g)), starts(/^\[ ?\] $/, (s, g) => plain(s) && list('chk')(s, g))] }),
      keymap({ 'Mod-z': undo, 'Shift-Mod-z': redo, 'Mod-y': redo, 'Mod-b': mark('b'), 'Mod-i': mark('i'), 'Mod-u': mark('u'), 'Mod-Enter': tick, 'Shift-Enter': soft, Enter: chainCommands(enter, splitPlain), Backspace: back }),
      keymap(baseKeymap),
    ] }),
    attributes: { class: 'ned', role: 'textbox', 'aria-multiline': 'true', 'aria-label': label, autocapitalize: 'sentences' },
    nodeViews: { raw: n => new Raw(n, 'div'), chip: n => new Raw(n, 'span') },
    handleDOMEvents: {
      mousedown: (v, e) => { const li = (e.target as Element).closest?.('ul.chk > li'); if (li && e.clientX - li.getBoundingClientRect().left < 32) { e.preventDefault(); flip(v, li); return true } return false },
    },
    handleClick: (_v, _p, e) => { const t = (e.target as Element).closest?.<HTMLElement>('span.ref,span.ent,span.word,span.topic,span.blink'); if (t) { on.tap(t); return true } return false },
    // pasted text keeps its words, lists and simple formatting, and nothing of the page it came from
    transformPastedHTML: h => { const b = doc(clean(h)); b.querySelectorAll('svg,img,figure,video,audio,table').forEach(x => x.replaceWith(...x.tagName === 'TABLE' ? [x.textContent ?? ''] : [])); b.querySelectorAll('*').forEach(x => { for (const a of [...x.attributes]) if (!/^data-pm/.test(a.name)) x.removeAttribute(a.name) }); return b.innerHTML },
    clipboardParser: { parseSlice: (d: Node) => Slice.maxOpen(read((d as HTMLElement).innerHTML ?? '').content) } as never,
    dispatchTransaction(tr) { view.updateState(view.state.apply(tr)); on.state(now(view.state)); if (tr.docChanged) on.change() },
  })
  on.state(now(view.state)); (view.dom as HTMLElement & { pm?: EditorView }).pm = view // for the tests
  return { view, html: () => { const h = write(view.state.doc); return h === '<p><br></p>' ? '' : h }, run: (c: Command) => { c(view.state, view.dispatch, view); view.focus() }, undo, redo, end: () => view.destroy() }
}
const splitPlain: Command = (s, go, v) => { const p = s.selection.$from.parent; return p.type === N.para && Object.keys(p.attrs.a).length ? splitBlockAs(() => ({ type: N.para, attrs: { t: 'p', a: {} } }))(s, go, v) : baseKeymap.Enter(s, go, v) }
