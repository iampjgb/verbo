import { useState, type ReactNode } from 'react'
import { textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { peekClose, push } from '../lib/nav'
import { useStore } from '../lib/store'
import { useFile, type Ents } from '../study/data'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { count, quick, QUICK, type Count, type Line, type Lines } from './line'
import { choose, famNote, kinRows } from './lists'
import { FILE, meaning, type Names } from './names'
import './who.css'

export const LINES = 'gen/lines1.json'
export const useLines = () => useFile<Lines>(LINES)
// a page whose middle fills the screen: the tree and the timeline
export function Frame({ title, back, tools, children }: { title: string; back: () => void; tools: ReactNode; children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">{title}</h1></header>
      <div className="flex-none px-5 pb-2.5">{tools}</div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  )
}
export const Pill = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`min-h-11 flex-none rounded-full border px-4 text-[.875rem] font-semibold ${on ? 'border-primary bg-primary text-on-primary' : 'border-control bg-surface'}`}>{children}</button>
export const Search = ({ q, set, hint }: { q: string; set: (q: string) => void; hint: string }) => <input type="search" value={q} onChange={e => set(e.target.value)} aria-label={hint} placeholder={hint} autoComplete="off" autoCorrect="off" className="h-11 w-0 min-w-0 flex-1 rounded-full border border-control bg-chip px-4 text-[max(16px,1rem)] placeholder:text-muted" />
export const Say = ({ t, l, close }: { t: string; l: string[]; close: () => void }) => <Sheet title={t} onClose={close}><div className="flex flex-col gap-3 text-[.9375rem] leading-[1.55] text-ink2">{l.map(x => <p key={x}>{x}</p>)}</div></Sheet>
const Small = ({ children }: { children: ReactNode }) => <h3 className="mb-1.5 text-[.84375rem] font-semibold text-muted">{children}</h3>

// ---------- the short card of a person in the tree or the timeline (gpVals)
export function Card({ E, G, id, to, close, here }: { E: Ents; G: Line; id: number; to: (id: number) => void; close: () => void; here?: number }) {
  const f = E.get('fp' + id), r = G.ref(id), { ver } = useStore('prefs'), T = useData<Text>(r ? textFile(ver, r.b) : null), M = useFile<Names>(FILE), m = meaning(M, id), note = G.note(id) || famNote(id)
  return (
    <Sheet title={G.name(id)} onClose={close}>
      <div className="flex flex-col gap-3.5">
        {f?.who && <p className="text-[.9375rem] leading-normal text-ink2">{f.who}</p>}
        {m && <div className="card border border-line px-4 py-3"><Small>Name means</Small><p className="-mt-1 font-serif text-[1.25rem] leading-snug font-semibold">{m.full}</p>{m.word && <p className="mt-2 flex items-baseline gap-2.5 text-[.9375rem] text-ink2"><bdi className="text-[1.25rem] text-ink">{m.word}</bdi>{m.how}</p>}{m.note && <p className="mt-2 text-[.8125rem] leading-normal text-muted">{m.note}</p>}</div>}
        {r && <div><Small>{r.t}</Small><p className="font-serif text-[1.0625rem] leading-[1.55]">{T?.[r.c]?.[r.v - 1] ?? ''}</p></div>}
        {note && <p className="text-[.875rem] leading-normal text-muted">{note}</p>}
        {kinRows(E, G, id).map(([t, l]) => <div key={t}><Small>{t}</Small><div className="flex flex-wrap gap-2">{l.map(x => <button key={x.i} type="button" onClick={() => to(x.i)} className="min-h-11 rounded-full border border-control px-4 text-[.9375rem] font-medium">{G.name(x.i)}{x.r ? ` · ${x.r}` : ''}</button>)}</div></div>)}
        {here !== id && <button type="button" className="btn w-full bg-primary text-on-primary" onClick={() => { peekClose(); push(`library/people/fp${id}`) }}>Open profile</button>}
      </div>
    </Sheet>
  )
}

