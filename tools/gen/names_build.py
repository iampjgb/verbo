import json,re,csv,unicodedata
R='/home/claude/v3/data/'
fp=json.load(open(R+'fact.json'))['p']; P=json.load(open(R+'prof.json'))['p']; EAS=json.load(open(R+'eas.json'))
html=open('/home/claude/v3/index.html').read()
BK=re.findall(r'\["([^"]+)",\d+,"[on]t"\]',html)[:66]
OS='Gen Exo Lev Num Deu Jos Jdg Rut 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Mat Mrk Luk Jhn Act Rom 1Co 2Co Gal Eph Php Col 1Th 2Th 1Ti 2Ti Tit Phm Heb Jas 1Pe 2Pe 1Jn 2Jn 3Jn Jud Rev'.split()
ox={b:i for i,b in enumerate(OS)}
norm=lambda n: re.sub(r'[^a-z]','',re.sub(r'\(.*','',n).lower())
bln={}
m=re.search(r"const BLN = \{\}; '([^']*)'",html)
for q in m[1].split(';'):
    a=re.match(r'(\d+) (.*)',q.strip())
    if a: bln[int(a[1])]=a[2].split(',')
LEX={}
for f in 'HG':
    d=json.load(open(R+f'lex/{f}.json'))
    for k,v in d.items():
        t=v[4] if len(v)>4 else ''
        fm=re.search(r'first mentioned at (\w+)\.(\d+)\.(\d+)',t); 
        mm=re.search(r'(?:§\s*)?[A-Z][\w\-’\' ]*(?: or [A-Z][\w\-]*)*\s*=\s*"([^"]+)"',t)
        LEX[k]=(v[0],v[1],v[3],(ox.get(fm[1],-1),int(fm[2]),int(fm[3])) if fm else None,mm[1].strip() if mm else None,t,v[2])
byv={}
for k,x in LEX.items():
    if x[3]: byv.setdefault(x[3],[]).append(k)
byn={}
for k,x in LEX.items():
    if re.match(r'(N:)?N-[MF]?-?P|N:N',x[6]) or 'P' in x[6]: byn.setdefault(norm(x[2]),[]).append(k)
hit={norm(r['Name']):r['Meaning'] for r in csv.DictReader(open('/tmp/hb/h.csv',encoding='utf-8-sig'))}
def close(a,b):
    if a==b: return 1
    import difflib; return difflib.SequenceMatcher(None,a,b).ratio()

import unicodedata,difflib
strip=lambda h: re.sub(r'[^\u05d0-\u05ea]','',unicodedata.normalize('NFD',h.split(',')[0]))
base=lambda k: re.match(r'([HG]\d+)',k)[1]
def clean(m):
    if not m: return None,0
    q='?' in m; m=re.sub(r'\s*\(\?\)|\?','',m); m=re.sub(r'\(my\)','my',m)
    m=re.sub(r'\b(whom )?(Jehovah|Yahweh|Jah|Yah)\b',lambda x:(x[1] or '')+'the LORD',m); m=m.split(': ')[0].strip(' ;,.')
    m=re.sub(r'\s*\((?!my|is|has|the\b|a\b|of\b)[^)]*\)','',m); m=re.sub(r'[()]','',m); m=re.sub(r'\bthe Lord\b','the LORD',m); m=re.sub(r'\bJahu\b|\bYahu\b','the LORD',m); m=re.sub(r'(the LORD )(the LORD )+','the LORD ',m); m=m.replace('posses thou','possess').replace(' [the false god]',',').replace(' i.e. protection','').replace('my light flame','my light'); return (m or None),q
def cleanH(m):
    m=re.sub(r'^(or [A-Z][\w\-]+,? ?)+','',m).strip(); m=re.sub(r'\bthe Lord\b','the LORD',m); return m.strip(' ;,')
def hit_of(nm,d=0):
    for n in nm:
        m=hit.get(n)
        if not m: continue
        q=re.match(r'same as ([A-Z][\w\-]+)',m) or re.match(r'\(same as ([A-Z]\w+)',m)
        if q: return hit_of([norm(q[1])],d+1) if d<3 else None
        m=cleanH(m)
        if m and not re.match(r'^[A-Z][a-z]+$',m): return m
# meaning by number, by Hebrew spelling, by English name
F={};SP={};EN={}
for k,x in LEX.items():
    if not x[4]: continue
    F.setdefault(base(k),Counter()).update([x[4]]) if 0 else None
