import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { VERSIONS, bookName, label, verses as textOf } from '../lib/bible'
import { push } from '../lib/nav'
import { useStore } from '../lib/store'
import { file } from '../notes/db'
import { FONTS as FACES } from '../read/Chapter'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { FONTS, GAP, TW, box, color, look, path, type Line, type Mark, type Rec } from './core'
import { prefs, read, remove, unremove, type MbPrefs } from './db'
import { useGrain } from './grain'
import { useChapter, where } from './pins'
import { around, kinds, name, sum, title as mbTitle, verses, type Group, type Item } from './sum'

// A small picture of a part of a Margin Bible page, drawn from its record, as the live app's mbMini does: for the drawer "Your margin" and the Journal's Margins.
// It is read when it comes near the screen. Nothing on it can be touched.

// the size of the paper and where the text sits on it. The same as the Margin Bible's page (Margin.tsx)
function dims(rec: Rec, P: MbPrefs, mid: boolean) {
  if (mid) { const M = rec.m || 96, X1 = 180 + GAP, X2 = X1 + M + GAP; return { L: 0, R: 0, M, X1, X2, x0: 18, y0: 24, W: X2 + 180 + 36, H: 880 + 62 } }
  let l = 0, r = 0
  rec.ink.forEach(Pg => Pg.forEach(s => { const b = box(s); if (b[0] < -GAP) l = Math.max(l, -b[0] - GAP); if (b[2] > TW + GAP) r = Math.max(r, b[2] - TW - GAP) }))
  const s = P.side, ml = P.ml ?? P.mw, mr = P.mr ?? P.mw
  const L = s !== 'right' ? Math.max(ml, l) : l > 8 ? Math.max(ml, l) : 0, R = s !== 'left' ? Math.max(mr, r) : r > 8 ? Math.max(mr, r) : 0
  const x0 = L ? L + GAP : 18
  return { L, R, M: 0, X1: 0, X2: 0, x0, y0: 24, W: x0 + TW + (R ? GAP + R : 18), H: 660 + 62 }
}
type Dims = ReturnType<typeof dims>

// at: the page (i) and the height on it (a) shown at the top of the picture
export function Picture({ k, at }: { k: string; at: { i: number; a: number } }) {
  const el = useRef<HTMLDivElement>(null), [rec, setRec] = useState<Rec | null>(null), [size, setSize] = useState<[number, number]>([0, 0]), theme = useStore('prefs').theme
  useEffect(() => {
    const e = el.current!; let off = false
    const go = () => { void read(k).then(r => { if (!off && r?.lines[at.i]) setRec(r) }, () => {}) }
    if (!('IntersectionObserver' in window)) { go(); return () => { off = true } }
    const io = new IntersectionObserver(E => { if (E.some(x => x.isIntersecting)) { io.disconnect(); go() } }, { rootMargin: '200px' })
    io.observe(e); return () => { off = true; io.disconnect() }
  }, [k, at.i])
  useLayoutEffect(() => { const e = el.current!, f = () => setSize([e.clientWidth, e.clientHeight]); f(); const o = new ResizeObserver(f); o.observe(e); return () => o.disconnect() }, [])
  const x = k.split('/'), mid = x[2][0] === 'c', L = look(x[2])
  const P = useMemo(() => { const q = prefs(), z = rec?.sd; const o = { ...q, ...(z ? { side: z.s, ml: z.l, mr: z.r } : {}) }; o.side = mid ? 'mid' : o.side === 'mid' ? 'right' : o.side; return o }, [rec, mid])
  const D = rec ? dims(rec, P, mid) : null, K = D && size[0] ? size[0] / D.W : 0
  return (
    <div ref={el} aria-hidden="true" className="pointer-events-none relative h-full w-full overflow-hidden bg-surface">
      {rec && D && K > 0 && <div className="absolute top-0 left-0 origin-top-left" style={{ width: D.W, height: D.H, transform: `translateY(${-Math.max(0, Math.min(D.H - (size[1] || (D.H * K)) / K, at.a + D.y0)) * K}px) scale(${K})` }}>
        <Page rec={rec} i={at.i} D={D} P={P} L={L} mid={mid} ver={x[1]} b={+x[3]} c={+x[4]} theme={theme} />
      </div>}
    </div>
  )
}

