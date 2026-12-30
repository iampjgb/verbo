import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as PE, type ReactNode } from 'react'
import { BOOKS, CHAPTERS, bookName, chapterAt, label, textFile, type Heads, type Text } from '../lib/bible'
import { isBad, retry, useData } from '../lib/data'
import { put, useStore } from '../lib/store'
import { file } from '../notes/db'
import { FONTS as FACES } from '../read/Chapter'
import { titleFile } from '../read/rows'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { CH, CW, FONTS, GAP, LIGHTS, LS, NAMES, PENS, PH, SIZES, TW, WIDTHS, box, color, key, lay, look, marks, newId, path, rub, token, type Line, type Look, type Mark, type Rec } from './core'
import { keys, prefs, read, save, setPrefs, type MbPrefs } from './db'

// Margin Bible: the chapter as a fixed page to write on, in the live app's own records. One chapter, one version, its pages in a column.
type Tool = MbPrefs['tool']
type Step = { i: number; a: Mark[]; b: Mark[] }
const TOOLS: [Tool, string, string][] = [
  ['hand', 'Move the page', 'M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7c0 4.5-2 7.5-6 7.5-3 0-4.5-1.5-6-4.5l-1.7-3.2a1.4 1.4 0 0 1 2.4-1.4L8 14'],
  ['pen', 'Pen', 'M4 20l1-4L16 5l3 3L8 19z|M14 7l3 3'],
  ['hl', 'Highlighter', 'M4 20h7|M9 15l-2-2 8-9 5 5-9 8z'],
  ['ul', 'Underline', 'M7 4v7a5 5 0 0 0 10 0V4|M5 20h14'],
  ['er', 'Eraser. Removes the part you rub', 'M5 15l8-9 6 5-7 8H8z|M12 19h8'],
]
const Ic = ({ d, z = 24 }: { d: string; z?: number }) => <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.split('|').map((x, i) => <path key={i} d={x} />)}</svg>
const ER = 9 // the eraser's reach on the page

// the size of the paper, and where the text sits on it: a margin is as wide as chosen, and never narrower than the marks already in it
function dims(rec: Rec, P: MbPrefs, mid: boolean) {
  if (mid) { const M = rec.m || 96, X1 = CW + GAP, X2 = X1 + M + GAP; return { L: 0, R: 0, M, X1, X2, x0: 18, y0: 24, W: X2 + CW + 36, H: CH + 62 } }
  let l = 0, r = 0
  rec.ink.forEach(Pg => Pg.forEach(s => { const b = box(s); if (b[0] < -GAP) l = Math.max(l, -b[0] - GAP); if (b[2] > TW + GAP) r = Math.max(r, b[2] - TW - GAP) }))
  const s = P.side, ml = P.ml ?? P.mw, mr = P.mr ?? P.mw
  const L = s !== 'right' ? Math.max(ml, l) : l > 8 ? Math.max(ml, l) : 0, R = s !== 'left' ? Math.max(mr, r) : r > 8 ? Math.max(mr, r) : 0
  const x0 = L ? L + GAP : 18
  return { L, R, M: 0, X1: 0, X2: 0, x0, y0: 24, W: x0 + TW + (R ? GAP + R : 18), H: PH + 62 }
}

