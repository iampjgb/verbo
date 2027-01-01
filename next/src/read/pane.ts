import type { Dispatch, RefObject, SetStateAction } from 'react'
import type { Go } from '../App'
import type { Anchor, Jump } from './endless'

// What the reader gives to every layout. Each layout draws the text under the top bar, the reader draws the bar, the verse bar and the sheets
export type Sel = number[] | null // [chapter 0 to 1188, verse, verse, …]
export type PaneProps = {
  jump: Jump; go: Go
  sel: Sel; setSel: Dispatch<SetStateAction<Sel>>
  lit?: Sel // the verse whose Study stands beside the text on a wide screen: marked as picked, with no menu
  beside?: (i: number, v: number) => boolean // there a tap on a verse opens its Study: true when it did
  bars: boolean; setBars: (on: boolean) => void
  cur: (i: number) => void // which chapter is being read
  top: RefObject<(() => Anchor) | null> // Listen asks here for the verse at the top
  links: (at: number, v: number) => void // a cross-reference letter was tapped
}
// a tap on a verse (data-go="chapter-verse"), on its cross-reference letter (data-x too) or beside them
export const tap = (p: PaneProps) => (e: React.MouseEvent | React.KeyboardEvent) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('[data-go]')
  if (!t) return p.setSel(null)
  const [i, v] = t.dataset.go!.split('-').map(Number)
  if (t.dataset.x) return p.links(i, v)
  if (p.beside?.(i, v)) return
  // as in the live app: the same verse again closes the menu, another one makes a row of verses from the first to the last, and after that a tap begins anew
  p.setSel(s => {
    if (!s || s[0] !== i || s.length > 2) return [i, v]
    if (s[1] === v) return null
    const lo = Math.min(s[1], v), hi = Math.max(s[1], v); return [i, ...Array.from({ length: hi - lo + 1 }, (_, k) => lo + k)]
  })
}
export const keys = (act: (e: React.KeyboardEvent) => void) => (e: React.KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).dataset.go) { e.preventDefault(); act(e) } }
