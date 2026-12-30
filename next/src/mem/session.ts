import { push } from '../lib/nav'
import { list, stage, type Verse } from './core'
import { box } from './sound'

// The practice that is going on: which verses, which one, and how it is shown. st: 0 read, 1 blanks, 2 first letters, 3 by heart; lv: how much is blank; ck: checking; listed: opened from the list
export type Session = { ids: string[]; i: number; st: number; lv: number; shown: ReadonlySet<number>; ck: boolean; listed: boolean }
export const NONE: ReadonlySet<number> = new Set()
export const fresh = (x?: Verse) => ({ st: stage(x), lv: 1, shown: NONE, ck: false })
export const session = box<Session | null>(null)
export const begin = (ids: string[], listed: boolean) => session.set({ ids, i: 0, listed, ...fresh(list().find(x => x.id === ids[0])) })
export function practice(ids: string[], listed = false) { if (!ids.length) return; begin(ids, listed); push('memorize/practice') }
