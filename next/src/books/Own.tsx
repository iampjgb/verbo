import { takeFind } from './find'
import { HERE } from '../switch/where'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Go } from '../App'
import { get, put, type Spot } from '../lib/store'
import { Book as Reader, type Aim, type Work } from '../library/Book'
import { isBad, useFile } from '../library/files'
import { Page } from '../library/parts'
import { Icon } from '../ui/Icon'
import { change, read, useBooks, type Book, type Pic, type Text } from './db'
import { size } from './add'
import { AddSheet, Adding, BookRow, open, OwnSheet } from './parts'
import { Pages } from './Pages'
import { addresses, cleaner } from './safe'
import { TabsSq } from '../tabs/Square'

// Your own books: library/own (all of them, and what they use), library/own/<id>[/<section>] (reading one)
export default function Own({ path, back }: { path: string; go: Go; back: (to: string) => void }) {
  const [, , id, sec] = path.split('/'), { books, failed } = useBooks(), b = id ? books?.find(x => x.id === id) : undefined, up = () => back('library')
  if (failed) return <Page id="own" title="Your books" back={up}><p role="alert" className="card my-4 p-4 text-[.9375rem]">Your own books couldn’t be opened. Close {HERE} and open it again.</p></Page>
  if (!books) return <Page id="own" title="Your books" back={up}><p role="status" className="py-6 text-muted">Loading…</p></Page>
  return b ? <One key={b.id} b={b} sec={/^\d{1,6}$/.test(sec ?? '') ? +sec : undefined} back={up} /> : <Mine books={books} gone={!!id} back={up} />
}

