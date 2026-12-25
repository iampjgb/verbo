// Animals and people. One small file holds the shapes; where they stand comes with each ark.
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { decoder } from './ark-view.js'
const VERT = `attribute vec4 color; attribute vec4 iD; attribute vec3 iT; uniform float clipZ, clipY, t; varying vec3 vC,vN,vP,vO; varying vec2 vI;
void main(){ vC=color.rgb*color.rgb; if(iT.x>0.) vC*=mix(vec3(1.),iT,smoothstep(.07,.16,distance(vC,vec3(.56,.34,.22)))); vec4 o=instanceMatrix*vec4(position,1.); vI=iD.xy; vec3 l=OBJ; vO=l;
  if(iD.z>0.){ float hip=iD.z, k=clamp((hip-l.y)/hip,0.,1.); if(l.x<hip*1.5){ float ph=t*iD.w+(l.x>0.?0.:3.14)+(l.z>0.?0.:3.14); float a=pow(k,1.15)*hip*.36*sin(ph); vec3 f=normalize((instanceMatrix*vec4(1.,0.,0.,0.)).xyz); o.xyz+=f*a; o.y+=max(cos(ph),0.)*pow(k,3.)*hip*.13; } }
  if(iD.z<0.){ o.y+=abs(l.z)*sin(t*iD.w)*.75-abs(l.z)*.1; }
  vec4 w=modelMatrix*o; vP=w.xyz; vN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
  gl_Position=projectionMatrix*viewMatrix*w; if((modelMatrix*vec4(instanceMatrix[3].xyz,1.)).z>clipZ-.6) gl_Position=vec4(2.,2.,2.,1.); }`
