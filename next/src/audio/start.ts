import { useSyncExternalStore } from 'react'
import { BOOKS, LANG, verses } from '../lib/bible'
import { small } from '../lib/store'
import { toast } from '../ui/toast'

// The part of Bible audio that is in the start of the app. iPhones only let a sound begin inside the tap itself, so what begins it can't wait to be loaded.
// Everything else (engine.ts) comes right after. Nothing here asks another site for anything before the person starts to listen
export type Nar = 'H' | 'S' | 'G'
export type Saved = { nar: Nar; tts: string; focus: boolean; src: 'rec' | 'tts' }
export type Now = {
  on: boolean; playing: boolean; load: boolean
  b: number; c: number; v: number; ver: string
  pos: number; dur: number; rate: number; rep: 'off' | 'chapter' | 'verse'; sleep: number
  alt: '' | 'H' | 'tts' // for this chapter only: another reader or the phone's voice, because the recording didn't load
  have: 0 | 1 | 2; getting: boolean // the saved copy of this chapter: 1 plays from its start only, 2 can jump
  novoice: boolean
  turn: number // goes up when the person picks a verse: the reader goes there
  n: number // goes up when a voice or the settings change
}
export const S: Now = { on: false, playing: false, load: false, b: 0, c: 1, v: 1, ver: 'BSB', pos: 0, dur: 0, rate: 1, rep: 'off', sleep: 0, alt: '', have: 0, getting: false, novoice: false, turn: 0, n: 0 }
const subs = new Set<() => void>()
export function set(x: Partial<Now>) { Object.assign(S, x); subs.forEach(f => f()) }
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useAudio = <T extends string | number | boolean>(pick: (s: Now) => T) => useSyncExternalStore(sub, () => pick(S))

let P: Saved | null = null
export function saved(x?: Partial<Saved>): Saved {
  if (!P) { P = { nar: 'H', tts: '', focus: false, src: 'rec' }; try { Object.assign(P, JSON.parse(small('audio') || '{}')) } catch { /* unreadable: the usual voice */ } }
  if (x) { P = { ...P, ...x }; small('audio', JSON.stringify(P)); set({ n: S.n + 1 }) }
  return P
}
export const rec = () => S.ver === 'BSB' && S.alt !== 'tts' && saved().src !== 'tts'

const CODE = 'Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tts Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev'.split(' ')
export const code = (b: number) => CODE[b]
// three of Gilbert's files hold another chapter: Hays reads those
export const wrong = (b: number, c: number) => ['Judges 17', '2 Chronicles 16', 'Luke 14'].includes(BOOKS[b][0] + ' ' + c)
export const nar = (b = S.b, c = S.c): Nar => { const n = S.alt === 'H' ? 'H' : saved().nar; return n === 'G' && wrong(b, c) ? 'H' : n }
export const url = (b: number, c: number, n: Nar) => `https://openbible.com/audio/${{ H: 'hays', S: 'souer', G: 'gilbert' }[n]}/BSB_${String(b + 1).padStart(2, '0')}_${CODE[b]}_${String(c).padStart(3, '0')}${n === 'S' ? '' : '_' + n}.mp3`

let A: HTMLAudioElement | undefined
export const el = () => { if (!A) { A = new Audio(); A.preload = 'auto' } return A }
// Online the recording comes straight from its site (?n=1 tells sw.js to leave it alone), because iPhones can't jump inside a sound that comes through a service worker. A saved copy that can jump is used in any case
const src = () => { const u = url(S.b, S.c, nar()); return navigator.onLine === false || S.have === 2 ? u : u + '?n=1' }
export function begin(quiet: boolean) {
  const a = el()
  a.muted = quiet // silent until the verse is reached
  a.src = src()
  a.defaultPlaybackRate = a.playbackRate = S.rate
  go()
}
export const go = () => el().play().catch((e: Error) => { if (e.name === 'NotAllowedError' && rec()) set({ playing: false, load: false }) })

// the phone's voices
export const PH = /^(fil|tl|ceb|ilo|hil)/i
export const fits = (ver = S.ver) => { try { return speechSynthesis.getVoices().filter(v => LANG[ver] ? PH.test(v.lang) : /^en/i.test(v.lang)) } catch { return [] } }
export function voice() { const l = fits(), k = saved().tts; return l.find(v => v.name === k) || l.find(v => v.localService && /en-US|fil|tl/i.test(v.lang)) || l.find(v => v.localService) || l[0] || null }
let say = 0, held: SpeechSynthesisUtterance | undefined
export const said: { end?: () => void; late?: boolean } = {} // late: the first verse was over before engine.ts was here
export function hush() { say++; try { speechSynthesis.cancel() } catch { /* no voices here */ } }
export function speak() {
  const id = ++say, L = verses(S.ver, S.b, S.c), ss = window.speechSynthesis; let v = S.v
  while (v > 1 && L?.[v - 1] === '') v-- // joined with the verse before it
  if (v !== S.v) set({ v })
  const t = L?.[v - 1]
  const bad = (m: string) => { set({ playing: false, load: false }); toast(m) }
  if (!ss) return bad('This phone has no voice for reading aloud')
  if (!t) return // engine.ts asks again when the text is in
  const u = held = new SpeechSynthesisUtterance(t), vo = voice(); let on = false // held: Chrome forgets a voice that nothing refers to, and then never says that it ended
  u.lang = vo?.lang ?? (LANG[S.ver] ? 'fil-PH' : 'en-US'); if (vo) u.voice = vo
  u.rate = Math.min(2, Math.max(.5, S.rate))
  u.onstart = () => { on = true; if (id === say) set({ load: false }) }
  u.onend = () => { if (id === say && S.playing) { if (said.end) said.end(); else said.late = true } }
  const start = () => { if (id !== say || held !== u) return; try { if (ss.paused) ss.resume(); ss.speak(u) } catch { /* told below */ } }
  // stopping the voice right before it speaks can silence it on iPhones
  if (ss.speaking || ss.pending) { ss.cancel(); setTimeout(start, 80) } else start()
  setTimeout(() => { if (id === say && S.playing && !on && !ss.speaking) bad('Your phone’s voice did not start. Tap play again.') }, 4000)
}

// called inside the tap
export function listen(b: number, c: number, v: number, ver: string) {
  if (S.on) { hush(); A?.pause() }
  set({ on: true, playing: true, load: true, b, c, v, ver, pos: 0, dur: 0, alt: '', have: 0 })
  if (rec()) begin(v > 1); else speak()
  void import('./engine').then(m => m.take(), () => { hush(); A?.pause(); set({ on: false, playing: false }); toast('The player didn’t load. Check your internet, then try again.') })
}
