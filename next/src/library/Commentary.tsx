import { useEffect, useMemo, useState } from 'react'
import type { Go } from '../App'
import { BOOKS } from '../lib/bible'
import { get, useStore, type Spot } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { Book, type Work } from './Book'
import { isBad, useFile } from './files'
import gen from './gen.json'
import { esc } from './html'
import { Page, Wait } from './parts'
import { swap } from './way'

export type Comm = { id: string; dir?: string; g: string; name: string; short: string; by: string; full: string; bk: number[]; mx?: Record<string, number>; only?: string }
export const COMMS = gen.comms as unknown as Comm[]
type Raw = [number, number, string, string?] // first verse (0: about the chapter, -1: about the book), last verse, HTML, part
export const commFile = (C: Comm, b: number) => C.dir ? `cm/${C.dir}/${b}.gz` : C.id === 'mh' ? `mh/${b}.json` : `scofield/${b}.json`
const SRC = gen.src as unknown as Record<string, string[]>
export const Source = ({ id }: { id: string }) => { const s = SRC[id]; return s ? <p>{s[0]}{/[.)]$/.test(s[0]) ? ' ' : '. '}{s[1]}{/\.$/.test(s[1]) ? ' ' : '. '}{s[2]}.{s[3] ? ` ${s[3]}` : ''}</p> : null }

// One Bible book of a commentary, as a book: its chapters are the sections (cmBuild in app.js)
function build(C: Comm, b: number, M: Record<string, unknown>): Work {
  const name = BOOKS[b][0], secs: Work['secs'] = [], toc: Work['toc'] = []
  for (let c = 1; c <= BOOKS[b][1]; c++) {
    const e = M[c], raw: Raw[] = C.dir ? (e as Raw[]) ?? [] : ((e as { s?: [number, number, string[], string?][] })?.s ?? []).map(x => [x[0], x[1], x[2].map(t => `<p>${esc(t)}</p>`).join(''), x[3]])
    const t = `${name} ${c}`, i = c - 1
    if (!raw.length) { secs.push({ t, html: null }); continue }
    const had = new Set<number>()
    secs.push({ t, b, c, html: () => `<h2>${t}</h2>` + raw.map(x => {
      const id = x[0] > 0 && !had.has(x[0]) ? ` id="v${x[0]}"` : ''; had.add(x[0])
      return (x[0] > 0 ? `<h3 class="cvh"${id}>${name} ${c}:${x[0]}${x[1] > x[0] ? `–${x[1]}` : ''}${x[3] ? `<span>${esc(x[3])}</span>` : ''}</h3>` : `<h3 class="cvh">${x[3] ? esc(x[3]) : x[0] < 0 ? `Introduction to ${name}` : `About ${t}`}</h3>`) + x[2]
    }).join('') })
    toc.push({ t, sec: i, id: '', lvl: 0 })
    const got = new Set<number>()
    for (const x of raw) if (x[0] > 0 && !got.has(x[0])) { got.add(x[0]); toc.push({ t: `${x[1] > x[0] ? 'Verses' : 'Verse'} ${x[0]}${x[1] > x[0] ? `–${x[1]}` : ''}`, sec: i, id: `v${x[0]}`, lvl: 1 }) }
  }
  return { id: `cm-${C.id}-${b}`, title: `${C.short} on ${name}`, secs, toc, credit: <><p>{C.full}, by {C.by}.</p><Source id={C.id} /></> }
}

