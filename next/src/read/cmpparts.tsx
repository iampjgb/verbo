import type { ReactNode } from 'react'
import { BOOKS, bookName } from '../lib/bible'
import { retry, useData } from '../lib/data'
import { peek, push } from '../lib/nav'

// The parts Compare and word by word share. Text and titles in the reader keep their size when the app's own text grows, so sizes here are in px
export const Num = ({ n }: { n: string | number }) => <span className="mr-[4px] align-[.45em] font-sans text-[.6em] font-semibold text-muted">{n}</span>

// the words of a verse that can be picked, and its cross-reference letter
export function Verse({ i, n, on, num, letter, quiet, name, children }: { i: number; n: number; on: boolean; num?: string | number; letter?: string; quiet: boolean; name: string; children: ReactNode }) {
  return <>
    <span role="button" tabIndex={0} aria-pressed={on} data-go={`${i}-${n}`} className="cursor-pointer focus-visible:rounded-[3px] focus-visible:outline-2 focus-visible:outline-ref">{num !== undefined && <Num n={num} />}{children}</span>
    {letter && <span role="button" tabIndex={0} data-go={`${i}-${n}`} data-x="1" aria-label={`${letter}, cross-references for ${name}:${n}`} className={`relative ml-[2px] cursor-pointer align-[.45em] font-sans text-[.68em] leading-none font-semibold whitespace-nowrap underline decoration-dotted underline-offset-2 select-none after:absolute after:top-1/2 after:left-1/2 after:h-[44px] after:w-[44px] after:-translate-1/2 after:content-[''] focus-visible:rounded-[3px] focus-visible:outline-2 focus-visible:outline-ref ${quiet ? '' : 'text-ref'}`}><span aria-hidden="true">{'\u2060'}{letter}</span></span>}
  </>
}
export const Again = ({ file }: { file: string }) => <button type="button" className="min-h-[32px] font-sans text-[14px] font-semibold text-[var(--link)] underline" onClick={() => retry(file)}>Try again</button>

type Event = { s: Record<string, number[]> }
const GOSPELS = ['Matthew', 'Mark', 'Luke', 'John']
function parallels(H: Event[] | undefined, b: number, c: number): string {
  const me = BOOKS[b][0], out = new Set<string>()
  if (!GOSPELS.includes(me)) return ''
  for (const e of H ?? []) if (e.s[me] && e.s[me][0] <= c && e.s[me][2] >= c) for (const g of GOSPELS) if (g !== me && e.s[g]) out.add(`${g} ${e.s[g][0]}`)
  const key = (t: string) => { const [g, n] = t.split(' '); return GOSPELS.indexOf(g) * 100 + +n }, L = [...out].sort((x, y) => key(x) - key(y))
  return L.length ? `Parallels: ${L.slice(0, 5).join(' · ')}${L.length > 5 ? ' …' : ''}` : ''
}
// the name of the chapter, the way to the book's introduction, and in the gospels the chapters that tell the same
export function Head({ i, b, c, ver, par }: { i: number; b: number; c: number; ver: string; par: boolean }) {
  const p = parallels(useData<Event[]>(par && GOSPELS.includes(BOOKS[b][0]) ? 'harmony.json' : null), b, c), name = bookName(b, ver)
  return <>
    <h2 id={`c${i}`} data-at className="mb-[6px] font-serif text-[26px] leading-[1.2] font-semibold">{name} {c}</h2>
    {c === 1 && (
      <button type="button" onClick={() => push(`library/intro/${b}`)} className="mt-[2px] mb-[14px] flex min-h-[52px] w-full items-center gap-[12px] rounded-[14px] bg-surface px-[14px] py-[10px] font-sans active:opacity-70">
        <span className="min-w-0 flex-1"><b className="block text-[15.5px] leading-[1.35] font-semibold">About {name}</b><small className="block text-[13.5px] leading-[1.4] text-muted">Author, date and message</small></span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
      </button>)}
    {p && <button type="button" onClick={() => peek({ kind: 'study', b, c })} className="relative mb-[10px] flex min-h-[36px] w-fit items-center rounded-full bg-chip px-[12px] py-[6px] font-sans text-[13px] leading-[1.3] font-semibold text-ref after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] active:opacity-70">{p}</button>}
  </>
}
