import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { V3, retry as again } from '../lib/data'
import { peek } from '../lib/nav'
import { useFile, year, type Ent } from '../study/data'
import { Fail, VerseLine, tellNext } from '../study/parts'
import { Icon } from '../ui/Icon'
import { ATLAS, PAUL, cap, days, fit, kmOf, layers, long, mapOf, nameOf, nearTo, peekAt, relief, seen, spanOf, thumb, units, useAtlas, useMap, walk, type Atlas, type Ready, type Seen, type View } from './atlas'
import { board, type Board, type Scene } from './canvas'
import { LS, type AtMap, type Files, type Tile } from './engine'
import './maps.css'
import { Badge, Dot, Geo, Note, Sign, Tag, ThenNow } from './parts'
import { TabsSq } from '../tabs/Square'

// another step, map or place on the same page: Back still leads out of it
export function swap(path: string) { history.replaceState(history.state, '', '#' + path); dispatchEvent(new PopStateEvent('popstate')) }
const ERAS = [['nt', 'Time of Jesus'], ['ot', 'Old Testament']] as const, LAYER = [['areas', 'Areas'], ['eraOnly', 'This era’s places'], ['roads', 'Roads']] as const, AWAY = { l: 'by land', s: 'by sea', m: 'by land and sea' }
const SHORT: Record<string, string> = { paul1: '1st journey', paul2: '2nd journey', paul3: '3rd journey', rome: 'To Rome' }

