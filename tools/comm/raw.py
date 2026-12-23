import struct,zlib,glob,sys,json,os,re,collections
KJV='/home/claude/v3/data/kjv'
def load(m,t):
    p=[x for x in glob.glob(f'x/{m}/modules/**/{t}.?z?',recursive=True)]
    if not p: return None
    b=p[0][:-3]; ext=p[0][-3:-1]
    four='zCom4' in open(glob.glob(f'x/{m}/mods.d/*.conf')[0],encoding='latin1').read()
    s=open(b+ext+'s','rb').read();v=open(b+ext+'v','rb').read();z=open(b+ext+'z','rb').read()
    bl=[struct.unpack('<III',s[i:i+12]) for i in range(0,len(s),12)]; R=12 if four else 10
    idx=[struct.unpack('<III' if four else '<IIH',v[i:i+R]) for i in range(0,len(v),R)]; c={}
    def get(e):
        a,o,n=e
        if not n or a>=len(bl): return ''
        if a not in c: x,y,_=bl[a]; c[a]=zlib.decompress(z[x:x+y])
        return c[a][o:o+n].decode('utf8','replace')
    return idx,get
def entries(m):
    # yields (kind, book, chapter, v1, v2, raw)
    for t,books in (('ot',range(39)),('nt',range(39,66))):
        L=load(m,t)
        if not L: continue
        idx,get=L; i=0
        for k in range(2): 
            if get(idx[k]).strip(): yield ('mod' if k==0 else 'tst',books[0],0,0,0,get(idx[k]))
        i=2
        for b in books:
            d=json.load(open(f'{KJV}/{b}.json')); r=get(idx[i]); i+=1
            if r.strip(): yield ('book',b,0,0,0,r)
            for c in range(1,len(d)+1):
                r=get(idx[i]); i+=1
                if r.strip(): yield ('chap',b,c,0,0,r)
                pv=None
                for v in range(1,len(d[str(c)])+1):
                    e=idx[i]; i+=1
                    if not e[2]: continue
                    if pv and pv[0]==e: pv[2]=v; continue
                    if pv: yield ('v',b,c,pv[1],pv[2],get(pv[0]))
                    pv=[e,v,v]
                if pv: yield ('v',b,c,pv[1],pv[2],get(pv[0]))
        print(m,t,'idx',len(idx),'used',i,file=sys.stderr)
