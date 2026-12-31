import { useKept } from '../library/parts'
import { HERE, REAL, SWITCHED } from '../switch/where'
import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { BOOKS, bookName, quote, textFile, verses, type Text } from '../lib/bible'
import { useData, want } from '../lib/data'
import { back, push, usePath, wish } from '../lib/nav'
import { get, useStore } from '../lib/store'
import { verseOfDay } from '../lib/today'
import { Icon } from '../ui/Icon'
import { MenuButton } from '../menu/Button'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { bring, fresh, isDev, load, says, useLib, useNotes, when, type Brought, type Note, type Row } from './db'
import { MarginRow } from '../margin/Pin'
import { useAll, useGone, where } from '../margin/pins'
import type { Group } from '../margin/sum'
import { TabsSq } from '../tabs/Square'

const NotePage = lazy(() => import('./NotePage')), Margins = lazy(() => import('../margin/Mini').then(m => ({ default: m.Margins })))
const parts = () => import('./Folders')
type More = Awaited<ReturnType<typeof parts>>
type Seg = 'all' | 'dev' | 'note' | 'mg'
const SEG: [Seg, string][] = [['all', 'All'], ['dev', 'Devotions'], ['note', 'Notes'], ['mg', 'Margins']]
// a note, or a chapter of the Margin Bible (in All and Margins), with its time
type Entry = { t: number; r?: Row; g?: Group }
const day = (t: number) => { const d = new Date(t), n = new Date(), k = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime() - new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) / 864e5); return !t ? 'No date' : k === 0 ? 'Today' : k === 1 ? 'Yesterday' : d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) }
// what Search looks through, words added to handwriting too
const texts = new WeakMap<Note, string>(), textOf = (n: Note) => { let t = texts.get(n); if (t === undefined) texts.set(n, t = `${n.title} ${n.ref ?? ''} ${n.body} ${(n.tags ?? []).join(' ')} ${says(n.html)}`.toLowerCase()); return t }

