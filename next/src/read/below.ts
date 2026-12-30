import { get } from '../lib/store'
import { setView } from './view'

// Shows something in the lower pane of the split view: 'comm', 'comm:jfb', 'guide', 'notes', 'ver:KJV', or a parallel account.
// 'par:12' is an event of data/harmony.json and 'par:o3' one of data/ot-parallels.json; the account that is being read is left out.
// 'par:Mark|1|4|1|8' is one passage, written as the live app does. A parallel account scrolls on its own, so the panes are let go.
export function openBelow(res: string) {
  if (/^par:o?\d+$/.test(res)) { const p = get('place'); res += `@${p.b}.${p.c}` }
  setView({ layout: 'split', res, tuck: false, ...(res.startsWith('par:') ? { link: false } : {}) })
}
