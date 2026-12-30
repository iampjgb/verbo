import { useEffect, useMemo, type ReactNode } from 'react'
import { bookName } from '../lib/bible'
import { retry, useData } from '../lib/data'
import { About, textIsIn, useLate } from './extras'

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

// the name of the chapter, the way to the book's introduction, and in the gospels the chapters that tell the same
export function Head({ i, b, c, ver, par }: { i: number; b: number; c: number; ver: string; par: boolean }) {
  useEffect(textIsIn, []) // what finds the parallels comes after the text
  const M = useLate(), file = M && par && b > 38 ? M.parFile(b) : null, H = useData<never>(file), name = bookName(b, ver)
  const line = useMemo(() => M && H ? M.between(b, c, ver, {}, H, undefined, undefined).line : null, [M, H, b, c, ver])
  return <>
    <h2 id={`c${i}`} data-at className="mb-[6px] font-serif text-[26px] leading-[1.2] font-semibold">{name} {c}</h2>
    {c === 1 && <About b={b} />}
    {line && <button type="button" onClick={() => void import('./below').then(m => m.openBelow(line.res))} className="relative mb-[10px] flex min-h-[36px] w-fit items-center rounded-full bg-chip px-[12px] py-[6px] text-left font-sans text-[13px] leading-[1.3] font-semibold text-ref after:absolute after:inset-x-0 after:-inset-y-[5px] after:content-[''] active:opacity-70">{line.text}</button>}
  </>
}
