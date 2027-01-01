import type { At } from '../../lib/nav'
import type { Name } from '../../read/split-names'

export type Find = (t: string, lean: boolean) => Name[] // lean: the words stand in italics
// the names in the text become links, beside the references that dress() made
export function putNames(root: HTMLElement, find: Find, to: Map<string, At>) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L: globalThis.Text[] = []
  while (w.nextNode()) { const x = w.currentNode as globalThis.Text; if (x.data.length > 3 && !x.parentElement?.closest('a,button,sup,.nolk')) L.push(x) }
  for (const x of L) {
    const hits = find(x.data, !!x.parentElement?.closest('i,em,cite')); if (!hits.length) continue
    const f = document.createDocumentFragment(); let at = 0
    for (const h of hits) {
      if (h.i > at) f.append(x.data.slice(at, h.i))
      const a = document.createElement('a'), id = String(to.size); to.set(id, h.to)
      a.textContent = h.t; a.className = h.to.kind === 'word' ? 'uword' : 'uent'; a.dataset.to = id; a.setAttribute('role', 'button'); a.tabIndex = 0; f.append(a); at = h.i + h.t.length
    }
    if (at < x.data.length) f.append(x.data.slice(at))
    x.replaceWith(f)
  }
}