export function Journal({ open, id, made, close }: { open: (id: string, n?: Note) => void; id: string | null; made: Note | null; close: () => void; go: Go }) {
  const { rows, failed } = useNotes(), { tpls, prefs } = useLib(), [seg, setSeg] = useKept<Seg>('journal:seg', 'all'), [q, setQ] = useState(''), dq = useDeferredValue(q), [more, setMore] = useState(60), [copy, setCopy] = useState(false), [pick, setPick] = useState(false)
  const [P, setP] = useState<More | null>(null); useEffect(() => { let on = true; parts().then(m => { if (on) setP(m) }, () => {}); return () => { on = false } }, [])
  const path = usePath(), [spot, setSpot] = useState('journal'), at = path.startsWith('journal') ? path : spot; useEffect(() => { if (path.startsWith('journal')) setSpot(path) }, [path]) // the list stays where it was while a note is open
  const [, view = '', fold = ''] = at.split('/')
  const all = useMemo(() => (rows ?? []).filter(r => !r.gone).sort((a, b) => when(b.n) - when(a.n)), [rows]), gone = useMemo(() => (rows ?? []).filter(r => r.gone).sort((a, b) => b.gone! - a.gone!), [rows])
  // the Margin Bible is read once the notes are in, and a moment later when a note is open, so words typed just before a reload are saved first
  const [late, setLate] = useState(false); useEffect(() => { if (!rows || late) return; const t = setTimeout(() => setLate(true), id ? 1500 : 0); return () => clearTimeout(t) }, [rows, id, late])
  // what was written in the Margin Bible, a card for each chapter in a version, as the live app's mbGroups
  const lost = useGone(late).length // margins taken out of chapters wait in Recently deleted too
  const { ver: rv } = useStore('prefs'), M = useAll((seg === 'all' || seg === 'mg') && late), [mf, setMf] = useState({ v: '', b: '', c: '' })
  const mg = useMemo(() => M ? M.sum.groups(M.sum.items(M.L, b => bookName(b, rv))) : [], [M, rv])
  const list = useMemo(() => {
    const w = dq.toLowerCase().split(/\s+/).filter(Boolean), has = (t: string) => w.every(x => t.includes(x))
    const L: Entry[] = seg === 'mg' ? [] : all.filter(r => (seg === 'all' || isDev(r.n) === (seg === 'dev')) && (!w.length || has(textOf(r.n)))).map(r => ({ t: when(r.n), r }))
    if (seg === 'all' && mg.length) { for (const g of mg) if (!w.length || has(`${g.title} ${g.body}`.toLowerCase())) L.push({ t: g.date || 0, g }); L.sort((a, b) => b.t - a.t) }
    return L
  }, [all, seg, dq, mg])
  const groups = useMemo(() => { const g: [string, Entry[]][] = []; for (const r of list.slice(0, more)) { const d = day(r.t); if (g.length && g[g.length - 1][0] === d) g[g.length - 1][1].push(r); else g.push([d, [r]]) } return g }, [list, more])
  const note = id ? made?.id === id ? made : all.find(r => r.id === id)?.n ?? null : null, here = view === 'folders' && fold ? { fold } : {}, dev = seg === 'dev' && !view
  // a new devotion: the verse of the day and the first favorite template, straight to writing
  const V = verseOfDay(), ver = rv, text = useData<Text>(textFile(ver, V.b))?.[V.c]?.[V.v - 1], now = all.find(r => isDev(r.n) && day(when(r.n)) === 'Today'), T = P?.first(tpls, prefs)
  const devotion = async (t = T) => {
    const M = P ?? await parts().catch(() => null), tp = t ?? M?.first(tpls, prefs); if (!M || !tp) return toast('This needs internet once. Try again when you’re online.')
    await want(textFile(ver, V.b)); const n = fresh({ id: 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind: 'dev', ref: V.ref, book: BOOKS[V.b][0], quote: verses(ver, V.b, V.c)?.[V.v - 1] ?? '', method: tp.name, createdAt: Date.now(), ...here })
    n.html = M.withTpl('', tp, n, tpls).html; setPick(false); open(n.id, n)
  }
  useEffect(() => { const w = wish.devotion; if (rows && w) { wish.devotion = false; if (w === 'pick') setPick(true); else if (now && w !== 'new') open(now.id); else void devotion() } }, [rows])
  return (
    <div className="absolute inset-0 lg:flex">
      <div className={`absolute inset-0 overflow-y-auto lg:relative lg:inset-auto lg:block lg:w-105 lg:flex-none ${id ? 'hidden' : ''}`} key={at}>
        <div className="mx-auto flex flex-col gap-3 px-5 wm:max-w-[760px] pt-[calc(6px+env(safe-area-inset-top))] pb-28">
          {!view && <div className="-mx-2.5 -mb-3 flex justify-between"><MenuButton /><TabsSq /></div>}
          {view ? P ? view === 'deleted' ? <P.Deleted rows={gone} close={() => back('journal')} /> : <P.Folders rows={all} at={fold || null} id={id} open={open} close={() => back(fold ? 'journal/folders' : 'journal')} /> : <p role="status" className="text-muted">Opening…</p> : <>
          <div className="flex items-center"><h1 className="min-w-0 flex-1 truncate font-serif text-[1.75rem] font-semibold">Journal</h1><button type="button" className="icb" aria-label="Folders" onClick={() => push('journal/folders')}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" /></svg></button><button type="button" className="icb" aria-label="Bring in or save notes" onClick={() => setCopy(true)}><Icon n="share" /></button></div>
          <div data-slide role="group" aria-label="Show" className="flex rounded-full bg-chip p-1 tm:overflow-x-auto tm:overflow-y-hidden tm:[scrollbar-width:none] tl:overflow-x-auto tl:overflow-y-hidden tl:[scrollbar-width:none] txl:overflow-x-auto txl:overflow-y-hidden txl:[scrollbar-width:none]">{SEG.map(([k, t]) => <button key={k} type="button" aria-pressed={seg === k} onClick={() => { setSeg(k); setMore(60) }} className={`min-h-11 flex-1 rounded-full text-center text-[.875rem] font-semibold tm:flex-[1_0_auto] tm:px-[12px] tm:whitespace-nowrap tl:flex-[1_0_auto] tl:px-[12px] tl:whitespace-nowrap txl:flex-[1_0_auto] txl:px-[12px] txl:whitespace-nowrap ${seg === k ? 'bg-surface shadow-1' : ''}`}>{t}</button>)}</div>
          {seg !== 'note' && seg !== 'mg' && !dq && rows && !now?.n.completedAt && <section aria-label="Today’s verse" className="flex flex-col gap-3 rounded-[16px] bg-tint p-4.5">
            <p className="text-[.875rem] font-medium">Today’s verse</p>{text && <p className="font-serif text-[1.125rem] leading-relaxed">{quote(text)}</p>}
            <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[.875rem] font-semibold">{bookName(V.b, ver)} {V.c}:{V.v} <span className="font-normal">{ver}</span></p>
              {now ? <button type="button" className="btn bg-primary text-on-primary" onClick={() => open(now.id)}>Continue</button> : <span className="flex"><button type="button" className="btn rounded-r-none! bg-primary pr-3! text-on-primary" onClick={() => void devotion()}>Write {T?.name ?? 'a devotion'}</button><button type="button" aria-label="Choose another template" className="btn rounded-l-none! bg-primary pr-4! pl-3! text-on-primary" onClick={() => setPick(true)}><Icon n="next" size={16} w={2.4} /></button></span>}</div>
          </section>}
          {(all.length > 0 || mg.length > 0) && <input type="search" value={q} onChange={e => { setQ(e.target.value); setMore(60) }} aria-label="Search your notes" placeholder="Search your notes" autoComplete="off" className="h-12 rounded-full border border-control bg-surface px-5 text-[max(16px,1rem)]" />}
          {failed && <div className="card p-4"><p>Your notes couldn’t be read. Nothing was changed.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => void load()}>Try again</button></div>}
          {seg === 'mg' && M && <Suspense><Margins groups={mg} q={dq} f={mf} setF={setMf} /></Suspense>}
          {seg !== 'mg' && rows && !all.length && !list.length && <div className="card flex flex-col gap-3 p-5"><p className="font-serif text-[1.1875rem] font-semibold">{SWITCHED ? 'No notes yet' : 'No notes in the trial yet'}</p><p className="text-[.9375rem] leading-relaxed text-ink2">Write one with the round button, or bring in a copy of your own notes from a Verbo backup. The {REAL} isn’t touched.</p><button type="button" className="btn bg-primary text-on-primary" onClick={() => setCopy(true)}>Bring in a copy</button></div>}
          {seg !== 'mg' && rows && !!all.length && !list.length && <p className="py-4 text-muted">{dq ? `No notes with “${dq.trim()}”.` : 'Nothing here yet.'}</p>}
          {groups.map(([d, l], i) => <section key={d + i}><h2 className="mb-1.5 px-1 text-[.875rem] font-medium text-muted">{d}</h2><div className="card overflow-hidden py-1">{l.map(e => e.r ? <NoteRow key={e.r.id} r={e.r} on={e.r.id === id} open={open} /> : <MarginRow key={e.g!.id} id={e.g!.id} title={e.g!.title} vs={M!.sum.verses(e.g!.mb)} kd={M!.sum.kinds(e.g!.mb.k)} at={e.t} open={() => push(where(e.g!.id, e.g!.mb.top))} />)}</div></section>)}
          {list.length > more && <button type="button" className="btn bg-chip" onClick={() => setMore(more + 200)}>Show more ({list.length - more} left)</button>}
          {!!(gone.length + lost) && !dq && <button type="button" className="flex min-h-13 items-center gap-3 px-1 text-ink2" onClick={() => push('journal/deleted')}><Icon n="trash" /><span className="flex-1">Recently deleted</span><span className="text-[.875rem] text-muted">{gone.length + lost}</span><Icon n="next" size={18} /></button>}
          </>}
        </div>
      </div>
      {view !== 'deleted' && <button type="button" aria-label={seg === 'mg' && !view ? 'Write in margin' : dev ? 'New devotion' : 'New note'} onClick={() => { if (seg === 'mg' && !view) return push('margin'); if (dev) return void devotion(); const n = fresh(here); open(n.id, n) }} className={`absolute right-5 bottom-5 z-10 ${id ? 'hidden lg:flex' : 'flex'} h-15 w-15 items-center justify-center rounded-full bg-primary text-on-primary shadow-p lg:right-auto lg:left-84`}><Icon n="plus" size={26} w={2} /></button>}
      <div className={`lg:relative lg:min-w-0 lg:flex-1 ${id ? 'absolute inset-0' : 'hidden lg:block'}`}>
        {note ? <Suspense fallback={<p role="status" className="p-6 text-muted">Opening…</p>}><NotePage key={note.id} note={note} close={close} open={open} /></Suspense>
          : id && rows ? <div className="p-6"><p>{SWITCHED ? 'This note isn’t here.' : 'This note isn’t in the trial.'}</p><button type="button" className="btn mt-3 bg-chip" onClick={close}>Back to Journal</button></div>
            : <p className="hidden h-full items-center justify-center text-muted lg:flex">Choose a note, or write a new one.</p>}
      </div>
      {copy && <CopySheet rows={all} onClose={() => setCopy(false)} />}
      {pick && P && <P.TemplateSheet note={{ ...fresh(), kind: 'dev', ref: V.ref, quote: text ?? '', method: '' }} onClose={() => setPick(false)} use={t => void devotion(t)} />}
    </div>
  )
}

