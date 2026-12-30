import { memo, useEffect, useRef, useState, type ReactNode } from 'react'
import { useFile } from '../lib/files'
import { Pick, Strip, useKept } from '../library/parts'
import { link } from '../study/text'
import type { Ents } from '../study/data'
import type { Lex } from '../study/words'
import { peek } from '../lib/nav'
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
export function Rows<T>({ list, row, id, size = 40, after, className }: { className?: string; list: T[]; row: RowOf<T>; id: string; size?: number; after?: ReactNode }) {
  const [n, setN] = useKept('n:' + id, 1), end = useRef<HTMLLIElement>(null), more = list.length > n * size
  useEffect(() => { const e = end.current; if (!more || !e) return; const o = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) setN(n + 1) }, { root: e.closest('.overflow-y-auto'), rootMargin: '1400px' }); o.observe(e); return () => o.disconnect() }, [more, n])
  return <><ul className={className}>{Array.from({ length: Math.ceil(Math.min(list.length, n * size) / size) }, (_, i) => <Part key={i} list={list} row={row} from={i * size} size={size} />)}{more && <li ref={end} aria-hidden="true" className="h-10" />}</ul>{!more && after}</>
}

export const Go = () => <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-muted opacity-60"><path d="m9 18 6-6-6-6" /></svg>
export type PillOf = { k: string; t: string; n?: string; on: boolean; go: () => void }
const OUT = '-mx-[20px] px-[20px]'
// filters in a row that goes sideways, with how many each one holds
export function Pills({ name, list, children, flat }: { name: string; list: PillOf[]; children?: ReactNode; flat?: boolean }) {
  return flat ? <div role="group" aria-label={name} className={`row0 flex flex-none gap-[8px] overflow-x-auto overflow-y-hidden ${OUT}`}>{list.map(p => <Pill key={p.k} p={p} />)}{children}</div>
    : <Strip name={name} now={list.find(p => p.on)?.k} className={`${OUT} pt-[2px] pb-[2px]`}>{list.map(p => <Pill key={p.k} p={p} />)}{children}</Strip>
}
export const Pill = ({ p, pad }: { p: PillOf; pad?: string }) => <Pick on={p.on} go={p.go} className={pad}>{p.t}{p.n && <> <span className={p.on ? 'font-medium' : 'font-medium opacity-70'}>{p.n}</span></>}</Pick>
export const Hit = ({ children }: { children: ReactNode }) => <mark className="-mx-[2px] rounded-[4px] bg-[color-mix(in_srgb,var(--primary)_16%,transparent)] px-[2px] font-bold text-current">{children}</mark>

// the text of a verse with the word marked, and people and places as links; a name that is itself the word is both
export function Marked({ t, w, E }: { t: string; w: string; E: Ents | null }) {
  const rx = hitOf(w), cut = (x: string) => { const o: ReactNode[] = []; let m: RegExpExecArray | null, i = 0; while (x && (m = rx.exec(x))) { if (m.index) o.push(<span key={i++}>{x.slice(0, m.index)}</span>); o.push(<Hit key={i++}>{m[0]}</Hit>); x = x.slice(m.index + m[0].length) } if (x) o.push(<span key={i}>{x}</span>); return o }
  return <>{(E ? link(E, [t])[0] : [{ t }]).map((s, i) => s.to ? <button key={i} type="button" className="inline text-ent underline decoration-dashed decoration-[1.5px] underline-offset-[3px]" onClick={e => { e.stopPropagation(); peek(s.to!) }}>{cut(s.t)}</button> : <span key={i}>{cut(s.t)}</span>)}</>
}
// how often, as a bar beside the number
export const Bar = ({ part }: { part: number }) => <span aria-hidden="true" className="h-[10px] min-w-0 flex-1 overflow-hidden rounded-[5px] bg-chip"><i className="block h-[10px] rounded-[5px] bg-primary" style={{ width: `${Math.max(1.5, part * 100).toFixed(1)}%` }} /></span>
