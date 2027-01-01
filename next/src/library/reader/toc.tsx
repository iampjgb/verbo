import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { push } from '../../lib/nav'
import { get, put, useStore } from '../../lib/store'
import { useWide } from '../../lib/wide'
import { Swipe } from '../../menu/frame'
import { useNotes, type Note } from '../../notes/db'
import { binNote } from '../../notes/journal/List'
import { Low } from '../../ui/Low'
import { toast } from '../../ui/toast'
import type { Work } from '../Book'
import { Chips, Magnifier } from '../parts'
import { lens, order, pageAt, words } from './measure'
import { COLORS } from './select'

// The Contents of a book (ovUrToc in the live app): where you are in it, its parts with their pages, your marks in it, and a search of its words
export type Cm = { pick: () => void; read: () => void; label: string } // what only a commentary has
type Go = (x: { sec: number; id?: string; words?: string; nth?: number }) => void
type Mk = 'all' | 'bm' | 'notes' | 'hl'
const Svg = ({ children, size = 18, className = '' }: { children: ReactNode; size?: number; className?: string }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`flex-none ${className}`}>{children}</svg>
const Down = ({ on, size }: { on: boolean; size: number }) => <Svg size={size} className={`transition-transform duration-160 motion-reduce:transition-none ${on ? '' : '-rotate-90'}`}><path d="m6 9 6 6 6-6" /></Svg>
const SIGN: Record<string, ReactNode> = { bm: <path d="M7 4h10v16l-5-4-5 4z" />, notes: <path d="M5 5h14v10l-5 4H5zM14 19v-4h5" />, hl: <path d="M4 20h6M14 4l6 6-8 8-6-6z" /> }
const FRONT = /^(title ?page|half ?title|imprint|copyright|colophon|cover|dedication|epigraph|contents|table of contents|about this (book|edition)|works from which|transcriber|credits|frontispiece)/i
const plain = (t: string) => t.replace(/([A-Za-z,.;:?!\u201d\u2019"')])\d{1,3}(?=\s|$)/g, '$1') // the numbers of notes stand at the end of words
const near = (t: string) => t.replace(/\s+/g, ' ')

export const marksOf = (work: string, hl: { work: string; nid?: string | null }[], bm: { work: string }[], notes: Note[]) => {
  const N = notes.filter(n => (n.work as { id?: string } | undefined)?.id === work), ids = new Set(N.map(n => n.id))
  return { N, n: N.length + bm.filter(b => b.work === work).length + hl.filter(h => h.work === work && !(h.nid && ids.has(h.nid))).length }
}

export function Contents({ work, sec, fid, now, cm, kept, onClose, go }: { work: Work; sec: number; fid: string; now: { cur: number; all: number; per: number }; cm?: Cm; kept: { open: Record<number, boolean>; front: boolean }; onClose: () => void; go: Go }) {
  const [tab, setTab] = useState<'toc' | 'marks'>('toc'), [mk, setMk] = useState<Mk>('all'), [q, setQ] = useState(''), [, again] = useState(0), shut = useRef<() => void>(null)
  const { list: hls } = useStore('bookhl'), { list: bms } = useStore('bookbm'), { rows } = useNotes(), notes = useMemo(() => (rows ?? []).filter(r => !r.gone).map(r => r.n), [rows]), M = marksOf(work.id, hls, bms, notes)
  const toc = work.toc, ids = new Set(M.N.map(n => n.id)), H = hls.filter(h => h.work === work.id && !(h.nid && ids.has(h.nid))), B = bms.filter(b => b.work === work.id), find = q.trim(), seek = find.length >= 2 // while it searches, only the tabs stand above the box
  const page = (s: number, letter = 0) => pageAt(work, s, letter, now.per).toLocaleString('en-US'), wide = useWide(), jump: Go = x => { if (!wide) onClose(); else if (!x.words) setQ(''); go(x) } // beside the page it stays
  const open = useRef<HTMLButtonElement>(null)
  useEffect(() => { const e = open.current, s = e?.closest('.overflow-y-auto'); if (!e || !s) return; const a = e.getBoundingClientRect(), b = s.getBoundingClientRect(); s.scrollTop += a.top - b.top - s.clientHeight / 2 + a.height / 2 }, [])

  let here = toc.findIndex(x => x.sec === sec && x.id === fid); if (here < 0) here = toc.findIndex(x => x.sec === sec)
  const inside = (i: number) => { for (let j = i + 1; j < toc.length && toc[j].lvl > toc[i].lvl; j++) if (j === here) return true; return false }, isOpen = (i: number) => kept.open[i] ?? (toc.length <= 40 || inside(i))
  const tree = () => {
    const count: Record<number, number> = {}; for (const s of [...B.map(b => b.sec), ...H.map(h => h.sec), ...M.N.map(n => (n.work as { sec: number }).sec)]) count[s] = (count[s] ?? 0) + 1
    let front = 0; while (front < toc.length && toc[front].lvl === 0 && FRONT.test(toc[front].t)) front++
    const fold = front >= 2 && here >= front, out: ReactNode[] = []; let hide = -1
    if (fold) out.push(<button key="front" type="button" aria-expanded={kept.front} onClick={() => { kept.front = !kept.front; again(Math.random()) }} className="flex min-h-[46px] w-full items-center gap-[12px] px-[20px] py-[4px] text-[.90625rem] leading-[1.3] font-medium text-muted active:bg-chip"><span className="flex-1">Front matter</span><Num>{front}</Num><Down on={kept.front} size={16} /></button>)
    toc.forEach((x, i) => {
      if ((fold && !kept.front && i < front) || (hide >= 0 && x.lvl > hide)) return; hide = -1
      const kids = (toc[i + 1]?.lvl ?? -1) > x.lvl, on = kids && isOpen(i), cur = i === here, n = count[x.sec] ?? 0, head = x.lvl === 0 && kids
      out.push(<div key={i} className="relative flex items-center">
        {cur && <i aria-hidden="true" className="absolute top-1/2 left-[8px] -mt-[4px] h-[8px] w-[8px] rounded-full bg-primary" />}
        <button ref={cur ? open : undefined} type="button" aria-current={cur ? 'location' : undefined} onClick={() => jump({ sec: x.sec, id: x.id || undefined })} style={{ paddingLeft: 20 + x.lvl * 18 }} className={`flex min-h-[46px] min-w-0 flex-1 items-center gap-[12px] py-[4px] pr-[20px] text-left text-[1rem] leading-[1.3] active:bg-chip ${cur ? 'font-bold' : head ? 'font-semibold' : `font-medium ${i < here ? 'opacity-72' : ''}`}`}>
          <span className="min-w-0 flex-1">{x.t}{!!n && !head && <span className="ml-[8px] text-[max(11px,.71875rem)] font-semibold text-muted">{n} {n === 1 ? 'mark' : 'marks'}</span>}</span><Num>{cm && /^Verses? /.test(x.t) ? '' : work.pdf ? (/^p(\d+)$/.exec(x.id)?.[1] ?? String(work.pdf.before(x.sec) + 1)) : page(x.sec)}</Num>
        </button>
        {kids && <button type="button" className="icb active:opacity-70" aria-label={`${on ? 'Collapse' : 'Expand'} ${x.t}`} aria-expanded={on} onClick={() => { kept.open[i] = !on; again(Math.random()) }}><Down on={on} size={18} /></button>}
      </div>)
      if (kids && !on) hide = x.lvl
    })
    return out
  }
  const results = () => {
    const out: ReactNode[] = [], k = find.toLowerCase()
    for (const s of order(work)) { const t = words(work, s), low = t.toLowerCase(); let p = low.indexOf(k), n = 0
      while (p >= 0 && n < 3 && out.length < 60) { const nth = n; out.push(<button key={`${s}.${n}`} type="button" onClick={() => jump({ sec: s, words: find, nth })} className="flex min-h-[52px] w-full flex-col items-start gap-[3px] px-[20px] py-[10px] text-left active:opacity-70"><span className="text-[.875rem] font-semibold text-primary">{work.secs[s].t}</span><span className="text-[.90625rem] leading-[1.45]">{p > 45 ? '…' : ''}{near(t.slice(Math.max(0, p - 45), p))}<mark className="uhl">{t.slice(p, p + find.length)}</mark>{near(t.slice(p + find.length, p + find.length + 60))}…</span></button>); n++; p = low.indexOf(k, p + find.length) }
      if (out.length >= 60) break }
    return out.length ? out : <p className="mx-[20px] my-[16px] text-muted">No matches in this book.</p>
  }
  const marks = () => {
    const L = lens(work), at = (s: number, q: string) => { const k = L.order.indexOf(s), o = Math.max(0, words(work, s).indexOf(q.slice(0, 40))); return k < 0 ? { k: -1, pos: -1, pg: '' } : { k, pos: L.cum[k] + o, pg: `Page ${page(s, o)}` } }
    type It = { id: string; kind: 'bm' | 'notes' | 'hl'; q: string; body: string; when: string; go: () => void; drop: () => void; back?: string; k: number; pos: number; pg: string }
    const paint = (c?: string) => c ? `${COLORS[c] ?? COLORS.gold}59` : undefined, items: It[] = [], want = (k: Mk) => mk === 'all' || mk === k
    if (want('bm')) for (const b of B) { const l = b.label ?? ''; items.push({ ...at(b.sec, b.q), id: b.id, kind: 'bm', q: l || 'Bookmark', body: l && b.q.startsWith(l) && b.q.length > l.length ? b.q.slice(l.length).trim() : b.q, when: b.when ?? '', go: () => jump({ sec: b.sec, words: b.q }), drop: () => drop('bookbm', b.id) }) }
    if (want('hl')) for (const h of H) items.push({ ...at(h.sec, h.q), id: h.id, kind: 'hl', q: h.q, body: '', when: '', back: paint(h.c), go: () => jump({ sec: h.sec, words: h.q.slice(0, 40) }), drop: () => drop('bookhl', h.id) })
    if (want('notes')) for (const n of M.N) { const q = n.quote || n.title; items.push({ ...at((n.work as { sec: number }).sec, q), id: n.id, kind: 'notes', q, body: n.body ?? '', when: String(n.when ?? ''), back: paint(hls.find(h => h.nid === n.id)?.c), go: () => { onClose(); push('note-' + n.id) }, drop: () => binNote(n.id) }) }
    if (!items.length) return <p className="mx-[20px] my-[16px] leading-[1.5] text-muted">{{ bm: 'No bookmarks yet. Tap the bookmark button under the page.', notes: 'No notes yet. Select text in the book and choose Note.', hl: 'No highlights yet. Select text in the book and choose a colour.', all: 'Nothing marked yet. Bookmark a page, or select text to highlight it or add a note.' }[mk]}</p>
    items.sort((a, b) => a.pos - b.pos); let was = -2
    return items.map(x => { const head = x.k !== was; was = x.k; return <div key={x.kind + x.id}>
      {head && <h3 className="mx-[20px] mt-[16px] mb-[2px] text-[.875rem] font-semibold text-muted">{work.secs[L.order[x.k]]?.t || 'Section'}</h3>}
      <Swipe name="Delete" go={x.drop} flat><div className="flex items-start">
        <button type="button" onClick={x.go} className="flex min-w-0 flex-1 gap-[12px] py-[10px] pr-[4px] pl-[20px] text-left active:bg-chip">
          <span aria-hidden="true" className="flex w-[22px] flex-none justify-center pt-[3px] text-muted"><Svg>{SIGN[x.kind]}</Svg></span>
          <span className="min-w-0 flex-1"><span style={x.back ? { background: x.back, borderRadius: 8, padding: '4px 8px' } : undefined} className="block overflow-hidden font-serif text-[.9375rem] leading-[1.5]">{plain(x.q)}</span>
            {x.body && <span className="mt-[4px] block overflow-hidden rounded-[8px] bg-chip px-[10px] py-[6px] text-[.875rem] text-ink2">{plain(x.body)}</span>}
            <span className="mt-[4px] block text-[max(11px,.78125rem)] font-semibold text-primary">{x.pg}<span className="font-normal text-muted"> · {x.when || 'Saved'}</span></span></span>
        </button>
        {x.kind === 'bm' && <button type="button" className="icb active:opacity-70" aria-label="Remove bookmark" onClick={x.drop}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg></button>}
      </div></Swipe></div> })
  }
  const all = work.pdf ? { cur: work.pdf.now(), all: work.pdf.n } : now, share = Math.round(all.cur / Math.max(1, all.all) * 100)
  return (
    <Low key={String(wide)} dock={wide ? 'left' : undefined} name="Contents" max={86} tall shutRef={shut} onClose={onClose} body="pt-[4px] pb-[24px]" pin={<div className="flex-none">
      {!seek && work.author && <p className="mx-[20px] -mt-[4px] text-[.8125rem] text-muted">{work.author}</p>}
      {!seek && <div className="px-[20px] pt-[10px]"><div aria-hidden="true" className="h-[4px] overflow-hidden rounded-[2px] bg-line"><i style={{ width: share + '%' }} className="block h-full bg-primary" /></div>
        <div className="mt-[6px] flex justify-between text-[max(11px,.78125rem)] text-muted"><span>Page {all.cur.toLocaleString('en-US')} of {all.all.toLocaleString('en-US')}</span><span>{share}% through the book</span></div></div>}
      <div data-slide role="group" aria-label="Show" className="mx-[20px] mt-[12px] flex rounded-[14px] bg-chip p-[3px]">{([['toc', 'Contents', 0], ['marks', 'My marks', M.n]] as const).map(([k, t, n]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`min-h-[40px] flex-1 rounded-[11px] text-center text-[.875rem] font-semibold active:opacity-70 ${tab === k ? 'bg-surface text-ink shadow-1' : 'text-muted'}`}>{t}{!!n && <span className="ml-[5px] text-[max(11px,.71875rem)] text-primary">{n}</span>}</button>)}</div>
      {tab === 'marks' && <div className="[&_svg]:[zoom:1]!"><Chips name="Kind of mark" list={[['all', 'All'], ['bm', 'Bookmarks'], ['notes', 'Notes'], ['hl', 'Highlights']]} now={mk} on={setMk} className="px-[20px] pt-[12px] *:min-h-[40px] *:px-[13px] *:text-[.8125rem]" /></div>}
      {cm && !seek && <div className="flex gap-[8px] px-[20px] pt-[12px]">{[['Go to verse', cm.pick], [cm.label, cm.read]].map(([t, f]) => <button key={t as string} type="button" onClick={() => { onClose(); (f as () => void)() }} className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-control bg-surface px-[18px] text-center text-[.9375rem] font-semibold shadow-[0_1px_2px_rgba(0,0,0,.04)] active:opacity-70">{t as string}</button>)}</div>}
      {tab === 'toc' && <div className="mx-[20px] mt-[12px] mb-[4px] flex min-h-[46px] items-center gap-[8px] rounded-[14px] bg-chip pr-[4px] pl-[12px] has-[input:focus-visible]:shadow-[0_0_0_2px_var(--primary)]"><span className="flex text-muted *:[zoom:1]!"><Magnifier /></span><input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="Search in this book" placeholder="Search in this book" autoComplete="off" className="min-h-[44px] min-w-0 flex-1 bg-transparent px-[2px] py-px text-[max(16px,1rem)] outline-none placeholder:text-hint" /></div>}
    </div>}>{tab === 'marks' ? marks() : seek ? results() : tree()}</Low>
  )
}
const Num = ({ children }: { children: ReactNode }) => <span className="flex-none text-[.8125rem] font-normal text-muted tabular-nums">{children}</span>

// taking a mark away, with Undo: what is saved now is read again, so a change made meanwhile stays
function drop(k: 'bookhl' | 'bookbm', id: string) {
  const l = get(k).list as { id: string }[], i = l.findIndex(x => x.id === id), x = l[i]; if (!x) return
  put(k, { list: l.filter(y => y.id !== id) as never })
  toast(k === 'bookbm' ? 'Bookmark removed' : 'Highlight removed', { label: 'Undo', go: () => { const c = [...get(k).list as { id: string }[]]; c.splice(Math.min(i, c.length), 0, x); put(k, { list: c as never }) } })
}
