import { useMemo } from 'react'
import type { Ents } from '../study/data'
import { Img, useKept } from '../study/parts'
import { V3 } from '../lib/data'
import { journeysOf, mapFor, openAtlas, openMap, thumb, useAtlas, type View } from './atlas'
import { Small, ThenNow } from './parts'

// Study's Places: the places of the verse or chapter on a map, then the map and the journeys of the Atlas for it. ids: l637, in reading order; v is 0 for a chapter
export default function ChapterMap({ b, c, v, ids, E }: { b: number; c: number; v: number; ids: string[]; E: Ents }) {
  const A = useAtlas(), [now, setNow] = useKept('mapNow', false), pl = useMemo(() => ids.flatMap(i => { const f = E.get('f' + i); return f?.at ? [f] : [] }), [ids.join(), E]), m = mapFor(A, b, c), whole = !v && !!m?.lines?.length, era = b < 39 ? 'ot' : 'nt'
  const all = whole ? [...m.stops.map(s => s.g), ...m.lines!.flatMap(l => l.p)] : pl.map(f => f.at!), x = (i: number, f: (...n: number[]) => number) => f(...all.map(g => g[i])), H = 210
  const look = (w: number): View => { const a = x(0, Math.min), z = x(0, Math.max), l = x(1, Math.min), r = x(1, Math.max), lat = (a + z) / 2, K = Math.cos(lat * Math.PI / 180); return { lat, lon: (l + r) / 2, span: Math.max(.2, Math.min(30, H / Math.min(H * .72 / Math.max(z - a, .12), w * .8 / (Math.max(r - l, .12) * K)))) } }
  if (!pl.length) return null
  const nums = m && !m.nonum ? m.stops.flatMap((s, i) => pl.some(f => f.n === s.k) ? [i + 1] : []) : [], steps = (n: number) => `${n} ${n === 1 ? 'step' : 'steps'}`
  const js = journeysOf(A, b, c).filter(j => j.id !== (m?.jid ?? m?.id) && (!v || j.steps.some(s => holds(s.r, b, c, v, s.v[0]))))
  const Card = ({ id, t, s }: { id: string; t: string; s: string }) => <button type="button" onClick={() => openAtlas(id)} className="mt-2 flex w-full items-center gap-3 rounded-2xl bg-tint p-3"><Img src={`${V3}data/${thumb(id)}`} alt="" className="h-13 w-13 flex-none rounded-xl object-cover" /><span className="min-w-0 flex-1"><span className="block text-[.9375rem] leading-snug font-bold">{t}</span><span className="block text-[.8125rem] text-muted">{s}</span></span><span className="text-[.875rem] font-semibold text-primary">Open</span></button>
  return (
    <section aria-label="Map" className="pt-1 pb-3">
      <Small h={H} now={now} name={`Map of ${pl.slice(0, 6).map(f => f.name).join(', ')}`} op={w => ({ ...look(w), era, keep: pl.map(f => f.n), at: whole ? m : null, areas: [], max: 14, scale: false, block: [[w - 140, H - 54, 140, 54], [0, H - 54, 112, 54]] })}>
        <button type="button" onClick={() => { if (whole) openAtlas(m.jid ?? m.id); else { const q = look(350); openMap(pl.length === 1 ? pl[0].n : null, { ...q, span: Math.max(.35, q.span * 3) }, era, now) } }} className="absolute bottom-2.5 left-2.5 z-2 min-h-[44px] rounded-full bg-surface px-[14px] text-[min(.84375rem,16px)] font-semibold shadow-1">Full map</button>
        <ThenNow now={now} on={setNow} className="right-2.5 bottom-2.5" />
      </Small>
      {m && <Card id={m.jid ?? m.id} t={v && nums.length ? `${nums.length === 1 ? `Stop ${nums[0]}` : `Stops ${nums.slice(0, -1).join(', ')} and ${nums.at(-1)}`} of ${m.t.replace(/^The /, 'the ')}` : m.t} s={['In Maps and journeys', m.r, m.nonum ? '' : m.steps ? steps(m.steps.length) : `${m.stops.length} stops`].filter(Boolean).join(' · ')} />}
      {js.map(j => <Card key={j.id} id={j.id} t={j.t} s={`Journey · ${j.r} · ${steps(j.steps.length)}`} />)}
    </section>
  )
}
// whether the reference of a step, Genesis 12:4–9, holds the verse
function holds(r: string, b: number, c: number, v: number, sb: number): boolean {
  const m = /(\d+):(\d+)(?:\s?–\s?(?:(\d+):)?(\d+))?$/.exec(r)
  if (!m || sb !== b) return false
  const a = +m[1] * 1000 + +m[2], z = m[4] ? +(m[3] ?? m[1]) * 1000 + +m[4] : a, n = c * 1000 + v
  return n >= a && n <= z
}
