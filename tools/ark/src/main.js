import { mountArk } from './ark-ui.js'
import css from './ark-ui.css'
export function mount(host, o) { if (!document.getElementById('ak-css')) { const s = document.createElement('style'); s.id = 'ak-css'; s.textContent = css; document.head.append(s) } return mountArk(host, o) }
