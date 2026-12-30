import { small } from '../lib/store'

// A light tap felt in the hand, as in the live app: phones that can shake, and on iPhones a hidden switch
type Kind = 'tick' | 'soft' | 'snap' | 'done' | 'err'
const PAT: Record<Kind, number | number[]> = { tick: 10, soft: 8, snap: 14, done: [10, 60, 18], err: [22, 50, 22, 50, 22] }
let el: HTMLLabelElement | null = null, last = 0
export function hap(kind: Kind = 'tick') {
  if (small('hap') === '0' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  last = Date.now()
  if (navigator.vibrate) { navigator.vibrate(PAT[kind]); return }
  const f = document.activeElement; if (f instanceof HTMLTextAreaElement || (f as HTMLElement | null)?.isContentEditable || (f instanceof HTMLInputElement && !/^(checkbox|radio|range|button|file|color)$/.test(f.type))) return // it would take the keyboard away
  if (!el) { el = document.createElement('label'); el.setAttribute('aria-hidden', 'true'); el.style.cssText = 'position:fixed;left:-99px;top:-99px;width:1px;height:1px;opacity:0;pointer-events:none'; const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; el.append(i); document.body.append(el) }
  el.click(); if (kind === 'err') setTimeout(() => el!.click(), 110)
}
export function hapFor(m: string) {
  const bad = /^(Could ?n.t|Could not|Not (enough|deleted)|That file (is not|could not)|Saved reading plans could)|couldn.t be saved|out of space|did(n.t| not) (finish|start|save|play|load)|was not (added|turned)|stopped partway/i.test(m)
  if (bad) hap('err')
  else if (/^(Saved|Added|Bookmarked|Highlighted|Tagged|Copied|Moved|Updated|Backup restored|Marked as read|Note restored|Recovery key copied|Today.s reading is done|App lock is on|Backups are now locked|Everything is saved)\b|(is saved|was added|were added)\b/.test(m) && Date.now() - last > 350) hap('done')
}
