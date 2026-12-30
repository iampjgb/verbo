import { V3 } from '../lib/data'
import { file, type Art } from '../study/data'
import gen from './gen.json'

// The stories on some profiles: pictures of scenes with their verse. The first one stands at the top, the others in the article
type Raw = [string, string, string, number, number, string?, string?, number?]
export type Story = { t: string; ref: string; art: Art }
const D = V3 + 'data/'
export function storiesOf(n: number): Story[] {
  const J = file<{ s: Record<string, Raw> }>('scene/scenes5.json')
  return ((gen.STORIES as unknown as Record<string, [string, string, string, string][]>)[n] ?? []).flatMap(([f, , t, ref]): Story[] => {
    if (f[0] !== '@') return [{ t, ref, art: { src: `${D}story/${f}.jpg`, by: 'Jim Padgett / Sweet Publishing', lic: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/Category:Bible_illustrations_by_Jim_Padgett', ai: false, note: 'resized', wide: true } }]
    const x = J?.s[f.slice(1)]; return x ? [{ t, ref, art: { src: `${D}scene/${f.slice(1)}.webp`, by: x[0], lic: x[1], page: x[2], ai: x[5] === 'ai', note: 'resized', y: x[7], wide: x[3] / x[4] >= .9 || x[7] != null, alt: x[6] } }] : []
  })
}
// an ancient carving, not a painter's idea
export const oldArt = (n: number) => { for (const f of ['pics4', 'pics8', 'pics1b', 'pics2', 'pics6']) { const x = file<Record<string, Raw>>(`people/${f}.json`)?.[n]; if (x) return x[5] === 'old' } return false }
