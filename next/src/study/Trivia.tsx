import { useMemo, type ReactNode } from 'react'
import { BOOKS } from '../lib/bible'
import { peek } from '../lib/nav'
import { small } from '../lib/store'
import { failed, useFile } from './data'
import { GROW, Pill, Small } from './kit'
import { Msg, Wait } from './parts'

// Trivia in Study: short facts about the open verse or chapter, and its rare words (fxVals, fxMine and fxRare in the live app).
// data/triv-facts3.json: rows [chapter, verse, kind, text, reference], verse 0 is the whole chapter. data/triv-rare1.json: [Strong's number, sound, meaning, H or G, places]
const FACTS = 'triv-facts3.json', RARE = 'triv-rare1.json'
type Row = [number, number, string, string, string]
type Rare = [string, string, string, 'H' | 'G', string]
export type Fact = { c: number; v: number; k: string; t: string; ref?: string; at?: string[]; id?: string }
export type Mine = { own: Map<number, Fact[]>; chap: Fact[]; vs: number[]; all: boolean }
type One = { w: Rare; p: number[][]; v: number[]; one: boolean }
let words: { of: Rare[]; m: Map<string, One[]> } | null = null
function rare(R: Rare[]) {
  if (words?.of !== R) {
    const m = new Map<string, One[]>()
    for (const w of R) {
      const p = w[4].split(' ').map(x => x.split('.').map(Number)), C = new Map<string, Set<number>>()
      for (const x of p) { const k = `${x[0]}.${x[1]}`; if (!C.has(k)) C.set(k, new Set()); C.get(k)!.add(x[2]) }
      for (const [k, v] of C) { const o = { w, p, v: [...v].sort((a, b) => a - b), one: C.size === 1 }, l = m.get(k); if (l) l.push(o); else m.set(k, [o]) }
    }
    words = { of: R, m }
  }
  return words.m
}
const times = (n: number) => n === 2 ? 'twice' : `${['', '', '', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n]} times`
export function mine(F: Row[][], R: Rare[] | undefined, b: number, c: number, sure: boolean): Mine {
  const own = new Map<number, Fact[]>(), chap: Fact[] = [], put = (v: number, x: Fact) => { const l = own.get(v); if (l) l.push(x); else own.set(v, [x]) }, T = b > 38 ? 'New Testament' : 'Old Testament', bk = BOOKS[b][0]
  for (const x of F[b] ?? []) if (x[0] === c) { const f = { c, v: x[1], k: x[2], t: x[3], ref: x[4] || undefined }; if (x[1]) put(x[1], f); else chap.push(f) }
  for (const e of [...(R && rare(R).get(`${b}.${c}`)) ?? []].sort((x, y) => x.p.length - y.p.length)) {
    const n = e.p.length, nm = `The ${e.w[3] === 'G' ? 'Greek' : 'Hebrew'} word ${e.w[1]} (“${e.w[2]}”) `
    if (e.one && e.v.length > 1) { if (n > 2 && chap.length < 4) chap.push({ c, v: 0, k: 'h', t: `${nm}is used ${times(n)} in this chapter and nowhere else in the ${T}.`, at: e.v.map(v => `${bk} ${c}:${v}`) }); if (n > 2) continue }
    for (const v of e.v) {
      if ((own.get(v) ?? []).filter(x => x.k === 'h').length > 1) continue
      const o = [...new Set(e.p.filter(p => !(p[0] === b && p[1] === c && p[2] === v)).map(p => `${BOOKS[p[0]][0]} ${p[1]}:${p[2]}`))]
      put(v, { c, v, k: 'h', id: e.w[0], at: o, t: nm + (n === 1 ? `is found only here in the ${T}.` : `is used only ${times(n)} in the ${T}${o.length ? '.' : n === 2 ? ', both in this verse.' : ', all in this verse.'}`) })
    }
  }
  return { own, chap, vs: [...own.keys()].sort((x, y) => x - y), all: !!R || sure }
}
export function useTrivia(b: number, c: number): Mine | null {
  const F = useFile<Row[][]>(FACTS), R = useFile<Rare[]>(RARE), bad = failed(RARE)
  return useMemo(() => F ? mine(F, R, b, c, bad) : null, [F, R, b, c, bad])
}
export const empty = (m: Mine | null) => !!m && m.all && !m.chap.length && !m.vs.length

