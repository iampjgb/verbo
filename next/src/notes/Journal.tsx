import { lazy, Suspense, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import type { Go } from '../App'
import { bookName, quote, textFile, type Text } from '../lib/bible'
import { useData } from '../lib/data'
import { back, peek, push, usePath, wish } from '../lib/nav'
import { get, small, useStore } from '../lib/store'
import { verseOfDay } from '../lib/today'
import { Chips, useKept } from '../library/parts'
import { useAll, useGone } from '../margin/pins'
import { Pill } from '../menu/frame'
import { New } from '../home/New'
import { HERE, REAL, SWITCHED } from '../switch/where'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { visiting } from './book/state'
import { bring, fresh, isDev, load, says, useLib, useNotes, when, type Brought, type Note, type Row } from './db'
import { G } from './journal/bits'
import { Bar } from './journal/Filter'
import { Name, SEG, SEGB, Top } from './journal/frame'
import { List } from './journal/List'
import { One } from './journal/Menu'
import { arrange, count, keepView, NONE, TABS, tabWas, viewWas, type Entry, type Filter, type Tab, type View } from './journal/view'
import { dayOf } from './parts'
import { hidden, pins, all as allTpls, type T } from './tpl'
import type { Src } from './journal/NewDev'

// The Journal: devotions, notes and the Margin Bible's chapters in one list, by groups and filters, as lines or cards; its calendar; notebooks and folders; Recently deleted
// A note opens over it, or beside it on a wide screen
const NotePage = lazy(() => import('./NotePage')), Margins = lazy(() => import('../margin/Mini').then(m => ({ default: m.Margins })))
const Folders = lazy(() => import('./Folders').then(m => ({ default: m.Folders }))), Deleted = lazy(() => import('./Folders').then(m => ({ default: m.Deleted })))
const Calendar = lazy(() => import('./journal/Calendar').then(m => ({ default: m.Calendar }))), FilterSheet = lazy(() => import('./journal/Filter').then(m => ({ default: m.FilterSheet }))), NewDevotion = lazy(() => import('./journal/NewDev').then(m => ({ default: m.NewDevotion })))
// what Search looks through, words added to handwriting too
const texts = new WeakMap<Note, string>(), textOf = (n: Note) => { let t = texts.get(n); if (t === undefined) texts.set(n, t = `${n.title} ${n.ref ?? ''} ${n.body} ${n.method ?? ''} ${(n.tags ?? []).join(' ')} ${says(n.html)}`.toLowerCase()); return t }
const isToday = (t: number) => dayOf(t) === dayOf(Date.now())

export function Journal({ open, id, made, close }: { open: (id: string, n?: Note) => void; id: string | null; made: Note | null; close: () => void; go: Go }) {
  const { rows, failed } = useNotes(), { tpls, prefs, folders } = useLib(), [tab, setTab] = useState(tabWas), [V, setV] = useState(viewWas), [F, setF] = useKept<Filter>('journal:filter', NONE)
  const [find, setFind] = useState(false), [q, setQ] = useState(''), dq = useDeferredValue(find ? q : ''), [tpl, setTpl] = useState('all'), [lim, setLim] = useState(50), [sheet, setSheet] = useState<null | 'copy' | 'filter' | { day: number | null }>(null), [host, setHost] = useState<HTMLElement | null>(null)
  const path = usePath(), [spot, setSpot] = useState('journal'), at = path.startsWith('journal') ? path : spot; useEffect(() => { if (path.startsWith('journal')) setSpot(path) }, [path]) // the list stays where it was while a note is open
  const [, view = '', fold = ''] = at.split('/')
  const all = useMemo(() => (rows ?? []).filter(r => !r.gone).sort((a, b) => when(b.n) - when(a.n)), [rows]), gone = useMemo(() => (rows ?? []).filter(r => r.gone).sort((a, b) => b.gone! - a.gone!), [rows])
  useEffect(() => { if (!id) visiting(false) }, [id]) // the notebook that was opened from the shelf is closed
  // the Margin Bible is read once the notes are in, and a moment later when a note is open, so words typed just before a reload are saved first
  const [late, setLate] = useState(false); useEffect(() => { if (!rows || late) return; const t = setTimeout(() => setLate(true), id ? 1500 : 0); return () => clearTimeout(t) }, [rows, id, late])
  const lost = useGone(late).length // margins taken out of chapters wait in Recently deleted too
  const { ver } = useStore('prefs'), M = useAll((tab === 'all' || tab === 'mg') && late), [mf, setMf] = useState({ v: '', b: '', c: '' })
  const mg = useMemo(() => M ? M.sum.groups(M.sum.items(M.L, b => bookName(b, ver))) : [], [M, ver])
  const ways = useMemo(() => [...new Set(all.filter(r => isDev(r.n)).map(r => r.n.method || 'Blank'))], [all]), way = find && tab === 'dv' && ways.includes(tpl) ? tpl : 'all'
  const list = useMemo(() => {
    const w = dq.toLowerCase().split(/\s+/).filter(Boolean), has = (t: string) => w.every(x => t.includes(x))
    const L: Entry[] = tab === 'mg' ? [] : all.filter(r => (tab === 'all' || isDev(r.n) === (tab === 'dv')) && (way === 'all' || (r.n.method || 'Blank') === way) && (!w.length || has(textOf(r.n)))).map(r => ({ t: when(r.n), r }))
    if (tab === 'all' && mg.length) { for (const g of mg) if (!w.length || has(`${g.title} ${g.body}`.toLowerCase())) L.push({ t: g.date || 0, g }); L.sort((a, b) => b.t - a.t) }
    return L
  }, [all, tab, dq, mg, way])
  const lines = useMemo(() => arrange(list, F, V, folders), [list, F, V, folders]), found = useMemo(() => new Set(lines.map(l => l.x)).size, [lines])
  const note = id ? made?.id === id ? made : all.find(r => r.id === id)?.n ?? null : null
  // today: a devotion written on this day, and the one with the verse of the day
  const D = verseOfDay(), text = useData<Text>(textFile(ver, D.b))?.[D.c]?.[D.v - 1], today = all.filter(r => isDev(r.n) && isToday(when(r.n))), first = today.find(r => !r.n.completedAt) ?? today[0], done = first?.n.completedAt ? first : null, now = today.find(r => r.n.ref === D.ref && !r.n.completedAt) ?? today.find(r => r.n.ref === D.ref)
  const favs = useMemo(() => { const l = allTpls(tpls); return pins(prefs).filter(i => !hidden(prefs).includes(i)).map(i => l.find(t => t.id === i && (!t.mine || t.show !== 'books'))).filter(t => !!t) }, [tpls, prefs]), fav = favs[0]
  const write = async (t: T, src: Src, date: number | null = null) => {
    try { const n = await (await import('./journal/write')).devotion(t, src, { date: date !== null && !isToday(date) ? dayOf(date) + 432e5 : undefined }, tpls); setSheet(null); open(n.id, n) } catch { toast('This needs internet once. Try again when you’re online.') }
  }
  const start = (day: number | null = null) => void write(fav ?? allTpls([]).find(t => t.id === 'b:blank')!, 'today', day)
  useEffect(() => { const w = wish.devotion; if (rows && w) { wish.devotion = false; if (w === 'pick') setSheet({ day: null }); else if (now && w !== 'new') open(now.id); else start() } }, [rows, path]) // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (t: Tab) => { small('jntab', t); setTab(t); setLim(50); setTpl('all') }, look = (v: View) => { keepView(v); setV(v); setLim(50) }, sift = (f: Filter) => { setF(f); setLim(50) }
  const head = !find && tab !== 'nt' && tab !== 'mg' && !!rows, bar = tab !== 'mg' && list.length > 0, home = !view
  return (
    <div ref={setHost} className="absolute inset-0 leading-[normal] lg:flex">
      <div className={`absolute inset-0 overflow-y-auto overflow-x-hidden ${id ? 'hidden lg:relative lg:inset-auto lg:block lg:w-[352px] lg:flex-none lg:bg-bg lg:shadow-[inset_-1px_0_0_var(--line)]' : 'wm:px-[calc((100%-760px)/2)] lg:px-[max(0px,calc((100%-760px)/2))] ls:px-[max(0px,calc((100%-680px)/2))]'}`} key={at}>
        {view === 'folders' ? <Suspense fallback={<Wait />}>{rows && <Folders rows={all} at={fold || null} id={id} host={id ? null : host} open={open} close={() => back(fold ? 'journal/folders' : 'journal')} />}</Suspense>
          : view === 'deleted' ? <div className="flex flex-col gap-3 px-5 pt-[calc(6px+env(safe-area-inset-top))] pb-28 leading-[1.5]"><Suspense fallback={<Wait />}><Deleted rows={gone} close={() => back('journal')} /></Suspense></div>
          : <>
            <Top /><Name t={view === 'calendar' ? 'Calendar' : 'Journal'}>{home && <><button type="button" className="icb active:opacity-70" aria-label="Calendar" onClick={() => push('journal/calendar')}><G n="cal" /></button><button type="button" className="icb active:opacity-70" aria-label="Notebooks and folders" onClick={() => push('journal/folders', true)}><G n="folder" fixed /></button><button type="button" className="icb active:opacity-70" aria-label="Search your journal" aria-expanded={find} onClick={() => { setFind(!find); setQ(''); setTpl('all') }}><G n="search" /></button></>}</Name>
            <div className="flex flex-col gap-[16px] px-[20px] pb-[116px]">
              {view === 'calendar' ? <Suspense fallback={<Wait />}><Calendar rows={all} start={tab === 'dv' ? 'dev' : tab === 'nt' ? 'note' : 'all'} back={() => back('journal')} open={open} write={(dev, day) => { if (dev) start(day); else { const n = fresh(isToday(day) ? {} : { date: day + 432e5 }); open(n.id, n) } }} /></Suspense> : <>
              <div data-slide role="group" aria-label="Show" className={SEG}>{TABS.map(([k, t]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => pick(k)} className={`${SEGB} ${tab === k ? 'bg-raised text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}</div>
              {find && <label className="flex min-h-[44px] items-center gap-[8px] rounded-[12px] border border-control bg-surface pr-[6px] pl-[12px] focus-within:border-accent focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_18%,transparent)]"><G n="search" size={18} className="text-muted" /><input type="search" autoFocus value={q} onChange={e => { setQ(e.target.value); setLim(50) }} aria-label="Search your journal" placeholder="Search your journal" autoComplete="off" className="min-h-[44px] min-w-0 flex-1 bg-transparent text-[max(16px,1rem)] text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden" /></label>}
              {find && tab === 'dv' && ways.length > 1 && <Chips name="Filter by template" list={[['all', 'All'], ...ways.map((m): [string, string] => [m, m])]} now={way} on={m => { setTpl(m); setLim(50) }} />}
              {head && !done && <section aria-label="Today" className="flex flex-col gap-[10px] rounded-[16px] bg-tint p-[18px]">
                <p className="text-[.875rem] font-semibold text-primary">Today’s verse</p>
                <button type="button" onClick={() => peek({ kind: 'verse', b: D.b, c: D.c, v: D.v })} className="min-h-[44px] text-left font-serif text-[1.125rem] leading-[1.55] focus-visible:rounded-[6px] active:opacity-70">{text ? quote(text) : 'Verse text is not available yet.'}<span className="sr-only">, {D.ref}, show the verse</span></button>
                <div className="flex flex-wrap items-center justify-between gap-[10px]"><p aria-hidden="true" className="flex items-center gap-[6px] text-[.875rem] font-semibold text-ref">{D.ref} <span className="text-[max(11px,.75rem)] font-medium text-muted">{ver}</span></p>
                  <span className="inline-flex overflow-hidden rounded-[23px] bg-primary text-[.9375rem] font-semibold text-on-primary shadow-1"><button type="button" onClick={() => { if (now) open(now.id); else start() }} className={`min-h-[46px] pl-[16px] text-center focus-visible:-outline-offset-5 focus-visible:outline-on-primary active:opacity-70 ${now || !fav ? 'pr-[16px]' : 'pr-[10px]'}`}>{now ? 'Continue' : fav && fav.id !== 'b:blank' && fav.name.length <= 15 ? 'Write ' + fav.name : 'Write devotion'}</button>{!now && !!fav && <button type="button" aria-label="Choose another template or verse" onClick={() => setSheet({ day: null })} className="grid min-h-[46px] w-[44px] place-items-center bg-black/13 focus-visible:-outline-offset-5 focus-visible:outline-on-primary active:opacity-70"><G n="down" size={16} w={2.4} fixed /></button>}</span></div>
              </section>}
              {head && done && <button type="button" onClick={() => open(done.id)} className="relative flex min-h-[60px] w-full items-center gap-[12px] overflow-hidden rounded-[16px] bg-surface px-[16px] py-[10px] text-left before:absolute before:inset-0 before:bg-ok before:opacity-11 before:content-[''] active:opacity-70"><span aria-hidden="true" className="relative grid h-[32px] w-[32px] flex-none place-items-center rounded-full bg-ok text-surface"><G n="check" size={18} w={2.6} fixed /></span><span className="relative flex min-w-0 flex-1 flex-col gap-px"><b className="text-[.9375rem] font-semibold">Today’s devotion is written</b><small className="text-[.8125rem] text-ink2">{done.n.ref || done.n.title || 'Open it to read or change it'}</small></span><em className="relative text-[.90625rem] font-semibold text-ok not-italic">Open</em></button>}
              {failed && <div className="card p-4"><p>Your notes couldn’t be read. Nothing was changed.</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => void load()}>Try again</button></div>}
              {tab === 'mg' && M && <Suspense><Margins groups={mg} q={dq} f={mf} setF={setMf} /></Suspense>}
              {bar && <Bar view={V} F={F} set={look} open={() => setSheet('filter')} />}
              {lines.length > 0 && <List lines={lines.slice(0, lim)} cards={V.v === 'cards'} byDate={V.g === 'date'} folders={folders} ver={ver} now={id} open={open} />}
              {bar && !lines.length && count(F) > 0 && <Pill className="self-start" go={() => sift(NONE)}>Clear filters</Pill>}
              {tab !== 'mg' && rows && !lines.length && <p className="mx-[4px] my-[8px] text-[.9375rem] leading-[1.5] text-muted">{list.length ? 'Nothing matches these filters.' : dq || way !== 'all' ? 'Nothing in your journal matches this.' : tab === 'nt' ? 'No notes yet. Tap New note, or tap a verse and choose Note.' : tab === 'dv' ? 'No devotions yet. Start with today’s verse or choose your own.' : 'Your devotions and notes will appear here.'}</p>}
              {lines.length > lim && <Pill go={() => setLim(lim + 50)}>Show more</Pill>}
              <div className="flex flex-col">{!!(gone.length + lost) && <button type="button" className={FOOT} onClick={() => push('journal/deleted')}><G n="trash" size={20} /><span className="flex-1">Recently deleted</span><span className="text-muted">{gone.length + lost}</span></button>}
                {/* only here: the live app keeps this in Offline and backup */}{rows && <button type="button" className={FOOT} onClick={() => setSheet('copy')}><Icon n="share" size={20} /><span className="flex-1">Bring in or save notes</span></button>}</div>
              </>}
            </div>
          </>}
      </div>
      {!id && (home || view === 'calendar') && (tab === 'all' ? <New onDevotion={how => how === 'pick' ? setSheet({ day: null }) : start()} /> : tab === 'mg' ? <One label="Write in margin" go={() => push('margin')} /> : tab === 'dv' ? <One label="New devotion" go={() => start()} /> : <One label="New note" go={() => { const n = fresh(); open(n.id, n) }} />)}
      {id && <div className="absolute inset-0 lg:relative lg:inset-auto lg:min-w-0 lg:flex-1">
        {note ? <Suspense fallback={<p role="status" className="p-6 text-muted">Opening…</p>}><NotePage key={note.id} note={note} close={close} open={open} /></Suspense>
          : rows && <div className="p-6"><p>{SWITCHED ? 'This note isn’t here.' : 'This note isn’t in the trial.'}</p><button type="button" className="btn mt-3 bg-chip" onClick={close}>Back to Journal</button></div>}
      </div>}
      {sheet === 'copy' && <CopySheet rows={all} onClose={() => setSheet(null)} />}
      {sheet === 'filter' && <Suspense><FilterSheet all={list} found={found} view={V} F={F} setView={look} setF={sift} onClose={() => setSheet(null)} /></Suspense>}
      {typeof sheet === 'object' && sheet && <Suspense><NewDevotion day={sheet.day} start={(t, s) => void write(t, s, sheet.day)} onClose={() => setSheet(null)} /></Suspense>}
    </div>
  )
}
const Wait = () => <p role="status" className="p-5 text-muted">Opening…</p>
const FOOT = 'flex min-h-[52px] w-full items-center gap-[12px] px-[4px] text-left text-[1rem] text-ink2 active:opacity-70'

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
