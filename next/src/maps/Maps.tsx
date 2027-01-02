import type { Go } from '../App'
import { Acts } from '../study/parts'
import { mapOf, useAtlas } from './atlas'
import { Full } from './Full'
import List from './List'

// Maps: library/maps (the Atlas), library/maps/<id>[/<step from 1>], library/map[/<place, as fl42>]
export default function Maps({ path, go, back }: { path: string; go: Go; back: (to: string) => void }) {
  const A = useAtlas(), [, kind, id = '', st = ''] = path.split('/'), n = /^\d{1,3}$/.test(st) ? +st - 1 : -1
  if (kind === 'maps' && !id) return <List back={() => back('library')} />
  const step = n >= 0 && n < (mapOf(A, id)?.steps?.length ?? (A ? 0 : 999)) ? n : null, k = /^fl(\d{1,5})$/.exec(id)
  return <Acts value={{ go, note: () => {} }}><Full key={kind === 'map' ? 'map' : id} id={kind === 'map' ? '' : id} step={step} main={kind === 'map' && k ? +k[1] : null} back={() => back(kind === 'map' ? 'library' : 'library/maps')} /></Acts>
}
