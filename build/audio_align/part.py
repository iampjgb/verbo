"""a chapter that won't fit to the end: how far does it get, and does the rest fit when read from later in the text or the sound?"""
import sys
from win import *
from repair import build,need
import multiprocessing as mp
def job(j):
    n,k=j;i,ch=k.split('_');i=int(i);A=Al(**K);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90)
    p=get(i,ch,n);x=load(p);os.remove(p);vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];W=sum(V,[]);t0=max(0,start(A,x,V)[0][2]-.12);tr=[];r=pieces(B,B,x,W,t0,tr)
    if r: return k,'ok now'
    c,t,out=tr[0];vi=[];q=0
    for v in V: vi.append(q);q+=len(v)
    at=max(a for a in range(len(vi)) if vi[a]<=c);end=len(x)/SR;g=[z[3] for z in out[-20:]]
    # what is left: does each later verse fit somewhere in the rest of the sound?
    S=[]
    for v in range(at,len(V)):
        U=V[v][:12];best=(-99,0)
        if len(U)<6: continue
        for P in [t]+[z[1] for z in pauses(x,.3) if z[1]>t-2]:
            if end-P<3: continue
            y=B.run(x[int(max(0,P-.1)*SR):int(min(end,P+12)*SR)],U,P)
            if y: best=max(best,(round(sum(math.log(max(s.ascore,1e-30)) for s in B.d.seg() if not s.word.startswith('<'))/len(U),1),round(float(P),1)))
        S.append((v+1,*best))
    return k,f'{BK[i]} {ch}',f'reached verse {at+1}/{len(V)} at {t:.0f}/{end:.0f}s',S
if __name__=='__main__':
    J=[(n,f.split('/')[-1][:-5]) for n in 'HSG' for f in sorted(glob.glob(f'out/{n}/*.json')) if 'v' not in json.load(open(f))]
    print(len(J),flush=True)
    with mp.Pool(2) as p:
        for r in p.imap_unordered(job,J): print(r,flush=True)
