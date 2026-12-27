#!/usr/bin/env python3
"""How each Filipino Bible in the app spells the names of people and places, into data/names-tl1.json: {version: {spelling: "English name"}}, lower case.
Taken from the texts themselves: the capitalised word that stands in the same verses as the English name (BSB), and looks like it. Doubtful ones are left out.
  python3 tools/books/names_build.py [report]"""
import sys,re,json,os,collections,difflib,unicodedata
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
W=re.compile(r"[^\W\d_]+(?:[-'’ʼ][^\W\d_]+)*")
def toks(t):
    o=set()
    for m in W.finditer(t):
        w=re.sub(r"['’ʼ](s|y|t|ng)$",'',m[0]); w=re.sub(r"['’ʼ]$",'',w)
        if w[:1].isupper(): o.add(w)
        for x in w.split('-'):
            if '-' in w and x[:1].isupper() and len(x)>3: o.add(x)
    return o
def load(v): return {(b,int(c),i+1):toks(t or '') for b in range(66) for c,l in json.load(open(f'{R}data/{v}/{b}.json')).items() for i,t in enumerate(l)}
F=json.load(open(R+'data/fact.json')); E=load('bsb'); names=set()
for k in ('p','pl'):
    for x in F[k]:
        n=re.sub(r'\s*\(.*','',x[0]).strip()
        for y in [n]+[z for q in x if isinstance(q,str) and len(q)<40 for z in re.sub(r'[()|,]',' ',q).split()]:
            if re.fullmatch(r"[A-Z][a-z’'-]{2,}",y): names.add(y)
low=collections.Counter(w for b in range(66) for l in json.load(open(f'{R}data/bsb/{b}.json')).values() for t in l for w in re.findall(r'\b[a-z]{3,}',t or ''))
names-={'Milcom','King','Baal-gad'} # its nearest word in the Hiligaynon text is Molec
at=collections.defaultdict(set)
for r,T in E.items():
    for t in T:
        if t in names: at[t].add(r)
def sk(w): # the sound of a name, loosely
    w=unicodedata.normalize('NFD',w.lower()); w=re.sub(r'[^a-z]','',w)
    for a,b in (('ph','p'),('f','p'),('th','t'),('ch','k'),('sh','s'),('ck','k'),('c','k'),('q','k'),('x','ks'),('j','h'),('v','b'),('z','s'),('w','u'),('y','i')): w=w.replace(a,b)
    return re.sub(r'(.)\1+',r'\1',w)
def near(a,b): return difflib.SequenceMatcher(None,sk(a),sk(b)).ratio()
out={};rep=[]
for v in ('asd','adb','ceb','ilo','hil'):
    V=load(v);cnt=collections.Counter(t for T in V.values() for t in T);M={};got=0
    for n in sorted(at):
        S=at[n];c=collections.Counter()
        for r in S: c.update(V.get(r,()))
        best=[]
        for t,k in c.items():
            d=2*k/(len(S)+cnt[t]);s=near(n,t)
            if low[n.lower()]>2:
                if s>=.6 and d>=.5: best.append((d+s,d,s,t,k))
                continue
            if t!=n and t in names and not (d>=.5 and s>=.8): continue
            if sk(n)[:1]!=sk(t)[:1] and not (len(S)>=3 and d>=.6): continue # Mered is not Jered
            if (len(S)>=20 and d>=.75) or (len(S)>=3 and d>=.75 and s>=.3) or (s>=(.62 if len(S)<3 else .6) and d>=.3) or (s>=.8 and d>=.1): best.append((d+s,d,s,t,k))
        best.sort(reverse=True)
        if not best: rep.append((v,n,len(S),'none',[t for t,_ in c.most_common(3)])); continue
        got+=1
        for q in best[:2]:
            t=q[3].lower()
            if q is not best[0] and not (q[2]>=.8 and q[1]>=.3): continue
            if t==n.lower(): continue
            if t in M and M[t][0]>=q[0]: continue
            M[t]=(q[0],n,q[1],q[2],len(S))
    out[v.upper()]={t:M[t][1] for t in sorted(M)}
    print(v,'English names',len(at),'found',got,'spelled otherwise',len(M))
    rep+=[(v,x[1],x[4],'%.2f %.2f'%(x[2],x[3]),t) for t,x in M.items()]
json.dump(out,open(R+'data/names-tl1.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'));print(os.path.getsize(R+'data/names-tl1.json'))
if len(sys.argv)>1: json.dump(rep,open('/tmp/names.json','w'),ensure_ascii=False)
