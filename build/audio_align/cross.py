import json,glob,os,statistics as S
from post import fix
def T(n,i,c):
    f=f'out/{n}/{i}_{c}.json'
    if not os.path.exists(f): return None
    r=json.load(open(f));return fix(r) if 'v' in r else None
def scan():
    out={n:{} for n in 'HSG'};N={n:0 for n in 'HSG'}
    for f in glob.glob('out/H/*.json'):
        i,c=f.split('/')[-1][:-5].split('_');a={n:T(n,i,c) for n in 'HSG'}
        for n in 'HSG':
            if a[n] is None: out[n][f'{i}_{c}']='fail'
        L=[n for n in 'HSG' if a[n]]
        if len(L)<2: continue
        k=[v for v in range(len(a[L[0]])) if all(a[n][v] for n in L)];D={n:[a[n][y][0]-a[n][x][0] for x,y in zip(k,k[1:])] for n in L}
        if not k[1:]: continue
        Q={n:S.median(D[n]) or 1 for n in L};R={}
        # each reader's own pace against the others, verse by verse
        pair={}
        for x in L:
            for y in L:
                if x<y: m=S.median(p/q for p,q in zip(D[x],D[y]) if q>0 and p>0);pair[x,y]=[abs(p-m*q)>max(2.2,.4*m*q) for p,q in zip(D[x],D[y])]
        for j,v in enumerate(k[1:]):
            for n in L:
                N[n]+=1;o=[pair[min(n,z),max(n,z)][j] for z in L if z!=n]
                if all(o): out[n].setdefault(f'{i}_{c}',[]).append(v) if out[n].get(f'{i}_{c}')!='fail' else 0
    return out,N
if __name__=='__main__':
    o,N=scan()
    for n in 'HSG':
        fl=[k for k,v in o[n].items() if v=='fail'];od={k:v for k,v in o[n].items() if v!='fail'};print(n,'verses',N[n],'failed',fl,'| odd verses',sum(map(len,od.values())),'in',list(od)[:30]);open(f'todo_{n}','w').write(' '.join(fl+list(od)))
