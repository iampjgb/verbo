import {NodeIO} from '@gltf-transform/core'; import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions'; import {weld,reorder,quantize} from '@gltf-transform/functions'; import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer'; import fs from 'fs'
await MeshoptEncoder.ready
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder})
for(const s of process.argv.slice(2)){const d=await io.read(`out/${s}.raw.glb`)
 await d.transform(reorder({encoder:MeshoptEncoder,target:'size'}),quantize({quantizePosition:14,quantizeNormal:8,quantizeTexcoord:12,quantizeColor:8}))
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.FILTER})
 await io.write(`out/${s}.glb`,d);console.log(s,(fs.statSync(`out/${s}.glb`).size/1e6).toFixed(2),'MB raw',(fs.statSync(`out/${s}.raw.glb`).size/1e6).toFixed(1))}