const FRAG = `uniform vec3 L,fogC,lampP,amb; uniform float expo,expoI,fogD,lampI,clipY,fill; varying vec3 vC,vN,vP,vO; varying vec2 vI;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ if(vP.y>clipY) discard; vec3 n=normalize(vN),V=cameraPosition-vP; float ds=length(V); V/=ds; vec3 al=vC*(.80+.40*ns(vO*vec3(38.,90.,90.))*smoothstep(9.,2.,ds)+.0); vec3 E;
  if(vI.y>.5){ E=(vec3(1.,.93,.82)*max(dot(n,L),0.)*1.15+mix(vec3(.26,.20,.14),vec3(.42,.52,.66),n.y*.5+.5)*.75)*expo*amb*1.05; }
  else { E=vec3(1.,.80,.58)*vI.x*(.46+.40*n.y+.32*max(dot(n,L),0.))*expoI*1.25+vec3(.06,.055,.05)*fill; E=E/(1.+.22*E); }
  vec3 c=al*E*1.12; if(lampI>0.){ vec3 l=lampP-vP; float d=length(l); c+=al*max(dot(n,l/d)*.8+.2,0.)*vec3(1.,.66,.36)*lampI/(1.+d*d*.55); }
  c+=al*E*pow(1.-max(dot(n,V),0.),3.)*.30; c=mix(c,fogC,1.-exp(-pow(ds*fogD,1.6))); gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
export const HIP = { sheep: .5, goat: .52, ox: .9, donkey: .75, camel: 1.2, elephant: 1.25, lion: .62, lioness: .62, stag: .78, doe: .78, dovefly: -1, noah: .5, son: .5, wife: .5, wife2: .5 }
// the eight people, in the order their figures are listed
export const NAMES = { noah: ['noah'], son: ['shem', 'ham', 'japheth'], wife: ['nwife', 'hwife'], wife2: ['swife', 'jwife'] }
// clothes, so that each can be told from the others
export const TINT = { noah: null, shem: null, ham: [.72, 1.15, .62], japheth: [1.35, .80, .55], nwife: null, hwife: [.62, .95, 1.35], swife: null, jwife: [1.25, 1.0, .55] }
const YARD = { noah: [[-4.6, -33.6, 1.9]], wife: [[-3.5, -33.0, 2.4], [6.9, -15.4, 2.9]], son: [[-6.0, -32.6, .3], [5.5, -15.0, 2.2], [9.6, -26.6, 1.2]], wife2: [[-6.7, -31.6, -.3], [10.6, -26.0, 2.1]] }
const tint = (n, i) => TINT[NAMES[n]?.[i]]
export class Life {
  constructor(V) { this.V = V; this.t = { value: 0 }; V.x.push(this) }
  // shapes, once
  fam(n, rows) { return rows.map((r, i) => { const q = [...r]; q[7] ??= 0; q[8] = tint(n, i); return q }) }
  async shapes() { if (this.G) return this.G; const L = new GLTFLoader(); L.setMeshoptDecoder(await decoder()); const g = await L.parseAsync(await this.V.o.life(), ''); const G = {}; g.scene.updateMatrixWorld(true); g.scene.traverse(n => { if (n.isMesh) { n.geometry.computeBoundingSphere(); G[n.name] = { g: n.geometry, m: n.matrixWorld.clone() } } }); return this.G = G }
  // more shapes from another file
  async more(get) { const L = new GLTFLoader(); L.setMeshoptDecoder(await decoder()); const g = await L.parseAsync(await get(), ''); await this.shapes(); g.scene.updateMatrixWorld(true); g.scene.traverse(n => { if (n.isMesh) { n.geometry.computeBoundingSphere(); this.G[n.name] = { g: n.geometry, m: n.matrixWorld.clone() } } }) }
  mat(G) { const e = G.m.elements; return new THREE.ShaderMaterial({ vertexShader: VERT.replace('OBJ', `position*vec3(${[e[0], e[5], e[10]].map(v => v.toFixed(8))})+vec3(${[e[12], e[13], e[14]].map(v => v.toFixed(6))})`), fragmentShader: FRAG, uniforms: { ...this.V.u, t: this.t } }) }
  // rows: x, depth, height, turn, size, light, deck; ext 1 = daylight
  inst(n, rows, ext = 0, walk = 0) { const G = this.G[n], g = G.g.clone(), D = new Float32Array(rows.length * 4), M = new THREE.InstancedMesh(g, (this.mats ||= {})[n] ||= this.mat(G), rows.length); rows.forEach((r, i) => { D[i * 4] = r[5] ?? 1; D[i * 4 + 1] = ext; D[i * 4 + 2] = walk ? HIP[n] || 0 : 0; D[i * 4 + 3] = walk }); g.setAttribute('iD', new THREE.InstancedBufferAttribute(D, 4)); if (rows.some(r => r[8])) g.setAttribute('iT', new THREE.InstancedBufferAttribute(new Float32Array(rows.flatMap(r => r[8] || [0, 0, 0])), 3)); M.frustumCulled = false; this.set(M, n, rows); return M }
  set(M, n, rows) { const o = this.o ||= new THREE.Object3D(), G = this.G[n]; rows.forEach((r, i) => { o.position.set(r[0], r[2], -r[1]); o.rotation.set(0, r[3], r[7] || 0, 'YXZ'); o.scale.setScalar(r[4]); o.updateMatrix(); M.setMatrixAt(i, o.matrix.multiply(G.m)) }); M.instanceMatrix.needsUpdate = true; M.boundingSphere = null }
  async add(shape) { const V = this.V, M = V.models[shape]; if (M.life) return; await this.shapes(); const d = M.more ||= await V.o.more(shape); M.life = []
    for (const n in d.put) for (let k = 0; k < 3; k++) { const all = NAMES[n] ? this.fam(n, d.put[n]) : d.put[n], r = all.filter(q => q[6] === k); if (!r.length) continue; const I = this.inst(n, r); I.userData = { who: NAMES[n] && r.map(q => NAMES[n][all.indexOf(q)]), grp: 'd' + (k + 1), deck: k, part: 'a:' + n, zone: 0 }; M.life.push(I); M.root.add(I) }
    // all eight in the yard
    for (const n in YARD) { const I = this.inst(n, this.fam(n, YARD[n].map(q => [q[0], q[1], d.ext[0][2], q[2], 1, 1])), 1); I.userData = { who: NAMES[n], grp: 'ext', deck: -1, part: 'a:' + n, zone: 0 }; M.life.push(I); M.root.add(I) }
    if (!M.solid) { M.solid = 1; d.box.forEach((b, k) => M.nav.obst[k].push(...b)) }
    this.walker(); V.vis(); V.dirty = 1 }
  // the third person figure: body, two arms, two feet
  walker() { const V = this.V; if (V.walker) return; const G = new THREE.Group(), P = {}; for (const [k, n, x, y, z, s] of [['b', 'walker', 0, 0, 0, 1], ['a0', 'arm', 0, 1.34, -.19, -1], ['a1', 'arm', 0, 1.34, .19, 1], ['f0', 'foot', -.02, .40, -.085, 1], ['f1', 'foot', -.02, .40, .085, 1]]) { const I = this.inst(n, [[0, 0, 0, 0, 1, 1]]); const H = new THREE.Group(); H.position.set(x, y, z); H.scale.z = s === -1 && n === 'arm' ? 1 : (n === 'arm' ? -1 : 1); H.add(I); G.add(H); P[k] = H; I.material = I.material.clone(); I.material.uniforms = { ...V.u, t: this.t }; I.material.side = THREE.DoubleSide; I.raycast = () => {}; (P.all ||= []).push(I) }
    G.visible = false; V.scene.add(G); V.walker = { G, pose: f => { G.visible = f.visible; if (!f.visible) return; f.visible = false } }
    this.after = () => { const f = V.fig, s = V.st || 0, wl = Math.abs(V.vf || 0) + Math.abs(V.vs || 0); if (!G.visible) return; G.position.copy(f.position); G.rotation.copy(f.rotation); P.a0.rotation.z = s * .5; P.a1.rotation.z = -s * .5; P.f0.rotation.z = -s * .55; P.f1.rotation.z = s * .55; for (const I of P.all) { const a = I.geometry.attributes.iD; a.array[0] = .32; a.array[1] = V.outside ? 1 : 0; a.needsUpdate = true } } }
  place() { this.after?.() }
  vis(md, d) { const V = this.V, M = V.m; for (const n of M.list) if (n.userData.part === 'scale' && M.life) n.visible = false; for (const n of M.life || []) { const k = n.userData.deck; n.visible = V.mode === 'story' ? false : md === 'cut' ? k >= 0 : md === 'out' ? k < 0 : k < 0 ? V.outside : V.outside ? k === 1 && !n.userData.who : k === d } }
}
