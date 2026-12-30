import { useEffect, useMemo, useRef, useState } from 'react'
import { BOOKS, bookName } from '../lib/bible'
import app from '../gen/app.json'

// The 66 books in a row, with an arc from this verse to each book it links to: the more links, the thicker. Every linked book is named (xpVals, xpLab in the live app)
const AB = 'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(' ').map(x => x.replace(/^(\d)/, '$1 '))
const X = (b: number) => 11 + b * 328 / 65
let pen: CanvasRenderingContext2D | null = null
const width = (t: string, bold: boolean) => { pen ??= document.createElement('canvas').getContext('2d')!; pen.font = `${bold ? 700 : 500} 11.5px Inter, sans-serif`; return pen.measureText(t).width + 1 }
type Label = { b: number; t: string; w: number; x: number; r: number; g?: boolean }
// names stand in Bible order, never touch and never cross a lead line: one row when they fit, then two, then three, then short names
export function labels(B: number[], me: number, ver: string): { R: number; l: Label[] } {
  const full = (b: number) => bookName(b, ver), short = (b: number) => ((ver === 'ADB' || ver === 'ASD' ? app.tl as Record<string, string[]> : (app.bkn as Record<string, Record<string, string[]>>)[ver])?.[BOOKS[b][0]]?.[1]) ?? AB[b]
  const I = [...new Set([...B, me])].sort((p, q) => p - q), n = I.length
  const fit = (nm: (b: number) => string, R: number) => {
    const T = I.map(nm), w = T.map((t, i) => width(t, I[i] === me)), row = I.map((_, i) => i % R), gap = (i: number, j: number) => row[i] === row[j] ? (w[i] + w[j]) / 2 + 8 : row[j] > row[i] ? w[i] / 2 + 5 : w[j] / 2 + 5, lo: number[] = [], hi: number[] = [], a: number[] = [], z: number[] = []
    for (let i = 0; i < n; i++) { lo[i] = 3 + w[i] / 2; for (let j = 0; j < i; j++) lo[i] = Math.max(lo[i], lo[j] + gap(j, i)) }
    for (let i = n - 1; i >= 0; i--) { hi[i] = 347 - w[i] / 2; for (let j = i + 1; j < n; j++) hi[i] = Math.min(hi[i], hi[j] - gap(i, j)); if (lo[i] > hi[i] + .01) return null }
    for (let i = 0; i < n; i++) { a[i] = Math.max(lo[i], X(I[i])); for (let j = 0; j < i; j++) a[i] = Math.max(a[i], a[j] + gap(j, i)); a[i] = Math.min(a[i], hi[i]) }
    for (let i = n - 1; i >= 0; i--) { z[i] = Math.min(hi[i], X(I[i])); for (let j = i + 1; j < n; j++) z[i] = Math.min(z[i], z[j] - gap(i, j)); z[i] = Math.max(z[i], lo[i]) }
    return { R, l: I.map((b, i): Label => ({ b, t: T[i], w: w[i], x: (a[i] + z[i]) / 2, r: row[i] })) }
  }
  const off = (l: Label[]) => Math.max(...l.map(o => Math.abs(o.x - Math.max(3 + o.w / 2, Math.min(347 - o.w / 2, X(o.b))))))
  let F: { R: number; l: Label[] } | null = null
  for (const [nm, R, m] of [[full, 1, 30], [full, 2, 60], [full, 3, 999], [short, 3, 999], [short, 4, 999], [short, 6, 999], [short, 14, 999]] as const) { F = fit(nm, R); if (F && off(F.l) <= m) break }
  if (!F) F = { R: 1, l: [] }
  // the first and the last book, in grey, where there is room, to show which way the Bible runs
  for (const b of [0, 65]) { if (I.includes(b)) continue; const t = full(b), w = width(t, false), x = b ? 347 - w / 2 : 3 + w / 2; if (F.l.every(o => Math.abs(o.x - x) > (o.r ? w / 2 + 6 : (o.w + w) / 2 + 12))) F.l.push({ b, t, w, x, r: 0, g: true }) }
  return F
}
export function Arcs({ n, me, sel, ver, pick, k }: { n: Map<number, number>; me: number; sel: number; ver: string; pick: (b: number) => void; k: string }) {
  const [font, setFont] = useState(0), drawn = useRef('')
  useEffect(() => { let on = true; void document.fonts.ready.then(() => { if (on) setFont(1) }); return () => { on = false } }, [])
  const B = [...n.keys()].sort((a, b) => n.get(b)! - n.get(a)! || a - b), L = useMemo(() => labels(B, me, ver), [n, me, ver, font])
  const fresh = drawn.current !== k; useEffect(() => { drawn.current = k }, [k])
  const mx = X(me), far = Math.max(1, ...B.map(b => Math.abs(X(b) - mx))) / 2, H = Math.max(34, Math.min(104, far)), Y = H + 10, y0 = Y + 28, y1 = Y + 38, ty = (o: Label) => y1 + 13 + o.r * 16, on = (b: number) => sel < 0 || sel === b
  const tap = (e: React.MouseEvent<HTMLDivElement>) => {
    const R = e.currentTarget.firstElementChild!.getBoundingClientRect(), x = (e.clientX - R.left) * 350 / R.width, y = (e.clientY - R.top) * 350 / R.width; let q = -1, d = 16
    if (y > y0) { for (const o of L.l) if (!o.g && n.has(o.b)) { const z = Math.max(0, Math.abs(o.x - x) - o.w / 2) + Math.abs(ty(o) - 4 - y); if (z < d) { d = z; q = o.b } } if (q >= 0) pick(q) }
    else { for (const b of B) { const z = Math.abs(X(b) - x); if (z < d) { d = z; q = b } } pick(q) }
  }
  return <div className="xpw mt-[12px]" onClick={tap}>
    <svg viewBox={`0 0 350 ${(y1 + 2 + L.R * 16).toFixed(1)}`} role="img" aria-label={`Linked books: ${B.map(b => bookName(b, ver)).join(', ')}`}>
      {BOOKS.map((_, i) => <rect key={i} x={(X(i) - 1.7).toFixed(1)} y={Y + 4} width="3.4" height={i === me ? 22 : 14} rx="1.7" className={i === me ? 'm' : n.has(i) ? on(i) ? 'l' : 'd' : ''} />)}
      {B.filter(b => b !== me).sort((a, b) => +on(a) - +on(b)).map(b => { const w = Math.abs(X(b) - mx) / 2; return <path key={b} pathLength="1" className={`${on(b) ? '' : 'd'} ${fresh ? 'go' : ''}`} strokeWidth={Math.min(5.5, 1.3 + n.get(b)! * .7).toFixed(1)} d={`M${mx.toFixed(1)} ${Y}A${w.toFixed(1)} ${Math.max(8, w / far * H).toFixed(1)} 0 0 ${b > me ? 1 : 0} ${X(b).toFixed(1)} ${Y}`} /> })}
      {L.l.map(o => <g key={o.b}>{!o.g && <path className={`ll ${on(o.b) || o.b === me ? '' : 'd'}`} d={`M${X(o.b).toFixed(1)} ${o.b === me ? y0 : Y + 20}V${y0}L${o.x.toFixed(1)} ${y1}V${ty(o) - 11}`} />}<text className={o.b === me ? 'b' : o.g ? '' : on(o.b) ? 'l' : 'o'} x={o.x.toFixed(1)} y={ty(o)} textAnchor="middle">{o.t}</text></g>)}
    </svg>
  </div>
}
