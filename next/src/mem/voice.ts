import { toast } from '../ui/toast'
import { box } from './box'
import { hush } from './recording'
import { stop as quiet } from './sound'

// Your own voice, kept in memory only: it goes when you rate the verse, record again, open another verse or leave (vc… in the live app). It is never saved and never sent
export type Mine = { id: string; s: number; on?: true; play?: true }
export const mine = box<Mine | null>(null)
let k = 0, rec: MediaRecorder | null = null, url = '', timer = 0, audio: HTMLAudioElement | null = null

export function end() { try { if (rec && rec.state !== 'inactive') rec.stop() } catch { /* it had stopped */ } }
export function drop() { k++; clearInterval(timer); end(); audio?.pause(); if (url) { URL.revokeObjectURL(url); url = '' } if (mine.get()) mine.set(null) }
// done: called when there is something to listen to
export async function record(id: string, done: () => void) {
  quiet(); drop(); hush(); const me = ++k
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Recording is not available in this browser')
  let st: MediaStream
  try { st = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { if (me === k) toast('Verbo needs microphone access to record. You can allow it in Settings.'); return }
  const off = () => st.getTracks().forEach(t => t.stop()); if (me !== k) return off()
  const type = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported?.(t)), parts: Blob[] = [], t0 = Date.now(); let r: MediaRecorder
  try {
    r = new MediaRecorder(st, type ? { mimeType: type } : undefined)
    r.ondataavailable = e => { if (e.data?.size) parts.push(e.data) }
    r.onstop = () => {
      off(); if (rec === r) rec = null; if (me !== k) return
      clearInterval(timer); if (!parts.length) { mine.set(null); return toast('Nothing was recorded. Try again.') }
      url = URL.createObjectURL(new Blob(parts, { type: r.mimeType || type || 'audio/webm' })); mine.set({ id, s: Math.max(1, Math.round((Date.now() - t0) / 1000)) }); done()
    }
    r.start(1000)
  } catch { off(); return toast('Recording did not start. Try again.') }
  rec = r; mine.set({ id, on: true, s: 0 })
  timer = window.setInterval(() => { const n = Math.floor((Date.now() - t0) / 1000), v = mine.get(); if (!v?.on) return; if (n !== v.s) mine.set({ ...v, s: n }); if (n >= 180) end() }, 300) // three minutes at most
}
export function listen() {
  const v = mine.get(); if (!v || !url) return
  const a = audio ??= new Audio(), off = () => { const m = mine.get(); if (m?.play) mine.set({ id: m.id, s: m.s }) }
  if (v.play) { a.pause(); return off() }
  quiet(); hush(); a.onended = off; a.onerror = () => { if (!url) return; off(); toast('This recording did not play. Record it again.') }; a.src = url; a.play().catch(off); mine.set({ ...v, play: true })
}
