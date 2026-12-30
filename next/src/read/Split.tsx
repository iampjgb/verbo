import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { CHAPTERS, LANG, textFile } from '../lib/bible'
import { retry } from '../lib/files'
import { useStore } from '../lib/store'
import { Icon } from '../ui/Icon'
import { toast } from '../ui/toast'
import { Chapter, FONTS } from './Chapter'
import { useEndless } from './endless'
import { useLift, usePaged } from './paged'
import { keys, tap, type PaneProps } from './pane'
import { useBelow } from './split-content'
import { BelowSheet } from './split-sheet'
import { Blocks } from './split-text'
import { setView, useView, view } from './view'

// The Bible above, and a commentary, the sections, notes, another Bible or a parallel account below. On wide screens the two stand side by side.
// Above, pages turn and nothing scrolls; below, the text scrolls as always. Linked, a turned page brings the text below to its first verse, and scrolling below
// turns to the page that begins with that verse (paneScrolled, spResync and spBarMount in app.js).
const STEPS = [1 / 3, 1 / 2, 2 / 3], WIDE = matchMedia('(min-width: 1000px) and (min-height: 560px)')
const useWide = () => useSyncExternalStore(f => { WIDE.addEventListener('change', f); return () => WIDE.removeEventListener('change', f) }, () => WIDE.matches)
const flexOf = (h: number, tuck: boolean) => tuck ? '1 1 auto' : `0 0 ${Math.round((1 - h) * 1000) / 10}%`
const within = (pane: HTMLElement, e: Element) => e.getBoundingClientRect().top - pane.getBoundingClientRect().top
// the verse at the top of the text below; above, a heading counts as the verse after it
function verseAt(pane: HTMLElement, marks: [Element, number][]): number | null {
  let v: number | null = null
  for (const [e, n] of marks) { if (within(pane, e) <= 12) v = n; else { v ??= n; break } }
  return v
}
function marksAbove(pane: HTMLElement, at: number): [Element, number][] {
  const out: [Element, number][] = [], heads: Element[] = []
  for (const e of pane.querySelector(`[data-ch="${at}"]`)?.children ?? []) {
    const m = /^v\d+-(\d+)$/.exec(e.id)
    if (m) { for (const h of heads.splice(0)) out.push([h, +m[1]]); out.push([e, +m[1]]) } else if (e.tagName === 'H3') heads.push(e)
  }
  return out
}
// the first verse of the page above: what has less than a line left at the top was on the page before
function pageVerse(pane: HTMLElement, at: number): number | null {
  const top = pane.getBoundingClientRect().top, L = marksAbove(pane, at); return (L.find(([e]) => e.getBoundingClientRect().bottom > top + 12) ?? L.at(-1))?.[1] ?? null
}
const marksBelow = (pane: HTMLElement) => [...pane.querySelectorAll<HTMLElement>('[data-v]')].map((e): [Element, number] => [e, +e.dataset.v!])

const none = () => {}, SCROLLS = /^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/

