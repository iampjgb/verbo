import {NodeIO} from '@gltf-transform/core'; import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions'; import {weld,reorder,quantize,prune} from '@gltf-transform/functions'; import {MeshoptEncoder,MeshoptDecoder,MeshoptSimplifier as M} from 'meshoptimizer'; import fs from 'fs'
await MeshoptEncoder.ready; await M.ready; M.useExperimentalFeatures=true
const F=process.argv[2]||'life',T={liberty:4200,rizal:2200,angel:900,sheep:2600,goat:2300,ox:2600,donkey:2400,camel:2600,elephant:3000,lion:2800,lioness:2200,stag:2300,doe:2000,dove:600,raven:600,dovefly:1500,noah:3600,walker:4200,arm:420,foot:260,son:3200,wife:3200,wife2:3200,praise:3600,strike:2000,ward:1900,grab:1900,carry:2100,cower:1700,point:1900}
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
const d=await io.read(`out/${F}.raw.glb`); let tot=0
for(const m of d.getRoot().listMeshes())for(const p of m.listPrimitives()){const P=p.getAttribute('POSITION').getArray(),N=p.getAttribute('NORMAL').getArray(),C=p.getAttribute('COLOR_0'),ca=C.getArray(),n=P.length/3,A=new Float32Array(n*6);for(let i=0;i<n;i++){for(let k=0;k<3;k++){A[i*6+k]=N[i*3+k];A[i*6+3+k]=ca[i*4+k]/255}}
 const I=new Uint32Array(p.getIndices().getArray()); const [r,e]=M.simplifyWithAttributes(I,P,3,A,6,[.25,.25,.25,.9,.9,.9],null,T[m.getName()]*3,1,['LockBorder'].slice(1)); p.getIndices().setArray(r); tot+=r.length/3
 // drop unused points
 const map=new Int32Array(n).fill(-1);let u=0;for(const i of r)if(map[i]<0)map[i]=u++; for(const s of p.listSemantics()){const a=p.getAttribute(s),q=a.getElementSize(),src=a.getArray(),o=new src.constructor(u*q);for(let i=0;i<n;i++)if(map[i]>=0)for(let k=0;k<q;k++)o[map[i]*q+k]=src[i*q+k];a.setArray(o)} p.getIndices().setArray(new Uint32Array(r.map(i=>map[i])))
 console.log(m.getName(),r.length/3,u,e.toFixed(4))}
await d.transform(reorder({encoder:MeshoptEncoder,target:'size'}),quantize({quantizePosition:12,quantizeNormal:8,quantizeColor:8}))
d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.FILTER}); await io.write(`out/${F}.glb`,d); console.log('tris',tot,fs.statSync(`out/${F}.glb`).size)