// ---------- counting generations between two people (gcVals)
export function CountSheet({ E, G, a: a0, b: b0, close, show }: { E: Ents; G: Line; a: number; b: number; close: () => void; show: (to: number, trail: { ids: Record<number, 1>; open: number[] }) => void }) {
  const [a, setA] = useState(a0), [b, setB] = useState(b0), [k, setK] = useState<'' | 'a' | 'b'>(''), [q, setQ] = useState(''), hint = k === 'a' ? 'From which person?' : 'To which person?'
  const pick = (x: 'a' | 'b') => { setK(k === x ? '' : x); setQ('') }, L = k ? choose(E, G, q.trim().toLowerCase()) : null, R: Count | null = k ? null : count(G, a, b)
  const End = ({ x, t, i }: { x: 'a' | 'b'; t: string; i: number }) => <button type="button" aria-expanded={k === x} onClick={() => pick(x)} className={`min-h-14.5 min-w-0 flex-1 truncate rounded-[14px] bg-surface px-3.5 py-1.5 text-[1rem] font-semibold ${k === x ? 'border-2 border-primary' : 'border border-control'}`}><span className="block text-[.78rem] font-normal text-muted">{t}</span>{G.name(i)}</button>
  return (
    <Sheet title="Count generations" onClose={close}>
      <div className="flex items-center gap-2 pt-1"><End x="a" t="From" i={a} /><button type="button" className="icb" aria-label="Swap the two people" onClick={() => { setA(b); setB(a); setK('') }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9h15m0 0-4-4m4 4-4 4M20 16H5m0 0 4-4m-4 4 4 4" /></svg></button><End x="b" t="To" i={b} /></div>
      {L && <>
        <div className="mt-3 mb-1.5 flex"><input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label={hint} placeholder={hint} autoComplete="off" autoCorrect="off" className="h-12 w-full rounded-[14px] border border-control bg-chip px-4 text-[max(16px,1rem)] placeholder:text-muted" /></div>
        {L.l.map(f => <button key={f.id} type="button" onClick={() => { (k === 'a' ? setA : setB)(f.n); setK(''); setQ('') }} className="block min-h-12 w-full rounded-xl py-1.5"><span className="block text-[.9375rem] font-semibold">{G.name(f.n)}</span><span className="block truncate text-[.8125rem] text-muted">{f.who}</span></button>)}
        {L.note && <p role="status" className="mt-1.5 text-[.90625rem] leading-normal text-muted">{L.note}</p>}
      </>}
      {R && <>
        <div role="status"><p className={`mt-4.5 font-serif font-semibold ${R.n ? 'text-[2.375rem] leading-none' : 'text-[1.5625rem] leading-tight'}`}>{R.n || R.h}{R.n && <span className="ml-2 font-sans text-[1.0625rem]">{R.h}</span>}</p><p className="mt-1.5 text-[.90625rem] leading-normal text-muted">{R.s}</p></div>
        {R.rows.length > 0 && <dl className="mt-3">{R.rows.map((x, i) => <div key={i} className="flex min-h-11 items-center gap-3 text-[.9375rem]"><dt className="min-w-0 flex-1">{x.t}</dt><dd className="font-semibold whitespace-nowrap">{x.v}</dd></div>)}</dl>}
        {R.notes.map(t => <p key={t} className="mt-1.5 text-[.90625rem] leading-normal text-muted">{t}</p>)}
        {R.go && <button type="button" className="btn mt-4 w-full bg-primary text-on-primary" onClick={() => show(R.go!.to, { ids: R.go!.ids, open: [a, b] })}>{R.go.both ? 'Show both lines in the tree' : 'Show this line in the tree'}</button>}
        <h3 className="mt-5.5 mb-1 text-[.84375rem] font-semibold text-muted">Quick counts</h3>
        {QUICK.map(x => { const o = quick(G, x); return <button key={o.t} type="button" onClick={() => { setA(x[0]); setB(x[1]) }} className="flex min-h-12 w-full items-center gap-3 rounded-xl text-[.9375rem]"><span className="min-w-0 flex-1">{o.t}</span><b className="font-semibold">{o.n}</b></button> })}
      </>}
    </Sheet>
  )
}
