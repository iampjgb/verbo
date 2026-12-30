import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import { useFile } from '../lib/files'
import { useKept } from '../library/parts'
import { link } from '../study/text'
import type { Ents } from '../study/data'
import type { Lex } from '../study/words'
import { peek } from '../lib/nav'
import { Icon } from '../ui/Icon'
import { hitOf, type Lexes } from './data'

export const LEXF = ['lex/G.json', 'lex/H.json']
const both = new WeakMap<Lex, Lexes>()
export function useLex(on = true): Lexes | null {
  const G = useFile<Lex>(on ? LEXF[0] : null), H = useFile<Lex>(on ? LEXF[1] : null)
  if (!G || !H) return null
  let L = both.get(G); if (!L) both.set(G, L = { G, H })
  return L
}
// a list that is made in short steps from a file, once the file is here
export function useMade<T>(D: T | undefined | null, make: (D: T) => Promise<void>): boolean {
  const [ok, setOk] = useState<unknown>(null)
  useEffect(() => { if (!D) return; let on = true; void make(D).then(() => { if (on) setOk(D) }); return () => { on = false } }, [D, make])
  return !!D && ok === D
}

// A long list is drawn in parts of 40, more as the end comes near. A part that stands is not drawn again, so row must stay the same function.
type RowOf<T> = (x: T, i: number) => ReactNode
const Part = memo(function Part<T>({ list, row, from, size }: { list: T[]; row: RowOf<T>; from: number; size: number }) { return <>{list.slice(from, from + size).map((x, i) => row(x, from + i))}</> }) as <T>(p: { list: T[]; row: RowOf<T>; from: number; size: number }) => ReactNode
export function Rows<T>({ list, row, id, size = 40, after }: { list: T[]; row: RowOf<T>; id: string; size?: number; after?: ReactNode }) {
  const [n, setN] = useKept('n:' + id, 1), end = useRef<HTMLLIElement>(null), more = list.length > n * size
  useEffect(() => { const e = end.current; if (!more || !e) return; const o = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) setN(n + 1) }, { root: e.closest('.overflow-y-auto'), rootMargin: '1400px' }); o.observe(e); return () => o.disconnect() }, [more, n])
  return <><ul>{Array.from({ length: Math.ceil(Math.min(list.length, n * size) / size) }, (_, i) => <Part key={i} list={list} row={row} from={i * size} size={size} />)}{more && <li ref={end} aria-hidden="true" className="h-10" />}</ul>{!more && after}</>
}

export const Go = () => <span className="flex-none text-muted"><Icon n="next" size={18} /></span>
export function Seg<T extends string>({ name, list, now, on }: { name: string; list: [T, string][]; now: T; on: (k: T) => void }) {
  return <div role="group" aria-label={name} className="flex rounded-[26px] bg-chip p-1">{list.map(([k, t]) => <button key={k} type="button" aria-pressed={now === k} onClick={() => on(k)} className={`min-h-11 min-w-0 flex-1 rounded-full px-1 text-center text-[.875rem] font-semibold ${now === k ? 'bg-surface shadow-1' : 'text-ink2'}`}>{t}</button>)}</div>
}
export type PillOf = { k: string; t: string; n?: string; on: boolean; go: () => void }
export function Pills({ name, list, children }: { name: string; list: PillOf[]; children?: ReactNode }) {
  return <div role="group" aria-label={name} className="row0 -mx-5 flex gap-2 overflow-x-auto overflow-y-hidden px-5 py-1 lg:flex-wrap">{list.map(p => <Pill key={p.k} p={p} />)}{children}</div>
}
export const pill = (on: boolean) => `inline-flex min-h-11 flex-none items-center gap-1.5 rounded-full border px-4 text-[.875rem] whitespace-nowrap ${on ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink2'}`
export const Pill = ({ p }: { p: PillOf }) => <button type="button" aria-pressed={p.on} onClick={p.go} className={pill(p.on)}>{p.t}{p.n && <span className={p.on ? '' : 'text-muted'}>{p.n}</span>}</button>
export const Lead = ({ children }: { children: ReactNode }) => <h2 className="mt-5 mb-1.5 text-[.875rem] font-semibold text-muted">{children}</h2>
export const Hit = ({ children }: { children: ReactNode }) => <mark className="rounded bg-[color-mix(in_srgb,var(--primary)_16%,transparent)] font-bold text-current">{children}</mark>

// the text of a verse with the word marked, and people and places as links; a name that is itself the word is both
export function Marked({ t, w, E }: { t: string; w: string; E: Ents | null }) {
  const rx = hitOf(w), cut = (x: string) => { const o: ReactNode[] = []; let m: RegExpExecArray | null, i = 0; while (x && (m = rx.exec(x))) { if (m.index) o.push(<span key={i++}>{x.slice(0, m.index)}</span>); o.push(<Hit key={i++}>{m[0]}</Hit>); x = x.slice(m.index + m[0].length) } if (x) o.push(<span key={i}>{x}</span>); return o }
  return <>{(E ? link(E, [t])[0] : [{ t }]).map((s, i) => s.to ? <button key={i} type="button" className="lk" onClick={e => { e.stopPropagation(); peek(s.to!) }}>{cut(s.t)}</button> : <span key={i}>{cut(s.t)}</span>)}</>
}
// how often, as a bar beside the number
export const Bar = ({ part }: { part: number }) => <span aria-hidden="true" className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-chip"><span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(1.5, part * 100).toFixed(1)}%` }} /></span>
