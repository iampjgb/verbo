import { SWITCHED } from '../switch/where'
import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { hapFor } from './hap'
type Act = { label: string; go: () => void }
let msg = '', n = 0, act: Act | undefined
const subs = new Set<() => void>()
const tell = () => subs.forEach(f => f())
const ms = (m: string) => Math.max(2400, Math.min(8000, 1000 + m.length * 65))
export function toast(m: string, a?: Act) { hapFor(m); msg = m; act = a; n++; tell() }
export const soon = (what: string) => toast(`${what} isn’t ${SWITCHED ? 'in this version of Verbo' : 'part of this trial'} yet.`)
export async function copy(t: string, done = 'Copied') {
  try { await navigator.clipboard.writeText(t); toast(done) } catch { toast('Couldn’t copy. Select the text and copy it yourself.') }
}
export async function share(t: string) {
  if (!navigator.share) return copy(t, 'Copied, ready to paste')
  try { await navigator.share({ text: t }) } catch (e) { if ((e as Error).name !== 'AbortError') copy(t, 'Copied, ready to paste') }
}
export function Toast() {
  const k = useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => n)
  useEffect(() => { if (!msg) return; const t = setTimeout(() => { msg = ''; n++; tell() }, act ? Math.max(8000, ms(msg) + 3000) : ms(msg)); return () => clearTimeout(t) }, [k])
  // the browser puts an open drawer over everything else, so a message is shown inside it, and moves out when the drawer goes
  const [host, setHost] = useState<Element | null>(null)
  useLayoutEffect(() => { const l = msg ? document.querySelectorAll<HTMLDialogElement>('dialog.low[open]:not(.gone,[data-dock])') : null, d = l?.[l.length - 1] ?? null; setHost(d); if (!d) return; const out = () => setHost(null); d.addEventListener('close', out); return () => d.removeEventListener('close', out) }, [k])
  const it = <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 wl:left-[92px] ls:left-[calc(68px+env(safe-area-inset-left))] dk:right-(--dock) bottom-[140px] z-90 flex justify-center px-4">{msg && <p className="flex w-max max-w-full animate-[fade_.16s_ease-out] items-center rounded-[22px] bg-bar px-[18px] py-[12px] text-[.875rem] leading-[1.35] font-medium text-on-bar shadow-[0_6px_20px_rgba(0,0,0,.25)]">{msg}{act && <button type="button" data-act className="pointer-events-auto relative -my-[13px] ml-[14px] inline-flex min-h-[44px] items-center px-[4px] font-semibold text-primary after:absolute after:inset-x-[-8px] after:inset-y-0 after:content-['']" onClick={() => { act?.go(); msg = ''; n++; tell() }}>{act.label}</button>}</p>}</div>
  return host ? createPortal(it, host) : it
}
