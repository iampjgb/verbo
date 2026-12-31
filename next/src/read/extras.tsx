import { lazy, useMemo, useSyncExternalStore, type RefObject } from 'react'
import { BOOKS, CHAPTERS, bookName, headFile, type Heads } from '../lib/bible'
import { isBad, useData } from '../lib/data'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'

// What stands between the verses besides the Bible's own words: headings, "Also in" lines, pictures and the row about the book.
// Only this small part is in the start of the app. The rest (extras.load.ts, names, the large picture) comes once the first text is on the screen
export type Extra = { par?: { text: string; res: string }; pic?: { src: string; name: string; id: string; ref: string; wide: boolean } }
export type Extras = { v: Record<number, Extra>; line: { text: string; res: string } | null }
const NONE: Extras = { v: {}, line: null }

type Load = typeof import('./extras.load')
let mod: Load | null = null, asked = false
const subs = new Set<() => void>()
// called when a chapter shows its text: what isn't needed to read waits for a quiet moment
export function textIsIn() {
  if (asked) return
  asked = true
  setTimeout(() => void import('./extras.load').then(m => { mod = m; subs.forEach(f => f()) }, () => { asked = false }), 250)
  setTimeout(() => { void import('./Passage').catch(() => {}); void import('../menu/display').catch(() => {}) }, 1500)
}
export const useLate = () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => mod)

// a second later still: the names of people and places, which need large files
let calm = false, waits = false
const hush = new Set<() => void>()
export function useQuiet() {
  const late = useLate()
  if (late && !waits) { waits = true; setTimeout(() => { calm = true; hush.forEach(f => f()) }, 900) }
  return useSyncExternalStore(f => { hush.add(f); return () => { hush.delete(f) } }, () => calm)
}

export type Head = { h?: string; s?: string }
// the headings of a chapter: one title and one small line for a verse, as in the live app. tag: whose headings they are when this Bible has none of its own
export function useHeads(i: number, ver: string): { at: Record<number, Head>; tag: string } {
  const { b, c } = CHAPTERS[i], f = headFile(ver), own = useData<Heads>(f), gone = !!f && f !== 'heads.json' && isBad(f), bsb = useData<Heads>(gone ? 'heads.json' : null)
  const L = f && (gone ? bsb : own)?.[BOOKS[b][0]]?.[c]
  const at = useMemo(() => { const m: Record<number, Head> = {}; for (const [v, t, k] of L || []) { const x = m[v] ??= {}; if (!k) x.h = t; else if (!x.s || k !== 'qa') x.s = t } return m }, [L])
  return { at, tag: gone ? 'BSB' : ver === 'ADB' ? 'ASD' : f === 'heads.json' && ver !== 'BSB' ? 'BSB' : '' }
}

// the parallel passages and pictures of a chapter; empty until they have loaded, and where they are switched off
// art: false for a layout without pictures
export function useExtras(i: number, ver: string, heads: Record<number, Head>, art = true): Extras {
  const { b, c } = CHAPTERS[i], M = useLate(), prefs = useStore('prefs'), par = prefs.par, pics = art && prefs.pics
  const pf = M && par ? M.parFile(b) : null, P = useData<never>(pf), S = useData<never>(M && pics ? 'scene/scenes5.json' : null), B = useData<Heads>(M && pics ? 'heads.json' : null)
  return useMemo(() => M ? M.between(b, c, ver, heads, pf ? P : undefined, pics ? S : undefined, B) : NONE, [M, b, c, ver, heads, pf, P, pics, S, B])
}

const below = (res: string) => void import('./below').then(m => m.openBelow(res))
// "Also in Mark and Luke" above a verse
export const Also = ({ x }: { x: NonNullable<Extra['par']> }) => (
  <p className="mt-[2px] mb-[6px] flex flex-wrap items-center gap-x-[10px] font-sans text-[13px] leading-[1.3] font-medium text-muted">
    <button type="button" onClick={e => { e.stopPropagation(); below(x.res) }} className="min-h-[44px] rounded-[22px] bg-chip px-[15px] text-left font-sans text-[14px] leading-[normal] font-semibold active:opacity-70">{x.text}</button>
  </p>
)
// the same line in two columns: plain words, set in the lines of the text
export const AlsoLine = ({ x }: { x: NonNullable<Extra['par']> }) => <p className="text-[.82em]"><button type="button" onClick={e => { e.stopPropagation(); below(x.res) }} className="pr-[8px] text-center text-link">{x.text}</button></p>
// "Parallels: Matthew 14 · Mark 6" under the name of the chapter
export const Parallels = ({ x }: { x: NonNullable<Extras['line']> }) => <button type="button" onClick={e => { e.stopPropagation(); below(x.res) }} className="relative mb-[10px] flex min-h-[36px] w-fit items-center rounded-full bg-chip px-[12px] py-[6px] text-left font-sans text-[13px] leading-[1.3] font-semibold text-ink after:absolute after:-inset-y-[5px] after:inset-x-0 after:content-[''] active:opacity-70">{x.text}</button>
// the small picture beside a heading; the text runs around it
export const Pic = ({ x, small, open }: { x: NonNullable<Extra['pic']>; small: boolean; open: (x: NonNullable<Extra['pic']>) => void }) => <button type="button" aria-label={`Picture: ${x.name}`} onClick={e => { e.stopPropagation(); open(x) }} style={{ backgroundImage: `url("${x.src}")` }} className={`pic float-right ml-[12px] rounded-[14px] bg-chip bg-cover bg-center bg-no-repeat active:opacity-70 ${small ? 'mt-[8px] h-[52px] w-[52px]' : 'mt-[14px] mb-[4px] h-[68px] w-[68px]'}`} />
// the row above the first chapter of a book
export function About({ b }: { b: number }) {
  const { ver } = useStore('prefs')
  return (
    <button type="button" onClick={e => { e.stopPropagation(); push(`library/intro/${b}`) }} className="mt-[2px] mb-[14px] flex min-h-[52px] w-full items-center gap-[12px] rounded-[14px] bg-surface px-[14px] py-[10px] text-left font-sans text-ink active:opacity-70">
      <span className="min-w-0 flex-1"><b className="block text-[15.5px] leading-[1.35] font-semibold">{`About ${bookName(b, ver)}`}</b><small className="block text-[13.5px] leading-[1.4] text-muted">Author, date and message</small></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
    </button>
  )
}

// People and places in the text that open their drawer. box: the element with the verses of this chapter (.verse[data-v] > .t).
// all: also look for the names of the chapter's own people and places; without it only the few names that need no file. sig: changes when the colours of verses change
export type NamesProps = { box: RefObject<HTMLElement | null>; i: number; ver: string; all: boolean; sig: string }
export const Names = lazy(() => import('./extras.names'))
export const Picture = lazy(() => import('./extras.picture'))
