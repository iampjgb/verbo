import { lazy, Suspense, useDeferredValue, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { bring, fresh, isDev, load, useNotes, when, type Note, type Row } from './db'

const NotePage = lazy(() => import('./NotePage'))
type Seg = 'all' | 'dev' | 'note'
const SEG: [Seg, string][] = [['all', 'All'], ['dev', 'Devotions'], ['note', 'Notes']]
const day = (t: number) => { const d = new Date(t), n = new Date(), k = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime() - new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) / 864e5); return !t ? 'No date' : k === 0 ? 'Today' : k === 1 ? 'Yesterday' : d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }

export function Journal({ open, id, made, close, go }: { open: (id: string, n?: Note) => void; id: string | null; made: Note | null; close: () => void; go: Go }) {
  const { rows, failed } = useNotes(), [seg, setSeg] = useState<Seg>('all'), [q, setQ] = useState(''), dq = useDeferredValue(q), [more, setMore] = useState(60), [copy, setCopy] = useState(false)
  const all = useMemo(() => (rows ?? []).filter(r => !r.gone).sort((a, b) => when(b.n) - when(a.n)), [rows])
  const list = useMemo(() => { const w = dq.toLowerCase().split(/\s+/).filter(Boolean); return all.filter(r => (seg === 'all' || isDev(r.n) === (seg === 'dev')) && (!w.length || (t => w.every(x => t.includes(x)))(`${r.n.title} ${r.n.ref ?? ''} ${r.n.body}`.toLowerCase()))) }, [all, seg, dq])
  const groups = useMemo(() => { const g: [string, Row[]][] = []; for (const r of list.slice(0, more)) { const d = day(when(r.n)); if (g.length && g[g.length - 1][0] === d) g[g.length - 1][1].push(r); else g.push([d, [r]]) } return g }, [list, more])
  const note = id ? made?.id === id ? made : all.find(r => r.id === id)?.n ?? null : null
  return (
    <div className="absolute inset-0 lg:flex">
      <div className={`absolute inset-0 overflow-y-auto lg:relative lg:inset-auto lg:block lg:w-105 lg:flex-none ${id ? 'hidden' : ''}`}>
        <div className="mx-auto flex max-w-135 flex-col gap-3 px-5 pt-[calc(12px+env(safe-area-inset-top))] pb-28">
          <div className="flex items-center justify-between"><h1 className="font-serif text-[1.75rem] font-semibold">Journal</h1><button type="button" className="icb" aria-label="Bring in or save notes" onClick={() => setCopy(true)}><Icon n="share" /></button></div>
          <div role="group" aria-label="Show" className="flex rounded-full bg-chip p-1">{SEG.map(([k, t]) => <button key={k} type="button" aria-pressed={seg === k} onClick={() => { setSeg(k); setMore(60) }} className={`min-h-11 flex-1 rounded-full text-center text-[.875rem] font-semibold ${seg === k ? 'bg-surface shadow-1' : ''}`}>{t}</button>)}</div>
          {all.length > 0 && <input type="search" value={q} onChange={e => { setQ(e.target.value); setMore(60) }} aria-label="Search your notes" placeholder="Search your notes" autoComplete="off" className="h-12 rounded-full border border-control bg-surface px-5 text-[max(16px,1rem)]" />}
          {failed && <div className="card p-4"><p>Your notes couldn’t be read. Nothing was changed.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => void load()}>Try again</button></div>}
          {rows && !all.length && <div className="card flex flex-col gap-3 p-5"><p className="font-serif text-[1.1875rem] font-semibold">No notes in the trial yet</p><p className="text-[.9375rem] leading-relaxed text-ink2">Write one with the round button, or bring in a copy of your own notes from a Verbo backup. The real Verbo isn’t touched.</p><button type="button" className="btn bg-primary text-on-primary" onClick={() => setCopy(true)}>Bring in a copy</button></div>}
          {rows && !!all.length && !list.length && <p className="py-4 text-muted">{dq ? `No notes with “${dq.trim()}”.` : 'Nothing here yet.'}</p>}
          {groups.map(([d, l], i) => <section key={d + i}><h2 className="mb-1.5 px-1 text-[.875rem] font-medium text-muted">{d}</h2><div className="card overflow-hidden py-1">{l.map(r => <NoteRow key={r.id} r={r} on={r.id === id} open={open} />)}</div></section>)}
          {list.length > more && <button type="button" className="btn bg-chip" onClick={() => setMore(more + 200)}>Show more ({list.length - more} left)</button>}
        </div>
      </div>
      <button type="button" aria-label="New note" onClick={() => { const n = fresh(); open(n.id, n) }} className={`absolute right-5 bottom-5 z-10 ${id ? 'hidden lg:flex' : 'flex'} h-15 w-15 items-center justify-center rounded-full bg-primary text-on-primary shadow-p lg:right-auto lg:left-84`}><Icon n="plus" size={26} w={2} /></button>
      <div className={`lg:relative lg:min-w-0 lg:flex-1 ${id ? 'absolute inset-0' : 'hidden lg:block'}`}>
        {note ? <Suspense fallback={<p role="status" className="p-6 text-muted">Opening…</p>}><NotePage key={note.id} note={note} close={close} go={go} /></Suspense>
          : id && rows ? <div className="p-6"><p>This note isn’t in the trial.</p><button type="button" className="btn mt-3 bg-chip" onClick={close}>Back to Journal</button></div>
            : <p className="hidden h-full items-center justify-center text-muted lg:flex">Choose a note, or write a new one.</p>}
      </div>
      {copy && <CopySheet rows={all} onClose={() => setCopy(false)} />}
    </div>
  )
}

