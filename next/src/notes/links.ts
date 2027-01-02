import { isHistoryTransaction } from 'prosemirror-history'
import type { Mark, Node as PM } from 'prosemirror-model'
import { Plugin, PluginKey, type EditorState, type Transaction } from 'prosemirror-state'
import { schema } from './html'
import { scan, target, type Hit } from './refs'

// A reference that was just typed or pasted becomes a link, kept as the live app keeps it: <span class="ref" data-r="John 3:16">.
// Only what the person touched is looked at, so opening a note or writing beside an old line never changes it
type Range = [number, number]
export const LINK = new PluginKey<Range[]>('links')
const W = schema.marks.wrap, cls = (m: Mark) => m.type === W ? ` ${m.attrs.a.class ?? ''} ` : ''
const isRef = (m: Mark) => cls(m).includes(' ref '), busy = (m: Mark) => / (ref|blink|nolk|word|topic|amb) /.test(cls(m))
const ref = (q: string, was?: Mark) => W.create({ t: 'span', a: { ...(was?.attrs.a ?? { class: 'ref' }), 'data-r': q } })
const alike = (a: Hit | null, b: Hit) => !!a && a.b === b.b && a.c === b.c && a.v === b.v && a.z === b.z

export function link(s: EditorState, done: boolean): Transaction | null {
  const R = LINK.getState(s) ?? [], tr = s.tr, seen = new Set<number>(); if (!R.length) return null
  for (const [from, to] of R) s.doc.nodesBetween(Math.max(0, from - 1), Math.min(s.doc.content.size, to + 1), (n, pos) => {
    if (!n.isTextblock) return true
    if (seen.has(pos)) return false; seen.add(pos)
    const at = pos + 1, near = R.map(([a, b]) => [a - at, b - at]).filter(([a, b]) => b >= 0 && a <= n.content.size), t = n.textBetween(0, n.content.size, undefined, '\uFFFC'), H = scan(t)
    const { $from, empty } = s.selection, caret = !done && empty && $from.parent === n ? $from.parentOffset : null, touch = (i: number, z: number) => near.some(([a, b]) => i <= b && z >= a)
    // the links that are there: true to their text, or no longer a link
    const runs: { i: number; z: number; m: Mark }[] = []
    n.forEach((c: PM, o) => { const m = c.marks.find(isRef); if (!m) return; const l = runs[runs.length - 1]; if (l && l.z === o && l.m.eq(m)) l.z = o + c.nodeSize; else runs.push({ i: o, z: o + c.nodeSize, m }) })
    for (const r of runs) if (touch(r.i, r.z)) {
      const h = H.find(x => x.i === r.i), q = r.m.attrs.a['data-r'] ?? '', mine = t.slice(r.i, r.z)
      if (h && alike(target(q), h) && h.t.length <= mine.length) continue
      if (!h && !near.some(([a, b]) => (a < r.z && b > r.i) || (a <= r.z && b >= r.z && (/\d/.test(t[r.z] ?? '') || (a === b && mine !== q))))) continue
      tr.removeMark(at + r.i, at + r.z, r.m); if (h) tr.addMark(at + h.i, at + h.i + h.t.length, ref(h.q, r.m))
    }
    // new ones, once they are finished: something else was typed after them
    for (const h of H) {
      const z = h.i + h.t.length; if (!touch(h.i, z) || runs.some(r => r.i < z && r.z > h.i)) continue
      if (caret !== null && !(z < caret && !/[\d:\-\u2010-\u2015,;]/.test(t[z] ?? '')) && caret >= h.i) continue
      let ok = true; n.nodesBetween(h.i, z, c => { if (!c.isText || c.marks.some(busy)) ok = false; return false }); if (!ok) continue
      n.nodesBetween(h.i, z, (c, o) => { for (const m of c.marks) if (/ ent /.test(cls(m))) tr.removeMark(at + Math.max(o, h.i), at + Math.min(o + c.nodeSize, z), m); return false }) // John 3:16 is a verse, not the person John
      tr.addMark(at + h.i, at + z, ref(h.q))
    }
    return false
  })
  return tr.docChanged ? tr.setMeta(LINK, 'made') : null
}
export const links = (busyNow: () => boolean) => new Plugin<Range[]>({
  key: LINK,
  state: { init: () => [], apply(tr, v) {
    if (tr.getMeta(LINK) === 'off') return []
    const l = tr.docChanged ? v.map(([a, b]): Range => [tr.mapping.map(a, -1), tr.mapping.map(b, 1)]) : v
    if (!tr.docChanged || tr.getMeta(LINK) || isHistoryTransaction(tr)) return l
    const add: Range[] = []; tr.mapping.maps.forEach((m, i) => m.forEach((_a, _b, a, b) => { const on = tr.mapping.slice(i + 1); add.push([on.map(a, -1), on.map(b, 1)]) }))
    const out: Range[] = []; for (const r of [...l, ...add].sort((x, y) => x[0] - y[0])) { const p = out[out.length - 1]; if (p && r[0] <= p[1]) p[1] = Math.max(p[1], r[1]); else out.push([...r]) } // typing on makes one range longer
    return out.slice(-200)
  } },
  appendTransaction: (trs, _old, s) => busyNow() || !trs.some(t => t.docChanged || t.selectionSet) || trs.some(t => isHistoryTransaction(t) || t.getMeta(LINK)) ? null : link(s, false),
})