export default function Margin({ back }: { back: () => void }) {
  const place = useStore('prefs'), at = useStore('place'), theme = place.theme
  const [P, setP] = useState<MbPrefs>(prefs), ver = place.ver === 'GRK' ? 'BSB' : place.ver, { b, c } = at
  const T = useData<Text>(textFile(ver, b)), H = useData<Heads>(titleFile(ver)), A = T?.[c]
  const [rec0, setRec] = useState<Rec | null>(null), [k, setK] = useState(''), [forId, setFor] = useState(''), id = `${ver}/${b}/${c}`, [bad, setBad] = useState(false), [clean, setClean] = useState(false), [panel, setPanel] = useState(false)
  const undo = useRef<Step[]>([]), redo = useRef<Step[]>([]), [, bump] = useState(0)
  const rec = rec0 && forId === id ? rec0 : null // never the last chapter's page under this chapter's name
  // a chapter keeps the margin it was written with (sd); a new choice here becomes its margin
  const pref = (o: Partial<MbPrefs>) => { const n = setPrefs(o); setP(n); const r = recRef.current; if (r && ('side' in o || 'mw' in o) && o.side !== 'mid') { const x: Rec = { ...r, sd: { s: n.side, l: n.ml ?? n.mw, r: n.mr ?? n.mw } }; recRef.current = x; setRec(x); if (marks(x)) { dirty.current = true; void flush() } } }
  const mid = k ? k.split('/')[2][0] === 'c' : P.side === 'mid'

  // the chapter: the copy with marks that was written in last, or a fresh page in the look chosen now
  const want = token({ f: 0, fs: SIZES[P.size], lh: LS }, P.side === 'mid')
  const recRef = useRef<Rec | null>(null), kRef = useRef(''), dirty = useRef(false), timer = useRef(0)
  const flush = useCallback(async () => {
    clearTimeout(timer.current); if (!dirty.current || !recRef.current || !kRef.current) return
    dirty.current = false
    try { await save(kRef.current, recRef.current) } catch { dirty.current = true; toast('Not saved. Your phone may be full.', { label: 'Try again', go: () => void flush() }) }
  }, [])
  useEffect(() => { const f = () => void flush(); addEventListener('pagehide', f); return () => { removeEventListener('pagehide', f); void flush() } }, [flush])
  useEffect(() => {
    let off = false
    void (async () => {
      await flush(); setBad(false)
      try {
        const bi = b, mine = (await keys()).filter(q => { const x = q.split('/'); return x[1] === ver && +x[3] === bi && +x[4] === c })
        let best: [string, Rec] | null = null
        for (const q of mine) { const r = await read(q); if (r && marks(r) && (!best || r.at > best[1].at)) best = [q, r] }
        if (off) return
        undo.current = []; redo.current = []
        if (best) { recRef.current = best[1]; kRef.current = best[0]; setRec(best[1]); setK(best[0]); setFor(`${ver}/${bi}/${c}`); return }
        const hf = titleFile(ver)
        if (!A || (hf && !H && !isBad(hf))) { recRef.current = null; kRef.current = ''; setRec(null); setK(''); return } // the headings too, so the page is laid out once
        const tk = want, L = look(tk), heads: Record<number, string[]> = {}
        for (const [v, t, z] of H?.[BOOKS[b][0]]?.[c] ?? []) if (!z) (heads[v] ??= []).push(t)
        const lines = lay(`${bookName(b, ver)} ${c}`, A, heads, L, L.mid)
        const r: Rec = { v: 1, sd: { s: P.side, l: P.ml ?? P.mw, r: P.mr ?? P.mw }, ...(L.mid ? { m: 96 } : {}), lines, ink: lines.map(() => []), bl: lines.map(() => 0), gone: {}, at: 0 }
        recRef.current = r; kRef.current = key(ver, tk, b, c); setRec(r); setK(kRef.current); setFor(`${ver}/${b}/${c}`)
      } catch { if (!off) setBad(true) }
    })()
    return () => { off = true }
  }, [ver, b, c, A, H, want, flush]) // eslint-disable-line react-hooks/exhaustive-deps

  const change = (i: number, a: Mark[], z: Mark[]) => {
    const r = recRef.current; if (!r) return
    const now = new Set(z.map(s => s.i)), gone = { ...r.gone }; a.forEach(s => { if (!now.has(s.i)) gone[s.i] = 1 }); z.forEach(s => { delete gone[s.i] })
    const n: Rec = { ...r, gone, ink: r.ink.map((Pg, j) => j === i ? z : Pg), sd: { s: P.side, l: P.ml ?? P.mw, r: P.mr ?? P.mw } }
    recRef.current = n; setRec(n); dirty.current = true; clearTimeout(timer.current); timer.current = window.setTimeout(() => void flush(), 450)
  }
  const did = (s: Step) => { undo.current.push(s); redo.current = []; bump(x => x + 1) }
  const stepBack = (d: -1 | 1) => { const F = d < 0 ? undo.current : redo.current, To = d < 0 ? redo.current : undo.current, x = F.pop(); if (!x) return; To.push(x); change(x.i, d < 0 ? x.b : x.a, d < 0 ? x.a : x.b); setClean(false); bump(v => v + 1) }

  // the size on the screen
  const view = useRef<HTMLDivElement>(null), [vw, setVw] = useState(390)
  useLayoutEffect(() => { const v = view.current; if (!v) return; const o = new ResizeObserver(() => setVw(v.clientWidth)); o.observe(v); setVw(v.clientWidth); return () => o.disconnect() }, [])
  // a chapter opens with the margin it was written with
  const S = useMemo(() => rec?.sd && !mid ? { ...P, side: rec.sd.s, ml: rec.sd.l, mr: rec.sd.r } : P, [rec, P, mid]), L = look(k ? k.split('/')[2] : want)
  const D = useMemo(() => rec ? dims(rec, S, mid) : null, [rec, S, mid]), wide = vw >= 760, K = D ? Math.min(wide ? 1.75 : 1.6, (vw - (wide ? 40 : 16)) / D.W) : 1

  const go = (d: -1 | 1) => { const i = chapterAt(b, c) + d, x = CHAPTERS[i]; if (!x) return; void flush(); put('place', { b: x.b, c: x.c, v: 1 }); view.current?.scrollTo({ top: 0 }) }
  const prev = CHAPTERS[chapterAt(b, c) - 1], next = CHAPTERS[chapterAt(b, c) + 1]
  const tool = P.tool, wait = !rec && (bad || !A)
  const failed = !A && isBad(textFile(ver, b))

  return (
    <div role="dialog" aria-label="Margin Bible" className="fixed inset-0 z-70 overflow-hidden bg-[color-mix(in_srgb,var(--ink)_9%,var(--bg))] font-sans text-ink select-none">
      <div className="absolute inset-x-0 top-0 z-3 flex h-[calc(56px+env(safe-area-inset-top))] items-center gap-[6px] bg-surface pt-[env(safe-area-inset-top)] pr-[10px] pl-[4px] shadow-[0_1px_8px_rgba(0,0,0,.08)]">
        <button type="button" aria-label="Close Margin Bible" onClick={() => { void flush(); back() }} className="grid h-[44px] w-[44px] flex-none place-items-center rounded-[12px]"><Ic d="m15 6-6 6 6 6" z={22} /></button>
        <button type="button" onClick={() => setPanel(true)} aria-label={`${bookName(b, ver)} ${c}, ${ver}. Page and margins`} className="flex h-[44px] min-w-0 items-center gap-[5px] rounded-[22px] bg-chip px-[14px] font-serif text-[1rem] font-semibold whitespace-nowrap"><span className="min-w-0 overflow-hidden text-ellipsis">{bookName(b, ver)} {c}</span><b className="flex-none font-semibold">· {ver}</b></button>
        <span className="flex-1" />
        <div role="group" aria-label="View" className="flex flex-none rounded-[22px] bg-chip p-[3px]">
          {([['Clean', true], ['Marked', false]] as const).map(([t, v]) => <button key={t} type="button" aria-pressed={clean === v} onClick={() => setClean(v)} className={`min-h-[38px] rounded-[19px] px-[12px] text-[.84375rem] font-semibold ${clean === v ? 'bg-raised text-ink shadow-1' : 'text-muted'}`}>{t}</button>)}
        </div>
      </div>

      <div ref={view} tabIndex={0} role="region" aria-label="Page" className={`absolute inset-x-0 top-[calc(56px+env(safe-area-inset-top))] bottom-0 overflow-auto overscroll-contain outline-none ${tool === 'hand' ? 'touch-pan-x touch-pan-y' : 'touch-none'}`}>
        {wait ? <div role="status" className="flex flex-col items-center gap-[14px] px-[24px] pt-[60px] text-center text-[.9375rem] text-muted">
          {bad ? 'Your marks could not be read, so this page is not open for writing. Close Margin Bible and try again.' : failed ? <>This chapter is not on this phone yet. Connect to the internet and try again.<button type="button" className="btn bg-surface text-ink shadow-1" onClick={() => retry(textFile(ver, b))}>Try again</button></> : 'Opening the chapter…'}
        </div> : rec && D && <div className={`mx-auto grid w-max min-w-full justify-center ${wide ? 'gap-[18px] px-[20px] pt-[18px] pb-[60px]' : 'gap-[12px] px-[8px] pt-[10px] pb-[120px]'}`}>
          {rec.lines.map((lines, i) => <Page key={i} i={i} n={rec.bl.slice(0, i + 1).filter(z => !z).length} lines={lines} ink={rec.ink[i]} blank={!!rec.bl[i]} all={rec.lines.length} D={D} K={K} P={P} L={L} mid={mid} ver={ver} b={b} c={c} A={A} theme={theme} clean={clean} tool={tool}
            done={(a, z) => { did({ i, a, b: z }); change(i, a, z); setClean(false) }} />)}
          <nav aria-label="Chapters" className="col-span-full flex flex-wrap justify-center gap-[10px] py-[10px]">
            {prev && <button type="button" className="btn min-h-[48px] bg-surface px-[20px] text-ink shadow-1" onClick={() => go(-1)}>Back to {bookName(prev.b, ver)} {prev.c}</button>}
            {next && <button type="button" className="btn min-h-[48px] bg-surface px-[20px] text-ink shadow-1" onClick={() => go(1)}>Next: {bookName(next.b, ver)} {next.c}</button>}
          </nav>
        </div>}
      </div>

      <Bar P={P} pref={pref} can={[undo.current.length > 0, redo.current.length > 0]} step={stepBack} wide={wide} />
      {panel && <Options P={P} pref={pref} locked={!!rec && marks(rec) > 0} mid={mid} onClose={() => setPanel(false)} />}
    </div>
  )
}

