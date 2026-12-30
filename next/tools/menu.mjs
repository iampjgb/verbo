// Takes the menu, the pages it opens and the update notice out of the live app, so the trial shows and does the same: the page text (index.html), the styles it needs and the code behind it (app.js).
// Run after a change of these in the live app:  node --expose-internals next/tools/menu.mjs
// What the trial does its own way (its own storage, its own reader) is in src/menu/host.ts; the names are in OURS below.
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
const { parse } = createRequire(import.meta.url)('internal/deps/acorn/acorn/dist/acorn')
const ROOT = new URL('../../', import.meta.url), read = f => readFileSync(new URL(f, ROOT), 'utf8'), out = (f, t) => writeFileSync(new URL('next/src/menu/' + f, ROOT), t)
const html = read('index.html'), app = read('app.js'), L = html.split('\n'), report = process.argv.includes('-v')

// ---------- the page text
const PAGES = ['updBar', 'onOffline', 'onPlans', 'onCalendar', 'onPrivacy', 'onAbout', 'onShareApp', 'onUpdates', 'ovMenu', 'ovSettings', 'ovMe', 'ovRemind', 'ovErase', 'encSet', 'ovPlM', 'ovPl', 'tourOn']
const line = k => { const i = L.findIndex(l => l.startsWith(`<sc-if value="{{ ${k} }}">`)); if (i < 0) throw new Error('not in index.html: ' + k); return i }
// one part starts at the start of a line and ends where its sc-if closes
function part(k) { const t = L.slice(line(k)).join('\n'); let d = 0, m; const rx = /<(\/?)sc-if\b/g; while ((m = rx.exec(t))) { d += m[1] ? -1 : 1; if (!d) return t.slice(0, m.index + 8) } throw new Error('no end: ' + k) }
const has = (t, s) => t.includes(s)
const extra = [part('hasToast')]
{ // Text and display stands behind Reading options on one line; the scrim, and what stands beside the locks of a backup
  const t = L.join('\n'), at = t.indexOf('<sc-if value="{{ ovDisplay }}">'), cut = (s) => { let d = 0, m; const rx = /<(\/?)sc-if\b/g; while ((m = rx.exec(s))) { d += m[1] ? -1 : 1; if (!d) return s.slice(0, m.index + 8) } }
  extra.push(cut(t.slice(at)))
  for (const k of ['encKey', 'encUnlock', 'ovBkRes', 'sbOn', 'sayOn']) { const i = t.indexOf(`<sc-if value="{{ ${k} }}">`); if (i >= 0) extra.push(cut(t.slice(i))) }
}
const scrim = L.filter(l => /class="scrim"/.test(l) && /ovAny|scrimOn|hasOverlay|ovScrim/.test(l)).slice(0, 1)
export const tpl0 = [...PAGES.map(part), ...extra]
if (report) console.log('scrim', scrim.map(x => x.slice(0, 300)), L.map((l, i) => [i + 1, l]).filter(x => /class="scrim"/.test(x[1])).slice(0, 6).map(x => x[0] + ' ' + x[1].slice(0, 200)))