function Page({ rec, i, D, P, L, mid, ver, b, c, theme }: { rec: Rec; i: number; D: Dims; P: MbPrefs; L: ReturnType<typeof look>; mid: boolean; ver: string; b: number; c: number; theme: string }) {
  const ink = rec.ink[i] ?? [], lines = rec.lines[i], bl = rec.bl[i], lineH = Math.round(L.fs * L.lh / 100)
  const ruled = (paper: string) => paper === 'lines' ? { backgroundImage: `repeating-linear-gradient(transparent 0 ${lineH - 1}px, color-mix(in srgb, var(--ink) 13%, transparent) ${lineH - 1}px ${lineH}px)` } : paper === 'dots' ? { backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--ink) 26%, transparent) .8px, transparent 1.1px)', backgroundSize: `${+(lineH * .6).toFixed(1)}px ${+(lineH * .6).toFixed(1)}px` } : undefined
  const G = useGrain(ink, s => color(s, theme))
  const paint = (s: Mark) => { const col0 = color(s, theme), col = s.g ? G.url(col0) : col0, fill = !!s.q && !s.k; return <path key={s.i} d={path(s)} fill={fill ? col : 'none'} stroke={fill ? 'none' : col} strokeWidth={s.w} strokeLinecap={s.b ? 'butt' : 'round'} strokeLinejoin="round" /> }
  const svg = (M: Mark[]) => <svg width={D.W} height={D.H} className="absolute top-0 left-0 overflow-visible">{G.defs}<g transform={`translate(${D.x0} ${D.y0})`}>{M.map(paint)}</g></svg>
  const A = textOf(ver, b, c) // only when the chapter is loaded already: then a verse joined to the next shows its own number, as on the page
  return <>
    {bl ? <i className="absolute inset-0" style={ruled(bl.p)} /> : mid ? <i className="absolute inset-y-0" style={{ left: D.x0 + D.X1, width: D.M, ...ruled(P.paper) }} />
      : <>{D.L > 0 && <i className="absolute inset-y-0 left-0" style={{ width: D.L, ...ruled(P.paper) }} />}{D.R > 0 && <i className="absolute inset-y-0" style={{ left: D.x0 + TW + GAP, width: D.R, ...ruled(P.paper) }} />}</>}
    {svg(ink.filter(s => s.t === 'hl'))}
    {lines && <div className="absolute" style={{ left: D.x0, top: D.y0, fontSize: L.fs, fontFamily: FACES[FONTS[L.f]] ?? FACES.Literata, fontKerning: 'none', fontVariantLigatures: 'none', fontFeatureSettings: '"kern" 0, "liga" 0, "calt" 0' }}>
      {lines.map((l: Line, j) => <div key={j} className={`absolute left-0 whitespace-pre text-ink ${l.k === 't' ? `font-semibold ${mid ? 'text-[1.25em]' : 'text-[1.5em]'}` : l.k === 'h' ? 'font-sans text-[.84em] font-semibold' : 'font-normal'}`} style={{ top: l.y, left: l.r ? D.X2 : 0, height: l.h, lineHeight: l.h + 'px' }}>
        {l.n ? <sup className="relative mr-[.355em] align-[.42em] font-sans text-[.62em] leading-none font-semibold text-muted">{A ? label(ver, A, l.n - 1) : l.n}</sup> : null}{l.s}
      </div>)}
    </div>}
    {svg(ink.filter(s => s.t !== 'hl' && s.t !== 'tx' && s.t !== 'md'))}
    {ink.filter(s => s.t === 'tx' || s.t === 'md').map(s => <Boxed key={s.i} s={s} D={D} theme={theme} />)}
  </>
}

