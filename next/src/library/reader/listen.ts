import { toast } from '../../ui/toast'

// Reads the page aloud with the phone's own voice, turns it, and goes on (urSpeak in app.js)
let on = false, stopped: () => void = () => {}
export function hush() { if (!on) return; on = false; try { speechSynthesis.cancel() } catch { /* nothing was said */ } stopped() }
export function readAloud(words: () => string, turn: () => boolean, done: () => void = () => {}) {
  if (on) return hush()
  if (typeof speechSynthesis === 'undefined') return toast('This phone has no voice for reading aloud')
  on = true; stopped = done
  const say = () => {
    const t = on ? words() : ''; if (!t) return hush()
    const u = new SpeechSynthesisUtterance(t); u.rate = .95
    u.onend = () => { if (!on) return; if (!turn()) return hush(); setTimeout(() => { if (on) say() }, 600) }
    try { speechSynthesis.cancel(); speechSynthesis.speak(u) } catch { hush() }
  }
  say()
}
