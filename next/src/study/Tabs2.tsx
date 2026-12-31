import { useMemo } from 'react'
import { listen } from '../audio/start'
import { BOOKS } from '../lib/bible'
import { V3 } from '../lib/data'
import { peek, peekClose, push } from '../lib/nav'
import type { Note } from '../notes/db'
import { doc } from '../notes/plain'
import { parOpen, type Span } from '../read/par'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { failed, useFile } from './data'
import { Lbl, Pill, Small } from './kit'
import { Line, Msg, Wait, tellNext, useGo } from './parts'
import { usePages } from './pages'
import { ArkRow } from './ArkRow'

// The tabs of Study that came with Pro: Parallels, Things, Media and Background

// ---------- the same story in another Gospel
type Event = { n: string; g: Record<string, string>; s: Record<string, Span> }
const GOS = ['Matthew', 'Mark', 'Luke', 'John'], HARM = 'harmony.json'
export function useParallels(b: number, c: number): Event[] | null {
  const n = BOOKS[b][0], H = useFile<Event[]>(GOS.includes(n) ? HARM : null)
  return useMemo(() => !GOS.includes(n) ? [] : H ? H.filter(e => e.s[n] && e.s[n][0] <= c && e.s[n][2] >= c && Object.keys(e.s).length > 1) : null, [H, n, c])
}
export function Parallels({ l, b, c }: { l: Event[] | null; b: number; c: number }) {
  const has = usePages(), me = BOOKS[b][0], go = useGo(), below = (g: string, s: Span) => { if (location.hash === '#read') peekClose(); else go(b, c); parOpen(BOOKS.findIndex(x => x[0] === g), s) }
  if (!l) return <Wait f={HARM} what="The parallel accounts" />
  return <>
    {l.map((e, i) => <div key={i} className="mb-[10px] flex flex-col gap-[6px] rounded-[16px] bg-surface px-[14px] py-[12px] shadow-1"><p className="text-[.9375rem] font-semibold">{e.n}</p><p className="text-[.8125rem] text-muted">Here: {me} {e.g[me]}</p><div className="flex flex-wrap gap-[8px]">{GOS.filter(g => g !== me && e.s[g]).map(g => <Pill key={g} go={() => below(g, e.s[g])}>{g} {e.g[g]}</Pill>)}</div></div>)}
    {!l.length && <Msg>No parallel accounts in this chapter.</Msg>}
    {has('charts') && <button type="button" className="btn w-full border border-line bg-surface" onClick={() => { peekClose(true); push('library/charts/parallel') }}>Harmony of the Gospels</button>}
    <Small>Tap a reference to read it in the lower pane of Split view. Event data from Theographic (CC BY-SA 4.0).</Small>
  </>
}

