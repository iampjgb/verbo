import { doneFind, rangeOf, type Find } from '../books/find'
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { FONTS } from '../read/Chapter'
import { OptionsSheet } from '../read/sheets'
import { get, put, useStore, type Spot } from '../lib/store'
import { Icon } from '../ui/Icon'
import { Sheet } from '../ui/Sheet'
import { useFile } from './files'
import { dress, openCode, safe } from './html'
import { Glyph } from './parts'
import './library.css'
import { TabsSq } from '../tabs/Square'
import { paint } from '../marks/inbook'

// A book: its sections stand one after the other, and reading goes on without an end, in both directions, by the rules of the Bible reader (read/Reader.tsx).
export type Section = { t: string; html: (() => string) | null; b?: number; c?: number; txt?: string } // b, c: the Bible chapter a commentary's section is about; txt: the chapter's own words, as the live app keeps them for page numbers
export type Work = { id: string; title: string; secs: Section[]; toc: { t: string; sec: number; id: string; lvl: number }[]; credit: ReactNode; safe?: (html: string) => HTMLElement } // safe: how a person's own book is made safe (books/safe.ts)
export type Aim = { sec: number; id?: string }
const TOP = 8, AHEAD = 1600, KEEP = 7
type Anchor = { e: Element; y: number; sec: number; k: number; f: number } | null

const Part = memo(function Part({ work, i }: { work: Work; i: number }) {
  const ref = useRef<HTMLDivElement>(null), done = useRef(false), hl = useStore('bookhl'), bm = useStore('bookbm'), { theme } = useStore('prefs')
  // filled before the first paint, so its real height is known when it's added
  useLayoutEffect(() => {
    const s = work.secs[i], w = { b: s.b ?? -1, c: s.c ?? 0, at: -1e9, sure: s.b !== undefined }, all = (work.safe ?? safe)(s.html!()), box = ref.current!; let t = 0
    done.current = false
    if (!work.safe || all.textContent!.length < 6e4) { box.replaceChildren(...dress(all, w, `s${i}-`).childNodes); done.current = true; paint(box, work.id, i); return }
    // a person's own book can be one very long section: the start is there at once, the rest follows in steps, so the page doesn't freeze
    const step = () => { const d = document.createElement('div'); let n = 0; while (all.firstChild && n < 6e4) { n += all.firstChild.textContent!.length; d.append(all.firstChild) } box.append(...dress(d, w, `s${i}-`).childNodes); w.at -= n; if (all.firstChild) t = window.setTimeout(step, 4); else { done.current = true; paint(box, work.id, i) } }
    box.replaceChildren(); step(); return () => clearTimeout(t)
  }, [work, i])
  // the person's highlights and bookmarks in this book (marks/inbook.ts), again whenever they change
  useLayoutEffect(() => { if (done.current) paint(ref.current!, work.id, i) }, [hl, bm, theme, work, i])
  return <section data-sec={i} data-n={work.secs[i].t} className="pb-10"><div ref={ref} className="book" /></section>
})

