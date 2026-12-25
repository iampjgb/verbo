"""Where the animals and people stand, with the light baked for that spot; plus the room list for the deck map."""
import numpy as np,json,sys
SH=sys.argv[1]; R=json.load(open(f'out/{SH}.rooms.json')); z=np.load(f'out/{SH}.npz'); meta=json.load(open(f'out/{SH}.meta.json')); L=np.load(f'out/{SH}.light.npz'); E=np.maximum(L['E'],0); P=z['P']; nav=json.load(open(f'out/{SH}.nav.json'))
F=R['F'];AIS=R['AIS'];r=np.random.default_rng(12)
FV={}
for d in range(3):
    ix=np.concatenate([np.arange(q['v0'],q['v1']) for q in meta if q['grp']==f'd{d+1}' and q['part'] in('decks','pens') and q['mat'] in('planks','straw')]); ix=ix[(P[ix,2]>F[d]-.02)&(P[ix,2]<F[d]+.4)]; FV[d]=(P[ix],E[ix]@np.array([.3,.55,.15]))
def light(d,x,y): p,e=FV[d]; dd=np.hypot(p[:,0]-x,p[:,1]-y); i=np.argsort(dd)[:14]; return float(np.average(e[i],weights=1/(dd[i]+.15)))
LM=[1.15*float(np.percentile(FV[d][1],60)) for d in range(3)]; print('min',LM)
out={}; box=[[],[],[]]
def put(n,d,x,y,yaw,sc=1,z0=.06,ob=.5):
    out.setdefault(n,[]).append([round(float(v),3) for v in (x,y,F[d]+z0,yaw,sc,min(max(light(d,x,y),LM[d]),6),d)])
    if ob: box[d].append([round(float(v),2) for v in(x-ob,y-ob,x+ob,y+ob)])
stalls=[q for q in R['rooms'] if q[0]==0 and q[4]-q[3]>8]; stalls.sort(key=lambda q:abs((q[3]+q[4])/2-14)+(q[2]>0)*2)
pens=[q for q in R['rooms'] if q[5]=='pen']; pens.sort(key=lambda q:abs((q[3]+q[4])/2)+(q[2]<0)*1)
# lower deck: the large ones. Clean kinds come in seven pairs, the others in one pair (7:2)
plan=['ox','elephant','camel','ox','lion','donkey','ox','ox']
q2=0
for t,q in zip(plan,stalls):
    a,b,s,bk=q[3],q[4],q[2],q[6]; ym=AIS+(1.55 if t!='elephant' else 2.4); yM=min(bk-(2.4 if t!='elephant' else 1.9),8); mid=(ym+yM)/2
    face=lambda j:-s*np.pi/2+j
    if t=='ox':
        k=4 if q2<3 else 0; q2+=1
        for i in range(k): put('ox',0,a+1.6+i*(b-a-3.2)/max(k-1,1)+r.uniform(-.2,.2),s*(mid+(.55 if i%2 else -.35)),face(r.uniform(-.75,.75)),(1,.93)[i%2],ob=.62)
    elif t=='elephant': put(t,0,a+2.7,s*(mid+.1),face(.75*s),1,ob=1.05); put(t,0,b-2.6,s*(mid+.5),face(-.6*s),.88,ob=.95)
    elif t=='lion': put('lion',0,a+3.0,s*mid,face(.5),1); put('lioness',0,b-3.0,s*(mid+.5),face(-.9),1)
    else: put(t,0,a+2.6,s*(mid-.2),face(.55),1,ob=.62); put(t,0,b-3.0,s*(mid+.6),face(-.5),.94,ob=.62)