// ---------- animals, plants and objects named here
export type Thing = { key: string; t: string; k: 'o' | 'a' | 'p'; c: string; l: string; n: number; r: string; q: string[]; g?: number; e?: 1; d?: string[]; u?: string[]; m?: string[]; s?: string[]; p: [string, string, string][] }
export const THINGS = 'things.json'
const seen = new WeakMap<Thing, number[][]>()
export function refsOf(x: Thing): number[][] { // "12:29.7;14:2.69,8.27" is book 12, chapter 29, verse 7 …
  let l = seen.get(x); if (!l) seen.set(x, l = x.r.split(';').flatMap(b => { const [k, v] = b.split(':'); return v.split(',').map(y => { const [c, n] = y.split('.'); return [+k, +c, +n] }) }))
  return l
}
export function useThings(b: number, c: number, v: number): [Thing, number][] | null {
  const T = useFile<{ l: Thing[] }>(THINGS)?.l
  return useMemo(() => T ? T.map((x): [Thing, number] => [x, refsOf(x).filter(r => r[0] === b && r[1] === c && (!v || r[2] === v)).length]).filter(x => x[1]).sort((x, y) => y[1] - x[1]) : null, [T, b, c, v])
}
// ten pictures to a row, a hundred to a sheet
const small = (g: number, z = 60) => ({ backgroundImage: `url(${V3}data/things/sheet${Math.floor(g / 100)}.webp)`, backgroundSize: `${z * 10}px auto`, backgroundPosition: `-${g % 100 % 10 * z}px -${Math.floor(g % 100 / 10) * z}px` })
export const ThingPic = ({ g }: { g?: number }) => <span aria-hidden="true" className="pic flex h-[60px] w-[60px] flex-none items-center justify-center rounded-[12px] bg-chip bg-no-repeat text-muted" style={g != null ? small(g) : undefined}>{g == null && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M8 4h8M9 4v4c-3 1.500-4 4-4 6.500C5 18 7.500 20 12 20s7-2 7-5.500C19 12 18 9.500 15 8V4M6 13h12" /></svg>}</span>
export function Things({ l, b, c, v }: { l: [Thing, number][] | null; b: number; c: number; v: number }) {
  return <>
    <ArkRow b={b} c={c} v={v} />
    {!l ? <Wait f={failed(THINGS) ? THINGS : null} what="The things" /> : !l.length ? <Msg>No objects, animals or plants are listed here.</Msg> : l.map(([x, n]) => <button key={x.key} type="button" onClick={() => peek(tellNext({ kind: 'thing', id: x.key }, { from: { b, c, v } }))} className="flex w-full items-center gap-[14px] py-[8px]"><ThingPic g={x.g} /><span className="flex min-w-0 flex-1 flex-col gap-[2px]"><b className="text-[1rem] leading-[1.3] font-semibold">{x.t}{x.t === 'Ark, ship' && <Cube />}</b><small className="text-[.84375rem] text-muted">{x.c} · {v ? `${x.n.toLocaleString('en-US')} ${x.n === 1 ? 'verse' : 'verses'}` : `${n} ${n === 1 ? 'verse' : 'verses'} here`}</small></span><span className="text-muted"><Icon n="next" size={18} w={2} /></span></button>)}
    <Small>From the handbooks of the United Bible Societies (CC BY-SA 4.0).</Small>
  </>
}
export const Cube = () => <span className="mx-[2px] mt-[2px] inline-flex items-center gap-[4px] rounded-full bg-chip py-[2px] pr-[9px] pl-[7px] align-[1px] text-[.8125rem] leading-[1.4] font-semibold whitespace-nowrap"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 4 7.500v9L12 21l8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9" /></svg>3D view</span>

// ---------- listen, and what the notes on this passage hold
type Item = { k: string; name: string; note: Note; at: number }
const ICON: Record<string, string> = { img: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9h.01', vid: 'M4 6h11v12H4zM15 10l5-3v10l-5-3', aud: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21', draw: 'M4 20c4-9 7-12 9-10s-4 6-2 7 5-3 8-5', file: 'M6 3h8l4 4v14H6zM14 3v4h4' }
const KIND: Record<string, string> = { img: 'Photo', vid: 'Video', aud: 'Voice note', draw: 'Drawing', file: 'File' }
export function mediaIn(notes: { n: Note; at: number }[]): Item[] {
  return notes.flatMap(({ n: note, at }) => !/<figure/.test(note.html ?? '') ? [] : [...doc(note.html ?? '').querySelectorAll('figure.natt,figure.ndraw')].flatMap(f => { const draw = f.classList.contains('ndraw'); return draw && !f.getAttribute('data-file') ? [] : [{ k: draw ? 'draw' : f.getAttribute('data-kind') || 'file', name: draw ? 'Drawing' : f.getAttribute('data-name') || 'File', note, at }] }))
}
export function Media({ l, b, c, v, A }: { l: Item[]; b: number; c: number; v: number; A?: string[] }) {
  const { ver } = useStore('prefs'), head = `${BOOKS[b][0]} ${c}${v ? `:${v}` : ''} · ${ver}`
  const Ic = ({ d }: { d: string }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  return <>
    <Lbl className="mt-[14px] mb-[4px]">Listen</Lbl>
    <button type="button" className="flex min-h-[60px] w-full items-center gap-[12px] py-[8px]" onClick={() => { peekClose(); listen(b, c, v || 1, ver) }}><span className="flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[10px] bg-chip text-primary"><Ic d="M4 15v-3a8 8 0 0 1 16 0v3M4.500 14h1A1.500 1.500 0 0 1 7 15.500v3A1.500 1.500 0 0 1 5.500 20h-1A1.500 1.500 0 0 1 3 18.500v-3A1.500 1.500 0 0 1 4.500 14zM18.500 14h1a1.500 1.500 0 0 1 1.500 1.500v3a1.500 1.500 0 0 1-1.500 1.500h-1a1.500 1.500 0 0 1-1.500-1.500v-3a1.500 1.500 0 0 1 1.500-1.500z" /></span><span className="min-w-0 flex-1"><span className="block text-[1rem] font-semibold">{head}</span><span className="block text-[.8125rem] leading-[1.4] text-muted">Read aloud{v ? '' : ` · ${A?.length ?? ''} verses`}</span></span><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="flex-none text-muted"><path d="M8 5.500v13l11-6.500z" /></svg></button>
    <Lbl className="mt-[14px] mb-[4px]">From your notes</Lbl>
    {l.map((x, i) => <Line key={i} t={x.name} s={`${KIND[x.k] ?? 'File'} · in “${x.note.title || 'Untitled note'}”${v ? '' : ` · v. ${x.at}`}`} icon={<Ic d={ICON[x.k] ?? ICON.file} />} go={() => push('note-' + x.note.id)} />)}
    {!l.length && <p className="my-[4px] text-[.875rem] text-muted">Photos, voice notes, drawings and files in your notes on {v ? 'this verse' : 'this chapter'} show here.</p>}
  </>
}

// ---------- the one chapter with a short guide
export const Background = () => <div className="flex flex-col gap-[12px] pt-[12px] text-[.9375rem] leading-[1.6] text-ink2">
  <p><b className="font-semibold text-ink">Setting.</b> Jesus is in Jerusalem around Passover (John 2:23). Nicodemus, a Pharisee and a ruler of the Jews, comes to Him at night.</p>
  <p><b className="font-semibold text-ink">Big idea.</b> To see God’s kingdom a person must be born from above, and God gave His Son so that whoever believes has eternal life.</p>
  <p><b className="font-semibold text-ink">Second half.</b> At Aenon near Salim, John the Baptist says of Jesus, “He must increase; I must decrease.”</p>
  <p className="text-[.8125rem] text-muted">A short guide to John 3, written for Verbo.</p>
</div>
