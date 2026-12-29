from ch import *
import math
def lsum(d):
    a=[(math.log(max(s.ascore,1e-30)),s.end_frame-s.start_frame+1) for s in d.seg() if not s.word.startswith('<')]
    return sum(q[0] for q in a),sum(q[1] for q in a),len(a)
def start(A,x,V):
    """second where verse 1 begins: each pause end in the first part is tried, the best fit of the first words wins"""
    first=sum(V,[])[:16];P=pauses(x[:SR*75],.18);T=[p[1] for p in P if p[1]<min(60,len(x)/SR-4)][:26];res=[]
    if not P or P[0][0]>.05: T=[0.]+T
    for q,t in enumerate(T):
        if q>=7 and res and max(res)[0]>-50: break   # a clear start was found already
        a=max(0,t-.12);n=len(first)*.42+2.5;y=x[int(a*SR):int((a+n)*SR)];r=None
        for m in (len(first),10,6):   # fewer words when they don't fit the piece
            r=A.run(y,first[:m],a)
            if r: break
        if not r: continue
        L,F,k=lsum(A.d);first_ok=r[0][1]-t
        # words that got far longer than normal mean that something else was said
        st=sum(max(0,(q[2]-q[1])-(.16+.085*len(q[0].split('(')[0]))) for q in r[:-1])
        res.append((L/k-2.2*st/k*4,round(t,2),round(r[0][1],2),round(L/k,2),round(st,2)))
    return sorted(res,reverse=True)
if __name__=='__main__':
    A=Al()
    for i,ch in ((0,'7'),(18,'23'),(18,'3'),(18,'51'),(63,'1'),(45,'13'),(42,'3'),(19,'15'),(65,'1')):
        vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs]
        for n in 'HSG':
            x=load(get(i,ch,n));t=time.time();r=start(A,x,V);print(BK[i],ch,n,r[:3],round(time.time()-t,1),'s',flush=True)
