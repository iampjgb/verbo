import { useDeferredValue, useMemo } from 'react'
import { peek } from '../lib/nav'
import { useFile } from './files'
import { Chips, Credit, Find, Letters, Page, Row, Steps, Wait, nextLetter, useKept } from './parts'

type Index = [string, number, number][] // name, subtopics, references
type Fact = { p: [string, string, number][]; pl: [string, string, number][] }
type Kind = 'all' | 'p' | 'l'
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
// library/topics
export function Topics({ back }: { back: () => void }) {
  const T = useFile<Index>('topics/index.json'), [q, setQ] = useKept('top:q', ''), dq = useDeferredValue(q).trim().toLowerCase(), [l, setL] = useKept('top:l', 'a'), [kind, setKind] = useKept<Kind>('top:k', 'all'), F = useFile<Fact>(kind === 'all' ? null : 'fact.json')
  const all = useMemo(() => { if (!T) return []; const k = kind === 'all' || !F ? null : kinds(F, T); return T.map((t, i) => ({ i, t })).filter(x => x.t[1] && (!k || k[x.i] === kind)) }, [T, F, kind])
  const rows = useMemo(() => dq ? all.filter(x => x.t[0].toLowerCase().includes(dq)).sort((a, b) => +b.t[0].toLowerCase().startsWith(dq) - +a.t[0].toLowerCase().startsWith(dq)) : all.filter(x => x.t[0].toLowerCase().startsWith(l)), [all, dq, l])
  const nx = nextLetter(l), id = `top:${kind}:${dq || l}`, wait = !T || (kind !== 'all' && !F)
  return (
    <Page id={id} title="Topics" back={back} side={!q.trim() && !wait ? <Letters now={l} on={setL} /> : undefined} pin={<div className="flex flex-col gap-2"><Find q={q} set={setQ} hint="Find a topic" /><Chips name="Show" list={[['all', 'A to Z'], ['p', 'People'], ['l', 'Places']]} now={kind} on={setKind} /></div>}>
      {wait ? <Wait files={kind === 'all' ? ['topics/index.json'] : ['topics/index.json', 'fact.json']} what="The list of topics" /> : <>
        <h2 className="pb-1 text-[.875rem] font-semibold text-muted" role={dq ? 'status' : undefined}>{dq ? rows.length ? `${rows.length.toLocaleString('en-US')} ${rows.length === 1 ? 'topic' : 'topics'}` : `No topic matches “${q.trim()}”.` : l.toUpperCase()}</h2>
        <Steps key={id} id={id} list={rows} row={x => <li key={x.i}><Row t={x.t[0]} s={`${x.t[2].toLocaleString('en-US')} ${x.t[2] === 1 ? 'reference' : 'references'}`} onClick={() => peek({ kind: 'topic', id: String(x.i) })} /></li>} />
        {!dq && !rows.length && <p className="py-4 text-muted">Nothing here begins with {l.toUpperCase()}.</p>}
        {!dq && nx && <button type="button" className="btn mt-4 w-full border border-control bg-surface" onClick={() => setL(nx)}>Next: {nx.toUpperCase()}</button>}
      </>}
      <Credit>From Nave’s Topical Bible by Orville J. Nave (public domain), as data from BradyStephenson/bible-data (CC BY 4.0).</Credit>
    </Page>
  )
}