// lengths, volumes and weights in the units the person chose: {l|centimetres} {v|litres} {g|grams} (msFmt, fxTxt)
export function units(t: string, im: boolean): string {
  const n = (v: number, d: number) => v.toLocaleString('en-US', { maximumFractionDigits: d }), a = (v: number) => v >= 100 ? n(+v.toPrecision(3), 0) : n(v, v >= 10 ? 1 : 2), g = (v: number) => v >= 100 ? n(+v.toPrecision(3), 0) : n(v, v >= 10 ? 0 : 1)
  return t.replace(/\{([lvg])\|([\d.]+)\}/g, (_, k: string, s: string) => {
    const x = +s
    if (k === 'l') { if (!im) return x < 100 ? `${n(x, 1)} cm` : x < 1e5 ? `${a(x / 100)} m` : `${a(x / 1e5)} km`; const q = x / 2.54; return q < 36 ? `${n(q, 1)} in` : q / 12 < 2000 ? `${q / 12 >= 100 ? a(q / 12) : n(q / 12, 1)} ft` : `${a(q / 63360)} mi` }
    if (k === 'v') { if (!im) return x < 1 ? `${n(x * 1000, 0)} ml` : `${a(x)} L`; const q = x / 3.78541; return q < 1 ? `${n(q * 4, 2)} qt` : `${a(q)} gal` }
    if (!im) return x < 1000 ? `${n(x, x < 20 ? 1 : 0)} g` : x < 1e6 ? `${g(x / 1000)} kg` : `${g(x / 1e6)} tonnes`
    const p = x / 453.592; return p < 1 ? `${n(x / 28.3495, 1)} oz` : p < 1e4 ? `${g(p)} lb` : `${g(p / 2000)} short tons`
  })
}
const KIND: Record<string, string> = { d: 'Did you know?', w: 'Rare word', h: 'Rare word', m: 'Measure', n: 'Name', r: 'Often repeated' }
const at = (r: string) => { const m = /^(.+) (\d+):(\d+)/.exec(r)!; return { kind: 'verse' as const, b: BOOKS.findIndex(x => x[0] === m[1]), c: +m[2], v: +m[3] } }
const Item = ({ k, children, more }: { k: string; children?: ReactNode; more?: ReactNode }) => <div className="py-[12px]"><small className="block text-[.8125rem] leading-[1.4] font-semibold text-muted">{k}</small>{children && <p className="mt-[3px] text-[.9375rem] leading-[1.6] wrap-anywhere">{children}</p>}{more && <div className="mt-[10px] mb-[2px] flex flex-wrap gap-[8px]">{more}</div>}</div>

// jump: to the trivia of another verse, with a way back
export default function Trivia({ b, c, v, m, jump }: { b: number; c: number; v: number; m: Mine | null; jump: (v: number) => void }) {
  const im = small('units') === '"im"'
  if (!m) return <Wait f={failed(FACTS) ? FACTS : null} what="The facts" />
  if (!m.chap.length && !m.vs.length) return <Msg>{m.all ? 'No facts for this chapter yet.' : 'Loading…'}</Msg>
  const l = v ? m.own.get(v) ?? [] : m.chap, names = l.flatMap(x => { const q = x.k === 'n' ? /^The name (.+?) means “(.+?)”\.?$/.exec(x.t) : null; return q ? [{ n: q[1], t: q[2], v: x.v }] : [] }), rows = l.filter(x => x.k !== 'n' || names.length < 2)
  if (v && !l.length && !m.all) return <Msg>Loading…</Msg>
  const next = v && !l.length ? m.vs.find(x => x > v) : undefined, to = next ?? m.vs[m.vs.length - 1]
  const ref = (r: string) => <Pill key={r} label={`Read ${r}`} go={() => peek(at(r))}>{v ? r : `Verse ${r.split(':')[1]}`}</Pill>
  return <>
    {rows.map((x, i) => { const all = x.at && x.at.length > 4 && x.id, more = [...(x.ref ? [<Pill key="r" label={`Read ${x.ref}`} go={() => peek(at(x.ref!))}>{x.ref}</Pill>] : []), ...(x.at ?? []).slice(0, all ? 3 : 9).map(ref), ...(all ? [<Pill key="all" label="See all verses with this word" go={() => peek({ kind: 'word', id: x.id!, tab: 'uses' })}>See all verses</Pill>] : [])]; return <Item key={i} k={KIND[x.k]} more={more.length ? more : undefined}>{units(x.t, im)}</Item> })}
    {!!v && !l.length && <Item k="No trivia for this verse" more={to ? <Pill label={`Trivia for verse ${to}`} go={() => jump(to)}>Go to verse {to}</Pill> : undefined}>{to ? `${next ? 'The next' : 'The last'} verse with a fact is verse ${to}.` : 'Only this chapter as a whole has facts.'}</Item>}
    {!v && m.vs.length > 0 && <Item k="Verses with their own trivia" more={m.vs.map(n => <Pill key={n} label={`Trivia for verse ${n}`} go={() => jump(n)}>{n}</Pill>)} />}
    {names.length > 1 && <div className="py-[12px]"><small className="block text-[.8125rem] leading-[1.4] font-semibold text-muted">What the names mean</small>{names.map(x => <button key={x.n + x.v} type="button" aria-label={`${x.n}, ${x.t}. Read verse ${x.v}`} onClick={() => peek({ kind: 'verse', b, c, v: x.v })} className={`grid min-h-[44px] w-full grid-cols-[minmax(84px,34%)_1fr] items-center gap-[10px] py-[6px] text-[.9375rem] leading-[1.35] ${GROW}`}><b className="font-semibold wrap-anywhere">{x.n}</b><span>{x.t}</span></button>)}</div>}
    {l.length > 0 && <Small>Word counts: BSB and its Greek and Hebrew text. Sizes and weights are close estimates. Name meanings come from Hebrew and Greek dictionaries, and some are uncertain.</Small>}
  </>
}
