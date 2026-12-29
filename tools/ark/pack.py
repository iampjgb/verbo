import numpy as np,json,struct,sys
from PIL import Image
SH=sys.argv[1]; z=np.load(f'out/{SH}.npz'); P,N,U,T,I=(z[k] for k in 'PNUTI'); meta=json.load(open(f'out/{SH}.meta.json')); L=np.load(f'out/{SH}.light.npz'); E=np.maximum(L['E'],0)
# light noise: average with neighbours on the same smooth patch
ed=np.vstack([I[:,[0,1]],I[:,[1,2]],I[:,[2,0]]]); 
for it in range(2):
    s=E.copy()*1.0; w=np.ones(len(P)); lE=E
    for a,b in((0,1),(1,0)):
        for k in range(3): s[:,k]+=.35*np.bincount(ed[:,a],lE[ed[:,b],k],len(P))
        w+=.35*np.bincount(ed[:,a],minlength=len(P))
    E=s/w[:,None]
lum=E@np.array([.3,.55,.15]); isx=np.ones(len(P),bool)
for q in meta:
    if q['grp']=='ext':isx[q['v0']:q['v1']]=0
E[isx]=lum[isx,None]*.42+E[isx]*.58
sc={}
for g in('ext','d1','d2','d3'):
    m=np.zeros(len(P),bool)
    for q in meta:
        if q['grp']==g and q['part']!='lamps':m[q['v0']:q['v1']]=1
    sc[g]=float(np.percentile((E*np.maximum(T,.2))[m],99.3 if g=='ext' else 98.5))
print(SH,{k:round(v,2) for k,v in sc.items()},{g:round(float(np.median(E)),3) for g in['all']})
buf=bytearray(); bv=[];ac=[];meshes=[];nodes=[]
def acc(a,ct,ty,tg,norm=False,mm=False):
    while len(buf)%4: buf.append(0)
    bv.append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes,target=tg)); buf.extend(a.tobytes())
    d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a) if ty!='SCALAR' else a.size,type=ty)
    if norm:d['normalized']=True
    if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
    ac.append(d);return len(ac)-1
mats=sorted({q['mat'] for q in meta})
for q in meta:
    s=slice(q['v0'],q['v1']); p=P[s]; p=np.stack([p[:,0],p[:,2],-p[:,1]],-1).astype('f4'); n=N[s];n=np.stack([n[:,0],n[:,2],-n[:,1]],-1).astype('f4')
    u=U[s]; o=np.floor(u.min(0)); r=np.maximum((u-o).max(0),1e-3); uu=((u-o)/r).astype('f4')
    c=np.sqrt(np.clip(E[s]*T[s]/sc[q['grp']],0,1)); c=(np.concatenate([c,np.ones((len(c),1))],1)*255+.5).astype('u1')
    pr=dict(attributes=dict(POSITION=acc(p,5126,'VEC3',34962,mm=True),NORMAL=acc(n,5126,'VEC3',34962),TEXCOORD_0=acc(uu,5126,'VEC2',34962),COLOR_0=acc(c,5121,'VEC4',34962,True)),indices=acc((I[q['i0']:q['i1']]-q['v0']).astype('u4').ravel(),5125,'SCALAR',34963),material=mats.index(q['mat']))
    nm=f"{q['grp']}|{q['part']}|{q['mat']}|{q['zone']}"
    meshes.append(dict(name=nm,primitives=[pr])); nodes.append(dict(name=nm,mesh=len(meshes)-1,extras=dict(uv=[*map(float,o),*map(float,r)])))
nav=json.load(open(f'out/{SH}.nav.json')); nav['scale']=sc
g=dict(asset=dict(version='2.0',generator="Verbo ark build"),scene=0,scenes=[dict(nodes=list(range(len(nodes))),extras=dict(nav=nav))],nodes=nodes,meshes=meshes,materials=[dict(name=m,pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.8)) for m in mats],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(buf))])
j=json.dumps(g,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); buf+=b'\0'*(-len(buf)%4)
open(f'out/{SH}.raw.glb','wb').write(struct.pack('<4sII',b'glTF',2,12+8+len(j)+8+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
G=L['G']; k=float(np.percentile(G,99)); Image.fromarray((np.sqrt(np.clip(G/k,0,1))*255).astype('u1')).save(f'out/{SH}-ground.webp',quality=82,method=6)
json.dump(dict(k=k),open(f'out/{SH}.g.json','w')); print('ground k',k)
