import type { ReactNode } from 'react'
import { push } from '../lib/nav'
import { fit, mapOf, nameOf, openAtlas, peekAt, useAtlas } from '../maps/atlas'
import { Small } from '../maps/parts'
import { useEnts } from '../study/data'
import { Sheet } from '../ui/Sheet'
import type { Run } from './auto'
import { isDev, useNotes, type Note } from './db'
import { shorten } from '../study/text'
import { around, pages, secName, useTome } from './shelf'

// The drawer of a chip in a note (the live app's nedMd, nedNd and nedBk): what it leads to, Unlink, and the way there
function Box({ kind, title, sub, h, off, go, open, unlink, close, children }: { kind: string; title: string; sub: string; h: string; off?: boolean; go: string; open: () => void; unlink: () => void; close: () => void; children: ReactNode }) {
  return <Sheet label={title} title={title} over={kind} onClose={close} high={h} foot={<div className="flex gap-[10px]"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={unlink}>Unlink</button><button type="button" disabled={off} className="btn flex-1 border border-primary bg-primary text-on-primary disabled:opacity-45" onClick={open}>{go}</button></div>}>
    <p className="mb-[10px] text-[.8125rem] text-muted">{sub}</p>{children}
  </Sheet>
}
export function ChipSheet({ r, unlink, close, leave, note }: { r: Run; unlink: () => void; close: () => void; leave: (go: () => void) => void; note: (n: Note) => void }) {
  const p = { unlink, close }
  return r.kind === 'map' ? <MapBox r={r} {...p} leave={leave} /> : r.kind === 'note' ? <NoteBox r={r} {...p} note={note} /> : <BookBox r={r} {...p} leave={leave} />
}
type P = { r: Run; unlink: () => void; close: () => void }
function MapBox({ r, leave, ...p }: P & { leave: (go: () => void) => void }) {
  const A = useAtlas(), { E } = useEnts(), id = r.mark.attrs.a['data-id'] ?? '', m = mapOf(A, id)
  return <Box {...p} kind="Map" title={m?.t ?? r.name ?? 'Map'} h="72%" go="Open full map" off={!m} open={() => leave(() => openAtlas(id))} sub={m ? [m.r, m.y, m.nonum ? '' : `${m.stops.length} stops`].filter(Boolean).join(' · ') : A ? 'This map is not in Maps and journeys.' : 'Getting the map…'}>
    {m && <><div className="mb-[8px]"><Small h={230} name={`Map: ${m.t}`} op={w => { const v = fit(m, w, 230, 1); return { ...v, span: v.span * 1.08, era: m.e, at: m, areas: m.areas ?? [] } }} /></div>
      {m.stops.map((s, i) => <button key={i} type="button" onClick={() => peekAt(s.k)} className="flex min-h-[44px] w-full items-center gap-[12px] text-left">{!m.nonum && <span className="grid h-[24px] w-[24px] flex-none place-items-center rounded-[12px] bg-primary text-[max(11px,.75rem)] font-semibold text-on-primary">{i + 1}</span>}<span className="flex-1 text-[.96875rem] font-medium">{nameOf(E, s)}</span><span className="text-[.84375rem] text-muted">{s.r}</span></button>)}</>}
  </Box>
}
const WORDS = 'font-serif text-[1rem] leading-[1.65] text-ink2'
function NoteBox({ r, note, ...p }: P & { note: (n: Note) => void }) {
  const { rows } = useNotes(), n = rows?.find(x => x.id === r.mark.attrs.a['data-id'] && !x.gone)?.n, b = (n?.body ?? '').trim()
  return <Box {...p} kind="Note" title={n ? n.title || 'Untitled note' : 'Note'} h="64%" go="Open note" off={!n} open={() => n && note(n)} sub={n ? (isDev(n) ? 'Devotion' : 'Note') + (n.ref ? ` · ${n.ref}` : '') : 'This note is not on this phone any more.'}><p className={`${WORDS} whitespace-pre-line`}>{b.length > 700 ? shorten(b, 698) : b}</p></Box>
}
function BookBox({ r, leave, ...p }: P & { leave: (go: () => void) => void }) {
  const a = r.mark.attrs.a, w = useTome(a['data-w']), sec = +(a['data-sec'] ?? 0), q = a['data-q'] ?? '', pg = a['data-pg'] ?? '', x = w ? around(w, sec, q) : null
  return <Box {...p} kind="Book" title={w?.title ?? r.name.split(' · ')[0] ?? 'Book'} h="64%" go="Open in book" off={!w} open={() => w && leave(() => push(w.to(sec)))} sub={w ? secName(w, sec) + (pg ? ` · page ${pg} of ${pages(w)}` : '') : w === null ? 'This book is not on this phone any more.' : 'Opening the book…'}>
    {x ? <div className={`${WORDS} flex flex-col gap-[12px]`}><p>{x.pre}</p><p><mark className="rounded-[3px] bg-tint px-[4px] py-[2px] text-ink">{x.cur}</mark></p><p>{x.post}</p></div> : <p className="text-[.875rem] text-muted">{q}</p>}
  </Box>
}
