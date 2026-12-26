"""chapters where the reader left out some verses: fit the words that are there, and say which verses are not read"""
import sys,ast
from win import *
from repair import build
import multiprocessing as mp
def job(j):
    n,k,at,S=j;i,ch=k.split('_');i=int(i);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90);p=get(i,ch,n);x=load(p);os.remove(p)
    vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];t0=max(0,start(Al(**K),x,V)[0][2]-.12);best=None
    good=[v for v,f,t in S if f>-48];C=[]
    for a in (at,at-1,at+1):                 # last verse read in full before the hole
        for b in [v for v in good if v>a+1][:2]: C.append((a,b,0))
    for a,b,_ in C:
        for keep in (0,6,12):                 # part of the next verse may have been read
            H=V[:a]+[V[a][:keep]] ;U=H+[[] for _ in range(a+1,b-1)]+V[b-1:]
            if len(U)!=len(V): continue
            tr=[];r=pieces(B,B,x,sum(U,[]),t0,tr)
            if not r:   # a second hole further on: leave it to a later pass
                continue
            s=sum(max(-69,q[3]) for q in r)/len(r)
            if best is None or s>best[0]: best=(s,r,U,[v+1 for v in range(len(V)) if V[v] and not U[v]],a,b,keep)
            if s>-38: break
        if best and best[0]>-38: break
    if not best: return k,BK[i]+' '+ch,'no fit'
    r=json.load(open(f'out/{n}/{k}.json'));R=build(x,best[2],best[1]);R.update(dur=r['dur'],open=r.get('open'),skip=best[3],fixed=['gap',round(best[0],1)]);json.dump(R,open(f'out/{n}/{k}.json','w'),default=float)
    return k,BK[i]+' '+ch,round(best[0],1),'not read:',best[3],'part of',best[4]+1,best[6]
if __name__=='__main__':
    J=[]
    for l in open('part.log'):
        if not l.startswith("('"): continue
        t=ast.literal_eval(l)
        if len(t)<4: continue
        n='S' if t[0]=='29_2' else 'G';J.append((n,t[0],int(re.search(r'verse (\d+)',t[2])[1])-1,t[3]))
    J=[j for j in J if 'v' not in json.load(open(f'out/{j[0]}/{j[1]}.json'))]
    with mp.Pool(2) as p:
        for r in p.imap_unordered(job,J): print(r,flush=True)
