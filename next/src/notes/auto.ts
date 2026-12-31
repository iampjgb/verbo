import { isHistoryTransaction } from 'prosemirror-history'
import type { Mark, Node as PM } from 'prosemirror-model'
import { Plugin, PluginKey, type EditorState, type Transaction } from 'prosemirror-state'
import { Decoration, DecorationSet, type EditorView } from 'prosemirror-view'
import { BOOKS } from '../lib/bible'
import { trKey } from '../search/text'
import type { Ent, Ents } from '../study/data'
import { schema } from './html'
import { LINK } from './links'
import lists from './lists.json'
import { doc } from './plain'

// People, places, events, well-known Greek and Hebrew words and Nave's topics become links by themselves while a note is written, by the live app's
// rules (nedEntLink, ncWordLink, nedEntSync, ncSyncSpans), and kept as the live app keeps them:
// <span data-name="Paul" class="ent" data-id="fp2479">, <span class="word" data-k="G0026" data-name="agape">, <span class="topic" data-t="grace" data-name="grace">,
// <span data-name="John" class="amb"> for a name that several people have, and <span class="nolk"> for words that stay plain
export type Kind = 'ref' | 'ent' | 'amb' | 'word' | 'topic' | 'nolk' | 'map' | 'note' | 'book' // the last three are chips: one sign in the text, <span class="blink" data-kind data-id>
export type Said = { picks: Record<string, string>; no: Record<string, number> } // what the person chose in this note: who a name is ('-': no link), and words that are not linked
export type Run = { from: number; to: number; mark: { attrs: { a: Record<string, string>; t?: string } }; kind: Kind; name: string; text: string; chip?: true }
const W = schema.marks.wrap, M = schema.marks, KIND = / (ref|ent|amb|word|topic|nolk) /, BUSY = / (ref|blink|nolk|word|topic|amb|ent) /
const cls = (m: Mark) => m.type === W ? ` ${m.attrs.a.class ?? ''} ` : ''
const kindOf = (m: Mark) => (KIND.exec(cls(m))?.[1] ?? null) as Kind | null
const isBook = (n: string) => BOOKS.some(b => b[0] === n)
export const words = lists.words as Record<string, string>, topics = lists.topics as Record<string, number>
export const AUTO = new PluginKey<{ tap: number | null; set: DecorationSet }>('auto')

// every link in the note, in reading order
export function runs(d: PM): Run[] {
  const out: Run[] = []
  d.descendants((n, p) => {
    if (!n.isTextblock) return true
    let last: Run | null = null
    n.forEach((c, o) => {
      const m = c.marks.find(kindOf), at = p + 1 + o, t = c.isText ? c.text! : '\uFFFC'
      if (!m) { last = null; return }
      if (last && last.to === at && mk(last).eq(m)) { last.to = at + c.nodeSize; last.text += t; if (last.kind === 'ref') last.name = last.mark.attrs.a['data-r'] ?? last.text; return }
      last = { from: at, to: at + c.nodeSize, mark: m as unknown as Run['mark'], kind: kindOf(m)!, name: m.attrs.a['data-name'] ?? m.attrs.a['data-r'] ?? t, text: t }; out.push(last)
    })
    return false
  })
  return out
}
// the chips: a map or journey, another note, a paragraph of a book
const CHIP = /^<span[^>]*\bblink\b/
export function chips(d: PM): Run[] {
  const out: Run[] = []
  d.descendants((n, p) => { if (n.type !== schema.nodes.chip || !CHIP.test(n.attrs.h)) return true; const e = doc(n.attrs.h).querySelector<HTMLElement>('.blink')!, k = e.dataset.kind; out.push({ from: p, to: p + 1, mark: { attrs: { a: Object.fromEntries([...e.attributes].map(x => [x.name, x.value])) } }, kind: k === 'map' || k === 'note' ? k : 'book', name: (e.textContent ?? '').trim(), text: '\uFFFC', chip: true }); return true })
  return out
}
export const every = (d: PM) => [...runs(d), ...chips(d)].sort((a, b) => a.from - b.from)
export const runAt = (d: PM, pos: number) => runs(d).find(r => r.from <= pos && r.to > pos) ?? null
const mk = (r: Run) => r.mark as unknown as Mark
const alter = (tr: Transaction, r: Run, a: Record<string, string | null>) => {
  if (r.chip) { const b = doc(tr.doc.nodeAt(r.from)!.attrs.h), e = b.querySelector('.blink')!; for (const [k, v] of Object.entries(a)) if (v === null) e.removeAttribute(k); else e.setAttribute(k, v); return tr.setNodeMarkup(r.from, null, { h: b.innerHTML }) }
  const n = { ...r.mark.attrs.a }; for (const [k, v] of Object.entries(a)) if (v === null) delete n[k]; else n[k] = v; return tr.removeMark(r.from, r.to, mk(r)).addMark(r.from, r.to, W.create({ t: r.mark.attrs.t, a: n })) }

