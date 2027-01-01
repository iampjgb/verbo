import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { push } from '../../lib/nav'
import { save, useNotes, when, type Note } from '../../notes/db'
import { flat } from './marks'
import { Low } from '../../ui/Low'
import { toast } from '../../ui/toast'

// Notes in a book: the words that are picked go in a new note or in one you have (nedAdd in the live app), and the notes on a paragraph (nedRn)
const Quick = lazy(() => import('../../read/VerseTools').then(m => ({ default: m.QuickNote })))
const Sign = ({ children, strong }: { children: ReactNode; strong?: boolean }) => <span aria-hidden="true" className={`flex h-[36px] w-[36px] flex-none items-center justify-center rounded-[10px] ${strong ? 'bg-primary text-on-primary' : 'bg-chip text-ink2'}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg></span>
const PAGE = <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M4 9h16M9 9v11" /></>
const Row = ({ sign, t, s, go }: { sign: ReactNode; t: string; s: string; go: () => void }) => <button type="button" onClick={go} className="flex min-h-[60px] w-full items-center gap-[12px] px-[20px] py-[8px] text-left active:opacity-70">{sign}<span className="min-w-0 flex-1"><span className="block text-[1rem] font-semibold">{t}</span><span className="block text-[.8125rem] text-muted">{s}</span></span></button>
const BODY = 'pb-[calc(16px+env(safe-area-inset-bottom))]', live = (rows: { n: Note; gone?: number }[] | null) => (rows ?? []).filter(r => !r.gone).map(r => r.n).sort((a, b) => (b.updatedAt ?? when(b)) - (a.updatedAt ?? when(a)))
export const plainNote = (n: Note) => /^(<p>([^<]|<br>)*<\/p>)*$/.test(n.html ?? '')
export const useLive = () => { const { rows } = useNotes(), had = useRef<{ r: unknown; l: Note[] }>({ r: 0, l: [] }); if (had.current.r !== rows) had.current = { r: rows, l: live(rows) }; return had.current.l }

export type Spot = { work: string; title: string; sec: number; q: string; page: number }
export function AddTo({ at, fresh, done, onClose }: { at: Spot; fresh: () => void; done: () => void; onClose: () => void }) {
  const list = useLive(), esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const put = async (n: Note) => {
    const q = flat(at.q).slice(0, 120), was = n.html || (n.body ? n.body.split(/\n+/).map(l => `<p>${esc(l)}</p>`).join('') : '')
    try { const { linkHtml } = await import('../../notes/Link'); await save({ ...n, html: `${was}<p>${linkHtml({ k: 'b', t: at.title, ty: 'Book', w: at.work, sec: at.sec, pi: 0, pg: String(at.page) }, q)}\u00A0</p>`, when: 'Just now', updatedAt: Date.now() }, n.updatedAt); onClose(); done(); push('note-' + n.id) } catch { toast('Not saved. Your phone may be full.') }
  }
  return <Low name="Add to note" onClose={onClose} body={BODY} pin={<p className="mx-[20px] -mt-[4px] mb-[10px] line-clamp-2 flex-none font-serif text-[.875rem] leading-[1.5] text-muted">“{flat(at.q).slice(0, 160)}”</p>}>
    <Row sign={<Sign strong><path d="M12 5v14M5 12h14" /></Sign>} t="New note" s="With this paragraph and a highlight" go={() => { onClose(); fresh() }} />
    {list.slice(0, 5).map(n => <Row key={n.id} sign={<Sign>{PAGE}</Sign>} t={n.title || 'Untitled note'} s={[String(n.when ?? ''), n.ref && n.ref !== 'No passage' ? n.ref : ''].filter(Boolean).join(' · ')} go={() => void put(n)} />)}
  </Low>
}
export function Here({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const list = useLive()
  return <Low name="Notes on this paragraph" onClose={onClose} body={BODY}>{ids.flatMap(i => list.filter(n => n.id === i)).map(n => <Row key={n.id} sign={<span className="[&>span]:bg-tint [&>span]:text-primary"><Sign>{PAGE}</Sign></span>} t={n.title || 'Untitled note'} s={[String(n.when ?? ''), (n.body ?? '').slice(0, 60)].filter(Boolean).join(' · ')} go={() => { onClose(); push('note-' + n.id) }} />)}</Low>
}
// a note of a few lines on the words that are marked
export const Write = ({ note, saved, quote, onClose }: { note: Note; saved: boolean; quote: string; onClose: () => void }) => <Suspense><Quick name={note.ref || 'this page'} quote={quote} refs={[]} book={note.book ?? 'Book'} first={note} saved={saved} leaving={() => {}} onClose={onClose} note={x => { const n = { ...note, ...x }; void save({ ...n, updatedAt: Date.now() }).then(() => push('note-' + n.id)).catch(() => toast('Not saved. Your phone may be full.')) }} /></Suspense>
