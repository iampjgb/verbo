import sys; sys.path.insert(0,'/tmp/fix')
from lk import *
import difflib,unicodedata
ver=sys.argv[1]; src=sys.argv[2]
B=[json.load(open(f'{src}/{i}.json')) for i in range(66)]
W=re.compile(f"[{L}]+(?:-[{L}]+)*")
low=collections.Counter(); 
def nrm(s):
    s=unicodedata.normalize('NFD',s.lower()); s=''.join(ch for ch in s if ch.isalpha())
    for a,b in (('ph','p'),('f','p'),('th','t'),('ch','k'),('c','k'),('q','k'),('x','ks'),('j','h'),('v','b'),('z','s'),('y','i'),('w','u'),('sh','s')): s=s.replace(a,b)
    return re.sub(r'(.)\1','\\1',s)
occ=collections.defaultdict(collections.Counter); n=collections.Counter(); df=collections.Counter()
for b in range(66):
    for c,vs in B[b].items():
        for i,tx in enumerate(vs,1):
            tx=str(tx); caps=set()
            for w in W.findall(tx):
                if w[0].isupper(): caps.add(w)
                else: low[w]+=1
            for w in caps: df[w]+=1
            for tg in set(x for x in V.get(f'{b}.{c}',{}).get(str(i),'').split() if x[0] in 'pl'):
                if tg in('p995','p1217') or not tx.strip(): continue
                n[tg]+=1
                for w in caps: occ[tg][w]+=1
M={}; miss=[]
for tg,k in n.items():
    base=[x for x in names(tg)]; 
    if not base: continue
    best=None
    for w,k2 in occ[tg].items():
        if len(w)<3: continue
        if low[w.lower()]>df[w] and w not in base: continue
        r=max(difflib.SequenceMatcher(None,nrm(w),nrm(x)).ratio() for x in base)
        sc=r+0.5*k2/k+0.25*k2/df[w]
        if (r>=.62 or (k>=4 and k2/k>.6 and k2/df[w]>.5 and r>=.4)) and (best is None or sc>best[0]): best=(sc,w,r,k2)
    if best: M[tg]=best[1]
    else: miss.append((k,names(tg)[0],tg))
hit=tot=0
for b in range(66):
    for c,vs in B[b].items():
        for i,tx in enumerate(vs,1):
            for tg in set(x for x in V.get(f'{b}.{c}',{}).get(str(i),'').split() if x[0] in 'pl'):
                if tg in('p995','p1217') or not str(tx).strip(): continue
                tot+=1; hit+= tg in M and re.search(f'(?<![{L}]){re.escape(M[tg])}(?![{L}])',str(tx)) is not None
print(ver,'entities',len(M),'of',len(n),'tagged mentions found',hit,'of',tot,round(hit/tot,3))
for q in ('p1319','p2371','p1789','p2094','p2304','p2274','p1736','p1661','p1712','p810','p671','l647','l370','p57','p1524','p1401'): print(names(q)[:1],M.get(q),end='; ')

MAN={'p2304':['Pedro','Simon Pedro','Cefas'],'p1662':['Juan'],'p1921':['Marcos','Juan'],'p1390':['Santiago'],'p1391':['Santiago'],'p1392':['Santiago'],'p2342':['Pilato'],'p1524':['Jeremias'],'p2274':['Pablo','Saulo'],'p1576':[],'l1103':['Silo'],'p1744':['Judas'],'l894':['Timugan'],'l870':['Sion'],'l668':['Juda'],'l669':['Juda']}
N={}
for tg in n:
    c=[M[tg]] if tg in M else []
    # a second form for people with two names (Abram, Sarai, Saul)
    for x in names(tg)[1:]:
        b2=max(((difflib.SequenceMatcher(None,nrm(w),nrm(x)).ratio(),w) for w in occ[tg] if len(w)>2 and low[w.lower()]<=df[w]),default=(0,''))
        if b2[0]>=.8: c.append(b2[1])
    c=MAN.get(tg,c); c=[x for x in dict.fromkeys(c)]
    if c: N[tg]=c
hit=0
for b in range(66):
    for c,vs in B[b].items():
        for i,tx in enumerate(vs,1):
            for tg in set(x for x in V.get(f'{b}.{c}',{}).get(str(i),'').split() if x[0] in 'pl'):
                if tg in('p995','p1217') or not str(tx).strip(): continue
                hit+= tg in N and any(re.search(f'(?<![{L}]){re.escape(w)}(?![{L}])',str(tx)) for w in N[tg])
print('with extras',hit,round(hit/tot,3)); json.dump(N,open(f'/tmp/fix/tln_{ver}.json','w'),ensure_ascii=False)
low_r=sorted(((max(difflib.SequenceMatcher(None,nrm(N[t][0]),nrm(x)).ratio() for x in names(t)),n[t],names(t)[0],N[t][0]) for t in N if t not in MAN))
print('weakest',low_r[:90])
import random; random.seed(3); print(); print([(names(t)[0],M[t]) for t in random.sample(sorted(M),60)]); miss.sort(reverse=True); print('MISS',miss[:40])
json.dump(M,open(f'/tmp/fix/tl_{ver}.json','w'),ensure_ascii=False)