from collections import Counter
for k,x in LEX.items():
    if x[4]:
        F.setdefault(base(k),Counter()).update([x[4]])
        if k[0]=='H': SP.setdefault(strip(x[0]),Counter()).update([x[4]]); EN.setdefault(norm(x[2]),Counter()).update([x[4]])
top=lambda c: c.most_common(1)[0][0] if c else None
OV=json.load(open('/tmp/hb/ov.json'))
out={};flag={}
def names(k): return [norm(LEX[k][2])]+[norm(x) for x in re.findall(r'(?:Also named|named|called): ([A-Z][\w\-]+)',LEX[k][5])]
for i,f in enumerate(fp):
    vs=f[3] or []; p=(P[i] or {}) if i<len(P) else {}
    nm=[norm(f[0])]+[norm(x) for x in bln.get(i,[])]+[norm(x) for x in p.get('a',[])]
    best=ali=None
    for vi,v in enumerate(vs[:4]):
        for k in byv.get(tuple(map(int,v.split('.'))),[]):
            en=norm(LEX[k][2]); c=max(difflib.SequenceMatcher(None,a,en).ratio() for a in nm if a) if any(nm) else 0
            c2=max([difflib.SequenceMatcher(None,a,b).ratio() for a in nm if a for b in names(k)] or [0])*.93
            c-=vi*.02; c2-=vi*.02
            if c>=.72 and (not best or c>best[0]): best=(c,k)
            if c2>=.7 and (not ali or c2>ali[0]): ali=(c2,k)
    k=best[1] if best else None
    if not k:
        nt=bool(vs) and int(vs[0].split('.')[0])>=39
        ks=[q for n in nm for q in byn.get(n,[]) if (q[0]=='G')==nt]
        if not nt and ks and len({base(q) for q in ks})>1:
            e=[q for q in ks if norm(LEX[q][2])==nm[0]]; ks=e or ks
        if len({base(q) for q in ks})==1: k=sorted(ks)[0]
        elif ali: k=ali[1]
    m=w=t='';lang='';src='';q=0
    if k:
        x=LEX[k]; w,t=x[0].split(',')[0].strip(),x[1].split(',')[0].strip(); lang=k[0]
        m=x[4] or top(F.get(base(k))) or (top(SP.get(strip(x[0]))) if k[0]=='H' else None)
    if not m: 
        c=next((EN[n] for n in nm if n in EN),None); m=top(c)
    m,q=clean(m); alt=hit_of(nm); src='L' if m else ''
    if not m and alt: m,src,alt=alt,'H',None
    o=OV.get(str(i))
    if str(i) in OV and not o: continue
    if o: 
        if src=='H': alt=None
        m=o[0]; src='L'; q=0; alt=None
        if len(o)>1: lk=o[1] if o[1] in LEX else sorted(z for z in LEX if z.startswith(o[1]))[0]; w,t,lang=LEX[lk][0].split(',')[0],LEX[lk][1].split(',')[0],lk[0]
    if not m: continue
    if alt:
        sw=lambda z:{w_[:4] for w_ in re.findall(r'[a-z]{3,}',z.lower())}-{'the','that','who','his','her','and','one'}
        if sw(alt)&sw(m): alt=None
    t=t.replace('.','')
    m=re.sub(r'\bEl\b','God',m); m=re.sub(r'\bMelek\b','the king',m)
    sh=m if len(m)<=20 and ';' not in m else re.split(r'[;,]| or ',m)[0].strip()
    if alt and '(' in alt: alt=None
    out[i]=[m if sh==m else sh+'|'+m,w,t,lang,src+('?' if q else ''),alt or '']

print(len(fp),len(out),Counter(o[4] for o in out.values()),max(len(o[0].split('|')[0]) for o in out.values()))
for v in out.values(): v[1]=re.sub(r'[\u0591-\u05af]','',v[1])
json.dump(out,open('/tmp/hb/mean.json','w'),ensure_ascii=False)
L=json.load(open(R+'gen/lines1.json'))[0]['sec']; tr=[x[0] for g in L for x in g.get('p',[])]+[x[0] for g in L for k in g.get('two',[]) for x in k['p']]+[121,1617,214,1472]
print('== line')
for i in dict.fromkeys(tr): print(i,fp[i][0],'|',*(out.get(i) or ['-']),sep=' ')
print('== top')
for i in sorted((i for i in range(len(fp)) if i not in tr),key=lambda i:-int(fp[i][2] or 0))[:130]: print(i,fp[i][0],'|',*(out.get(i) or ['-'])[:5],sep=' ')