export default function Split(p: PaneProps) {
  const { ver, fs, font } = useStore('prefs'), { res, h, w, link, tuck: away } = useView(), wide = useWide(), tuck = away && !wide, { sel, setSel, setBars, top } = p
  const E = useEndless({ jump: p.jump, files: b => [textFile(ver, b)], top: 0, gap: 2, paged: true, bars: none, opened: useCallback(() => { setSel(null); setBars(true) }, [setSel, setBars]), cur: p.cur }), act = tap(p)
  const { show } = usePaged({ E, inset: 0, still: () => !sel && !drag.current?.on }); useLift(E, 0, sel)
  useEffect(() => { top.current = E.mark; return () => { top.current = null } }, [E.mark, top])
  useEffect(() => { if (away && wide) setView({ tuck: false }) }, [away, wide])

  const drag = useRef<{ y: number; on: boolean; all: number; from: number; f: number; was: boolean } | null>(null), dragged = useRef(0) // the bar
  const bot = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), up = E.sc
  const [at, setAt] = useState(E.cur), [v, setV_] = useState<number | null>(null), said = useRef(v), setV = useCallback((v: number | null) => { said.current = v; setV_(v) }, []), [flash, setFlash] = useState(''), [sheet, setSheet] = useState(false)
  const { b, c } = CHAPTERS[at], x = useBelow(res, b, c, ver), par = res.startsWith('par:'), on = link && !par

  // ---------- the two panes on the same verse
  // A pane that was brought along says it scrolled. That is known by the place it was put at, not only by the clock as in the live app: on a slow phone the word comes
  // late, and a short commentary, which can't come as far as the verse, then pulled the Bible back to its own last verse
  const lock = useRef<{ el: Element; t: number } | null>(null), put = useRef(new WeakMap<Element, number>()), fresh = useRef(false), live = useRef({ at, on })
  live.current = { at, on }
  const bring = useCallback((pane: HTMLElement, v: number) => { // the last mark that isn't after the verse
    if (pane === up.current) { lock.current = { el: pane, t: performance.now() }; show(live.current.at, v); put.current.set(pane, pane.scrollTop); return }
    const marks = marksBelow(pane); let best: Element | null = null
    for (const [e, n] of marks) { if (n <= v) best = e; else { best ??= e; break } }
    if (!best) return
    lock.current = { el: pane, t: performance.now() }
    pane.scrollTop = Math.max(0, pane.scrollTop + within(pane, best) - 8); put.current.set(pane, pane.scrollTop)
  }, [show, up])
  const together = useCallback(() => { const a = up.current, z = bot.current; if (!a || !z || !live.current.on) return; const v = pageVerse(a, live.current.at) ?? 1; bring(z, v); setV(v) }, [bring, setV, up])
  // other text below, or another size, moves the text there by itself: that isn't the person, so it turns no page above, and the text goes back to the verse
  const shape = useRef(''), soon = useRef(0), later = useCallback(() => { fresh.current = true; clearTimeout(soon.current); soon.current = window.setTimeout(() => { fresh.current = false; const z = bot.current; if (z) shape.current = `${z.clientWidth} ${z.scrollHeight}`; together() }, 80) }, [together])
  useEffect(() => { const z = bot.current; if (!z) return; const o = new ResizeObserver(later); o.observe(z); return () => { o.disconnect(); clearTimeout(soon.current) } }, [later])
  const jump = useCallback((v: number) => {
    if (view().res.startsWith('par:')) return // a parallel account belongs to another chapter
    if (up.current) bring(up.current, v)
    if (bot.current && live.current.on) bring(bot.current, v)
    setV(v); setFlash(`${live.current.at}-${v}`)
  }, [bring, setV, up])
  useEffect(() => {
    const a = up.current, z = bot.current; if (!a || !z) return
    const scrolled = (from: HTMLElement, to: HTMLElement) => () => {
      if (from === z) {
        const now = `${z.clientWidth} ${z.scrollHeight}`, was = shape.current; shape.current = now
        if (was && was !== now) later() // its text was laid out again and moved by itself
        if (fresh.current) return
      }
      if (lock.current?.el === from && performance.now() - lock.current.t < 250) return
      const own = put.current.get(from); if (own !== undefined && Math.abs(own - from.scrollTop) < 1) return
      put.current.delete(from)
      const v = from === a ? pageVerse(a, live.current.at) : verseAt(from, marksBelow(from)); if (v == null) return
      if (from === a && v === said.current) return // still the same verse: the text below stays where the person left it
      if (live.current.on) bring(to, v)
      if (from === a || !view().res.startsWith('par:')) setV(v)
    }
    // while the paper curls, the text below waits: the page may fall back
    const link = scrolled(a, z); let wait = 0, from = 0
    const f = () => {
      if (!a.parentElement!.querySelector(':scope > [data-leaf]')) { if (!wait) link(); return }
      if (wait) return
      from = said.current ?? 0; wait = window.setInterval(() => { if (a.parentElement?.querySelector(':scope > [data-leaf]')) return; clearInterval(wait); wait = 0; if (pageVerse(a, live.current.at) !== from) link() }, 40)
    }, g = scrolled(z, a)
    a.addEventListener('scroll', f, { passive: true }); z.addEventListener('scroll', g, { passive: true })
    return () => { clearInterval(wait); a.removeEventListener('scroll', f); z.removeEventListener('scroll', g) }
  }, [bring, later, setV, up])

  // ---------- the chapter below changes once the page above is still
  const cur = useRef(E.cur), rest = useRef(() => {})
  cur.current = E.cur
  useEffect(() => {
    const s = up.current; if (!s) return
    let t = 0, touch = false
    const still = () => { clearTimeout(t); t = window.setTimeout(() => { if (!touch) setAt(cur.current) }, 180) }, down = () => { touch = true }, end = () => { touch = false; still() }
    rest.current = still
    s.addEventListener('scroll', still, { passive: true }); s.addEventListener('touchstart', down, { passive: true }); s.addEventListener('touchend', end); s.addEventListener('touchcancel', end)
    return () => { clearTimeout(t); s.removeEventListener('scroll', still); s.removeEventListener('touchstart', down); s.removeEventListener('touchend', end); s.removeEventListener('touchcancel', end) }
  }, [up])
  useEffect(() => { rest.current() }, [E.cur])
  useLayoutEffect(() => { setV(null) }, [res, setV])
  const ready = x.blocks.length > 0
  useLayoutEffect(later, [at, res, ready, h, w, tuck, link, wide, later])
  useEffect(() => { if (par && bot.current) bot.current.scrollTop = 0 }, [res, par])
  useEffect(() => { if (!flash) return; const t = setTimeout(() => setFlash(''), 2200); return () => clearTimeout(t) }, [flash])

  // ---------- the bar is dragged: it snaps to a third, a half or two thirds, goes away below that, and closes when it is dragged down once more
  const close = () => setView({ layout: 'single', tuck: false })
  const step = () => { if (tuck) return setView({ tuck: false, h: STEPS[0] }); setView({ h: STEPS[(STEPS.findIndex(x => Math.abs(x - h) < .04) + 1) % 3] }) }
  const down = (e: React.PointerEvent) => { if (e.button > 0 || wide) return; const f = tuck ? 0 : h; drag.current = { y: e.clientY, on: false, all: bar.current!.parentElement!.clientHeight, from: f, f, was: tuck } }
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return
    const dy = e.clientY - d.y
    if (!d.on) { if (Math.abs(dy) < 6) return; d.on = true; bar.current!.dataset.drag = ''; bar.current!.setPointerCapture(e.pointerId); if (d.was) { d.from = .12; setView({ tuck: false, h: .12 }) } }
    d.f = Math.max(.08, Math.min(.8, d.from - dy / d.all))
    up.current!.style.flex = `0 0 ${(1 - d.f) * 100}%`
  }
  const end = () => {
    const d = drag.current; drag.current = null
    if (!d?.on) return
    delete bar.current!.dataset.drag; dragged.current = performance.now()
    if (d.f < .2) { up.current!.style.flex = flexOf(view().h, true); setView(d.was && d.f < .1 ? { layout: 'single', tuck: false, h: STEPS[0] } : { tuck: true, h: view().h < .2 ? STEPS[0] : view().h }); return }
    const best = STEPS.reduce((a, s) => Math.abs(s - d.f) < Math.abs(a - d.f) ? s : a)
    up.current!.style.flex = flexOf(best, false) // the drag wrote here: what React believes must be true again
    navigator.vibrate?.(8); setView({ tuck: false, h: best })
  }

  const both = link ? v ? `Both at verse ${v}` : 'Panes scroll together' : 'Each pane scrolls on its own', say = v ? `Verse ${v} · ` : '', size = tuck ? 'tucked away' : h < .42 ? 'one third' : h > .58 ? 'two thirds' : 'half screen'
  const shut = <button type="button" className="icb" aria-label="Close split view" onClick={close}><Icon n="close" /></button>
  return (
    <div data-split={wide ? 'side' : tuck ? 'tucked' : 'open'} className={`absolute inset-x-0 top-[calc(57px+env(safe-area-inset-top))] bottom-0 leading-[normal] ${wide ? 'grid grid-rows-[auto_minmax(0,1fr)]' : 'flex flex-col'}`} style={wide ? { gridTemplateColumns: `${w * 100}% minmax(0,1fr)` } : undefined}>
      <div ref={up} data-reader data-paged tabIndex={-1} onClick={act} onKeyDown={keys(act)} style={wide ? undefined : { flex: flexOf(h, tuck) }}
        className={`relative min-w-0 touch-pinch-zoom overflow-hidden outline-none transition-[flex-basis] duration-240 ease-out [overflow-anchor:none] has-[+[data-drag]]:transition-none ${wide ? 'col-start-1 row-span-2 row-start-1' : ''}`}>
        <div ref={E.body} className="px-[22px] pt-[14px] pb-[100vh] [&>section]:pb-[60px] split-up">
          {E.list.map(i => <Chapter key={i} i={i} sel={sel && sel[0] === i ? sel : null} flash={flash.startsWith(i + '-') ? +flash.split('-')[1] : E.flash(i)} names={false} />)}
        </div>
      </div>
      <div ref={bar} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClickCapture={e => { if (performance.now() - dragged.current < 350) { e.stopPropagation(); e.preventDefault() } }}
        className={`group relative z-2 flex-none bg-surface select-none ${wide ? 'col-start-2 row-start-1 min-w-0 pt-[4px] shadow-[-1px_0_0_var(--line)]' : 'touch-none rounded-t-[22px] shadow-[0_-6px_24px_rgba(0,0,0,.12)] data-drag:shadow-[0_-10px_34px_rgba(0,0,0,.2)]'}`}>
        {!wide && <button type="button" aria-label={`Resize the lower pane, now ${size}`} onClick={step} className="flex h-[20px] w-full cursor-grab items-center justify-center"><span aria-hidden="true" className="h-[5px] w-[40px] rounded-[3px] bg-line group-data-drag:w-[48px] group-data-drag:bg-ink2" /></button>}
        {tuck && <div className="flex items-center gap-[6px] pr-[4px] pb-[6px] pl-[14px]">
          <button type="button" aria-label={`Open ${x.title}, ${say}Tap or drag up to open`} onClick={() => setView({ tuck: false })} className="flex min-h-[48px] min-w-0 flex-1 px-[6px] py-px flex-col items-start justify-center"><span className="text-[1rem] font-bold">{x.title}</span>{' '}<span className="text-[max(11px,.78125rem)] text-muted">{say}Tap or drag up to open</span></button>
          <span className="rotate-180 text-muted"><Down size={20} /></span>{shut}
        </div>}
        <div className="flex items-center gap-[6px] pr-[4px] pb-[6px] pl-[14px]">
          <button type="button" aria-label={`Choose what shows below: ${x.title}, ${both}`} onClick={() => setSheet(true)} className="flex min-h-[44px] min-w-0 flex-1 flex-col px-[6px] py-px items-start justify-center">
            <span className="flex max-w-full items-center gap-[2px] text-[1.0625rem] font-bold"><span className="truncate">{x.title}</span><Down size={16} /></span>{' '}
            <span className="text-[.8125rem] text-muted">{both}</span>
          </button>
          <button type="button" role="switch" aria-checked={link} aria-label="Link the panes so they scroll together" onClick={() => { if (par) return toast('A parallel account scrolls on its own'); setView({ link: !link }); toast(link ? 'Panes unlinked: each scrolls on its own' : 'Panes linked: they scroll together') }}
            className={`flex min-h-[36px] items-center gap-[5px] rounded-[18px] border px-[12px] text-[.84375rem] ${link ? 'border-[color-mix(in_srgb,var(--primary)_40%,transparent)] bg-[color-mix(in_srgb,var(--primary)_12%,var(--surface))] font-semibold text-primary' : 'border-line bg-surface font-medium text-ink2'}`}>
            <Chain on={link} />{link ? 'Linked' : 'Not linked'}
          </button>{shut}
        </div>
      </div>
      <div ref={bot} role="region" aria-label={x.title} tabIndex={0} onKeyDown={e => { if (SCROLLS.test(e.key)) e.stopPropagation() }} className={`relative min-h-0 touch-pan-y overflow-x-hidden overflow-y-auto bg-surface outline-offset-[-3px] ${wide ? 'col-start-2 row-start-2 min-w-0 shadow-[-1px_0_0_var(--line)]' : 'flex-[1_1_auto]'} ${tuck ? 'hidden' : ''}`}>
        <div lang={x.lang ?? (res.startsWith('ver:') ? LANG[res.slice(4)] : undefined)} className="px-[18px] pt-[12px] pb-[80px] leading-[1.6]" style={{ fontFamily: FONTS[font] ?? FONTS.Literata, fontSize: Math.max(14, fs - 2) }}>
          <p className="mb-[8px] font-sans text-[max(11px,.75rem)] text-muted">{x.sub}</p>
          {x.empty && <p role="status" className="font-sans text-[.875rem] text-muted">{x.empty}</p>}
          {x.bad.length > 0 && <button type="button" className="btn mt-3 mb-2 bg-primary font-sans text-on-primary" onClick={() => x.bad.forEach(retry)}>Try again</button>}
          <Blocks x={x} b={b} c={c} jump={jump} />
        </div>
      </div>
      {wide && <Divider w={w} />}
      {sheet && <BelowSheet b={b} c={c} now={res} pick={res => setView({ res })} onClose={() => setSheet(false)} />}
    </div>
  )
}