export function Book({ work, aim, exact, back, foot, pick, bar, find }: { work: Work; aim: Aim; exact: Spot | null; back: () => void; foot?: (sec: number) => ReactNode; pick?: () => void; bar?: ReactNode; find?: Find | null }) {
  const prefs = useStore('prefs'), order = work.secs.flatMap((s, i) => s.html ? [i] : []), last = order.length - 1
  const near = (sec: number) => { const k = order.findIndex(i => i >= sec); return k < 0 ? last : k }
  const at0 = near(exact?.s ?? aim.sec), [win, setWin] = useState<[number, number]>([at0, Math.min(at0 + 1, last)]), [cur, setCur] = useState(at0)
  const [sheet, setSheet] = useState<null | 'toc' | 'aa' | { note: string; n: string; sec: number } | { table: string }>(null)
  const sc = useRef<HTMLDivElement>(null), body = useRef<HTMLDivElement>(null), anchor = useRef<Anchor>(null), goal = useRef<{ sec: number; id?: string; k?: number; f?: number } | null>(null)
  const touch = useRef(false), moved = useRef(0), idle = useRef(0), aimed = useRef(0)
  const vm = useFile('conc/vmap.json') // how many verses each chapter has: a link to a verse that isn't there is no link
  void vm

  const mark = useCallback((): Anchor => {
    const s = sc.current, b = body.current
    if (!s || !b) return null
    const top = s.getBoundingClientRect().top + TOP
    for (const p of b.children) {
      if (p.getBoundingClientRect().bottom <= top) continue
      const L = p.firstElementChild!.children; let lo = 0, hi = L.length - 1
      while (lo < hi) { const m = (lo + hi) >> 1; if (L[m].getBoundingClientRect().bottom > top) hi = m; else lo = m + 1 }
      if (!L[lo]) continue
      const r = L[lo].getBoundingClientRect(), y = r.top - top
      return { e: L[lo], y, sec: +(p as HTMLElement).dataset.sec!, k: lo, f: y < 0 && r.height ? -y / r.height : 0 }
    }
    return null
  }, [])
  const hold = useCallback(() => {
    const s = sc.current
    if (!s) return
    const top = s.getBoundingClientRect().top + TOP, g = goal.current
    if (g) {
      const p = body.current?.querySelector(`section[data-sec="${g.sec}"]`), box = p?.firstElementChild, e = g.k !== undefined ? box?.children[g.k] : (g.id && box?.querySelector(`[id="s${g.sec}-${CSS.escape(g.id)}"]`)) || p
      if (e) { const r = e.getBoundingClientRect(); s.scrollTop += r.top - top + (g.f ?? 0) * r.height - (g.k === undefined && e !== p ? 14 : 0); anchor.current = mark() }
      return
    }
    const a = anchor.current
    if (!a?.e.isConnected) return
    const r = a.e.getBoundingClientRect(), d = r.top - top - (a.y < 0 ? -a.f * r.height : a.y) // a paragraph that grew stays at the same words
    if (Math.abs(d) > .5) s.scrollTop += d
  }, [mark])
  const where = useCallback(() => {
    const s = sc.current, b = body.current
    if (!s || !b) return
    const r = s.getBoundingClientRect(), line = r.top + TOP + Math.min(r.height * .25, 160); let k = -1
    for (const p of b.children) if (k < 0 || p.getBoundingClientRect().top <= line) k = order.indexOf(+(p as HTMLElement).dataset.sec!)
    if (k >= 0) setCur(k)
  }, [work])
  const fill = useCallback((still: boolean) => {
    const s = sc.current
    if (!s) return
    const down = s.scrollHeight - s.scrollTop - s.clientHeight, up = s.scrollTop
    setWin(w => {
      const [a, z] = w; let A = a, Z = z
      if (down < AHEAD && z < last) Z = z + 1
      if (still && up < AHEAD && a > 0) A = a - 1
      if (still && Z - A >= KEEP) { if (down > up) Z = Math.max(z - (Z - A - KEEP + 1), A + 3); else A = Math.min(a + (Z - A - KEEP + 1), Z - 3) }
      return A === a && Z === z ? w : [A, Z]
    })
  }, [last])
  const calm = () => !touch.current && performance.now() - moved.current > 160

  useLayoutEffect(hold)
  useEffect(() => { const o = new ResizeObserver(() => { hold(); fill(calm()) }); if (body.current) o.observe(body.current); return () => o.disconnect() }, [hold, fill])
  useEffect(() => { fill(calm()) }, [win, fill])

  const open = useCallback((g: { sec: number; id?: string; k?: number; f?: number }) => {
    const k = near(g.sec)
    goal.current = order[k] === g.sec ? g : { sec: order[k] }
    clearTimeout(aimed.current); aimed.current = window.setTimeout(() => { goal.current = null; anchor.current = mark() }, 3000)
    setCur(k); setWin([k, Math.min(k + 1, last)])
  }, [work, mark])
  const save = useCallback(() => {
    const a = mark()
    if (!a) return
    const p: Spot = { s: a.sec, k: a.k, f: Math.round(a.f * 1e4) / 1e4, at: Date.now(), n: work.secs[a.sec].t, p: Math.round((order.indexOf(a.sec) + 1) / order.length * 100) }, sh = get('shelf')
    put('shelf', { ...sh, places: { ...sh.places, [work.id]: p } })
    history.replaceState({ ...history.state, at: p }, '') // Back from a verse opens the page right here
  }, [work, mark])
  const first = useRef(true)
  // words found by Search: shown marked, a little below the top, once their section is on the page
  useEffect(() => {
    if (!find) return
    let tries = 0, t = 0; const hl = (CSS as unknown as { highlights?: Map<string, unknown> }).highlights, H = (window as unknown as { Highlight?: new (r: Range) => unknown }).Highlight
    const look = () => {
      const s = sc.current, box = body.current?.querySelector(`section[data-sec="${find.sec}"]`), r = box ? rangeOf(box, find.t, find.n) : null
      if (!s || !r) { if (tries++ < 150) t = window.setTimeout(look, 80); return }
      clearTimeout(aimed.current); goal.current = null
      const aim = () => { const q = r.getBoundingClientRect(), v = s.getBoundingClientRect(); if (q.top < v.top + TOP || q.bottom > v.bottom) { s.scrollTop += q.top - v.top - TOP - Math.min(140, s.clientHeight * .25); anchor.current = mark() } }
      aim(); doneFind(); if (hl && H) hl.set('found', new H(r))
      // the fonts and pictures that come late move the words: look again, twice
      t = window.setTimeout(() => { aim(); t = window.setTimeout(aim, 900) }, 500)
    }
    t = window.setTimeout(look, 60)
    return () => { clearTimeout(t); hl?.delete('found') }
  }, [find, mark])
  useLayoutEffect(() => { open(first.current && exact ? { sec: exact.s, k: exact.k, f: exact.f } : aim); first.current = false }, [aim, open])

  useEffect(() => {
    const s = sc.current
    if (!s) return
    let raf = 0
    const free = () => { goal.current = null }
    const rest = () => { clearTimeout(idle.current); idle.current = window.setTimeout(() => { if (touch.current) return; anchor.current = mark(); fill(true); where(); save() }, 160) }
    const on = () => { moved.current = performance.now(); if (!goal.current) anchor.current = mark(); if (!raf) raf = requestAnimationFrame(() => { raf = 0; where(); fill(false) }); rest() }
    const down = () => { touch.current = true; free() }, up = () => { touch.current = false; rest() }
    const L: [string, () => void][] = [['scroll', on], ['wheel', free], ['pointerdown', free], ['keydown', free], ['touchstart', down], ['touchend', up], ['touchcancel', up]]
    for (const [k, f] of L) s.addEventListener(k, f, { passive: true })
    const t = window.setTimeout(rest, 500)
    return () => { clearTimeout(t); clearTimeout(idle.current); clearTimeout(aimed.current); cancelAnimationFrame(raf); for (const [k, f] of L) s.removeEventListener(k, f) }
  }, [mark, fill, where, save])

  const act = (e: React.MouseEvent | React.KeyboardEvent) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-r],a.ufn,a[data-sec],button[data-full]')
    if (!t) return
    e.preventDefault()
    const sec = +(t.closest<HTMLElement>('section[data-sec]')?.dataset.sec ?? 0)
    if (t.dataset.r) openCode(t.dataset.r)
    else if (t.dataset.h !== undefined) setSheet({ note: t.dataset.h, n: t.textContent ?? '', sec })
    else if (t.dataset.full) setSheet({ table: t.closest('.utbl')?.querySelector('table')?.outerHTML ?? '' })
    else open({ sec: +t.dataset.sec!, id: t.dataset.id })
  }
  const keys = (e: React.KeyboardEvent) => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).getAttribute('role') === 'button') act(e) }
  const list = order.slice(win[0], win[1] + 1), sec = order[cur], S = work.secs[sec]
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5">
        <button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button>
        <div className="min-w-0 flex-1 text-center"><h1 className="truncate font-serif text-[1rem] leading-tight font-semibold">{work.title}</h1>{pick
          ? <button type="button" onClick={pick} aria-label={`${S.t}, go to another chapter`} className="relative -mb-1 inline-flex max-w-full items-center gap-1 px-2 text-[.8125rem] text-muted after:absolute after:-inset-x-3 after:-top-3 after:-bottom-2 after:content-['']"><span className="truncate">{S.t}</span><span className="rotate-90"><Icon n="next" size={13} w={2.4} /></span></button>
          : <p className="truncate text-[.8125rem] text-muted">{S.t}</p>}</div>
        <button type="button" className="icb" aria-label="Reading options" onClick={() => setSheet('aa')}><Glyph n="aa" /></button>
        <button type="button" className="icb" aria-label="Contents" onClick={() => setSheet('toc')}><Icon n="bullets" /></button>
      <TabsSq /></header>
      {bar}
      <div className="relative min-h-0 flex-1">
        <div ref={sc} tabIndex={0} role="region" aria-label={work.title} onClick={act} onKeyDown={keys} className="absolute inset-0 touch-pan-y overflow-x-hidden overflow-y-auto [overflow-anchor:none] [-webkit-user-select:text] [user-select:text]">
          <div className="mx-auto max-w-170 px-5.5 pt-2 pb-10" style={{ fontFamily: FONTS[prefs.font] ?? FONTS.Literata, fontSize: prefs.fs, lineHeight: 1.72 }}>
            <div ref={body}>{list.map(i => <Part key={i} work={work} i={i} />)}</div>
            {win[1] === last && <div className="flex flex-col gap-4 pb-6 font-sans text-[.8125rem] leading-relaxed text-muted">{work.credit}</div>}
          </div>
        </div>
      </div>
      <footer className="flex min-h-12 flex-none items-center justify-between gap-3 bg-surface px-5 pt-1 pb-[max(4px,env(safe-area-inset-bottom))] text-[.8125rem] shadow-[0_-6px_20px_rgba(0,0,0,.06)]">
        <p className="text-muted">{cur + 1} of {order.length}</p>{foot?.(sec)}
      </footer>
      {sheet === 'aa' && <OptionsSheet onClose={() => setSheet(null)} />}
      {sheet === 'toc' && <Contents work={work} sec={sec} onClose={() => setSheet(null)} go={x => open(x)} />}
      {sheet && typeof sheet === 'object' && 'note' in sheet && <Note html={sheet.note} n={sheet.n} s={work.secs[sheet.sec]} own={work.safe} onClose={() => setSheet(null)} />}
      {sheet && typeof sheet === 'object' && 'table' in sheet && <Sheet title="Table" onClose={() => setSheet(null)}><Html html={sheet.table} own={work.safe} className="book wide overflow-x-auto" /></Sheet>}
    </div>
  )
}

