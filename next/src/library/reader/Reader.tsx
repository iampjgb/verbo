import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { doneFind, rangeOf, type Find } from '../../books/find'
import { useHold, peek, push, usePeek, type At } from '../../lib/nav'
import { covered, useWide } from '../../lib/wide'
import { get, put, small, useStore, type Spot } from '../../lib/store'
import { fresh, newId, type Note } from '../../notes/db'
import { FONTS } from '../../read/Chapter'
import { OptionsSheet } from '../../read/sheets'
import { useTurn } from '../../read/turn'
import { SPACE } from '../../read/view'
import { openShare } from '../../share/open'
import { TabsSq } from '../../tabs/Square'
import { hap } from '../../ui/hap'
import { Icon } from '../../ui/Icon'
import { calm } from '../../ui/move'
import { copy, toast } from '../../ui/toast'
import type { Aim, Work } from '../Book'
import { openCode, safe } from '../html'
import { PAGE } from '../parts'
import { hush, readAloud } from './listen'
import { linked, paint, picked, select, signs, type Pick } from './marks'
import { called, findPage, glimpse, lens, order, pageAt, pagesOf, pageTo, pageWords, perLetter, placeLetter, size, topLetter } from './measure'
import { AddTo, Here, plainNote, useLive, Write } from './notes'
import './reader.css'
import { SelBar } from './select'
import { useSlider, type Pages } from './slider'
import { Section } from './text'
import { Contents, marksOf, type Cm } from './toc'

// A book from the Library, as in the live app (ureader, urSync, urTurn and what stands around them): one section at a time, and a page at a time in it.
// A page turns under the finger, with a tap at its sides or the arrow keys, and it can be scrolled too. Under it: how far you are, which opens the page slider.
export type Pill = { label: string; go: () => void; x: () => void } | null
type Goal = { id?: string; k?: number; f?: number; part?: number; top?: number; letter?: number; words?: string; nth?: number }
type Back = { sec: number; top: number; fid: string; page?: number }
type Sheet = 'toc' | 'aa' | 'add' | { ids: string[] } | { note: Note; saved: boolean; quote: string } | null
type Full = { table: string } | { img: string } | null
const num = (n: number) => n.toLocaleString('en-US'), id = (k: string) => k + Date.now().toString(36)

