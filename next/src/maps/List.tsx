import { useDeferredValue } from 'react'
import { bookName } from '../lib/bible'
import { peek } from '../lib/nav'
import { useStore } from '../lib/store'
import { Chips, Find, Page, useKept } from '../library/parts'
import { useEnts } from '../study/data'
import { Img, Seg2, Wait } from '../study/parts'
import { Icon } from '../ui/Icon'
import { ATLAS, cap, long, mapFor, mapOf, nameOf, useAtlas } from './atlas'
import { picture } from './Full'
import { Note, Sign } from './parts'
import type { AtMap } from './engine'

// Maps and journeys: the Atlas in Bible order, the map for the chapter in the reader first
type It = { id: string; t: string; r: string; y: string; plan?: boolean }
export default function List({ back }: { back: () => void }) {
  const A = useAtlas(), { E } = useEnts(), place = useStore('place'), { ver } = useStore('prefs'), [mode, setMode] = useKept<'maps' | 'jy'>('at:m', 'maps'), [kind, setKind] = useKept<string>('at:k', 'all'), [q, setQ] = useKept('at:q', ''), k = useDeferredValue(q).trim().toLowerCase(), J = mode === 'jy'
  const row = (m: AtMap): It => ({ id: m.id, t: m.t, r: m.r, y: m.y + (m.nonum ? '' : ` · ${m.stops.length} stops`), plan: !!m.plan }), has = (...t: string[]) => !k || t.join(' ').toLowerCase().includes(k)
  let secs: { n: string; g: string; c: string; l: It[] }[] = [], all = 0
  if (A && J) {
    all = A.jy.length
    secs = A.jg.filter(g => kind === 'all' || kind === g[2]).map(g => {
      const l = A.jy.filter(j => j.j === g[0]), own = l.filter(j => has(j.t, j.r, j.a, ...j.steps.map(x => x.b))), on = own.length || !g[1].toLowerCase().includes(k) ? own : l // the name of a group shows all of it
      return { n: g[1], g: g[2], c: String(on.length), l: on.map(j => ({ id: j.id, t: j.t, r: j.r, y: `${j.steps.length > 1 ? `${j.steps.length} steps` : `${cap(j.a)} to ${j.steps[0].b}`} · ${long(j.steps.reduce((a, x) => a + x.km, 0))}` })) }
    })
  } else if (A) {
    const maps = [...A.maps]; maps.splice(maps.findIndex(m => m.id === 'churches'), 0, ...A.jy.filter(j => !j.id.startsWith('j-')).map(j => mapOf(A, j.id)!)); all = maps.length
    secs = A.sec.filter(s => kind === 'all' || kind === s[0]).map(s => { const l = maps.filter(m => m.s === s[0] && has(m.t, m.r, m.y, ...m.stops.map(x => nameOf(E, x)))).map(row); return { n: s[1], g: s[0], c: `${l.length} ${l.length === 1 ? 'map' : 'maps'}`, l } })
  }
  secs = secs.filter(s => s.l.length)
  const mine = A && !J && !k && kind === 'all' ? mapFor(A, place.b, place.c) : null, hint = J ? 'Search people, places or journeys' : 'Search maps or places'
  const Line = ({ x, end = true }: { x: It; end?: boolean }) => <><span className="h-[69px] w-[92px] flex-none overflow-hidden rounded-[10px] bg-chip"><Img src={picture(x.id)} alt="" className="h-full w-full object-cover" /></span><span className="min-w-0 flex-1"><span className="block text-[1rem] leading-snug font-semibold">{x.t}{x.plan && <span className="ml-1.5 inline-block rounded-md bg-tint px-2 py-px align-[2px] text-[.75rem] font-semibold text-primary">City plan</span>}</span><span className="block text-[.84375rem] text-muted">{x.r}</span><span className="block text-[.78125rem] font-medium text-muted">{x.y}</span></span>{end && <span className="flex-none text-muted"><Icon n="next" size={18} /></span>}</>
  return (
    <Page id={`atlas${mode}${kind}`} title="Maps and journeys" back={back} pin={<div className="flex flex-col gap-2.5">
      <p className="text-[.9375rem] text-muted">{A ? `${all} ${J ? 'journeys' : 'Bible maps'} in Bible order` : ' '}</p>
      <div className="[&>div]:flex [&_button]:flex-1"><Seg2 name="Show" list={[['maps', 'Maps'], ['jy', 'Journeys']]} now={mode} on={setMode} /></div>
      <Find q={q} set={setQ} hint={hint} /><Chips name="Part of the Bible" list={[['all', 'All'], ['ot', 'Old Testament'], ['gospels', 'Gospels'], ['acts', 'Acts']]} now={kind} on={setKind} />
    </div>}>
      {!A && <Wait f={ATLAS} what="The maps" />}
      {mine && <button type="button" onClick={() => peek({ kind: 'map', id: mine.jid ?? mine.id })} className="card mt-1 mb-1 w-full p-3"><span className="mb-2 flex items-center gap-2 text-[.9375rem] font-bold text-primary"><span className="flex h-8 w-8 flex-none items-center justify-center rounded-[9px] bg-primary text-on-primary"><Sign n="map" size={18} /></span>For {bookName(place.b, ver)} {place.c} in your reader</span><span className="flex items-center gap-3.5"><Line x={row(mine)} end={false} /></span></button>}
      {secs.map(s => <section key={s.n} aria-label={s.n}><h2 className="mt-5 mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-serif text-[1.3125rem] leading-snug font-bold"><span className="flex h-9 w-9 flex-none items-center justify-center rounded-[11px] bg-tint text-primary"><Sign n={s.g} /></span><span className="min-w-0 break-words">{s.n}</span><span className="ml-auto flex-none rounded-full bg-chip px-2.5 py-1 font-sans text-[.8125rem] font-semibold text-muted">{s.c}</span></h2>
        <ul className="md:grid md:grid-cols-2 md:gap-x-6">{s.l.map(x => <li key={x.id}><button type="button" onClick={() => peek({ kind: 'map', id: x.id })} className="flex w-full items-center gap-3.5 py-2.5"><Line x={x} /></button></li>)}</ul></section>)}
      {A && !secs.length && <p role="status" className="py-6 text-muted">Nothing matches. Try a place name, like Ephesus.</p>}
      <Note>Routes: Dr. Leen Ritmeyer, © United Bible Societies, CC BY-SA 4.0, adapted; a few are drawn by hand. All routes, borders and areas are approximate. Places: OpenBible.info and Theographic.</Note>
    </Page>
  )
}