// ---- one page: the words as they were laid out, the marks over and under them, and the pen
function Page({ i, n, lines, ink, blank, all, D, K, P, L, mid, ver, b, c, A, theme, clean, tool, done }: {
  i: number; n: number; lines: Line[]; ink: Mark[]; blank: boolean; all: number; D: ReturnType<typeof dims>; K: number; P: MbPrefs; L: Look; mid: boolean; ver: string; b: number; c: number; A?: string[]; theme: string; clean: boolean; tool: Tool; done: (a: Mark[], z: Mark[]) => void
}) {
  const [live, setLive] = useState<Mark | null>(null), [rubbed, setRubbed] = useState<Mark[] | null>(null), [eye, setEye] = useState<[number, number] | null>(null)
  const ref = useRef<HTMLDivElement>(null), drag = useRef<{ id: number; s?: Mark; was?: Mark[]; now?: Mark[] } | null>(null)
  const at = (e: PE) => { const r = ref.current!.getBoundingClientRect(); return [+((e.clientX - r.left) / K - D.x0).toFixed(2), +((e.clientY - r.top) / K - D.y0).toFixed(2)] }
  const pens = P.col, wi = P.wi
  const down = (e: PE<HTMLDivElement>) => {
    if (tool === 'hand' || blank || e.button > 0 || drag.current) return
    e.preventDefault(); ref.current!.setPointerCapture(e.pointerId)
    const [x, y] = at(e)
    if (tool === 'er') { drag.current = { id: e.pointerId, was: ink, now: ink }; setEye([x, y]); erase(x, y); return }
    const t = tool, w = WIDTHS[t][wi[t]], q = e.pointerType === 'pen' && e.pressure > 0 && e.pressure < 1
    const s: Mark = { i: newId(), t, c: pens[t], w, p: q ? [x, y, +e.pressure.toFixed(2)] : [x, y] }; if (q) s.q = 1; if (t === 'hl') s.b = 1
    drag.current = { id: e.pointerId, s }; setLive({ ...s })
  }
  const erase = (x: number, y: number) => {
    const d = drag.current!; let changed = false; const out: Mark[] = []
    for (const s of d.now!) { const r = rub(s, x, y, ER); if (r) { changed = true; out.push(...r) } else out.push(s) }
    if (changed) { d.now = out; setRubbed(out) }
  }
  const move = (e: PE<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return
    const evs = (e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]) as PointerEvent[]
    for (const ev of evs.length ? evs : [e.nativeEvent]) {
      const r = ref.current!.getBoundingClientRect(), x = +((ev.clientX - r.left) / K - D.x0).toFixed(2), y = +((ev.clientY - r.top) / K - D.y0).toFixed(2)
      if (tool === 'er') { setEye([x, y]); erase(x, y); continue }
      const s = d.s!, k = s.q ? 3 : 2, lx = s.p[s.p.length - k], ly = s.p[s.p.length - k + 1]
      if (Math.hypot(x - lx, y - ly) < .8 / Math.min(1, K)) continue
      s.p.push(x, y); if (s.q) s.p.push(+(ev.pressure || .5).toFixed(2))
    }
    if (d.s) setLive({ ...d.s, p: d.s.p.slice() })
  }
  const up = (e: PE<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return
    drag.current = null; setEye(null)
    if (d.s) { setLive(null); done(ink, [...ink, d.s]) }
    else { setRubbed(null); if (d.now !== d.was) done(d.was!, d.now!) }
  }
  const shownInk = rubbed ?? ink, list = clean ? [] : live ? [...shownInk, live] : shownInk
  const under = list.filter(s => s.t === 'hl'), over = list.filter(s => s.t !== 'hl' && s.t !== 'tx' && s.t !== 'md'), boxes = list.filter(s => s.t === 'tx' || s.t === 'md')
  const paint = (s: Mark) => { const col = color(s, theme), fill = !!s.q && !s.k; return <path key={s.i} d={path(s)} fill={fill ? col : 'none'} stroke={fill ? 'none' : col} strokeWidth={s.w} strokeLinecap={s.b ? 'butt' : 'round'} strokeLinejoin="round" /> }
  const label0 = `${bookName(b, ver)} ${c}${blank ? `, blank page after page ${n}` : `, page ${n}`}`
  const svg = (L: Mark[]) => <svg aria-hidden="true" width={D.W} height={D.H} className="absolute top-0 left-0 overflow-visible"><g transform={`translate(${D.x0} ${D.y0})`}>{L.map(paint)}</g></svg>
  const paper = P.paper, lineH = Math.round(L.fs * L.lh / 100)
  const ruled = paper === 'lines' ? { backgroundImage: `repeating-linear-gradient(transparent 0 ${lineH - 1}px, color-mix(in srgb, var(--ink) 13%, transparent) ${lineH - 1}px ${lineH}px)` } : paper === 'dots' ? { backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--ink) 26%, transparent) .8px, transparent 1.1px)', backgroundSize: `${+(lineH * .6).toFixed(1)}px ${+(lineH * .6).toFixed(1)}px` } : undefined
  return (
    <section aria-label={label0} data-page={i} data-w={D.W} data-x0={D.x0} className="relative overflow-hidden rounded-[4px] bg-surface shadow-[0_2px_14px_rgba(0,0,0,.15)]" style={{ width: D.W * K, height: D.H * K }}>
      <div ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className={`absolute top-0 left-0 origin-top-left ${tool === 'hand' ? 'cursor-grab' : tool === 'er' ? 'cursor-none' : 'cursor-crosshair'}`} style={{ width: D.W, height: D.H, transform: `scale(${K})` }}>
        {!blank && !clean && (mid ? [<i key="m" aria-hidden="true" className="absolute inset-y-0" style={{ left: D.x0 + D.X1, width: D.M, ...ruled }} />] : [D.L ? <i key="l" aria-hidden="true" className="absolute inset-y-0 left-0" style={{ width: D.L, ...ruled }} /> : null, D.R ? <i key="r" aria-hidden="true" className="absolute inset-y-0" style={{ left: D.x0 + TW + GAP, width: D.R, ...ruled }} /> : null])}
        {blank && <i aria-hidden="true" className="absolute inset-0" style={ruled} />}
        {svg(under)}
        <div aria-hidden={blank ? 'true' : undefined} className="pointer-events-none absolute" style={{ left: D.x0, top: D.y0, width: mid ? D.X2 + CW : TW }}>
          <Words lines={lines} D={D} L={L} ver={ver} A={A} />
        </div>
        {svg(over)}
        {boxes.map(s => <Boxed key={s.i} s={s} D={D} theme={theme} />)}
        {all > 1 && !blank && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[9px] text-center text-[max(11px,.6875rem)] font-medium text-muted">{n}</div>}
        {blank && <div className="absolute inset-x-0 top-[6px] text-center text-[.75rem] font-semibold text-muted">Blank page, after page {n}</div>}
        {eye && <i aria-hidden="true" className="pointer-events-none absolute rounded-full bg-[color-mix(in_srgb,var(--ink)_12%,transparent)] ring-1 ring-muted" style={{ left: D.x0 + eye[0] - ER, top: D.y0 + eye[1] - ER, width: ER * 2, height: ER * 2 }} />}
      </div>
    </section>
  )
}

