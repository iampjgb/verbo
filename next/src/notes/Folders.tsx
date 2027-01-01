import { SWITCHED } from '../switch/where'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { back, push } from '../lib/nav'
import { useGone, type GoneMargin } from '../margin/pins'
import { Pill, Swipe } from '../menu/frame'
import { Icon } from '../ui/Icon'
import { Low } from '../ui/Low'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { COVERS, pic, type Cover } from './book/paper'
import { coverOf, lastCover, lastIn, nameOf, notesOf, visiting } from './book/state'
import { bin, DAYS, folders, fresh, isDev, kill, move, useLib, when, type Folder, type Note, type Row as Kept } from './db'
import { down, foldOf, kids, made, path, taken, without } from './folders'
import { Dots, G, LBL, LINK, type Gl } from './journal/bits'
import { Name, SEG, SEGB, Top } from './journal/frame'
import { binNote } from './journal/List'
import { NewMenu, One } from './journal/Menu'
import { NewDevotion, type Src } from './journal/NewDev'
import { coversOn, keepCovers, noteWords, short } from './journal/view'
import { devotion } from './journal/write'
import { Line, MoveSheet, NameSheet, words } from './parts'
import { all, hidden, pins, type T } from './tpl'

export { TemplateSheet, withTpl } from './parts'
export { first } from './tpl'

const Head = ({ t, label, close, children }: { t: string; label: string; close: () => void; children?: React.ReactNode }) => <div className="-ml-2 flex items-center"><button type="button" className="icb" aria-label={label} onClick={close}><Icon n="back" /></button><h1 className="min-w-0 flex-1 font-serif text-[1.75rem] leading-tight font-semibold [overflow-wrap:anywhere]">{t}</h1>{children}</div>

