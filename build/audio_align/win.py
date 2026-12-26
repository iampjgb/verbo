from full import *
def pieces(A,B,x,W,t0,trace=None):
    """the whole chapter in overlapping pieces of about a minute. Each piece has more sound than words; its last words are thrown away and done again by the next piece"""
    out=[];k=0;t=t0;end=len(x)/SR;rate=2.0;f=.62
    while k<len(W):
        rest=end-t;L=70.
        n=int(max(25,L*rate*f))
        last=(len(W)-k)<=n+25 or rest<L*1.15
        if last: n=len(W)-k;L=rest
        r=A.run(x[int(t*SR):int((t+L)*SR)],W[k:k+n],t) or B.run(x[int(t*SR):int((t+L)*SR)],W[k:k+n],t)
        D=A if A.d.hyp() is not None else B
        if r is None:
            if last or f<.25: return None
            f*=.7;continue
        sg=[math.log(max(s.ascore,1e-30)) for s in D.d.seg() if not s.word.startswith('<')]
        if last: out+=[(*r[q],sg[q]) for q in range(n)];break
        keep=max(8,n-14)
        # the tail of what is kept has to fit, otherwise the piece held fewer words than thought
        tail=sum(sg[max(0,keep-12):keep])/12;st=sum((q[2]-q[1])-(.16+.085*len(q[0].split('(')[0])) for q in r[max(0,keep-12):keep])
        if (tail<-58 or st>6) and f>.25: f*=.7;continue
        out+=[(*r[q],sg[q]) for q in range(keep)]
        rate=.5*rate+.5*keep/max(5,(r[keep][1]-t));rate=min(3.2,max(1.,rate));k+=keep;t=max(t,r[keep][1]-.06);f=min(.62,f*1.25)
    return out
K=dict(beam=1e-42,pbeam=1e-42,wbeam=1e-26,topn=2)
if __name__=='__main__':
    A=Al(**K);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90);F=Al()
    for i,ch in ((1,'37'),(15,'12'),(18,'107'),(19,'15'),(42,'3'),(0,'5'),(3,'7'),(57,'11')):
        vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];W=sum(V,[]);x=load(get(i,ch,'H'));t0=start(A,x,V)[0][2]-.12
        t=time.time();r=pieces(A,B,x,W,t0);t1=time.time();q=F.run(x[int(t0*SR):],W,t0);t2=time.time()
        vi=[];c=0
        for v in V: vi.append(c);c+=len(v)
        d=sorted(((abs(r[k][1]-q[k][1])),j+1,r[k][1],q[k][1],round(r[k][3])) for j,k in enumerate(vi)) if r and q else None
        print(BK[i],ch,round(len(x)/SR),'pieces',round(t1-t,1),'whole',round(t2-t1,1),'verses differing >.3:',d and [z for z in d if z[0]>.3][-4:],flush=True)
