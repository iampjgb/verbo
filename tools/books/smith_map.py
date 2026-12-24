#!/usr/bin/env python3
"""Which Smith's article (or which numbered part of it) is about which person or place -> data/smith-map1.json {profile id: [article, first paragraph, paragraph after the last]}.
Many people share a name, so a match needs proof: the verses Smith's cites must be verses where that person or place is named, and no one else of that name may fit as well.
Usage: python3 tools/books/smith_map.py <names.json>   (names.json: [[id, name, [other names], ["book.chapter.verse", ...]], ...], written by the app's own list of people and places)"""
import json,gzip,re,os,sys,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
S=json.loads(gzip.open(R+'data/smith.gz').read()); N=json.load(open(sys.argv[1])); BK=json.load(open(sys.argv[2]))
key=lambda n:re.sub(r'[^a-z]','',re.sub(r'\(.*?\)','',n).lower())
by=collections.defaultdict(set); V={}; NM={}
for i,n,al,vs in N:
    V[i]=set(vs); NM[i]=n
    for a in [n]+al: by[key(a)].add(i)
bi={b:i for i,b in enumerate(BK)}; RX=re.compile('('+'|'.join(sorted(map(re.escape,BK),key=len,reverse=True))+r') ([\d:,;\-– ]+)')
def refs(t):
    out=set()
    for b,x in RX.findall(t):
        c=None
        for part in re.split(r'[;,]',x):
            m=re.match(r'\s*(?:(\d+):)?(\d+)(?:\s*[-–]\s*(\d+))?\s*$',part)
            if not m: continue
            if m[1]: c=int(m[1])
            if c is None: continue
            for v in range(int(m[2]),min(int(m[3] or m[2]),int(m[2])+40)+1): out.add('%d.%d.%d'%(bi[b],c,v))
    return out
def heads(n):
    h=[n]
    if ',' in n: a,b=n.split(',',1); b=b.strip(); h+=[a,re.sub(r'^the ','',b)+' '+a,b+' '+a]
    for sep in (' or ',' and '):
        if sep in n: h+=n.split(sep)
    return {key(re.sub(r'^(the|or) ','',x.strip(),flags=re.I)) for x in h if key(x)}
PL=re.compile(r'\b(cities|city|countries|town|village|river|mountain|mount|hill|valley|region|district|brook|spring|island|plain|desert|station|place|fortress|province|country|wady|harbor|seaport|capital)s?\b',re.I)
# read by hand: articles whose verses alone don't settle it. id: article number (whole article), or [article, from, to]
HAND={'fp2094':3061,'fp671':1149,'fl647':2371,'fp1576':2395,'fp2274':3345,'fp79':92,'fp902':1457,'fl153':552,'fl152':552,'fl1033':3673,'fp1678':[2473,0,1],'fp2157':[3155,1,2],'fp1720':[2502,2,3],'fp1924':2853,'fp1524':2354,'fl1002':3608,'fp589':862,'fp2330':3418,'fp2819':4309}
HANDN={'Joab':2431,'Judah (patriarch)':2511,'Mordecai':3054,'Mary Magdalene':2850,'Eve':1482,'Job':2438,'Ahaz':159,'Balak':571,'Issachar':2157,'Nile':3199,'Mount Sinai':4059,'Macedonia':2758,'Midian':2985}   # by the profile's name; a name held by more than one profile goes by the first letters below
KINDN={'Midian':'p','Issachar':'p','Job':'p'}
out={}; why=collections.Counter(); part=0
for i,(n,ps) in enumerate(S):
    if re.match(r'^\W*See ',ps[0]) and len(ps)==1: continue
    C=set().union(*[by.get(k,set()) for k in heads(n)]) if heads(n) else set()
    if not C: continue
    NP=re.compile(r'(\([^)]*\)[\s.,;]*){0,2}(\d+)\. '); st=[k for k,p in enumerate(ps) if (re.match(r'\d+\. ',p) if k else NP.match(p))]
    num=len(st)>1 and [int(NP.match(ps[k])[2]) for k in st]==list(range(1,len(st)+1)) and st[0]<=1
    chunks=[(a,b) for a,b in zip(st,st[1:]+[len(ps)])] if num else [(0,len(ps))]
    # headings inside one long article (Life, Character) are not different people
    if num and sum(1 for a,b in chunks if refs(' '.join(ps[a:b])))<2: chunks=[(0,len(ps))]
    # a long article on one person or place, with numbered headings, stays whole
    if num and C:
        q=refs(' '.join(ps)); f=sorted((len(q&V[c]) for c in C),reverse=True)
        if len(q)>=12 and f[0]>=.5*len(q) and (len(f)<2 or f[0]>=3*f[1]): chunks=[(0,len(ps))]
    got={}
    for a,b in chunks:
        t=' '.join(ps[a:b]); q=refs(t)
        if len(re.sub(r'\([^)]*\)|\[[^\]]*\]|\W|\d','',t))<14: why['only a pointer']+=1; continue
        if not q: why['no verses']+=1; continue
        sc=sorted(((len(q&V[c]),c) for c in C),reverse=True); top,c=sc[0]; two=sc[1][0] if len(sc)>1 else 0
        if not top: why['no shared verse']+=1; continue
        if two and not (top>=2*two and top>=two+2): why['more than one fits']+=1; continue
        first=t[:220]; pl=bool(PL.search(first)); man=bool(re.search(r'\b(son|daughter|father|brother|wife|king|priest|prophet|mother|Levite|disciple|apostle|captain|chief)\b',first))
        if c[1]=='p' and pl and not man or c[1]=='l' and man and not pl: why['person or place unclear']+=1; continue
        got.setdefault(c,[]).append((top,a,b))
    if num and len(chunks)>1 and len(got)==1:
        c,l=next(iter(got.items())); w=sum(1 for a,b in chunks if refs(' '.join(ps[a:b])))
        if len(l)>1 and len(l)>=.5*w and sum(1 for x in C if x[1]==c[1])==1: got={c:[(sum(x[0] for x in l),0,len(ps))]}   # the numbers are headings, not different people
    for c,l in got.items():
        l.sort(reverse=True)
        if len(l)>1 and l[0][0]==l[1][0]: why['two parts fit one name']+=1; continue
        x=[i,l[0][1],l[0][2]]
        sc=(key(NM[c]) in heads(n),key(n)==key(NM[c]),l[0][0])   # an article under the person's own name comes before one under another name
        if c in out and out[c][0]>=sc: continue
        out[c]=(sc,x)
        if len(chunks)>1: part+=1
m={c:x for c,(k,x) in sorted(out.items())}
for c,x in HAND.items():
    assert c in NM,c; m[c]=x if isinstance(x,list) else [x,0,len(S[x][1])]
for n,x in HANDN.items():
    l=[c for c in NM if NM[c]==n and (n not in KINDN or c[1]==KINDN[n])]; l.sort(key=lambda c:-len(V[c])); assert l,n; m[l[0]]=[x,0,len(S[x][1])]
json.dump(m,open(R+'data/smith-map1.json','w'),separators=(',',':'))
print(len(m),'matched:',sum(c[1]=='p' for c in m),'people',sum(c[1]=='l' for c in m),'places;',part,'by numbered part;',dict(why))
if len(sys.argv)>3:
    import random; random.seed(int(sys.argv[3]))
    for c in random.sample(sorted(m),45): i,a,b=m[c]; print(c,NM[c],'|',S[i][0],a,b,'|',' '.join(S[i][1][a:b])[:150])
