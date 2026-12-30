import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { peek } from '../lib/nav'
import { held, isBad, useFile } from './files'
import gen from './gen.json'
import { Chips, Credit, Find, Letters, Page, Steps, Wait, nextLetter, useKept } from './parts'
import { Icon } from '../ui/Icon'

// Strong's Greek and Hebrew words, by the live app's rules (lexStep, dcVals, dcRow)
type Lex = Record<string, [string, string, string, string, string, number?]> // word, sound, grammar, gloss, meaning, uses
export type Word = { k: string; num: string; lem: string; fold: string; tr: string; key: string; gl: string; n: number }
const strip = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]/g, '')
const FIN: Record<string, string> = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ', 'ς': 'σ' }
const fold = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f\u0591-\u05C7]/g, '').toLowerCase().replace(/[\u05DA\u05DD\u05DF\u05E3\u05E5\u03C2]/g, c => FIN[c]).replace(/[^\u0370-\u03ff\u1f00-\u1fff\u05d0-\u05ea]/g, '')
const num = (k: string) => k.replace(/^([GH])0*(\d+).*$/, '$1$2')
let list: Word[] | null = null, busy: Promise<void> | null = null
// 14,000 words, in short steps, so a tap at that moment doesn't wait for all of them
async function make(G: Lex, H: Lex) {
  const N = gen.lexN.split(' '), fix = new Map<string, number>(); for (let i = 0; i < N.length; i += 2) fix.set(N[i], +N[i + 1])
  const out: Word[] = [], seen = new Set<string>()
  let t0 = performance.now(), i = 0
  for (const L of [H, G]) for (const k in L) {
    if (!(++i & 63) && performance.now() - t0 > 8) { await new Promise(r => setTimeout(r, 0)); t0 = performance.now() }
    const e = L[k], m = num(k), key = strip(e[1] || '')
    if (/^N:/.test(e[2] || '') || !key || seen.has(m + '|' + e[3])) continue
    seen.add(m + '|' + e[3])
    const lem = String(e[0]).split(',')[0]
    out.push({ k, num: m, lem, fold: fold(lem), tr: String(e[1] || '').replace(/\./g, ''), key, gl: String(e[3] || '').toLowerCase(), n: (/^[GH]\d+[GHI]?$/.test(k) && fix.get(m)) || e[5] || 0 })
  }
  list = out.sort((a, b) => b.n - a.n || (a.tr < b.tr ? -1 : 1))
}
const POS: Record<string, string> = { INTJ: 'interjection', PART: 'particle', NEG: 'particle', INTG: 'question word', DEMP: 'pronoun', RELP: 'pronoun', PERP: 'pronoun', V: 'verb', N: 'noun', A: 'adjective', ADV: 'adverb', PREP: 'preposition', CONJ: 'conjunction', COND: 'conjunction', PRT: 'particle', INJ: 'interjection', T: 'article', P: 'pronoun', R: 'pronoun', C: 'pronoun', D: 'pronoun', I: 'pronoun', K: 'pronoun', Q: 'pronoun', S: 'pronoun', X: 'pronoun', F: 'pronoun' }
const pos = (c: string) => [/^A:/.test(c) ? 'Aramaic' : /^H:/.test(c) ? 'Hebrew' : /^G:/.test(c) ? 'Greek' : '', POS[(c.split(':')[1] || '').split(/[-\s/]/)[0].toUpperCase()] || '']
const some = (n: number, a: string) => n ? `${n.toLocaleString('en-US')} ${a}${n === 1 ? '' : 's'}` : ''
type Kind = 'all' | 'G' | 'H'
type Group = { t: string; rows: { w: Word; s?: string }[] }