// the words: every line where it was laid out, never broken again. The size comes from the page's own look
function Words({ lines, D, L, ver, A }: { lines: Line[]; D: ReturnType<typeof dims>; L: Look; ver: string; A?: string[] }) {
  const mid = L.mid
  return <div style={{ fontSize: L.fs, fontFamily: FACES[FONTS[L.f]] ?? FACES.Literata, fontKerning: 'none', fontVariantLigatures: 'none', fontFeatureSettings: '"kern" 0, "liga" 0, "calt" 0', fontOpticalSizing: 'none', textRendering: 'geometricPrecision' }}>
    {lines.map((l, j) => <div key={j} className={`absolute left-0 whitespace-pre ${l.k === 't' ? `font-semibold ${mid ? 'text-[1.25em]' : 'text-[1.5em]'}` : l.k === 'h' ? 'font-sans text-[.84em] font-semibold' : 'font-normal'}`} style={{ top: l.y, left: l.r ? D.X2 : 0, height: l.h, lineHeight: l.h + 'px' }}>
      {l.n ? <sup className="relative mr-[.355em] align-[.42em] font-sans text-[.62em] leading-none font-semibold text-muted">{A && label(ver, A, l.n - 1).length > String(l.n).length ? <><span className="invisible">{l.n}</span><span className="absolute top-0 right-0 leading-normal whitespace-nowrap">{label(ver, A, l.n - 1)}</span></> : l.n}</sup> : null}{l.s}
    </div>)}
  </div>
}