// a typed note, a picture, a voice note or a file
function Boxed({ s, D, theme }: { s: Mark; D: Dims; theme: string }) {
  const [url, setUrl] = useState('')
  useEffect(() => { if (s.t !== 'md' || s.d !== 'img' || !s.f) return; let u = '', off = false; void file(s.f).then(x => { if (off || !(x instanceof Blob)) return; u = URL.createObjectURL(x); setUrl(u) }).catch(() => {}); return () => { off = true; if (u) URL.revokeObjectURL(u) } }, [s.t, s.d, s.f])
  const st = { left: D.x0 + s.p[0], top: D.y0 + s.p[1], width: s.u, transform: s.a ? `rotate(${s.a}deg)` : undefined, transformOrigin: '0 0' }
  if (s.t === 'tx') return <div className="absolute whitespace-pre-wrap" style={{ ...st, fontSize: s.w, lineHeight: 1.34, color: s.e ? undefined : color({ t: 'pen', c: s.c }, theme) }}>{s.m}</div>
  const kind = s.d === 'img' ? 'Picture' : s.d === 'aud' ? 'Voice note' : 'File'
  return <div className="absolute" style={st}>
    {url ? <img src={url} alt="" className="block rounded-[6px]" style={{ width: s.u, height: s.h }} /> : <div className="flex items-center justify-center rounded-[8px] bg-chip px-[8px] text-center text-[12px] font-semibold text-muted" style={{ height: s.h }}>{kind}{s.m ? `: ${s.m}` : ''}</div>}
    {s.cp && <div className="pt-[4px] text-[11.5px] leading-[15.4px] text-ink2">{s.cp}</div>}
  </div>
}

// ---- the drawer of a pencil in Read: the part of each copy of the chapter near the verse, and a way into the Margin Bible
export function PinSheet({ b, c, v, onClose }: { b: number; c: number; v: number; onClose: () => void }) {
  const { ver } = useStore('prefs'), L = useChapter(b, c), T = (L ?? []).filter(o => o.vs[v])
  return (
    <Sheet title={`Your margin, ${bookName(b, ver)} ${c}:${v}`} onClose={onClose}>
      {!T.length && <p className="text-muted">Getting your page…</p>}
      {T.map(o => {
        const q = around(o, v), lab = T.length > 1 || o.key.split('/')[1] !== ver
        return <div key={o.key}>
          {lab && <p className="mt-[4px] mb-[8px] text-[.875rem] text-muted">{name(o.key)}</p>}
          <div className="overflow-hidden rounded-[16px] bg-surface shadow-[inset_0_0_0_1px_var(--line),0_1px_8px_rgba(0,0,0,.08)]" style={{ height: q.h }}><Picture key={o.key + o.at} k={o.key} at={q.at} /></div>
          <button type="button" className="btn mt-[14px] mb-[18px] min-h-[50px] w-full justify-center bg-primary text-on-primary" onClick={() => { onClose(); push(where(o.key, q.z)) }}>Open in Margin Bible</button>
        </div>
      })}
    </Sheet>
  )
}

