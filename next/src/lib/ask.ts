import { useEffect, useRef } from 'react'

// Another page asks a page to open one of its own drawers once it is showing: Search's Menus and tools opens Text and display, or Edit Home; a title in the catalog opens its sheet on the shelf
export type Wish = 'display' | 'version' | 'homeEdit' | 'homeBg' | 'libItem'
let want: { k: Wish; x: string } | null = null
const subs = new Set<() => void>()
export function ask(k: Wish, x = '') { want = { k, x }; subs.forEach(f => f()) }
export function useAsk(k: Wish, f: (x: string) => void) {
  const fn = useRef(f); fn.current = f
  useEffect(() => { const c = () => { if (want?.k === k) { const { x } = want; want = null; fn.current(x) } }; c(); subs.add(c); return () => { subs.delete(c) } }, [k])
}
