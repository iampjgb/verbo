import { useEffect, useSyncExternalStore } from 'react'
import { LANG } from '../lib/bible'
import { get, put } from '../lib/store'
import { toast } from '../ui/toast'
import { dueToday, list, name, soonest, type Opts, type Verse } from './core'
import { RECORDED, hush, recording, silence, type Playing } from './recording'

// Everything Memorize says out loud: a verse on the practice page, and Listen and repeat (mmPlay, mmSay, ssSay, lrPlay in the live app).
// It lives outside the pages, so it starts inside the tap: phones refuse a sound that starts later.
export function box<T>(v: T) { const subs = new Set<() => void>(); return { get: () => v, set: (x: T) => { v = x; subs.forEach(f => f()) }, use: () => useSyncExternalStore(f => { subs.add(f); return () => { subs.delete(f) } }, () => v) } }
export const opts = () => get('memset')
export const setOpts = (o: Partial<Opts>) => put('memset', { ...opts(), ...o })

// ---- the voices of the phone ----
const ph = (ver: string) => ver in LANG, synth = () => window.speechSynthesis as SpeechSynthesis | undefined
const ODD = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley|Deranged|Hysterical|Pipe Organ)$/i
const fits = (ver: string) => { try { return (synth()?.getVoices() ?? []).filter(v => ph(ver) ? /^(fil|tl|ceb|ilo|hil)/i.test(v.lang) : /^en/i.test(v.lang)) } catch { return [] } }
export function voices(ver: string, all: boolean): SpeechSynthesisVoice[] {
  const rank = (v: SpeechSynthesisVoice) => (/(premium|enhanced|natural|neural)/i.test(v.name) ? 0 : /google|microsoft|siri/i.test(v.name) ? 1 : 2) + (v.localService ? 0 : .5) + (/en-(US|GB)|fil|tl/i.test(v.lang) ? 0 : .2)
  const seen = new Set<string>(), u = fits(ver).filter(v => !seen.has(v.name) && seen.add(v.name))
  return (all ? u : u.filter(v => !ODD.test(v.name.replace(/\s*\(.*\)$/, '')))).sort((a, b) => all ? +b.localService - +a.localService || a.name.localeCompare(b.name) : rank(a) - rank(b) || a.name.localeCompare(b.name))
}
export const voiceName = (n: string) => n.replace(/^(Microsoft|Google)\s+/i, '').replace(/\s+Online\s*\(Natural\).*$/i, '').replace(/\s*-\s*English.*$/i, '').replace(/\s*\((Enhanced|Premium)\)$/i, ' $1').trim()
export const recorded = (ver: string) => RECORDED && ver === 'BSB' && (opts().vo.BSB ?? 'rec') === 'rec'
export function voice(ver: string): SpeechSynthesisVoice | null {
  const w = opts().vo[ver], all = voices(ver, true)
  return all.find(v => v.name === w) ?? (!w || w === 'rec' ? voices(ver, false).find(v => v.localService) : null) ?? all.find(v => v.localService) ?? all[0] ?? null
}
export function voiceLabel(ver: string) { if (recorded(ver)) return 'Hays, recorded Bible'; const v = voice(ver); return v ? `${voiceName(v.name)}, on this phone` : ph(ver) ? 'No Filipino voice yet' : 'Your phone’s voice' }
// a phone gives its list of voices a moment late
export function useVoices() {
  const n = late.use()
  useEffect(() => { const f = () => late.set(late.get() + 1), s = synth(); try { s?.getVoices(); s?.addEventListener?.('voiceschanged', f) } catch { /* no voices */ } const t = [250, 900].map(x => setTimeout(f, x)); return () => { t.forEach(clearTimeout); s?.removeEventListener?.('voiceschanged', f) } }, [])
  return n
}
const late = box(0)

// ---- one verse, once ----
type Said = { start: () => void; end: (sec: number) => void; bad: (why: 'none' | 'quiet') => void }
let speaking: SpeechSynthesisUtterance | null = null
function phone(x: Verse, rate: number, on: Said): Playing {
  const s = synth(); let live = true, began = false, t0 = Date.now()
  const stop = () => { if (!live) return; live = false; speaking = null; try { s?.cancel() } catch { /* nothing was playing */ } }
  const out: Playing = { stop, rate: () => {} } // the phone's voice takes a new speed the next time
  if (!s || (s.getVoices().length && !fits(x.ver).length)) { setTimeout(() => { if (live) { live = false; on.bad('none') } }); return out }
  const u = new SpeechSynthesisUtterance(x.tx), v = voice(x.ver), bad = () => { if (live) { stop(); on.bad('quiet') } }
  if (v) { u.voice = v; u.lang = v.lang } else u.lang = ph(x.ver) ? 'fil-PH' : 'en-US'
  u.rate = rate; u.onstart = () => { began = true; if (live) t0 = Date.now() }; u.onend = () => { if (live) { live = false; on.end((Date.now() - t0) / 1000) } }; u.onerror = bad
  speaking = u // kept, or some browsers forget it before it ends
  const go = () => { try { if (s.paused) s.resume(); s.speak(u) } catch { bad() } }
  // stopping the voice right before it speaks can silence it on iPhones
  if (s.speaking || s.pending) { s.cancel(); setTimeout(() => { if (live && speaking === u) go() }, 80) } else go()
  setTimeout(() => { if (live && !began && speaking === u && !s.speaking) bad() }, 4000)
  on.start(); return out
}
function once(x: Verse, rate: number, on: Said): Playing {
  let cur: Playing | null = null, r = rate, over = false
  const p: Playing = { stop: () => { over = true; cur?.stop() }, rate: k => { r = k; cur?.rate(k) } }
  if (recorded(x.ver)) cur = recording(x, rate, { start: on.start, end: on.end, lost: () => { if (!over) { cur?.stop(); cur = phone(x, r, on) } } })
  cur ??= phone(x, rate, on)
  return p
}
const none = (ver: string, long: boolean) => !synth() ? 'This phone has no voice for reading aloud' : ph(ver) ? long ? 'This phone has no Filipino voice. Add one in your phone’s settings to hear this verse.' : '' : 'This phone has no English voice'

