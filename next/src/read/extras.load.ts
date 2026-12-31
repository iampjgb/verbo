import { BOOKS, type Heads } from '../lib/bible'
import { V3 } from '../lib/data'
import type { Extra, Extras, Head } from './extras'
import X from './extras.json'

// Parallel passages and pictures of one chapter, found in the live app's own files
type Range = [number, number, number, number] // chapter, verse, to chapter, verse
type Event = { n: string; g: Record<string, string>; s: Record<string, Range>; r?: Record<string, Range[]> }
type Twice = { n: string; a: [string, Range[]][] }
type Scenes = { v: Record<string, Record<string, [Record<string, string>, unknown]>> }
const GOSPELS = ['Matthew', 'Mark', 'Luke', 'John']
export const parFile = (b: number) => GOSPELS.includes(BOOKS[b][0]) ? 'harmony.json' : X.ot.includes(BOOKS[b][0]) ? 'ot-parallels.json' : null
const inside = (l: Range[] | undefined, c: number, v: number) => !!l?.some(q => (c > q[0] || (c === q[0] && v >= q[1])) && (c < q[2] || (c === q[2] && v <= q[3])))
const also = (l: string[]) => `Also in ${l.join(', ').replace(/, ([^,]*)$/, ' and $1')}`

export function between(b: number, c: number, ver: string, heads: Record<number, Head>, par: Event[] | Twice[] | undefined, scenes: Scenes | undefined, bsb: Heads | undefined): Extras {
  const name = BOOKS[b][0], out: Extras = { v: {}, line: null }, at = (v: number): Extra => out.v[v] ??= {}, titled = Object.keys(heads).filter(v => heads[+v].h).map(Number)
  if (par && b > 38) {
    const E = par as Event[], here = E.map((e, i) => ({ e, i })).filter(({ e }) => e.s[name] && e.s[name][0] <= c && e.s[name][2] >= c && Object.keys(e.s).length > 1)
    const size = (e: Event) => e.r?.[name] ? e.r[name].reduce((n, q) => n + (q[2] - q[0]) * 40 + q[3] - q[1], 0) : 99
    // an event stands where it begins, and above any heading inside it; of two, the shorter one
    for (const v of new Set([...titled, ...here.filter(x => x.e.s[name][0] === c).map(x => x.e.s[name][1])])) {
      const x = here.filter(({ e }) => (e.s[name][0] === c && e.s[name][1] === v) || (heads[v]?.h && inside(e.r?.[name], c, v))).sort((p, q) => size(p.e) - size(q.e))[0]
      if (x) at(v).par = { text: also(GOSPELS.filter(g => g !== name && x.e.s[g])), res: 'par:' + x.i }
    }
    const l = [...new Set(here.flatMap(({ e }) => GOSPELS.filter(g => g !== name && e.s[g]).map(g => `${g} ${e.s[g][0]}`)))].sort((p, q) => { const [g, n] = p.split(' '), [h, m] = q.split(' '); return GOSPELS.indexOf(g) - GOSPELS.indexOf(h) || +n - +m })
    if (l.length) out.line = { text: `Parallels: ${l.slice(0, 5).join(' · ')}${l.length > 5 ? ' …' : ''}`, res: 'par:' + here[0].i }
  } else if (par) {
    const here = (par as Twice[]).flatMap((e, i) => e.a.filter(a => a[0] === name && a[1].some(q => q[0] <= c && q[2] >= c)).map(a => ({ e, i, r: a[1] })))
    for (const v of new Set([...titled, ...here.filter(x => x.r[0][0] === c).map(x => x.r[0][1])])) {
      const x = here.find(h => h.r[0][0] === c && h.r[0][1] === v) ?? (heads[v]?.h ? here.find(h => inside(h.r, c, v)) : undefined)
      if (x) at(v).par = { text: also(x.e.a.filter(a => !(a[0] === name && inside(a[1], c, v))).map(a => `${a[0]} ${a[1][0][0]}`)), res: 'par:o' + x.i }
    }
  }
  const P = scenes?.v[name]?.[c]?.[0]
  if (P) for (const k of Object.keys(P)) {
    const v = +k, own = heads[v]?.h; if (ver === 'BSB' && !own) continue
    const t = own || bsb?.[name]?.[c]?.filter(h => h[0] === v && !h[2]).pop()?.[1] || `${name} ${c}:${v}`
    at(v).pic = { src: `${V3}data/scene/t/${P[k]}.webp`, name: t, id: P[k], ref: `${name} ${c}:${v}`, wide: !!out.v[v].par }
  }
  return out
}
