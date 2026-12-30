import { get, put, type Disp, type Theme } from './store'

// Theme by itself, brightness and the size of the app's text (Settings), as in the live app
const mins = (t: string) => { const [h, m] = t.split(':'); return +h * 60 + +m }
const night = matchMedia('(prefers-color-scheme: dark)')
export const clockNight = (d = get('disp'), t = new Date()) => { const x = t.getHours() * 60 + t.getMinutes(), a = mins(d.from), b = mins(d.to); return a === b ? false : a < b ? x >= a && x < b : x >= a || x < b }
const nightNow = () => { const d = get('disp'); return d.by === 'phone' ? night.matches : clockNight(d) }
export const dayTheme = (): Theme => { const d = get('disp'), t = get('prefs').theme; return d.day || (t === 'dark' ? 'eink' : t) }
// how much darker the page is, 0 to .7
export const dimNow = () => { const d = get('disp'), o = Math.min(.7, 1 - d.b / 100 * (d.dim && clockNight(d) ? .8 : 1)); return o > .001 ? o : 0 }
const theme = (t: Theme) => { if (get('prefs').theme !== t) put('prefs', { ...get('prefs'), theme: t }) }
export function setDisp(x: Partial<Disp>) { put('disp', { ...get('disp'), ...x }); tick() }
export function setTheme(t: Theme) { const d = get('disp'); theme(t); if (d.auto) setDisp(nightNow() ? { night: t } : { day: t }); else if (t !== 'dark') setDisp({ day: t }) }

export const SIZES = [.92, 1, 1.15, 1.3, 1.5, 1.75, 2]
export const canPhone = () => { try { return navigator.maxTouchPoints > 1 && CSS.supports('font', '-apple-system-body') } catch { return false } }
const phoneSize = () => { const e = document.createElement('i'); e.style.cssText = 'position:absolute;visibility:hidden;font:-apple-system-body'; document.body.append(e); const x = parseFloat(getComputedStyle(e).fontSize) || 17; e.remove(); return Math.max(.85, Math.min(2, x / 17)) }
export const setSize = (ts: number) => { if (get('disp').tsPh) put('disp', { ...get('disp'), tsPh: false }); put('prefs', { ...get('prefs'), ts }) }

let dim = -1
function tick() {
  const d = get('disp'); if (d.auto) theme(nightNow() ? d.night : dayTheme())
  if (d.tsPh && canPhone()) { const ts = phoneSize(); if (Math.abs(ts - get('prefs').ts) > .001) put('prefs', { ...get('prefs'), ts }) }
  const o = dimNow(); if (o !== dim) { dim = o; put('prefs', { ...get('prefs') }) } // the page is dressed again
}
export function startDisplay() { tick(); setInterval(() => { if (!document.hidden) tick() }, 30000); night.addEventListener('change', tick); document.addEventListener('visibilitychange', () => { if (!document.hidden) tick() }) }
