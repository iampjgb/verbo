import { push, type At } from '../lib/nav'
import { useEnts } from '../study/data'
import { tellNext } from '../study/parts'
import type { Best, Open } from './types'

// The other buttons of the best match: Family and Map of a person, Map of a place or an event, All verses of a word
export default function BestMore({ B, open, done, cls }: { B: Best; open: (o: Open) => void; done: () => void; cls: string }) {
  const { E } = useEnts()
  if (B.kind === 'word') return <button type="button" className={cls} onClick={() => open({ at: tellNext({ kind: 'word', id: B.id }, { tab: 'uses' }) })}>All verses</button>
  const f = E?.get(B.id); if (!E || !f) return null
  const p = f.kind === 'person' ? E.prof.p[f.n] : undefined, n = p ? [p.f, p.m, p.s, p.sib, p.hs, p.c].reduce((a, l) => a + (l?.length ?? 0), 0) : 0, at = f.kind === 'place' ? f.n : f.kind === 'person' ? p?.bp : E.prof.ev[f.n]?.pl?.[0], here = at != null && E.get('fl' + at)?.at
  return <>
    {n > 0 && <button type="button" className={cls} onClick={() => open({ at: tellNext({ kind: 'person', id: B.id } satisfies At, { tab: 'family' }) })}>Family · {n}</button>}
    {here && <button type="button" className={cls} onClick={() => { done(); push('library/map/fl' + at) }}>Map</button>}
  </>
}
