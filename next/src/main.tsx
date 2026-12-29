import { createRoot } from 'react-dom/client'
import app from './gen/app.json'
import { App } from './App'
import { V3 } from './lib/data'
import { get } from './lib/store'
import './styles.css'

export function dress() {
  const { theme, ts } = get('prefs'), h = document.documentElement, T = (app.themes as Record<string, Record<string, string>>)[theme] ?? app.themes.eink
  h.dataset.theme = theme
  h.style.fontSize = `${16 * ts}px`
  h.style.colorScheme = theme === 'dark' ? 'dark' : 'light'
  for (const k in T) h.style.setProperty('--' + k, T[k as keyof typeof T])
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', T.bg)
}
dress()
// the fonts are the live app's own files
const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = V3 + 'fonts/fonts.css'; document.head.append(f)
createRoot(document.getElementById('root')!).render(<App dress={dress} />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}) })