// ---- the Journal's Margins: a card for each chapter in a version, its older copies under it, and filters by version, book and chapter
const ago = (t: number) => {
  if (!t) return ''
  const d = new Date(t), now = new Date(), df = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()) / 864e5)
  return df <= 0 ? 'today' : df === 1 ? 'yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' })
}
const Down = ({ z = 14 }: { z?: number }) => <svg width={z} height={z} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none transition-transform duration-160 group-aria-expanded:rotate-180"><path d="m6 9 6 6 6-6" /></svg>
export type Filter = { v: string; b: string; c: string }
// the filters above the list: only what was written in, each with its number. Returns the list they leave
export function filtered(L: Group[], f: Filter) {
  const cnt = (A: Group[], k: 'vr' | 'bi' | 'cn') => { const m: Record<string, number> = {}; A.forEach(x => { const q = String(x[k]); m[q] = (m[q] || 0) + 1 }); return m }
  const V = cnt(L, 'vr'), v = V[f.v] ? f.v : '', A = v ? L.filter(x => x.vr === v) : L, B = cnt(A, 'bi'), b = f.b !== '' && B[f.b] ? String(f.b) : '', C1 = b ? A.filter(x => x.bi === +b) : [], C = cnt(C1, 'cn'), c = b && C[f.c] ? String(f.c) : ''
  return { V, B, C, v, b, c, list: c ? C1.filter(x => x.cn === +c) : b ? C1 : A }
}
export function Margins({ groups, q, f, setF }: { groups: Group[]; q: string; f: Filter; setF: (f: Filter) => void }) {
  const { ver } = useStore('prefs'), [open, setOpen] = useState(''), [max, setMax] = useState(50)
  // taking a margin out: asked first, then it goes to Recently deleted for 30 days, with Undo (the live app's mbAsk, mbRemove, mbBack)
  const [ask, setAsk] = useState<{ id: string; t: string; one: boolean } | null>(null)
  const nameOf = (id: string) => { const q = id.split('/'), one = q[0] === 'mb'; return one ? mbTitle(q[1], q[3], q[4], b => bookName(b, ver)) : mbTitle(q[0], q[1], q[2], b => bookName(b, ver)) }
  const back = (id: string) => void unremove(id).then(ok => toast(ok ? 'Margin restored' : 'Could not bring it back. Your phone may be full.'), () => toast('Could not bring it back. Your phone may be full.'))
  const take = (id: string) => { const t = nameOf(id); setAsk(null); void remove(id, t, (r, k) => { const o = sum(r, k); return [verses(o), kinds(o.k), o.tx].filter(Boolean).join('. ') }).then(e => { if (!e) { toast('There is nothing to remove'); return } toast('Removed the margin from ' + t, { label: 'Undo', go: () => back(e.id) }) }, () => toast('Not removed. Please try again.')) }
  const F = filtered(groups, f), num = (o: Record<string, number>) => Object.keys(o).map(Number).sort((x, y) => x - y), nm = (i: number) => bookName(i, ver)
  const w = q.toLowerCase(), list = F.list.filter(x => !w || `${x.title} ${x.body}`.toLowerCase().includes(w))
  const pick = (k: keyof Filter, v: string) => { setF(k === 'v' ? { ...f, v } : k === 'b' ? { ...f, b: v, c: '' } : { ...f, c: v }); setOpen(''); setMax(50) }
  const fs: { k: keyof Filter; l: string; on: string; all: string; o: { v: string; n: string }[] }[] = []
  if (Object.keys(F.V).length > 1) fs.push({ k: 'v', l: 'Version', on: F.v, all: 'All versions', o: Object.keys(F.V).sort().map(k => ({ v: k, n: (VERSIONS.find(x => x[0] === k)?.[1] ?? k) + ' (' + F.V[k] + ')' })) })
  if (Object.keys(F.B).length > 1 || F.b) fs.push({ k: 'b', l: 'Book', on: F.b && nm(+F.b), all: 'All books', o: num(F.B).map(k => ({ v: String(k), n: nm(k) + ' (' + F.B[k] + ')' })) })
  if (num(F.C).length > 1) fs.push({ k: 'c', l: 'Chapter', on: F.c && 'Chapter ' + F.c, all: 'All chapters', o: num(F.C).map(k => ({ v: String(k), n: 'Chapter ' + k })) })
  type R = Item & { more?: Item[]; gk?: string }
  const rows: R[] = list.slice(0, max).flatMap(x => [x as R, ...(open === x.gk ? x.more : [])])
  return <>
    {fs.length > 0 && <div role="group" aria-label="Filter the margins" className="flex flex-wrap gap-[8px]">
      {fs.map(x => { const on = x.k === 'v' ? F.v : x.k === 'b' ? F.b : F.c, shown = x.k === 'v' ? F.v : x.on
        return <label key={x.k} className={`relative isolate inline-flex min-h-[44px] max-w-full min-w-[44px] cursor-pointer items-center gap-[5px] rounded-[19px] px-[14px] text-[.84375rem] font-semibold before:absolute before:inset-x-0 before:inset-y-[3px] before:-z-1 before:rounded-[19px] before:content-[''] focus-within:outline-3 focus-within:-outline-offset-2 focus-within:outline-accent ${on ? 'text-on-primary before:bg-primary' : 'text-ink before:bg-chip'}`}>
          <span className="truncate">{shown || x.l}</span><Down />
          <select aria-label={`Filter by ${x.l.toLowerCase()}`} value={on} onChange={e => pick(x.k, e.target.value)} className="absolute inset-0 w-full cursor-pointer text-[max(16px,1rem)] opacity-0">
            <option value="">{x.all}</option>{x.o.map(o => <option key={o.v} value={o.v}>{o.n}</option>)}
          </select>
        </label> })}
      {(F.v || F.b || F.c) && <button type="button" className="inline-flex min-h-[44px] items-center px-[14px] text-[.84375rem] font-semibold text-primary" onClick={() => { setF({ v: '', b: '', c: '' }); setOpen(''); setMax(50) }}>Clear</button>}
    </div>}
    {!list.length && <p className="py-4 text-muted">{w ? 'Nothing in your journal matches this.' : 'Nothing here yet. What you write in Margin Bible appears here, chapter by chapter.'}</p>}
    {list.length > 0 && <div className="flex flex-col gap-[12px]">{rows.map(x => {
      const o = x.mb, p = o.top ?? { i: 0, y: 0 }, ds = ago(x.date), head = !!x.more, n = x.more?.length ?? 0, op = open === x.gk, vs = verses(o), kd = kinds(o.k)
      const did = head ? x.gk! : x.id, da = (head ? 'Remove the margin from ' : 'Remove this older page of ') + nameOf(x.id)
      return <div key={x.id} className="contents">
        <div className={`relative ${head ? '' : 'ml-[24px]'}`}>
          <button type="button" data-mb={x.id} onClick={() => push(where(o.key, p))}
            className={`flex w-full cursor-pointer items-center gap-[14px] rounded-[20px] p-[12px] pr-[46px] text-left text-ink ${head ? 'bg-surface shadow-1' : 'bg-chip'}`}>
            <span className="sr-only">{[x.title, vs, kd, name(o.key), ds].filter(Boolean).join('. ')}</span>
            <span aria-hidden="true" className="block h-[92px] w-[124px] flex-none overflow-hidden rounded-[12px] bg-chip ring-1 ring-line"><Picture key={o.key + o.at} k={o.key} at={{ i: p.i, a: Math.max(-24, p.y - 60) }} /></span>
            <span aria-hidden="true" data-words className="flex min-w-0 flex-col gap-[2px] text-[.875rem] leading-[1.4] text-ink2">
              <b className="font-serif text-[1.09375rem] leading-[1.25] font-semibold [overflow-wrap:anywhere] text-ink">{x.title}</b>
              {vs && <span>{vs}</span>}<span>{kd}</span><small className="mt-[2px] text-[.8125rem] text-muted">{[name(o.key), ds].filter(Boolean).join(', ')}</small>
            </span>
          </button>
          <button type="button" aria-label={da} onClick={() => setAsk({ id: did, t: nameOf(x.id), one: !head })} className="absolute top-[4px] right-[4px] grid h-[44px] w-[44px] place-items-center rounded-full text-muted">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9" /><circle cx="12" cy="12" r="1.9" /><circle cx="19" cy="12" r="1.9" /></svg>
          </button>
        </div>
        {n > 0 && <button type="button" aria-expanded={op} onClick={() => setOpen(op ? '' : x.gk!)} className="group -mt-[8px] ml-[12px] inline-flex min-h-[44px] items-center gap-[6px] self-start rounded-[22px] px-[14px] text-[.875rem] font-semibold text-primary">{(op ? 'Hide ' : 'Show ') + n + ' older ' + (n > 1 ? 'pages' : 'page')}<Down z={16} /></button>}
      </div>
    })}</div>}
    {list.length > max && <button type="button" className="btn bg-chip" onClick={() => setMax(max + 50)}>Show more ({list.length - max} left)</button>}
    {ask && <Sheet title={(ask.one ? 'Remove this older page of ' : 'Remove the margin from ') + ask.t + '?'} onClose={() => setAsk(null)}>
      <p className="mb-[16px] text-[.9375rem] text-muted">What you wrote there goes to Recently deleted for 30 days. {ask.one ? 'Your newest page stays.' : 'The chapter itself stays in your Bible.'}</p>
      <div className="flex gap-[10px]"><button type="button" className="btn flex-1 justify-center bg-chip" onClick={() => setAsk(null)}>Cancel</button><button type="button" className="btn flex-1 justify-center bg-danger text-on-primary" onClick={() => take(ask.id)}>Remove</button></div>
    </Sheet>}
  </>
}
