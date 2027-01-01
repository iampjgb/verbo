import { useMemo, useState, type ReactNode } from 'react'
import { get as pref } from '../lib/store'
import { bookName } from '../lib/bible'
import { Icon } from '../ui/Icon'
import { Low } from '../ui/Low'
import { Sheet } from '../ui/Sheet'
import { folders as setFolders, isDev, useLib, type Folder, type Note } from './db'
import { down, foldOf, kids, made, path, taken, tall } from './folders'
import { clean } from './plain'
import { menu } from '../lib/nav'
import { Pill } from '../menu/frame'
import { all, apply, fill, hidden, longDate, pins, starts, type T } from './tpl'
import { change, copyOf, make, pin } from './tpledit'
import { G } from './tools'

const D = {
  tpl: 'M4 4h16v16H4zM4 9h16M10 9v11', cal: 'M5 5h14a1.500 1.500 0 0 1 1.500 1.500v12A1.500 1.500 0 0 1 19 20H5a1.500 1.500 0 0 1-1.500-1.500v-12A1.500 1.500 0 0 1 5 5zM3.500 10h17M8 3v4M16 3v4', folder: 'M3 7a2 2 0 0 1 2-2h4l2 2.500h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
  tag: 'M3.500 11.500V4.500h7l10 10-7 7zM7.500 8.500h.01', down: 'm6 9 6 6 6-6', more: 'M5 12h.01M12 12h.01M19 12h.01', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 9h.01', file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6', lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
}
export const Ic = ({ n, size = 18, w = 1.8 }: { n: keyof typeof D; size?: number; w?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={n === 'more' ? 4.4 : w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d={D[n]} /></svg>
export const Chip = ({ ic, children, label, onClick }: { ic: keyof typeof D; children: ReactNode; label: string; onClick: () => void }) => <button type="button" aria-label={label} onClick={onClick} className="relative inline-flex min-h-10 max-w-full items-center gap-1.5 rounded-full border border-control bg-surface px-3 text-[.8125rem] font-semibold text-ink2 after:absolute after:inset-x-0 after:-inset-y-1 after:content-['']"><Ic n={ic} /><span className="truncate">{children}</span><Ic n="down" size={16} w={2} /></button>
export const Row = ({ ic, t, s, onClick, end, on, off, pad = 16 }: { ic?: ReactNode; t: ReactNode; s?: string; onClick: () => void; end?: ReactNode; on?: boolean; off?: boolean; pad?: number }) => <button type="button" aria-pressed={on} disabled={off} onClick={onClick} style={{ paddingLeft: pad }} className="flex min-h-14 w-full items-center gap-3 rounded-[14px] py-2 pr-4 disabled:text-muted">{ic}<span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold [overflow-wrap:anywhere]">{t}</span>{s && <span className="block text-[.8125rem] text-muted">{s}</span>}</span>{end}</button>

// --- templates
const GRP: [string, string][] = [['pinned', 'Pinned'], ['mine', 'My templates'], ['start', 'Start with'], ['study', 'Study methods'], ['pray', 'Prayer and sermons'], ['books', 'For books']]
export const reading = () => { const p = pref('place'); return `${bookName(p.b)} ${p.c}` }
const PIN = (t: T, on: boolean, go: () => void) => <button type="button" aria-label={(on ? 'Unpin ' : 'Pin ') + t.name} aria-pressed={on} onClick={go} className={`icb ${on ? 'text-primary' : 'text-ink'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={G.star} /></svg></button>
const TAG = 'ml-[8px] inline-block rounded-full px-[8px] py-px align-[2px] text-[max(11px,.6875rem)] font-semibold', TI = 'flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[10px] text-[.8125rem] font-semibold'
export function TemplateSheet({ note, onClose, use }: { note: Note; onClose: () => void; use: (t: T) => void }) {
  const { tpls, prefs } = useLib(), [q, setQ] = useState(''), [seen, setSeen] = useState<T | null>(null), P = pins(prefs), k = q.trim().toLowerCase(), work = !!note.work, def = starts(prefs, work)
  const list = all(tpls).filter(t => (t.name === note.method || !hidden(prefs).includes(t.id)) && (!t.mine || t.show === 'both' || t.show === (work ? 'books' : 'bible')) && (!k || `${t.name} ${t.desc}`.toLowerCase().includes(k)))
  const html = useMemo(() => seen ? clean(fill(seen.html, note, reading())) : '', [seen, note]), leave = (f: () => void) => { onClose(); setTimeout(f) } // the page opens once the drawer is gone
  if (seen) return (
    <Sheet key="one" live="" high="86%" title={seen.name} label="Templates" onClose={onClose} back={() => setSeen(null)} backName="Back to templates" acts={<span className="mr-[8px] flex">{PIN(seen, P.includes(seen.id), () => pin(seen.id, prefs))}</span>}
      pin={<p className="mx-[20px] -mt-[6px] mb-[8px] text-[.8125rem] text-muted">Grey lines are hints. They never become note text.</p>}
      foot={<div className="flex flex-none gap-[10px] px-[20px] pt-[12px] pb-[calc(16px+env(safe-area-inset-bottom))]"><Pill className="flex-1" go={() => leave(() => seen.mine ? change(tpls.find(u => u.id === seen.id)!) : copyOf(seen))}>{seen.mine ? 'Edit' : 'Duplicate'}</Pill><Pill pri className="flex-1" go={() => use(seen)}>Use template</Pill></div>}>
      <div className="px-[20px] pt-[4px] pb-[12px]"><div tabIndex={0} role="region" aria-label={`${seen.name}, how a new note starts`} className="ned tplv" dangerouslySetInnerHTML={{ __html: html }} /></div>
    </Sheet>)
  return (
    <Sheet key="all" live high="86%" title="Templates" onClose={onClose} acts={<button type="button" className="icb" aria-label="Manage templates" onClick={() => leave(() => menu('templates'))}><Ic n="more" size={22} /></button>}
      pin={<><p className="mx-[20px] -mt-[6px] mb-[8px] flex-none text-[.8125rem] text-muted">{note.ref && note.ref !== 'No passage' ? `For ${note.ref}` : 'Pick a layout. Your text stays.'}</p>
        <label className="mx-[20px] mb-[10px] flex min-h-[44px] flex-none items-center gap-[8px] rounded-[12px] border border-control bg-surface pr-[6px] pl-[12px] focus-within:border-accent"><span className="text-muted"><Icon n="search" size={18} /></span><input type="text" aria-label="Search templates" placeholder="Search templates" value={q} onChange={e => setQ(e.target.value)} autoComplete="off" className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[max(16px,1rem)] text-ink outline-none placeholder:text-muted" /></label></>}>
      {!list.length && <p className="px-[20px] py-4 text-muted">No template matches “{q.trim()}”.</p>}
      {(work ? [GRP[0], GRP[1], GRP[5], GRP[2], GRP[3], GRP[4]] : GRP).map(([g, n]) => { const l = g === 'pinned' ? P.map(id => list.find(t => t.id === id)).filter(t => !!t) : list.filter(t => t.g === g && !P.includes(t.id)); return !!l.length && <section key={g}><h3 className="mx-[20px] mt-[14px] mb-[4px] text-[.875rem] font-semibold text-muted">{n}</h3>{l.map(t => { const on = t.name === note.method; return <div key={t.id} className="flex items-center">
        <button type="button" aria-pressed={on} onClick={() => t.id === 'b:blank' ? use(t) : setSeen(t)} className="flex min-h-[60px] min-w-0 flex-1 items-center gap-[12px] py-[8px] pr-[4px] pl-[20px] text-left focus-visible:outline-offset-[-3px]"><span aria-hidden="true" className={`${TI} ${on ? 'bg-primary text-on-primary' : 'bg-tint text-primary'}`}>{t.ab}</span>
          <span className="min-w-0 flex-1"><span className="block text-[1rem] font-semibold">{t.name}{t.id === def && t.id !== 'b:blank' && <span className={`${TAG} bg-ok-tint text-ok`}>Default</span>}{t.mine && <span className={`${TAG} bg-tint text-primary`}>Mine</span>}</span><span className="block text-[.8125rem] text-muted">{t.desc}</span></span></button>
        <span className="mr-[8px] flex">{PIN(t, P.includes(t.id), () => pin(t.id, prefs))}</span></div> })}</section> })}
      <button type="button" onClick={() => leave(() => make())} className="flex min-h-[60px] w-full items-center gap-[12px] px-[20px] py-[8px] text-left font-semibold text-primary"><span aria-hidden="true" className={`${TI} bg-tint`}><Icon n="plus" size={20} /></span>New template</button>
    </Sheet>)
}
export const withTpl = (html: string, t: T, note: Note, mine: Parameters<typeof all>[0]) => apply(html, t, note, reading(), all(mine))

// --- the note date
export const dayOf = (t: number | Date) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() }
export const shortDate = (t: number, y = true) => new Date(t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', ...(y ? { year: 'numeric' } : {}) }).replace(/^(\w+) /, '$1, ').replace('Sept', 'Sep')
// noon of the chosen day; nothing when it's the day the note was written
export const dateFor = (day: number | null, wrote: number) => { if (day === null) return null; const v = Math.min(dayOf(day), dayOf(Date.now())) + 432e5; return dayOf(v) === dayOf(wrote) ? null : v }
const long = (t: number) => `${new Date(t).toLocaleDateString('en-US', { weekday: 'long' })}, ${longDate(t)}`
export function DateSheet({ note, onClose, set }: { note: Note; onClose: () => void; set: (day: number | null) => void }) {
  const now = new Date(), today = dayOf(now), wrote = note.createdAt || Date.now(), [sel, setSel] = useState(dayOf(note.date || wrote)), [mon, setMon] = useState(() => { const d = new Date(sel); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const at = (n: number) => dayOf(new Date(now.getFullYear(), now.getMonth(), now.getDate() - n)), Y = mon.getFullYear(), M = mon.getMonth(), lead = mon.getDay(), rows = Math.ceil((lead + new Date(Y, M + 1, 0).getDate()) / 7), to = (t: number) => { setSel(t); const d = new Date(t); setMon(new Date(d.getFullYear(), d.getMonth(), 1)) }
  const day0 = dayOf(wrote), cells = Array.from({ length: rows * 7 }, (_, i) => new Date(Y, M, 1 - lead + i).getTime())
  const quick = ([['Today', today], ['Yesterday', at(1)], ['Last Sunday', at(now.getDay() || 7)]] as [string, number][]).filter((x, i, l) => i < 2 || x[1] !== l[1][1])
  return (
    <Sheet live="" title="Note date" onClose={onClose} foot={<div className="mt-[8px] flex flex-none items-center gap-[10px] px-[20px] pt-[13px] pb-[calc(16px+env(safe-area-inset-bottom))] line-t">{(!!note.date || sel !== dayOf(wrote)) && <button type="button" className="min-h-[44px] text-left text-[.9375rem] font-semibold text-primary" onClick={() => set(null)}>Use the day I wrote it</button>}<span className="flex-1" /><Pill pri className="min-w-[120px]" go={() => set(sel)}>Save</Pill></div>}>
      <p className="mx-[20px] mb-[12px] text-[.875rem] leading-[1.4] text-muted">Shows on this note and decides where it sits in your lists.</p>
      <div role="group" aria-label="Quick dates" className="flex gap-[8px] overflow-x-auto overflow-y-hidden px-[20px] pb-[12px] [scrollbar-width:none]">{quick.map(([n, t]) => <button key={n} type="button" aria-pressed={t === sel} onClick={() => to(t)} className={`min-h-[44px] flex-none rounded-full border px-[16px] text-[.875rem] whitespace-nowrap active:opacity-70 ${t === sel ? 'border-primary bg-primary font-semibold text-on-primary' : 'border-control bg-surface font-medium text-ink'}`}>{n}</button>)}</div>
      <div className="flex items-center justify-between pr-[8px] pb-[4px] pl-[20px]"><b aria-live="polite" className="text-[1.0625rem] font-semibold">{mon.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</b><span className="flex"><button type="button" className="icb" aria-label="Previous month" onClick={() => setMon(new Date(Y, M - 1, 1))}><Icon n="back" /></button><button type="button" className="icb" aria-label="Next month" onClick={() => setMon(new Date(Y, M + 1, 1))}><Icon n="next" /></button></span></div>
      <div className="grid grid-cols-7 justify-items-center gap-y-[2px] px-[12px]">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <span key={d} aria-hidden="true" className="flex h-[28px] items-center text-[max(11px,.75rem)] font-semibold text-muted">{d}</span>)}
        {cells.map(t => { const on = t === sel, late = t > today; return <button key={t} type="button" disabled={late} aria-pressed={on} aria-label={long(t) + (t === today ? ', today' : '') + (t === day0 ? ', day you wrote it' : '') + (late ? ', not available yet' : '')} onClick={() => to(t)} className={`relative flex h-[44px] w-[44px] items-center justify-center rounded-full text-[.9375rem] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${on ? 'bg-primary font-bold text-on-primary' : late ? 'text-muted opacity-35' : t === today ? 'font-semibold text-primary shadow-[inset_0_0_0_1.5px_var(--primary)]' : new Date(t).getMonth() !== M ? 'text-muted' : 'text-ink'}`}>{new Date(t).getDate()}{t === day0 && !on && <i aria-hidden="true" className="absolute bottom-[5px] left-1/2 -ml-[2.5px] h-[5px] w-[5px] rounded-full bg-muted" />}</button> })}</div>
      {day0 !== sel && cells.includes(day0) && <p className="mx-[20px] mt-[8px] mb-[4px] flex items-center gap-[6px] text-[.8125rem] text-muted"><i aria-hidden="true" className="h-[6px] w-[6px] rounded-full bg-muted" />Day you wrote it</p>}
    </Sheet>)
}

// --- folders
// nb: a notebook, which is a folder at the top
export function NameSheet({ list, p, of, nb, onClose, done }: { list: Folder[]; p: string | null; of?: Folder; nb?: boolean; onClose: () => void; done: (n: string) => void }) {
  const [v, setV] = useState(of?.n ?? ''), [err, setErr] = useState(''), w = nb ? 'notebook' : 'folder', L = nb ? 'Notebook name' : 'Folder name'
  return (
    <Sheet live title={`${of ? 'Rename' : 'New'} ${w}`} onClose={onClose}>
      <form className="flex flex-col gap-[14px] pt-[4px] leading-[normal]" onSubmit={e => { e.preventDefault(); const n = v.replace(/\s+/g, ' ').trim(); if (!n) setErr(`Give the ${w} a name.`); else if (taken(list, p, n, of?.id)) setErr(`There is already a ${w} with this name${nb ? '.' : ' here.'}`); else done(n) }}>
        <input autoFocus aria-label={L} placeholder={L} value={v} maxLength={60} onFocus={e => e.target.select()} onChange={e => { setV(e.target.value); setErr('') }} autoComplete="off" enterKeyHint="done" className="min-h-[50px] w-full rounded-[14px] border-[1.5px] border-control bg-surface px-[14px] text-[1.0625rem] font-medium text-ink placeholder:[color:revert]" />
        {err && <p role="alert" className="text-[.875rem] text-danger">{err}</p>}
        <Pill pri submit>{of ? 'Save' : 'Create ' + w}</Pill>
      </form>
    </Sheet>)
}
export const words = (l: Note[]) => { const d = l.filter(isDev).length, n = l.length - d; return [n ? `${n} note${n === 1 ? '' : 's'}` : '', d ? `${d} devotion${d === 1 ? '' : 's'}` : ''].filter(Boolean).join(' · ') || 'Empty' }
// where a note, several notes or a folder goes
const FOLD = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-ink2 tl:[zoom:1.15] txl:[zoom:1.3]"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></svg>
export const Line = ({ ic, t, s, onClick, end, on, off, pad = 16, danger }: { ic: ReactNode; t: ReactNode; s?: string; onClick: () => void; end?: ReactNode; on?: boolean; off?: boolean; pad?: number; danger?: boolean }) => <button type="button" aria-pressed={on} disabled={off} onClick={onClick} style={{ paddingLeft: pad }} className={`flex min-h-[56px] w-full items-center gap-[14px] py-[8px] pr-[16px] text-left focus-visible:-outline-offset-3 active:opacity-70 disabled:opacity-45 ${danger ? 'text-danger' : ''}`}>{ic}<span className="flex min-w-0 flex-1 flex-col gap-px"><b className="text-[1rem] leading-[1.3] font-semibold [overflow-wrap:anywhere]">{t}</b>{s !== undefined && <small className="text-[.8125rem] leading-[1.35] text-muted">{s}</small>}</span>{end}</button>
export function MoveSheet({ list, notes, at, folder, onClose, pick }: { list: Folder[]; notes: Note[]; at: string | null; folder?: Folder; onClose: () => void; pick: (to: string | null) => void }) {
  const [to, setTo] = useState(at), [make, setMake] = useState(false), bad = folder ? down(list, folder.id) : [], high = folder ? tall(list, folder.id) : 0
  const tick = (on: boolean) => on && <span className="text-ink2 tl:[zoom:1.15] txl:[zoom:1.3]"><Icon n="check" size={22} /></span>
  const rows = (p: string | null, d: number): ReactNode => kids(list, p).map(f => { const own = bad.includes(f.id), no = own || (!!folder && d + high > 3); return <div key={f.id}><Line pad={16 + (d - 1) * 28} off={no} on={to === f.id} ic={FOLD} t={f.n} s={no && !own ? 'Folders go three levels deep' : words(notes.filter(n => down(list, f.id).includes(foldOf(list, n) ?? '')))} onClick={() => setTo(f.id)} end={tick(to === f.id)} />{rows(f.id, d + 1)}</div> })
  if (make) return <NameSheet list={list} p={to} onClose={() => setMake(false)} done={async n => { const f = made(n, to); try { await setFolders(l => [...l, f]); setTo(f.id) } finally { setMake(false) } }} />
  return (
    <Low name="Move to folder" title={folder ? `Move “${folder.n}”` : 'Move to folder'} high="72%" onClose={onClose} body="pb-[12px]" foot={<div className="flex-none px-[20px] pt-[10px] pb-[calc(16px+env(safe-area-inset-bottom))]"><Pill pri className="w-full" go={() => pick(to)}>Move here</Pill></div>}>
      <Line on={to === null} ic={FOLD} t={folder ? 'Top level' : 'No folder'} s="" onClick={() => setTo(null)} end={tick(to === null)} />
      {rows(null, 1)}
      {(to === null || path(list, to).length + high < 3) && <Line ic={<span className="text-ink2 tl:[zoom:1.15] txl:[zoom:1.3]"><Icon n="plus" size={24} /></span>} t="New folder" onClick={() => setMake(true)} />}
    </Low>)
}