// The full map: of the land (id empty; main is the place picked), or a map or journey of the Atlas (step from 0)
export function Full({ id, step, main, back }: { id: string; step: number | null; main: number | null; back: () => void }) {
  const key = id ? 'library/maps/' + id : 'library/map', A = useAtlas(), m = id ? mapOf(A, id, step) : null, was = seen.get(key)
  const [s, setS] = useState<Seen>(() => was ?? { now: false, era: 'nt', tool: '', to: null }), [lay, setLay] = useState({ ...layers }), [rel, setRel] = useState(relief)
  const { R: R1, bad, again: more } = useMap(s.now), kept = useRef<Ready | null>(null), R = R1 ?? kept.current, N = useFile<Files['now']>(main != null ? 'map/now.json' : null)
  const el = useRef<HTMLDivElement>(null), bd = useRef<Board | null>(null), now = useRef<{ R: Ready | null; scene: (v: View, H: number) => Scene | null; tap: (k: number) => void }>(null!)
  useEffect(() => { if (R1) kept.current = R1 }, [R1]) // while today’s map is on its way, the one that is there stays
  const put = (x: Partial<Seen>) => setS(o => ({ ...o, ...x })), f = main != null ? R?.P.l[main] : undefined, to = s.to != null ? R?.P.l[s.to] : undefined, km = f?.at && to?.at ? kmOf(f.at, to.at) : 0
  const era = m ? m.e : s.era, jy = m?.steps ? m : null, place = R && f ? f : null
  useEffect(() => { seen.set(key, { ...s, v: seen.get(key)?.v, step }) }, [key, s, step])

  now.current = {
    R,
    scene: (v, H) => id && !m ? null : {
      main, to: s.to, max: m ? 40 : 90, era, now: s.now, at: m, relief: rel && !m?.plan, eraOnly: lay.eraOnly, roads: lay.roads,
      areas: m ? lay.areas ? m.areas : [] : lay.areas && !s.now && v.span < 6 ? A?.maps.find(x => x.id === A.era[era])?.areas ?? [] : [],
      rings: s.tool === 'rings' ? [[1.1, 'Sabbath walk'], [4.5, '1 hour on foot'], [30, 'A day’s journey']].filter(r => +r[0] * H / v.span / 111 < 1400).map(r => ({ km: +r[0], label: `${r[1]} · ${units(+r[0])}` })) : null,
      line: km ? [f!.at!, to!.at!, units(km)] : null,
    },
    tap: k => { if (m) return peekAt(k); if (s.tool === 'measure' && main != null && k !== main) return put({ to: k }); put({ to: null }); if (k !== main) swap('library/map/fl' + k); peekAt(k) },
  }
  const ready = !!R && (!id || !!m), stay = useRef(was?.v && was.step === step)
  useLayoutEffect(() => {
    if (!ready) return
    const g = f?.at, b = bd.current = board(el.current!, was?.v ?? (g ? { lat: g[0], lon: g[1], span: Math.max(.7, spanOf(f!, 0) * 2.2) } : { lat: 31.8, lon: 35.2, span: .35 }), (v, H) => now.current.scene(v, H), () => now.current.R, k => now.current.tap(k), v => { seen.set(key, { ...now0(key), v }) })
    return () => { b.end(); bd.current = null }
  }, [ready, id])
  // a map of the Atlas, or a step of it, comes whole into the part that nothing covers
  const whole = () => { const b = bd.current; if (b && m) { const z = b.size(); b.set(fit(m, z.W, z.H, z.vis)) } }
  useLayoutEffect(() => { if (!ready || !m) return; if (stay.current) { stay.current = false; return } document.querySelector('.mp-sheet')?.scrollTo(0, 0); whole() }, [ready, id, step])
  useLayoutEffect(() => { bd.current?.draw() }, [R?.D.base, R?.D.now, R?.D.anc, R?.D.terr, A, m, main, s, lay, rel])
  const aim = () => { if (m) whole(); else if (f?.at) bd.current!.set({ ...bd.current!.look(), lat: f.at[0], lon: f.at[1] }) }
  const keys = (e: React.KeyboardEvent) => {
    const b = bd.current, d = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -90], ArrowDown: [0, 90] }[e.key]
    if (!b || e.ctrlKey || e.metaKey || e.altKey) return
    if (d) b.slide(d[0], d[1]); else if (e.key === '+' || e.key === '=') b.zoom(1 / 1.6); else if (e.key === '-' || e.key === '_') b.zoom(1.6); else if (e.key === '0' || e.key === 'Home') aim(); else if (e.key === 'Enter' || e.key === ' ') { const k = b.middle(); if (k != null) now.current.tap(k) } else return
    e.preventDefault()
  }
  const tools = !m && !id && main != null, chips = s.now || (jy && step != null) ? [] : LAYER.filter(([k]) => !(k === 'roads' && era === 'ot') && !(k === 'areas' && m && !m.areas?.length))
  const miss = !!id && !!A && !m, title = m?.t ?? (id ? miss ? 'Map' : 'Opening…' : f?.name ?? 'Map')
  const Round = ({ n, go, children }: { n: string; go: () => void; children: ReactNode }) => <button type="button" aria-label={n} disabled={!ready} onClick={go} className="flex h-[44px] w-[44px] items-center justify-center rounded-xl bg-surface shadow-1">{children}</button>
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">{title}</h1><TabsSq /></header>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div ref={el} className="mp-c pic" role="application" aria-label={`Map${title && title !== 'Map' ? ` of ${title}` : ''}. Arrow keys move it, plus and minus zoom, Enter opens the place in the middle.`} tabIndex={0} onKeyDown={keys} />
        {!ready && !bad && <p role="status" className="absolute inset-x-0 top-24 text-center text-[.9375rem] text-map-ink wl:right-[360px]">{miss ? 'Verbo has no map with this address.' : 'Opening the map…'}</p>}
        {(bad || (id && !A && !R)) && bad && <div className="absolute inset-x-4 top-16 z-3 wl:right-[376px]"><Fail what="The map" go={() => { more(); if (id && !A) again(ATLAS) }} /></div>}
        <ThenNow now={s.now} on={x => put({ now: x })} className="top-[12px] left-[12px]" />
        {tools && <div role="group" aria-label="Map tools" data-over="" className="absolute top-[64px] left-[12px] z-2 flex max-w-[calc(100%-80px)] flex-wrap gap-[6px]">{([['rings', 'Distance rings'], ['measure', 'Measure']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={s.tool === k} onClick={() => put({ tool: s.tool === k ? '' : k, to: null })} className={`min-h-[44px] rounded-full px-[14px] text-[min(.8125rem,16px)] font-semibold shadow-1 ${s.tool === k ? 'bg-primary text-on-primary' : 'bg-surface text-ink2'}`}>{t}</button>)}</div>}
        <div data-over="" className="absolute top-[12px] right-[12px] z-2 flex flex-col gap-[8px] wl:right-[372px]"><Round n="Zoom in" go={() => bd.current?.zoom(1 / 1.6)}><Icon n="plus" size={20} /></Round><Round n="Zoom out" go={() => bd.current?.zoom(1.6)}><Icon n="minus" size={20} /></Round><Round n={m ? 'Show the whole map' : 'Back to the place'} go={aim}><Sign n="aim" size={20} /></Round></div>
        <div data-sheet="" className="mp-sheet" tabIndex={0} role="region" aria-label="About this map">
          <div aria-hidden="true" className="mx-auto mb-2.5 h-[5px] w-10 rounded-full bg-line wl:hidden" />
          {m && PAUL.includes(id) && step == null && <div role="group" aria-label="Journeys" className="-mx-4 mb-2.5 flex gap-1.5 overflow-x-auto overflow-y-hidden px-4 [scrollbar-width:none]">{PAUL.map(p => <Tag key={p} on={p === id} go={() => { if (p !== id) swap('library/maps/' + p) }}>{SHORT[p]}</Tag>)}</div>}
          {jy && step == null && <Whole m={jy} go={i => swap(`library/maps/${id}/${i + 1}`)} />}
          {jy && step != null && <OneStep m={jy} i={step} go={i => swap(`library/maps/${id}${i == null ? '' : `/${i + 1}`}`)} />}
          {m && !jy && <Stops m={m} A={A} R={R} />}
          {!id && !s.now && <div role="group" aria-label="Time period" className="mb-2.5 flex flex-wrap gap-1.5">{ERAS.map(([k, t]) => <Tag key={k} on={s.era === k} go={() => put({ era: k })}>{t}</Tag>)}</div>}
          {!!chips.length && !miss && <div role="group" aria-label="Layers" className={`mb-2.5 flex flex-wrap gap-1.5 ${m ? 'mt-3' : ''}`}>{chips.map(([k, t]) => <Tag key={k} on={lay[k]} go={() => { layers[k] = !lay[k]; setLay({ ...layers }) }}>{t}</Tag>)}</div>}
          {place && s.tool === 'measure' && <Measure a={place} b={to} km={km} />}
          {R && place && s.tool !== 'measure' && <Here f={place} R={R} N={N} measure={k => put({ tool: 'measure', to: k })} />}
          {!(jy && step != null) && <>
            {!m?.plan && <Relief on={rel} set={x => setRel(relief(x))} />}
            <Note>{s.now ? 'Today’s map: countries, borders and towns from Natural Earth (public domain), as lines on the ground today. Modern names of Bible sites from OpenBible.info (CC BY 4.0). Many identifications are uncertain.' : m ? jy ? '' : m.note : era === 'ot' ? 'Old Testament view: Roman roads are hidden. Most ancient names in this atlas data come from Greek and Roman times, so fewer names show.' : 'Roads and region names from the Roman period.'}</Note>
            {place && <button type="button" className="btn mt-3 w-full bg-primary text-on-primary" onClick={() => peekAt(main)}>Open profile</button>}
            <Note>A hollow dot marks a possible location. Coastlines and large rivers: Natural Earth, public domain. Dead Sea, Sea of Galilee and small rivers: © OpenStreetMap contributors, ODbL, through OpenBible.info. Roads and ancient names: Ancient World Mapping Center (Barrington Atlas), ODbL. Places: OpenBible.info (CC BY 4.0) and Theographic. Some road routes are uncertain. Now view: today’s countries, borders and towns from Natural Earth (public domain); modern site names from OpenBible.info Bible Geocoding, CC BY 4.0. Relief: Mapzen Terrain Tiles on AWS, from SRTM, GMTED2010 and ETOPO1 (public domain).</Note>
            {m && !jy && <Note>Routes: Dr. Leen Ritmeyer, © United Bible Societies, CC BY-SA 4.0, adapted; a few are drawn by hand. All routes, borders and areas are approximate.</Note>}
          </>}
        </div>
      </div>
    </div>
  )
}
const now0 = (k: string): Seen => seen.get(k) ?? { now: false, era: 'nt', tool: '', to: null }
const Big = ({ t, s }: { t: string; s?: string }) => <div className="flex flex-wrap items-baseline gap-x-2 pt-1"><h2 className="font-serif text-[1.25rem] leading-snug font-semibold">{t}</h2>{s && <p className="text-[.8125rem] text-muted">{s}</p>}</div>
const Small2 = ({ children }: { children: ReactNode }) => <h3 className="mt-4 mb-0.5 font-serif text-[1.125rem] font-bold">{children}</h3>
const Row = ({ go, children }: { go: () => void; children: ReactNode }) => <button type="button" onClick={go} className="flex min-h-12 w-full items-center gap-3 py-1.5">{children}</button>