// library/cm/mhc            where you last read in it, or the chapter that is open in the Bible
// library/cm/mhc/42/3/16
// library/cm/mhc/42/at    where you were in this book
export function Commentary({ id, at, go, back }: { id: string; at: string[]; go: Go; back: () => void }) {
  const C = COMMS.find(x => x.id === id)!, [pick, setPick] = useState(false), [n, setN] = useState(0)
  // where to open, worked out once for each address
  const to = useMemo(() => {
    const now = (history.state?.at ?? null) as Spot | null
    if (at[1] === 'at') { const p = get('shelf').places[`cm-${id}-${at[0]}`]; return { b: +at[0], c: (p?.s ?? 0) + 1, v: 0, exact: now ?? p ?? null } }
    if (at.length) return { b: +at[0], c: +(at[1] || 1), v: +(at[2] || 0), exact: now }
    const last = Object.entries(get('shelf').places).filter(([k]) => k.startsWith(`cm-${id}-`)).sort((a, z) => z[1].at - a[1].at)[0], p = get('place')
    // opened where it was left; the chapter being read is a tap away (urGo in the live app)
    if (last) { const lb = +last[0].split('-')[2]; return { b: lb, c: last[1].s + 1, v: 0, exact: now ?? last[1], here: !now && C.bk.includes(p.b) && (lb !== p.b || last[1].s !== p.c - 1) ? { b: p.b, c: p.c } : null } }
    return { b: p.b, c: p.c, v: p.v > 1 ? p.v : 0, exact: null }
  }, [id, at.join('/'), n])
  const miss = !C.bk.includes(to.b), b = miss ? C.bk[0] : to.b, file = commFile(C, b), M = useFile<Record<string, unknown>>(file), vm = useFile('conc/vmap.json')
  useEffect(() => { if (miss) toast(C.name + (C.only ? ` covers ${C.only} only.` : ` has nothing on ${BOOKS[to.b]?.[0] ?? 'this book'}.`)) }, [miss, C, to.b])
  const work = useMemo(() => M ? build(C, b, M) : null, [M, C, b])
  const aim = useMemo(() => {
    const sec = miss ? 0 : to.c - 1
    if (!work || !work.secs[sec]?.html) return { sec }
    const v = work.toc.filter(x => x.sec === sec && x.id).map(x => +x.id.slice(1)).filter(x => x <= to.v).pop() // the notes that hold this verse
    return { sec, id: to.v > 1 && v && !miss ? `v${v}` : undefined }
  }, [work, to, miss])
  const [here, setHere] = useState<{ b: number; c: number } | null>(null)
  useEffect(() => { setHere('here' in to ? to.here ?? null : null) }, [to])
  const sheet = (b1: number, c1: number) => pick && <Passage C={C} b={b1} c={c1} onClose={() => setPick(false)} go={(x, y) => { swap(`library/cm/${id}/${x}/${y}`); setN(n + 1) }} />
  if (!work || !(vm || isBad('conc/vmap.json'))) return <Page id="wait" title={C.name} back={back}><Wait files={[file]} what="This commentary" /></Page>
  return <>
    <Book key={work.id} work={work} aim={aim} exact={miss ? null : to.exact} back={back}
      pick={() => setPick(true)}
      foot={sec => <button type="button" className="-mr-2 flex min-h-11 items-center gap-1.5 rounded-full px-2 font-semibold" onClick={() => go({ b, c: sec + 1, v: 1 })}><Icon n="read" size={18} />Read {work.secs[sec].t}</button>} />
    {sheet(b, get('shelf').places[work.id]?.s + 1 || to.c)}
    {here && <div role="group" aria-label="Your Bible passage" className="fixed bottom-[calc(74px+env(safe-area-inset-bottom))] left-1/2 z-5 flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center rounded-full bg-keep text-[.9375rem] leading-[normal] font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_rgba(0,0,0,.4)]">
      <button type="button" className="flex min-h-[44px] min-w-0 items-center truncate pr-[6px] pl-[18px]" onClick={() => { const x = here; setHere(null); swap(`library/cm/${id}/${x.b}/${x.c}`); setN(n + 1) }}>Go to {BOOKS[here.b][0]} {here.c}</button>
      <span aria-hidden="true" className="h-[22px] w-px flex-none bg-current opacity-30" />
      <button type="button" aria-label="Dismiss" className="flex min-h-[44px] w-[44px] flex-none items-center justify-center" onClick={() => setHere(null)}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>}
  </>
}

function Passage({ C, b, c, onClose, go }: { C: Comm; b: number; c: number; onClose: () => void; go: (b: number, c: number) => void }) {
  const [q, setQ] = useState(''), [on, setOn] = useState(b), k = q.trim().toLowerCase(), list = C.bk.filter(i => !k || BOOKS[i][0].toLowerCase().includes(k)), M = useFile<Record<string, unknown>>(on >= 0 && on === b ? commFile(C, b) : null)
  useStore('shelf')
  return (
    <Sheet title="Go to chapter" onClose={onClose} pin={C.bk.length > 6 && <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="Find a book" placeholder="Find a book" autoComplete="off" className="h-12 w-full rounded-full border-2 border-control bg-surface px-5 text-[max(16px,1rem)]" />}>
      {!list.length && <p className="py-4 text-muted">No book matches “{q.trim()}”.</p>}
      <div className="grid grid-cols-2 gap-2">{list.map(i => { const o = i === on; return (
        <div key={i} className={o ? 'col-span-2' : ''}>
          <button type="button" aria-expanded={o} onClick={() => setOn(o ? -1 : i)} className={`min-h-12 w-full rounded-xl px-3.5 text-[.9375rem] font-semibold ${o ? 'bg-primary text-on-primary' : 'bg-surface shadow-1'}`}>{BOOKS[i][0]}</button>
          {o && <div className="mt-2 mb-1 grid grid-cols-5 gap-2 sm:grid-cols-8">{Array.from({ length: BOOKS[i][1] }, (_, n) => { const now = i === b && n + 1 === c, none = i === b && M && !M[n + 1]; return <button key={n} type="button" disabled={!!none} aria-label={`${BOOKS[i][0]} ${n + 1}`} aria-current={now || undefined} onClick={() => { onClose(); go(i, n + 1) }} className={`min-h-11 rounded-xl text-center font-semibold disabled:opacity-40 ${now ? 'bg-ink text-bg' : 'bg-chip'}`}>{n + 1}</button> })}</div>}
        </div>) })}</div>
    </Sheet>
  )
}
