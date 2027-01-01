import { useSyncExternalStore } from 'react'
import { menu } from '../lib/nav'
import { covered } from '../lib/wide'
import { get, put, small, subscribe } from '../lib/store'
import { iso } from '../lib/today'
import { isDev, useNotes, when } from '../notes/db'

// The live app's menu button: 44 px, three lines. The menu itself loads a moment after the start
// grow: on a page whose pictures grow with the words
export const MenuButton = ({ grow }: { grow?: boolean }) => <button type="button" aria-label="Open menu" onClick={() => menu()} className="icb"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={grow ? 'tl:[zoom:1.15] txl:[zoom:1.3]' : undefined}><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>

// The dot on Journal: today's devotion is waiting. It goes once Journal was opened, or for good in Settings
export function useDot(here: boolean) {
  const { rows } = useNotes(), day = new Date().toDateString(), seen = useSyncExternalStore(subscribe, () => small('jnseen')) === day
  if (here && !seen) queueMicrotask(() => small('jnseen', day))
  return !!rows && !here && !seen && small('jndot') !== '0' && !rows.some(r => !r.gone && isDev(r.n) && new Date(when(r.n)).toDateString() === day)
}

// A day counts as read when a Bible chapter, a book or a commentary was open for 20 seconds (Calendar)
let t = 0, done = ''
function look() {
  const on = !document.hidden && !covered() && /^#(read$|library\/(own|bk|cm)\/.)/.test(location.hash)
  if (!on) { clearTimeout(t); t = 0; return } if (t || done === iso()) return
  t = window.setTimeout(() => { t = 0; if (document.hidden) return; const d = done = iso(), { list } = get('days'); if (!list.includes(d)) put('days', { list: [...list, d].slice(-1500) }) }, 20000)
}
export function startDays() { for (const [e, k] of [[window, 'popstate'], [window, 'click'], [document, 'visibilitychange']] as const) e.addEventListener(k, () => setTimeout(look, 60)); look() }
