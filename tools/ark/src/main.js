import { mountArk } from './ark-ui.js'
import css from './ark-ui.css'
// small files that come with the ark: animals and people, landmarks, and where everything stands
async function part(u) { const r = await fetch(u); if (!r.ok) throw new Error('file ' + r.status); const b = new Uint8Array(await r.arrayBuffer()); if (b[0] !== 31 || b[1] !== 139) return b.buffer; if (typeof DecompressionStream === 'undefined') throw new Error('old browser'); return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
export function mount(host, o) {
  if (!document.getElementById('ak-css')) { const s = document.createElement('style'); s.id = 'ak-css'; s.textContent = css; document.head.append(s) }
  return mountArk(host, { life: () => part(o.base + 'life1.gz'), folk: () => part(o.base + 'folk1.gz'), marks: () => part(o.base + 'marks1.gz'), more: async s => JSON.parse(new TextDecoder().decode(await part(o.base + s + '1-more.gz'))), ...o })
}
