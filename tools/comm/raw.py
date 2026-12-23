import struct,zlib,glob,sys,json,os,re,collections
KJV=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../data/kjv') if os.path.isdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../data/kjv')) else '/home/claude/v3/data/kjv'
RAW={}
def load(m,t):
    p=[x for x in glob.glob(f'x/{m}/modules/**/{t}.?z?',recursive=True)]
    if not p: return None
    b=p[0][:-3]; ext=p[0][-3:-1]
    four='zCom4' in open(glob.glob(f'x/{m}/mods.d/*.conf')[0],encoding='latin1').read()
    s=open(b+ext+'s','rb').read();v=open(b+ext+'v','rb').read();z=open(b+ext+'z','rb').read()
    bl=[struct.unpack('<III',s[i:i+12]) for i in range(0,len(s),12)]; R=12 if four else 10
    idx=[struct.unpack('<III' if four else '<IIH',v[i:i+R]) for i in range(0,len(v),R)]; c={}
    # older modules keep the length in 16 bits, so an entry over 64 KB says its length minus 65,536 (or a multiple): the next entry tells the real one
    nxt=collections.defaultdict(set)
    if not four:
        for a,o,n in idx:
            if n: nxt[a].add(o)
        nxt={a:sorted(q) for a,q in nxt.items()}
        import bisect
        def real(a,o,n):
            q=nxt[a]; i=bisect.bisect_right(q,o); end=q[i] if i<len(q) else bl[a][2]; d=end-o-n
            return end-o if d>=65536 and d%65536<4 else n
        idx=[(a,o,real(a,o,n) if n and a<len(bl) else n) for a,o,n in idx]
    def get(e):
        a,o,n=e
        if not n or a>=len(bl): return ''
        if a not in c: x,y,_=bl[a]; c[a]=zlib.decompress(z[x:x+y])
        return c[a][o:o+n].decode('utf8','replace')
    return idx,get,bl,c
def indexed(m):
    # yields (kind, book, chapter, v1, v2, raw, testament, (block, offset, length)): only what the module's index points at
    for t,books in (('ot',range(39)),('nt',range(39,66))):
        L=load(m,t)
        if not L: continue
        idx,get,bl,cc=L; RAW[(m,t)]=(idx,get,bl,cc); i=0
        for k in range(2): 
            if get(idx[k]).strip(): yield ('mod' if k==0 else 'tst',books[0],0,0,0,get(idx[k]),t,idx[k])
        i=2
        for b in books:
            d=json.load(open(f'{KJV}/{b}.json')); r=get(idx[i]); i+=1
            if r.strip(): yield ('book',b,0,0,0,r,t,idx[i-1])
            for c in range(1,len(d)+1):
                r=get(idx[i]); i+=1
                if r.strip(): yield ('chap',b,c,0,0,r,t,idx[i-1])
                pv=None
                for v in range(1,len(d[str(c)])+1):
                    e=idx[i]; i+=1
                    if not e[2]: continue
                    if pv and pv[0]==e: pv[2]=v; continue
                    if pv: yield ('v',b,c,pv[1],pv[2],get(pv[0]),t,pv[0])
                    pv=[e,v,v]
                if pv: yield ('v',b,c,pv[1],pv[2],get(pv[0]),t,pv[0])
        print(m,t,'idx',len(idx),'used',i,file=sys.stderr)

OS='Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
def osis(x):
    # 'Gen.10.3-Gen.10.5' -> (0, 10, 3, 5)
    a=x.replace('Bible:','').split('-'); p=a[0].split('.'); q=a[-1].split('.')
    if p[0] not in OS: return None
    n=lambda l,i: int(l[i]) if len(l)>i and l[i].isdigit() else 0
    b,c,v=OS.index(p[0]),n(p,1),n(p,2); w=n(q,2) if len(a)>1 and q[0]==p[0] and n(q,1)==c else v
    return b,c,v,max(v,w)
