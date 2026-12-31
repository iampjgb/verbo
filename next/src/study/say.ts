import { toast } from '../ui/toast'

// a Greek or Hebrew word in the phone's own voice (alSay1, alSpeak in the live app)
export const canSay = 'speechSynthesis' in window
export function say(word: string, he: boolean) {
  const t = word.split(',')[0].replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0]/g, '').replace(/\u05BE/g, ' ').trim()
  try {
    const all = speechSynthesis.getVoices(), v = all.find(x => (he ? /^(he|iw)/i : /^el/i).test(x.lang))
    if (!v && all.length) return toast(`This phone has no ${he ? 'Hebrew' : 'Greek'} voice yet. You can add one in its speech settings.`)
    const u = new SpeechSynthesisUtterance(t); if (v) u.voice = v
    u.lang = v ? v.lang : he ? 'he-IL' : 'el-GR'; u.rate = .7; if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); speechSynthesis.speak(u)
  } catch { toast('This phone cannot read aloud here') }
}
