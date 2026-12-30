import { useEffect, useSyncExternalStore } from 'react'
type Act = { label: string; go: () => void }
let msg = '', n = 0, act: Act | undefined
const subs = new Set<() => void>()
const tell = () => subs.forEach(f => f())
export function toast(m: string, a?: Act) { msg = m; act = a; n++; tell() }
export const soon = (what: string) => toast(`${what} isn’t part of this trial yet.`)
export async function copy(t: string, done = 'Copied') {
  try { await navigator.clipboard.writeText(t); toast(done) } catch { toast('Couldn’t copy. Select the text and copy it yourself.') }
}
export async function share(t: string) {
  if (!navigator.share) return copy(t, 'Copied, ready to paste')
  try { await navigator.share({ text: t }) } catch (e) { if ((e as Error).name !== 'AbortError') copy(t, 'Copied, ready to paste') }
}
export function Toast() {
  const k = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => n)
  useEffect(() => { if (!msg) return; const t = setTimeout(() => { msg = ''; n++; tell() }, act ? 6000 : Math.max(2600, msg.length * 60)); return () => clearTimeout(t) }, [k])
  return <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(84px+env(safe-area-inset-bottom))] z-80 flex justify-center px-4">{msg && <p className="rounded-full bg-bar px-5 py-3 text-[.9375rem] font-medium text-on-bar shadow-2">{msg}{act && <button type="button" className="pointer-events-auto relative ml-3 font-bold underline after:absolute after:-inset-3 after:content-['']" onClick={() => { act?.go(); msg = ''; n++; tell() }}>{act.label}</button>}</p>}</div>
}
