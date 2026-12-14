# Builds a compact search index of the built-in commentaries (Matthew Henry, Church Fathers) for Verbo's search.
import json, os, re, glob, hashlib, gzip
A='/home/claude/proto/assets'
STOP=set('the a an of and to in is it that for on with as by at be this which who whom what how my your his her our their its are was were or from not but all they them he him she we us you i me so if no shall will have has had do did does one also than then there these those into upon unto were been being would could should may might must can more most such some any each every other only own same very just thou thee thy ye hath doth'.split())
def stem(w):
    if len(w)>5: return re.sub(r'(est|er|ing|ed|es|s)$','',w)
    if len(w)>4: return re.sub(r's$','',w)
    return w
docs=[]; seen=set()
def add(b,c,v1,v2,src,by,work,paras):
    text=' '.join(paras)
    h=hashlib.md5((by+'|'+text[:300]).encode()).hexdigest()
    if h in seen: return
    seen.add(h)
    snip=re.sub(r'\s+',' ',text).strip()[:110]
    docs.append([b,c,v1,v2,src,work[:60],snip,text])
for f in sorted(glob.glob(A+'/studyc/sb*.json')):
    d=json.load(open(f))
    for key,v in d.items():
        b,c=map(int,key.split('_'))
        for sec in v.get('mh') or []:
            add(b,c,sec[0],sec[1],'mh','Matthew Henry','Concise Commentary',sec[2])
        for vk,L in (v.get('comm') or {}).items():
            cc,vv=map(int,vk.split(':'))
            for e in L: add(b,cc,vv,vv,e.get('pack') or 'x',e['by'],e.get('work',''),e.get('paras',[]))
ch=json.load(open(A+'/chapters.json'))
for c,L in ch['mhJohn'].items():
    for sec in L: add(42,int(c),sec[0],sec[1],'mh','Matthew Henry','Concise Commentary',sec[2])
for f in sorted(glob.glob(A+'/studyj/john*.json')):
    d=json.load(open(f))
    for vk,L in (d.get('comm') or {}).items():
        cc,vv=map(int,vk.split(':'))
        for e in L: add(42,cc,vv,vv,e.get('pack') or 'x',e['by'],e.get('work',''),e.get('paras',[]))
print('docs',len(docs))
inv={}
for i,dd in enumerate(docs):
    toks=set(stem(w) for w in re.findall(r"[a-z']+", dd[7].lower().replace("'","")) if len(w)>2 and w not in STOP)
    for tk in toks: inv.setdefault(tk,[]).append(i)
N=len(docs)
drop=[k for k,v in inv.items() if len(v)>N*0.25]
for k in drop: del inv[k]
def enc(L):
    out=[]; p=0
    for x in L: out.append(x-p); p=x
    return ','.join(format(x,'x') for x in out)
SRC={'mh':0,'chrys':1,'aug':2,'cyril':3}
srcs=sorted(set(d[4] for d in docs)); print(srcs)
idx={'v':1,'src':srcs,'d':[[d[0],d[1],d[2],d[3],srcs.index(d[4]),d[5],d[6]] for d in docs],'w':{k:enc(v) for k,v in inv.items()}}
s=json.dumps(idx,ensure_ascii=False,separators=(',',':'))
open(A+'/commidx.json','w').write(s)
print('words',len(inv),'dropped',len(drop),'size',len(s)/1e6,'MB gz',len(gzip.compress(s.encode()))/1e6)
