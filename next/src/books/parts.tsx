import { HERE, SWITCHED } from '../switch/where'
import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { push } from '../lib/nav'
import { Row } from '../library/parts'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { add, away, clearNot, reason, size, useAdding } from './add'
import type { Book, Kind } from './db'
import './books.css'

// The parts of the Library that belong to your own books: the cover, the drawer to add files, the drawer about a book, and what is going on while files are added
function paint(b: Book): CSSProperties {
  if (b.cover) return { background: `url("${b.cover}") center/cover` }
  let h = 0; for (let i = 0; i < b.title.length; i++) h = (h * 31 + b.title.charCodeAt(i)) % 360
  const g = b.kind === 'Documents' ? '<path d="M70 84h60v84H70z M80 104h40M80 118h40M80 132h28" stroke="#D9B65C" fill="none" stroke-width="1.6"/>' : '<path d="M62 92h76v76H62z M62 92q38 16 76 0" stroke="#D9B65C" fill="none" stroke-width="1.6"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect x="9" y="9" width="182" height="282" fill="none" stroke="#D9B65C" stroke-width="1.6" opacity=".9"/><rect x="15" y="15" width="170" height="270" fill="none" stroke="#D9B65C" stroke-width=".6" opacity=".7"/>${g}</svg>`
  return { background: `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}') center/100% 100% no-repeat, radial-gradient(120% 90% at 30% 10%,hsl(${h},40%,38%),hsl(${h},45%,22%))` }
}
export const OwnCover = ({ b }: { b: Book }) => <span aria-hidden="true" className="cov pic" style={paint(b)}><i className="s" />{!b.cover && <><span className="l">{b.kind === 'Documents' ? 'Document' : 'Book'}</span><span className="t">{b.title}</span></>}</span>
export const Small = ({ b, w = 'w-9' }: { b: Book; w?: string }) => <span className={`${w} flex-none [&_.cov_.l]:hidden [&_.cov_.t]:hidden`}><OwnCover b={b} /></span>
export const BookRow = ({ b, onClick, s }: { b: Book; onClick: () => void; s?: ReactNode }) => <Row t={b.title} s={s ?? b.sub} onClick={onClick} lead={<Small b={b} />} />

const PICK: Record<Kind, string> = { Books: '.epub,.pdf,application/epub+zip,application/pdf', Documents: '.txt,.md,.docx,text/plain,text/markdown,application/vnd.openxmlformats-officedocument.wordprocessingml.document' }
export function AddSheet({ onClose }: { onClose: () => void }) {
  const book = useRef<HTMLInputElement>(null), doc = useRef<HTMLInputElement>(null)
  const one = (kind: Kind, ref: typeof book, tag: string, t: string, s: string) => (
    <><button type="button" onClick={() => ref.current!.click()} className="flex min-h-16 items-center gap-3.5 rounded-xl py-2"><span aria-hidden="true" className="flex h-11 w-13 flex-none items-center justify-center rounded-xl bg-tint text-[.75rem] font-bold text-primary">{tag}</span><span><span className="block text-[.9375rem] font-semibold">{t}</span><span className="block text-[.8125rem] text-muted">{s}</span></span></button>
      <input ref={ref} type="file" multiple hidden aria-hidden="true" data-pick={kind} accept={PICK[kind]} onChange={e => { const l = [...e.target.files ?? []]; e.target.value = ''; if (l.length) { onClose(); void add(l, kind) } }} /></>
  )
  return (
    <Sheet title="Add to your library" onClose={onClose}><div className="flex flex-col gap-1">
      <p className="text-[.875rem] text-muted">Files stay on this phone. Nothing is uploaded.</p>
      {one('Books', book, 'EPUB', 'Book', 'EPUB or PDF. The cover is read from the file.')}
      {one('Documents', doc, 'DOC', 'Document', 'Word, text or Markdown files')}
      <p className="mt-2 text-[.78rem] leading-relaxed text-muted">Only files without copy protection will open. Use files you have the right to read. {SWITCHED ? 'Verbo keeps its own copy.' : 'The trial keeps its own copy: the books in the real Verbo stay as they are.'}</p>
    </div></Sheet>
  )
}
export function Adding({ again }: { again: () => void }) {
  const { busy, not } = useAdding(), full = not.some(x => x.full), one = not.length === 1, bad = not.some(x => x.bad)
  return <>
    {busy && <div role="status" className="card mt-3 p-4"><p className="text-[.9375rem] font-semibold break-words">Adding {busy.t}</p><p className="mt-0.5 text-[.8125rem] text-muted">{busy.total ? `Reading part ${busy.done} of ${busy.total}` : 'Opening the file…'}</p><span aria-hidden="true" className="mt-2 block h-1 overflow-hidden rounded-full bg-line"><i className="block h-full bg-primary" style={{ width: `${busy.total ? Math.round(busy.done / busy.total * 100) : 0}%` }} /></span></div>}
    {!!not.length && <section role="alert" className="card mt-3 flex items-start gap-3 p-4">
      <span aria-hidden="true" className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-chip font-bold">!</span>
      <div className="min-w-0 flex-1"><p className="font-semibold break-words">{one ? `${not[0].name} wasn’t ${bad ? 'added' : 'saved'}` : `${not.length} files weren’t ${bad ? 'added' : 'saved'}`}</p>
        <p className="mt-1 text-[.875rem] leading-normal break-words whitespace-pre-line text-muted">{bad ? reason(not) : full ? `This phone is out of space, so ${one ? 'the file isn’t' : 'they aren’t'} in your library. Free up some space, then try again.` : `This phone wouldn’t save ${one ? 'it, so it isn’t' : 'them, so they aren’t'} in your library. Try again in a moment.`}</p>
        <button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => { clearNot(); again() }}>{bad ? 'Choose a file' : 'Try again'}</button></div>
      <button type="button" className="icb -mt-2 -mr-2 text-muted" aria-label="Dismiss" onClick={clearNot}><Icon n="close" size={20} /></button>
    </section>}
  </>
}
export const open = (b: Book) => push('library/own/' + b.id)
export function OwnSheet({ b, onClose }: { b: Book; onClose: () => void }) {
  const [ask, setAsk] = useState(false)
  const go = async () => { try { await away(b); onClose(); toast(`${b.title.replace(/[.\s]+$/, '')} was removed.`) } catch { toast('This phone wouldn’t remove it. Try again in a moment.') } }
  return ask
    ? <Sheet key="ask" title="Remove this book?" onClose={onClose}><div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed"><p>“{b.title}” and your place in it go from {HERE}. The file you added it from isn’t touched, so you can add it again.{SWITCHED ? '' : ' The real Verbo stays as it is.'}</p><button type="button" className="btn bg-primary text-on-primary" onClick={() => void go()}>Remove from library</button><button type="button" className="btn border border-control bg-surface" onClick={() => setAsk(false)}>Keep it</button></div></Sheet>
    : <Sheet key="book" title={b.title} onClose={onClose}><div className="flex flex-col gap-3 text-[.9375rem] leading-relaxed"><div className="flex items-center gap-4"><Small b={b} w="w-16" /><p className="min-w-0 break-words text-muted">{b.sub}</p></div><p>{b.desc}</p><p className="text-[.8125rem] text-muted">Added {new Date(b.at).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}. Uses {size(b.use)} on this phone.</p>
      <div className="flex flex-wrap gap-2"><button type="button" className="btn bg-primary px-6 text-on-primary" onClick={() => { onClose(); open(b) }}><Icon n="read" size={20} />Open</button><button type="button" className="btn bg-chip" onClick={() => setAsk(true)}>Remove from library</button></div></div></Sheet>
}