// the line between the two sides: dragged, moved with the arrow keys, and back to the middle with a double tap
function Divider({ w }: { w: number }) {
  const on = useRef(false), put = (x: number) => setView({ w: Math.round(Math.max(28, Math.min(72, x)) * 10) / 1000 }), end = () => { on.current = false }
  return <div role="separator" aria-orientation="vertical" aria-label="Width of the two sides" aria-valuemin={28} aria-valuemax={72} aria-valuenow={Math.round(w * 100)} tabIndex={0} style={{ left: `calc(${w * 100}% - 9px)` }}
    onPointerDown={e => { if (e.button > 0) return; on.current = true; e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId) }}
    onPointerMove={e => { if (!on.current) return; const r = e.currentTarget.parentElement!.getBoundingClientRect(); put((e.clientX - r.left) / r.width * 100) }} onPointerUp={end} onPointerCancel={end}
    onKeyDown={e => { const k = e.key === 'ArrowLeft' ? -4 : e.key === 'ArrowRight' ? 4 : 0; if (k) { e.preventDefault(); put(w * 100 + k) } }} onDoubleClick={() => put(50)}
    className="absolute inset-y-0 z-4 w-[18px] cursor-col-resize touch-none after:absolute after:top-1/2 after:left-[6px] after:mt-[-22px] after:h-[44px] after:w-[5px] after:rounded-[3px] after:bg-control after:content-[''] hover:after:bg-ink2" />
}
const Down = ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none"><path d="m6 9 6 6 6-6" /></svg>
const Chain = ({ on }: { on: boolean }) => <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
  {on ? <><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></> : <><path d="M9 15l6-6" /><path d="M10.5 6.5l1.8-1.8a4 4 0 0 1 5.700 5.700l-1.8 1.8M13.5 17.500l-1.8 1.8a4 4 0 0 1-5.700-5.700l1.8-1.8M4 4l16 16" /></>}
</svg>
