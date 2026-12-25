// The flood as a short film, drawn live. The words, times and shots are in film-cues.js.
// The voice is one file, data/ark/film1.mp3, joined by filmvoice.py from the public domain BSB recordings. Its clock is the film's clock.
import * as THREE from 'three'
import { GEN } from './genesis.js'
import { NAMES } from './ark-life.js'
import { V_, ease, mix, seg, soft, LINES, SHOTS, LONG, PARTS } from './film-cues.js'
export { LONG, PARTS }
const join = C => C.reduce((a, c) => a + (!a || a.endsWith('—') ? '' : ' ') + c, '')
// the captions must be the verses, word for word
export const same = () => Object.entries(V_).every(([v, q]) => join(q.split('|')) === GEN['7:' + v].replace(/— /g, '—').trim())
// The voice: one player, one file, started with its sound on inside the tap. iPhones let a sound start only in a tap, and turning the sound on
// or starting a second player later can stop it, so none of that happens here. The whole file is fetched first and played from memory:
// it never has to load again, a jump is instant, and a saved copy works with no signal. If the player still doesn't move, the same file is
// played through the phone's other way, the one that makes the ark's sounds
class Track {
  constructor(url, ctx) { this.url = url; this.ctx = ctx; this.want = null }
  // fetch the file, once. Called when the film's drawer opens, so it is mostly here by the tap
  load() { if (this.buf || this.busy) return; this.err = null; const t0 = performance.now(), n = this.n = (this.n || 0) + 1; this.busy = 1
    fetch(this.url).then(r => { if (!r.ok) throw new Error('site'); return r.arrayBuffer() }).then(b => { if (n !== this.n) return; this.buf = b; this.took = performance.now() - t0; this.src = URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })) }, e => { if (n === this.n) this.err = e.message === 'site' ? 'site' : 'net' }).then(() => { if (n !== this.n) return; this.busy = 0; if (this.want !== null && this.src) this.begin() }) }
  // in the tap: play from T. When the file isn't here yet, a silent moment keeps the phone's permission until it is
  play(T) { this.stop(); this.want = T; this.dead = 0; this.w0 = performance.now(); if (this.err) this.load(); this.a ||= new Audio(); if (this.web) { if (this.dec) this.other(); return } if (this.src) this.begin(); else { this.a.src = HUSH; this.a.loop = true; this.a.play().catch(() => { }) } this.load() }
  begin() { if (this.web) { this.other(); return } const a = this.a; this.t0 = performance.now(); if (a.src !== this.src) { a.loop = false; a.src = this.src } a.muted = false; a.volume = 1; this.at0(); a.play().then(() => { this.no = 0 }, e => { if (e?.name === 'NotAllowedError') this.no = 1 }) }
  at0() { const a = this.a; if (Math.abs(a.currentTime - this.want) > .05) try { a.currentTime = this.want } catch (e) { } }
  // the other way: the file is unpacked and played by the maker of the ark's sounds
  other() { const c = this.ctx(); this.web = 1; this.a?.pause(); if (!c) { this.dead = 1; return } if (c.state !== 'running') { const n = this.wk = (this.wk || 0) + 1; c.resume().then(() => { if (n === this.wk && this.want !== null) { if (c.state === 'running') this.other(); else this.dead = 1 } }, () => { this.dead = 1 }); return } if (!this.dec) { if (!this.decing) { this.decing = 1; c.decodeAudioData(this.buf.slice(0), b => { this.dec = b; if (this.want !== null) this.other() }, () => { this.dead = 1 }) } return }
    this.node?.stop(); const s = this.node = c.createBufferSource(); s.buffer = this.dec; s.connect(c.destination); this.c0 = c.currentTime - this.want; s.start(0, Math.max(0, this.want)); this.want = null; this.on = 1; this.heard ??= performance.now() - this.w0 }
  // where the voice is, in seconds of the film. null while it is on its way, -1 when it can't be had, -2 when the phone stopped it
  at() { const a = this.a, now = performance.now(); if (this.err || this.dead) return -1; if (this.web) return !this.on ? null : this.ctx().state === 'running' ? this.ctx().currentTime - this.c0 : -2; if (!this.on && this.want === null || !this.src || a.src !== this.src) return null
    if (this.on) { if (a.ended) return 1e6; if (a.paused) return -2; return a.currentTime }
    if (a.error || this.no || now - this.t0 > 2000) { this.why = a.error ? 'file' : this.no ? 'tap' : 'still'; this.other(); return null }
    if (a.readyState >= 1 && !a.seeking) { if (Math.abs(a.currentTime - this.want) > 1.5) this.at0(); else if (!a.paused && a.currentTime > this.want + .02) { this.on = 1; this.want = null; this.heard ??= now - this.w0; return a.currentTime } } return null }
  get here() { return !!this.src }
  stop() { this.a?.pause(); try { this.node?.stop() } catch (e) { } this.node = null; this.want = null; this.on = 0 }
  // what became of it, in plain words
  tell() { const s = x => (x / 1000).toFixed(1).replace('.0', '') + ' seconds', o = []; if (this.err) return this.err === 'site' ? 'The site didn’t give the file.' : 'The file didn’t come: no connection, or it broke off.'
    o.push(this.src ? `The file came in ${s(this.took)}.` : 'The file hadn’t come yet.'); if (this.why) o.push({ file: 'The player couldn’t play it.', tap: 'The phone didn’t let the player start.', still: 'The player didn’t move.' }[this.why] + (this.dead ? ' The second way failed too.' : this.heard ? ' The second way did.' : '')); if (this.heard) o.push(`The voice was playing after ${s(this.heard)}.`); return o.join(' ') }
  drop() { this.stop(); this.heard = this.why = undefined; if (this.a) { this.a.removeAttribute('src'); this.a.load(); this.a = null } this.no = this.dead = this.web = 0 }
}
// a tenth of a second of silence
const HUSH = 'data:audio/wav;base64,' + btoa(String.fromCharCode(82, 73, 70, 70, 68, 3, 0, 0, 87, 65, 86, 69, 102, 109, 116, 32, 16, 0, 0, 0, 1, 0, 1, 0, 64, 31, 0, 0, 64, 31, 0, 0, 1, 0, 8, 0, 100, 97, 116, 97, 32, 3, 0, 0) + String.fromCharCode(128).repeat(800))
export class Film {
  // h: { caption(text, line), time(T), part(name), fade(0..1), end(), wait(on), late(on), novoice(), stopped() }; url: where the sound file is
  constructor(V, h, url) { this.V = V; this.h = h; this.T = 0; this.on = 0; this.play = 0; this.voice = url ? 1 : 0; this.rd = url ? new Track(url, () => V.sound.c) : null; this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; V.x.push(this) }
  open(T = 0) { this.keep = { mode: this.V.mode }; this.on = 1; this.T = T; this.i = -1; this.l = -1; this.V.pv = 'first'; this.shot(1); this.V.dirty = 1 }
  close() { if (!this.on) return; this.pause(); this.on = 0; this.rd?.drop(); this.day(); for (const I of this.V.story.fams || []) I.visible = false; this.V.vis(); this.V.lift = 0; this.V.sound.film = null; if (this.jets) this.jets.visible = false; this.l = -1 }
  // call it inside the tap
  start() { if (this.T >= LONG - .1) this.T = 0; this.play = 1; this.now = 0; this.fresh(); this.V.dirty = 1 }
  pause() { this.play = 0; if (this.rd) { this.notes(); this.rd.stop() } this.h.wait?.(0) }
  // inside the tap: start the voice where the film is
  fresh() { this.late = 0; this.wt = 0; if (this.play && this.voice) this.rd.play(this.T) }
  notes() { if (this.rd?.a) this.said = this.rd.tell() }
  // go to the start of the line that is nearest
  seek(T) { const p = this.play; let b = 0; LINES.forEach((L, i) => { if (Math.abs(L.t0 - T) < Math.abs(LINES[b].t0 - T)) b = i }); const s = SHOTS.find(q => Math.abs(q.t0 - T) < 1.5); this.T = T < 2 ? 0 : s ? s.t0 : LINES[b].t0 - .1; this.fresh(); this.l = -1; this.shot(1); this.h.time(this.T); this.V.dirty = 1; if (!p) this.words() }
  // one line on or back, for the arrow keys
  skip(d) { const L = d > 0 ? LINES.find(q => q.t0 > this.T + .3) : [...LINES].reverse().find(q => q.t0 < this.T - 1.2); this.seek(L ? L.t0 : d > 0 ? LONG - 1 : 0) }
  setVoice(v) { this.voice = v && this.rd ? 1 : 0; this.rd?.stop(); this.h.wait?.(0); this.fresh() }
  shot(now) { const i = SHOTS.findIndex(q => this.T < q.t1), s = SHOTS[i < 0 ? SHOTS.length - 1 : i]; if (s === this.s && !now) return s; const V = this.V; this.s = s; this.i = i; V.eo = V.ei = undefined
    this.day(); if (s.in) { V.story.off(); V.pv = 'first'; V.go(s.in[0], ...s.in[1]); V.ex = 1; this.home() } else { if (V.mode !== 'story') { V.setMode('story') } V.story.on(s.k, 1); V.far = 500 }
    V.ex = 1; return s }
  words() { const L = LINES.find(q => this.T >= q.t0 - .06 && this.T < q.t1 + .3); if (!L) return this.h.caption('', null); let c = L.c[0]; for (const q of L.c) if (this.T >= q.t - .06) c = q; this.h.caption(c.s, L) }
  step(dt) { if (!this.on) return; const V = this.V, now = performance.now(); if (!this.fake) { dt = Math.min(.5, (now - (this.now || now)) / 1000); this.now = now } // real time, also on a slow phone
    if (this.play) { if (this.voice) this.speak(dt); else this.T += dt
      if (this.T >= LONG) { this.T = LONG; this.play = 0; this.notes(); this.rd?.stop(); this.h.end() } }
    const s = this.shot(), u = Math.max(0, Math.min(1, (this.T - s.t0) / (s.t1 - s.t0))), c = this.still ? .55 : soft(u); this.h.time(this.T); this.words(); V.dirty = 1
    // fades: short between shots, longer into a new part
    const f = Math.min((this.T - s.t0) / (s.n ? .9 : .35), (s.t1 - this.T) / (s.tail ? 2.6 : .4)); this.h.fade(1 - ease(f)); this.h.part(s.n && this.T - s.t0 < Math.min(4, (s.gap ?? 1.2) + 1.6) ? s.n : '')
    if (s.in) { const [, a, b] = s.in, w = V.w; w.x = mix(a[0], b[0], c); w.y = mix(a[1], b[1], c); w.yaw = mix(a[2], b[2], c); w.pit = mix(a[3], b[3], c); V.lift = V.cv.clientHeight * .05 }
    else { const o = V.orb, q = s.a.map((x, i) => mix(x, s.b[i], c)), wide = V.asp > 1.1 ? .80 : 1; o.th = q[0]; o.ph = q[1]; o.r = q[2] * wide; o.t.set(q[3], q[4], q[5]); Object.assign(V.orbT, { th: o.th, ph: o.ph, r: o.r }); V.orbT.t.copy(o.t); V.lift = V.cv.clientHeight * .10
      const v = V.story.v; for (const k in s.d) { const x = s.d[k]; v[k] = typeof x === 'function' ? x(u) : mix(x[0], x[1], u) } v.door = s.door ? seg(u, ...s.door) : V.story.s.door; if (s.fam) this.walk(u * (s.t1 - s.t0)); V.story.herd?.forEach(h => h.visible = !!V.story.s.herd && !s.noah); if (s.noah) this.stand(u); this.water(s, u); V.story.apply() }
    this.mixer(s, u, dt) }
  // the picture follows the voice. When the file is slow to come, the film waits 5 seconds at most, then goes on with captions, and the voice joins at a later line
  speak(dt) { const rd = this.rd, t = rd.at()
    if (this.late) { this.T += dt; if (t === -1) return this.lose(); const L = LINES.find(q => this.T >= q.t0 - .15 && this.T < q.t0 + .1); if (rd.here && L && this.late !== L) { this.late = 0; this.wt = 0; rd.play(this.T); this.h.late?.(0) } return }
    if (t === null) { this.wt += dt; if (this.wt > .8) this.h.wait?.(1); if (this.wt > 5) { rd.stop(); this.notes(); this.late = LINES.find(q => this.T < q.t0 + .1 && this.T > q.t0 - .2) || 1; this.wt = 0; this.h.wait?.(0); this.h.late?.(1) } }
    else if (t === -1) this.lose()
    else if (t === -2) { this.pause(); this.h.stopped?.() }
    else { this.wt = 0; this.h.wait?.(0); this.T += dt; if (t < LONG) this.T += Math.abs(t - this.T) > .4 ? t - this.T : (t - this.T) * Math.min(1, dt * 5) } }
  // no voice to be had at all
  lose() { this.notes(); this.rd.stop(); this.voice = 0; this.late = 0; this.h.wait?.(0); this.h.novoice?.() }
  // light and legs back to a still day outside
  day() { for (const I of this.V.story.fams || []) { const a = I.geometry.attributes.iD; for (let i = 0; i < I.count; i++) a.array.set([1, 1, 0, 0], i * 4); a.needsUpdate = true } }
  // all eight together on the upper deck, by lamplight
  home() { const V = this.V, st = V.story, F = V.m.nav.F[2], P = { noah: [[-18.6, .15, .05]], nwife: [[-18.9, -.75, .2]], shem: [[-19.5, 1.25, -.25]], swife: [[-20.3, 1.95, -.35]], ham: [[-19.9, -1.75, .3]], hwife: [[-20.7, -2.3, .4]], japheth: [[-20.6, .55, -.1]], jwife: [[-20.9, -.55, .1]] }; for (const n of V.m.life || []) if (n.userData.who) n.visible = false
    for (const I of st.fams || []) { const a = I.geometry.attributes.iD; for (let i = 0; i < I.count; i++) a.array.set([.17, 0, 0, 0], i * 4); a.needsUpdate = true; st.L.set(I, I.userData.n, NAMES[I.userData.n].map(w => [P[w][0][0], P[w][0][1], F, P[w][0][2], 1, 1])); I.visible = true } }
  // Noah alone in front, the others behind him by the ark
  stand(u) { const st = this.V.story; for (const I of st.fams || []) if (I.userData.n === 'noah') st.L.set(I, 'noah', [[7.9, -32.4, -.88, -1.32 + .10 * Math.sin(u * 3), 1, 1, 0, 0]]) }
  // the eight go up the ramp, two by two
  walk(t) { const V = this.V, st = V.story, o = V.m.nav.out, HB = V.m.nav.HB; if (!st.fams) return; const O = { noah: [[0, -1]], nwife: [[0, 1]], shem: [[1, -1]], swife: [[1, 1]], ham: [[2, -1]], hwife: [[2, 1]], japheth: [[3, -1]], jwife: [[3, 1]] }; st.L.t.value = this.still ? 0 : t
    for (const I of st.fams) { const n = I.userData.n, a = I.geometry.attributes.iD; const rows = NAMES[n].map((w, i) => { const [r, sd] = O[w][0], far = 8.6 + r * 2.5 + (sd > 0 ? .5 : 0) - t * .92, y = -HB + 1 - far, on = y > o.y0, z = on ? Math.min(o.z1, o.z0 + (y - o.y0) / (o.y1 - o.y0) * (o.z1 - o.z0)) : o.z0, bob = this.still ? 0 : Math.abs(Math.sin(t * 2.6 + r * 1.7 + sd)) * .035; a.array[i * 4 + 2] = .5; a.array[i * 4 + 3] = 5.2; return [sd * .72, y, z + bob, Math.PI / 2 + Math.sin(t * 1.3 + r * 2 + sd) * .06, far < .4 ? .001 : 1, 1] }); a.needsUpdate = true; st.L.set(I, n, rows) } }
  // springs that break out of the ground
  water(s, u) { if (!s.jets) { if (this.jets) this.jets.visible = false; return } const V = this.V; if (!this.jets) { const G = this.jets = new THREE.Group(), U = this.ju = { t: { value: 0 }, a: { value: 0 }, amb: V.u.amb }; for (const [x, z, k] of [[-40, 34, 1], [26, 46, 1.25], [58, 26, .9], [-14, 62, 1.1], [74, 60, 1.3], [8, 30, .6], [46, 27, .8], [-22, 27, .7], [90, 24, 1], [6, 80, 1.2]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 15).translate(0, 7.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...U, sd: { value: x } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: `uniform float t,a,sd;uniform vec3 amb;varying vec2 u;float hs(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=u.x*2.-1.,y=u.y/max(a,.02);if(y>1.)discard;float w=.10+.55*y*y,core=smoothstep(w,w*.2,abs(x)),n=vn(vec2(x*7.+sd,y*7.-t*5.))*.55+vn(vec2(x*19.+sd,y*21.-t*9.))*.45;float foot=smoothstep(.95,.1,abs(x))*smoothstep(.13,0.,y);float al=(core*smoothstep(.18+.45*y,.75,n+.2)*(1.-y*y)+foot*n*.8)*min(a*3.,1.)*.9;gl_FragColor=vec4(vec3(.80,.86,.90)*amb*(.75+.35*n),al);}` })); m.position.set(x, -.9, z); m.scale.setScalar(k); m.frustumCulled = false; m.renderOrder = 4; m.userData.u = m.material.uniforms; G.add(m) } V.scene.add(G) }
    this.jets.visible = true; const a = s.jets[0] < 0 ? 1 : seg(u, ...s.jets); this.ju.t.value += this.play && !this.still ? .016 : 0; for (const m of this.jets.children) { m.userData.u.t.value = this.ju.t.value; m.userData.u.a.value = a; m.rotation.y = V.orb.th } }
  // the sounds of each shot, kept under the voice
  mixer(s, u, dt) { const S = this.V.sound, v = this.V.story.v, L = LINES.find(q => this.T >= q.t0 && this.T < q.t1), talk = this.voice && L ? (L.who === 'G' ? .26 : .34) : 1, r = s.in ? 0 : s.d.rain ? v.rain : 0, sea = s.in ? 0 : s.d.sea ? .12 + .3 * Math.min(1, v.sea) : 0, k = this.play ? talk : 0
    S.film = { hiss: (r * .17 + (s.in ? .035 : 0)) * k, pour: (r * .19 + (s.jets ? (s.jets[0] < 0 ? 1 : seg(u, ...s.jets)) * .15 : 0) + (s.in ? .05 : 0)) * k, sea: sea * k, wind: (s.m.wind || 0) * k, hold: (s.m.hold || 0) * k }
    if (!this.play || !S.is || !S.c) return; const hit = (n, at, f) => { const key = SHOTS.indexOf(s) + n; if (u >= at && (this.done ||= {})[key] !== this.run) { this.done[key] = this.run; if (u < at + .12) f() } }; this.run ??= 1
    if (s.door) { hit('d', s.door[0], () => S.play(S.cr[3], .34 * talk, .62)); hit('e', s.door[1] - .02, () => S.fx('slam', .6)) }
    if (s.jets && s.jets[0] > 0) hit('j', s.jets[0], () => S.fx('burst', .34 * talk))
    if (s.an) { this.nx = (this.nx ?? 1) - dt; if (this.nx <= 0) { const A = s.fam ? ['step'] : s.in ? ['sheep', 'dove'] : ['sheep', 'ox', 'goat', 'dove', 'donkey']; S.fx(A[Math.random() * A.length | 0], (s.in ? .10 : .16) * talk * (s.fam ? 1.6 : 1), Math.random() * 1.4 - .7); this.nx = s.fam ? .42 : (1.4 + Math.random() * 2.6) / s.an ** .5 } }
    if (s.in || s.d.sea && v.land > 8) { this.ck = (this.ck ?? 1.2) - dt; if (this.ck <= 0) { S.play(S.cr[Math.random() * 4 | 0], (s.in ? .26 : .18) * talk, .7 + Math.random() * .35, Math.random() - .5); this.ck = 2 + Math.random() * 3 } } }
}
