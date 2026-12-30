import { useState } from 'react'
import { back, push } from '../lib/nav'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { bin, DAYS, folders, isDev, kill, move, useLib, when, type Folder, type Note, type Row as Kept } from './db'
import { down, foldOf, kids, made, path, taken, without } from './folders'
import { Ic, MoveSheet, NameSheet, Row, shortDate, words } from './parts'

export { TemplateSheet, withTpl } from './parts'
export { first } from './tpl'

const Head = ({ t, label, close, children }: { t: string; label: string; close: () => void; children?: React.ReactNode }) => <div className="-ml-2 flex items-center"><button type="button" className="icb" aria-label={label} onClick={close}><Icon n="back" /></button><h1 className="min-w-0 flex-1 font-serif text-[1.75rem] leading-tight font-semibold [overflow-wrap:anywhere]">{t}</h1>{children}</div>

export function Folders({ rows, at: want, id, open, close }: { rows: Kept[]; at: string | null; id: string | null; open: (id: string) => void; close: () => void }) {
  const { folders: L } = useLib(), at = L.some(f => f.id === want) ? want : null, P = path(L, at), me = P[P.length - 1] as Folder | undefined, [sheet, setSheet] = useState<'new' | 'menu' | 'name' | 'move' | null>(null), [lim, setLim] = useState(60)
  const notes = rows.map(r => r.n), inn = rows.filter(r => foldOf(L, r.n) === at), K = kids(L, at), to = (f: string | null) => push('journal/folders' + (f ? '/' + f : ''))
  const save = async (f: () => Promise<unknown>) => { setSheet(null); try { await f(); return true } catch { toast('Not saved. Try again.'); return false } }
  const remove = async (f: Folder) => {
    const was = L, { list, up } = without(L, f.id), ids = rows.filter(r => r.n.fold === f.id).map(r => r.id)
    if (await save(async () => { await move(ids, up); await folders(() => list) })) { back(up ? 'journal/folders/' + up : 'journal/folders'); toast(`Deleted the folder “${f.n}”`, { label: 'Undo', go: () => void save(async () => { await folders(l => [...was, ...l.filter(x => !was.some(y => y.id === x.id))]); await move(ids, f.id) }) }) }
  }
  return (
    <>
      <Head t={me?.n ?? 'Folders'} label={me ? `Back to ${P[P.length - 2]?.n ?? 'Folders'}` : 'Back to Journal'} close={me && !history.state?.in ? () => to(me.p) : close}>{me && <button type="button" className="icb" aria-label="Folder options" onClick={() => setSheet('menu')}><Ic n="more" size={22} /></button>}</Head>
      {me && <nav aria-label="Folder path" className="flex flex-wrap items-center text-[.875rem]">{[null, ...P].map((f, i) => <span key={f?.id ?? ''} className="flex items-center">{i > 0 && <span aria-hidden="true" className="px-1">›</span>}<button type="button" aria-current={f?.id === at ? 'page' : undefined} onClick={() => { if (f?.id !== at) to(f?.id ?? null) }} className={`min-h-11 px-1 ${f?.id === at ? 'font-semibold' : 'text-ink2'}`}>{f?.n ?? 'Folders'}</button></span>)}</nav>}
      {!L.length && <p className="text-[.9375rem] leading-relaxed text-ink2">Folders keep your devotions and notes together, like Church or Small group.</p>}
      <div className="card overflow-hidden py-1">
        {K.map(f => { const k = kids(L, f.id).length; return <Row key={f.id} ic={<Ic n="folder" size={24} />} t={f.n} s={(k ? `${k} folder${k === 1 ? '' : 's'} · ` : '') + words(notes.filter(n => down(L, f.id).includes(foldOf(L, n) ?? '')))} onClick={() => to(f.id)} end={<Icon n="next" size={18} />} /> })}
        {P.length < 3 && <Row ic={<Icon n="plus" size={24} />} t="New folder" onClick={() => setSheet('new')} />}
      </div>
      <section><h2 className="mb-1.5 px-1 text-[.875rem] font-medium text-muted">{me ? 'In ' + me.n : 'Not in a folder'} · {inn.length}</h2>
        {inn.length ? <div className="card overflow-hidden py-1">{inn.slice(0, lim).map(r => { const n: Note = r.n, d = when(n); return <button key={r.id} type="button" aria-current={r.id === id || undefined} onClick={() => open(r.id)} className={`flex min-h-14 w-full items-center gap-3 px-4 py-2 ${r.id === id ? 'bg-chip' : ''}`}><Icon n={isDev(n) ? 'devotion' : 'note'} /><span className="min-w-0 flex-1"><span className="block truncate text-[.9375rem] font-semibold">{n.title || 'Untitled note'}</span><span className="block truncate text-[.8125rem] text-muted">{[isDev(n) ? 'Devotion' : 'Note', n.ref && n.ref !== n.title && n.ref !== 'No passage' ? n.ref : '', d ? shortDate(d, new Date(d).getFullYear() !== new Date().getFullYear()) : ''].filter(Boolean).join(' · ')}</span></span></button> })}</div>
          : <p className="px-1 text-[.9375rem] text-muted">{me ? 'Nothing here yet. Use the round button, or move notes here from the note itself.' : notes.length ? 'Every note is in a folder.' : 'No notes yet.'}</p>}
        {inn.length > lim && <button type="button" className="btn mt-3 w-full bg-chip" onClick={() => setLim(lim + 200)}>Show more ({inn.length - lim} left)</button>}
      </section>
      {sheet === 'new' && <NameSheet list={L} p={at} onClose={() => setSheet(null)} done={n => void save(() => folders(l => [...l, made(n, at)]))} />}
      {sheet === 'name' && me && <NameSheet list={L} p={P[P.length - 2]?.id ?? null} of={me} onClose={() => setSheet(null)} done={n => void save(() => folders(l => l.map(f => f.id === me.id ? { ...f, n } : f)))} />}
      {sheet === 'move' && me && <MoveSheet list={L} notes={notes} folder={me} at={P[P.length - 2]?.id ?? null} onClose={() => setSheet(null)} pick={p => { if (taken(L, p, me.n, me.id)) { toast('There is already a folder with this name there.'); return } void save(() => folders(l => l.map(f => f.id === me.id ? { ...f, p } : f))).then(ok => { if (ok) toast('Moved the folder') }) }} />}
      {sheet === 'menu' && me && <Sheet title={me.n} onClose={() => setSheet(null)}><div className="flex flex-col gap-2">{([['Rename', () => setSheet('name')], ['Move folder', () => setSheet('move')], ['Delete folder', () => void remove(me)]] as const).map(([t, f]) => <button key={t} type="button" className="flex min-h-13 items-center rounded-[14px] bg-chip px-4 font-semibold" onClick={f}>{t}</button>)}<p className="px-1 text-[.875rem] text-muted">Deleting a folder moves what is inside up one level. No note is deleted.</p></div></Sheet>}
    </>
  )
}

