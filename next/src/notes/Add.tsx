import { useEffect, useRef, useState } from 'react'
import { askKeep, useOffline } from '../offline'
import { Sheet } from '../ui/Sheet'
import { toast } from '../ui/toast'
import { sizeOf } from './editor'

// "Add to note" and the voice note (the live app's natt-grid, stk, nedRecStart and nedRecEnd)
const G = {
  photo: 'M6 5h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zM10.600 10a1.600 1.600 0 1 1-3.200 0 1.600 1.600 0 0 1 3.200 0zM21 16l-5-5-8 8',
  cam: 'M4 8h3l2-3h6l2 3h3v11H4zM15.500 13a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0z',
  vid: 'M6 6h7a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3zM16 10l5-3v10l-5-3',
  mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  file: 'M6 3h8l5 5v13H6zM14 3v5h5', pen: 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',
  emo: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM8 14.500a5 5 0 0 0 8 0M9 9.200v.6M15 9.200v.6',
}
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), tab = ios && (navigator as { standalone?: boolean }).standalone !== true && !matchMedia('(display-mode: standalone)').matches
export function AddSheet({ onClose, pick, voice, draw, emoji, wide }: { onClose: () => void; emoji: () => void; pick: (accept: string, camera: boolean, many: boolean) => void; voice: () => void; draw: () => void; wide: boolean }) {
  const { kept } = useOffline(), [use, setUse] = useState(0)
  useEffect(() => { void askKeep(false); navigator.storage?.estimate?.().then(e => setUse(e.usage ?? 0), () => {}) }, [])
  const keep = async () => { if (await askKeep(true)) toast('Your photos and videos are kept safe on this phone'); else toast(tab ? 'Safari said no for now. Add Verbo to your Home Screen, or save a backup to keep a copy.' : 'Your phone said no for now. Save a backup to keep a copy.', { label: 'Save a backup', go: () => void import('../menu/Offline').then(m => m.saveBackup()) }) }
  const tiles: [string, keyof typeof G, () => void][] = [['Photos and videos', 'photo', () => pick('image/*,video/*', false, true)], ['Take photo', 'cam', () => pick('image/*', true, false)], ['Record video', 'vid', () => pick('video/*', true, false)], ['Voice note', 'mic', voice], ['File', 'file', () => pick('', false, true)], [wide ? 'Drawing' : 'Write on the page', 'pen', draw], ...(wide ? [] : [['Emoji', 'emo', emoji] as [string, keyof typeof G, () => void]])]
  return (
    <Sheet live="" title="Add to note" onClose={onClose}>
      <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-[10px] px-[16px] pt-[4px] pb-[8px]">{tiles.map(([t, ic, go]) => <button key={t} type="button" onClick={go} className="inh flex min-h-[92px] flex-col items-center justify-center gap-[8px] rounded-[16px] bg-chip text-center text-[.875rem] active:opacity-70"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-primary"><path d={G[ic]} /></svg>{t}</button>)}</div>
      {kept === null ? <p className="mx-[20px] mt-[4px] mb-[calc(18px+env(safe-area-inset-bottom))] text-[.8125rem] text-muted">{use ? `Verbo uses ${sizeOf(use)} on this phone. Photos are made smaller. Files over 100 MB are not added.` : 'Everything you add stays on this phone.'}</p>
        : <div className={`mx-[16px] mt-[4px] mb-[calc(18px+env(safe-area-inset-bottom))] flex items-start gap-[12px] rounded-[14px] px-[14px] py-[12px] ${kept ? 'bg-ok-tint' : 'bg-chip'}`}>
          <span aria-hidden="true" className={`flex h-[28px] w-[28px] flex-none items-center justify-center rounded-[14px] text-[15px] font-bold ${kept ? 'bg-ok text-white' : 'bg-surface text-warn'}`}>{kept ? <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg> : '!'}</span>
          <div className="min-w-0 flex-1"><p className="text-[.9375rem] font-semibold">{kept ? 'Kept safe on this phone' : 'Your phone may clear these'}</p>
            <p className="mt-[2px] text-[.875rem] leading-[1.4] text-muted">{kept ? `Photos and videos open offline. ${use ? sizeOf(use) + ' used on this phone.' : ''}` : tab ? 'Safari can clear what Verbo keeps when you haven’t opened it for a while. Adding Verbo to your Home Screen keeps it safer.' : 'When space runs low, your phone can remove what Verbo keeps.'}</p>
            {!kept && <button type="button" onClick={() => void keep()} className="btn mt-[10px] min-h-[40px] border border-primary bg-primary shadow-p text-[.875rem] text-on-primary">Keep them safe</button>}</div>
        </div>}
    </Sheet>
  )
}

// One recording at a time. It ends by itself after ten minutes, and the microphone is let go of whatever happens
export class Recorder {
  private rec: MediaRecorder; private bits: Blob[] = []; private want = true; private over: (f: File | null) => void = () => {}
  t0 = Date.now(); ended = new Promise<File | null>(ok => { this.over = ok })
  static async start(): Promise<Recorder | null> {
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('Voice notes are not available in this browser'); return null }
    let st: MediaStream; try { st = await navigator.mediaDevices.getUserMedia({ audio: true }) } catch { toast('Verbo needs microphone access to record. You can allow it in Settings.'); return null }
    try { return new Recorder(st) } catch { st.getTracks().forEach(t => t.stop()); toast('Voice notes are not available in this browser'); return null }
  }
  private constructor(st: MediaStream) {
    const mime = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'].find(t => MediaRecorder.isTypeSupported?.(t))
    this.rec = new MediaRecorder(st, mime ? { mimeType: mime } : undefined)
    this.rec.ondataavailable = e => { if (e.data?.size) this.bits.push(e.data) }
    this.rec.onstop = () => {
      st.getTracks().forEach(t => t.stop()); if (!this.want || !this.bits.length) return this.over(null)
      const type = this.rec.mimeType || this.bits[0].type || mime || 'audio/webm', d = new Date()
      this.over(new File([new Blob(this.bits, { type })], `Voice note ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}${/mp4/.test(type) ? '.m4a' : '.webm'}`, { type }))
    }
    this.rec.start(1000)
  }
  end(keep: boolean) { this.want = keep; if (this.rec.state === 'inactive') this.over(null); else this.rec.stop(); return this.ended }
}
export function RecordSheet({ r, end }: { r: Recorder; end: (keep: boolean) => void }) {
  const [s, setS] = useState(0), done = useRef(end); done.current = end
  useEffect(() => { const t = setInterval(() => { const n = Math.floor((Date.now() - r.t0) / 1000); setS(n); if (n >= 600) done.current(true) }, 500); return () => clearInterval(t) }, [r])
  return (
    <Sheet title="Voice note" stay onClose={() => {}}>
      <div className="flex flex-col items-center gap-[8px] pt-[8px]">
        <div role="timer" aria-live="off" className="text-[2.5rem] font-semibold tabular-nums text-primary">{Math.floor(s / 60)}:{String(s % 60).padStart(2, '0')}</div>
        <p className="text-[.875rem] text-muted">Recording. Up to 10 minutes.</p>
        <div className="flex w-full gap-[8px] pt-[8px]"><button type="button" className="btn min-h-[44px] flex-1 border border-control" onClick={() => end(false)}>Cancel</button><button type="button" className="btn min-h-[44px] flex-1 bg-primary text-on-primary" onClick={() => end(true)}>Stop and add</button></div>
      </div>
    </Sheet>
  )
}