// a typed note, a picture, a voice note or a file, as the live app placed it. They are shown here; making new ones is still only in the live app
function Boxed({ s, D, theme }: { s: Mark; D: ReturnType<typeof dims>; theme: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => { if (s.t !== 'md' || s.d !== 'img' || !s.f) return; let u = '', off = false; void file(s.f).then(x => { if (off || !(x instanceof Blob)) return; u = URL.createObjectURL(x); setUrl(u) }).catch(() => {}); return () => { off = true; if (u) URL.revokeObjectURL(u) } }, [s.t, s.d, s.f])
  const st = { left: D.x0 + s.p[0], top: D.y0 + s.p[1], width: s.u, transform: s.a ? `rotate(${s.a}deg)` : undefined, transformOrigin: '0 0' }
  if (s.t === 'tx') return <div className="pointer-events-none absolute whitespace-pre-wrap" style={{ ...st, fontSize: s.w, lineHeight: 1.34, color: s.e ? undefined : color({ t: 'pen', c: s.c }, theme) }}>{s.m}</div>
  const kind = s.d === 'img' ? 'Picture' : s.d === 'aud' ? 'Voice note' : 'File'
  return <figure className="pointer-events-none absolute m-0" style={st}>
    {url ? <img src={url} alt={s.m || kind} className="block rounded-[6px]" style={{ width: s.u, height: s.h }} /> : <div className="flex items-center justify-center rounded-[8px] bg-chip px-[8px] text-center text-[12px] font-semibold text-muted" style={{ height: s.h }}>{kind}{s.m ? `: ${s.m}` : ''}</div>}
    {s.cp && <figcaption className="pt-[4px] text-[11.5px] leading-[15.4px] text-ink2">{s.cp}</figcaption>}
  </figure>
}