export function Reader({ work, aim, exact, back, cm, bar, find, pill }: { work: Work; aim: Aim; exact: Spot | null; back: () => void; cm?: (sec: number) => Cm; bar?: ReactNode; find?: Find | null; pill?: Pill }) {
  const O = order(work), near = (s: number) => O.find(i => i >= s) ?? O[O.length - 1], prefs = useStore('prefs'), hls = useStore('bookhl'), bms = useStore('bookbm'), notes = useLive()
  const [at, setAt] = useState(() => ({ sec: near(exact?.s ?? aim.sec), fid: '' })), [was, setWas] = useState<Back | null>(null), [slide, setSlide] = useState(false), [sel, setSel] = useState<Pick | null>(null), [hl, setHl] = useState(''), [sheet, setSheet] = useState<Sheet>(null), [full, setFull] = useState<Full>(null)
  const [pos, setPos] = useState<{ P: Pages; pct: number; left: number; saved: boolean } | null>(null), [held, setHeld] = useState(false)
  const page = useRef<HTMLDivElement>(null), sc = useRef<HTMLDivElement>(null), text = useRef<HTMLDivElement>(null), to = useRef(new Map<string, At>()), goal = useRef<Goal | null>(null), anchor = useRef<{ k: number; f: number } | null>(null), turned = useRef(0), moved = useRef(0), kept = useRef({ open: {} as Record<number, boolean>, front: false })
  const wide = useWide(), over = wide && sheet === 'toc' ? null : sheet, now = useRef({ at, sel, sheet, over, full, hl, was, pos }); now.current = { at, sel, sheet, over, full, hl, was, pos } // over: a sheet that lies over the page; on a wide screen Contents stands beside it
  const peeking = !!usePeek(); useEffect(() => { if (peeking) setSheet(s => s === 'toc' ? null : s) }, [peeking])
  const sec = at.sec, S = work.secs[sec], i = O.indexOf(sec)

  // ---------- where the page stands
  const spot = useCallback(() => { // the paragraph at the top, and how far into it
    const s = sc.current, L = text.current?.children; if (!s || !L?.length) return null
    const top = s.getBoundingClientRect().top + 18; let lo = 0, hi = L.length - 1
    while (lo < hi) { const m = (lo + hi) >> 1; if (L[m].getBoundingClientRect().bottom > top) hi = m; else lo = m + 1 }
    const r = L[lo].getBoundingClientRect(); return { k: lo, f: r.top < top && r.height ? (top - r.top) / r.height : 0 }
  }, [])
  const look = useCallback(() => {
    const s = sc.current, t = text.current, { at: { sec } } = now.current; if (!s || !t || !s.clientHeight) return
    const L = lens(work), per = perLetter(s, t), max = s.scrollHeight - s.clientHeight, f = max > 0 ? Math.min(1, Math.max(0, s.scrollTop / max)) : 0, long = size(work, sec), i = Math.max(0, O.indexOf(sec))
    const up = topLetter(s, t), all = t.textContent!.length, step = Math.max(60, s.clientHeight - 48), n = Math.max(1, Math.ceil((s.scrollHeight - 42) / step)), k = Math.min(n, Math.round(s.scrollTop / step) + 1)
    const cur = up != null && all ? pageAt(work, sec, up * (long || 1) / all, per) : Math.max(1, Math.min(pagesOf(work, per), Math.round(L.cum[i] * per) + k)), w = pageWords(s)
    setPos({ P: { now: cur, all: pagesOf(work, per), per }, pct: Math.min(100, Math.round(L.tot ? (L.cum[i] + f * (Math.min(L.len[sec], long) || L.len[sec])) / L.tot * 100 : (i + f) / O.length * 100)), left: n - k, saved: !!w && get('bookbm').list.some(b => b.work === work.id && b.sec === sec && w.includes(b.q)) })
  }, [work])
  const keep = useCallback(() => {
    const a = spot(); if (!a) return
    anchor.current = a; const { at: { sec }, pos } = now.current, p: Spot = { s: sec, k: a.k, f: Math.round(a.f * 1e4) / 1e4, at: Date.now(), n: work.secs[sec].t, p: pos?.pct ?? 0 }, sh = get('shelf')
    put('shelf', { ...sh, places: { ...sh.places, [work.id]: p } }); history.replaceState({ ...history.state, at: p }, '') // Back from a verse opens the page right here
  }, [work, spot])
  // brings the page where the goal says
  const aimAt = useCallback((g: Goal) => {
    const s = sc.current, t = text.current; if (!s || !t) return
    const toTop = (r: DOMRect, room: number) => { s.scrollTop = Math.max(0, s.scrollTop + r.top - s.getBoundingClientRect().top - room) }
    if (g.letter !== undefined) placeLetter(s, t, g.letter, lens(work).len[now.current.at.sec])
    else if (g.words) {
      const m = t.querySelector('mark.uhl'); let r: DOMRect | undefined = m?.getBoundingClientRect()
      if (!m) { const q = rangeOf(t, g.words, g.nth ?? 0) ?? rangeOf(t, g.words, 0); if (q) { const e = document.createElement('mark'); e.className = 'uhl'; r = q.getBoundingClientRect(); try { q.surroundContents(e) } catch { const H = (window as unknown as { Highlight?: new (r: Range) => never }).Highlight; if (H) CSS.highlights?.set('found', new H(q)) } } }
      if (r) toTop(r, 24); else s.scrollTop = 0
    } else if (g.id) { const e = t.querySelector(`[id="s${now.current.at.sec}-${CSS.escape(g.id)}"]`); if (e) toTop(e.getBoundingClientRect(), 24); else s.scrollTop = 0 }
    else if (g.k !== undefined) { const e = t.children[g.k]; if (e) { const r = e.getBoundingClientRect(); s.scrollTop = Math.max(0, s.scrollTop + r.top - s.getBoundingClientRect().top - 18 + (g.f ?? 0) * r.height) } }
    else if (g.part) s.scrollTop = g.part * Math.max(0, s.scrollHeight - s.clientHeight)
    else s.scrollTop = g.top ?? 0
  }, [work])
  const signsNow = useRef(notes); signsNow.current = notes
  const drawn = useCallback(() => { // the text was put on the page, or what is drawn on it changed
    const t = text.current; if (!t) return
    paint(t, work.id, now.current.at.sec); signs(t, linked(signsNow.current, work.id).filter(x => x.sec === now.current.at.sec))
  }, [work])
  const done = useCallback(() => { drawn(); if (goal.current) { aimAt(goal.current); anchor.current = spot() } look() }, [drawn, aimAt, look, spot])
  useLayoutEffect(() => { if (text.current?.firstChild) { const { scrollTop } = sc.current!; drawn(); sc.current!.scrollTop = scrollTop; look() } }, [hls, bms, notes])

  const open = useCallback((s: number, g: Goal, b: Back | null = null) => {
    const same = s === now.current.at.sec; goal.current = g; setWas(b); setSel(null); setHl(''); getSelection()?.removeAllRanges()
    setAt({ sec: s, fid: g.id ?? '' })
    if (same) { text.current?.querySelectorAll('mark.uhl').forEach(m => m.replaceWith(...m.childNodes)); aimAt(g); look() }
  }, [aimAt, look])
  const from = (p?: number): Back => ({ sec: now.current.at.sec, top: sc.current?.scrollTop ?? 0, fid: now.current.at.fid, page: p })

  const first = useRef(true)
  useLayoutEffect(() => {
    const g: Goal = first.current && find ? { words: find.t, nth: find.n } : first.current && exact ? { k: exact.k, f: exact.f } : { id: aim.id }, s = near(first.current && find ? find.sec : first.current && exact ? exact.s : aim.sec)
    if (find) doneFind(); first.current = false; goal.current = g
    if (s === now.current.at.sec && text.current?.firstChild) { setAt({ sec: s, fid: g.id ?? '' }); aimAt(g); look() } else setAt({ sec: s, fid: g.id ?? '' })
  }, [aim, work])
  // pictures and fonts that come late, another size of the text, a phone that is turned: the page stays at its words
  useEffect(() => {
    let w = 0; const o = new ResizeObserver(() => {
      const s = sc.current; if (!s) return
      if (goal.current) aimAt(goal.current); else if (anchor.current && w && w !== s.clientWidth) aimAt(anchor.current); w = s.clientWidth; look()
    }); if (text.current) o.observe(text.current); if (sc.current) o.observe(sc.current); return () => o.disconnect()
  }, [aimAt, look])
  const style = `${prefs.fs} ${prefs.font} ${prefs.sp}`, hadStyle = useRef(style)
  useLayoutEffect(() => { if (hadStyle.current === style) return; hadStyle.current = style; if (anchor.current) aimAt(anchor.current); look() }, [style])
  useEffect(() => {
    const s = sc.current!; let t1 = 0, t2 = 0
    const free = () => { goal.current = null }, on = () => { if (!t1) t1 = window.setTimeout(() => { t1 = 0; look() }, 160); clearTimeout(t2); t2 = window.setTimeout(keep, 700) }
    s.addEventListener('scroll', on, { passive: true }); for (const k of ['pointerdown', 'wheel', 'touchstart', 'keydown']) s.addEventListener(k, free, { passive: true })
    const t = setTimeout(keep, 900), g = setTimeout(free, 3000)
    return () => { clearTimeout(t); clearTimeout(g); clearTimeout(t1); if (t2) { clearTimeout(t2); keep() } s.removeEventListener('scroll', on); for (const k of ['pointerdown', 'wheel', 'touchstart', 'keydown']) s.removeEventListener(k, free) }
  }, [look, keep])
  useEffect(() => hush, [])

  // ---------- turning the page
  const fade = (dir: 1 | -1) => { if (!calm()) text.current?.animate([{ opacity: .15, transform: `translateX(${dir * 26}px)` }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' }) }
  const beside = (dir: 1 | -1) => { const s = O[O.indexOf(now.current.at.sec) + dir]; if (s === undefined) return false; open(s, dir > 0 ? { top: 0 } : { part: 1 }); return true }
  const turn = useCallback((dir: 1 | -1): boolean => {
    const s = sc.current; if (!s || now.current.over || now.current.full) return false
    if (now.current.sel) unpick()
    const y = pageTo(s, dir); goal.current = null; if (y === null) return beside(dir)
    setSlide(false); s.scrollTop = y; fade(dir); look(); return true
  }, [look, open])
  const turning = useRef(turn); turning.current = turn
  useTurn({
    sc, still: () => !now.current.over && !now.current.full, moving: x => { if (!x) { look(); moved.current = Date.now() } },
    step: dir => { const s = sc.current!, y = pageTo(s, dir), a = s.scrollTop; return y === null ? null : { go: () => { goal.current = null; if (now.current.sel) unpick(); s.scrollTop = y }, undo: () => { s.scrollTop = a } } },
    beyond: dir => { beside(dir); return false },
    copy: s => { // only what stands on the page now
      const t = text.current!, r = s.getBoundingClientRect(), c = s.cloneNode(false) as HTMLElement, box = t.cloneNode(false) as HTMLElement; let first: HTMLElement | null = null
      for (const k of t.children) { const q = k.getBoundingClientRect(); if (q.bottom > r.top - 40 && q.top < r.bottom + 40) { first ??= k as HTMLElement; box.append(k.cloneNode(true)) } }
      box.style.marginTop = (first ? first.getBoundingClientRect().top - r.top - (parseFloat(getComputedStyle(first).marginTop) || 0) : 0) + 'px'; c.style.paddingTop = '0'; c.removeAttribute('tabindex'); c.append(box); return c
    },
  })
  useEffect(() => { // the keys turn it wherever the focus is, as long as nothing is typed and no drawer is open
    const f = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || now.current.over || now.current.full || covered() || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement).tagName) || page.current?.closest('[inert]')) return
      if (e.key === ' ' && (e.target as HTMLElement).closest('button,a')) return
      const dir = e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey) ? 1 : e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === ' ' ? -1 : 0
      if (dir) { e.preventDefault(); turning.current(dir) } else if (e.key === 'Escape' && now.current.sel) { e.preventDefault(); unpick() }
    }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  }, [])
  // pulled up at the end of a section: the next one
  const pull = useRef<number | null>(null), atEnd = () => { const s = sc.current!; return s.scrollTop + s.clientHeight >= s.scrollHeight - 6 }

  // ---------- words that are picked
  const unpick = () => { getSelection()?.removeAllRanges(); setSel(null); setHl('') }
  useEffect(() => {
    let a = 0, b = 0
    const f = () => {
      const t = text.current; if (!t) return
      const p = picked(t)
      if (!p) { clearTimeout(a); clearTimeout(b); b = window.setTimeout(() => { if (now.current.sel && getSelection()?.isCollapsed !== false && !now.current.sheet) setSel(null) }, 700); return }
      clearTimeout(b); const c = now.current.sel; if (c && c.s === p.s && c.e === p.e) return
      clearTimeout(a); a = window.setTimeout(() => setSel(p), 150)
    }
    document.addEventListener('selectionchange', f); return () => { clearTimeout(a); clearTimeout(b); document.removeEventListener('selectionchange', f) }
  }, [])
  const pickPara = (t: HTMLElement) => {
    const p = t.closest('p,li,dd,dt,pre,h1,h2,h3,h4,h5,h6'), box = text.current!, { sel } = now.current
    if (!p || !box.contains(p) || !p.textContent!.trim()) { if (sel) unpick(); return }
    select(p); const n = picked(box); if (sel && n && sel.s >= n.s - 1 && sel.e <= n.e + 1) unpick()
  }
  const act = (e: React.MouseEvent | React.KeyboardEvent) => {
    const el = e.target as HTMLElement, t: HTMLElement | null = el.closest<HTMLElement>('[data-to],[data-r],a.ufn,a[data-sec],a.uext,button[data-full],.nsign,mark.uhx,img,.utbl')
    if (!t) { if ('clientX' in e) {
      if (String(getSelection() ?? '') && !now.current.sel || Date.now() - moved.current < 400) return
      const r = sc.current!.getBoundingClientRect(), f = (e.clientX - r.left) / r.width
      if (!String(getSelection() ?? '')) { if (f > .7) return void turn(1); if (f < .3) return void turn(-1) }
      if (slide) setSlide(false); else pickPara(el)
    } return }
    if (t.matches('.uext,.utbl')) return
    e.preventDefault()
    if (t.matches('.nsign')) setSheet({ ids: (t.dataset.notes ?? '').split('|') })
    else if (t.dataset.to) peek(to.current.get(t.dataset.to)!)
    else if (t.dataset.r) openCode(t.dataset.r)
    else if (t.tagName === 'A' && t.dataset.h !== undefined) peek({ kind: 'fn', id: t.textContent ?? '', h: t.dataset.h, b: S.b, c: S.c })
    else if (t.dataset.sec !== undefined) go({ sec: +t.dataset.sec, id: t.dataset.id })
    else if (t.tagName === 'MARK') { const m = [...text.current!.querySelectorAll<HTMLElement>(`mark.uhx[data-h="${CSS.escape(t.dataset.h!)}"]`)]; select(m[0], m[m.length - 1], false); setHl(t.dataset.h!) }
    else if (t.dataset.full) setFull({ table: t.closest('.utbl')?.querySelector('table')?.outerHTML ?? '' })
    else if (t.tagName === 'IMG') setFull({ img: (t as HTMLImageElement).src })
  }
  const go = (x: { sec: number; id?: string; words?: string; nth?: number }) => { if (work.secs[x.sec]?.html) open(x.sec, { id: x.id, words: x.words, nth: x.nth }, from()) }
  const M = marksOf(work.id, hls.list, bms.list, notes), curHl = sel && hl ? hls.list.find(h => h.id === hl && h.sec === sec) : undefined
  const mark = (c: string, nid: string | null = null) => ({ id: id('h') + Math.floor(Math.random() * 1e4), work: work.id, sec, s: sel!.s, e: sel!.e, q: sel!.q, c, nid }), setHls = (f: (l: typeof hls.list) => typeof hls.list) => put('bookhl', { list: f(get('bookhl').list) })
  const source = (q: string) => `“${q}”\n— ${work.author ? work.author + ', ' : ''}${work.title}${S.t ? ', ' + S.t : ''}`
  const write = (h: ReturnType<typeof mark> | typeof hls.list[number]) => { // a note on the words: the highlight keeps which one
    const had = h.nid ? notes.find(n => n.id === h.nid) : undefined; unpick()
    if (had) { if (plainNote(had)) setSheet({ note: had, saved: true, quote: had.quote || h.q }); else push('note-' + had.id); return }
    const nid = 'w' + newId().slice(1), n = fresh({ id: nid, title: h.q.length > 42 ? h.q.slice(0, 42) + '…' : h.q, ref: work.title + (S.t ? ` · ${S.t}` : ''), book: work.title, quote: h.q, work: { id: work.id, sec: h.sec, hid: h.id } })
    setHls(l => [...l.filter(x => x.id !== h.id), { ...h, nid }]); setSheet({ note: n, saved: false, quote: h.q })
  }
  const bookmark = () => {
    const w = pageWords(sc.current!); if (!w) return toast('Could not bookmark this page')
    const l = get('bookbm').list, mine = l.filter(b => b.work === work.id && b.sec === sec && w.includes(b.q))
    if (mine.length) { put('bookbm', { list: l.filter(b => !mine.includes(b)) }); toast('Bookmark removed') } else { put('bookbm', { list: [...l, { id: id('b'), work: work.id, sec, q: w.slice(0, 40).trim(), label: S.t || 'Section', when: 'Just now' }] }); toast('Bookmarked') }
  }
  const listen = () => readAloud(() => sc.current ? pageWords(sc.current) : '', () => turning.current(1))

  // ---------- the slider
  const S_ = useSlider({ on: slide, work, P: pos?.P ?? null, sc, page, sliding: setHeld, jump: (p, b) => { const x = glimpse(work, p, pos!.P.per) ?? findPage(work, p, pos!.P.per), old = now.current.was; turned.current = Date.now(); open(x.sec, { letter: x.at }, !b && old?.page && Date.now() - lastKey.current < 4000 ? old : from(pos!.P.now)); lastKey.current = Date.now() } }), lastKey = useRef(0)
  const mode = small('urprog') ?? 'page', pdf = work.pdf
  const quiet = !pos || mode === 'off' ? '' : mode === 'pct' ? `${pos.pct}% of the book` : mode === 'left' ? pos.left <= 0 ? 'Last page of this section' : `${pos.left} ${pos.left === 1 ? 'page' : 'pages'} left in this section` : pdf ? `Page ${num(pdf.now())} of ${num(pdf.n)}` : `Page ${num(pos.P.now)} of ${num(pos.P.all)}`
  const lift = sel && !sheet ? '' : slide ? 'bottom-[calc(120px+env(safe-area-inset-bottom))]' : 'bottom-[calc(74px+env(safe-area-inset-bottom))]', P = was ? { label: was.page ? `Back to page ${num(was.page)}` : 'Back to the text', go: () => { hap(); open(was.sec, { top: was.top }) }, x: () => setWas(null) } : pill
  const aria = M.n ? `Contents, ${M.n} ${M.n === 1 ? 'mark' : 'marks'}` : 'Contents'
  return <>
    <div ref={page} className={`${PAGE} wl:max-w-[min(820px,calc(100vw-432px))]! ${wide && sheet === 'toc' ? 'wl:left-[340px]' : ''}`} inert={!!full}>
      <header className="z-6 flex min-h-[calc(60px+env(safe-area-inset-top))] flex-none items-center gap-[2px] bg-bg px-[6px] pt-[calc(4px+env(safe-area-inset-top))] pb-[4px]">
        <button type="button" className="icb active:opacity-70" aria-label="Back" onClick={back}><Icon n="back" /></button>
        <div className="min-w-0 flex-1 px-[4px] text-center"><h1 className="truncate font-serif text-[calc(15px*min(var(--ts),1.45))] font-semibold">{work.title}</h1><p className="truncate text-[max(11px,calc(12px*min(var(--ts),1.45)))] text-muted">{called(work, sec)}</p></div>
        <button type="button" className="icb active:opacity-70" aria-label="Text and display" onClick={() => setSheet('aa')}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18 8 6l5 12M5 14h6M15 18l3.5-8L22 18M16.5 15.5h4" /></svg></button>
        <button type="button" className="icb relative mr-[4px] active:opacity-70" aria-label={aria} onClick={() => { look(); setSheet('toc') }}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>{!!M.n && <i aria-hidden="true" className="absolute top-[8px] right-[7px] box-content h-[9px] w-[9px] rounded-full border-2 border-bg bg-primary" />}</button>
        <TabsSq />
      </header>
      {bar}
      <div ref={sc} tabIndex={0} role="region" aria-label={work.title} onClick={act} onKeyDown={e => { if ((e.key === 'Enter' || e.key === ' ') && (e.target as HTMLElement).getAttribute('role') === 'button') act(e) }}
        onTouchStart={e => { pull.current = e.touches.length === 1 && atEnd() ? e.touches[0].clientY : null }} onTouchEnd={e => { const y = pull.current; pull.current = null; if (y !== null && e.changedTouches[0].clientY - y < -70 && atEnd() && !String(getSelection() ?? '') && Date.now() - moved.current > 400) beside(1) }}
        style={{ fontFamily: FONTS[prefs.font] ?? FONTS.Literata, fontSize: prefs.fs, lineHeight: SPACE[prefs.sp] ?? 1.75 }}
        className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom overflow-x-hidden overflow-y-auto px-[22px] pt-[18px] pb-[24px] [overflow-anchor:none] outline-offset-[-3px] [-webkit-user-select:text] [user-select:text]">
        <Section key={work.id} work={work} i={sec} text={text} to={to} done={done} />
        <div className="sr-only">{i > 0 && <button type="button" onClick={() => open(O[i - 1], { top: 0 })}>Previous section</button>}{i < O.length - 1 && <button type="button" onClick={() => open(O[i + 1], { top: 0 })}>Next section</button>}</div>
        <div className="h-[56px]" />
      </div>
      {S_.over}
      {sel && !sheet && <SelBar q={sel.q} hl={curHl} saved={!!pos?.saved} low={slide} go={{
        bookmark: () => { bookmark(); unpick() }, close: unpick, copy: () => { void copy(source(sel.q), 'Copied with the source'); unpick() }, share: () => { openShare({ ref: work.title + (work.author ? ` · ${work.author}` : ''), text: sel.q, noVer: true }); unpick() }, listen: () => { unpick(); listen() },
        color: c => { if (curHl) setHls(l => l.map(h => h.id === curHl.id ? { ...h, c } : h)); else setHls(l => [...l, mark(c)]); unpick() }, note: () => { if (curHl) write(curHl); else if (notes.length) setSheet('add'); else write(mark('gold')) },
        look: () => { const q = sel.q.replace(/^[^A-Za-z0-9\u00C0-\u024F\u0370-\u05ff]+|[^A-Za-z0-9\u00C0-\u024F\u0370-\u05ff]+$/g, '').replace(/[\u2019']s$/, ''); unpick(); if (q) peek({ kind: 'look', id: q }) },
        remove: () => { setHls(l => l.filter(h => h.id !== curHl!.id)); unpick(); toast('Highlight removed') },
      }} />}
      {P && <div role="group" aria-label={was ? 'Go back' : 'Your Bible passage'} className={`absolute left-1/2 z-5 flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center rounded-full bg-keep text-[.9375rem] leading-[normal] font-semibold whitespace-nowrap text-white shadow-[0_4px_14px_rgba(0,0,0,.4)] ${lift || 'bottom-[calc(74px+env(safe-area-inset-bottom))]'} ${held ? 'invisible' : ''}`}>
        <button type="button" className="flex min-h-[44px] min-w-0 items-center truncate pr-[6px] pl-[18px]" onClick={P.go}>{P.label}</button>
        <span aria-hidden="true" className="h-[22px] w-px flex-none bg-current opacity-30" />
        <button type="button" aria-label="Dismiss" className="flex min-h-[44px] w-[44px] flex-none items-center justify-center" onClick={P.x}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg></button></div>}
      <footer className="relative flex-none bg-bg px-[20px] pt-[6px] pb-[calc(8px+env(safe-area-inset-bottom))]">
        <div aria-hidden="true" className={`absolute inset-x-0 -top-px h-[2px] bg-line ${slide ? 'opacity-0' : ''}`}><i style={{ width: (pos?.pct ?? 0) + '%' }} className="block h-full bg-primary" /></div>
        {S_.bar}
        <button type="button" aria-label={`Page slider. Tap to open or close${quiet ? `. ${quiet}` : ''}`} aria-expanded={slide} onClick={() => { hap('soft'); look(); setSlide(!slide) }} className="-mt-[6px] -mb-[8px] block min-h-[44px] w-full text-center text-[max(11px,.78125rem)] leading-[44px] active:opacity-70">{quiet}</button>
      </footer>
    </div>
    {full && <Whole x={full} work={work} style={{ fontFamily: FONTS[prefs.font] ?? FONTS.Literata, fontSize: prefs.fs }} close={() => setFull(null)} />}
    {sheet === 'aa' && <OptionsSheet onClose={() => setSheet(null)} />}
    {sheet === 'toc' && pos && <Contents work={work} sec={sec} fid={at.fid} now={{ cur: pos.P.now, all: pos.P.all, per: pos.P.per }} cm={cm?.(sec)} kept={kept.current} onClose={() => setSheet(null)} go={go} />}
    {sheet === 'add' && sel && <AddTo at={{ work: work.id, title: work.title, sec, q: sel.q, page: pageAt(work, sec, sel.s, pos?.P.per ?? .0006) }} fresh={() => write(mark('gold'))} done={unpick} onClose={() => setSheet(null)} />}
    {sheet && typeof sheet === 'object' && ('ids' in sheet ? <Here ids={sheet.ids} onClose={() => setSheet(null)} /> : <Write note={sheet.note} saved={sheet.saved} quote={sheet.quote} onClose={() => setSheet(null)} />)}
  </>
}

// a table or a picture with the whole screen for itself
function Whole({ x, work, style, close }: { x: NonNullable<Full>; work: Work; style: React.CSSProperties; close: () => void }) {
  const ref = useRef<HTMLDivElement>(null), cross = useRef<HTMLButtonElement>(null), name = 'table' in x ? 'Table' : 'Image'
  useHold(close)
  useLayoutEffect(() => { if ('table' in x) ref.current!.replaceChildren(...(work.safe ?? safe)(x.table).childNodes); else { const i = new Image(); i.alt = ''; i.src = x.img; ref.current!.replaceChildren(i) } }, [x, work])
  useEffect(() => { const was = document.activeElement as HTMLElement | null; cross.current?.focus({ preventScroll: true }); const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); close() } }; addEventListener('keydown', f); return () => { removeEventListener('keydown', f); was?.focus?.({ preventScroll: true }) } }, [])
  return <div role="dialog" aria-modal="true" aria-label={name} className={`${PAGE} z-70`}>
    <header className="flex min-h-[calc(60px+env(safe-area-inset-top))] flex-none items-center gap-[2px] bg-bg px-[6px] pt-[calc(4px+env(safe-area-inset-top))] pb-[4px]"><button ref={cross} type="button" className="icb active:opacity-70" aria-label="Close" onClick={close}><Icon n="close" /></button><h2 className="flex-1 font-serif text-[calc(17px*min(var(--ts),1.45))] font-semibold">{name}</h2><TabsSq /></header>
    <div style={style} tabIndex={0} role="region" aria-label={name} className="min-h-0 flex-1 overflow-auto px-[14px] pt-[16px] pb-[32px]"><div ref={ref} className="uhtml full" /></div>
  </div>
}
