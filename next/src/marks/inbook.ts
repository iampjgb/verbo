// Highlights and bookmarks in a library book, shown on its pages (the live app's urHl* and urBm*): a highlight is found again by its words in its section,
// a bookmark by the first words of the page it was made on. What can't be found any more is left out of the page, and stays in Your marks.
import { get } from '../lib/store'
import { paper } from '../read/marks'

const SKIP = '.bbm' // the words inside a highlight still count; a bookmark's own sign doesn't
// the text of a section, with spaces made single, and where each letter of it is in the page
function text(box: HTMLElement): { s: string; at: [Text, number][] } {
  let s = '', sp = true; const at: [Text, number][] = []
  const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement?.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) })
  for (let n = w.nextNode() as Text | null; n; n = w.nextNode() as Text | null) {
    const v = n.nodeValue ?? ''
    for (let i = 0; i < v.length; i++) { const c = v[i], white = /\s/.test(c); if (white && sp) continue; s += white ? ' ' : c; at.push([n, i]); sp = white }
  }
  return { s, at }
}
const flat = (q: string) => q.replace(/\s+/g, ' ').trim()
// the words as they were marked, or the same words in other capitals (the live app and the trial can make a book's text a little differently)
const find = (s: string, q: string) => { const a = s.indexOf(q); if (a >= 0) return a; const l = s.toLowerCase(); return l.length === s.length ? l.indexOf(q.toLowerCase()) : -1 }
// the words from a to z (in the flat text), each piece of text wrapped in its own mark
function wrap(at: [Text, number][], a: number, z: number, make: () => HTMLElement) {
  const parts = new Map<Text, [number, number]>()
  for (let k = a; k < z; k++) { const [n, i] = at[k], p = parts.get(n); parts.set(n, p ? [p[0], i + 1] : [i, i + 1]) }
  for (const [n, [i, j]] of parts) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, j); const m = make(); try { r.surroundContents(m) } catch { /* a piece that can't be wrapped stays as it is */ } }
}

// box: one section of the book on the page; work: the book's id; sec: which section
export function paint(box: HTMLElement, work: string, sec: number) {
  box.querySelectorAll('mark.bhl').forEach(m => m.replaceWith(...m.childNodes))
  box.querySelectorAll('.bbm').forEach(m => m.remove())
  box.normalize()
  const hls = get('bookhl').list.filter(x => x.work === work && x.sec === sec), bms = get('bookbm').list.filter(x => x.work === work && x.sec === sec)
  if (!hls.length && !bms.length) return
  const pal = paper(get('prefs').theme === 'dark')
  for (const h of hls) {
    const T = text(box), q = flat(h.q), a = q ? find(T.s, q) : -1; if (a < 0) continue
    wrap(T.at, a, a + q.length, () => { const m = document.createElement('mark'); m.className = 'bhl'; m.dataset.c = h.c; m.style.background = pal[h.c] ?? pal.gold; m.style.color = 'inherit'; return m })
  }
  for (const b of bms) {
    const T = text(box), q = flat(b.q), a = q ? find(T.s, q) : -1; if (a < 0) continue
    const el = T.at[a][0].parentElement?.closest('p,h1,h2,h3,h4,h5,h6,li,blockquote,div'); if (!el || !box.contains(el)) continue
    const s = document.createElement('span'); s.className = 'bbm'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', `Bookmark${b.label ? `: ${b.label}` : ''}`)
    s.innerHTML = '<svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true"><path d="M1 1h12v16l-6-4-6 4z" fill="currentColor"/></svg>'
    el.prepend(s)
  }
}
