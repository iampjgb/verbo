import { useCallback, useEffect, useRef, useState } from 'react'
import type { Go } from '../App'
import { S, el, set } from '../audio/start'
import { V3 } from '../lib/data'
import { small } from '../lib/store'
import { useMap, type Ready } from '../maps/atlas'
import { make } from '../maps/engine'
import { Icon } from '../ui/Icon'

// Noah's ark in 3D: library/ark[/<chapter>/<verse>], at the stop of the story that holds the verse. The viewer and one model are the live app's own files (data/ark), fetched when the page opens (akOpen, akMap)
type View = { dispose: () => void; ready: Promise<unknown>; story: (c: number, v: number) => void }
type Module = { mount: (box: HTMLElement, o: Record<string, unknown>) => View }
const B = V3 + 'data/ark/', AREA = { n: 'Mountains of Ararat', c: '#C98F7E', p: [[40.5, 42.9], [40.68, 43.33], [40.8, 43.77], [40.85, 44.2], [40.84, 44.62], [40.75, 45.03], [40.6, 45.4], [40.36, 45.72], [40.04, 46.0], [39.7, 46.2], [39.34, 46.32], [38.97, 46.36], [38.6, 46.35], [38.24, 46.3], [37.9, 46.19], [37.6, 46.0], [37.35, 45.7], [37.15, 45.31], [37.05, 44.9], [37.09, 44.47], [37.22, 44.02], [37.35, 43.6], [37.41, 43.24], [37.47, 42.92], [37.6, 42.6], [37.84, 42.23], [38.16, 41.85], [38.5, 41.6], [38.86, 41.51], [39.24, 41.54], [39.6, 41.7], [39.94, 42.02], [40.25, 42.45]], l: [37.95, 43.45] }
let tries = 0
export function Ark({ at, go, back }: { at: string[]; go: Go; back: () => void }) {
  const box = useRef<HTMLDivElement>(null), [bad, setBad] = useState(''), [n, setN] = useState(0), { R } = useMap(), map = useRef<Ready | null>(null); map.current = R
  // the mountains of Ararat: a region, roughly ancient Urartu around lakes Van, Urmia and Sevan, with no route. It waits a few seconds for the map files
  const where = useCallback(async () => {
    for (let i = 0; i < 24 && !map.current; i++) await new Promise(q => setTimeout(q, 250))
    const M = map.current; if (!M) return '<p style="padding:16px">The map isn’t on this phone yet. Connect to the internet, then try again.</p>'
    return make({ W: 350, H: 300, lat: 38.9, lon: 44.5, span: 6.6, uid: 'ark', era: 'ot', max: 8, scale: true, keep: [87], areas: [AREA] }, M.D, M.P).replace(/>Ararat</g, '>Mount Ararat (tradition)<')
  }, [])
  useEffect(() => {
    const e = box.current!; let on = true, V: View | null = null; setBad(''); e.replaceChildren()
    // a module that failed once stays failed for the page, so a second try asks for it under another address
    import(/* @vite-ignore */ `${B}ark5.js${tries ? `?t=${tries}` : ''}`).then((M: Module) => {
      if (!on) return
      V = M.mount(e, { base: B, switch: true, shape: small('ark') === 'ship' ? 'ship' : 'box', sizes: { box: 2222000, ship: 1810000 }, file: (s: string) => `${B}${s}1.gz`, ground: (s: string) => `${B}${s}1-ground.webp`, onShape: (s: string) => small('ark', s), read: (r: string) => { const p = r.split(':'); go({ b: 0, c: +p[0], v: +p[1] }, true) }, where, voice: B + 'film1.mp3', hush: () => { if (S.playing) { el().pause(); try { speechSynthesis.cancel() } catch { /* no voices here */ } set({ playing: false }) } }, credit: 'Map from Verbo’s atlas. Coastlines and rivers: Natural Earth (public domain). Ancient names: Ancient World Mapping Center (ODbL). Places: OpenBible.info (CC BY 4.0). Relief: Mapzen Terrain Tiles.' })
      V.ready.then(() => { if (on && at.length === 2) V!.story(+at[0], +at[1]) }, () => {})
    }).catch(() => { tries++; if (on) setBad(navigator.onLine ? 'The 3D ark didn’t load.' : 'The 3D ark isn’t on this phone yet. Connect to the internet, then try again.') })
    return () => { on = false; V?.dispose() }
  }, [n, at.join(), where, go])
  return (
    <div className="absolute inset-0 flex flex-col">
      <header className="z-6 flex flex-none items-center gap-1 px-1.5 pt-[calc(6px+env(safe-area-inset-top))] pb-1.5"><button type="button" className="icb" aria-label="Back" onClick={back}><Icon n="back" /></button><h1 className="min-w-0 flex-1 truncate font-serif text-[1.25rem] font-semibold">Noah’s ark</h1></header>
      {bad && <div role="alert" className="card mx-4 my-auto p-4 text-[.9375rem]"><p>{bad}</p><button type="button" className="btn mt-3 bg-primary text-on-primary" onClick={() => setN(n + 1)}>Try again</button></div>}
      <div ref={box} className={`relative min-h-0 flex-1 [&>*]:w-full ${bad ? 'hidden' : 'flex'}`} />
    </div>
  )
}
