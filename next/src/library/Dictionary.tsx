import { useDeferredValue, useEffect, useMemo } from 'react'
import { peek, push } from '../lib/nav'
import { useFile } from './files'
import gen from './gen.json'
import { Chips, Credit, Find, Letters, Page, Row, Steps, Wait, nextLetter, useKept } from './parts'
import { Rich, paras } from './Rich'
import { swap } from './way'

export type Kind = 'ty' | 'ea' | 'sm'
export const DICTS: [Kind, string][] = [['ty', 'Tyndale'], ['ea', 'Easton’s'], ['sm', 'Smith’s']]
type Ty = [string, string, number?, number?][] // name, first words, and for a pointer the article it leads to
type Sm = [string, string[]][]
type Fact = { p: [string, string, number][]; pl: [string, string, number][] }
type Eas = Record<string, { t?: string[]; b?: number[]; m?: string }>
type Item = { i: number; n: string; s: string } // i: its place in the source

const cut = (d: string) => { d = d.replace(/\s+/g, ' ').trim(); return d.length <= 64 ? d : d.slice(0, 64).replace(/\s+\S*$/, '') + '…' }
const plain = (n: string) => n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
const head = (n: string) => n.split(/[,;]/)[0].toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z]/g, '')

// ---- Easton's: the articles that belong to a person or place. An article is numbered as in fact.json: people first, then places from 10000 ----
const PLACES = 10000
const easId = (i: number) => i >= PLACES ? `fl${i - PLACES}` : `fp${i}`
const tidy = (t: string) => t.replace(/^(?:'?=|[.;])\s*/, '')
let easMade: { of: Fact; l: Item[] } | null = null
function eastons(F: Fact): Item[] {
  if (easMade?.of === F) return easMade.l
  const l: Item[] = [], had = new Set<string>()
  const add = (x: [string, string, number], i: number) => { const d = tidy(x[1]), n = x[0].replace(/\s*\(.*\)$/, ''); if (!d || had.has(n + '|' + d)) return; had.add(n + '|' + d); l.push({ i, n: x[0], s: cut(d) }) } // one entry for a person and the place named after them is listed once
  F.p.forEach((x, i) => add(x, i)); F.pl.forEach((x, i) => { if (!gen.plNot.includes(i)) add(x, PLACES + i) })
  easMade = { of: F, l }; return l
}
function easArticle(F: Fact, E: Eas | undefined, i: number): { n: string; m: string; ps: string[] } | null {
  const pl = i >= PLACES, k = pl ? i - PLACES : i, x = (pl ? F.pl : F.p)[k]
  if (!x?.[1]) return null
  const en = E?.[(pl ? 'pl' : 'p') + k]
  let d = tidy(x[1]), ps: string[] = []
  if (en?.m && d.startsWith(en.m)) d = d.slice(en.m.length).replace(/^[.\s]+/, '')
  if (en?.t) ps = en.t.slice(); else if (en?.b) { let a = 0; for (const b of en.b) if (b > a && b < d.length) { ps.push(d.slice(a, b).trim()); a = b } ps.push(d.slice(a).trim()) } else ps = [d]
  ps[0] = ps[0].replace(/^'?=/, '')
  return { n: x[0], m: en?.m ?? '', ps: ps.filter(Boolean) }
}

// ---- Smith's: an entry that only says "See Alpha" leads to that entry ----
let smNames: { of: Sm; m: Map<string, number[]> } | null = null
function smSee(S: Sm, i: number): number | null {
  const e = S[i]
  if (!e || e[1].length > 1) return null
  const m = /^\W*(?:See|=)\s+([^\[\]()]{2,60}?)[\]\s.;]*$/i.exec(e[1][0]) || /^\s*(?:\([^()]*\)[,.;\s]*)?\[([^\[\]]{2,60})\][\s.]*$/.exec(e[1][0])
  if (!m) return null
  const K = (n: string) => n.toLowerCase().normalize('NFD').replace(/[^a-z, ]/g, '').replace(/\s+/g, ' ').trim()
  if (smNames?.of !== S) { const q = new Map<string, number[]>(); S.forEach((x, k) => [x[0], ...x[0].split(/ or /)].forEach(n => { const a = K(n).replace(/[, ]+$/, ''); q.set(a, [...(q.get(a) ?? []), k]) })); smNames = { of: S, m: q } }
  const raw = m[1].replace(/^\W*(?:see )?(?:the )?/i, '').replace(/,?\s*\d+$/, ''), t = K(raw)
  for (const x of [t, t.replace(/s$/, ''), t + 's', t.replace(/ /g, ''), ...raw.split(/;| or | and |, /).map(K)]) {
    const q = (smNames.m.get(x.trim()) ?? []).filter(k => k !== i).sort((a, b) => S[b][1].join('').length - S[a][1].join('').length)[0]
    if (q !== undefined) return q
  }
  return null
}
const smLine = (t: string) => cut(t.replace(/^\(([^)]*)\)[,.;\s]*(\w?)/, (m, x: string, c: string) => /\d/.test(x) ? m : `“${x}”. ${c.toUpperCase()}`).replace(/^[a-z]/, c => c.toUpperCase()))
function follow(k: Kind, i: number, T?: Ty, S?: Sm) {
  for (let n = 0; n < 4; n++) { const j = k === 'ty' ? T?.[i]?.[2] : k === 'sm' && S ? smSee(S, i) : null; if (j == null) break; i = j }
  return i
}
const FILES: Record<Kind, string[]> = { ty: ['tyn/ix1.gz'], ea: ['fact.json'], sm: ['smith.gz'] }
const NOTE: Record<Kind, string> = {
  ty: 'Adapted from Tyndale Open Bible Dictionary, 2023, © Tyndale House Publishers. CC BY-SA 4.0. Book names are written out, and pictures and charts are left out. The original is free at tyndaleopenresources.com.',
  ea: 'Easton’s Bible Dictionary, 1897. Public domain, through Theographic Bible Metadata by Robert Rouse (CC BY-SA 4.0). An older work, so some of its views are dated.',
  sm: 'Smith’s Bible Dictionary, 1884. Public domain, from the CrossWire Bible Society. An older work, so some of its views are dated.',
}
// the list of one dictionary, A to Z
const lists = new Map<Kind, { of: unknown; l: Item[] }>()
function items(k: Kind, X: unknown): Item[] {
  const had = lists.get(k)
  if (had && had.of === X) return had.l
  const l = k === 'ty' ? (X as Ty).map((x, i) => ({ i, n: x[0], s: cut(x[1]) })) : k === 'sm' ? (X as Sm).map((x, i) => ({ i, n: x[0], s: smLine(x[1][0]) })) : eastons(X as Fact).slice()
  const c = new Intl.Collator('en').compare
  l.sort((a, b) => c(a.n, b.n)); lists.set(k, { of: X, l }); return l
}
export function find(l: Item[], q: string): Item[] {
  const w = plain(q.trim()), rx = new RegExp('(^|[^a-z])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), rank = (n: string) => { n = plain(n).replace(/ \(.*/, ''); return n === w ? 0 : n.startsWith(w) ? 1 : 2 }
  return l.filter(x => rx.test(plain(x.n))).sort((a, b) => rank(a.n) - rank(b.n)) // the list is A to Z already, and a sort keeps that
}

// library/dict/ty
export function Dictionary({ kind, back }: { kind: Kind; back: () => void }) {
  const X = useFile<unknown>(FILES[kind][0]), [q, setQ] = useKept('dict:q', ''), dq = useDeferredValue(q), [l, setL] = useKept('dict:l', 'a')
  const all = useMemo(() => X ? items(kind, X) : [], [kind, X]), rows = useMemo(() => dq.trim() ? find(all, dq) : all.filter(x => plain(x.n).replace(/^[^a-z]+/, '').startsWith(l)), [all, dq, l])
  const open = (i: number) => push(`library/dict/${kind}/${follow(kind, i, kind === 'ty' ? X as Ty : undefined, kind === 'sm' ? X as Sm : undefined)}`)
  const nx = nextLetter(l), id = `dict:${kind}:${dq.trim() || l}`
  return (
    <Page id={id} title="Bible dictionary" back={back} side={!q.trim() && X ? <Letters now={l} on={setL} /> : undefined}
      pin={<div className="flex flex-col gap-2"><Find q={q} set={setQ} hint="Find a word, person or place" /><Chips name="Dictionary" list={DICTS} now={kind} on={k => swap(`library/dict/${k}`)} /></div>}>
      {!X ? <Wait files={FILES[kind]} what="This dictionary" /> : <>
        <h2 className="pb-1 text-[.875rem] font-semibold text-muted" role={dq.trim() ? 'status' : undefined}>{dq.trim() ? rows.length ? `${rows.length.toLocaleString('en-US')} ${rows.length === 1 ? 'article' : 'articles'}` : `No article matches “${dq.trim()}”.` : l.toUpperCase()}</h2>
        <Steps key={id} id={id} list={rows} row={x => <li key={x.i}><Row t={x.n} s={x.s} onClick={() => open(x.i)} /></li>} />
        {!dq.trim() && !rows.length && <p className="py-4 text-muted">No articles begin with {l.toUpperCase()}.</p>}
        {!dq.trim() && nx && <button type="button" className="btn mt-4 w-full border border-control bg-surface" onClick={() => setL(nx)}>Next: {nx.toUpperCase()}</button>}
      </>}
      <Credit>{NOTE[kind]}</Credit>
    </Page>
  )
}

// library/dict/ty/300
export function Article({ kind, i, back }: { kind: Kind; i: number; back: () => void }) {
  const T = useFile<Ty>('tyn/ix1.gz'), part = `tyn/c${Math.floor(i / 150)}-1.gz`, P = useFile<[string, string[]][]>(kind === 'ty' ? part : null), S = useFile<Sm>(kind === 'sm' ? 'smith.gz' : null), F = useFile<Fact>(kind === 'ea' ? 'fact.json' : null), E = useFile<Eas>(kind === 'ea' ? 'eas.json' : null)
  // the other dictionaries come after this article, for the switch between them
  const S2 = useFile<Sm>(P || F ? 'smith.gz' : null) ?? S, F2 = useFile<Fact>(P || S ? 'fact.json' : null) ?? F, vm = useFile('conc/vmap.json')
  const a = useMemo(() => {
    if (kind === 'ty') { const x = P?.[i % 150]; return x ? { n: x[0], m: '', ps: paras(x[1]) } : null }
    if (kind === 'sm') { const x = S?.[i]; return x ? { n: x[0], m: '', ps: paras(x[1].map(t => t.replace(/, \u201c (?=[a-z])/g, ',” ').replace(/\bch\. (?=\()/g, ''))) } : null }
    const x = F && E ? easArticle(F, E, i) : null; return x && { ...x, ps: paras(x.ps) }
  }, [kind, i, P, S, F, E, vm])
  useEffect(() => { if (kind === 'sm' && S) { const j = follow('sm', i, undefined, S); if (j !== i) swap(`library/dict/sm/${j}`) } else if (kind === 'ty' && T) { const j = follow('ty', i, T); if (j !== i) swap(`library/dict/ty/${j}`) } }, [kind, i, S, T])
  const X = kind === 'ty' ? T : kind === 'sm' ? S : F, all = useMemo(() => X ? items(kind, X) : [], [kind, X]), at = all.findIndex(x => x.i === i)
  const twins = useMemo(() => { const h = a && head(a.n); return !h ? [] : DICTS.flatMap(([k, n]): [Kind, string, number][] => {
    if (k === kind) return [[k, n, i]]
    const l = k === 'ty' ? T && items(k, T) : k === 'sm' ? S2 && items(k, S2) : F2 && items(k, F2), y = l && l.find(x => head(x.n) === h && (k === 'ty' ? T![x.i][2] === undefined : k === 'sm' ? smSee(S2!, x.i) == null : true))
    return y ? [[k, n, y.i]] : [] }) }, [a, kind, i, T, S2, F2])
  const need = kind === 'ty' ? [part] : kind === 'sm' ? ['smith.gz'] : ['fact.json', 'eas.json']
  const near = (d: number) => { const x = all[at + d]; return at >= 0 && x ? <button type="button" className="btn min-w-0 flex-1 border border-control bg-surface" onClick={() => swap(`library/dict/${kind}/${follow(kind, x.i, T, S)}`)}><span className="truncate">{x.n}</span></button> : <span className="flex-1" /> }
  return (
    <Page id={`art:${kind}:${i}`} title={a?.n ?? all[at]?.n ?? 'Bible dictionary'} back={back}>
      {!a ? <Wait files={need} what="This article" /> : <>
        {twins.length > 1 && <div data-slide role="group" aria-label="Dictionary" className="mb-4 flex rounded-[14px] bg-chip p-1">{twins.map(([k, n, j]) => <button key={k} type="button" aria-pressed={k === kind} onClick={() => { if (k !== kind) swap(`library/dict/${k}/${j}`) }} className={`min-h-11 flex-1 rounded-[11px] text-center text-[.875rem] font-semibold ${k === kind ? 'bg-surface shadow-1' : 'text-ink2'}`}>{n}</button>)}</div>}
        {a.m && <p className="mb-3 text-[.9375rem] text-ink2">Meaning: {a.m}</p>}
        <Rich ps={a.ps} article={n => push(`library/dict/ty/${follow('ty', n, T)}`)} />
        {kind === 'ea' && <button type="button" className="btn mt-2 bg-chip" onClick={() => peek({ kind: i >= PLACES ? 'place' : 'person', id: easId(i) })}>About this {i >= PLACES ? 'place' : 'person'}</button>}
        <div className="mt-6 flex gap-2.5">{near(-1)}{near(1)}</div>
      </>}
      <Credit>{NOTE[kind]}</Credit>
    </Page>
  )
}
