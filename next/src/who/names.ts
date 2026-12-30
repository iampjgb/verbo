import { useSyncExternalStore } from 'react'
import { small } from '../lib/store'
import { useFile } from '../study/data'
import gen from './gen.json'

// What names mean: data/gen/mean1.json [short|full, the word, how it sounds, H or G, L lexicon or H Hitchcock (? unsure), another reading]
export type Mean = [string, string, string, string, string, string]
const UNK = gen.NM_UNK as Record<string, string>, subs = new Set<() => void>()
export type Names = { n: Record<string, Mean> }
export const FILE = 'gen/mean1.json'
export const meanOf = (N: Names | undefined, i: number): string => { const x = N?.n[i]; return x ? x[0].split('|')[0] : N && UNK[i] != null ? 'meaning uncertain' : '' }
// the whole of it, for the card of a person
export function meaning(N: Names | undefined, i: number): { full: string; word: string; how: string; note: string } | null {
  const m = N?.n[i]
  if (m) { const t = m[0].split('|').pop()!; return { full: t[0].toUpperCase() + t.slice(1), word: m[1], how: `${m[2]}, ${m[3] === 'H' ? 'Hebrew' : 'Greek'}`, note: [m[4][1] === '?' ? 'The meaning is not certain.' : '', m[5] ? `Another reading, in Hitchcock (1874): “${m[5]}”.` : m[4][0] === 'H' ? 'From Hitchcock’s Bible names (1874).' : ''].filter(Boolean).join(' ') } }
  return N && UNK[i] != null ? { full: 'Not certain', word: '', how: '', note: `Our sources give no sure meaning for this name.${UNK[i] ? ` An old reading, in Hitchcock (1874): “${UNK[i]}”.` : ''}` } : null
}
// the switch: one for the tree and for every family tab
const on = () => small('who-names') === '1'
export function useNames(): { on: boolean; N: Names | undefined; set: (x: boolean) => void } {
  const x = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, on), N = useFile<Names>(x ? FILE : null)
  return { on: x, N, set: v => { small('who-names', v ? '1' : '0'); subs.forEach(f => f()) } }
}