export function Deleted({ rows, close }: { rows: Kept[]; close: () => void }) {
  const [ask, setAsk] = useState<Kept[] | null>(null), left = (r: Kept) => { const d = Math.max(1, DAYS - Math.floor((Date.now() - r.gone!) / 864e5)); return `${d} day${d === 1 ? '' : 's'} left` }
  return (
    <>
      <Head t="Recently deleted" label="Back to Journal" close={close}>{rows.length > 0 && <button type="button" className="btn border border-control bg-surface px-4!" onClick={() => setAsk(rows)}>Delete all</button>}</Head>
      <p className="text-[.875rem] leading-relaxed text-ink2">Deleted notes stay here for {DAYS} days, then they are removed for good. This is only about the trial: the notes in the real Verbo stay.</p>
      {!rows.length && <p className="py-6 text-center text-muted">Nothing here. Deleted notes show up here for {DAYS} days.</p>}
      {rows.map(r => <article key={r.id} aria-label={r.n.title || 'Untitled note'} className="card flex flex-col gap-1 p-4"><h2 className="font-semibold [overflow-wrap:anywhere]">{r.n.title || 'Untitled note'}</h2><p className="text-[.8125rem] text-muted">{[r.n.ref && r.n.ref !== 'No passage' ? r.n.ref : '', left(r)].filter(Boolean).join(' · ')}</p><p className="line-clamp-2 text-[.875rem] text-ink2 [overflow-wrap:anywhere]">{r.n.body || r.n.quote}</p>
        <div className="mt-2 flex gap-2"><button type="button" className="btn flex-1 border border-control bg-surface" onClick={() => setAsk([r])}>Delete forever</button><button type="button" className="btn flex-1 bg-primary text-on-primary" onClick={() => void bin(r.id, undefined).then(() => toast('Note restored'), () => toast('Not restored. Try again.'))}>Restore</button></div></article>)}
      {ask && <Sheet title={ask.length === 1 ? `Delete “${ask[0].n.title || 'Untitled note'}” for good?` : `Delete ${ask.length} notes for good?`} onClose={() => setAsk(null)}><p className="mb-3 text-[.9375rem]">This also removes any photos and files attached. It can’t be undone.</p><button type="button" className="btn w-full bg-primary text-on-primary" onClick={() => { const n = ask.length; setAsk(null); void kill(ask.map(r => r.id)).then(() => toast(n === 1 ? 'Deleted for good' : `Deleted ${n} notes for good`), () => toast('Not deleted. Try again.')) }}>Delete</button></Sheet>}
    </>
  )
}