// a link whose words were changed is plain text again; only what was typed after its last letter leaves it
function tidy(s: EditorState): Transaction | null {
  const tr = s.tr
  for (const r of runs(s.doc)) {
    if (r.kind === 'ref') continue
    const next = s.doc.textBetween(r.to, Math.min(s.doc.content.size, r.to + 2), '\n', '\uFFFC')
    if (r.text === r.name) { if ((r.kind === 'ent' || r.kind === 'amb') && isBook(r.text) && /^\s?\d/.test(next)) tr.removeMark(r.from, r.to, mk(r)); continue }
    if (r.name && r.text.startsWith(r.name) && /^[^\p{L}\p{N}]/u.test(r.text.slice(r.name.length))) tr.removeMark(r.from + r.name.length, r.to, mk(r))
    else tr.removeMark(r.from, r.to, mk(r))
  }
  return tr.docChanged ? tr : null
}

// the most named of several people with one name is the one that is meant, when the others are hardly ever named
const usual = (l: Ent[]): Ent | null => { if (l.length === 1) return l[0]; const o = [...l].sort((a, b) => b.count - a.count); return o[0].count >= 50 && o[0].count >= 10 * (o[1]?.count || 0) ? o[0] : null }
export const span = (a: Record<string, string>) => W.create({ t: 'span', a })
// all: also the words at the cursor
export function find(s: EditorState, E: Ents | null, S: Said, all: boolean): Transaction | null {
  const tr = s.tr, { empty, from: caret } = s.selection, at = !all && empty ? caret : -1, had = new Set(runs(s.doc).filter(r => r.kind === 'topic').map(r => r.mark.attrs.a['data-t'] as string))
  s.doc.descendants((n, p) => {
    if (n.type === schema.nodes.head) return false
    if (!n.isText) return true
    if (n.marks.some(m => BUSY.test(cls(m)) || (m.type === W && m.attrs.t === 'a'))) return false
    const t = n.text!, here = at >= p && at <= p + t.length, taken: [number, number][] = []
    if (E && !here && !n.marks.some(m => m.type === M.b)) { // names wait until the cursor is somewhere else
      E.rx.lastIndex = 0
      for (let m; (m = E.rx.exec(t));) {
        const name = m[2], i = m.index + m[1].length, z = i + name.length, book = isBook(name), l = E.by[name] ?? [], pick = S.picks[name]
        if ((book && /^\s?\d/.test(t.slice(z))) || pick === '-' || !l.length) continue
        const f = pick && E.get(pick) ? E.get(pick)! : book ? null : usual(l)
        tr.addMark(p + i, p + z, span(f ? { 'data-name': name, class: 'ent', 'data-id': f.id, ...(pick && l.length > 1 ? { 'data-amb': '1' } : {}) } : { 'data-name': name, class: 'amb' })); taken.push([i, z])
      }
    }
    const rx = /[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]{3,}/g
    for (let m; (m = rx.exec(t));) {
      const w = m[0], i = m.index, z = i + w.length, k = trKey(w), low = w.toLowerCase()
      if (taken.some(([a, b]) => a < z && b > i) || (here && at >= p + i && at <= p + z)) continue
      if (Object.hasOwn(words, k) && !S.no['w:' + k]) tr.addMark(p + i, p + z, span({ class: 'word', 'data-k': words[k], 'data-name': w }))
      else if (Object.hasOwn(topics, low) && !S.no['t:' + low] && !had.has(low)) { had.add(low); tr.addMark(p + i, p + z, span({ class: 'topic', 'data-t': low, 'data-name': w })) } // a topic once in a note
    }
    return false
  })
  return tr.docChanged ? tr.setMeta(LINK, 'made').setMeta('addToHistory', false) : null
}