put('ox',0,1.6,-1.7,2.75,1,0,.62); put('ox',0,4.4,-1.2,3.0,.93,0,.62)
# middle deck: the small ones, near the door
for q,(x,y,t) in {'a':(-1.9,.9,1.9),'b':(-.5,1.7,2.6)}.items(): put('sheep',1,x,y,t,(1,.93)[q=='b'],0,.36)
put('goat',1,1.9,1.3,.9,1,0,.36)
seq=[('sheep',4),('goat',3),('sheep',4),('deer',4),('goat',5),('sheep',4),('deer',5),('goat',5),('deer',5)]
for (t,n),q in zip(seq,pens):
    a,b,s,bk=q[3],q[4],q[2],q[6]
    cells=[(a+.95+i*1.32,AIS+1.95+j*1.35) for j in range(4) for i in range(3) if AIS+1.95+j*1.35<bk-2.1 and not(i==2 and j>2)]; 
    if len(cells)<n: cells+= [(a+1.6+i*1.3,AIS+2.6) for i in range(n)]
    st=np.linspace(0,len(cells)-1,n).round().astype(int)
    for i,c in enumerate(st):
        x,y=cells[c]; m=t if t!='deer' else ('stag' if len(out.get('stag',[]))<7 and (i%2==0 or len(out.get('doe',[]))>=7) else 'doe')
        put(m,1,x+r.uniform(-.12,.12),s*(y+r.uniform(-.12,.12)),-s*np.pi/2+r.uniform(-1.1,1.1),r.uniform(.9,1.02),ob=.36)
# birds in the cages: seven pairs of doves, one pair of ravens beside the window
birds=[q for q in R['rooms'] if q[5]=='birds']; birds.sort(key=lambda q:abs((q[3]+q[4])/2+16)); n=0
for q in birds:
    a,b,s,bk=q[3],q[4],q[2],q[6]-.25
    for i in range(3):
        for k in(1,2):
            if n<14: put('dove',2,a+.35+i*1.3+.6+r.uniform(-.25,.25),s*(bk-.5+r.uniform(-.1,.1)),-s*np.pi/2+r.uniform(-1,1),1.25,.25+k*.72+.05,0); n+=1
op=[q for q in R['rooms'] if q[5]=='open'][0]; bk=op[6]
put('raven',2,28.25,-bk+.45,1.2,1.35,.95,0); put('raven',2,28.55,-bk+.55,-.6,1.35,.95,0)
# the eight people
put('noah',2,31.2,-bk+1.65,-np.pi/2+.35,1,0,.3); put('wife',2,-24.6,-(AIS+1.5),1.9,1,.02,.3)
put('son',2,-29.0,AIS+1.7,-2.2,1,.02,.3); put('wife2',2,-28.0,AIS+1.5,-.6,1,.02,.3)
s0=stalls[0]; put('son',0,s0[3]+1.2,s0[2]*(AIS-.9),s0[2]*np.pi/2-.4,1,0,.3)
p0=pens[0]; put('wife2',1,p0[3]+.8,p0[2]*(AIS-.8),p0[2]*np.pi/2-.3,1,0,.3)
p1=pens[1]; put('son',1,p1[3]+3.6,p1[2]*(AIS-.8),p1[2]*np.pi/2+.4,1,0,.3); put('wife',0,-11.8,2.2,.2,1,0,.3)
rooms=[[] for _ in range(3)]
for d,k,s,a,b,t,bk in R['rooms']: rooms[int(d)].append([round(a,1),round(b,1),int(s),{'stall':'s','pen':'p','jars':'f','sacks':'f','grain':'f','hay':'h','cages':'c','birds':'b','fam':'m','open':'w'}[t]])
# the plain figures that stood outside, to be replaced
v=np.concatenate([P[q['v0']:q['v1']] for q in meta if q['part']=='scale']); pts=[]
for p in v:
    for c in pts:
        if np.hypot(*(c[0]-p[:2]))<1.0: c[1].append(p); break
    else: pts.append([p[:2].copy(),[p]])
ext=[[round(float(x),2) for x in np.mean(c[1],0)[:2]]+[round(float(np.min(c[1],0)[2]),2)] for c in pts if len(c[1])>20]
json.dump(dict(rooms=rooms,put=out,box=box,ext=ext),open(f'out/{SH}.more.json','w'),separators=(',',':'))
print(SH,{k:len(v) for k,v in out.items()},'ext',ext); import os; print(os.path.getsize(f'out/{SH}.more.json'))
