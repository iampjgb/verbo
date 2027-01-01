// Search opens a book at the place it found the words: which section, the words, and which time they come in that section (the live app's openWork(id, sec, null, words, n))
export type Find = { id: string; sec: number; t: string; n: number }
// it stays a few seconds, for a page that is drawn twice while its parts load, and then it is gone
let want: Find | null = null, until = 0
export const findAt = (f: Find) => { want = f; until = Date.now() + 8000 }
export function takeFind(id: string, sec: number): Find | null { const f = Date.now() < until ? want : null; return f && f.id === id && f.sec === sec ? f : null }
export const doneFind = () => { want = null }

// the n-th time the words come in a section, as a range of the page, found letter by letter in its text
export function rangeOf(box: Element, t: string, n: number): Range | null {
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes: Text[] = [], starts: number[] = []; let all = ''
  for (let x = w.nextNode(); x; x = w.nextNode()) { nodes.push(x as Text); starts.push(all.length); all += (x as Text).data }
  const low = all.toLowerCase(), q = t.toLowerCase(); let p = -1
  for (let i = 0; i <= n; i++) { p = low.indexOf(q, p + 1); if (p < 0) return null }
  const at = (k: number): [Text, number] => { let i = starts.length - 1; while (i > 0 && starts[i] > k) i--; return [nodes[i], k - starts[i]] }
  const [a, ao] = at(p), [z, zo] = at(p + q.length - 1), r = document.createRange(); r.setStart(a, ao); r.setEnd(z, zo + 1); return r
}
