# Checks data/bsb/{book}.json against the BSB USFM and moves words that sit under the wrong verse number.
# Source: HelloAOLab/bible-api, bible/bsb/*.usfm (checked at fd5acbb, 2026-12-16). BSB, public domain.
# Only fixes a run of 2 to 4 verses whose joined words match the source but are split at the wrong place.
# The words are kept as the app has them; only the verse boundary moves. Other differences are listed, not changed.
# Usage: python3 -I build/bsb_verses.py path/to/bible/bsb data/bsb [--write]
import sys, re, glob, os, json
ALIAS={"NAM":"NAH"}
ORDER="GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAH HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
SKIP={'s1','s2','r','d','mt1','h','toc1','id','ms','mr','qa','ide','mt','s','s3','sp'}
def parse(path):
    t=open(path,encoding='utf-8-sig').read()
    t=re.sub(r'\\f .*?\\f\*','',t,flags=re.S)
    t=re.sub(r'\\x .*?\\x\*','',t,flags=re.S)
    t=t.replace('\\it*','').replace('\\it ','')
    out={}; ch=None; v=None
    for line in t.split('\n'):
        line=line.rstrip()
        m=re.match(r'\\([a-z0-9]+)\s?(.*)',line)
        if not m:
            if v and line.strip(): out[ch][v]+=' '+line.strip()
            continue
        tag,rest=m.group(1),m.group(2)
        if tag=='c': ch=int(rest.split()[0]); out[ch]={}; v=None; continue
        if tag in SKIP: continue
        if tag=='v': rest='\\v '+rest
        # inline verse markers may be on same line
        parts=re.split(r'\\v (\d+[a-z]?)\s?',rest)
        if parts[0].strip() and v: out[ch][v]+=' '+parts[0].strip()
        for i in range(1,len(parts),2):
            v=int(re.match(r'\d+',parts[i]).group()); out[ch].setdefault(v,''); out[ch][v]+=' '+parts[i+1].strip()
    return {c:{v:re.sub(r'\s+',' ',s).strip() for v,s in vs.items()} for c,vs in out.items()}
def load(dirp):
    books={}
    for p in glob.glob(os.path.join(dirp,'*.usfm')):
        m=re.search(r'\\id (\S+)',open(p,encoding='utf-8-sig').read(300)); code=m.group(1) if m else ''
        code=ALIAS.get(code,code)
        if code in ORDER: books[ORDER.index(code)]=parse(p)
    return books

src=load(sys.argv[1]); app_dir=sys.argv[2]; write=len(sys.argv)>3 and sys.argv[3]=='--write'
N=lambda s: re.sub(r'[^0-9a-z]','',s.lower())
ORD=ORDER
runs=[]; other=[]
def resplit(texts, srcs):
    whole=' '.join(t.strip() for t in texts if t.strip())
    # positions of alnum chars in whole
    pos=[i for i,ch in enumerate(whole) if re.match(r'[0-9a-z]',ch.lower())]
    out=[]; start=0; k=0
    for j,s in enumerate(srcs):
        n=len(N(s)); k+=n
        if j==len(srcs)-1: out.append(whole[start:].strip()); break
        end=pos[k-1]+1
        # carry trailing punctuation the source verse has after its last alnum
        tail=re.search(r'[^0-9A-Za-z]*$',s).group().replace(' ','')
        while end<len(whole) and tail and whole[end]==' ' : break
        i=0
        while end<len(whole) and i<len(tail):
            if whole[end]==' ': end+=1; continue
            end+=1; i+=1
        out.append(whole[start:end].strip()); start=end
    return out
for b in range(66):
    fn=f'{app_dir}/{b}.json'; a=json.load(open(fn,encoding='utf-8')); changed=False
    for c,vs in src[b].items():
        av=a.get(str(c)); 
        if av is None: continue
        v=1; mx=max(vs)
        while v<=mx:
            s=vs.get(v); x=av[v-1] if v-1<len(av) else None
            if s is None or x is None or N(x)==N(s): v+=1; continue
            done=False
            for w in range(v+1,min(v+4,mx)+1):
                if all(u in vs for u in range(v,w+1)) and N(''.join(av[v-1:w]))==N(''.join(vs[u] for u in range(v,w+1))):
                    new=resplit(av[v-1:w],[vs[u] for u in range(v,w+1)])
                    assert all(N(new[i])==N(vs[v+i]) for i in range(len(new))),(b,c,v)
                    runs.append((ORD[b],c,v,w,av[v-1:w],new))
                    av[v-1:w]=new; changed=True; done=True; v=w+1; break
            if not done: other.append((ORD[b],c,v,x,s)); v+=1
    if write and changed:
        json.dump(a,open(fn,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
print('runs',len(runs))
for r in runs: print(f'{r[0]} {r[1]}:{r[2]}-{r[3]}')
print('written' if write else 'not written (add --write)')
print('other',len(other))
for o in other: print(o[0],o[1],o[2],'| app:',(o[3] or '')[:70],'| src:',o[4][:70])
