import numpy as np,json,struct,sys
OUT=sys.argv[1] if len(sys.argv)>1 else 'life'
NM=['sheep','goat','ox','donkey','camel','elephant','lion','lioness','stag','doe','dove','raven','dovefly','noah','walker','arm','foot','son','wife','wife2','praise']
if OUT=='folk':NM=['strike','ward','grab','carry','cower','point']
if OUT=='marks':NM=['liberty','rizal','angel']
buf=bytearray();bv=[];ac=[];me=[];no=[]
def acc(a,ct,ty,tg,norm=False,mm=False):
    while len(buf)%4: buf.append(0)
    bv.append(dict(buffer=0,byteOffset=len(buf),byteLength=a.nbytes,target=tg)); buf.extend(a.tobytes()); d=dict(bufferView=len(bv)-1,componentType=ct,count=len(a) if ty!='SCALAR' else a.size,type=ty)
    if norm:d['normalized']=True
    if mm:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
    ac.append(d);return len(ac)-1
for n in NM:
    z=np.load(f'out/life/{n}.npz'); sw=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],-1).astype('f4')
    c=(np.concatenate([np.sqrt(np.clip(z['c'],0,1)),np.ones((len(z['c']),1))],1)*255+.5).astype('u1')
    me.append(dict(name=n,primitives=[dict(attributes=dict(POSITION=acc(sw(z['v']),5126,'VEC3',34962,mm=True),NORMAL=acc(sw(z['n']),5126,'VEC3',34962),COLOR_0=acc(c,5121,'VEC4',34962,True)),indices=acc(z['t'].astype('u4').ravel(),5125,'SCALAR',34963),material=0)])); no.append(dict(name=n,mesh=len(me)-1))
g=dict(asset=dict(version='2.0',generator='Verbo ark build'),scene=0,scenes=[dict(nodes=list(range(len(no))))],nodes=no,meshes=me,materials=[dict(name='life')],accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(buf))])
j=json.dumps(g,separators=(',',':')).encode(); j+=b' '*(-len(j)%4); buf+=b'\0'*(-len(buf)%4)
open(f'out/{OUT}.raw.glb','wb').write(struct.pack('<4sII',b'glTF',2,12+8+len(j)+8+len(buf))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
