import type { Dir } from './turn'

// Where the next or the previous page of a scrolling chapter starts: always at a whole line, and a new chapter at the top of its page.
// inset is the part of the top that lies under the bar. The answer is a scrollTop, or null at the end of the text
const rows = (sc: HTMLElement) => [...sc.querySelectorAll<HTMLElement>('[data-ch] > *')]

// the top of the line that y cuts through, or y itself when it cuts none
function cut(sc: HTMLElement, y: number) {
  const tops: [number, number][] = []
  for (const e of rows(sc)) {
    const r = e.getBoundingClientRect(); if (r.bottom < y - 80 || r.top > y + 80) continue
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), g = document.createRange()
    while (w.nextNode()) { g.selectNodeContents(w.currentNode); for (const q of g.getClientRects()) if (q.width && q.height < 200) tops.push([q.top, q.bottom]) }
  }
  for (let n = 0; n < 6; n++) { const up = Math.min(y, ...tops.filter(q => q[0] < y - 1 && q[1] > y + .5).map(q => q[0])); if (up >= y - .5) break; y = up }
  return y
}
export function pageTo(sc: HTMLElement, inset: number, dir: Dir): number | null {
  const r = sc.getBoundingClientRect(), end = Math.max(0, sc.scrollHeight - sc.clientHeight), now = sc.scrollTop, T = r.top + inset + 5, B = r.bottom - 10
  const titles = [...sc.querySelectorAll('[data-ch] > h2')].map(h => h.getBoundingClientRect().top)
  if (dir > 0) {
    if (now >= end - 2) return null
    const verses = [...sc.querySelectorAll('.verse')].map(v => v.getBoundingClientRect().bottom)
    // the next chapter's title, once nothing before it is left to read
    const next = titles.find(y => { if (y <= T + 40 || y > B + 400) return false; const last = verses.filter(q => q <= y + 2).pop(); return last === undefined ? y < B : last <= B + 2 })
    if (next !== undefined) return Math.min(end, now + next - T)
    const c = cut(sc, B), to = B - c < r.height / 2 ? now + c - T : 0
    return Math.min(end, to > now + 40 ? to : now + B - T)
  }
  if (now <= 2) return null
  const before = titles.filter(y => y < T - 6).pop(), line = parseFloat(getComputedStyle(sc.querySelector('[data-ch]')!).lineHeight) || 30, step = Math.max(80, B - T - line)
  if (before !== undefined && T - before <= step) return Math.max(0, now - (T - before))
  sc.scrollTop = Math.max(0, now - step)
  const c = cut(sc, T), to = Math.max(0, sc.scrollTop - (T - c)); sc.scrollTop = now
  return to
}
// a picture of the page for the paper that curls: only the rows in view, so a turn starts at once in long chapters
export function copyRows(sc: HTMLElement): HTMLElement {
  const box = sc.getBoundingClientRect(), page = sc.cloneNode(false) as HTMLElement, body = sc.firstElementChild!.cloneNode(false) as HTMLElement
  Object.assign(body.style, { position: 'absolute', inset: '0', margin: '0', padding: '0', maxWidth: 'none' }); page.append(body)
  for (const e of rows(sc)) {
    const r = e.getBoundingClientRect(); if (!r.height || r.bottom < box.top - 40 || r.top > box.bottom + 40) continue
    const at = e.parentElement!.cloneNode(false) as HTMLElement, one = e.cloneNode(true) as HTMLElement
    Object.assign(at.style, { position: 'absolute', left: r.left - box.left + 'px', top: r.top - box.top + 'px', width: r.width + 'px', margin: '0', padding: '0' })
    Object.assign(one.style, { margin: '0', width: '100%', boxSizing: 'border-box' }); at.append(one); body.append(at)
  }
  return page
}
