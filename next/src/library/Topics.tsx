import { useDeferredValue, useMemo, type ReactNode } from 'react'
import { peek, push } from '../lib/nav'
import { useThemes, type Ix } from '../study/themes'
import { Icon } from '../ui/Icon'
import { useFile } from './files'
import { Chips, Credit, Find, Letters, Page, Steps, Wait, nextLetter, useKept } from './parts'

type Index = [string, number, number][] // name, subtopics, references
type Fact = { p: [string, string, number][]; pl: [string, string, number][] }
type Kind = 'th' | 'all' | 'p' | 'l'
const nrm = (t: string) => t.toLowerCase().replace(/\s*\(.*\)\s*$/, '').replace(/[^a-z ]/g, ' ').replace(/\b(the|of)\b/g, ' ').replace(/\s+/g, ' ').trim()
// which topics are a person or a place: by name, or by a name Easton's gives as "also called" (tpNK, tpKind)
let made: { of: Fact; k: string[] } | null = null
function kinds(F: Fact, T: Index): string[] {
  if (made?.of === F) return made.k
  const m = new Map<string, [number, number]>()
  const add = (n: string, pl: number, c: number) => { const a = m.get(n) ?? [-1, -1]; a[pl] = Math.max(a[pl], c); m.set(n, a) }
  ;[F.p, F.pl].forEach((l, pl) => l.forEach(x => { const b = nrm(x[0]); add(b, pl, +x[2] || 0); for (const a of (x[1] || '').matchAll(/(?:called also|also called)\s+([A-Z][a-z'\-]+)/g)) if (nrm(a[1]) !== b) add(nrm(a[1]), pl, +x[2] || 0) }))
  const k = T.map(([n]) => {
    const c = /^([^,(]+),\s*([^,(]+)$/.exec(n.trim()), a = [m.get(nrm(n)), c ? m.get(nrm(`${c[2]} ${c[1]}`)) : undefined].filter(x => !!x)
    if (!a.length) return 't'
    return Math.max(...a.map(x => x[1])) > Math.max(0, ...a.map(x => x[0])) || n === 'Canaan' || a.every(x => x[0] < 0) ? 'l' : 'p'
  })
  made = { of: F, k }; return k
}
// a Nave's topic, or a theme (th); part: a part of a theme that has the words
type Item = { k: 'p' | 'l' | 't'; name: string; sub: string; i?: number; th?: number; part?: number }
const NINE = ['His nature, names and work', 'Who he is and what he did', 'His titles and ministry', 'Places, animals, plants, time', 'Body, work, family, feelings', 'What went wrong, and the remedy', 'Israel and the church', 'Faith, character, prayer', 'Judgment, heaven, hope']
const az = (t: string) => t.replace(/^The (?=[A-Za-z])/, '').toLowerCase(), some = (n: number, a: string, b: string) => `${n.toLocaleString('en-US')} ${n === 1 ? a : b}`
const shift = (p: Ix['p'][number]) => (p[7] || p[5].length) - p[5].length // a first part without a name is not in the list of names
let order: Intl.Collator | null = null
// the list of a letter, or what matches the words. Themes stand between Nave's topics; one that both have is shown once, as the theme
function list(T: Index, k: string[] | null, X: Ix | undefined, q: string, l: string, kind: Kind): Item[] {
  const out: Item[] = [], both = new Set(X?.p.map(p => p[3]).filter(n => n >= 0) ?? [])
  if (X && kind === 'all') X.p.forEach((p, i) => {
    if (p[3] >= 0 && k && k[p[3]] !== 't') return
    if (q ? p[0].toLowerCase().includes(q) : az(p[0])[0] === l) out.push({ k: 't', name: p[0], sub: p[1], th: i })
    else if (q) { const n = p[5].findIndex(x => x.toLowerCase().includes(q)); if (n >= 0) out.push({ k: 't', name: p[5][n], sub: `In ${p[0]}`, th: i, part: n + shift(p) }) }
  })
  const nave: Item[] = []
  T.forEach((t, i) => { const n = t[0].toLowerCase(), me = (k?.[i] ?? 't') as Item['k']; if (!(q ? n.includes(q) : n[0] === l) || (kind !== 'all' && k && me !== kind) || (X && kind === 'all' && me === 't' && both.has(i))) return; nave.push({ k: me, name: t[0], sub: t[1] ? `${some(t[1], 'entry', 'entries')} · ${some(t[2], 'reference', 'references')}` : 'See other topics', i }) })
  if (!q) { order ??= new Intl.Collator('en'); return [...nave, ...out].sort((a, b) => order!.compare(az(a.name), az(b.name))) }
  nave.sort((a, b) => +!a.name.toLowerCase().startsWith(q) - +!b.name.toLowerCase().startsWith(q) || T[b.i!][2] - T[a.i!][2])
  const w = (x: Item) => { const n = az(x.th != null ? X!.p[x.th][0] : x.name); return (n === q ? 0 : n.startsWith(q) ? 1 : 2) + (x.th == null ? .5 : 0) + (x.part != null ? 3 : 0) }
  return [...out, ...nave].map((x, i) => [w(x), i, x] as const).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2])
}
const ICON: Record<Item['k'], [string, string]> = { p: ['M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8M4.500 20.500c1.200-3.800 4-5.600 7.500-5.600s6.300 1.800 7.500 5.600', 'bg-tint text-primary'], l: ['M12 21.500s-7-6.200-7-11.800a7 7 0 0 1 14 0c0 5.600-7 11.800-7 11.800z', 'bg-[rgba(40,110,160,.12)] text-ref'], t: ['M5 7h14M5 12h14M5 17h10', 'bg-[color-mix(in_srgb,var(--word)_12%,transparent)] text-[var(--word)]'] }
export const TopicRow = ({ t, s, icon, go }: { t: string; s: string; icon?: Item['k']; go: () => void }) => <button type="button" onClick={go} className="flex min-h-[56px] w-full items-center gap-[12px] py-[8px]">{icon && <span aria-hidden="true" className={`flex h-[40px] w-[40px] flex-none items-center justify-center rounded-full ${ICON[icon][1]}`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={ICON[icon][0]} /></svg></span>}<span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{t}</span><span className="mt-[2px] line-clamp-2 text-[.8125rem] text-muted">{s}</span></span><span className="text-muted"><Icon n="next" size={16} /></span></button>
export const THEMES = 'From the Dictionary of Bible Themes, edited by Martin H. Manser (CC BY-SA 4.0), adapted.'

// library/topics
export function Topics({ back }: { back: () => void }) {
  const T = useFile<Index>('topics/index.json'), X = useThemes(), [q, setQ] = useKept('top:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [l, setL] = useKept('top:l', 'a'), [picked, setKind] = useKept<Kind>('top:k', 'th'), kind = dq && picked === 'th' ? 'all' : picked, F = useFile<Fact>(kind === 'th' ? null : 'fact.json')
  const k = useMemo(() => T && F ? kinds(F, T) : null, [T, F]), wait = kind === 'th' ? !X : !T || !F, rows = useMemo(() => wait || !T || kind === 'th' ? [] : list(T, k, X, dq, l, kind), [T, X, k, dq, l, kind, wait]), nx = nextLetter(l), id = `top:${kind}:${dq || l}`
  let body: ReactNode
  if (wait) body = <Wait files={kind === 'th' ? ['dbt/ix1.gz'] : ['topics/index.json', 'fact.json']} what="The list of topics" />
  else if (kind === 'th') body = <div className="mt-[6px] mb-[18px] grid grid-cols-2 gap-[10px] txl:grid-cols-1">{X!.g.map((g, i) => <button key={g} type="button" onClick={() => push('library/themes/' + i)} className="card min-h-[74px] px-[14px] py-[13px] last:odd:col-span-full"><b className="block text-[.96875rem] leading-[1.3] font-semibold">{g}</b><span className="mt-[3px] block text-[.8125rem] leading-[1.35] text-muted">{NINE[i]}</span></button>)}</div>
  else body = <>
    <h2 className="pb-1 text-[.875rem] font-semibold text-muted" role={dq ? 'status' : undefined}>{dq ? rows.length ? some(rows.length, 'topic', 'topics') : `No topic matches “${q.trim()}”${kind !== 'all' ? ' in this filter' : ''}.` : l.toUpperCase()}</h2>
    <Steps key={id} id={id} list={rows} row={x => <li key={x.i != null ? 'n' + x.i : `t${x.th}.${x.part ?? ''}`}><TopicRow t={x.name} s={x.sub} icon={x.k} go={() => { const th = x.th ?? (x.k === 't' && X ? X.p.findIndex(p => p[3] === x.i) : -1); peek(th >= 0 ? { kind: 'theme', id: String(th), ...(x.part != null ? { s: x.part } : {}) } : { kind: 'topic', id: String(x.i) }) }} /></li>} />
    {!dq && !rows.length && <p className="py-4 text-muted">No topics under {l.toUpperCase()} in this filter.</p>}
    {!dq && nx && <button type="button" className="btn mt-4 w-full border border-control bg-surface" onClick={() => setL(nx)}>Next: {nx.toUpperCase()}</button>}
  </>
  return (
    <Page id={id} title="Topics" back={back} side={!q.trim() && !wait && kind !== 'th' ? <Letters now={l} on={setL} /> : undefined} pin={<div className="flex flex-col gap-2"><Find q={q} set={setQ} hint="Find a topic" /><Chips name="Show" list={[['th', 'By theme'], ['all', 'A to Z'], ['p', 'People'], ['l', 'Places']]} now={kind} on={setKind} /></div>}>
      {body}
      <Credit>{THEMES} People, places and more topics from Nave’s Topical Bible by Orville J. Nave (public domain), as data from BradyStephenson/bible-data (CC BY 4.0).</Credit>
    </Page>
  )
}
