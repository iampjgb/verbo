import { createContext, useContext, useId, type ReactNode } from 'react'
import { dust } from './geo'
import type { Kind } from './pal'

// The pictures of the writing tools, as the live app draws them (app.js: pnTool, pnTag, pnLine, mbGrain, MarginBible.prototype.ic).
// A color is a name (ink, primary, ref, ent, word, gold, p0 to p44); it is drawn as a CSS variable, so it follows the look of the app by itself.

// a color's name as a CSS color, the same one pal.css() reads, but live
export const cv = (c: string) => /^(#|var\(|rgb|hsl|color-mix)/.test(c) ? c /* already a CSS color: the Margin Bible's pens */ : /^p\d{1,2}$/.test(c) ? `var(--pk-${c})` : `var(--pk-${c}, var(--${c}, #222))`
const safe = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

// a line icon of the live app: paths joined by |, drawn 1.8 thick
export function Ic({ d, size = 24 }: { d: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.split('|').map((x, i) => <path key={i} d={x} />)}</svg>
}

// the grain of a pencil line: one pattern for each color, kept in an empty picture of the bar (mbGrain)
const Grain = createContext<(c: string) => string>(c => cv(c))
export function Grains({ colors, children }: { colors: string[]; children: ReactNode }) {
  const id = safe(useId()), url = (c: string) => `url(#${id}g${c.replace(/[^a-z0-9]/g, '')})`
  const L = [...new Set(colors)]
  return <Grain.Provider value={url}>
    <svg width="0" height="0" aria-hidden="true" className="absolute w-0 h-0 overflow-hidden">
      <defs>{L.map(c => <pattern key={c} id={`${id}g${c.replace(/[^a-z0-9]/g, '')}`} width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" style={{ fill: cv(c) }} fillOpacity=".6" />
        <path d={DUST} style={{ stroke: cv(c) }} strokeWidth=".42" strokeLinecap="round" strokeOpacity=".6" />
      </pattern>)}</defs>
    </svg>
    {children}
  </Grain.Provider>
}
const DUST = dust(420, 11)
const useStroke = (k: Kind, c: string) => { const g = useContext(Grain); return k === 'cil' ? g(c) : cv(c) }

// the tool in use, small and beside the bar: its line, as thick as it writes (pnTag)
export function Tag({ k, c, w, className }: { k: Kind; c: string; w: number; className?: string }) {
  const s = useStroke(k, c)
  return <svg className={className} width="30" height="14" viewBox="0 0 30 14" aria-hidden="true"><path d="M7 7h16" fill="none" style={{ stroke: s }} strokeWidth={Math.max(.8, Math.min(11, k === 'hl' ? w * .34 : w)).toFixed(2)} strokeLinecap={k === 'hl' ? 'butt' : 'round'} /></svg>
}

// a short line as the tool draws it, for the thicknesses (pnLine)
export function Line({ k, c, px, className = 'block overflow-visible' }: { k: Kind; c: string; px: number; className?: string }) {
  const s = useStroke(k, c), w = Math.max(.8, Math.min(18, px)), a = w > 9
  return <svg className={className} width="40" height="18" viewBox="0 0 40 18" fill="none" aria-hidden="true"><path d={a ? 'M' + (3 + w / 3).toFixed(1) + ' 9H' + (37 - w / 3).toFixed(1) : 'M' + (3 + w / 2).toFixed(1) + ' 11c4-6 8-6 12-1s8 5 ' + (19 - w).toFixed(1) + '-3'} style={{ stroke: s }} strokeWidth={w.toFixed(2)} strokeLinecap="round" /></svg>
}

// the tools as they look on a desk. Light falls from the left; the ink color is on the tip and the body, and the tip is as wide as the line it draws (pnTool).
// k: pen, cil, hl, or er (the eraser). c is a color's name.
type St = [number, string][]
export function Tool({ k, c = 'ink', w = 2, className }: { k: Kind | 'er'; c?: string; w?: number; className?: string }) {
  const id = safe(useId()), defs: ReactNode[] = []
  let n = 0
  const col = cv(c)
  const sh = (x: string, p: number) => `color-mix(in srgb,${x} ${100 - p}%,#000)`, li = (x: string, p: number) => `color-mix(in srgb,${x} ${100 - p}%,#fff)`
  const G = (L: St) => { const i = id + 't' + (++n); defs.push(<linearGradient key={i} id={i} x1="0" x2="1" y1="0" y2="0">{L.map((q, j) => <stop key={j} offset={q[0]} style={{ stopColor: q[1] }} />)}</linearGradient>); return `url(#${i})` }
  const cyl = (x: string) => G([[0, sh(x, 38)], [.18, x], [.36, li(x, 42)], [.52, x], [1, sh(x, 46)]])
  const R = (key: string, x: number, y: number, W: number, H: number, f: string, r?: number) => <rect key={key} x={x} y={y} width={W} height={H} rx={r || undefined} fill={f} />
  const P = (key: string, d: string, f: string) => f.startsWith('url') ? <path key={key} d={d} fill={f} /> : <path key={key} d={d} style={{ fill: f }} />
  const body = 'var(--ptb,#33363a)'
  let b: ReactNode[]
  if (k === 'pen' && w < 1.8) { const a = cyl(body), t = +(.5 + w * .5).toFixed(2); b = [P('a', 'M' + (18 - t) + ' 6h' + 2 * t + 'l.5 9h-' + (2 * t + 1) + 'z', col), P('b', 'M15.600 14h4.800l1.600 12h-8z', cyl('#b9bcbf')), P('c', 'M12.500 25.500h11l1 8h-13z', a), R('d', 11.5, 33.5, 13, 7, cyl(col)), R('e', 11.5, 40.5, 13, 60, a)] }
  else if (k === 'pen' && w < 3.6) { const t = +(.5 + w * .42).toFixed(2); b = [P('a', 'M' + (18 - t) + ' 5h' + 2 * t + 'l1 7h-' + (2 * t + 2) + 'z', col), P('b', 'M15 11.500h6l3.500 12h-13z', cyl('#c3c5c8')), R('c', 10.5, 23, 15, 17, cyl('var(--ptg,#3a3c3e)'), 1), ...[26, 29.5, 33, 36.5].map(y => <path key={'g' + y} d={'M10.500 ' + y + 'h15'} stroke="#000" strokeOpacity=".4" />), R('d', 10, 40, 16, 60, cyl(col))] }
  else if (k === 'pen') { const f = cyl(col), t = Math.min(6.5, 2.4 + w * .45); b = [P('a', 'M' + (18 - t) + ' 12c0-5 ' + 2 * t + '-5 ' + 2 * t + ' 0v7h-' + 2 * t + 'z', f), P('b', 'M11.500 18.500h13l2 9h-17z', cyl(body)), R('c', 7.5, 27.5, 21, 11, f, 1.5), R('d', 7.5, 38.5, 21, 60, cyl('var(--ptw,#e9e9e4)'))] }
  else if (k === 'cil') { const t = Math.min(6, 2 + w * .55), wood = 'var(--ptl,#d9b27c)'; b = [P('a', 'M18 5l8.500 24h-17z', G([[0, sh(wood, 16)], [.4, li(wood, 35)], [1, sh(wood, 24)]])), P('b', 'M18 5l' + t * .5 + ' ' + t * 1.41 + 'h-' + t + 'z', col), P('c', 'M9 29q2.250-5 4.500 0 4.500-6 9 0 2.250-5 4.500 0v70H9z', col), P('d', 'M9 29q2.250-5 4.500 0v70H9z', sh(col, 30)), P('e', 'M22.500 29q2.250-5 4.500 0v70h-4.500z', sh(col, 42)), <path key="f" d="M15.500 31v66" style={{ stroke: li(col, 45) }} strokeWidth="1.500" />] }
  else if (k === 'hl') { const f = cyl(col), t = 6 + (Math.min(34, w) - 5) * .2; b = [P('a', 'M' + (18 - t) + ' 15l' + 2 * t + '-6v11h-' + 2 * t + 'z', f), P('b', 'M10.500 20h15l3 10h-21z', cyl(body)), R('c', 5.5, 30, 25, 70, f, 3), <rect key="d" x="5.500" y="38" width="25" height="13" fill="#fff" fillOpacity=".4" />] }
  else { b = [P('a', 'M8 17q0-7 6-7h9q6 0 6 6v18H8z', cyl('var(--pte,#e8a0a4)')), <path key="b" d="M10 14q3-3 8-2.500" stroke="#fff" strokeOpacity=".6" fill="none" strokeWidth="1.500" strokeLinecap="round" />, R('c', 7, 31, 23, 70, cyl('var(--pts,#4d6d94)')), <path key="d" d="M7 37h23M7 41h23" stroke="#fff" strokeOpacity=".7" strokeWidth="1.600" />] }
  return <svg className={className} width="36" height="96" viewBox="0 0 36 96" aria-hidden="true"><defs>{defs}</defs>{b}</svg>
}

// the shapes, with their names and pictures (SHP, SHP_IC)
export const SHAPES: [string, string, string][] = [['line', 'Line', 'M5 19 19 5'], ['arrow', 'Arrow', 'M5 19 19 5|M10 5h9v9'], ['dbl', 'Two ways', 'M5 19 19 5|M11 5h8v8|M13 19H5v-8'], ['box', 'Box', 'M4 6h16v12H4z'], ['circle', 'Circle', 'M12 5.500c5 0 8.500 2.800 8.500 6.500s-3.500 6.500-8.500 6.500S3.500 15.700 3.500 12 7 5.500 12 5.500z'], ['tri', 'Triangle', 'M12 5l8.500 14h-17z'], ['brack', 'Bracket', 'M9 4h6v16H9']]
export const SHAPES_IC = 'M4 13h7v7H4z|M16.5 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7|M17 14l4 6.5h-8z'
