// The data files of Search, inside the worker. X gives a file or null while it loads, and notes that this search missed it; when it arrives the search runs again
let base = ''
const got = new Map<string, unknown>(), st = new Map<string, 'wait' | 'fail' | 'none'>()
export const missed = new Set<string>()
let later = () => {}
export function start(v3: string, f: () => void) { base = v3; later = f }

// a packed file, unless the server unpacked it already
async function unpack(r: Response): Promise<unknown> {
  const b = new Uint8Array(await r.arrayBuffer())
  if (b[0] !== 31 || b[1] !== 139) return JSON.parse(new TextDecoder().decode(b))
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
}
async function net(rel: string): Promise<unknown> {
  for (let k = 0; ; k++) {
    try {
      const r = await fetch(base + 'data/' + rel)
      if (r.ok) return rel.endsWith('.gz') ? await unpack(r) : await r.json()
      if (r.status === 404 || k > 1) throw r.status
    } catch (e) { if (typeof e === 'number' || k > 1 || !navigator.onLine) throw e }
    await new Promise(r => setTimeout(r, k ? 3000 : 1200))
  }
}
export function X<T>(rel: string): T | null {
  const j = got.get(rel)
  if (j !== undefined) return j as T
  if (st.get(rel) === 'none') return null
  missed.add(rel)
  if (!st.has(rel)) {
    st.set(rel, 'wait')
    // no Hebrew or Greek word begins with some letters: those files don't exist, which is an answer too
    net(rel).then(x => { got.set(rel, x); st.delete(rel) }, e => { st.set(rel, e === 404 && /^conc\/[fgs]\//.test(rel) ? 'none' : 'fail') }).finally(() => later())
  }
  return null
}
export const peek = <T,>(rel: string) => (got.get(rel) as T | undefined) ?? null // only when it's here already
export const failed = (rel: string) => st.get(rel) === 'fail'
export function again() { for (const [k, v] of st) if (v === 'fail') st.delete(k) }
