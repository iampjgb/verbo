import { peek } from '../lib/nav'
import { useEnts } from '../study/data'
import { Body, Head, Msg, Wait } from '../study/parts'
import { parse } from '../study/text'
import { ATLAS, cap, fit, mapOf, nameOf, openAtlas, peekAt, thumb, useAtlas } from './atlas'
import { Badge, Dot, Small } from './parts'
import { V3 } from '../lib/data'

// a map or journey of the Atlas, in the small drawer: what it shows, and its first three stops
export default function MapPeek({ id }: { id: string }) {
  const A = useAtlas(), { E } = useEnts(), m = mapOf(A, id)
  if (!m) return <><Head title={A ? 'Map' : 'Opening…'} /><Body>{A ? <Msg>Verbo has no map for this.</Msg> : <Wait f={ATLAS} what="The maps" />}</Body></>
  const S = m.steps, n = S?.length ?? m.stops.length, unit = S ? 'step' : m.nonum ? 'place' : 'stop'
  const rows = S ? S.slice(0, 3).map((x, i) => ({ t: cap(`${i ? S[i - 1].b : m.a} to ${x.b}`), k: x.k, r: x.r })) : m.stops.slice(0, 3).map(x => ({ t: nameOf(E, x), k: x.k, r: x.r ?? '' }))
  return (
    <>
      <Head title={m.t} sub={[m.r, m.y].filter(Boolean).join(' · ')} />
      <Body>
        {m.plan ? <img src={`${V3}data/${thumb(id)}`} alt="" className="pic h-50 w-full rounded-2xl object-cover" /> : <Small h={200} name={`Map: ${m.t}`} op={w => { const v = fit(m, w, 200, 1); return { ...v, span: v.span * 1.05, era: m.e, at: m, max: 14, areas: m.areas ?? [], scale: false } }} />}
        <button type="button" className="btn mt-3 w-full bg-primary text-on-primary" onClick={() => openAtlas(id)}>Open map</button>
        <h3 className="mt-5 mb-1 text-[.875rem] font-semibold text-muted">{n} {unit}{n === 1 ? '' : 's'}</h3>
        {rows.map((x, i) => <button key={i} type="button" className="flex min-h-12 w-full items-center gap-3 py-1.5" onClick={() => { const a = x.k == null ? parse(x.r) : null; if (x.k != null) peekAt(x.k); else if (a) peek(a) }}>{!S && m.nonum ? <Dot /> : <Badge n={i + 1} />}<span className="min-w-0 flex-1 text-[.96875rem] font-semibold">{x.t}</span><span className="text-[.8125rem] text-muted">{x.r}</span></button>)}
      </Body>
    </>
  )
}
