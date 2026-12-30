import { setView } from './view'

// What Split shows under the text. A parallel passage is 'par:' and the number of its event in data/harmony.json, or 'par:o' and the number in data/ot-parallels.json
export function openBelow(res: string) { setView({ layout: 'split', res }) }
