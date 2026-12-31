import { createRoot } from 'react-dom/client'
import { App } from './App'
import { V3 } from './lib/data'
import { startDisplay } from './lib/display'
import { startLock } from './lock'
import { small } from './lib/store'
import { startOffline } from './offline'
import { dress } from './lib/dress'
import { feel, hapWire } from './ui/hap'
import { tabWire } from './ui/move'
import { bringOver, lockFirst, tell } from './switch/boot'
import { SWITCHED } from './switch/where'
import { toast } from './ui/toast'
import './styles.css'

// a tablet gets the live app's other manifest, as the live app's own page does (at /v3/ both are the live app's files)
if (SWITCHED) try { if (Math.min(screen.width, screen.height) >= 600) document.querySelector<HTMLLinkElement>('link[rel=manifest]')!.href = 'manifest-tablet.webmanifest' } catch { /* the phone's one stays */ }
// the first start at /v3/ keeps the live app's theme, which the start picture found (public/boot.js), until its settings came over
dress(SWITCHED && small('prefs') === null ? document.documentElement.dataset.theme : undefined); startDisplay(); hapWire(); tabWire(feel)
// the fonts are the live app's own files
const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = V3 + 'fonts/fonts.css'; document.head.append(f)
// at /v3/: the live app's lock comes over first and shows, then its things come over, and only then does the app show (switch/boot.ts)
void (async () => {
  await lockFirst(); startLock(); startOffline()
  await Promise.race([bringOver(), new Promise(r => setTimeout(r, 120000))]) // a move that hangs doesn't keep the app away for good; it goes on behind
  createRoot(document.getElementById('root')!).render(<App dress={dress} />)
  const t = tell(); if (t) setTimeout(() => toast(t), 900)
  if (import.meta.env.PROD && 'serviceWorker' in navigator) { const go = () => { navigator.serviceWorker.register('./sw.js').catch(() => {}) }; if (document.readyState === 'complete') go(); else addEventListener('load', go) }
})()