// ---------- a journey: all its steps, or one step with its verse
const names = (m: AtMap) => m.steps!.map((x, k) => `${cap(k ? m.steps![k - 1].b : m.a!)} to ${x.b}`)
function Whole({ m, go }: { m: AtMap; go: (i: number) => void }) {
  const S = m.steps!, t = names(m)
  return <>
    <div className="pt-1"><h2 className="text-[1.125rem] leading-snug font-bold">{S.length} {S.length === 1 ? 'step' : 'steps'} · about {long(S.reduce((a, x) => a + x.km, 0), true)}</h2><p className="mt-0.5 text-[.875rem] text-muted">{m.r} · {m.y}</p></div>
    <button type="button" className="btn mt-3 mb-2 min-h-12! w-full bg-primary text-on-primary" onClick={() => go(0)}>Follow the journey</button>
    {S.map((x, i) => <Row key={i} go={() => go(i)}><Badge n={i + 1} /><span className="min-w-0 flex-1"><span className="block text-[.96875rem] leading-snug font-semibold">{t[i]}</span><span className="block text-[.8125rem] text-muted">{x.r}</span></span><span className="text-[.8125rem] whitespace-nowrap text-muted">{long(x.km)}</span></Row>)}
    <Note>{m.note ? m.note + ' ' : ''}The route is approximate: the Bible names places, but rarely the road. Route: Dr. Leen Ritmeyer, © United Bible Societies, CC BY-SA 4.0, adapted.</Note>
  </>
}
function OneStep({ m, i, go }: { m: AtMap; i: number; go: (i: number | null) => void }) {
  const S = m.steps!, x = S[i], last = i === S.length - 1, btn = 'flex h-12 w-12 flex-none items-center justify-center rounded-full'
  return <>
    <div aria-hidden="true" className="mt-0.5 mb-3 flex gap-1">{S.map((_, k) => <i key={k} className={`h-1 flex-1 rounded-full ${k <= i ? 'bg-primary' : 'bg-line'}`} />)}</div>
    <div className="mb-1 flex items-center gap-2.5">
      <button type="button" aria-label={i ? 'Step before' : 'All steps'} onClick={() => go(i ? i - 1 : null)} className={`${btn} border border-control bg-surface`}><Icon n="back" w={2.2} /></button>
      <div aria-live="polite" className="min-w-0 flex-1 text-center"><h2 className="text-[1.0625rem] leading-snug font-bold">{names(m)[i]}</h2><p className="mt-0.5 text-[.875rem] text-muted">Step {i + 1} of {S.length} · {long(x.km)} {AWAY[x.w]}</p></div>
      <button type="button" aria-label={last ? 'Finish' : 'Next step'} onClick={() => go(last ? null : i + 1)} className={`${btn} bg-primary text-on-primary`}><Icon n={last ? 'check' : 'next'} w={2.2} /></button>
    </div>
    <VerseLine r={x.v.slice(0, 3)} />
    <button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => go(null)}>All steps</button>
  </>
}

