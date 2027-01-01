import app from '../gen/app.json'
import { dimNow } from './display'
import { get } from './store'

// The colours and the size of the app's text, on the whole page
// first: the look to begin with, when the person's own choices aren't here yet
export function dress(first?: string) {
  const { theme: own, ts } = get('prefs'), theme = first || own, h = document.documentElement, T = (app.themes as Record<string, Record<string, string>>)[theme] ?? app.themes.eink
  h.dataset.theme = h.dataset.vbt = theme
  h.style.fontSize = `${16 * ts}px`
  h.style.setProperty('--ts', String(ts)); h.style.setProperty('--tb', String(1 + (ts - 1) / 2)); h.dataset.ts = ts >= 1.45 ? 'xl' : ts >= 1.25 ? 'l' : ts > 1 ? 'm' : ts < 1 ? 's' : '' // headings grow half as much; the live app's names for the sizes
  const dim = dimNow(); h.toggleAttribute('data-dim', dim > 0); h.style.setProperty('--vdim', String(1 - dim))
  h.style.colorScheme = theme === 'dark' ? 'dark' : 'light'
  for (const k in T) h.style.setProperty('--' + k, T[k as keyof typeof T])
  const hl = app.hl[theme === 'dark' ? 'dark' : 'light'] as Record<string, string>; for (const k in hl) h.style.setProperty('--hl-' + k, hl[k]) // the colors of highlights, for lists
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', dim ? `rgb(${[1, 3, 5].map(i => Math.round(parseInt(T.bg.slice(i, i + 2), 16) * (1 - dim))).join(',')})` : T.bg)
}
