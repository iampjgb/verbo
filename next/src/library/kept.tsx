import { useEffect } from 'react'
import { askKeep, CLASSICS, MORE_SETS, saveClassic, saveSets, scan, SETS, useOffline } from '../offline'

// Whether a book of the Library is on this phone, and the round marks that say so and save it
export type Kept = { on: boolean; busy: boolean; say: string; part: string; get: () => void }
const setOf = (id: string) => [...SETS, ...MORE_SETS].find(s => s.id === (id === 'strongs' ? 'lex' : id))
// a function that answers for any book; the count of the files is asked for when the first page wants it
export function useKeeps(): (id: string) => Kept {
  const s = useOffline()
  useEffect(() => { if (!s.have) void scan() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  return id => {
    const c = CLASSICS.find(x => x.id === id), o = setOf(id), get = () => { void askKeep(true); if (c) void saveClassic(id); else if (o) void saveSets([o.id]) }
    if (c) return s.cls.includes(id) ? { on: true, busy: false, say: 'Saved', part: '', get } : { on: false, busy: s.clsG === id, say: s.clsG === id ? 'Saving…' : !s.have ? '' : `Not saved${c.mb ? ` · ${c.mb} MB` : ''}`, part: '', get }
    if (!o) return { on: true, busy: false, say: 'Saved', part: '', get }
    const n = o.files.length, h = s.have?.[o.id] ?? 0, g = s.get
    if (s.have && h >= n) return { on: true, busy: false, say: 'Saved', part: '', get }
    if (g?.ids.includes(o.id)) return { on: false, busy: true, say: g.total ? `Saving… ${Math.floor(g.done * 100 / g.total)}%` : 'Saving…', part: '', get }
    return { on: false, busy: false, say: !s.have ? '' : h ? 'Partly saved' : 'Not saved', part: h ? `${h} of ${n}${n > 3 ? ' books' : ' files'}` : '', get }
  }
}
const Line = ({ d, w, size = 14 }: { d: string; w: number; size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
const DOWN = 'M12 4v11M7 10l5 5 5-5M5 20h14', ROUND = 'pic flex items-center justify-center rounded-full shadow-[0_1px_4px_rgba(0,0,0,.4)]'
// on a cover: saved, being saved, or the button that saves it
export function Badge({ k, title, shelf }: { k: Kept; title: string; shelf: boolean }) {
  const size = shelf ? 'h-[22px] w-[22px]' : 'h-[26px] w-[26px]', at = shelf ? 'top-[6px] right-[6px]' : 'right-[7px] bottom-[7px]'
  if (k.on) return <span aria-hidden="true" className={`absolute ${at} ${size} ${ROUND} bg-white text-kept`}><Line d="m5 12 5 5 9-10" w={2.8} /></span>
  if (k.busy) return <span aria-hidden="true" className={`absolute ${at} ${size} ${ROUND} bg-white text-[.875rem] leading-none font-bold text-keeping`}>…</span>
  return k.say ? <button type="button" aria-label={`Save ${title} to this phone`} onClick={k.get} className={`absolute flex h-[44px] w-[44px] items-center justify-center ${shelf ? '-top-[5px] -right-[5px]' : '-right-[2px] -bottom-[2px]'}`}><span className={`${size} ${ROUND} bg-keep text-white`}><Line d={DOWN} w={2.4} /></span></button> : null
}
// in a row
export const RowSave = ({ k, title, more }: { k: Kept; title: string; more: () => void }) => k.on
  ? <button type="button" className="icb text-muted" aria-label={`More about ${title}`} onClick={more}><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg></button>
  : !k.busy && k.say ? <button type="button" className="icb text-primary" aria-label={`Save ${title} to this phone`} onClick={k.get}><Line d={DOWN} w={1.8} size={22} /></button> : null
// in the drawer of a book
export const SaveLine = ({ k, title, open, note }: { k: Kept; title: string; open?: () => void; note?: string }) => {
  const pill = 'inline-flex min-h-[44px] items-center justify-center gap-[8px] rounded-full border px-[18px] text-[.9375rem] font-semibold active:opacity-70'
  return <>
    <div className="flex flex-wrap gap-[8px]">{open && <button type="button" className={`${pill} border-primary bg-primary text-on-primary shadow-p`} onClick={open}>Open</button>}
      {!k.on && !k.busy && k.say && <button type="button" className={`${pill} border-line bg-surface`} onClick={k.get}><Line d={DOWN} w={1.8} size={18} />Save to this phone</button>}</div>
    {k.busy ? <p role="status" className="text-muted">{k.say}</p> : !k.on && k.say && <p className="text-[.875rem] text-muted">{note ?? (k.part ? `Only part of it is on this phone: ${k.part}. You can still open it with internet.` : CLASSICS.some(c => c.title === title) ? 'Verbo gets it from the internet the first time. After that it opens offline too.' : 'You can open it with internet. Save it to read it offline too.')}</p>}
  </>
}