// ---------- a map of the Atlas: what its lines mean, its stops, and the journeys on it
function Stops({ m, A, R }: { m: AtMap; A?: Atlas; R: Ready | null }) {
  const leg = new Map((m.lines ?? []).map(l => [l.k + '|' + (l.n ?? ''), { t: l.n || (LS[l.k] ?? LS.land).t, ...pick(l.k) }])), n = m.stops.length
  return <>
    <Big t={m.r} s={m.y} />
    {(leg.size > 0 || m.marks?.some(x => x.k === 'mount')) && <div className="my-1.5 flex flex-wrap gap-x-3.5 gap-y-1.5 text-[.78125rem] font-medium text-ink2">
      {[...leg].map(([k, l]) => <span key={k} className="inline-flex items-center gap-1.5"><svg width="26" height="8" aria-hidden="true" className="pic"><path d="M1 4h24" stroke={l.c} strokeWidth="3" strokeDasharray={l.d} strokeLinecap="round" /></svg>{l.t}</span>)}
      {m.marks?.some(x => x.k === 'mount') && <span className="inline-flex items-center gap-1.5"><svg width="16" height="14" aria-hidden="true"><path d="M1 12 L8 1 L15 12 Z" fill="#fff" stroke="#6B4A22" strokeWidth="1.6" /></svg>Suggested site</span>}
    </div>}
    <Small2>{n} {m.nonum ? n === 1 ? 'place' : 'places' : n === 1 ? 'stop' : 'stops'}</Small2>
    {m.stops.map((x, i) => { const in2 = <>{m.nonum ? <Dot /> : <Badge n={i + 1} />}<span className="min-w-0 flex-1 text-[.96875rem] font-semibold">{nameOf(R?.E ?? null, x)}</span><span className="text-[.8125rem] text-muted">{x.r}</span></>; return x.k != null ? <Row key={i} go={() => peekAt(x.k)}>{in2}</Row> : <div key={i} className="flex min-h-12 items-center gap-3 py-1.5">{in2}</div> })}
    {!!m.jn?.length && <><Small2>Journeys on this map</Small2>{m.jn.map(j => { const x = mapOf(A, j); return x && <Row key={j} go={() => swap('library/maps/' + j)}><span className="min-w-0 flex-1"><span className="block text-[.96875rem] font-semibold">{x.t}</span><span className="block text-[.8125rem] text-muted">{x.r}</span></span><Icon n="next" size={16} /></Row> })}</>}
  </>
}
const pick = (k: string) => { const x = LS[k] ?? LS.land; return { c: x.c, d: x.d } }

