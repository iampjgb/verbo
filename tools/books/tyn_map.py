#!/usr/bin/env python3
"""Which Tyndale article, or which numbered part of it, is about which person or place -> data/tyn/map1.json {profile id: [article, first paragraph, paragraph after the last, number in the list]}.
Same rule as smith_map.py: the verses cited must be verses where that person or place is named, and no one else of that name may fit as well.
Usage: python3 tools/books/tyn_map.py <names.json> <E.json written by tyn_build.py> <book names .json>"""
import json,re,os,sys,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
OUT=sys.argv[4] if len(sys.argv)>4 else 'data/tyn/map1.json'
N=json.load(open(sys.argv[1])); E=[e[:2] for e in json.load(open(sys.argv[2]))]; bi={b:i for i,b in enumerate(json.load(open(sys.argv[3])))}
key=lambda n:re.sub(r'[^a-z]','',re.sub(r'\(.*?\)','',n).lower())
by=collections.defaultdict(set); V={}; NM={}
for i,n,al,vs in [x[:4] for x in N]:
    V[i]=set(vs); NM[i]=n
    for a in [n]+al: by[key(a)].add(i)
def refs(t):
    o=set()
    for q in re.findall('\ue001([^\ue002]*)\ue002',t):
        m=re.match(r'(.+) (\d+):(\d+)(?:-(\d+))?$',q)
        if m and m[1] in bi: o|={'%d.%s.%d'%(bi[m[1]],m[2],v) for v in range(int(m[3]),min(int(m[4] or m[3]),int(m[3])+40)+1)}
    return o
def heads(n):
    b=re.sub(r'\(.*?\)','',n).strip(); h=[b]
    if ',' in b: x,y=b.split(',',1); y=y.strip(); h+=[x,re.sub(r'^the ','',y,flags=re.I)+' '+x]; h+=[z for z in y.split(',')] if not re.search(r'\b(of|the)\b',y,re.I) else []
    h+=re.findall(r'\(([^)]*)\)',n) if not re.search(r'\((Person|Place|Book|Animal|Plant|God|Idol|Tribe|River)',n) else []
    h+=[z for z in b.split(';')]
    return {key(x) for x in h if key(x)}
HAND={}; HN={}   # by hand: {profile id: article title or [title, number in its list]}; HN by the profile's name and kind
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tyn_hand.py')).read()) if len(sys.argv)<5 and os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tyn_hand.py')) else None   # the hand list is for Tyndale only
if len(sys.argv)>5: exec(open(sys.argv[5]).read())
def lists(ps): return [k for k,p in enumerate(ps) if re.match(r'\* \d+\. ',p)]
def part(i,n):
    ps=E[i][1]; st=lists(ps); k=[x for x in st if ps[x].startswith('* %d. '%n)][0]; nx=[x for x in range(k+1,len(ps)) if x in st or ps[x].startswith('#')]; return [i,k,nx[0] if nx else len(ps)]
out={}; why=collections.Counter()
for i,(n,ps) in enumerate(E):
    ps=[p for p in ps]
    if re.search(r'\bBooks? of|Additions to|Letters? |Letter to|Tribe of|, Root of|Epistle|Gospel of|\(Book\)|Apocryph',n): continue
    H=heads(n); C=set().union(*[by.get(k,set()) for k in H]) if H else set()
    if '(Person)' in n: C={c for c in C if c[1]=='p'}
    if '(Place)' in n: C={c for c in C if c[1]=='l'}
    if not C: continue
    st=lists(ps); num=len(st)>1 and ps[st[0]].startswith('* 1. ') and st[0]<=2
    ch=list(zip(st,st[1:]+[len(ps)])) if num else [(0,len(ps))]
    if len(ps)==1 and len(re.sub('\ue001[^\ue002]*\ue002|[\ue000\ue003]','',ps[0]))<190 and re.search(r'\b[Ss]ee \ue003[^\ue002]*\ue002.{0,6}$',ps[0]) and (len(sys.argv)>4 or re.match(r'See |KJV |Alternate |Another |Variant ',ps[0])): why['pointer']+=1; continue
    got={}
    for a,b in ch:
        q=refs(' '.join(ps[a:b]))
        if not q: why['no verses']+=1; continue
        sc=sorted(((len(q&V[c]),c) for c in C),reverse=True); top,c=sc[0]; two=sc[1][0] if len(sc)>1 else 0
        if not top: why['no shared verse']+=1; continue
        if two and not (top>=2*two and top>=two+2): why['more than one fits']+=1; continue
        got.setdefault(c,[]).append((top,a,b))
    for c,l in got.items():
        l.sort(reverse=True)
        if len(l)>1 and l[0][0]==l[1][0]: why['two parts fit one name']+=1; continue
        sc=(key(NM[c])==key(n) or key(NM[c])==key(n.split(',')[0]),key(NM[c]) in H,min(len(ps),6)>2 or len(l)<2,l[0][0])
        if c in out and out[c][0]>=sc: continue
        out[c]=(sc,[i,l[0][1],l[0][2]])
# no shared verse, but one article under this very name, about one thing, and one person or place (or one far better known than the rest) to go with it
for i,(n,ps) in enumerate(E):
    if re.search(r'\bBooks? of|Additions to|Letter|Epistle|Gospel|\(Book\)|Tribe of|, Root of',n) or len(lists(ps))>1: continue
    if len(ps)==1 and re.match(r'See |KJV |Alternate |Another |Variant |Name (given|meaning)',ps[0]): continue
    k=key(re.split('[,;]',n)[0]); C=[c for c in by.get(k,()) if key(NM[c])==k and not ('(Person)' in n and c[1]=='l' or '(Place)' in n and c[1]=='p')]
    if re.search(r'\((?!Person|Place)',n): continue
    C.sort(key=lambda c:-len(V[c]))
    if not C or len(C)>1 and len(V[C[0]])<6*len(V[C[1]]): continue
    c=C[0]
    if c in out and out[c][0][0]: continue
    q=refs(' '.join(ps)); 
    if len(q)>=6 and not q&V[c]: why['name fits, verses do not']+=1; continue
    out[c]=((True,True,True,1),[i,0,len(ps)]); why['by name']+=1
m={c:x for c,(k,x) in sorted(out.items())}; T={}
for i,e in enumerate(E): T.setdefault(e[0],i)
def hand(x):
    if isinstance(x,list): return part(T[x[0]],x[1])
    return [T[x],0,len(E[T[x]][1])]
for c,x in HAND.items(): m[c]=hand(x)
for (n,k),x in HN.items():
    l=sorted([c for c in NM if NM[c]==n and c[1]==k],key=lambda c:-len(V[c])); assert l,n; m[l[0]]=hand(x)
for c in globals().get('DROP',[]): m.pop(c,None)
for c,x in m.items(): k=re.match(r'\* (\d+)\. ',E[x[0]][1][x[1]]) if len(lists(E[x[0]][1]))>1 else None; m[c]=x+[int(k[1])] if k else x
json.dump(m,open(R+OUT,'w'),separators=(',',':'))
print(len(m),'matched:',sum(c[1]=='p' for c in m),'people',sum(c[1]=='l' for c in m),'places',dict(why))