// ---- the practice page: once, three times, or on and on ----
export const playing = box<{ id: string; n: number; load?: true } | null>(null)
let now: Playing | null = null, turn = 0
export function stop() { turn++; now?.stop(); now = null; if (playing.get()) { playing.set(null); silence() } }
export function play(x: Verse, times = opts().au.n) {
  if (playing.get()) return stop()
  hush(); leaveRepeat(); const k = ++turn, step = (n: number) => {
    playing.set({ id: x.id, n, load: true })
    now = once(x, opts().au.r, { start: () => { if (turn === k) playing.set({ id: x.id, n }) }, bad: w => { if (turn !== k) return; stop(); toast(w === 'none' ? none(x.ver, true) : 'Your phone’s voice did not start. Tap Listen again.') },
      end: () => { if (turn !== k) return; if (times && n >= times) stop(); else setTimeout(() => { if (turn === k) step(n + 1) }, 400) } })
  }
  step(1)
}
export function setPlay(o: Partial<Opts['au']>) { const au = { ...opts().au, ...o }; setOpts({ au }); if (o.r) now?.rate(o.r) }

// ---- Listen and repeat: every verse in turn, with quiet time after each ----
export type Rep = { ids: string[]; i: number; on: null | 'load' | 'play' | 'gap' }
export const repeat = box<Rep>({ ids: [], i: 0, on: null })
let heard: Playing | null = null, k2 = 0, t2 = 0
const set = (o: Partial<Rep>) => repeat.set({ ...repeat.get(), ...o })
export const verseAt = (r: Rep) => list().find(x => x.id === r.ids[r.i])
export function openRepeat(go = true) { const l = list(), d = dueToday(l); repeat.set({ ids: [...d, ...l.filter(x => !d.includes(x)).sort(soonest)].map(x => x.id), i: 0, on: null }); if (go) startRepeat() }
export function pauseRepeat() { k2++; clearTimeout(t2); heard?.stop(); heard = null; if (repeat.get().on) { set({ on: null }); silence() } }
export function leaveRepeat() { pauseRepeat() }
export function moveRepeat(d: number) { const r = repeat.get(), n = r.ids.length, on = !!r.on; if (!n) return; pauseRepeat(); set({ i: (r.i + d + n) % n }); if (on) startRepeat() }
export function setRepeat(o: Partial<Opts['lr']>) { setOpts({ lr: { ...opts().lr, ...o } }); if (o.r) heard?.rate(o.r) }
export function startRepeat(rep = 1) {
  const r = repeat.get(), x = verseAt(r); if (!x) return pauseRepeat()
  if (rep === 1) { hush(); stop() }
  const k = ++k2, live = () => k === k2, wait = (f: () => void, ms: number) => { clearTimeout(t2); t2 = window.setTimeout(() => { if (live()) f() }, ms) }
  const next = (skip = false) => {
    if (!skip && rep < opts().lr.n) return startRepeat(rep + 1)
    if (r.i + 1 < r.ids.length) { set({ i: r.i + 1 }); return startRepeat() }
    pauseRepeat(); set({ i: 0 }); toast('You heard all your memory verses')
  }
  set({ on: 'load' })
  heard = once(x, opts().lr.r, {
    start: () => { if (live()) set({ on: 'play' }) },
    end: sec => { if (!live()) return; if (!opts().lr.q) return wait(next, 700); set({ on: 'gap' }); wait(next, Math.max(2, sec) * 1000 + 600) },
    bad: w => {
      if (!live()) return
      if (w === 'quiet') { pauseRepeat(); return toast('Your phone’s voice did not start. Tap play again.') }
      if (r.ids.every(id => { const y = list().find(z => z.id === id); return !y || (!recorded(y.ver) && !fits(y.ver).length) })) { pauseRepeat(); return toast(ph(x.ver) ? none(x.ver, true) : 'This phone has no voice for reading aloud') } // none of them can be read: stop, don't run through all
      toast(ph(x.ver) ? `Skipped ${name(x)}: this phone has no Filipino voice` : 'This phone has no voice for reading aloud'); wait(() => next(true), 1200)
    },
  })
}
