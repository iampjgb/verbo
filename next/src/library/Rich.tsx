import type { KeyboardEvent, ReactNode } from 'react'
import { openRef } from './html'
import { carry, refName, scan, type Prev, type Ref } from './refs'

// Long text of the dictionaries and introductions, by the live app's rules (rdSplit, rdParas, pgSumParas, pgGlue).
// Marks in the data: U+E000 words U+E001 reference U+E002 is a verse, U+E003 words U+E001 number U+E002 is another article. '# ' is a heading, '* ' a list item.
export type Seg = { t: string; r?: Ref; a?: number; tag?: boolean }
export type Para = { k: 'h2' | 'h3' | 'p' | 'li' | 'num' | 'by'; n?: string; segs: Seg[] }

function split(t: string): string[] {
  if (t.length <= 430 || (/^(#|\* )/.test(t) && t.length <= 600)) return [t]
  const lead = t.startsWith('* ') ? '+ ' : '', out: string[] = [], rx = /[.!?][)\]\u201d\u2019"]*\s+(?=[\u201c"]?[A-Z\ue003])/g
  let at = 0, k = 0, d = 0, m: RegExpExecArray | null
  while ((m = rx.exec(t))) {
    for (; k < m.index; k++) { const c = t[k]; if (c === '(' || c === '[') d++; else if ((c === ')' || c === ']') && d) d-- }
    const e = m.index + m[0].length, w = t.slice(Math.max(0, m.index - 6), m.index).split(/[\s(]/).pop()!
    if (d > (/^[.!?]\)/.test(m[0]) ? 1 : 0) || /^(?:cf|v|vv|vs|ch|chs|B\.C|A\.D|St|Mt|Dr|Mr|Heb|Gr|i\.e|e\.g|marg|comp|c|ca|No|q\.v|Jos|Ant|[A-Z])$/i.test(w) || e - at < 210 || t.length - e < 110) continue
    out.push((out.length ? lead : '') + t.slice(at, e).trim()); at = e
  }
  out.push((out.length ? lead : '') + t.slice(at).trim())
  return out
}
function segs(t0: string): Seg[] {
  type H = { i: number; n: number; s: Omit<Seg, 't'>; t?: string }
  const hits: H[] = []
  let t = t0
  if (/[\ue000\ue003]/.test(t0)) {
    const rx = /([\ue000\ue003])([^\ue001]*)\ue001([^\ue002]*)\ue002/g
    let o = '', at = 0, p: Prev = null, m: RegExpExecArray | null
    while ((m = rx.exec(t0))) {
      o += t0.slice(at, m.index)
      if (m[1] === '\ue000') { const r = carry(p, t0.slice(at, m.index), m[2], m[3]); p = r.p; if (r.r) hits.push({ i: o.length, n: m[2].length, s: { r: r.r } }) }
      else { p = null; hits.push({ i: o.length, n: m[2].length, s: { a: parseInt(m[3], 10) } }) }
      o += m[2]; at = m.index + m[0].length
    }
    t = o + t0.slice(at)
  }
  for (const m of t.matchAll(/\[((?:Heb|Gr|Chald|Aram|Lat)\.[^\]]{1,40})\]/g)) hits.push({ i: m.index, n: m[0].length, s: { tag: true }, t: m[1] })
  if (/\d/.test(t)) for (const h of scan(t)) if (!hits.some(x => h.i < x.i + x.n && h.i + h.t.length > x.i)) hits.push({ i: h.i, n: h.t.length, s: { r: h } })
  const out: Seg[] = []
  let at = 0
  for (const x of hits.sort((a, b) => a.i - b.i)) { if (x.i < at) continue; if (x.i > at) out.push({ t: t.slice(at, x.i) }); out.push({ t: x.t ?? t.slice(x.i, x.i + x.n), ...x.s }); at = x.i + x.n }
  if (at < t.length) out.push({ t: t.slice(at) })
  return out
}
export function paras(ps: string[]): Para[] {
  return ps.flatMap(p => {
    if (p[0] === '\ue010') return [{ k: 'by', segs: [{ t: p.slice(1) }] } as Para] // who wrote the part that follows
    const h = /^(#{1,2}) ([\s\S]*)$/.exec(p)
    if (h) return [{ k: h[1].length === 1 ? 'h2' : 'h3', segs: segs(h[2]) } as Para]
    return split(p).map((t): Para => { let m; return (m = /^\* (\d+)\. ([\s\S]*)$/.exec(t)) ? { k: 'num', n: m[1], segs: segs(m[2]) } : (m = /^([*+]) ([\s\S]*)$/.exec(t)) ? { k: m[1] === '*' ? 'li' : 'p', segs: segs(m[2]) } : { k: 'p', segs: segs(t) } })
  })
}
const tap = (go: () => void) => ({ role: 'button', tabIndex: 0, onClick: go, onKeyDown: (e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() } } })
function line(s: Seg[], article?: (i: number) => void): ReactNode[] {
  const out: ReactNode[] = []
  let cut = 0 // letters already shown with the link before
  s.forEach((g, i) => {
    if (g.tag) { out.push(<span key={i} className="tag">{g.t}</span>); return }
    if (!g.r && g.a === undefined) { let t = g.t.slice(cut); cut = 0; const nx = s[i + 1], m = nx && !nx.tag && /[(\[\u201c\u2018"]+$/.exec(t); if (m) t = t.slice(0, -m[0].length); out.push(t); return }
    // punctuation next to a link stays on the link's line
    const a = s[i - 1], z = s[i + 1], pre = a && !a.r && a.a === undefined && !a.tag ? /[(\[\u201c\u2018"]+$/.exec(a.t)?.[0] ?? '' : '', post = z && !z.r && z.a === undefined && !z.tag ? /^(?:[)\],.;:!?\u201d\u2019"]|'s?)+/.exec(z.t)?.[0] ?? '' : ''
    cut = post.length
    const go = g.r ? () => openRef(g.r!) : () => article?.(g.a!), n = g.r ? refName(g.r) : ''
    out.push(<span key={i} className={g.t.length < 26 ? 'whitespace-nowrap' : ''}>{pre}<span {...tap(go)} aria-label={g.r ? n === g.t ? undefined : `${g.t}, ${n}` : `${g.t}, open the article`} className={`lk ${g.r ? '' : 'en'}`}>{g.t}</span>{post}</span>)
  })
  return out
}
export function Rich({ ps, article }: { ps: Para[]; article?: (i: number) => void }) {
  return <div className="art">{ps.map((p, i) => p.k === 'by' ? <p key={i} className="by">{p.segs[0].t}</p> : p.k === 'h2' ? <h2 key={i}>{line(p.segs, article)}</h2> : p.k === 'h3' ? <h3 key={i}>{line(p.segs, article)}</h3> : <p key={i} className={p.k === 'li' ? 'li' : undefined}>{p.n && <b className="mr-2 font-semibold">{p.n}</b>}{line(p.segs, article)}</p>)}</div>
}
