# data/words/roots.json: Strong's derivations as numbers; data/words/en.json, data/words/orig.json: every word with its count in each book
import json,re,os
from collections import Counter,defaultdict
R=os.environ.get('V3','/home/claude/v3')+'/'; HB=os.path.dirname(os.path.abspath(__file__))+'/'
def load(f):
    t=open(HB+f,encoding='utf8').read(); i=t.index('{',t.index('var ')); return json.loads(t[i:t.rindex('}')+1])
SH=load('sh.js'); SG=load('sg.js'); par={}
for L,D in (('H',SH),('G',SG)):
    for k,v in D.items():
        d=v.get('derivation','') or ''; n=int(k[1:])
        if re.match(r'\s*(a|or [^;]*; a|apparently a|probably a) (primitive|primary) ',d): continue
        for cl in re.split(r';| also | as if | compare ',d):
            ids=[(a,int(b)) for a,b in re.findall(r'\b([HG])(\d{1,5})\b',cl) if not (a==L and int(b)==n)]
            if ids and re.search(r'from|feminine|masculine|form|variation|variant|same|participle|plural|contract|comp|deriv|dimin|denom|alternate|patron|patrial|gentil|for |of |equivalent|corresp|collateral',cl):
                par[f'{L}{n}']=[f'{a}{b}' for a,b in dict.fromkeys(ids)][:3]; break
# the main parent comes first: a noun, verb or adjective before 'from', 'not' and the like; in Greek compounds the last part carries the word
LX={L:json.load(open(R+f'data/lex/{L}.json',encoding='utf8')) for L in 'HG'}
def pos(k):
    p=k[0]+k[1:].zfill(4); x=LX[k[0]].get(p) or next((LX[k[0]][q] for q in (p+'A',p+'G') if q in LX[k[0]]),None); c=(x[2] if x else '').split(':')[-1]
    return bool(re.match(r'(N|V|A(?!dv|DV))',c))
for k,v in par.items():
    if len(v)>1:
        g=[x for x in v if pos(x)] or v; m=g[-1] if k[0]=='G' else g[0]; par[k]=[m]+[x for x in v if x!=m]
cnt=defaultdict(Counter); one={}
for b in range(66):
    d=json.load(open(R+f'data/ilx/{b}.json',encoding='utf8'))
    for ref,ws in d.items():
        for w in ws:
            for m in re.findall(r'[HG]\d+',str(w[3]))[:1]:
                k=m[0]+str(int(m[1:])); cnt[k][b]+=1; one.setdefault(k,(b,ref))
BK=re.findall(r'\["([^"]+)",\d+,"[on]t"\]',open(R+'index.html',encoding='utf8').read())[:66]
enc=lambda c:','.join(f'{b}.{c[b]}' for b in sorted(c))
os.makedirs(R+'data/words',exist_ok=True)
roots={'src':"Strong's dictionaries, 1890 and 1894 (public domain), Open Scriptures",'p':{k:(' '.join(v)) for k,v in par.items()},'n':{k:sum(c.values()) for k,c in cnt.items()},'o':{k:f'{BK[one[k][0]]} {one[k][1]}' for k,c in cnt.items() if sum(c.values())==1}}
# roots.py makes data/words/roots1.json from these
if 0: # roots.py makes data/words/roots1.json from these
if 0: # roots.py makes data/words/roots1.json from these
if 0: # roots.py makes data/words/roots1.json from these
if 0: # roots.py makes data/words/roots1.json from these
if 0: json.dump(roots,open(R+'data/words/roots.json','w'),ensure_ascii=False,separators=(',',':'))
tot=sorted(cnt,key=lambda k:(-sum(cnt[k].values()),k)); json.dump({'w':[k+'|'+enc(cnt[k]) for k in tot]},open(R+'data/words/orig.json','w'),separators=(',',':'))
C=defaultdict(Counter); F=defaultdict(Counter)
def walk(x,b):
    if isinstance(x,str):
        for w in re.findall(r"[A-Za-zÀ-ɏ]+(?:-[A-Za-z]+)*(?:[’'][A-Za-z]+)?",re.sub(r'<[^>]+>',' ',x)):
            w=re.sub(r"[’']s$",'',w); C[w.lower()][b]+=1; F[w.lower()][w]+=1
    elif isinstance(x,dict): [walk(y,b) for y in x.values()]
    elif isinstance(x,(list,tuple)): [walk(y,b) for y in x]
for b in range(66): walk(json.load(open(R+f'data/bsb/{b}.json',encoding='utf8')),b)
def show(l):
    f=F[l]
    if l=='lord': return 'Lord'
    lo=f.get(l,0); cap=sum(f.values())-lo
    return l if lo>=cap*.12 and lo else f.most_common(1)[0][0]
ws=sorted(C,key=lambda w:(-sum(C[w].values()),w)); json.dump({'w':[show(w)+'|'+enc(C[w]) for w in ws],'lord':[F['lord']['LORD'],F['lord']['Lord']]},open(R+'data/words/en.json','w'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    print(len(par),len(cnt),len(ws),[w for w in [show(x) for x in ws][:60]],F['lord'].most_common(4))
    for k in ('H6718','H6719','H6720','H6679','H4685','G26','G25','G1577','H3068'): print(k,par.get(k),sum(cnt[k].values()),roots['o'].get(k))
