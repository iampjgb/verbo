import { ArkView } from './ark-view.js'
import { PARTS, VS } from './parts.js'
const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild }
// o: {base, file(shape) -> model address, shape, switch: show Box and Ship, onShape(shape), read(ref), sizes:{box,ship}, keep}
export function mountArk(host, o) {
  const R = el(`<div class="ak"><canvas class="ak-c" tabindex="0" aria-label="3D model of Noah’s ark"></canvas>
   <div class="ak-pad" aria-hidden="true"><i></i></div>${o.switch ? '<div class="ak-seg ak-sw" role="group" aria-label="Shape of the ark"><button type="button" data-s="box">Box</button><button type="button" data-s="ship">Ship</button></div>' : ''}<div class="ak-tip${o.switch ? ' lo' : ''}" role="status" hidden></div>
   <div class="ak-b"><div class="ak-row" role="group" aria-label="Go to"></div><div class="ak-seg" role="group" aria-label="View"><button type="button" data-m="out">Outside</button><button type="button" data-m="cut">Cutaway</button><button type="button" data-m="walk">Walk</button></div></div>
   <div class="ak-ld"><span role="status">Loading the ark</span><div><i></i></div><button type="button" class="ak-ch" hidden>Try again</button></div><section class="ak-sh" hidden aria-label="Part of the ark"><span class="ak-g"></span><div class="ak-in"></div></section></div>`)
  host.appendChild(R); const $ = s => R.querySelector(s), tip = $('.ak-tip'), pad = $('.ak-pad'), row = $('.ak-row'), sh = $('.ak-sh'), ld = $('.ak-ld')
  pad.style.display = 'none'; row.style.display = 'none'
  let tt; const say = (t, ms = 3800) => { tip.textContent = t; tip.hidden = false; clearTimeout(tt); if (ms) tt = setTimeout(() => tip.hidden = true, ms) }
  const get = async (s, onp) => { const r = await fetch(o.file ? o.file(s) : o.base + 'out/' + s + '.glb'); if (!r.ok) throw new Error('file ' + r.status); const n = o.sizes?.[s] || 5e6; if (!r.body) return r.arrayBuffer(); const rd = r.body.getReader(), c = []; let g = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; c.push(value); g += value.length; $('.ak-ld i').style.width = Math.min(100, g / n * 100) + '%' } const b = new Uint8Array(g); let p = 0; for (const x of c) { b.set(x, p); p += x.length }
    if (b[0] !== 31 || b[1] !== 139) return b.buffer
    if (typeof DecompressionStream === 'undefined') throw new Error('old browser')
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
  const DK = [['Door', -1], ['Lower', 0], ['Middle', 1], ['Upper', 2]], ST = { '-1': [0, -40.5, Math.PI / 2, .06], 0: [-11, 0, 0, -.03], 1: [0, -8.6, Math.PI / 2, -.03], 2: [-20, 0, Math.PI, -.02] }
  row.innerHTML = DK.map(([t, d]) => `<button type="button" class="ak-ch" data-d="${d}">${t}</button>`).join('')
  const mark = d => row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === d))
  let V; try { V = new ArkView($('canvas'), o.base, { keep: o.keep, dpr: o.dpr || 2, get, ground: o.ground, onDeck: d => { mark(d); say(d < 0 ? 'Outside' : ['Lower deck', 'Middle deck', 'Upper deck'][d], 1800) }, onTap: h => h ? part(h.part) : close() }) } catch (e) { ld.innerHTML = '<span>This phone or browser can’t show the 3D view.</span>'; return { back: () => false, dispose() {}, ready: Promise.reject(e) } }
  const close = () => { sh.hidden = true; V.lift = 0; V.dirty = 1 }
  function part(p) {
    const f = PARTS[p]; if (!f) return close(); const q = f(V.shape); V.lastPart = p; tip.hidden = true
    $('.ak-in').innerHTML = `<div class="ak-hd"><h3>${q.t}</h3><span class="ak-pill${q.v.length ? '' : ' no'}">${q.v.length ? 'In the text' : 'Not in the text'}</span><button type="button" class="ak-x" aria-label="Close">×</button></div>` +
      q.v.map(r => `<div class="ak-v"><b>Genesis ${r}</b><span>${VS[r]}</span></div>`).join('') + (q.d ? `<p>${q.d}</p>` : '') + (q.v.length ? `<p class="ak-no"><b>Not in the text:</b> ${q.n[0].toLowerCase() + q.n.slice(1)}</p>` : '') + (o.read && q.v.length ? `<button type="button" class="ak-rd">Read Genesis ${q.v[0].split(':')[0]}</button>` : '')
    sh.hidden = false; V.lift = sh.offsetHeight * .42; V.dirty = 1; $('.ak-x').onclick = close; const r = $('.ak-rd'); if (r) r.onclick = () => o.read(q.v[0])
  }
  let cur = 'out'
  function mode(m) { close(); cur = m; V.setMode(m); R.querySelectorAll('.ak-b .ak-seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); const w = m === 'walk'; pad.style.display = w ? '' : 'none'; row.style.display = w ? '' : 'none'
    if (w) deck(-1); else { { const tall = V.asp < .8; Object.assign(V.orbT, m === 'cut' ? (tall ? { th: .78, ph: 1.36, r: 74 } : { th: .3, ph: 1.40, r: 104 }) : tall ? { th: 1.13, ph: 1.44, r: 126 } : { th: .55, ph: 1.475, r: 128 }); V.orbT.t.set(tall && m === 'cut' ? 10 : tall ? 6 : 2, tall ? 3 : 8, 0) } say(m === 'cut' ? 'One side is cut away to show all three decks.' : 'Drag to turn. Pinch to zoom. Tap a part to see its verse.') } }
  function deck(d) { const s = ST[d]; V.go(d, s[0], s[1], s[2], s[3]); mark(d); say(d < 0 ? 'Use the pad to walk up the ramp. Drag to look around.' : ['Lower deck', 'Middle deck, by the door', 'Upper deck'][d] + '. Tap anything to see its verse.') }
  R.querySelectorAll('.ak-b .ak-seg button').forEach(b => b.onclick = () => { if (V.m) mode(b.dataset.m) }); row.onclick = e => { const b = e.target.closest('button'); if (b) { close(); deck(+b.dataset.d) } }
  const mv = e => { const b = pad.getBoundingClientRect(); let x = (e.clientX - b.left - 56) / 40, y = (e.clientY - b.top - 56) / 40; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } V.mv = { f: -y, s: x }; pad.firstChild.style.transform = `translate(${x * 32}px,${y * 32}px)` }
  const end = () => { V.mv = { f: 0, s: 0 }; pad.firstChild.style.transform = '' }
  pad.addEventListener('pointerdown', e => { pad.setPointerCapture(e.pointerId); close(); mv(e); e.preventDefault() }); pad.addEventListener('pointermove', e => { if (pad.hasPointerCapture(e.pointerId)) mv(e) }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(k, end)
  const sw = s => R.querySelectorAll('.ak-sw button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s))
  const wait = bad => { ld.hidden = false; ld.firstChild.textContent = bad || 'Loading the ark'; $('.ak-ld div').style.display = bad ? 'none' : ''; $('.ak-ld button').hidden = !bad }
  let job = 0
  async function shape(s) { const me = ++job; sw(s); close(); if (!V.models[s]) { wait(''); $('.ak-ld i').style.width = '0' } try { await V.load(s); if (me !== job || V.dead) return; await V.show(s); ld.hidden = true; o.onShape?.(s) } catch (e) { if (me !== job) return; if (V.dead) return; $('.ak-ld button').onclick = () => go(s); wait(navigator.onLine === false ? 'This shape isn’t saved on this phone yet. Connect to the internet, then try again.' : 'The ark didn’t load.'); console.error(e); throw e } }
  // switching keeps the place and the view
  async function go(s) { const first = !V.m, w = { ...V.w }, out = V.outside; try { await shape(s) } catch (e) { return } if (V.shape !== s) return; if (first) return mode('out')
    V.setMode(cur); if (cur === 'walk') { V.w = w; V.outside = out; const F = V.m.nav.F; if (!out && V.floor(w.x, w.y, F[w.d]) === null) deck(w.d); else if (!out) V.w.z = F[w.d]; V.vis() } }
  R.querySelectorAll('.ak-sw button').forEach(b => b.onclick = () => { if (b.dataset.s !== V.shape || !ld.hidden) go(b.dataset.s) })
  let dy = null; sh.addEventListener('pointerdown', e => { if (e.target.closest('.ak-g,.ak-hd') && !e.target.closest('button')) { dy = e.clientY; sh.setPointerCapture(e.pointerId) } })
  sh.addEventListener('pointermove', e => { if (dy !== null) sh.style.transform = `translateY(${Math.max(0, e.clientY - dy)}px)` })
  const dn = e => { if (dy === null) return; const d = e.clientY - dy; dy = null; sh.style.transform = ''; if (d > 60) close() }; sh.addEventListener('pointerup', dn); sh.addEventListener('pointercancel', dn)
  const ready = go(o.shape || 'box')
  return { V, R, mode, deck, part, shape: go, close, ready, say, back: () => { if (sh.hidden) return false; close(); return true }, dispose: () => { clearTimeout(tt); V.dispose(); R.remove() } }
}
