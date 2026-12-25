import { ArkView } from './ark-view.js'
import { PARTS, VS } from './parts.js'
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild }
const S = p => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`
const IC = { first: S('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>'), third: S('<circle cx="12" cy="6" r="3"/><path d="M6.5 20.5c0-5 2.2-8 5.5-8s5.5 3 5.5 8Z"/>'), top: S('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M6.5 9h4M17.5 9h-3M6.5 15h3M17.5 15h-4"/>'), reset: S('<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5V9h4.5"/>') }
const VIEWS = [['first', 'First person'], ['third', 'Third person'], ['top', 'Top view']]
const DECKS = ['Lower deck', 'Middle deck', 'Upper deck']
const ARR = '<svg class="ak-ar" viewBox="0 0 112 112" aria-hidden="true"><path d="m50 13 6-6 6 6M50 99l6 6 6-6M13 50l-6 6 6 6M99 50l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
// o: {base, file(shape) -> model address, ground(shape), shape, switch: show Box and Ship, onShape(shape), read(ref), sizes:{box,ship}, keep}
export function mountArk(host, o) {
  const R = el(`<div class="ak"><canvas class="ak-c" tabindex="0" aria-label="3D model of Noah’s ark"></canvas>
   <div class="ak-pad" data-p="walk" aria-hidden="true">${ARR}<i>Walk</i></div><div class="ak-pad ak-look" data-p="look" aria-hidden="true">${ARR}<i>Look</i></div>
   ${o.switch ? '<div class="ak-seg ak-sw" role="group" aria-label="Shape of the ark"><button type="button" data-s="box">Box</button><button type="button" data-s="ship">Ship</button></div>' : ''}
   <div class="ak-side"><button type="button" class="ak-rb ak-vb" aria-haspopup="menu" aria-expanded="false"><b>${IC.first}</b>View</button><button type="button" class="ak-rb ak-rs"><b>${IC.reset}</b>Reset</button>
    <div class="ak-pop" role="menu" aria-label="View" hidden>${VIEWS.map(x => `<button type="button" role="menuitemradio" data-pv="${x[0]}">${IC[x[0]]}${x[1]}</button>`).join('')}</div></div>
   <div class="ak-tip${o.switch ? ' lo' : ''}" role="status" hidden></div>
   <div class="ak-b"><div class="ak-row" role="group" aria-label="Go to"></div><div class="ak-seg" role="group" aria-label="Mode"><button type="button" data-m="out">Outside</button><button type="button" data-m="cut">Cutaway</button><button type="button" data-m="walk">Walk</button></div></div>
   <div class="ak-ld"><span role="status">Loading the ark</span><div><i></i></div><button type="button" class="ak-ch" hidden>Try again</button></div><section class="ak-sh" hidden aria-label="Part of the ark"><span class="ak-g"></span><div class="ak-in"></div></section></div>`)
  host.appendChild(R)
  const $ = s => R.querySelector(s), all = (s, f) => R.querySelectorAll(s).forEach(f), tip = $('.ak-tip'), row = $('.ak-row'), sh = $('.ak-sh'), ld = $('.ak-ld'), vb = $('.ak-vb'), pop = $('.ak-pop')
  let tt; const say = (t, ms = 3800) => { tip.textContent = t; tip.hidden = false; clearTimeout(tt); if (ms) tt = setTimeout(() => tip.hidden = true, ms) }
  // fetch with progress, then unpack
  const get = async (s, onp) => { const r = await fetch(o.file ? o.file(s) : o.base + 'out/' + s + '.glb'); if (!r.ok) throw new Error('file ' + r.status); const n = o.sizes?.[s] || 5e6; if (!r.body) return r.arrayBuffer(); const rd = r.body.getReader(), c = []; let g = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; c.push(value); g += value.length; $('.ak-ld i').style.width = Math.min(100, g / n * 100) + '%' } const b = new Uint8Array(g); let p = 0; for (const x of c) { b.set(x, p); p += x.length }
    if (b[0] !== 31 || b[1] !== 139) return b.buffer
    if (typeof DecompressionStream === 'undefined') throw new Error('old browser')
    return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() }
  // the starting place of each chip: x, y, direction, tilt
  const ST = { '-1': [0, -40.5, Math.PI / 2, .06], 0: [-11, 0, 0, -.03], 1: [0, -8.6, Math.PI / 2, -.03], 2: [-20, 0, Math.PI, -.02] }
  row.innerHTML = [['Door', -1], ['Lower', 0], ['Middle', 1], ['Upper', 2]].map(([t, d]) => `<button type="button" class="ak-ch" data-d="${d}">${t}</button>`).join('')
  const mark = d => row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.d === d))
  let V, cur = 'out', last = 'first'
  try {
    V = new ArkView($('canvas'), o.base, { keep: o.keep, dpr: o.dpr || 2, get, ground: o.ground, home: () => home(), onTouch: () => shut(), onDeck: d => { mark(d); say(d < 0 ? 'Outside' : DECKS[d], 1800) }, onTap: h => h ? part(h.part) : close(),
      onSpot: q => { if (!q) return say('Tap a spot inside the ark.'); V.go(V.w.d, q.x, q.y, V.w.yaw, 0); V.back3 = last === 'third'; V.face(); view(last); say(DECKS[V.w.d], 1800) } })
  } catch (e) { ld.innerHTML = '<span>This phone or browser can’t show the 3D view.</span>'; return { back: () => false, dispose() {}, ready: Promise.reject(e) } }
  const close = () => { sh.hidden = true; V.lift = 0; V.dirty = 1 }
  const shut = () => { pop.hidden = true; vb.setAttribute('aria-expanded', 'false'); pop.parentNode.style.zIndex = '' }
  function part(p) {
    const f = PARTS[p]; if (!f) return close(); const q = f(V.shape); tip.hidden = true
    $('.ak-in').innerHTML = `<div class="ak-hd"><h3>${q.t}</h3><span class="ak-pill${q.v.length ? '' : ' no'}">${q.v.length ? 'In the text' : 'Not in the text'}</span><button type="button" class="ak-x" aria-label="Close">×</button></div>` +
      q.v.map(r => `<div class="ak-v"><b>Genesis ${r}</b><span>${VS[r]}</span></div>`).join('') + (q.d ? `<p>${q.d}</p>` : '') + (q.v.length ? `<p class="ak-no"><b>Not in the text:</b> ${q.n[0].toLowerCase() + q.n.slice(1)}</p>` : '') + (o.read && q.v.length ? `<button type="button" class="ak-rd">Read Genesis ${q.v[0].split(':')[0]}</button>` : '')
    sh.hidden = false; V.lift = sh.offsetHeight * .42; V.dirty = 1; $('.ak-x').onclick = close; const r = $('.ak-rd'); if (r) r.onclick = () => o.read(q.v[0])
  }
  // which controls are on screen
  function show() {
    const w = cur === 'walk', two = w && V.pv !== 'top'; all('.ak-pad', p => p.style.display = two ? '' : 'none'); row.style.display = w ? '' : 'none'; vb.style.display = w ? '' : 'none'; shut()
    all('.ak-b .ak-seg button', b => b.setAttribute('aria-pressed', b.dataset.m === cur)); vb.firstChild.innerHTML = IC[V.pv]; all('.ak-pop button', b => b.setAttribute('aria-checked', b.dataset.pv === V.pv)); all('.ak-row button', b => b.style.display = b.dataset.d === '-1' && V.pv === 'top' ? 'none' : '')
  }
  // Outside and Cutaway: the starting view
  function home() { const tall = V.asp < .8; Object.assign(V.orbT, cur === 'cut' ? (tall ? { th: .78, ph: 1.36, r: 74 } : { th: .3, ph: 1.40, r: 104 }) : tall ? { th: 1.13, ph: 1.44, r: 126 } : { th: .55, ph: 1.475, r: 128 }); V.orbT.t.set(tall && cur === 'cut' ? 10 : tall ? 6 : 2, tall ? 3 : 8, 0) }
  function mode(m) { close(); cur = m; V.setMode(m); if (m === 'walk') deck(-1); else { home(); say(m === 'cut' ? 'One side is cut away to show all three decks.' : 'Drag to turn. Pinch to zoom. Tap a part to see its verse.') } show() }
  function deck(d) { const s = ST[d]; if (d < 0 && V.pv === 'top') V.pv = last; V.go(d, s[0], s[1], s[2], V.pv === 'third' ? -.12 : s[3]); mark(d); show(); say(V.pv === 'top' ? DECKS[d] + ' from above. Tap a spot to go there.' : d < 0 ? 'Left pad walks. Right pad looks around, up and down.' : ['Lower deck', 'Middle deck, by the door', 'Upper deck'][d] + '. Tap anything to see its verse.') }
  function view(pv) { close(); if (V.pv !== 'top') last = V.pv; V.setView(pv); if (pv !== 'top') last = pv; mark(V.outside ? -1 : V.w.d); show(); say({ first: 'First person', third: 'Third person', top: DECKS[V.w.d] + ' from above. Tap a spot to go there.' }[pv], pv === 'top' ? 3800 : 1600) }
  all('.ak-b .ak-seg button', b => b.onclick = () => { if (V.m) mode(b.dataset.m) }); row.onclick = e => { const b = e.target.closest('button'); if (b) { close(); deck(+b.dataset.d) } }
  vb.onclick = () => { const on = pop.hidden; close(); pop.hidden = !on; pop.parentNode.style.zIndex = on ? 6 : ''; vb.setAttribute('aria-expanded', on) }; all('.ak-pop button', b => b.onclick = () => view(b.dataset.pv)); $('.ak-rs').onclick = () => { shut(); if (V.m) V.reset() }
  // two pads, one for each thumb
  all('.ak-pad', p => { const k = p.querySelector('i'), look = p.dataset.p === 'look', set = (x, y) => { if (look) V.look = { x, y: -y }; else V.mv = { f: -y, s: x }; k.style.transform = x || y ? `translate(${x * 32}px,${y * 32}px)` : '' }
    const mv = e => { const b = p.getBoundingClientRect(); let x = (e.clientX - b.left - 56) / 40, y = (e.clientY - b.top - 56) / 40; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } if (Math.abs(x) < .12) x = 0; if (Math.abs(y) < .12) y = 0; set(x, y) }
    p.addEventListener('pointerdown', e => { p.setPointerCapture(e.pointerId); close(); shut(); mv(e); e.preventDefault() }); p.addEventListener('pointermove', e => { if (p.hasPointerCapture(e.pointerId)) mv(e) }); for (const q of ['pointerup', 'pointercancel', 'lostpointercapture']) p.addEventListener(q, () => set(0, 0)) })
  const sw = s => all('.ak-sw button', b => b.setAttribute('aria-pressed', b.dataset.s === s))
  const wait = bad => { ld.hidden = false; ld.firstChild.textContent = bad || 'Loading the ark'; $('.ak-ld div').style.display = bad ? 'none' : ''; $('.ak-ld button').hidden = !bad }
  let job = 0
  async function shape(s) { const me = ++job; sw(s); close(); if (!V.models[s]) { wait(''); $('.ak-ld i').style.width = '0' } try { await V.load(s); if (me !== job || V.dead) return; await V.show(s); ld.hidden = true; o.onShape?.(s) } catch (e) { if (me !== job || V.dead) return; $('.ak-ld button').onclick = () => go(s); wait(navigator.onLine === false ? 'This shape isn’t saved on this phone yet. Connect to the internet, then try again.' : 'The ark didn’t load.'); console.error(e); throw e } }
  // switching keeps the place and the view
  async function go(s) { const first = !V.m, w = { ...V.w }, out = V.outside; try { await shape(s) } catch (e) { return } if (V.shape !== s) return; if (first) return mode('out')
    V.setMode(cur); if (cur === 'walk') { V.w = w; V.outside = out; const F = V.m.nav.F; if (!out && V.floor(w.x, w.y, F[w.d]) === null) deck(w.d); else if (!out) V.w.z = F[w.d]; V.vis() } }
  all('.ak-sw button', b => b.onclick = () => { if (b.dataset.s !== V.shape || !ld.hidden) go(b.dataset.s) })
  let dy = null; sh.addEventListener('pointerdown', e => { if (e.target.closest('.ak-g,.ak-hd') && !e.target.closest('button')) { dy = e.clientY; sh.setPointerCapture(e.pointerId) } })
  sh.addEventListener('pointermove', e => { if (dy !== null) sh.style.transform = `translateY(${Math.max(0, e.clientY - dy)}px)` })
  const dn = e => { if (dy === null) return; const d = e.clientY - dy; dy = null; sh.style.transform = ''; if (d > 60) close() }; sh.addEventListener('pointerup', dn); sh.addEventListener('pointercancel', dn)
  show(); const ready = go(o.shape || 'box')
  return { V, R, mode, deck, part, view, shape: go, close, ready, say, back: () => { if (!pop.hidden) { shut(); return true } if (!sh.hidden) { close(); return true } if (cur === 'walk' && V.pv === 'top') { view(last); return true } return false }, dispose: () => { clearTimeout(tt); V.dispose(); R.remove() } }
}
