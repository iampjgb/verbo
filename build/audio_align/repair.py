from run import *
from post import iter_w
def need(r):
    if 'v' not in r: return True
    q=[v for v in r['v'] if v];return sum(v[2]<-58 for v in q)>=2 or any(v[2]<-66 for v in q) or any(b[0]<=a[0] for a,b in zip(q,q[1:]))
def build(x,V,r):
    P=pauses(x,.08);k=0;v_=[];w_=[]
    for v in V:
        if not v: v_.append(None);continue
        a=r[k][1];e=[q for q in P if q[0]-.05<=a<=q[1]+.25];q=max(e,key=lambda q:q[1]-q[0]) if e else None;c=q[1] if q and abs(q[1]-a)<=.3 else a
        z=r[k:k+len(v)];sg=[s[3] for s in z];st=max((w[2]-w[1])-(.16+.085*len(w[0].split('(')[0])) for w in z)
        v_.append([round(float(c),2),round(float(z[-1][2]),2),round(sum(sg[:5])/len(sg[:5]),1),round(sum(sg)/len(sg),1),round(st,2),round(float(q[1]-q[0]),2) if q else 0]);w_.append([round(float(w[1]),2) for w in z]);k+=len(v)
    return dict(v=v_,w=w_,p=[[round(float(q[0]),2),round(float(q[1]),2)] for q in P if q[1]-q[0]>=.12])
def redo(job):
    i,ch,n=job;f=f'out/{n}/{i}_{ch}.json';old=json.load(open(f));p=get(i,ch,n);x=load(p);vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];W=sum(V,[])
    A=Al(**K);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90)
    S=start(A,x,V);T=[S[0][2]] if S and S[0][0]>-55 else []
    if not T: T=[float(q[1]) for q in pauses(x[:SR*12],.5) if 3<=q[1]<=(14 if i==18 else 7.5)][:3] or ([S[0][2]] if S else [4.])
    best=None;lim=len(x)/SR
    def rate(r): sg=[max(-69.,s[3]) for s in r];return sum(sg)/len(sg)-sum(max(0,(q[2]-q[1])-1.4) for q in r)/len(r)*25
    # what may be left unread: Selah, and the music note at the end of Habakkuk 3
    X=[(V,'')]
    if any('selah' in v for v in V): X=[([[w for w in v if w!='selah'] for v in V],'no selah'),(V,'')]
    if i==34 and ch=='3': X.append((V[:-1]+[words(vs[-1].split('For the choir')[0])],'no note'))
    def go(V2,t0):
        W=sum(V2,[])
        yield 'pieces',pieces(A,B,x,W,t0)
        yield 'wide pieces',pieces(B,B,x,W,t0)
        if lim<480: yield 'wide',whole(B,x,W,t0)
    for V2,lab in X:
        for t in T:
            for nm,r in go(V2,max(0,t-.12)):
                if r:
                    s=rate(r)
                    if best is None or s>best[0]+.05: best=(s,r,(nm+' '+lab).strip(),t,V2)
                    if s>-40: break
    if best is None:   # the end may be read differently: leave out more and more of the last verse
        for c in (1,2,3,5,8):
            V2=V[:-1]+[V[-1][:-c] or V[-1][:1]];r=pieces(B,B,x,sum(V2,[]),max(0,T[0]-.12))
            if r: best=(rate(r),r,f'last {c} words left out',T[0],V2);break
    if best:
        R=build(x,best[4],best[1]);R.update(dur=old['dur'],open=old.get('open'),fixed=[best[2],round(best[3],2),round(best[0],1)])
        if need(R): R['weak']=1
        if 'v' in old:
            a=sum(max(-69,q[3]) for q in old['v'] if q)/len(V);b=sum(max(-69,q[3]) for q in R['v'] if q)/len(V)
            if b<=a+.05: old['weak']=1;R=old;R['fixed']=['kept']
        json.dump(R,open(f+'.tmp','w'),default=float);os.rename(f+'.tmp',f)
    try: os.remove(p)
    except OSError: pass
    return f'{BK[i]} {ch}',best and (best[2],round(best[3],2),round(best[0],1)),sum(1 for q in (json.load(open(f)).get('v') or []) if q and q[2]<-58)
def whole(D,x,W,t0):
    r=D.run(x[int(t0*SR):],W,t0)
    return r and [(*q,s) for q,s in zip(r,[math.log(max(s.ascore,1e-30)) for s in D.d.seg() if not s.word.startswith('<')])]
if __name__=='__main__':
    n=sys.argv[1];J=[]
    for f in sorted(glob.glob(f'out/{n}/*.json')):
        r=json.load(open(f));i,ch=f.split('/')[-1][:-5].split('_')
        if (f'{i}_{ch}' in sys.argv[2:]) if len(sys.argv)>2 else (need(r) and 'weak' not in r): J.append((int(i),ch,n))
    print(n,'to redo',len(J),flush=True)
    if len(sys.argv)>2: J=[j for j in J if (C3:=f'{j[0]}_{j[1]}') in sys.argv[2:]]
    with mp.Pool(2) as p:
        for r in p.imap_unordered(redo,J): print(r,flush=True)
