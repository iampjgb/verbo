"""the same chapters, quicker: the words up to the hole are fitted once more; the verses after it start where part.py found them"""
import ast,bisect
from win import *
from repair import build
import multiprocessing as mp
def job(j):
    n,k,at,S=j;i,ch=k.split('_');i=int(i);B=Al(beam=1e-90,wbeam=1e-70,pbeam=1e-90);p=get(i,ch,n);x=load(p);os.remove(p);end=len(x)/SR
    vs=json.load(open(DB+f'bsb/{i}.json'))[ch];V=[words(v) for v in vs];W=sum(V,[]);t0=max(0,start(Al(**K),x,V)[0][2]-.12);tr=[];r=pieces(B,B,x,W,t0,tr);c,t,out=tr[0]
    U=[];q=0
    for v in V:
        if q+len(v)>c: break
        U.append(v);q+=len(v)
    R=build(x,U,out[:q]);st=[z[0] if z else None for z in R['v']]+[None]*(len(V)-len(U));fit=[z[2] if z else None for z in R['v']]
    while fit and fit[-1] is not None and fit[-1]<-52: st[len(fit)-1]=None;fit.pop()   # the last ones before the hole may already be wrong
    last=max(z for z in st if z is not None);cand=[(v,z) for v,f,z in S if f>-48 and z>last and v>len(fit)]
    # the longest run of verses whose starts go up
    best=[];
    for v,z in cand:
        m=max((b for b in best if b[-1][1]<z),key=len,default=[]);best.append(m+[(v,z)])
    run=max(best,key=len) if best else []
    for v,z in run: st[v-1]=z
    # not found: between two found verses it was read if there is time for it, else it was left out
    rate=[(len(sum(V[a:b],[])))/(st[b]-st[a]) for a,b in zip(range(len(V)),range(1,len(V))) if st[a] is not None and st[b] is not None and st[b]-st[a]>2];rate=sorted(rate)[len(rate)//2]
    P=[z[1] for z in pauses(x,.3)];skip=[];gu=[];v=0
    while v<len(V):
        if st[v] is not None or not V[v]: v+=1;continue
        a=v-1
        while a>=0 and st[a] is None: a-=1
        b=v
        while b<len(V) and st[b] is None: b+=1
        T=st[b] if b<len(V) else end;room=(T-st[a])*rate-len(V[a]);need=[len(V[q]) for q in range(v,b)]
        if room<.55*sum(need):
            skip+=list(range(v+1,b+1))
        else:
            z=st[a];tot=len(V[a])+sum(need);acc=len(V[a])
            for q in range(v,b): g=st[a]+(T-st[a])*acc/tot;near=min(P,key=lambda y:abs(y-g));st[q]=near if abs(near-g)<2 and near>z+.5 else g;z=st[q];acc+=len(V[q]);gu.append(q+1)
        v=b
        while v<len(V) and v+1 in skip: v+=1
    d=json.load(open(f'out/{n}/{k}.json'));json.dump(dict(dur=d['dur'],open=d.get('open'),starts=[None if z is None else round(float(z),2) for z in st],skip=skip,guess=gu,fixed=['join']),open(f'out/{n}/{k}.json','w'))
    return k,BK[i]+' '+ch,'found',len(U),'+',len(run),'of',len(V),'not read',skip,'estimated',gu
if __name__=='__main__':
    J=[]
    for l in open('part.log'):
        if l.startswith("('"):
            t=ast.literal_eval(l)
            if len(t)>3:
                n='S' if t[0]=='29_2' else 'G'
                if t[0]!='13_16' and not {'v','starts'}&set(json.load(open(f'out/{n}/{t[0]}.json'))): J.append((n,t[0],0,t[3]))
    with mp.Pool(2) as p:
        for r in p.imap_unordered(job,J): print(r,flush=True)