// ---------- what the menus do: each is one step that Undo takes back
export const plain = (v: EditorView, r: Run) => v.dispatch(v.state.tr.removeMark(r.from, r.to, mk(r)).addMark(r.from, r.to, span({ class: 'nolk', 'data-name': r.text })).setMeta(LINK, 'made'))
export const free = (v: EditorView, l: Run[]) => { const tr = v.state.tr; l.forEach(r => tr.removeMark(r.from, r.to, mk(r))); v.dispatch(tr.setMeta(LINK, 'made')) }
export const setTo = (v: EditorView, l: Run[], a: Record<string, string | null>) => { const tr = v.state.tr; l.forEach(r => alter(tr, r, a)); v.dispatch(tr.setMeta(LINK, 'made')) }

export type Card = { key: string; run: Run; host: HTMLElement }
const isOpen = (r: Run) => r.kind !== 'nolk' && r.kind !== 'amb' && r.mark.attrs.a['data-open'] !== undefined
export const openOnes = (d: PM) => every(d).filter(isOpen), ables = (d: PM) => every(d).filter(r => r.kind !== 'nolk' && r.kind !== 'amb')
// a card stands under the paragraph of its link. Its box is made here and filled by the page (Cards.tsx); it is never part of the note
function boxes(d: PM, tap: number | null): DecorationSet {
  const out: Decoration[] = [], count: Record<string, number> = {}
  for (const r of openOnes(d)) {
    const base = `${r.kind}:${JSON.stringify(r.mark.attrs.a)}`, key = `${base}:${count[base] = (count[base] ?? -1) + 1}`, $p = d.resolve(r.from)
    let at = $p.after($p.depth); if ($p.parent.type === schema.nodes.bare && $p.node(-1).type !== schema.nodes.item) at = $p.after($p.depth - 1)
    out.push(Decoration.widget(at, () => { const e = document.createElement('div'); e.className = 'nc-card'; e.contentEditable = 'false'; e.dataset.key = key; return e }, { key, side: -1, ignoreSelection: true, stopEvent: () => true, run: r } as never))
  }
  const t = tap === null ? null : runAt(d, tap); if (t) out.push(Decoration.inline(t.from, t.to, { class: 'nctap' }))
  return DecorationSet.create(d, out)
}
export function cardsOf(v: EditorView): Card[] {
  const l = openOnes(v.state.doc), h = [...v.dom.querySelectorAll<HTMLElement>('.nc-card')]
  return h.flatMap((host, i) => l[i] ? [{ key: host.dataset.key!, run: l[i], host }] : [])
}
export const auto = (o: { E: () => Ents | null; said: () => Said; busy: () => boolean; cards: () => void }) => {
  let timer = 0
  const link = (v: EditorView, all: boolean) => { if (v.isDestroyed || o.busy()) return; const t = find(v.state, o.E(), o.said(), all); if (t) v.dispatch(t) }
  return {
    link,
    plugin: new Plugin<{ tap: number | null; set: DecorationSet }>({
      key: AUTO,
      state: {
        init: (_c, s) => ({ tap: null, set: boxes(s.doc, null) }),
        apply: (tr, was, _old, s) => { const m = tr.getMeta(AUTO) as { tap: number | null } | undefined, tap = m ? m.tap : was.tap === null ? null : tr.mapping.map(was.tap); return tr.docChanged || m ? { tap, set: boxes(s.doc, tap) } : was },
      },
      props: { decorations: s => AUTO.getState(s)!.set },
      appendTransaction: (trs, _o, s) => o.busy() || !trs.some(t => t.docChanged) || trs.some(t => isHistoryTransaction(t)) ? null : tidy(s),
      view: () => { o.cards(); return {
        update(v, was) { if (was.doc.eq(v.state.doc)) return; o.cards(); clearTimeout(timer); timer = window.setTimeout(() => link(v, false), 500) },
        destroy() { clearTimeout(timer) },
      } },
    }),
  }
}
