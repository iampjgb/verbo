import { NOTYET, REAL } from '../switch/where'
// Your marks: bookmarked verses, verses with tags, highlights and bookmarks in library books, and videos, in one list (#library/marks).
// A row opens the small drawer first: a verse opens its own, a mark in a book or a video opens one here. Removing says so, with Undo.
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Go } from '../App'
import { peek, push } from '../lib/nav'
import { get, put, useStore, type BookBm, type BookHl, type Video } from '../lib/store'
import { useBooks } from '../books/db'
import { file } from '../notes/db'
import { Chips, Page } from '../library/parts'
import { PRE } from '../library/Classic'
import gen from '../library/gen.json'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { colorName, spot } from './data'
import { allTags, hasTag, setMarks } from '../read/marks'

type Show = 'all' | 'bm' | 'books' | 'vid' | string // a tag's id
const order = (r: string) => { const p = spot(r); return p ? (p.b * 200 + p.c) * 200 + p.v : 1e9 }
const LIB = new Map<string, string>([...(gen.lib as { id: string; title: string }[]).map(l => [l.id, l.title] as [string, string]), ...PRE.map(p => [p.id, p.title] as [string, string])])

function Lead({ k, c }: { k: 'bm' | 'tag' | 'hl' | 'vid'; c?: string }) {
  const d = { bm: 'M7 4h10v16l-5-4-5 4z', tag: 'M3 12V4h8l10 10-8 8L3 12z M7.5 7.5h.01', hl: 'M4 20h16 M7 16l9-9 3 3-9 9H7v-3z', vid: 'M5 5h10v14H5z M15 10l5-3v10l-5-3' }[k]
  return <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-[10px] ${c ? `hlc-${c}` : 'bg-chip'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg></span>
}
function Line({ lead, t, s, open, off }: { lead: ReactNode; t: string; s?: string; open: () => void; off?: [string, () => void] }) {
  return (
    <li className="flex items-center gap-1">
      <button type="button" onClick={open} className="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-xl py-2 text-left">{lead}<span className="min-w-0 flex-1"><span className="block truncate text-[.9375rem] font-semibold">{t}</span>{s && <span className="line-clamp-2 block text-[.8125rem] leading-snug text-muted">{s}</span>}</span></button>
      {off && <button type="button" className="icb flex-none text-muted" aria-label={off[0]} onClick={off[1]}><Icon n="trash" size={20} /></button>}
    </li>
  )
}
const H = ({ children, n }: { children: string; n: number }) => <div className="mt-5 flex min-h-11 items-center gap-2"><h2 className="text-[1.0625rem] font-semibold">{children}</h2><span className="text-[.8125rem] text-muted">{n}</span></div>

export default function Marks({ back }: { go: Go; back: (to: string) => void }) {
  const M = useStore('marks'), hl = useStore('hl'), marks = M.bm
  const { list: bhl } = useStore('bookhl'), { list: bbm } = useStore('bookbm'), { list: vids } = useStore('videos'), { books } = useBooks()
  const [show, setShow] = useState<Show>('all'), [book, setBook] = useState<BookHl | BookBm | null>(null), [vid, setVid] = useState<Video | null>(null)
  const tags = useMemo(() => allTags(M, null), [M]), of = (r: string) => tags.filter(t => hasTag(r, t, hl, M)) // tags of notes are in the Journal
  const tagged = useMemo(() => [...new Set([...Object.keys(M.tags), ...Object.keys(hl)])].filter(r => tags.some(t => hasTag(r, t, hl, M))).sort((a, b) => order(a) - order(b)), [M, hl, tags])
  const bms = useMemo(() => Object.keys(marks).filter(r => spot(r)).sort((a, b) => order(a) - order(b)), [marks])
  const title = (w: string) => books?.find(b => b.id === w)?.title ?? LIB.get(w) ?? `A book in the ${REAL}`
  const inBooks = [...bhl.map(x => ({ x, hl: true as const })), ...bbm.map(x => ({ x, hl: false as const }))].sort((a, b) => title(a.x.work).localeCompare(title(b.x.work)) || a.x.sec - b.x.sec)

  // removing, with Undo: what is saved now is read again, so a change made meanwhile stays
  const unmark = (r: string) => { const { [r]: _, ...bm } = get('marks').bm; setMarks({ bm }); toast('Bookmark removed', { label: 'Undo', go: () => setMarks({ bm: { ...get('marks').bm, [r]: true } }) }) }
  // a tag that is a named highlight colour stays with the highlight, as in the live app: only the tags put on the verse go
  const untag = (r: string) => { const was = get('marks').tags[r], { [r]: _, ...tg } = get('marks').tags; setMarks({ tags: tg }); toast(`Tags removed from ${r}`, { label: 'Undo', go: () => setMarks({ tags: { ...get('marks').tags, [r]: was } }) }) }
  const unbook = (x: BookHl | BookBm, isHl: boolean) => {
    const k = isHl ? 'bookhl' : 'bookbm', l = get(k).list as (BookHl | BookBm)[], i = l.findIndex(y => y.id === x.id); if (i < 0) return
    put(k, { list: l.filter(y => y.id !== x.id) as never }); setBook(null)
    toast(isHl ? 'Highlight removed' : 'Bookmark removed', { label: 'Undo', go: () => { const c = [...get(k).list as (BookHl | BookBm)[]]; c.splice(Math.min(i, c.length), 0, x); put(k, { list: c as never }) } })
  }
  const unvid = (v: Video) => { const l = get('videos').list, i = l.findIndex(y => y.id === v.id); put('videos', { list: l.filter(y => y.id !== v.id) }); setVid(null); toast('Video removed', { label: 'Undo', go: () => { const c = [...get('videos').list]; c.splice(Math.min(i, c.length), 0, v); put('videos', { list: c }) } }) }

  const verse = (r: string) => { const p = spot(r); if (p) peek({ kind: 'verse', ...p }) }
  const chips: [Show, string][] = [['all', 'Everything'], ['bm', 'Bookmarks'], ['books', 'In books'], ['vid', 'Videos'], ...tags.map(t => [t.id, t.name] as [Show, string])]
  const one = show.startsWith('t:') || show.startsWith('c:') ? tags.find(t => t.id === show) : undefined
  const nothing = !bms.length && !tagged.length && !inBooks.length && !vids.length

  return (
    <Page id="marks" title="Your marks" back={() => back('library')} pin={<Chips name="Show" list={chips} now={show} on={setShow} />}>
      {nothing && <div className="card mt-3 flex flex-col gap-2 p-5"><p className="font-serif text-[1.1875rem] font-semibold">No marks yet</p><p className="text-[.9375rem] leading-relaxed text-ink2">Bookmarks, tags, marks in library books and videos from the {REAL} show here once you bring your things over in Journal, or restore a backup.</p></div>}
      {(show === 'all' || show === 'bm') && !!bms.length && <section aria-label="Bookmarks"><H n={bms.length}>Bookmarks</H><ul>{bms.map(r => <Line key={r} lead={<Lead k="bm" />} t={r} s={of(r).map(t => t.name).join(', ') || undefined} open={() => verse(r)} off={[`Remove bookmark, ${r}`, () => unmark(r)]} />)}</ul></section>}
      {show === 'bm' && !bms.length && <p className="py-6 text-muted">No bookmarks yet.</p>}
      {(show === 'all' || one) && (() => {
        const l = one ? tagged.filter(r => hasTag(r, one, hl, M)) : tagged
        if (!l.length) return one ? <p className="py-6 text-muted">No verses with “{one.name}” yet.</p> : null
        return <section aria-label={one ? one.name : 'Tags'}><H n={l.length}>{one ? one.name : 'Tags'}</H><ul>{l.map(r => <Line key={r} lead={<Lead k="tag" c={hl[r] && M.names[hl[r]] ? hl[r] : undefined} />} t={r} s={of(r).map(t => t.name).join(', ')} open={() => verse(r)} off={M.tags[r] ? [`Remove tags, ${r}`, () => untag(r)] : undefined} />)}</ul></section>
      })()}
      {(show === 'all' || show === 'books') && !!inBooks.length && <section aria-label="In books"><H n={inBooks.length}>In books</H><ul>{inBooks.map(({ x, hl: isHl }) => <Line key={x.id} lead={<Lead k={isHl ? 'hl' : 'bm'} c={isHl ? (x as BookHl).c : undefined} />} t={title(x.work)} s={isHl ? `“${x.q}”` : (x as BookBm).label || `“${x.q}”`} open={() => setBook(x)} off={[`Remove ${isHl ? 'highlight' : 'bookmark'} in ${title(x.work)}`, () => unbook(x, isHl)]} />)}</ul></section>}
      {show === 'books' && !inBooks.length && <p className="py-6 text-muted">No highlights or bookmarks in library books yet.</p>}
      {(show === 'all' || show === 'vid') && !!vids.length && <section aria-label="Videos"><H n={vids.length}>Videos</H><ul>{vids.map(v => <Line key={v.id} lead={<Lead k="vid" />} t={v.t || 'Untitled video'} s={[v.ref, v.k === 'yt' ? 'YouTube' : v.k === 'url' ? 'On the web' : 'On this phone'].filter(Boolean).join(' · ')} open={() => setVid(v)} off={[`Remove video, ${v.t || 'Untitled'}`, () => unvid(v)]} />)}</ul></section>}
      {show === 'vid' && !vids.length && <p className="py-6 text-muted">No videos yet.</p>}
      {book && <BookSheet x={book} title={title(book.work)} own={!!books?.some(b => b.id === book.work)} close={() => setBook(null)} remove={() => unbook(book, 'c' in book)} />}
      {vid && <VideoSheet v={vid} close={() => setVid(null)} remove={() => unvid(vid)} />}
    </Page>
  )
}

function BookSheet({ x, title, own, close, remove }: { x: BookHl | BookBm; title: string; own: boolean; close: () => void; remove: () => void }) {
  const isHl = 'c' in x, pre = PRE.some(p => p.id === x.work), to = own ? `library/own/${x.work}/${x.sec}` : pre ? `library/bk/${x.work}/${x.sec}` : ''
  return (
    <Sheet title={title} onClose={close}>
      <div className="flex flex-col gap-3 pt-1 text-[.9375rem] leading-relaxed">
        <p className="text-muted">{isHl ? `${colorName((x as BookHl).c)} highlight` : (x as BookBm).label || 'Bookmark'}</p>
        <p className={`rounded-[12px] p-3 font-serif ${isHl ? `hlc-${(x as BookHl).c}` : 'bg-chip'}`}>“{x.q}”</p>
        {!to && <p className="text-ink2">This book isn’t {NOTYET}. It opens in the {REAL}.</p>}
        <div className="flex flex-wrap gap-2">
          {to && <button type="button" className="btn bg-primary px-6 text-on-primary" onClick={() => { close(); push(to) }}><Icon n="read" size={20} />Open in the book</button>}
          <button type="button" className="btn bg-chip" onClick={remove}><Icon n="trash" size={20} />Remove</button>
        </div>
      </div>
    </Sheet>
  )
}

function VideoSheet({ v, close, remove }: { v: Video; close: () => void; remove: () => void }) {
  const [src, setSrc] = useState<string | null>(null), [bad, setBad] = useState(false)
  useEffect(() => {
    if (v.k !== 'file') return
    let u = '', live = true
    void file(v.id).then(b => { if (!live) return; if (b instanceof Blob) { u = URL.createObjectURL(b); setSrc(u) } else setBad(true) }, () => live && setBad(true))
    return () => { live = false; if (u) URL.revokeObjectURL(u) }
  }, [v])
  const web = v.k === 'yt' ? `https://www.youtube.com/watch?v=${v.yt}` : v.k === 'url' ? v.url : ''
  const p = v.ref ? spot(v.ref) : null
  return (
    <Sheet title={v.t || 'Untitled video'} onClose={close}>
      <div className="flex flex-col gap-3 pt-1 text-[.9375rem] leading-relaxed">
        {v.k === 'file' && (bad ? <p role="alert" className="text-ink2">This video’s file isn’t on this phone any more.</p> : src ? <video src={src} controls playsInline className="w-full rounded-[12px] bg-black" /> : <p role="status" className="text-muted">Opening…</p>)}
        {web && <p className="text-ink2">{v.k === 'yt' ? 'This video plays on YouTube.' : 'This video is on another website.'}</p>}
        {v.ref && <p className="text-muted">{v.ref}</p>}
        <div className="flex flex-wrap gap-2">
          {web && <a href={web} target="_blank" rel="noopener noreferrer" className="btn bg-primary px-6 text-on-primary"><Icon n="share" size={20} />{v.k === 'yt' ? 'Open on YouTube' : 'Open the website'}</a>}
          {p && <button type="button" className="btn bg-chip" onClick={() => { close(); peek({ kind: 'verse', ...p }) }}><Icon n="read" size={20} />{v.ref}</button>}
          <button type="button" className="btn bg-chip" onClick={remove}><Icon n="trash" size={20} />Remove</button>
        </div>
      </div>
    </Sheet>
  )
}
