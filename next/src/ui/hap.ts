import { small } from '../lib/store'

// A light tap felt in the hand, as in the live app: phones that can shake, and on iPhones a hidden switch
type Kind = 'tick' | 'soft' | 'snap' | 'done' | 'err' | 'jump'
const PAT: Record<Kind, number | number[]> = { tick: 10, soft: 8, snap: 14, done: [10, 60, 18], err: [22, 50, 22, 50, 22], jump: [18, 40, 18] }
let el: HTMLLabelElement | null = null, last = 0
export function hap(kind: Kind = 'tick') {
  if (small('hap') === '0' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  last = Date.now()
  if (navigator.vibrate) { navigator.vibrate(PAT[kind]); return }
  const f = document.activeElement; if (f instanceof HTMLTextAreaElement || (f as HTMLElement | null)?.isContentEditable || (f instanceof HTMLInputElement && !/^(checkbox|radio|range|button|file|color)$/.test(f.type))) return // it would take the keyboard away
  if (!el) { el = document.createElement('label'); el.setAttribute('aria-hidden', 'true'); el.style.cssText = 'position:fixed;left:-99px;top:-99px;width:1px;height:1px;opacity:0;pointer-events:none'; const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1; el.append(i); document.body.append(el) }
  // clicking the label gives the hidden switch the focus in Safari: it goes back where it was, so Escape and the keys still reach the page
  const tap = () => { const was = document.activeElement as HTMLElement | null; el!.click(); if (document.activeElement === el!.firstChild) { if (was && was !== document.body && was.isConnected) was.focus({ preventScroll: true }); else (el!.firstChild as HTMLElement).blur() } }
  tap(); if (kind === 'err' || kind === 'jump') setTimeout(tap, kind === 'err' ? 110 : 60)
}
export function hapFor(m: string) {
  const bad = /^(Could ?n.t|Could not|Not (enough|deleted)|That file (is not|could not)|Saved reading plans could)|couldn.t be saved|out of space|did(n.t| not) (finish|start|save|play|load)|was not (added|turned)|stopped partway/i.test(m)
  if (bad) hap('err')
  else if (/^(Saved|Added|Bookmarked|Highlighted|Tagged|Copied|Moved|Updated|Backup restored|Marked as read|Note restored|Recovery key copied|Today.s reading is done|App lock is on|Backups are now locked|Everything is saved)\b|(is saved|was added|were added)\b/.test(m) && Date.now() - last > 350) hap('done')
}

// One listener for the whole app, as in the live app (hapWire): choices, tabs, switches and main buttons are felt. The row of tabs at the bottom isn't
let at = 0
export function feel(b: Element) {
  const n = Date.now(); if (n - at < 60 || n - last < 60) return
  at = n; hap(b.matches('.bg-primary') && !b.matches('[aria-pressed],[aria-checked],[aria-selected]') ? 'soft' : 'tick')
}
export function hapWire() {
  document.addEventListener('click', e => {
    const t = e.target as Element; if (!e.isTrusted || !t.closest || el?.contains(t)) return
    const b = t.closest<HTMLButtonElement>('button,[role="switch"],[role="tab"],[role="option"],[role="checkbox"],[role="radio"]')
    if (b && !b.disabled && b.matches('[aria-pressed],[aria-checked],[role="tab"],[role="option"],.btn.bg-primary')) feel(b)
  })
}