// covers or a list, as chosen last. After "See all notes in a list" of My notebook the list stays until the app closes
let covers: boolean | null = null
export function Folders({ rows, at: want, id, host, open, close }: { host: HTMLElement | null; rows: Kept[]; at: string | null; id: string | null; open: (id: string, n?: Note) => void; close: () => void }) {
  const { folders: L, tpls, prefs } = useLib(), at = L.some(f => f.id === want) ? want : null, P = path(L, at), me = P[P.length - 1] as Folder | undefined, [show, setShow] = useState(covers ?? coversOn()), shelf = !at && show, [lim, setLim] = useState(60)
  const [sheet, setSheet] = useState<null | 'new' | 'name' | 'move' | 'some' | 'plus' | 'dev' | { of: string | null }>(null), [sel, setSel] = useState<string[] | null>(null)
  const notes = rows.map(r => r.n), inn = rows.filter(r => foldOf(L, r.n) === at), K = kids(L, at), to = (f: string | null) => push('journal/folders' + (f ? '/' + f : ''), true), up = P.length > 1 ? P[P.length - 2].id : null
  const save = async (f: () => Promise<unknown>) => { setSheet(null); try { await f(); return true } catch { toast('Not saved. Try again.'); return false } }
  const covered = (on: boolean, keep = true) => { covers = on; if (keep) keepCovers(on); setShow(on); setSel(null) }
  // on: deleted from the shelf or the list, so the page stays; else its own page closes
  const remove = async (f: Folder, nb: boolean, here: boolean) => {
    const was = L, { list, up } = without(L, f.id), ids = rows.filter(r => r.n.fold === f.id).map(r => r.id)
    if (await save(async () => { await move(ids, up); await folders(() => list) })) { if (here) back(up ? 'journal/folders/' + up : 'journal/folders'); toast(`Deleted ${nb ? '' : 'the folder '}“${f.n}”`, { label: 'Undo', go: () => void save(async () => { await folders(l => [...was, ...l.filter(x => !was.some(y => y.id === x.id))]); await move(ids, f.id) }) }) }
  }
  // a notebook opens at the note that was open last in it, or at a first page while it is empty
  const book = (f: Folder | null) => { const l = notesOf(rows, L, f), last = lastIn(f), n = l.find(x => x.id === last) ?? l[0]; visiting(true); if (n) open(n.id); else { const x = fresh(f ? { fold: f.id } : {}); open(x.id, x) } }
  const sent = async (fold: string | null) => {
    const ids = sel ?? [], was = ids.map(i => [i, foldOf(L, rows.find(r => r.id === i)!.n)] as const), t = fold ? `“${L.find(f => f.id === fold)?.n}”` : 'no folder'; setSel(null)
    if (await save(() => move(ids, fold))) toast(`${ids.length === 1 ? 'Moved to' : `Moved ${ids.length} to`} ${t}`, { label: 'Undo', go: () => void save(async () => { for (const [i, f] of was) await move([i], f) }) })
  }
  const of = typeof sheet === 'object' && sheet ? sheet : null, menuOf = of ? L.find(f => f.id === of.of) : me, top = !menuOf || kids(L, null).some(f => f.id === menuOf.id)
  const [act, setAct] = useState<{ f: Folder; nb: boolean } | null>(null), sheetOf = act?.f ?? me
  const fab = me ? `New in ${me.n.length > 14 ? me.n.slice(0, 13).trim() + '…' : me.n}` : 'New', today = rows.some(r => isDev(r.n) && new Date(when(r.n)).toDateString() === new Date().toDateString()), favs = pins(prefs).filter(i => !hidden(prefs).includes(i)).map(i => all(tpls).find(t => t.id === i && (!t.mine || t.show !== 'books'))).filter(t => !!t)
  const dv = async (t: T, src: Src) => { setSheet(null); const n = await devotion(t, src, { fold: at ?? undefined }, tpls); if (n) open(n.id, n) }
  return (
    <>
      <Top back={me ? `Back to ${P[P.length - 2]?.n ?? 'Notebooks'}` : 'Back to Journal'} go={me && !history.state?.in ? () => to(up) : close} />
      <Name t={me?.n ?? 'Notebooks'}>{me && <button type="button" className="icb active:opacity-70" aria-label="Folder options" onClick={() => { setAct(null); setSheet({ of: me.id }) }}><Dots /></button>}</Name>
      <div className="flex flex-col px-[20px] pb-[206px]">
        {!at && <div data-slide role="group" aria-label="Show notebooks as" className={`${SEG} mb-[20px]`}>{([[true, 'Covers'], [false, 'List']] as const).map(([v, t]) => <button key={t} type="button" aria-pressed={show === v} onClick={() => covered(v)} className={`${SEGB} ${show === v ? 'bg-raised text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}</div>}
        {shelf ? <div className="grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-x-[18px] pb-[84px] gap-y-[22px] txl:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
          {[null, ...kids(L, null)].map(f => <div key={f?.id ?? 'my'} className="relative min-w-0">
            <button type="button" onClick={() => book(f)} className="block w-full text-left transition-transform duration-160 focus-visible:rounded-[10px] focus-visible:outline-offset-4 active:scale-97 motion-reduce:transition-none">
              <span className="relative mb-[10px] block aspect-[92/122] txl:max-w-[190px]"><span aria-hidden="true" className="block h-full w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: pic(coverOf(f), false, false, 'nks' + (f?.id ?? '')) }} />
                <b className={`absolute top-[19%] right-[14%] left-[23%] flex min-h-[29%] items-center justify-center rounded-[4px] bg-label px-[7px] py-[9px] text-center font-serif leading-[1.25] font-semibold text-label-ink shadow-[inset_0_0_0_3px_var(--color-label),inset_0_0_0_4px_rgba(90,69,39,.42),0_1px_2px_rgba(0,0,0,.4)] ${nameOf(f).length > 22 ? 'text-[min(.78125rem,17.5px)]' : 'text-[min(.9375rem,21px)]'}`}><span className="line-clamp-5 [overflow-wrap:anywhere]">{nameOf(f)}</span></b></span>
              <small className="block min-h-[34px] pt-[4px] pr-[40px] text-[.8125rem] leading-[1.35] text-muted">{words(notesOf(rows, L, f))}</small></button>
            <button type="button" aria-label={`Options for ${nameOf(f)}`} onClick={() => setSheet({ of: f?.id ?? null })} className="icb absolute -right-[6px] -bottom-[4px] active:opacity-70"><Dots size={20} /></button></div>)}
          <div className="relative min-w-0"><button type="button" onClick={() => { setAct(null); setSheet('new') }} className="block w-full transition-transform duration-160 focus-visible:rounded-[10px] focus-visible:outline-offset-4 active:scale-97 motion-reduce:transition-none"><span className="mb-[10px] flex aspect-[92/122] flex-col items-center justify-center gap-[8px] rounded-[12px] bg-chip text-primary txl:max-w-[190px]"><G n="plus" size={26} /><b className="px-[8px] text-center text-[1rem] leading-[1.3] font-semibold">New notebook</b></span></button></div>
        </div> : <>
          {me && <nav aria-label="Folder path" className="-mt-[8px] mb-[4px] -ml-[6px] flex flex-wrap items-center gap-x-[2px] text-[.875rem] text-muted"><button type="button" className={CRUMB} onClick={() => { push('journal', true) }}>Journal</button>{[null, ...P].map(f => <span key={f?.id ?? ''} className="contents"><span aria-hidden="true">›</span><button type="button" aria-current={f?.id === at ? 'page' : undefined} onClick={() => { if (f?.id !== at) to(f?.id ?? null) }} className={`${CRUMB} ${f?.id === at ? 'font-semibold! text-ink' : ''}`}>{f?.n ?? 'Notebooks'}</button></span>)}</nav>}
          {!sel && <>{K.map(f => { const k = kids(L, f.id).length; return <Swipe key={f.id} flat name="Delete" go={() => void remove(f, false, false)}><Item ic="folder" tone="text-warn" t={f.n} s={(k ? `${k} folder${k === 1 ? '' : 's'} · ` : '') + words(notes.filter(n => down(L, f.id).includes(foldOf(L, n) ?? '')))} onClick={() => to(f.id)} end={<G n="next" size={18} className="text-muted" />} /></Swipe> })}
            {P.length < 3 && <Item ic="plus" tone="text-primary" t={<span className="text-primary">New folder</span>} onClick={() => { setAct(null); setSheet('new') }} />}</>}
          {inn.length > 0 && <div className="mt-[16px] flex min-h-[44px] items-center justify-between gap-[8px]"><h2 className={LBL}>{me ? 'In ' + me.n : 'Not in a folder'} · {inn.length}</h2><button type="button" className={LINK} onClick={() => setSel(sel ? null : [])}>{sel ? 'Done' : 'Select'}</button></div>}
          {inn.slice(0, lim).map(r => {
            const n: Note = r.n, dev = isDev(n), t = when(n), title = noteWords(n).title, on = !!sel?.includes(r.id), line = <Item ic={dev ? 'dv' : 'nt'} tone={dev ? 'text-primary' : 'text-link'} t={title} s={[dev ? 'Devotion' : 'Note', n.ref && n.ref !== title && n.ref !== 'No passage' ? n.ref : '', t ? short(t, new Date(t).getFullYear() !== new Date().getFullYear()) : ''].filter(Boolean).join(' · ')} now={r.id === id} on={sel ? on : undefined} onClick={() => { if (sel) setSel(on ? sel.filter(x => x !== r.id) : [...sel, r.id]); else open(r.id) }} />
            return sel ? <div key={r.id}>{line}</div> : <Swipe key={r.id} flat name="Delete" go={() => binNote(r.id)}>{line}</Swipe> })}
          {inn.length > lim && <Pill className="mt-[12px] self-center" go={() => setLim(lim + 60)}>Show more</Pill>}
          {!inn.length && (me ? !K.length : !L.length) && <p className="my-[14px] text-[.9375rem] leading-[1.5] text-muted">{me ? 'Nothing here yet. Tap New, or move notes here from their menu.' : 'Folders keep your devotions and notes together, like Church or Small group.'}</p>}
        </>}
      </div>
      {host && createPortal(sel ? <div role="group" aria-label="Selected" className="absolute right-[16px] bottom-[12px] lg:bottom-[76px] left-[16px] z-7 flex items-center gap-[8px] rounded-[30px] bg-primary p-[8px_8px_8px_18px] text-[.9375rem] font-semibold text-on-primary shadow-[0_6px_18px_rgba(0,0,0,.24)]"><span role="status" className="flex-1">{sel.length ? `${sel.length} selected` : 'Tap the ones to move'}</span>{([['Move', () => setSheet('some'), !sel.length], ['Cancel', () => setSel(null), false]] as const).map(([t, f, off]) => <button key={t} type="button" disabled={off} onClick={f} className="min-h-[44px] rounded-[22px] bg-on-primary/18 px-[16px] text-center disabled:opacity-50">{t}</button>)}</div>
        : sheet !== 'plus' && <One label={fab} go={() => setSheet('plus')} />, host)}
      {sheet === 'plus' && <NewMenu favs={favs} verse={!today} use={t => void dv(t, today ? 'none' : 'today')} note={() => { const n = fresh(at ? { fold: at } : {}); open(n.id, n) }} every={() => setSheet('dev')} onClose={() => setSheet(s => s === 'plus' ? null : s)} />}
      {sheet === 'dev' && <NewDevotion day={null} onClose={() => setSheet(null)} start={(t, s) => void dv(t, s)} />}
      {sheet === 'new' && <NameSheet list={L} p={at} nb={shelf} onClose={() => setSheet(null)} done={n => void save(() => folders(l => [...l, made(n, at)]))} />}
      {sheet === 'name' && sheetOf && <NameSheet list={L} p={path(L, sheetOf.id).slice(-2, -1)[0]?.id ?? null} nb={act?.nb} of={sheetOf} onClose={() => setSheet(null)} done={n => void save(() => folders(l => l.map(f => f.id === sheetOf.id ? { ...f, n } : f)))} />}
      {sheet === 'move' && sheetOf && <MoveSheet list={L} notes={notes} folder={sheetOf} at={path(L, sheetOf.id).slice(-2, -1)[0]?.id ?? null} onClose={() => setSheet(null)} pick={p => { if (taken(L, p, sheetOf.n, sheetOf.id)) { toast('There is already a folder with this name there.'); return } void save(() => folders(l => l.map(f => f.id === sheetOf.id ? { ...f, p } : f))).then(ok => { if (ok) toast('Moved the folder') }) }} />}
      {sheet === 'some' && <MoveSheet list={L} notes={notes} at={at} onClose={() => setSheet(null)} pick={f => void sent(f)} />}
      {of && <FolderMenu f={menuOf ?? null} nb={shelf} top={top} kids={menuOf ? kids(L, menuOf.id).length : 0} onClose={() => setSheet(null)}
        see={() => { setSheet(null); if (menuOf) to(menuOf.id); else covered(false, false) }} name={() => { setAct(menuOf ? { f: menuOf, nb: shelf } : null); setSheet('name') }} move={() => { setAct(menuOf ? { f: menuOf, nb: shelf } : null); setSheet('move') }} drop={() => menuOf && void remove(menuOf, shelf, !shelf)} />}
    </>
  )
}
const CRUMB = 'min-h-[44px] px-[6px] font-medium active:opacity-70'
const Item = ({ ic, tone, t, s, onClick, end, on, now }: { ic: Gl; tone: string; t: React.ReactNode; s?: string; onClick: () => void; end?: React.ReactNode; on?: boolean; now?: boolean }) => <button type="button" aria-pressed={on} aria-current={now || undefined} onClick={onClick} className="flex min-h-[64px] w-full items-center gap-[12px] bg-bg pt-[9px] pb-[10px] text-left line-b focus-visible:-outline-offset-2 active:opacity-70 aria-[current]:bg-tint">
  {on !== undefined && <span aria-hidden="true" className={`flex h-[28px] w-[28px] flex-none items-center justify-center rounded-[12px] border-2 ${on ? 'border-primary bg-primary text-on-primary' : 'border-control'}`}>{on && <G n="check" size={15} />}</span>}
  <span aria-hidden="true" className={`grid h-[40px] w-[40px] flex-none place-items-center rounded-[12px] bg-[color-mix(in_srgb,currentColor_10%,var(--surface))] ${tone}`}><G n={ic} size={ic === 'folder' ? 22 : 20} fixed={ic === 'folder'} /></span>
  <span className="flex min-w-0 flex-1 flex-col gap-[2px]"><b className="text-[1rem] font-semibold [overflow-wrap:anywhere]">{t}</b>{s && <small className="text-[.8125rem] text-muted">{s}</small>}</span>{end}</button>
// the options of a notebook (from its cover) or of an open folder. top: a notebook, so it has a cover
function FolderMenu({ f, nb, top, kids: k, onClose, see, name, move: mv, drop }: { f: Folder | null; nb: boolean; top: boolean; kids: number; onClose: () => void; see: () => void; name: () => void; move: () => void; drop: () => void }) {
  const [cover, setCover] = useState(coverOf(f))
  const paint = (c: Cover) => { if (c === cover) return; setCover(c); if (f) void folders(l => l.map(x => x.id === f.id ? { ...x, cv: c } : x)).catch(() => toast('Not saved. Try again.')); else lastCover(c) }
  return (
    <Low name={f?.n ?? 'My notebook'} onClose={onClose} body="pb-[calc(20px+env(safe-area-inset-bottom))]">
      {top && <div className="px-[20px] pb-[12px]"><h3 className={`${LBL} mx-[4px] mb-[6px]`}>Cover</h3><div role="group" aria-label="Cover" className="grid grid-cols-3 gap-[6px]">{COVERS.map(([c, t]) => <button key={c} type="button" aria-pressed={cover === c} onClick={() => paint(c)} className="flex min-h-[44px] flex-col items-center gap-[8px] rounded-[16px] px-[2px] pt-[10px] pb-[8px] text-center text-[.84375rem] leading-[1.25] font-semibold aria-pressed:bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] aria-pressed:shadow-[inset_0_0_0_2.5px_var(--primary)]"><i aria-hidden="true" dangerouslySetInnerHTML={{ __html: pic(c, false, false) }} />{t}</button>)}</div></div>}
      {nb && <Line ic={<G n="lines" size={24} className="text-ink2" />} t="See all notes in a list" onClick={see} />}
      {f && <><Line ic={<G n="pen" size={24} className="text-ink2" />} t="Rename" onClick={name} /><Line ic={<G n="folder" size={24} className="text-ink2" />} t={nb ? 'Move into another notebook' : 'Move folder'} onClick={mv} />
        <Line ic={<G n="trash" size={24} className="text-ink2" />} t={nb ? 'Delete notebook' : 'Delete folder'} s={nb ? `Its notes move to My notebook${k ? ', and its folders become notebooks' : ''}. No note is deleted.` : 'What is inside moves up one level. No note is deleted.'} onClick={drop} /></>}
    </Low>)
}

export function Deleted({ rows, close }: { rows: Kept[]; close: () => void }) {
  // a margin taken out of a chapter waits here too, as in the live app, and is put back or deleted for good the same way
  const mg = useGone(true), db = () => import('../margin/db')
  const [ask, setAsk] = useState<{ r: Kept[]; m: GoneMargin[] } | null>(null), left = (t: number) => { const d = Math.max(1, DAYS - Math.floor((Date.now() - t) / 864e5)); return `${d} day${d === 1 ? '' : 's'} left` }
  const n = rows.length + mg.length, noun = (k: number, m: boolean) => m ? (k === 1 ? ' item' : ' items') : k === 1 ? ' note' : ' notes'
  const back1 = (m: GoneMargin) => void db().then(d => d.unremove(m.id)).then(ok => toast(ok ? 'Margin restored' : 'Could not bring it back. Your phone may be full.'), () => toast('Could not bring it back. Your phone may be full.'))
  const drop = (a: { r: Kept[]; m: GoneMargin[] }) => { const k = a.r.length + a.m.length, any = a.m.length > 0; setAsk(null); void Promise.all([a.r.length ? kill(a.r.map(r => r.id)) : null, a.m.length ? db().then(d => d.forget(a.m.map(m => m.id))) : null]).then(() => toast(k === 1 ? 'Deleted for good' : `Deleted ${k}${noun(k, any)} for good`), () => toast('Not deleted. Try again.')) }
  const all: { t: number; r?: Kept; m?: GoneMargin }[] = [...rows.map(r => ({ t: r.gone!, r })), ...mg.map(m => ({ t: m.deletedAt, m }))].sort((a, b) => b.t - a.t)
  const one = ask && ask.r.length + ask.m.length === 1, askT = !ask ? '' : one ? `Delete “${ask.r[0] ? ask.r[0].n.title || 'Untitled note' : ask.m[0].title}” for good?` : `Delete ${ask.r.length + ask.m.length}${noun(ask.r.length + ask.m.length, ask.m.length > 0)} for good?`
  return (
    <>
      <Head t="Recently deleted" label="Back to Journal" close={close}>{n > 0 && <button type="button" className="btn border border-control bg-surface px-4!" onClick={() => setAsk({ r: rows, m: mg })}>Delete all</button>}</Head>
      <p className="text-[.875rem] leading-relaxed text-ink2">Deleted notes stay here for {DAYS} days, then they are removed for good. {SWITCHED ? '' : 'This is only about the trial: the notes in the real Verbo stay.'}</p>
      {!n && <p className="py-6 text-center text-muted">Nothing here. Deleted notes show up here for {DAYS} days.</p>}
      {all.map(x => { const r = x.r, m = x.m; return r ? <article key={r.id} aria-label={r.n.title || 'Untitled note'} className="card flex flex-col gap-1 p-4"><h2 className="font-semibold [overflow-wrap:anywhere]">{r.n.title || 'Untitled note'}</h2><p className="text-[.8125rem] text-muted">{[r.n.ref && r.n.ref !== 'No passage' ? r.n.ref : '', left(r.gone!)].filter(Boolean).join(' · ')}</p><p className="line-clamp-2 text-[.875rem] text-ink2 [overflow-wrap:anywhere]">{r.n.body || r.n.quote}</p>
        <div className="mt-2 flex gap-2"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={() => setAsk({ r: [r], m: [] })}>Delete forever</button><button type="button" className="btn flex-1 bg-primary text-on-primary" onClick={() => void bin(r.id, undefined).then(() => toast('Note restored'), () => toast('Not restored. Try again.'))}>Restore</button></div></article>
        : m && <article key={m.id} aria-label={m.title} data-mg={m.id} className="card flex flex-col gap-1 p-4"><h2 className="font-semibold [overflow-wrap:anywhere]">{m.title}</h2><p className="text-[.8125rem] text-muted">{left(m.deletedAt)}</p>{m.body && <p className="line-clamp-2 text-[.875rem] text-ink2 [overflow-wrap:anywhere]">{m.body}</p>}
        <div className="mt-2 flex gap-2"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={() => setAsk({ r: [], m: [m] })}>Delete forever</button><button type="button" className="btn flex-1 bg-primary text-on-primary" onClick={() => back1(m)}>Restore</button></div></article> })}
      {ask && <Sheet title={askT} onClose={() => setAsk(null)}><p className="mb-3 text-[.9375rem]">This also removes any photos and files attached. It can’t be undone.</p><button type="button" className="btn w-full bg-primary text-on-primary" onClick={() => drop(ask)}>Delete</button></Sheet>}
    </>
  )
}