// ---------- the place picked: where it is, what is near and what happened there
function Here({ f, R, N, measure }: { f: Ent; R: Ready; N?: Files['now']; measure: (k: number) => void }) {
  const td = N?.m[f.n], ev = R.E.prof.pl[f.n]?.e ?? []
  return <>
    <Big t={f.name} s={`${f.type || 'Place'} · ${f.count.toLocaleString('en-US')} ${f.count === 1 ? 'verse' : 'verses'}`} />
    {td && <p className="mt-1.5 text-[.84375rem] font-medium text-ink2">Today: {td[0]}{td[1] ? `, near ${td[1]}` : ''}</p>}
    {f.at && <div className="mt-2.5 mb-1.5"><Geo g={f.at} near={f.near} /></div>}
    {nearTo(R.P, f.n, 3).map(x => <Row key={x.f.id} go={() => measure(x.f.n)}><span className="min-w-0 flex-1 text-[.9375rem]">{x.f.name}</span><span className="text-[.875rem] font-semibold text-ink2">{units(x.km)}</span><span className="w-21 text-right text-[.78125rem] text-muted">{walk(x.km)}</span></Row>)}
    {ev.length > 0 && <><h3 className="mt-3 text-[.875rem] font-semibold text-muted">Events here · {ev.length}</h3>{ev.slice(0, 4).map(i => { const e = R.E.get('fe' + i), y = R.E.prof.ev[i]?.y; return e && <Row key={i} go={() => peek({ kind: 'event', id: e.id })}><span className="min-w-0 flex-1 text-[.9375rem]">{e.name}</span><span className="text-[.78125rem] text-muted">{y != null ? `about ${year(y)}` : ''}</span></Row> })}
      {ev.length > 4 && <button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={() => peek(tellNext({ kind: 'place', id: f.id }, { tab: 'events' }))}>All events</button>}</>}
  </>
}
function Measure({ a, b, km }: { a: Ent; b?: Ent; km: number }) {
  const at = (on: boolean, t: string) => <p className="flex min-h-10 items-center gap-2 text-[.9375rem] font-semibold"><i className={`h-3 w-3 rounded-full border-3 border-primary ${on ? 'bg-primary' : ''}`} />{t}</p>
  return (
    <section aria-label="Measure"><h2 className="text-[.875rem] font-semibold text-muted">Measure · straight line</h2>{at(false, a.name)}<div role="status">{at(true, b?.name ?? 'Tap a place on the map')}{km > 0 && <p className="mt-2 mb-1.5 text-[1.5rem] font-semibold">{units(km)}</p>}</div>
      {km > 0 && <><div className="grid grid-cols-2 gap-2">{[['Walking', walk(km)], ['In Bible times', days(km)]].map(x => <p key={x[0]} className="rounded-xl bg-chip px-2.5 py-2"><span className="block text-[.75rem] text-muted">{x[0]}</span><b className="text-[.875rem] font-semibold">{x[1]}</b></p>)}</div><Note>Walking at 4.5 km/h (2.8 mph). A day’s journey was about 30 km (19 mi). Real roads are longer than a straight line.</Note></>}
    </section>
  )
}