export function NoteRow({ r, on, open }: { r: Row; on: boolean; open: (id: string) => void }) {
  const n = r.n, b = (n.body.startsWith(n.title) ? n.body.slice(n.title.length).trim() : n.body) || says(n.html), dev = isDev(n)
  return (
    <button type="button" aria-current={on || undefined} onClick={() => open(r.id)} className={`flex min-h-14 w-full items-center gap-3 px-4 py-2.5 ${on ? 'bg-chip' : ''}`}>
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-chip"><Icon n={dev ? 'devotion' : 'note'} size={20} /></span>
      <span className="min-w-0 flex-1"><span className="flex items-center gap-2"><span className="truncate text-[.9375rem] font-semibold">{n.title || 'Untitled note'}</span>{dev && !n.completedAt && <span className="flex-none rounded-full bg-chip px-2 py-0.5 text-[.75rem] font-medium">Draft</span>}</span><span className="block truncate text-[.8125rem] text-muted">{[n.ref && n.ref !== 'No passage' && n.ref !== n.title ? n.ref : '', b.slice(0, 120).replace(/\n/g, ' ')].filter(Boolean).join(' · ') || 'No text'}</span></span>
      <span className="flex-none text-[.8125rem] text-muted">{when(n) ? new Date(when(n)).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''}</span>
    </button>
  )
}

