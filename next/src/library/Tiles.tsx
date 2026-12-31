import { V3 } from '../lib/data'
import { push } from '../lib/nav'
import { soon } from '../ui/toast'
import { Glyph } from './parts'

// Explore: the pages with pictures. A tool of the Library with one of these names gets a tile here; one that isn't in the trial yet says so
type Tool = [name: string, about: string, icon: string, path: string, words: string]
const PICS: Record<string, string[]> = {
  'People and places': ['people/oa/671', 'people/oa/2435', 'people/oa/57'], Events: ['scene/jesus-directs-the-distribution-of-loaves', 'scene/king-david-seated-on-throne-with-harp', 'scene/the-baptism-of-jesus-by-john-the-baptist'],
  Things: ['things/lib-a', 'things/lib-b', 'things/lib-c'], Media: ['scene/t/a-shepherd-leads-his-sheep', 'scene/t/ancient-egyptian-river-boat-with-sail-an', 'scene/t/a-man-looks-into-an-open-tomb'],
}
const TILES: [name: string, about: string, words: string, icon: string][] = [
  ['People and places', 'A to Z', 'people and places persons profiles names', 'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM2 20c.8-3.700 3.400-5.500 7-5.500s6.200 1.800 7 5.500'], ['Events', 'In time order', 'events timeline history dates lives world civilizations', 'M4 12h16M7 12V8M12 12v5M17 12V8'],
  ['Maps and journeys', '23 maps, 66 journeys', 'atlas maps and journeys routes places', ''], ['Things', 'Animals, objects', 'things objects animals plants pictures', 'M8 4h8M9 4v4c-3 1.500-4 4-4 6.500C5 18 7.500 20 12 20s7-2 7-5.500C19 12 18 9.500 15 8V4'],
  ['Genealogy', 'Family lines', 'genealogy family tree lines ancestors tribes kings priests', 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4'], ['Media', 'Pictures and sound', 'media pictures photos images audio sound video recordings', 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM4 17l5-4 3.500 3 3-2.500L20 17'],
]
export const isTile = (name: string) => TILES.some(t => t[0] === name)
export const tilesFor = (q: string) => TILES.filter(t => !q || t[2].includes(q) || t[0].toLowerCase().includes(q))
const Tree = () => <svg viewBox="0 0 174 92" width="100%" height="100%" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6" className="text-ink2"><path d="M87 28v14M35 62V42h104v20M87 42v20" fill="none" /><rect x="64" y="10" width="46" height="18" rx="6" /><rect x="12" y="62" width="46" height="18" rx="6" /><rect x="64" y="62" width="46" height="18" rx="6" /><rect x="116" y="62" width="46" height="18" rx="6" /></svg>
// what a screen reader says for each tile, as in the live app
const SAY: Record<string, string> = { 'People and places': 'People and places, A to Z', Events: 'Events, in time order', 'Maps and journeys': 'Maps and journeys, 23 maps, 66 journeys', Things: 'Things: objects, animals and plants of the Bible', Genealogy: 'Genealogy: family lines of the Bible', Media: 'Media: pictures, sound and video' }
export function Tiles({ tools, q, list }: { tools: Tool[]; q: string; list: boolean }) {
  const L = tilesFor(q); if (!L.length) return null
  const go = (t: string) => { const x = tools.find(y => y[0] === t); if (x) push(x[3]); else soon(t) }
  if (list) return <div className="card py-[4px]">{L.map(([t, s, , d]) => <LRow key={t} t={t} s={s} go={() => go(t)}>{d ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg> : <Glyph n="map" />}</LRow>)}</div>
  return (
    <div className="grid grid-cols-2 gap-[12px] wl:grid-cols-3">{L.map(([t, s]) => (
      <button key={t} type="button" aria-label={SAY[t]} onClick={() => go(t)} className="card flex min-w-0 flex-col overflow-hidden leading-[normal] active:opacity-70">
        <span aria-hidden="true" className="pic flex h-[92px] w-full gap-[2px] overflow-hidden bg-chip">{t === 'Genealogy' ? <Tree /> : (PICS[t] ?? ['']).map(p => <i key={p} className="flex-1 bg-cover bg-no-repeat" style={{ backgroundImage: `url("${V3}data/${p ? p + '.webp' : 'map/thumbs/library-3.jpg'}")`, backgroundPosition: t === 'People and places' ? 'center 20%' : 'center' }} />)}</span>
        <span className="flex min-w-0 flex-col gap-[2px] px-[14px] pt-[10px] pb-[13px]"><b className="text-[.9375rem] font-semibold">{t}</b><small className="text-[.8125rem] text-muted">{s}</small></span>
      </button>))}</div>
  )
}
// one line of a list: the icon in a square, a name and what it says about it
export const LRow = ({ t, s, go, children }: { t: string; s: string; go: () => void; children: React.ReactNode }) => (
  <button type="button" onClick={go} className="flex min-h-[58px] w-full items-center gap-[14px] px-[14px] py-[8px] leading-[normal] active:opacity-70"><span aria-hidden="true" className="flex h-[40px] w-[40px] flex-none items-center justify-center rounded-[11px] bg-chip text-primary">{children}</span>
    <span className="min-w-0 flex-1"><span className="block text-[.9375rem] font-semibold">{t}</span><span className="block text-[.8125rem] leading-[1.4] text-muted">{s}</span></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-muted"><path d="m9 6 6 6-6 6" /></svg></button>
)