// ---------- relief shading, and saving all of it. The trial's offline worker keeps every file that is asked for once
function Relief({ on, set }: { on: boolean; set: (x: boolean) => void }) {
  const T = useFile<Tile[]>('map/terrain/index2.json'), [say, setSay] = useState(''), can = on && !!T && !!navigator.serviceWorker?.controller
  const save = async () => { let n = 0; for (const [i, t] of T!.entries()) { if (i % 8 === 0) setSay(`Saving relief ${i} of ${T!.length}`); try { if ((await fetch(`${V3}data/map/terrain/${t[0]}`)).ok) n++ } catch { /* counted as missing */ } } setSay(n === T!.length ? 'Relief saved for offline' : `Saved ${n} of ${T!.length}. Try again with internet for the rest.`) }
  return <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1"><div role="group" aria-label="Relief shading" className="flex gap-1.5"><Tag on={on} go={() => set(true)}>Relief on</Tag><Tag on={!on} go={() => set(false)}>Off</Tag></div>{can && !/^Saving|^Relief/.test(say) && <button type="button" className="min-h-11 text-[.875rem] font-semibold text-primary" onClick={save}>Save relief for offline · 1.1 MB</button>}{say && <span role="status" className="text-[.8125rem] text-muted">{say}</span>}</div>
}
export const picture = (id: string) => `${V3}data/${thumb(id)}`
