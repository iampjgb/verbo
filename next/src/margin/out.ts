import { bookName } from '../lib/bible'
import { toast } from '../ui/toast'
import { remove, unremove } from './db'
import { kinds, sum, title, verses } from './sum'

// A chapter's margin taken out of the Margin Bible: it waits in Recently deleted for 30 days, with Undo (the live app's mbRemove, mbBack)
// id: BSB/42/3 (all its pages in that version) or mb/… (one older page)
export const marginName = (id: string, ver: string) => { const q = id.split('/'), [v, b, c] = q[0] === 'mb' ? [q[1], q[3], q[4]] : q; return title(v, b, c, x => bookName(x, ver)) }
export function takeOut(id: string, ver: string) {
  const t = marginName(id, ver), no = () => toast('Could not bring it back. Your phone may be full.')
  void remove(id, t, (r, k) => { const o = sum(r, k); return [verses(o), kinds(o.k), o.tx].filter(Boolean).join('. ') }).then(e => {
    if (!e) return toast('There is nothing to remove')
    toast('Removed the margin from ' + t, { label: 'Undo', go: () => void unremove(e.id).then(ok => ok ? toast('Margin restored') : no(), no) })
  }, () => toast('Not removed. Please try again.'))
}
