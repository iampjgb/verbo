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
uniform sampler2D map, nmap; uniform vec3 tint, L, sunC, fogC, lampP; uniform float gain, xp, ins, fill, relief, shine, cont, lampI, fogD, clipZ, clipY, nearC; uniform vec3 spec, amb;
varying vec3 vC; varying vec2 vU; varying vec3 vP; varying vec3 vN;
void main(){
  if(vP.z>clipZ||vP.y>clipY) discard; if(nearC>0.&&abs(vP.z)<.8&&vP.y>nearC&&vP.y<nearC+2.&&distance(cameraPosition,vP)<1.9) discard;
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
  if(ins<.5) col*=amb;
  col=mix(col,fogC,1.-exp(-pow(dist*fogD,1.6)));
  gl_FragColor=vec4(col,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
// the fast decoder needs WebAssembly; the plain JavaScript one is the fallback
const decoder = async () => { try { if (typeof WebAssembly !== 'object') throw 0; await MeshoptDecoder.ready; return MeshoptDecoder } catch (e) { return PlainDecoder } }
const SUN = new THREE.Vector3(.52, .60, .62).normalize()

export { decoder }
export class ArkView {
  constructor(canvas, base, o = {}) {
    this.base = base; this.o = o; this.cv = canvas
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep })
    r.setPixelRatio(Math.min(devicePixelRatio || 1, o.dpr || 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(42, 1, .08, 1500)
    this.u = { L: { value: SUN.clone() }, sunC: { value: new THREE.Color(1, .92, .8) }, spec: { value: new THREE.Color(.7, .85, 1) }, fogC: { value: new THREE.Color(.50, .62, .76) }, fogD: { value: .0011 }, expo: { value: 1 }, expoI: { value: 3 }, fill: { value: 1 }, cutG: { value: 0 }, lampP: { value: new THREE.Vector3() }, lampI: { value: 0 }, clipZ: { value: 1e6 }, nearC: { value: 0 }, clipY: { value: 1e6 }, one: { value: 1 }, amb: { value: new THREE.Color(1, 1, 1) }, storm: { value: 0 }, flat_: { value: 0 } }; this.x = []
    this.mode = 'out'; this.orb = { th: .55, ph: 1.475, r: 122, t: new THREE.Vector3(0, 9, 0) }; this.orbT = { ...this.orb, t: this.orb.t.clone() }
    this.w = { x: 0, y: -8, z: 4.6, yaw: 0, pit: 0, d: 1 }; this.mv = { f: 0, s: 0 }; this.look = { x: 0, y: 0 }; this.pv = 'first'; this.cd = 3; this.tp = { x: 0, y: 0, s: 46 }; this.keys = {}; this.models = {}; this.tex = {}
    this.ab = new AbortController(); this.bind(); this.size(); this.ro = new ResizeObserver(() => this.size()); this.ro.observe(canvas); this.sky()
    let t0 = performance.now(); const loop = t => { if (this.dead) return; if (!canvas.isConnected && this.seen) return this.dispose(); this.seen = this.seen || canvas.isConnected; this.raf = requestAnimationFrame(loop); const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (!this.paused) { this.step(dt); this.draw() } }
    this.raf = requestAnimationFrame(loop)
  }
  // give the memory back when the page closes
  dispose() { if (this.dead) return; this.dead = 1; cancelAnimationFrame(this.raf); this.ab.abort(); this.ro.disconnect(); this.scene.traverse(n => { n.geometry?.dispose(); [].concat(n.material || []).forEach(m => m.dispose()) }); for (const k in this.tex) this.tex[k].dispose(); this.r.dispose(); this.r.forceContextLoss(); this.models = {}; this.m = null; for (const q of this.x) q.dispose?.() }
  size() { if (this.dead) return; const w = this.cv.clientWidth || 1, h = this.cv.clientHeight || 1; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.asp = w / h; this.dirty = 1 }
  t(name, srgb) { if (this.tex[name]) return this.tex[name]; const x = new THREE.TextureLoader().load(this.base + 'tex/' + name + '.webp', () => { this.dirty = 1 }); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 4; if (srgb) x.colorSpace = THREE.SRGBColorSpace; return this.tex[name] = x }
  mat(m, gain, uv, grp) {
    const q = MATS[m]; const M = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.FrontSide, uniforms: { ...this.u, map: { value: this.t(q.t, true) }, nmap: { value: this.t(q.t + '_n') }, xp: grp === 'ext' ? this.u.expo : this.u.expoI, ins: { value: grp === 'ext' ? 0 : 1 }, tint: { value: new THREE.Vector3(...q.k).multiplyScalar(m === 'planks' || m === 'beam' ? (grp === 'ext' ? 1.25 : 1.8) : m === 'straw' && grp !== 'ext' ? 1.25 : 1) }, relief: { value: q.d }, shine: { value: q.s }, cont: { value: q.c * (grp === 'ext' ? 1 : .74) }, gain: { value: gain }, uvm: { value: new THREE.Vector4(...uv) } } })
    return M
  }
  sky() {
    const g = new THREE.SphereGeometry(900, 40, 20); const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...this.u, map: { value: this.t('sky') } },
      vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform sampler2D map;uniform vec3 L,fogC,amb;uniform float expo,storm;varying vec3 d;void main(){vec3 v=normalize(d);float e=max(v.y,0.);vec3 c=mix(vec3(.36,.56,.80),vec3(.055,.17,.46),pow(clamp(e*1.3,0.,1.),.6));c=mix(fogC,c,smoothstep(-.01,.10,e));
      float a=atan(v.z,v.x)/6.28318+.5;float cl=textureLod(map,vec2(a,1.-asin(clamp(v.y,0.,1.))/1.5708),0.).r;cl=1.-(1.-cl);c=mix(c,vec3(1.,.97,.93),cl*.62*smoothstep(.03,.2,e));
      float s=max(dot(v,L),0.);c+=vec3(1.,.8,.55)*(pow(s,8.)*.12+pow(s,600.)*3.);
      vec3 g=mix(vec3(.30,.34,.38),vec3(.10,.12,.145),clamp(e*1.6,0.,1.))*(.62+1.0*cl);c=mix(c*amb,mix(fogC,g,smoothstep(-.02,.22,e)),storm);
      gl_FragColor=vec4(c*min(expo,3.),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` })
    // far hills, three rings
    const rnd = (a, k) => Math.sin(a * 3 + k) * .5 + Math.sin(a * 7 + k * 2.3) * .3 + Math.sin(a * 17 + k * 4.1) * .16 + Math.sin(a * 41 + k * 7.7) * .07 + Math.sin(a * 97 + k * 3.1) * .025
    ;[[430, 20, 1.3, .42], [590, 46, 4.2, .62], [760, 86, 2.6, .78]].forEach(([R, H, k, hz]) => { const p = [], ix = [], N = 420; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, h = Math.max(1, H * (.62 + .62 * rnd(a, k))); p.push(Math.cos(a) * R, -8, Math.sin(a) * R, Math.cos(a) * R, h, Math.sin(a) * R); if (i < N) { const b = i * 2; ix.push(b, b + 1, b + 2, b + 1, b + 3, b + 2) } }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); G.setIndex(ix)
      const M = new THREE.Mesh(G, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { ...this.u, hz: { value: hz }, H: { value: H } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `uniform vec3 fogC,amb;uniform float hz,H,expo,storm;varying vec3 p;void main(){vec3 c=mix(vec3(.33,.29,.20),vec3(.25,.27,.20),clamp(p.y/H,0.,1.))*amb;c=mix(c,fogC,clamp(hz+.25*(1.-clamp(p.y/H*1.4,0.,1.))+storm*.3,0.,1.));gl_FragColor=vec4(c*min(expo,3.),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })); M.frustumCulled = false; (this.hills ||= []).push(M); this.scene.add(M) })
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
      fragmentShader: `uniform sampler2D map,nmap,lm;uniform vec3 L,fogC,amb;uniform float fogD,gk,expo,cutG,flat_;varying vec3 vP;void main(){vec2 u=vP.xz/9.;vec3 a=texture2D(map,u).rgb;mat2 r1=mat2(.8,.6,-.6,.8),r2=mat2(.36,.93,-.93,.36);vec3 b=texture2D(map,r1*u*.173+.3).rgb;vec3 c=texture2D(map,r2*u*.037+.1).rgb;float ds=length(cameraPosition-vP);a=mix(a,vec3(.235,.165,.092),smoothstep(25.,110.,ds)*.85);b=mix(b,vec3(.235,.165,.092),smoothstep(90.,330.,ds)*.8);float gm=dot(a*(.35+b*.75+c*.95),vec3(.33));a=mix(vec3(gm),a*(.35+b*.75+c*.95),.72)*vec3(1.0,.97,.95);a=mix(a,a*vec3(.80,.90,.62),smoothstep(.36,.50,c.g+b.g*.25-.12)*.75);
        vec2 q=vec2((vP.x+140.)/280.,(-vP.z+70.)/140.);float l=texture2D(lm,clamp(q,.003,.997)).r;l=l*l*gk;vec2 e=smoothstep(vec2(.5),vec2(.46),abs(q-.5));l=mix(1.42,l,e.x*e.y*(1.-cutG*smoothstep(-6.,1.,vP.z))*(1.-flat_));
        float dist=length(cameraPosition-vP);vec3 n=normalize(vec3((texture2D(nmap,u).xy*2.-1.)*.9*smoothstep(70.,5.,dist),1.));n=vec3(n.x,n.z,-n.y);float d=dot(n,L)/L.y;
        vec3 col=a*l*expo*mix(vec3(.72,.82,1.),vec3(1.,.95,.86),smoothstep(.2,1.,l))*mix(1.,d,smoothstep(.25,1.,l)*.85)*amb;col=mix(col,fogC*min(expo,3.),1.-exp(-pow(dist*fogD*1.35,1.7)));gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` })
    const M = new THREE.Mesh(g, m); M.position.y = -.9; M.updateMatrixWorld(); M.userData = { grp: 'ext', part: 'ground', mat: 'g', zone: 0 }; return M
  }
  async show(shape, onp) { const M = await this.load(shape, onp); for (const k in this.models) this.models[k].root.visible = false; M.root.visible = true; this.m = M; this.shape = shape; this.vis(); this.dirty = 1; return M }
  // which groups are drawn
  vis() {
    const M = this.m; if (!M) return; const md = this.mode === 'story' ? 'out' : this.mode, d = this.w.d, x = this.w.x
    for (const n of M.list) { const g = n.userData.grp, z = n.userData.zone; let v = true
      if (md === 'out') v = g === 'ext' || (g === 'd2' && Math.abs(z) <= 1 && this.doorSide) || (g === 'd3' && ['roof', 'posts', 'hullin', 'opening'].includes(n.userData.part))
      else if (md === 'cut') v = n.userData.part !== 'ramp' && !(g === 'ext' && n.userData.part === 'door')
      else if (this.pv === 'top') v = g === 'd' + (d + 1) || g === 'ext' && ['hull', 'door', 'ramp', 'window', 'ground', 'scale'].includes(n.userData.part)
      else { const near = this.outside; v = g === 'ext' ? true : near ? (g === 'd2' && Math.abs(z) <= 1) || (g === 'd3' && ['roof', 'hullin'].includes(n.userData.part)) : g === 'd' + (d + 1) || (Math.abs(z * 27.43 - x) < 42 && g !== 'ext') ; if (g === 'ext' && !near) v = d > 0 && Math.abs(z * 27.43 - x) < 62 && n.userData.part !== 'ground' || d === 1 && Math.abs(x) < 20 && z === 0 }
      n.visible = v }
    M.glow.forEach((p, i) => p.visible = md === 'cut' || md === 'walk' && this.pv !== 'top' && !this.outside && i === d)
    M.ground.visible = md !== 'walk' || this.outside || d > 0 || this.pv === 'top'
    for (const q of this.x) q.vis?.(md, d)
  }
  setMode(md) { this.mode = md; const top = md === 'walk' && this.pv === 'top', both = md === 'cut' || top; this.u.clipZ.value = md === 'cut' ? 3.1 : 1e6; this.u.cutG.value = md === 'cut' ? 1 : 0; this.u.clipY.value = top ? this.m.nav.F[this.w.d] + 2.15 : 1e6
    if (this.ds !== both || this.dsm !== this.m) { this.ds = both; this.dsm = this.m; for (const n of this.m.list) { n.material.side = both ? THREE.DoubleSide : THREE.FrontSide; n.material.needsUpdate = true } }
    this.cam.fov = md !== 'walk' ? 42 : this.pv === 'top' ? 28 : this.pv === 'third' ? 60 : 66; this.cam.updateProjectionMatrix(); this.vis(); this.dirty = 1 }
  // first person, third person or the plan of one deck
  setView(pv) { if (pv === 'top' && this.pv !== 'top') { this.tp = { x: Math.max(-46, Math.min(46, this.w.x)), y: 0, s: 46 }; if (this.outside) this.go(1, 0, -8.6, Math.PI / 2) } this.pv = pv; this.cd = .5; this.w.pit = pv === 'third' ? -.12 : -.02; this.setMode('walk') }
  // level the view and face the nearest straight line, or go back to the starting view
  reset() { this.dirty = 1; if (this.mode !== 'walk') { this.o.home?.(); return } if (this.pv === 'top') { this.tp = { x: Math.max(-46, Math.min(46, this.w.x)), y: 0, s: 46 }; return } this.to = { yaw: Math.round(this.w.yaw / (Math.PI / 2)) * Math.PI / 2, pit: this.pv === 'third' ? -.12 : 0 } }
  person() {
    const pr = [[[.25, .02], [.235, .35], [.19, .85], [.18, 1.02], [.215, 1.28], [.2, 1.4], [.09, 1.47], [.06, 1.52]], [[.188, .96], [.195, 1], [.19, 1.05]], [[.055, 1.46], [.055, 1.52], [.082, 1.56], [.095, 1.63], [.088, 1.7], [.05, 1.745], [0, 1.75]], [[.14, 1.42], [.115, 1.52], [.108, 1.64], [.1, 1.715], [.055, 1.765], [0, 1.77]]], co = [[1.1, .92, .7], [.6, .32, .25], [.95, .66, .5], [.62, .34, .27]], G = new THREE.Group()
    const mt = this.mat('misc', 1, [0, 0, 2, 2], 'fig'); mt.uniforms.xp = this.fe = { value: .5 }; mt.uniforms.ins = { value: 0 }; mt.uniforms.L = { value: new THREE.Vector3(.2, .8, .4).normalize() }
    const add = (g, c, x = 0, sq = 1) => { const n = g.attributes.position.count, a = new Float32Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = Math.sqrt(c[0]); a[i * 4 + 1] = Math.sqrt(c[1]); a[i * 4 + 2] = Math.sqrt(c[2]); a[i * 4 + 3] = 1 } g.setAttribute('color', new THREE.BufferAttribute(a, 4)); const m = new THREE.Mesh(g, mt); m.position.x = x; m.scale.x = sq; m.frustumCulled = false; G.add(m); return m }
    pr.forEach((p, i) => add(new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 18), co[i], i === 3 ? -.02 : 0, i < 2 ? .7 : 1))
    this.arm = [-1, 1].map(q => { const g = new THREE.CylinderGeometry(.045, .062, .52, 8); g.translate(0, -.24, 0); const m = add(g, co[0]); m.position.set(0, 1.36, q * .215); m.rotation.x = -q * .09; return m })
    G.visible = false; this.scene.add(G); return G
  }
  mark() { const G = new THREE.Group(), b = (g, c, o) => { const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, toneMapped: false })); m.renderOrder = o; m.rotation.x = -Math.PI / 2; m.frustumCulled = false; G.add(m) }; b(new THREE.CircleGeometry(1.15, 32), 0x1c1d1a, 20); b(new THREE.CircleGeometry(1, 32), 0xffffff, 21); const s = new THREE.Shape(); s.moveTo(.72, 0); s.lineTo(-.45, .5); s.lineTo(-.2, 0); s.lineTo(-.45, -.5); b(new THREE.ShapeGeometry(s), 0xb3203f, 22); G.visible = false; this.scene.add(G); return G }
  // how far back the third person camera can go before a wall
  room(x, y, z) { const n = this.m.nav, w = this.w; if (this.outside) return !(Math.abs(y) < this.hbAt(n.hull, x) + .5 && Math.abs(x) < n.HL + .5) || y < -n.HB
    if (y < -n.HB + .8 && w.d === 1 && Math.abs(x) < n.door.x) return true
    if (Math.abs(x) > n.HX[w.d] - .3 || Math.abs(y) > this.hbAt(n.hb[w.d], x) - .3) return false
    return !n.obst[w.d].some(b => x > b[0] - .08 && x < b[2] + .08 && y > b[1] - .08 && y < b[3] + .08 && (b[2] - b[0] > .5 || b[3] - b[1] > .5) && (w.d > 0 || z < n.F[0] + 1.9)) }
  // after a jump, face the open room and not a wall, turning as little as possible
  face() { const w = this.w, F = w.z + 1.6, far = a => { let t = .3; while (t < 9 && this.room(w.x + Math.cos(a) * t, w.y + Math.sin(a) * t, F)) t += .3; return t }; let best = -1, yw = w.yaw; for (let i = 0; i < 8; i++) { const a = w.yaw + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 4, q = Math.min(far(a), 8) + Math.min(far(a + Math.PI), 4) * (this.back3 ? 1.5 : .2) - i * .25; if (q > best) { best = q; yw = a } } w.yaw = yw; this.dirty = 1 }
  // a tapped place on the plan: the nearest free spot to stand
  spot(px, py) { const b = this.cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2), this.cam); const F = this.m.nav.F[this.w.d], t = (F - rc.ray.origin.y) / rc.ray.direction.y, x = rc.ray.origin.x + rc.ray.direction.x * t, y = -(rc.ray.origin.z + rc.ray.direction.z * t)
    for (let r = 0; r <= 1.8; r += .3) for (let a = 0; a < (r ? 12 : 1); a++) { const X = x + r * Math.cos(a * Math.PI / 6), Y = y + r * Math.sin(a * Math.PI / 6), h = this.floor(X, Y, F); if (h !== null && Math.abs(h - F) < .05) return { x: X, y: Y } } return null }
  // places to start from: x, y(depth), deck, yaw, pitch
  go(d, x = -2, y = 0, yaw = 0, pit = -.03) { const F = this.m.nav.F; this.outside = d < 0; this.to = null; this.w = { x, y, z: d < 0 ? this.m.nav.GR : F[d], yaw, pit, d: Math.max(d, 0) }; if (d < 0 && this.pv === 'top') this.pv = 'first'; this.setMode('walk'); if (this.pv === 'top') this.tp.x = Math.max(-46, Math.min(46, x)); this.ex = 1; this.fl = undefined; this.vis(); this.dirty = 1 }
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
    for (const q of this.x) q.step?.(dt)
    const k = this.keys, w = this.w
    if (this.mode === 'walk' && this.m) {
      let f = this.mv.f + (k.ArrowUp || k.w ? 1 : 0) - (k.ArrowDown || k.s ? 1 : 0), s = this.mv.s + (k.d ? 1 : 0) - (k.a ? 1 : 0); w.yaw += ((k.ArrowLeft ? 1 : 0) - (k.ArrowRight ? 1 : 0)) * dt * 1.6
      const lk = this.look; if (lk.x || lk.y) { this.to = null; w.yaw -= lk.x * Math.abs(lk.x) ** .4 * dt * 1.9; w.pit = Math.max(-1.5, Math.min(1.5, w.pit + lk.y * Math.abs(lk.y) ** .4 * dt * 1.35)); this.dirty = 1 }
      if (this.to) { const a = Math.min(1, dt * 9); w.yaw += (this.to.yaw - w.yaw) * a; w.pit += (this.to.pit - w.pit) * a; this.dirty = 1; if (Math.abs(this.to.yaw - w.yaw) + Math.abs(this.to.pit - w.pit) < .002) this.to = null }
      if (this.pv === 'top') f = s = 0
      if (this.pv === 'third') { let D = 4.3; const cp = Math.cos(w.pit); for (let t = .3; t < 4.3; t += .15) if (!this.room(w.x - Math.cos(w.yaw) * cp * t, w.y - Math.sin(w.yaw) * cp * t, w.z + 1.75 - Math.sin(w.pit) * t)) { D = Math.max(.35, t - .25); break } const o = this.cd; this.cd += (D - o) * Math.min(1, dt * (D < o ? 16 : 3.5)); if (Math.abs(this.cd - o) > .002) this.dirty = 1 }
      const l = Math.hypot(f, s); if (l > 1) { f /= l; s /= l }
      this.vf = (this.vf || 0) + (f - (this.vf || 0)) * Math.min(1, dt * 9); this.vs = (this.vs || 0) + (s - (this.vs || 0)) * Math.min(1, dt * 9)
      const sp = (this.outside ? 6.5 : 3.4) * dt, c = Math.cos(w.yaw), n = Math.sin(w.yaw), dx = (this.vf * c + this.vs * n) * sp, dy = (this.vf * n - this.vs * c) * sp
      if (Math.abs(dx) + Math.abs(dy) > 1e-5) { this.dirty = 1; this.moved = (this.moved || 0) + Math.hypot(dx, dy) * (this.outside ? .36 : .56)
        const px = w.x, py = w.y
        for (const [ax, ay] of [[dx, dy], [dx, 0], [0, dy]]) { const h = this.floor(w.x + ax, w.y + ay, w.z); if (h !== null) { w.x += ax; w.y += ay; w.z += (h - w.z) * Math.min(1, dt * 14 + .0); if (Math.abs(h - w.z) < .004) w.z = h; this.fl = h; break } }
        const F = this.m.nav.F, d = w.z < (F[0] + F[1]) / 2 ? 0 : w.z < (F[1] + F[2]) / 2 ? 1 : 2, out = w.y < -this.m.nav.HB - .2 || w.z < .2
        if (d !== w.d || out !== this.outside || Math.abs(w.x - (this.lx ?? 1e9)) > 5) { const ch = d !== w.d || out !== this.outside; w.d = d; this.outside = out; this.lx = w.x; this.vis(); if (ch) this.o.onDeck?.(out ? -1 : d) }
      } else if (this.fl !== undefined && Math.abs(this.fl - w.z) > .003 && Math.abs(this.fl - w.z) < .8) { w.z += (this.fl - w.z) * Math.min(1, dt * 10); this.dirty = 1 }
    } else { const a = this.orb, b = this.orbT; let m = 0; for (const q of ['th', 'ph', 'r']) { const d = b[q] - a[q]; a[q] += d * Math.min(1, dt * 9); m += Math.abs(d) } m += a.t.distanceTo(b.t); a.t.lerp(b.t, Math.min(1, dt * 9)); if (m > 1e-4) this.dirty = 1 }
    // the eye gets used to the dark
    const inn = this.mode === 'walk' && !this.outside, nav = this.m?.nav; let e = 1
    let eo = 1; if (inn) { e = this.pv === 'top' ? 4.4 : [2.9, 2.9, 4.4][w.d]; eo = this.pv === 'top' ? 1 : 1.5 } else e = this.mode === 'cut' ? 4.2 : 2.4; if (this.eo) eo = this.eo; if (this.ei) e = this.ei
    for (const [q, v] of [[this.u.expo, eo], [this.u.expoI, e]]) { const c = q.value, ne = this.ex ? v : c + (v - c) * Math.min(1, dt * 2.2); if (Math.abs(ne - c) > 1e-3) { q.value = ne; this.dirty = 1 } } this.ex = 0
    this.u.lampI.value = inn && this.pv !== 'top' ? 1.5 : 0; this.u.fogD.value = this.mode === 'walk' && !this.outside ? .0006 : this.fog || .0011
  }
  place() {
    const c = this.cam
    this.u.nearC.value = 0; const fig = this.fig ||= this.person(), mk = this.mk ||= this.mark(), wk = this.mode === 'walk'; fig.visible = wk && this.pv === 'third' && this.cd > .8; if (this.walker) this.walker.pose(fig); mk.visible = wk && this.pv === 'top'
    if (wk && this.pv === 'top') { const T = this.tp, tall = this.asp < 1, F = this.m.nav.F[this.w.d], span = tall ? T.s : T.s * .62, D = span / 2 / Math.tan(14 * Math.PI / 180), w = this.w; c.up.set(tall ? 1 : 0, 0, tall ? 0 : -1); c.position.set(T.x, F + D, -T.y); c.lookAt(T.x, F, -T.y); this.u.L.value.set(.3, .8, .4).normalize(); const k = span / (this.cv.clientHeight || 600) * 13; mk.scale.setScalar(k); mk.position.set(w.x, F + 3, -w.y); mk.rotation.y = w.yaw }
    else if (wk && this.pv === 'third') { const w = this.w, cp = Math.cos(w.pit), sp = Math.sin(w.pit), D = this.cd, hx = w.x, hy = w.z + 1.55, hz = -w.y, wl = Math.min(1, Math.abs(this.vf || 0) + Math.abs(this.vs || 0)), st = (this.moved || 0) * 4.4
      c.up.set(0, 1, 0); const top = this.outside ? 1e3 : this.m.nav.F[w.d] + (w.d === 2 ? 2.75 : 3.2) + Math.max(0, w.z - this.m.nav.F[w.d]); c.position.set(hx - Math.cos(w.yaw) * cp * D, Math.max(w.z + .3, Math.min(top, hy + .35 - sp * D)), hz + Math.sin(w.yaw) * cp * D); c.lookAt(hx + Math.cos(w.yaw) * cp * 2.2, hy + sp * 2.2, hz - Math.sin(w.yaw) * cp * 2.2)
      fig.position.set(hx, w.z + Math.abs(Math.sin(st)) * .025 * wl, hz); fig.rotation.set(0, w.yaw, Math.sin(st) * .02 * wl); this.arm.forEach((a, i) => { a.rotation.z = Math.sin(st) * (i ? .42 : -.42) * wl }); this.st = Math.sin(st) * wl; this.fe.value = this.outside ? 1.25 : .62
      this.u.nearC.value = this.outside ? 0 : this.m.nav.F[w.d] + 1; this.u.lampP.value.set(hx + Math.cos(w.yaw) * .5, w.z + 1.7, hz - Math.sin(w.yaw) * .5); if (this.outside) this.u.L.value.copy(SUN); else this.u.L.value.set(.25, .8, .35).normalize() }
    else if (wk) { const w = this.w, bob = Math.sin((this.moved || 0) * 4.4) * .022 * Math.min(1, Math.abs(this.vf || 0) + Math.abs(this.vs || 0)); c.position.set(w.x, w.z + 1.62 + bob, -w.y); const cp = Math.cos(w.pit); c.up.set(0, 1, 0); c.lookAt(c.position.x + Math.cos(w.yaw) * cp, c.position.y + Math.sin(w.pit), c.position.z - Math.sin(w.yaw) * cp); this.u.lampP.value.copy(c.position).add(new THREE.Vector3(0, -.25, 0)); this.u.L.value.set(.25, .8, .35).normalize(); if (this.outside) this.u.L.value.copy(SUN) }
    else { c.up.set(0, 1, 0); const o = this.orb, fit = Math.max(1, 1.25 / Math.max(this.asp, .3) * .62); const r = o.r * fit; c.position.set(o.t.x + r * Math.sin(o.ph) * Math.sin(o.th), Math.max(this.low ?? -.2, o.t.y + r * Math.cos(o.ph)), o.t.z + r * Math.sin(o.ph) * Math.cos(o.th)); c.lookAt(o.t); this.u.L.value.copy(SUN); const ds = Math.cos(o.th) > 0; if (ds !== this.doorSide) { this.doorSide = ds; this.vis() } }
    for (const q of this.x) q.place?.()
    this.skyM.position.copy(c.position)
    const W = this.cv.clientWidth, H = this.cv.clientHeight; const up = (this.lift || 0) + (this.mode === 'walk' && this.pv === 'third' ? H * .09 : 0); if (up) c.setViewOffset(W, H, 0, up, W, H); else if (c.view?.enabled) c.clearViewOffset()
  }
  draw(force) { if (!this.m || (!this.dirty && !force)) return; this.dirty = 0; this.place(); this.r.render(this.scene, this.cam); this.fc = (this.fc || 0) + 1 }
  pick(px, py) {
    const b = this.cv.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((px - b.left) / b.width * 2 - 1, 1 - (py - b.top) / b.height * 2), this.cam)
    const taps = this.x.flatMap(q => q.taps?.() || []), L = this.m.list.concat(this.m.life || [], taps).filter(n => n.visible), hit = (dx, dy, l) => { rc.setFromCamera(new THREE.Vector2((px + dx - b.left) / b.width * 2 - 1, 1 - (py + dy - b.top) / b.height * 2), this.cam); return rc.intersectObjects(l, false).filter(q => q.point.z <= this.u.clipZ.value)[0] }
    let h = hit(0, 0, L); if (!h?.object.userData.who) { const W = L.filter(n => n.userData.who), far = h?.distance ?? 1e9; for (let i = 0; i < 12; i++) { const r = i < 6 ? 9 : 17, a = i * Math.PI / 3 + (i < 6 ? 0 : .5), q = hit(Math.cos(a) * r, Math.sin(a) * r, W); if (q && q.distance < far + 1.5) { h = q; break } } } // a finger is wider than a far person
    const u = h?.object.userData; return h ? { id: h.instanceId, part: u.who ? 'a:' + u.who[h.instanceId] : u.part, grp: u.grp, p: h.point, d: h.distance } : null
  }
  bind() {
    const S = { signal: this.ab.signal }, c = this.cv, P = new Map(); let mv = 0, pinch = 0, t0 = 0; c.style.touchAction = 'none'
    c.addEventListener('pointerdown', e => { c.setPointerCapture?.(e.pointerId); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { mv = 0; t0 = performance.now() } pinch = 0; this.o.onTouch?.() })
    c.addEventListener('pointermove', e => { const q = P.get(e.pointerId); if (!q) return; const dx = e.clientX - q[0], dy = e.clientY - q[1]; q[0] = e.clientX; q[1] = e.clientY; mv += Math.abs(dx) + Math.abs(dy); this.dirty = 1
      if (this.mode === 'walk' && this.pv !== 'top') { this.to = null; this.w.yaw += dx * .0052; this.w.pit = Math.max(-1.5, Math.min(1.5, this.w.pit + dy * .0045)); return }
      if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoom(pinch / d); pinch = d; return }
      if (this.mode === 'walk') { const T = this.tp, k = (this.asp < 1 ? T.s : T.s * .62) / this.cv.clientHeight; if (this.asp < 1) { T.x += dy * k; T.y += dx * k } else { T.x -= dx * k; T.y += dy * k } T.x = Math.max(-66, Math.min(66, T.x)); T.y = Math.max(-16, Math.min(16, T.y)); return }
      this.orbT.th -= dx * .006; this.orbT.ph = Math.max(this.phm ?? .35, Math.min(1.56, this.orbT.ph - dy * .005)) })
    const up = e => { const had = P.delete(e.pointerId); if (had && mv < 9 && performance.now() - t0 < 500 && e.type === 'pointerup' && !P.size) { if (this.mode === 'walk' && this.pv === 'top') this.o.onSpot?.(this.spot(e.clientX, e.clientY)); else this.o.onTap?.(this.pick(e.clientX, e.clientY)) } }
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up)
    c.addEventListener('wheel', e => { e.preventDefault(); if (this.mode !== 'walk' || this.pv === 'top') this.zoom(1 + Math.sign(e.deltaY) * .09) }, { passive: false })
    addEventListener('keydown', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) && this.mode === 'walk') { this.keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = 1; if (/^Arrow/.test(e.key)) e.preventDefault() } }, S); addEventListener('keyup', e => { this.keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = 0 }, S); addEventListener('blur', () => { this.keys = {} }, S)
  }
  zoom(k) { if (this.mode === 'walk') { this.tp.s = Math.max(12, Math.min(160, this.tp.s * k)); this.dirty = 1; return } this.orbT.r = Math.max(this.minr || 22, Math.min(this.far || 260, this.orbT.r * k)); this.dirty = 1 }
}
