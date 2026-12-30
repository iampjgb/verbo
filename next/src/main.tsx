import { createRoot } from 'react-dom/client'
import { App } from './App'
import { V3 } from './lib/data'
import { startDisplay } from './lib/display'
import { startLock } from './lock'
import { startOffline } from './offline'
import { dress } from './lib/dress'
import { feel, hapWire } from './ui/hap'
import { tabWire } from './ui/move'
import './styles.css'

dress(); startDisplay(); startLock(); startOffline(); hapWire(); tabWire(feel)
// the fonts are the live app's own files
const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = V3 + 'fonts/fonts.css'; document.head.append(f)
createRoot(document.getElementById('root')!).render(<App dress={dress} />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}) })