// ---- the writing tools, on a dark bar at the bottom, or at the side on a wide screen
function Bar({ P, pref, can, step, wide }: { P: MbPrefs; pref: (o: Partial<MbPrefs>) => void; can: [boolean, boolean]; step: (d: -1 | 1) => void; wide: boolean }) {
  const t = P.tool, inks = t === 'hl' ? LIGHTS : t === 'pen' || t === 'ul' ? PENS : null
  const tb = (on: boolean) => `relative grid h-[48px] min-w-0 flex-[1_1_44px] place-items-center rounded-[15px] ${wide ? 'w-[48px] flex-none' : 'max-w-[52px]'} ${on ? 'bg-[color-mix(in_srgb,var(--on-bar)_16%,var(--bar))]' : ''} disabled:opacity-30`
  return (
    <div className={`absolute z-4 flex flex-col items-stretch gap-[6px] ${wide ? 'top-[calc(74px+env(safe-area-inset-top))] left-[16px]' : 'inset-x-[10px] bottom-[calc(12px+env(safe-area-inset-bottom))] mx-auto max-w-[480px]'}`}>
      {inks && <div role="group" aria-label="Color and thickness" className={`flex flex-wrap items-center justify-center gap-[4px] rounded-[22px] bg-bar px-[8px] py-[4px] text-on-bar shadow-[0_6px_22px_rgba(0,0,0,.2)] ${wide ? 'w-[62px] flex-col' : ''}`}>
        {inks.map(c => { const k = t as 'pen' | 'hl' | 'ul', me = P.col[k] === c; return <button key={c} type="button" aria-label={NAMES[c]} aria-pressed={me} onClick={() => pref({ col: { ...P.col, [k]: c } })} className="grid h-[40px] w-[36px] place-items-center"><i className={`block h-[22px] w-[22px] rounded-full ${me ? 'ring-2 ring-on-bar ring-offset-2 ring-offset-bar' : ''}`} style={{ background: `var(--mb-${k === 'hl' ? 'hl' : 'pen'}-${c})` }} /></button> })}
        {([0, 1, 2] as const).map(w => { const k = t as 'pen' | 'hl' | 'ul', me = P.wi[k] === w; return <button key={w} type="button" aria-label={['Fine', 'Medium', 'Bold'][w]} aria-pressed={me} onClick={() => pref({ wi: { ...P.wi, [k]: w } })} className={`grid h-[40px] w-[36px] place-items-center rounded-[12px] ${me ? 'bg-[color-mix(in_srgb,var(--on-bar)_16%,var(--bar))]' : ''}`}><i className="block rounded-full bg-on-bar" style={{ width: 18, height: [2, 4, 7][w] }} /></button> })}
      </div>}
      <div role="toolbar" aria-label="Writing tools" className={`flex items-center justify-between rounded-[24px] bg-bar p-[7px] text-on-bar shadow-[0_6px_22px_rgba(0,0,0,.2)] ${wide ? 'w-[62px] flex-col gap-[2px]' : 'min-h-[62px]'}`}>
        {TOOLS.map(([k, name, d]) => <button key={k} type="button" aria-label={name} aria-pressed={t === k} onClick={() => pref({ tool: k })} className={tb(t === k)}><Ic d={d} /></button>)}
        <button type="button" aria-label="Undo" disabled={!can[0]} onClick={() => step(-1)} className={tb(false)}><Ic d="M9 14 4 9l5-5|M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></button>
        <button type="button" aria-label="Redo" disabled={!can[1]} onClick={() => step(1)} className={tb(false)}><Ic d="M15 14l5-5-5-5|M20 9H9.5a5.5 5.5 0 0 0 0 11H13" /></button>
      </div>
    </div>
  )
}