const some = (n: number, t: string) => `${n} ${t}${n === 1 ? '' : 's'}`
const told = (r: Brought, n: number, from: 'backup' | 'real') => [r.added + r.newer + r.kept ? `${some(r.added, 'note')} added${r.newer ? `, ${r.newer} updated` : ''}.` : n ? 'You already have all of these notes.' : from === 'backup' ? 'There are no notes in this backup.' : `There are no notes in the ${REAL}.`, r.kept ? `${some(r.kept, 'note')} you changed here ${r.kept === 1 ? 'was' : 'were'} left as ${r.kept === 1 ? 'it is' : 'they are'}.` : '', r.binned ? `${some(r.binned, 'note')} in Recently deleted.` : ''].filter(Boolean)
function CopySheet({ rows, onClose }: { rows: Row[]; onClose: () => void }) {
  const inp = useRef<HTMLInputElement>(null), [busy, setBusy] = useState(false), [say, setSay] = useState<string[] | null>(null), [lock, setLock] = useState<File | null>(null), [rec, setRec] = useState(false), [show, setShow] = useState(false), word = useRef<HTMLInputElement>(null), { folders, tpls, prefs } = useLib(), [found, setFound] = useState<{ notes: number } | null | undefined>(undefined), [kept, setKept] = useState<number | null>(null)
  useEffect(() => { void import('./live').then(async L => { setFound(await L.look()); setKept(await L.lastKept()) }) }, [])
  const take = async (f: File, secret?: { v: string; rec: boolean }) => {
    setBusy(true); setSay(null); if (!secret) setLock(null)
    try {
      const B = await import('./backup')
      try {
        const x = await B.open(f, secret), r = await bring(x), C = await import('./carry'), st = C.settle(x) // settings, highlights, Memorize and searches; what is here wins
        setLock(null); if (word.current) word.current.value = ''
        setSay([...told(r, x.notes.length, 'backup'), ...C.said(st), x.lost ? `${some(x.lost, 'photo or file')} couldn’t be read from the backup.`.replace('photo or files', 'photos or files') : '', x.damaged ? `${some(x.damaged, 'damaged note')} couldn’t be read and ${x.damaged === 1 ? 'was' : 'were'} left out.` : ''].filter(Boolean))
      } catch (e) { if (e instanceof B.Locked) { setLock(f); setRec(false); setShow(false) } else setSay([e instanceof B.Said ? e.message : (e as Error)?.name === 'QuotaExceededError' ? 'There isn’t enough space on this device. Nothing was changed.' : 'The notes couldn’t be saved. Nothing was changed.']) }
    } catch { setSay(['This needs internet once. Try again when you’re online.']) }
    setBusy(false)
  }
  const give = async () => {
    setBusy(true)
    try {
      const { file: b, lost, zip } = await (await import('./backup')).make(rows, { folders, tpls, hl: get('hl'), tplPrefs: prefs, local: (await import('./carry')).outward() }), f = new File([b], `verbo-trial-backup-${new Date().toLocaleDateString('en-CA')}.${zip ? 'zip' : 'json'}`, { type: zip ? 'application/zip' : 'application/json' })
      if (lost) setSay([`${some(lost, 'photo or file')} in your notes ${lost === 1 ? 'isn’t' : 'aren’t'} on this device, so ${lost === 1 ? 'it isn’t' : 'they aren’t'} in this file.`.replace('photo or files', 'photos or files')])
      if (/iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent) && navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] }).catch(e => { if (e.name !== 'AbortError') throw e })
      else { const a = document.createElement('a'), u = URL.createObjectURL(f); a.href = u; a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Saved ' + f.name) }
    } catch { toast('Couldn’t save the file. Try again.') }
    setBusy(false)
  }
  const move = async () => {
    setBusy(true); setSay(null)
    try {
      const L = await import('./live'), C = await import('./carry'), r = await L.carry()
      if (!r) setSay([`There’s nothing from the ${REAL} on this device.`])
      else setSay([...told(r.brought, r.brought.added + r.brought.newer + r.brought.same + r.brought.kept, 'real'), ...C.said(r.settled), r.audio ? `${some(r.audio, 'saved Bible chapter')} to listen to without internet.` : '', r.margins > 0 ? `Margin Bible marks came over for ${some(r.margins, 'chapter')}.` : r.margins < 0 ? 'Your Margin Bible couldn’t be brought over. Try again.' : '', r.mbLost ? `${some(r.mbLost, 'picture or file')} in your Margin Bible couldn’t be read, so ${r.mbLost === 1 ? 'it stays' : 'they stay'} in the real Verbo.`.replace('picture or files', 'pictures or files') : '', r.lost ? `${some(r.lost, 'photo or file')} in your notes couldn’t be read, so ${r.lost === 1 ? 'it stays' : 'they stay'} in the real Verbo.`.replace('photo or files', 'photos or files') : '', r.damaged ? `${some(r.damaged, 'damaged note')} couldn’t be read and ${r.damaged === 1 ? 'was' : 'were'} left out.` : '', r.settled.left.length ? `Still only in the real Verbo for now: ${r.settled.left.join(', ')}.` : '', 'The real Verbo is just as it was.'].filter(Boolean))
      setKept(await L.lastKept())
    } catch (e) { console.error('carry', e); setSay([(e as Error)?.name === 'QuotaExceededError' ? 'There isn’t enough space on this device. Nothing was changed.' : 'Your things couldn’t be brought over. Nothing was changed. Try again.']) }
    setBusy(false)
  }
  const unmove = async () => {
    setBusy(true); setSay(null)
    try { const L = await import('./live'); setSay([await L.undo() ? `${SWITCHED ? 'Verbo' : 'The trial'} is back as it was before you last brought your things over.` : 'There’s nothing to put back.']); setKept(await L.lastKept()) } catch { setSay(['That couldn’t be done. Nothing was changed.']) }
    setBusy(false)
  }
  return (
    <Sheet title="Your notes" onClose={onClose}>
      <div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed">
        {found && <section aria-label={`From the ${REAL}`} className="flex flex-col gap-3 rounded-[16px] bg-tint p-4">
          <p className="font-serif text-[1.0625rem] font-semibold">From the {REAL} on this device</p>
          <p>{found.notes ? `${some(found.notes, 'note')} can come over` : 'Your settings can come over'}, with photos, files, folders, templates, highlights, reading settings, Memorize and saved Bible audio. The {REAL} stays exactly as it is, and {HERE} keeps a copy of itself first.</p>
          <button type="button" disabled={busy} className="btn bg-primary text-on-primary disabled:opacity-60" onClick={() => void move()}>{busy ? 'Working…' : 'Bring over my notes and settings'}</button>
          {kept && <button type="button" disabled={busy} className="btn border border-control bg-surface disabled:opacity-60" onClick={() => void unmove()}>Put {HERE} back as it was</button>}
        </section>}
        <p>Or bring in a backup: open the {REAL}, save a backup in <b className="font-semibold">Offline and backup</b>, then choose that file here.</p>
        <p>Notes come in with their photos, files, folders and templates, and your verse highlights, reading settings and Memorize verses. The {REAL} and the backup file stay as they are.</p>
        <input ref={inp} type="file" accept=".json,.zip,application/json,application/zip" hidden aria-hidden="true" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; if (f) void take(f) }} />
        <button type="button" disabled={busy} className="btn bg-primary text-on-primary disabled:opacity-60" onClick={() => inp.current?.click()}>{busy ? 'Working…' : 'Choose a backup file'}</button>
        {lock && <form className="flex flex-col gap-3 rounded-[16px] bg-chip p-4" onSubmit={e => { e.preventDefault(); const v = word.current?.value ?? ''; if (v.trim()) void take(lock, { v, rec }); else setSay([rec ? 'Type your recovery key.' : 'Type your passphrase.']) }}>
          <p className="font-serif text-[1.0625rem] font-semibold">This backup is locked</p><p className="text-[.875rem] [overflow-wrap:anywhere]">{lock.name}</p>
          <label className="text-[.875rem] font-medium">{rec ? 'Recovery key' : 'Passphrase'}<input key={String(rec)} ref={word} type="text" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} style={{ WebkitTextSecurity: show ? 'none' : 'disc' } as React.CSSProperties} className="mt-1 h-12 w-full rounded-[14px] border border-control bg-surface px-4 text-[max(16px,1rem)] font-normal" /></label>
          <button type="submit" disabled={busy} className="btn bg-primary text-on-primary disabled:opacity-60">{busy ? 'Opening…' : 'Open backup'}</button>
          <div className="flex flex-wrap gap-2"><button type="button" className="btn px-3!" onClick={() => { setRec(!rec); setSay(null) }}>{rec ? 'Use passphrase instead' : 'Use recovery key instead'}</button><button type="button" aria-pressed={show} className="btn px-3!" onClick={() => setShow(!show)}>{show ? 'Hide what I type' : 'Show what I type'}</button></div>
        </form>}
        <div role="status">{say && <div className="rounded-[14px] bg-chip px-4 py-3">{say.map(t => <p key={t}>{t}</p>)}</div>}</div>
        {!!rows.length && <button type="button" disabled={busy} className="btn border border-control bg-surface" onClick={give}>{SWITCHED ? 'Save your notes and settings to a file' : 'Save the trial’s notes and settings to a file'}</button>}
      </div>
    </Sheet>
  )
}
