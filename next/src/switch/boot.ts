import { small } from '../lib/store'
import { SWITCHED } from './where'

// The switch: at /v3/ this app takes the place of the live app, on the same web address, so it finds the person's things there (verbo-lib and the
// verbo- settings) and brings them over by itself, before anything shows. The live app's data is only read (notes/live.ts): it stays as it is,
// as the backup it is, until the person removes it in Offline and backup. vnext-switched: when it was last brought over, and a mark of what
// the live app held then. When that changes (an old window of the live app saved something after the move), the next start brings it over again.
const KEY = 'switched'
type Done = { at: number; fp: string }
const read = (): Done | null => { try { const o = JSON.parse(small(KEY) ?? 'null'); return o && typeof o.fp === 'string' ? o : null } catch { return null } }

// first: the live app's app lock, so it covers the screen before any of the person's things can be seen, the move included
export async function lockFirst() {
  if (!SWITCHED || read()) return
  try { await (await import('../notes/live')).lockOnly() } catch (e) { console.error('lock first', e) }
}

let screen: HTMLElement | null = null
function wait(again: boolean) {
  const s = screen = document.createElement('div'), t = document.createElement('div'), a = document.createElement('div')
  s.className = 'fixed inset-0 z-[2147483000] flex flex-col items-center justify-center gap-[10px] bg-bg px-[28px] text-center text-ink leading-[normal]'
  s.setAttribute('role', 'status'); t.className = 'text-[1.25rem] font-semibold'; a.className = 'max-w-[320px] text-[.9375rem] text-muted'
  t.textContent = again ? 'Bringing over your latest notes' : 'Moving your notes to the new Verbo'
  a.textContent = again ? 'An earlier Verbo window saved something after the move. This takes a moment.' : 'Your notes, highlights and settings come over now. Keep Verbo open for a moment.'
  s.append(t, a); document.body.append(s)
  dispatchEvent(new Event('trial-up')) // the start picture lies over everything: it goes, so these words can be read
}

// after: what to say once the app is up
let told: string | null = null
export const tell = () => told

export async function bringOver(): Promise<void> {
  if (!SWITCHED) return
  const last = read()
  let fp: string | null = null
  try { fp = await (await import('../notes/live')).mark() } catch (e) { console.error('mark', e); if (last) return }
  if (fp === null) { if (!last) small(KEY, JSON.stringify({ at: Date.now(), fp: '' })); return } // nothing of the live app on this device
  if (last && last.fp === fp) return
  const show = setTimeout(() => wait(!!last), 250) // a quick move shows nothing
  try {
    const L = await import('../notes/live'), r = await L.carry()
    small(KEY, JSON.stringify({ at: Date.now(), fp: await L.mark().catch(() => fp) ?? fp }))
    if (r && !last) told = r.lost || r.settled.left.length ? 'Your notes and settings came over from the earlier Verbo. A few things stayed there. Bring things over again in Journal to see which.' : 'Your notes and settings came over from the earlier Verbo.'
    else if (r && r.brought.added + r.brought.newer) told = 'Notes saved in an earlier Verbo window came over.'
  } catch (e) {
    console.error('bring over', e)
    told = (e as Error)?.name === 'QuotaExceededError' ? 'Your notes couldn’t come over: this device is out of space. They are safe in the earlier Verbo.' : 'Your notes couldn’t come over just now. They are safe in the earlier Verbo, and Verbo tries again next time it opens.'
  } finally { clearTimeout(show); screen?.remove(); screen = null }
}
