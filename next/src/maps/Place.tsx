import type { Ent } from '../study/data'
import { useKept } from '../study/parts'
import { bare, eraOf, openPlace, spanOf, useMap } from './atlas'
import { FullButton, Geo, Small, ThenNow } from './parts'

// the map in the drawer of a place; for an event, of where it happened, and for a person, of the birthplace. y is the year, for the time the map shows
export default function PlaceMap({ f, k, y }: { f: Ent; k: 'person' | 'place' | 'event'; y?: number | null }) {
  const [now, setNow] = useKept('now', false), { R } = useMap(now), g = f.at!, era = k === 'place' ? R ? eraOf(R.P, f.n) : 'nt' : y != null && y < -330 ? 'ot' : 'nt', of = bare(f.name)
  return (
    <section aria-label="Map" className="mb-3">
      <Small h={k === 'place' ? 240 : 200} now={now} name={`Map of ${of} and the places around it`} op={w => ({ lat: g[0], lon: g[1], span: spanOf(f, .38), main: f.n, era, block: [[w - 140, (k === 'place' ? 240 : 200) - 54, 140, 54], [w - 58, 0, 58, 58]] })}>
        <FullButton go={() => { if (R) openPlace(R.P, f.n, era, now) }} /><ThenNow now={now} on={setNow} className="right-2.5 bottom-2.5" />
      </Small>
      {k !== 'place' && <p className="mt-2 mb-1.5 text-[.875rem]"><b className="font-semibold">{of}</b> <span className="text-muted">{k === 'event' ? 'where it happened' : 'birthplace'}</span></p>}
      <div className="mt-2"><Geo g={g} near={f.near} /></div>
    </section>
  )
}
