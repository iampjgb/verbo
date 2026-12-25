// Verbo ark viewer: orbit outside, walk inside, tap a part. Light is baked in the vertex colours.
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { MeshoptDecoder as PlainDecoder } from 'meshoptimizer/reference'

// colour gain, texture file, relief, shine, contrast, tint
const MATS = {
  planks:  { t: 'planks', d: .75, s: .10, c: 1.0, k: [.98, .86, .74] },
  pitch:   { t: 'planks', d: .95, s: .55, c: .85, k: [.19, .155, .132] },
  weather: { t: 'planks', d: .85, s: .10, c: .9, k: [.60, .56, .50] },
  beam:    { t: 'beam',   d: .75, s: .10, c: 1.0, k: [.95, .82, .68] },
  pbeam:   { t: 'beam',   d: .85, s: .5,  c: .9, k: [.18, .148, .125] },
  straw:   { t: 'straw',  d: .8,  s: .05, c: 1.0, k: [1, .95, .85] },
  misc:    { t: 'misc',   d: .5,  s: .12, c: 1.0, k: [1, 1, 1] },
}
const VERT = `
#ifdef USE_CLIP
#endif
attribute vec4 color; uniform vec4 uvm; uniform float gain;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){ vC=color.rgb; vU=uv*uvm.zw+uvm.xy; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`
const FRAG = `
uniform sampler2D map, nmap; uniform vec3 tint, L, sunC, fogC, lampP; uniform float gain, xp, ins, fill, relief, shine, cont, lampI, fogD, clipZ; uniform vec3 spec;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){
  if(vP.z>clipZ) discard;
  vec3 E=vC*vC*gain*xp; if(ins>.5){ E+=vec3(.045,.043,.043)*fill; E=E/(1.+.22*E); }
  vec4 tx=texture2D(map,vU); vec3 alb=tx.rgb; float m=dot(alb,vec3(.33)); alb=mix(vec3(m),alb,.94); alb=max(mix(vec3(.17),alb,cont),0.)*tint;
  if(!gl_FrontFacing){ gl_FragColor=vec4(texture2D(map,vP.xy*.25).rgb*vec3(.17,.125,.09)*1.3,1.); 
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return; }
  vec3 g=normalize(vN), n; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist;
  vec3 nt=texture2D(nmap,vU).xyz; vec2 q=(nt.xy*2.-1.)*relief*smoothstep(60.,8.,dist);
  vec3 dp1=dFdx(vP),dp2=dFdy(vP); vec2 d1=dFdx(vU),d2=dFdy(vU); vec3 a=cross(dp2,g),b=cross(g,dp1);
  vec3 T=a*d1.x+b*d2.x,B=a*d1.y+b*d2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); n=normalize(g+ (T*q.x+B*q.y)*iv);
  float k=dot(g,L); vec3 Ld=normalize(L-g*min(k,0.)*1.0+g*.35);
  float det=clamp(dot(n,Ld)/max(dot(g,Ld),.25),.25,1.9);
  vec3 col=alb*E*mix(1.,det,.8);
  vec3 Hh=normalize(Ld+V); float sp=pow(max(dot(n,Hh),0.),22.)*shine*nt.z; col+=E*sunC*sp*.42;
  float fr=pow(1.-max(dot(n,V),0.),4.); col+=E*spec*fr*shine*.35;
  if(lampI>0.){ vec3 l=lampP-vP; float d=length(l); l/=d; float nl=max(dot(n,l),0.); col+=(alb*nl+pow(max(dot(n,normalize(l+V)),0.),30.)*shine*nt.z*.5)*vec3(1.,.66,.36)*lampI/(1.+d*d*.55); }
  col=mix(col,fogC,1.-exp(-pow(dist*fogD,1.6)));
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
// the fast decoder needs WebAssembly; the plain JavaScript one is the fallback
const decoder = async () => { try { if (typeof WebAssembly !== 'object') throw 0; await MeshoptDecoder.ready; return MeshoptDecoder } catch (e) { return PlainDecoder } }
const SUN = new THREE.Vector3(.52, .60, .62).normalize()

export class ArkView {
  constructor(canvas, base, o = {}) {
    this.base = base; this.o = o; this.cv = canvas
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep })
    r.setPixelRatio(Math.min(devicePixelRatio || 1, o.dpr || 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(42, 1, .08, 1500)
    this.u = { L: { value: SUN.clone() }, sunC: { value: new THREE.Color(1, .92, .8) }, spec: { value: new THREE.Color(.7, .85, 1) }, fogC: { value: new THREE.Color(.50, .62, .76) }, fogD: { value: .0011 }, expo: { value: 1 }, expoI: { value: 3 }, fill: { value: 1 }, cutG: { value: 0 }, lampP: { value: new THREE.Vector3() }, lampI: { value: 0 }, clipZ: { value: 1e6 } }
    this.mode = 'out'; this.orb = { th: .55, ph: 1.475, r: 122, t: new THREE.Vector3(0, 9, 0) }; this.orbT = { ...this.orb, t: this.orb.t.clone() }
    this.w = { x: 0, y: -8, z: 4.6, yaw: 0, pit: 0, d: 1 }; this.mv = { f: 0, s: 0 }; this.keys = {}; this.models = {}; this.tex = {}
    this.ab = new AbortController(); this.bind(); this.size(); this.ro = new ResizeObserver(() => this.size()); this.ro.observe(canvas); this.sky()
    let t0 = performance.now(); const loop = t => { if (this.dead) return; if (!canvas.isConnected && this.seen) return this.dispose(); this.seen = this.seen || canvas.isConnected; this.raf = requestAnimationFrame(loop); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (!this.paused) { this.step(dt); this.draw() } }
    this.raf = requestAnimationFrame(loop)
  }
  // give the memory back when the page closes
  dispose() { if (this.dead) return; this.dead = 1; cancelAnimationFrame(this.raf); this.ab.abort(); this.ro.disconnect(); this.scene.traverse(n => { n.geometry?.dispose(); [].concat(n.material || []).forEach(m => m.dispose()) }); for (const k in this.tex) this.tex[k].dispose(); this.r.dispose(); this.r.forceContextLoss(); this.models = {}; this.m = null }
  size() { if (this.dead) return; const w = this.cv.clientWidth || 1, h = this.cv.clientHeight || 1; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.asp = w / h; this.dirty = 1 }
  t(name, srgb) { if (this.tex[name]) return this.tex[name]; const x = new THREE.TextureLoader().load(this.base + 'tex/' + name + '.webp', () => { this.dirty = 1 }); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 4; if (srgb) x.colorSpace = THREE.SRGBColorSpace; return this.tex[name] = x }
  mat(m, gain, uv, grp) {
    const q = MATS[m]; const M = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.FrontSide, uniforms: { ...this.u, map: { value: this.t(q.t, true) }, nmap: { value: this.t(q.t + '_n') }, xp: grp === 'ext' ? this.u.expo : this.u.expoI, ins: { value: grp === 'ext' ? 0 : 1 }, tint: { value: new THREE.Vector3(...q.k).multiplyScalar(m === 'planks' || m === 'beam' ? (grp === 'ext' ? 1.25 : 1.8) : m === 'straw' && grp !== 'ext' ? 1.25 : 1) }, relief: { value: q.d }, shine: { value: q.s }, cont: { value: q.c * (grp === 'ext' ? 1 : .74) }, gain: { value: gain }, uvm: { value: new THREE.Vector4(...uv) } } })
    return M
  }
  sky() {
    const g = new THREE.SphereGeometry(900, 40, 20); const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...this.u, map: { value: this.t('sky') } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D map;uniform vec3 L,fogC;uniform float expo;varying vec3 d;void main(){vec3 v=normalize(d);float e=max(v.y,0.);vec3 c=mix(vec3(.36,.56,.80),vec3(.055,.17,.46),pow(clamp(e*1.3,0.,1.),.6));c=mix(fogC,c,smoothstep(-.01,.10,e));
      float a=atan(v.z,v.x)/6.28318+.5;float cl=textureLod(map,vec2(a,1.-asin(clamp(v.y,0.,1.))/1.5708),0.).r;cl=1.-(1.-cl);c=mix(c,vec3(1.,.97,.93),cl*.62*smoothstep(.03,.2,e));
      float s=max(dot(v,L),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.12+pow(s,600.)*3.);
      gl_FragColor=vec4(c*min(expo,3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })
    // far hills, three rings
    const rnd = (a, k) => Math.sin(a * 3 + k) * .5 + Math.sin(a * 7 + k * 2.3) * .3 + Math.sin(a * 17 + k * 4.1) * .16 + Math.sin(a * 41 + k * 7.7) * .07 + Math.sin(a * 97 + k * 3.1) * .025
    ;[[430, 20, 1.3, .42], [590, 46, 4.2, .62], [760, 86, 2.6, .78]].forEach(([R, H, k, hz]) => { const p = [], ix = [], N = 420; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, h = Math.max(1, H * (.62 + .62 * rnd(a, k))); p.push(Math.cos(a) * R, -8, Math.sin(a) * R, Math.cos(a) * R, h, Math.sin(a) * R); if (i < N) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2) } }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setIndex(ix)
      const M = new THREE.Mesh(G, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...this.u, hz: { value: hz }, H: { value: H } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform vec3 fogC;uniform float hz,H,expo;varying vec3 p;void main(){vec3 c=mix(vec3(.33,.29,.20),vec3(.25,.27,.20),clamp(p.y/H,0.,1.));c=mix(c,fogC,clamp(hz+.25*(1.-clamp(p.y/H*1.4,0.,1.)),0.,1.));gl_FragColor=vec4(c*min(expo,3.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); M.frustumCulled = false; this.scene.add(M) })
    this.skyM = new THREE.Mesh(g, m); this.skyM.frustumCulled = false; this.skyM.renderOrder = -1; this.scene.add(this.skyM)
  }
  async load(shape, onp) {
    if (this.models[shape]) return this.models[shape]
    const L = new GLTFLoader(); L.setMeshoptDecoder(await decoder())
    const buf = this.o.get ? await this.o.get(shape, onp) : await (await fetch(this.base + 'out/' + shape + '.glb')).arrayBuffer()
    const g = await L.parseAsync(buf, ''); const nav = g.scene.userData.nav || g.parser.json.scenes[0].extras.nav
    const root = new THREE.Group(), M = { root, nav, list: [] }
    g.scene.updateMatrixWorld(true)
    g.scene.traverse(n => { if (n.isMesh) M.list.push(n) })
    for (const n of M.list) {
      const nm = n.userData.name || n.name; const [grp, part, mat, zone] = (g.parser.json.nodes[g.parser.associations.get(n)?.nodes]?.name || nm).split('|')
      const uv = n.userData.uv || [0, 0, 1, 1]; Object.assign(n.userData, { grp, part, mat, zone: +zone })
      n.material = mat === 'flame' ? new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 2.6, .8) }) : this.mat(mat, nav.scale[grp], uv, grp)
      n.geometry.computeBoundingSphere()
      const r2 = n.matrixWorld.clone(); n.parent.remove(n); r2.decompose(n.position, n.quaternion, n.scale); root.add(n); n.updateMatrixWorld(true); n.matrixAutoUpdate = false
    }
    // a soft glow round every lamp
    const cv = document.createElement('canvas'); cv.width = cv.height = 64; const cx = cv.getContext('2d'), gr = cx.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,214,150,1)'); gr.addColorStop(.12, 'rgba(255,180,96,.62)'); gr.addColorStop(.4, 'rgba(255,140,60,.16)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 64, 64)
    const tx = new THREE.CanvasTexture(cv); [0, 1, 2].forEach(d => { const L = nav.lamps.filter(l => l[3] === d), G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(L.flatMap(l => [l[0], l[2] - .02, -l[1]]), 3))
      const p = new THREE.Points(G, new THREE.PointsMaterial({ map: tx, size: 1.25, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); p.userData = { grp: 'd' + (d + 1), part: 'glow', zone: 0, glow: 1 }; p.raycast = () => {}; (M.glow ||= []).push(p); root.add(p) })
    M.ground = this.ground(shape); root.add(M.ground); root.visible = false; this.scene.add(root); return this.models[shape] = M
  }
  ground(shape) {
    const lm = new THREE.TextureLoader().load((this.o.ground ? this.o.ground(shape) : this.base + 'out/' + shape + '-ground.webp'), () => { this.dirty = 1 }); lm.flipY = false
    const g = new THREE.CircleGeometry(850, 64); g.rotateX(-Math.PI / 2)
    const m = new THREE.ShaderMaterial({ uniforms: { ...this.u, map: { value: this.t('ground', true) }, nmap: { value: this.t('ground_n') }, lm: { value: lm }, gk: { value: 1.46 } },
      vertexShader: 'varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `uniform sampler2D map,nmap,lm;uniform vec3 L,fogC;uniform float fogD,gk,expo,cutG;varying vec3 vP;void main(){vec2 u=vP.xz/9.;vec3 a=texture2D(map,u).rgb;mat2 r1=mat2(.8,.6,-.6,.8),r2=mat2(.36,.93,-.93,.36);vec3 b=texture2D(map,r1*u*.173+.3).rgb;vec3 c=texture2D(map,r2*u*.037+.1).rgb;float ds=length(cameraPosition-vP);a=mix(a,vec3(.235,.165,.092),smoothstep(25.,110.,ds)*.85);b=mix(b,vec3(.235,.165,.092),smoothstep(90.,330.,ds)*.8);float gm=dot(a*(.35+b*.75+c*.95),vec3(.33));a=mix(vec3(gm),a*(.35+b*.75+c*.95),.72)*vec3(1.0,.97,.95);a=mix(a,a*vec3(.80,.90,.62),smoothstep(.36,.50,c.g+b.g*.25-.12)*.75);
        vec2 q=vec2((vP.x+140.)/280.,(-vP.z+70.)/140.);float l=texture2D(lm,clamp(q,.003,.997)).r;l=l*l*gk;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(q-.5));l=mix(1.42,l,e.x*e.y*(1.-cutG*smoothstep(-6.,1.,vP.z)));
        float dist=length(cameraPosition-vP);vec3 n=normalize(vec3((texture2D(nmap,u).xy*2.-1.)*.9*smoothstep(70.,5.,dist),1.));n=vec3(n.x,n.z,-n.y);float d=dot(n,L)/L.y;
        vec3 col=a*l*expo*mix(vec3(.72,.82,1.),vec3(1.,.95,.86),smoothstep(.2,1.,l))*mix(1.,d,smoothstep(.25,1.,l)*.85);col=mix(col,fogC*min(expo,3.),1.-exp(-pow(dist*fogD*1.35,1.7)));gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })
    const M = new THREE.Mesh(g, m); M.position.y = -.9; M.updateMatrixWorld(); M.userData = { grp: 'ext', part: 'ground', mat: 'g', zone: 0 }; return M
  }
  async show(shape, onp) { const M = await this.load(shape, onp); for (const k in this.models) this.models[k].root.visible = false; M.root.visible = true; this.m = M; this.shape = shape; this.vis(); this.dirty = 1; return M }
  // which groups are drawn
  vis() {
    const M = this.m; if (!M) return; const md = this.mode, d = this.w.d, x = this.w.x
    for (const n of M.list) { const g = n.userData.grp, z = n.userData.zone; let v = true
      if (md === 'out') v = g === 'ext' || (g === 'd2' && Math.abs(z) <= 1 && this.doorSide) || (g === 'd3' && ['roof', 'posts', 'hullin', 'opening'].includes(n.userData.part))
      else if (md === 'cut') v = n.userData.part !== 'ramp' && !(g === 'ext' && n.userData.part === 'door')
      else { const near = this.outside; v = g === 'ext' ? true : near ? (g === 'd2' && Math.abs(z) <= 1) || (g === 'd3' && ['roof', 'hullin'].includes(n.userData.part)) : g === 'd' + (d + 1) || (Math.abs(z * 27.43 - x) < 42 && g !== 'ext') ; if (g === 'ext' && !near) v = d > 0 && Math.abs(z * 27.43 - x) < 62 && n.userData.part !== 'ground' || d === 1 && Math.abs(x) < 20 && z === 0 }
      n.visible = v }
    M.glow.forEach((p, i) => p.visible = md === 'cut' || md === 'walk' && !this.outside && i === d)
    M.ground.visible = md !== 'walk' || this.outside || d > 0
  }
  setMode(md) { this.mode = md; this.u.clipZ.value = md === 'cut' ? 3.1 : 1e6; this.u.cutG.value = md === 'cut' ? 1 : 0; for (const n of this.m.list) n.material.side = md === 'cut' ? THREE.DoubleSide : THREE.FrontSide; for (const n of this.m.list) n.material.needsUpdate = true
    this.cam.fov = md === 'walk' ? 66 : 42; this.cam.updateProjectionMatrix(); this.vis(); this.dirty = 1 }
  // places to start from: x, y(depth), deck, yaw, pitch
  go(d, x = -2, y = 0, yaw = 0, pit = -.03) { const F = this.m.nav.F; this.outside = d < 0; this.w = { x, y, z: d < 0 ? this.m.nav.GR : F[d], yaw, pit, d: Math.max(d, 0) }; if (this.mode !== 'walk') this.setMode('walk'); this.ex = 1; this.vis(); this.dirty = 1 }
  hbAt(tab, x) { const H = this.m.nav.HL, i = (x + H) / (2 * H) * 120, a = Math.max(0, Math.min(119, Math.floor(i))); return tab[a] + (tab[a + 1] - tab[a]) * Math.max(0, Math.min(1, i - a)) }
  // height of the floor under a point, or null when blocked
  floor(x, y, z) {
    const n = this.m.nav, R = .3; let best = null
    const add = h => { if (h !== null && Math.abs(h - z) < .75 && (best === null || Math.abs(h - z) < Math.abs(best - z))) best = h }
    const o = n.out; if (x > o.x0 && x < o.x1 && y >= o.y0 && y <= o.y1) add(o.z0 + (y - o.y0) / (o.y1 - o.y0) * (o.z1 - o.z0))
    if (Math.abs(x) < n.door.x && y > n.door.y0 && y < n.door.y1) add(n.F[1])
    for (const r of n.ramps) if (x >= r.x0 && x <= r.x1 && y > r.y0 + .1 && y < r.y1 - .1) add(r.z0 + (x - r.x0) / (r.x1 - r.x0) * (r.z1 - r.z0))
    for (let d = 0; d < 3; d++) { if (Math.abs(n.F[d] - z) > .75) continue; if (Math.abs(x) > n.HX[d] - .5 || Math.abs(y) > this.hbAt(n.hb[d], x) - .45) continue
      if (n.holes[d].some(h => x > h[0] && x < h[2] && y > h[1] && y < h[3])) continue
      const lowRamp = n.ramps.some(r => Math.abs(r.z0 - n.F[d]) < .1 && x > r.x0 + .1 && x < r.x1 && y > r.y0 - .1 && y < r.y1 + .1); if (lowRamp) continue
      if (n.obst[d].some(b => x > b[0] - R && x < b[2] + R && y > b[1] - R && y < b[3] + R)) continue; add(n.F[d]) }
    if (z < .5 && !(Math.abs(y) < this.hbAt(n.hull, x) + .8 && Math.abs(x) < n.HL + .8) && Math.hypot(x / 125, y / 95) < 1 && !(Math.abs(x) < 2.9 && y > o.y0 + .3 && y < -10)) add(n.GR)
    return best
  }
  step(dt) {
    const k = this.keys, w = this.w
    if (this.mode === 'walk' && this.m) {
      let f = this.mv.f + (k.ArrowUp || k.w ? 1 : 0) - (k.ArrowDown || k.s ? 1 : 0), s = this.mv.s + (k.d ? 1 : 0) - (k.a ? 1 : 0); w.yaw += ((k.ArrowLeft ? 1 : 0) - (k.ArrowRight ? 1 : 0)) * dt * 1.6
      const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l }
      this.vf = (this.vf || 0) + (f - (this.vf || 0)) * Math.min(1, dt * 9); this.vs = (this.vs || 0) + (s - (this.vs || 0)) * Math.min(1, dt * 9)
      const sp = (this.outside ? 6.5 : 3.4) * dt, c = Math.cos(w.yaw), n = Math.sin(w.yaw), dx = (this.vf * c + this.vs * n) * sp, dy = (this.vf * n - this.vs * c) * sp
      if (Math.abs(dx) + Math.abs(dy) > 1e-5) { this.dirty = 1; this.moved = (this.moved || 0) + Math.hypot(dx, dy)
        const px = w.x, py = w.y
        for (const [ax, ay] of [[dx, dy], [dx, 0], [0, dy]]) { const h = this.floor(w.x + ax, w.y + ay, w.z); if (h !== null) { w.x += ax; w.y += ay; w.z += (h - w.z) * Math.min(1, dt * 14 + .0); if (Math.abs(h - w.z) < .004) w.z = h; this.fl = h; break } }
        const F = this.m.nav.F, d = w.z < (F[0] + F[1]) / 2 ? 0 : w.z < (F[1] + F[2]) / 2 ? 1 : 2, out = w.y < -this.m.nav.HB - .2 || w.z < .2
        if (d !== w.d || out !== this.outside || Math.abs(w.x - (this.lx ?? 1e9)) > 5) { const ch = d !== w.d || out !== this.outside; w.d = d; this.outside = out; this.lx = w.x; this.vis(); if (ch) this.o.onDeck?.(out ? -1 : d) }
      } else if (this.fl !== undefined && Math.abs(this.fl - w.z) > .003 && Math.abs(this.fl - w.z) < .8) { w.z += (this.fl - w.z) * Math.min(1, dt * 10); this.dirty = 1 }
    } else { const a = this.orb, b = this.orbT; let m = 0; for (const q of ['th', 'ph', 'r']) { const d = b[q] - a[q]; a[q] += d * Math.min(1, dt * 9); m += Math.abs(d) } m += a.t.distanceTo(b.t); a.t.lerp(b.t, Math.min(1, dt * 9)); if (m > 1e-4) this.dirty = 1 }
    // the eye gets used to the dark
    const inn = this.mode === 'walk' && !this.outside, nav = this.m?.nav; let e = 1
    let eo = 1; if (inn) { e = [2.9, 2.9, 4.4][w.d]; eo = 1.5 } else e = this.mode === 'cut' ? 4.2 : 2.4
    for (const [q, v] of [[this.u.expo, eo], [this.u.expoI, e]]) { const c = q.value, ne = this.ex ? v : c + (v - c) * Math.min(1, dt * 2.2); if (Math.abs(ne - c) > 1e-3) { q.value = ne; this.dirty = 1 } } this.ex = 0
    this.u.lampI.value = inn ? 1.5 : 0; this.u.fogD.value = this.mode === 'walk' && !this.outside ? .0006 : .0011
  }
  place() {
    const c = this.cam
    if (this.mode === 'walk') { const w = this.w, bob = Math.sin((this.moved || 0) * 4.4) * .022 * Math.min(1, Math.abs(this.vf || 0) + Math.abs(this.vs || 0)); c.position.set(w.x, w.z + 1.62 + bob, -w.y); const cp = Math.cos(w.pit); c.up.set(0, 1, 0); c.lookAt(c.position.x + Math.cos(w.yaw) * cp, c.position.y + Math.sin(w.pit), c.position.z - Math.sin(w.yaw) * cp); this.u.lampP.value.copy(c.position).add(new THREE.Vector3(0, -.25, 0)); this.u.L.value.set(.25, .8, .35).normalize(); if (this.outside) this.u.L.value.copy(SUN) }
    else { const o = this.orb, fit = Math.max(1, 1.25 / Math.max(this.asp, .3) * .62); const r = o.r * fit; c.position.set(o.t.x + r * Math.sin(o.ph) * Math.sin(o.th), Math.max(-.2, o.t.y + r * Math.cos(o.ph)), o.t.z + r * Math.sin(o.ph) * Math.cos(o.th)); c.lookAt(o.t); this.u.L.value.copy(SUN); const ds = Math.cos(o.th) > 0; if (ds !== this.doorSide) { this.doorSide = ds; this.vis() } }
    this.skyM.position.copy(c.position)
    const W = this.cv.clientWidth, H = this.cv.clientHeight; if (this.lift) c.setViewOffset(W, H, 0, this.lift, W, H); else if (c.view?.enabled) c.clearViewOffset()
  }
  draw(force) { if (!this.m || (!this.dirty && !force)) return; this.dirty = 0; this.place(); this.r.render(this.scene, this.cam); this.fc = (this.fc || 0) + 1 }
  pick(px, py) {
    const b = this.cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2), this.cam)
    const h = rc.intersectObjects(this.m.list.filter(n => n.visible), false).filter(q => q.point.z <= this.u.clipZ.value)[0]; return h ? { part: h.object.userData.part, grp: h.object.userData.grp, p: h.point, d: h.distance } : null
  }
  bind() {
    const S = { signal: this.ab.signal }, c = this.cv, P = new Map(); let mv = 0, pinch = 0, t0 = 0; c.style.touchAction = 'none'
    c.addEventListener('pointerdown', e => { c.setPointerCapture?.(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { mv = 0; t0 = performance.now() } pinch = 0; this.o.onTouch?.() })
    c.addEventListener('pointermove', e => { const q = P.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; mv += Math.abs(dx) + Math.abs(dy); this.dirty = 1
      if (this.mode === 'walk') { this.w.yaw += dx * .0052; this.w.pit = Math.max(-1.2, Math.min(1.2, this.w.pit + dy * .0045)); return }
      if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoom(pinch / d); pinch = d; return }
      this.orbT.th -= dx * .006; this.orbT.ph = Math.max(.35, Math.min(1.56, this.orbT.ph - dy * .005)) })
    const up = e => { const had = P.delete(e.pointerId); if (had && mv < 9 && performance.now() - t0 < 500 && e.type === 'pointerup' && !P.size) this.o.onTap?.(this.pick(e.clientX, e.clientY)) }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up)
    c.addEventListener('wheel', e => { e.preventDefault(); if (this.mode !== 'walk') this.zoom(1 + Math.sign(e.deltaY) * .09) }, { passive: false })
    addEventListener('keydown', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) && this.mode === 'walk') { this.keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = 1; if (/^Arrow/.test(e.key)) e.preventDefault() } }, S); addEventListener('keyup', e => { this.keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = 0 }, S); addEventListener('blur', () => { this.keys = {} }, S)
  }
  zoom(k) { this.orbT.r = Math.max(22, Math.min(260, this.orbT.r * k)); this.dirty = 1 }
}
