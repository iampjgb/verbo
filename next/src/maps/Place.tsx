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

// the map in a full profile: taller, with one line below that says what and where the place is today
export function PageMap({ f, k, y, today }: { f: Ent; k: 'person' | 'place' | 'event'; y?: number | null; today?: [string, string?] }) {
  const [now, setNow] = useKept('now', false), { R } = useMap(now), g = f.at!, era = y != null && y < -330 ? 'ot' : 'nt', of = bare(f.name), co = (n: number, a: string, b: string) => `${Math.abs(n).toFixed(3)}° ${n >= 0 ? a : b}`
  const cap = k !== 'place' ? of : today ? today[0] + (today[1] ? `, near ${today[1]}` : '') : f.near ? 'Possible location' : 'Location', cap2 = k === 'event' ? 'where it happened' : k === 'person' ? 'birthplace' : today ? `today${f.near ? ', possible location' : ''}` : ''
  return <>
    <Small h={270} max={720} now={now} name={`Map of ${of} and the places around it`} op={w => ({ lat: g[0], lon: g[1], span: spanOf(f, .42), main: f.n, era, block: [[w - 140, 216, 140, 54], [w - 58, 0, 58, 58]] })}>
      <FullButton go={() => { if (R) openPlace(R.P, f.n, era, now) }} /><ThenNow now={now} on={setNow} className="right-[10px] bottom-[10px]" />
    </Small>
    <div className="-mt-[6px] flex items-center gap-[12px] px-[4px] text-[.90625rem] leading-[1.4] font-medium txl:flex-wrap"><span className="min-w-0 flex-1 txl:flex-[1_1_100%]"><b className="font-semibold">{cap}</b>{cap2 && <> <i className="font-normal text-muted not-italic">{cap2}</i></>}<small className="block text-[.8125rem] font-normal text-muted">{co(g[0], 'N', 'S')}, {co(g[1], 'E', 'W')}</small></span><Geo g={g} link /></div>
  </>
}