// HTML that was made safe and has its references linked
export function Html({ html, s, className = 'book', own }: { html: string; s?: Section; className?: string; own?: Work['safe'] }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => { ref.current!.replaceChildren(...dress((own ?? safe)(html), { b: s?.b ?? -1, c: s?.c ?? 0, at: -1e9, sure: s?.b !== undefined }).childNodes) }, [html, s, own])
  const act = (e: React.MouseEvent | React.KeyboardEvent) => { const t = (e.target as HTMLElement).closest<HTMLElement>('[data-r]'); if (t) { e.preventDefault(); openCode(t.dataset.r!) } }
  return <div ref={ref} className={className} onClick={act} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') act(e) }} />
}
const Note = ({ html, n, s, own, onClose }: { html: string; n: string; s: Section; own?: Work['safe']; onClose: () => void }) => <Sheet title={`Note ${n}`} onClose={onClose}><Html html={html} s={s} own={own} className="book note" /></Sheet>

function Contents({ work, sec, onClose, go }: { work: Work; sec: number; onClose: () => void; go: (a: Aim) => void }) {
  const here = useRef<HTMLButtonElement>(null), [openAt, setOpen] = useState(sec), tops = work.toc.filter(x => !x.lvl), many = work.toc.length > tops.length
  const under = (k: number) => { const i = work.toc.indexOf(tops[k]), out = []; for (let j = i + 1; work.toc[j]?.lvl; j++) out.push(work.toc[j]); return out }
  let now = 0; tops.forEach((x, k) => { if (x.sec <= sec) now = k })
  useEffect(() => { const e = here.current, s = e?.closest('.overflow-y-auto'); if (e && s) s.scrollTop = e.offsetTop - 120 }, [])
  const jump = (x: { sec: number; id: string }) => { onClose(); go({ sec: x.sec, id: x.id || undefined }) }
  return (
    <Sheet title="Contents" onClose={onClose}>
      <ul className="flex flex-col gap-0.5">{tops.map((x, k) => { const sub = many ? under(k) : [], on = openAt === x.sec && !!sub.length; return (
        <li key={k}>
          <div className={`flex items-center rounded-xl ${k === now ? 'bg-chip' : ''}`}>
            <button ref={k === now ? here : undefined} type="button" aria-current={k === now || undefined} onClick={() => jump(x)} className={`min-h-12 min-w-0 flex-1 px-3 py-2 ${k === now ? 'font-semibold' : ''}`}>{x.t}</button>
            {!!sub.length && <button type="button" className="icb" aria-expanded={on} aria-label={`Parts of ${x.t}`} onClick={() => setOpen(on ? -1 : x.sec)}><span className={`transition-transform duration-240 ${on ? '-rotate-90' : 'rotate-90'}`}><Icon n="next" size={18} /></span></button>}
          </div>
          {on && <ul className="pb-2">{sub.map((y, j) => <li key={j}><button type="button" onClick={() => jump(y)} className="min-h-11 w-full py-1.5 pr-3 text-[.9375rem] text-ink2" style={{ paddingLeft: 12 + y.lvl * 16 }}>{y.t}</button></li>)}</ul>}
        </li>) })}</ul>
    </Sheet>
  )
}