function search(q: string, all: Word[], kind: Kind, F: Record<string, [number[], number[]]> | undefined): Group[] {
  const ok = (x: Word) => kind === 'all' || x.k[0] === kind, out: Group[] = [], add = (t: string, rows: Group['rows']) => { if (rows.length) out.push({ t, rows }) }
  const d = q.replace(/\s+/g, '')
  if (/^[gh]?\d+$/.test(d)) { const n = d.replace(/^([gh]?)0+(?=\d)/, '$1'); add('Strong’s number', all.filter(x => ok(x) && (x.num.toLowerCase() === n || x.num.slice(1) === n)).slice(0, 20).map(w => ({ w }))); return out }
  if (/[\u0370-\u03FF\u1F00-\u1FFF\u0590-\u05FF]/.test(q)) { const f = fold(q); add('Matches', all.filter(x => ok(x) && (x.lem.startsWith(q) || (f && x.fold.startsWith(f)))).map(w => ({ w }))); return out }
  const seen = new Set<string>(), ent = /^[a-z]+$/.test(q) ? F?.[q] : null, V = held<number[][]>('conc/vmap.json')
  if (ent && V) { // what the KJV translates with this word, most verses first
    const by = new Map<string, Word>(); for (const x of all) if (!by.has(x.num)) by.set(x.num, x)
    let ot = 0; for (let b = 0; b < 39; b++) for (const n of V[b]) ot += n
    const cnt = new Map<string, number>(); let g = 0
    ent[0].forEach((x, i) => { g += x; const s = ent[1][i]; if (s) { const k = (g < ot ? 'H' : 'G') + s; cnt.set(k, (cnt.get(k) ?? 0) + 1) } })
    const rows = [...cnt].sort((a, b) => b[1] - a[1]).flatMap(([k, n]) => { const w = by.get(k); if (!w || !ok(w)) return []; seen.add(k); return [{ w, s: [pos((held<Lex>(`lex/${k[0]}.json`) ?? {})[w.k]?.[2] ?? '')[1], some(n, 'verse')].filter(Boolean).join(' · ') }] })
    add(`Translated “${q}” in the KJV`, rows)
  }
  const tk = strip(q), rx = new RegExp('(^|[^a-z])' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)')
  add(out.length ? 'Related' : 'Matches', all.filter(x => ok(x) && !seen.has(x.num) && (rx.test(x.gl) || (tk.length >= 3 && x.key === tk) || (tk.length >= 4 && x.key.startsWith(tk)))).sort((a, b) => b.n - a.n || (a.key < b.key ? -1 : 1)).filter(x => !seen.has(x.num) && !!seen.add(x.num)).map(w => ({ w })))
  return out
}
// library/words
export function Words({ back }: { back: () => void }) {
  const G = useFile<Lex>('lex/G.json'), H = useFile<Lex>('lex/H.json'), vm = useFile('conc/vmap.json'), [q, setQ] = useKept('lex:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [l, setL] = useKept('lex:l', 'a'), [kind, setKind] = useKept<Kind>('lex:k', 'all'), [, redo] = useState(0)
  useEffect(() => { if (list || !G || !H) return; let on = true; busy ??= make(G, H); void busy.then(() => on && redo(1)); return () => { on = false } }, [G, H])
  const en = /^[a-z]+$/.test(dq) ? `conc/en/${dq[0]}.json` : null, F = useFile<Record<string, [number[], number[]]>>(en), all = list
  const groups = useMemo<Group[]>(() => {
    if (!all) return []
    if (dq) return search(dq, all, kind, F)
    const seen = new Set<string>()
    return [{ t: l.toUpperCase(), rows: all.filter(x => (kind === 'all' || x.k[0] === kind) && x.key[0] === l && x.key.length > 1 && !x.gl.startsWith('[')).sort((a, b) => a.key < b.key ? -1 : a.key > b.key ? 1 : b.n - a.n).filter(x => !seen.has(x.num) && !!seen.add(x.num)).map(w => ({ w })) }]
  }, [all, dq, l, kind, F, vm])
  const row = ({ w, s }: { w: Word; s?: string }) => { const e = (w.k[0] === 'G' ? G : H)?.[w.k], gl = String(e?.[3] || '').split(':')[0].trim() || w.tr; return (
    <li key={w.k}><button type="button" onClick={() => peek({ kind: 'word', id: w.k.slice(0, 5) })} className="flex min-h-14 w-full items-center gap-3 rounded-xl py-2">
      <span className="w-[6.4rem] flex-none"><span lang={w.k[0] === 'H' ? 'he' : 'el'} dir={w.k[0] === 'H' ? 'rtl' : 'ltr'} className={`block text-left leading-snug [overflow-wrap:anywhere] ${w.lem.length > 9 ? 'text-[1rem]' : w.lem.length > 6 ? 'text-[1.125rem]' : 'text-[1.3125rem]'}`}>{w.lem}</span><span className="block text-[.8125rem] text-muted">{w.tr}</span></span>
      <span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{gl[0]?.toUpperCase() + gl.slice(1)}</span><span className="block text-[.8125rem] text-muted">{[w.num, s ?? pos(e?.[2] ?? '').filter(Boolean).join(' '), s ? '' : some(w.n, 'use')].filter(Boolean).join(' · ')}</span></span>
      <span className="text-muted"><Icon n="next" size={18} /></span></button></li>) }
  const id = `lex:${kind}:${dq || l}`, nx = nextLetter(l), wait = !all
  return (
    <Page id={id} title="Greek and Hebrew words" back={back} side={!q.trim() && !wait ? <Letters now={l} on={setL} /> : undefined} pin={<div className="flex flex-col gap-2"><Find q={q} set={setQ} hint="Find a word, meaning or number" /><Chips name="Language" list={[['all', 'All'], ['G', 'Greek'], ['H', 'Hebrew']]} now={kind} on={setKind} /></div>}>
      {wait ? <Wait files={['lex/G.json', 'lex/H.json']} what="The dictionary" /> : <>
        {!groups.length && <p role="status" className="py-4 text-muted">{en && !F && !isBad(en) ? 'Searching…' : `No word matches “${q.trim()}”.`}</p>}
        {groups.map(g => <section key={g.t} className="mb-4"><h2 className="pb-1 text-[.875rem] font-semibold text-muted">{g.t}</h2>{g.rows.length ? <Steps key={id + g.t} id={id + g.t} list={g.rows} first={dq ? 20 : 40} row={row} /> : <p className="py-4 text-muted">No words begin with {l.toUpperCase()}.</p>}</section>)}
        {!dq && nx && <button type="button" className="btn mt-2 w-full border border-control bg-surface" onClick={() => setL(nx)}>Next: {nx.toUpperCase()}</button>}
      </>}
      <Credit>Greek and Hebrew: Strong’s dictionaries (James Strong, 1890, public domain) and STEPBible.org lexicons and word forms (CC BY 4.0).</Credit>
    </Page>
  )
}
