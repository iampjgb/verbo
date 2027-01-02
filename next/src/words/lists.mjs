// Takes the lists of the letters and of the small words out of the live app. Run after a change in app.js:  node next/src/words/lists.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const s = readFileSync(new URL('../../../app.js', import.meta.url), 'utf8'), L = s.split('\n')
const part = name => { // a statement that starts a line, as many lines as it needs
  const i = L.findIndex(x => x.startsWith(`const ${name} =`)); if (i < 0) throw new Error(name + ' is not in app.js')
  for (let k = i + 1; k < i + 60; k++) { const t = L.slice(i, k).join('\n'); try { new Function(t); return t } catch { /* not whole yet */ } }
  throw new Error(name)
}
const G = new Function(['AL_H', 'AL_G', 'AL_V', 'AL_M', 'AL_N', 'TW_SMALL'].map(part).join('\n') + '\nreturn { AL_H, AL_G, AL_V, AL_M, AL_N, AL_K, TW_SMALL: [...TW_SMALL].join(" "), TW_SM2: [...TW_SM2] }')()
const pick = (rx, what) => { const m = rx.exec(s); if (!m) throw new Error(what + ' not found'); return new Function(`return ${m[1]}`)() }
const NO = Object.keys(pick(/ccForms\(\)\{[\s\S]*?const NO = (\{[^}]*\})/, 'ccForms'))
const he = pick(/this\.alSpeak\(he \? (\[[^\]]*\])/, 'the Hebrew names'), gr = pick(/this\.alSpeak\(he \? \[[^\]]*\]\[i\] : (\[[^\]]*\])/, 'the Greek names')
writeFileSync(new URL('./lists.json', import.meta.url), JSON.stringify({ ...G, NO: NO.join(' '), SAY: { h: he, g: gr } }) + '\n')
console.log(G.AL_H.length, G.AL_G.length, 'letters,', NO.length, 'words that are no form,', he.length, gr.length, 'names')