function Mine({ books, gone, back }: { books: Book[]; gone: boolean; back: () => void }) {
  const [adding, setAdding] = useState(false), [item, setItem] = useState<string | null>(null), it = books.find(b => b.id === item), use = books.reduce((a, b) => a + b.use, 0)
  return (
    <Page id="own" title="Your books" back={back} tool={<button type="button" className="icb" aria-label="Add a book or file" onClick={() => setAdding(true)}><Icon n="plus" /></button>}>
      {gone && <p role="alert" className="card mb-4 p-4 text-[.9375rem]">This book is not on this phone any more. Add it again.</p>}
      <Adding again={() => setAdding(true)} />
      {books.length ? <><p className="py-2 text-[.875rem] text-muted">{books.length} {books.length === 1 ? 'file uses' : 'files use'} {size(use)} on this phone.</p>
        <ul>{books.map(b => <li key={b.id} className="flex items-center"><div className="min-w-0 flex-1"><BookRow b={b} s={`${b.sub} · ${size(b.use)}`} onClick={() => open(b)} /></div><button type="button" className="icb text-muted" aria-label={`More about ${b.title}`} onClick={() => setItem(b.id)}><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.7" /><circle cx="12" cy="12" r="1.7" /><circle cx="19" cy="12" r="1.7" /></svg></button></li>)}</ul></>
        : <div className="py-10 text-center"><p className="font-semibold">No books of your own yet</p><p className="mt-1 text-[.9375rem] text-muted">Add an EPUB, a PDF, a Word file or a text file. It stays on this phone.</p><button type="button" className="btn mt-4 bg-primary px-6 text-on-primary" onClick={() => setAdding(true)}>Add a book or file</button></div>}
      {adding && <AddSheet onClose={() => setAdding(false)} />}
      {it && <OwnSheet b={it} onClose={() => setItem(null)} />}
    </Page>
  )
}

function One({ b, sec, back }: { b: Book; sec?: number; back: () => void }) {
  const [got, setGot] = useState<{ text: Text; pics: Pic[] } | 'gone' | null>(null), vm = useFile('conc/vmap.json')
  useEffect(() => { let on = true; read(b.id).then(x => { if (on) setGot(x ?? 'gone') }, () => { if (on) setGot('gone') }); return () => { on = false } }, [b.id])
  const pics = useMemo(() => got && got !== 'gone' ? addresses(got.pics) : null, [got])
  useEffect(() => () => pics?.free(), [pics])
  const work = useMemo<Work | null>(() => got && got !== 'gone' && pics ? { id: b.id, title: b.title, secs: got.text.secs.map(s => ({ t: s.t, html: s.html === null ? null : () => s.html! })), toc: got.text.toc, safe: cleaner(pics.urls), credit: <p>{b.title}{b.author ? `, by ${b.author}` : ''}. Added from your files.</p> } : null, [got, pics, b.id, b.title, b.author])
  const [found] = useState(() => sec === undefined ? null : takeFind(b.id, sec))
  const exact = useMemo(() => (history.state?.at ?? (sec === undefined ? get('shelf').places[b.id] : null) ?? null) as Spot | null, [b.id, sec])
  const [aim, setAim] = useState<Aim>({ sec: sec ?? 0 }), [jumped, setJumped] = useState(false), view = b.pdf ? b.pdf.scan ? 'page' : b.view ?? 'page' : 'text', [from, setFrom] = useState(b.pp ?? 1)
  const keepPage = useCallback((n: number) => {
    const P = b.pdf!, sh = get('shelf'), s = P.sec[n - 1] ?? 0
    void change(b.id, { pp: n }).catch(() => {}); put('shelf', { ...sh, places: { ...sh.places, [b.id]: { s, k: 0, f: 0, at: Date.now(), n: `Page ${n}`, p: Math.round(n / P.n * 100) } } })
  }, [b.id, b.pdf])
  const turn = (to: 'page' | 'text') => {
    if (to === view) return
    if (to === 'page') setFrom(seen(got && got !== 'gone' ? got.text : null))
    else { const n = b.pp ?? 1; setAim({ sec: b.pdf!.sec[n - 1] ?? 0, id: 'p' + n }); setJumped(true) }
    void change(b.id, { view: to }).catch(() => {})
  }
  const seg = b.pdf && !b.pdf.scan ? <div data-slide role="group" aria-label="View" className="mx-auto mb-2 flex w-full max-w-72 flex-none rounded-[14px] bg-chip p-0.5">{(['page', 'text'] as const).map(v => <button key={v} type="button" aria-pressed={view === v} onClick={() => turn(v)} className={`min-h-11 flex-1 rounded-xl text-center text-[.875rem] font-semibold ${view === v ? 'bg-surface shadow-1' : 'text-ink2'}`}>{v === 'page' ? 'Pages' : 'Text'}</button>)}</div> : null
  if (got === 'gone') return <Page id="gone" title={b.title} back={back}><p role="alert" className="card my-4 p-4 text-[.9375rem]">The text of this book is not on this phone any more. Add the same file again, and your place in it comes back.</p></Page>
  if (view === 'page') return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><div className="min-w-0 flex-1 text-center"><h1 className="truncate font-serif text-[1rem] leading-tight font-semibold">{b.title}</h1>{b.author && <p className="truncate text-[.8125rem] text-muted">{b.author}</p>}</div><span className="icb" /><TabsSq /></header>
      {seg}
      <Pages id={b.id} pdf={b.pdf!} start={Math.min(b.pdf!.n, from)} at={keepPage} />
    </div>
  )
  if (!work || !(vm || isBad('conc/vmap.json'))) return <Page id="wait" title={b.title} back={back}><p role="status" className="py-6 text-muted">Opening the book…</p></Page>
  return <Reader work={work} aim={aim} exact={jumped || found ? null : exact} back={back} bar={seg} find={found} />
}
// the page of the PDF at the top of the text
function seen(t: Text | null): number {
  const box = document.querySelector('[role=region][tabindex]'); if (!box) return 1
  const y = box.getBoundingClientRect().top + 60; let n = 0
  for (const e of box.querySelectorAll('.upg')) if (!n || e.getBoundingClientRect().top <= y) n = +(/p(\d+)$/.exec(e.id)?.[1] ?? 1)
  const s = [...box.querySelectorAll<HTMLElement>('section[data-sec]')].find(x => x.getBoundingClientRect().bottom > y)
  return Math.max(n, (t?.secs[+(s?.dataset.sec ?? 0)]?.p0 ?? 0) + 1)
}
