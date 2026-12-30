import app from '../gen/app.json'
import { get } from './store'

// The colours and the size of the app's text, on the whole page
export function dress() {
  const { theme, ts } = get('prefs'), h = document.documentElement, T = (app.themes as Record<string, Record<string, string>>)[theme] ?? app.themes.eink
  h.dataset.theme = h.dataset.vbt = theme
  h.style.fontSize = `${16 * ts}px`
  h.style.colorScheme = theme === 'dark' ? 'dark' : 'light'
  for (const k in T) h.style.setProperty('--' + k, T[k as keyof typeof T])
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', T.bg)
}