SPLIT={'CalvinCommentaries':r'<div annotateRef="(Bible:[^"]+)" annotateType="commentary" osisID="[^"]*" sID="[^"]*"[^>]*/>',
  'KD':r'(?:(?<=/> )|(?<=/>)|(?<=[.!?\u201d)] )|^)<reference osisRef="([^"]+)">(?:\d ?)?[A-Z][a-z]* \d+:\d+[^<]*</reference>(?=\s*(?:<div|<hi|<title|[A-Z\u201c\u0590-\u05ff(]))',
  'JFB':r'(?:<div type="x-milestone" subType="x-preverse" sID="[^"]*"/>\s*)?<div sID="[^"]*" type="x-p"/>(?:<div type="x-milestone" subType="x-preverse" eID="[^"]*"/>)?\s*(?=<hi type="bold">(\d+)(?:\s*[-,]\s*(\d+))*\.)'}
def pieces(m,g,b,c,last):
    """text the index does not point at, cut into (b, c, v1, v2, text)"""
    out=[]
    if m=='MHC':
        t=re.sub(r'<title.*?</title>','',g); p=t[:4000]; k=re.search(r'(?:>|\u2014|\b)(\d{1,3})(?:b)?(?:</hi>)?\s*\u2014|\u2014\s*(\d{1,3})\s',p); v=int(k[1] or k[2]) if k else last
        return [(b,c,v,v,g)]
    R=SPLIT.get(m); ms=list(re.finditer(R,g)) if R else []
    if m=='KD':
        keep=[]; hi=last
        for k in ms:
            o=osis(k[1])
            if o and o[0]==b and (k.start()==0 or (o[1]==c and o[2]>hi) or o[1]==c+1): keep.append((k,o)); c=o[1]; hi=o[2]
        ms=[k for k,_ in keep]
    if not ms: return [(b,c,last,last,g)]
    if ms[0].start()>0 and re.sub('<[^>]+>','',g[:ms[0].start()]).strip(): out.append((b,c,last,last,g[:ms[0].start()]))
    for i,k in enumerate(ms):
        x=g[k.start():ms[i+1].start() if i+1<len(ms) else len(g)]
        if m=='JFB':
            ch=re.findall(r'<chapter sID="[^".]+\.(\d+)"',g[:k.start()]); cc=int(ch[-1]) if ch else c; n=[int(q) for q in re.findall(r'\d+',re.match(r'.*?<hi type="bold">(.*?\.)',x,re.S)[1])]; v=n[0]; w=n[-1] if n[-1]>v else v; out.append((b,cc,v,w,x))
        else:
            o=osis(k[1])
            if o and o[1]: out.append((o[0],o[1],o[2],o[3],x))
    return out
def entries(m):
    # every entry in file order: the indexed ones, and the text the module builder left out of the index when several notes shared a verse or a passage
    E=list(indexed(m)); by=collections.defaultdict(list); got=collections.Counter()
    for e in E:
        if e[7][2]: by[(e[6],e[7][0])].append(e)
    done=set()
    for e in E:
        k=(e[6],e[7][0])
        if k in done or not e[7][2]: continue
        done.add(k); idx,get,bl,cc=RAW[(m,e[6])]; L=sorted(by[k],key=lambda x:x[7][1]); T=cc[k[1]]; out=[]; seen=set(re.sub(r'<[^>]+>|\W+','',x[5])[:200] for x in L)
        for i,x in enumerate(L):
            o,n=x[7][1],x[7][2]; end=L[i+1][7][1] if i+1<len(L) else len(T); out.append(list(x[:6])+[0])
            g=T[o+n:end].decode('utf8','replace') if end-o-n>3 else ''
            if re.sub('<[^>]+>','',g).strip():
                for b,c,v,w,tx in pieces(m,g,x[1],x[2] or 1,x[4]):
                    s0=re.sub(r'<[^>]+>|\W+','',tx)[:200]
                    if not s0 or s0 in seen: got['same']+=1; continue
                    seen.add(s0); out.append(['v' if v else 'chap',b,c,v,w,tx,1]); got['found']+=1; got['bytes']+=len(tx)
        if m in ('CalvinCommentaries','MHC'):
            # a passage indexed under all its verses keeps only the ones before the next recovered note
            for i,x in enumerate(out):
                if x[6]==0 and x[0]=='v' and x[4]>x[3]:
                    nx=[y for y in out[i+1:] if y[6] and y[1]==x[1] and y[2]==x[2] and x[3]<y[3]<=x[4]]
                    if nx: old=x[4]; x[4]=nx[0][3]-1; 
                    if nx and m=='MHC': nx[-1][4]=max(old,nx[-1][4])
        for x in out: yield tuple(x[:6])
    print(m,dict(got),file=sys.stderr)
