from win import *
import multiprocessing as mp
def one(job):
    global A,B
    i,ch,n=job;out=f'out/{n}/{i}_{ch}.json'
    while os.path.exists('PAUSE'): time.sleep(3)
    if os.path.exists(out): return
    try: A
    except NameError: A=Al(**K);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90)
    t=time.time();p=get(i,ch,n);t1=time.time()
    try:
        x=load(p);vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];S=start(A,x,V);W=sum(V,[]);R={'dur':round(len(x)/SR,2),'open':[[round(float(q),2) for q in s[:3]] for s in S[:2]]}
        t0=max(0.,S[0][2]-.12);r=pieces(A,B,x,W,t0)
        if r is None: r=pieces(B,B,x,W,t0);R['wide']=1
        if r is None: R['fail']=1
        else:
            P=pauses(x,.08);sg=[q[3] for q in r];k=0;v_=[]
            for v in V:
                if not v: v_.append(None);continue
                a=r[k][1];e=[q for q in P if q[0]-.05<=a<=q[1]+.25 ] ;q=max(e,key=lambda q:q[1]-q[0]) if e else None
                c=q[1] if q and abs(q[1]-a)<=.3 else a   # the sound starts where the quiet ends
                pb=round(q[1]-q[0],2) if q else 0
                z=r[k:k+len(v)];st=max((w[2]-w[1])-(.16+.085*len(w[0].split('(')[0])) for w in z)
                R.setdefault('w',[]).append([round(float(w[1]),2) for w in z])
                v_.append([round(float(c),2),round(float(z[-1][2]),2),round(sum(sg[k:k+5])/len(sg[k:k+5]),1),round(sum(sg[k:k+len(v)])/len(v),1),round(st,2),float(pb)]);k+=len(v)
            R['v']=v_;R['p']=[[round(float(q[0]),2),round(float(q[1]),2)] for q in P if q[1]-q[0]>=.12]
    except Exception as e: R={'err':repr(e)[:200]}
    R['t']=[round(t1-t,1),round(time.time()-t1,1)]
    json.dump(R,open(out+'.tmp','w'),default=float);os.rename(out+'.tmp',out)
    try: os.remove(p)
    except OSError: pass
if __name__=='__main__':
    n=sys.argv[1];os.makedirs(f'out/{n}',exist_ok=True);J=[]
    for i in range(66):
        for ch,vs in json.load(open(DB+f'bsb/{i}.json')).items(): J.append((sum(map(len,vs)),(i,ch,n)))
    J=[j for _,j in sorted(J,key=lambda q:-q[0]) if not os.path.exists(f'out/{n}/{j[0]}_{j[1]}.json')]
    if len(sys.argv)>2: J=J[::int(sys.argv[2])]
    with mp.Pool(2) as p:
        for _ in p.imap_unordered(one,J): pass