function NoteRow({ r, on, open }: { r: Row; on: boolean; open: (id: string) => void }) {
  const n = r.n, b = n.body.startsWith(n.title) ? n.body.slice(n.title.length).trim() : n.body
  return (
    <button type="button" aria-current={on || undefined} onClick={() => open(r.id)} className={`flex min-h-14 w-full items-center gap-3 px-4 py-2.5 ${on ? 'bg-chip' : ''}`}>
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><Icon n={isDev(n) ? 'devotion' : 'note'} size={20} /></span>
      <span className="min-w-0 flex-1"><span className="block truncate text-[.9375rem] font-semibold">{n.title || 'Untitled note'}</span><span className="block truncate text-[.8125rem] text-muted">{[n.ref && n.ref !== 'No passage' && n.ref !== n.title ? n.ref : '', b.slice(0, 120).replace(/\n/g, ' ')].filter(Boolean).join(' · ') || 'No text'}</span></span>
      <span className="flex-none text-[.8125rem] text-muted">{when(n) ? new Date(when(n)).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}</span>
    </button>
  )
}

const some = (n: number, t: string) => `${n} ${t}${n === 1 ? '' : 's'}`
function CopySheet({ rows, onClose }: { rows: Row[]; onClose: () => void }) {
  const inp = useRef<HTMLInputElement>(null), [busy, setBusy] = useState(false), [say, setSay] = useState<string[] | null>(null)
  const take = async (f: File) => {
    setBusy(true); setSay(null)
    try {
      const B = await import('./backup')
      try {
        const x = await B.open(f), r = await bring(x.notes, x.files)
        setSay([r.added + r.newer + r.kept ? `${some(r.added, 'note')} added${r.newer ? `, ${r.newer} updated` : ''}.` : x.notes.length ? 'You already have all of these notes.' : 'There are no notes in this backup.', r.kept ? `${some(r.kept, 'note')} you changed here ${r.kept === 1 ? 'was' : 'were'} left as ${r.kept === 1 ? 'it is' : 'they are'}.` : '', x.lost ? `${some(x.lost, 'photo or file')} couldn’t be read from the backup.`.replace('photo or files', 'photos or files') : ''].filter(Boolean))
      } catch (e) { setSay([e instanceof B.Said ? e.message : (e as Error)?.name === 'QuotaExceededError' ? 'There isn’t enough space on this device. Nothing was changed.' : 'The notes couldn’t be saved. Nothing was changed.']) }
    } catch { setSay(['This needs internet once. Try again when you’re online.']) }
    setBusy(false)
  }
  const give = async () => {
    setBusy(true)
    try {
      const b = await (await import('./backup')).make(rows), f = new File([b], `verbo-trial-notes-${new Date().toLocaleDateString('en-CA')}.json`, { type: 'application/json' })
      if (/iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }).catch(e => { if (e.name !== 'AbortError') throw e })
      else { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Saved ' + f.name) }
    } catch { toast('Couldn’t save the file. Try again.') }
    setBusy(false)
  }
  return (
    <Sheet title="Your notes" onClose={onClose}>
      <div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed">
        <p>To bring in a copy of your notes, open the real Verbo, save a backup in <b className="font-semibold">Offline and backup</b>, then choose that file here.</p>
        <p>Only notes and their photos come in. The real Verbo and the backup file stay as they are.</p>
        <input ref={inp} type="file" accept=".json,.zip,application/json,application/zip" hidden aria-hidden="true" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void take(f) }} />
        <button type="button" disabled={busy} className="btn bg-primary text-on-primary disabled:opacity-60" onClick={() => inp.current?.click()}>{busy ? 'Working…' : 'Choose a backup file'}</button>
        <div role="status">{say && <div className="rounded-[14px] bg-chip px-4 py-3">{say.map(t => <p key={t}>{t}</p>)}</div>}</div>
        {!!rows.length && <button type="button" disabled={busy} className="btn border border-control bg-surface" onClick={give}>Save the trial’s notes to a file</button>}
      </div>
    </Sheet>
  )
}