// ---- where the margin is, the paper, and the size of the words
function Options({ P, pref, locked, mid, onClose }: { P: MbPrefs; pref: (o: Partial<MbPrefs>) => void; locked: boolean; mid: boolean; onClose: () => void }) {
  const Row = ({ name, children }: { name: string; children: ReactNode }) => <section className="pt-[14px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">{name}</h3><div role="group" aria-label={name} className="flex gap-[8px]">{children}</div></section>
  const Pick = ({ on, go, children }: { on: boolean; go: () => void; children: ReactNode }) => <button type="button" aria-pressed={on} onClick={go} className={`flex min-h-[44px] flex-1 items-center justify-center rounded-[14px] px-[8px] text-[.875rem] font-semibold ${on ? 'bg-primary text-on-primary' : 'bg-chip text-ink'}`}>{children}</button>
  const sides = ([['left', 'Left'], ['right', 'Right'], ['both', 'Both'], ['mid', 'Center']] as const).filter(x => !locked || (x[0] === 'mid') === mid)
  return (
    <Sheet title="Page and margins" onClose={onClose}>
      <p className="text-[.875rem] leading-[1.45] text-muted">Your own copy to write in. The page never moves, so your marks stay on the words.</p>
      <Row name="Where is the margin?">{sides.map(([k, t]) => <Pick key={k} on={P.side === k || (mid && k === 'mid')} go={() => pref({ side: k })}>{t}</Pick>)}</Row>
      {locked && <p className="pt-[8px] text-[.8125rem] text-muted">{mid ? 'You wrote in this chapter, so its margin stays in the center.' : 'You wrote in this chapter, so the center margin is not here. It would move the words.'}</p>}
      {!mid && <section className="pt-[14px]"><h3 className="mb-[8px] text-[.8125rem] font-semibold text-muted">Margin width</h3><input type="range" aria-label="Margin width" min={60} max={330} step={2} value={P.mw} onChange={e => pref({ mw: +e.target.value, ml: undefined, mr: undefined })} className="w-full accent-primary" /></section>}
      <Row name="Paper in the margin">{([['plain', 'Plain'], ['lines', 'Lines'], ['dots', 'Dots']] as const).map(([k, t]) => <Pick key={k} on={P.paper === k} go={() => pref({ paper: k })}>{t}</Pick>)}</Row>
      {!locked && <Row name="Size of the words">{([['s', 'Small'], ['m', 'Medium'], ['l', 'Large']] as const).map(([k, t]) => <Pick key={k} on={P.size === k} go={() => pref({ size: k })}>{t}</Pick>)}</Row>}
      {locked && <p className="pt-[14px] text-[.8125rem] text-muted">The words keep the size they had when you first wrote here.</p>}
    </Sheet>
  )
}
