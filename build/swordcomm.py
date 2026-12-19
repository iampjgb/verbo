# Builds commentary data from a CrossWire SWORD commentary module (zCom or zCom4), as shipped in the Ubuntu
# packages sword-comm-scofield (Scofield Reference Notes, 1917, public domain) and sword-comm-tdavid
# (C. H. Spurgeon's Treasury of David, public domain).
# Run: python3 -I swordcomm.py <module dir> <bz|cz> <10|12> <kjv dir> <out dir> <book|chapter> [first book index] [last book index]
# Output, per book (book mode, out/<book>.json) or per chapter (chapter mode, out/<chapter>.json, one book only):
# { "<chapter>": { "s": [[first verse, last verse, [paragraphs], title], ...] } }
import struct, zlib, sys, re, json, html, os
D, EXT, REC, KJV, OUT, MODE = sys.argv[1], sys.argv[2], int(sys.argv[3]), sys.argv[4], sys.argv[5], sys.argv[6]
B0 = int(sys.argv[7]) if len(sys.argv) > 7 else 0; B1 = int(sys.argv[8]) if len(sys.argv) > 8 else 65
def load(t):
    s=open(D+t+'.'+EXT+'s','rb').read(); v=open(D+t+'.'+EXT+'v','rb').read(); z=open(D+t+'.'+EXT+'z','rb').read()
    blocks=[struct.unpack('<III',s[i:i+12]) for i in range(0,len(s),12)]
    fmt='<IIH' if REC==10 else '<III'
    idx=[struct.unpack(fmt,v[i:i+REC]) for i in range(0,len(v),REC)]
    cache={}
    def get(e):
        b,o,sz=e
        if not sz or b>=len(blocks): return ''
        if b not in cache: off,c,u=blocks[b]; cache[b]=zlib.decompress(z[off:off+c])
        return cache[b][o:o+sz].decode('utf-8','replace')
    return idx,get
def counts(bi):
    d=json.load(open(os.path.join(KJV,f'{bi}.json'))); return [len(d[str(c)]) for c in range(1,len(d)+1)]
def text(t):
    t=re.sub(r'</?(?:reference|hi|foreign|q|transChange|w|seg|note)\b[^>]*>','',t); t=re.sub(r'<[^>]+>',' ',t); t=html.unescape(t); t=re.sub(r'\s+',' ',t).strip()
    return re.sub(r'\s+([.,;:!?)])',r'\1',t)
def paras(raw):
    parts=re.split(r'<div[^>]*sID="[^"]*"[^>]*type="x-p"[^>]*/>|<div[^>]*type="x-p"[^>]*sID="[^"]*"[^>]*/>|<lb\s*/>|<p>|</p>|<l\b[^>]*>',raw)
    out=[]
    for x in (text(p) for p in parts):
        if not x: continue
        if len(x) <= 700: out.append(x); continue
        cur=''
        for snt in re.split(r'(?<=[.!?])\s+(?=[A-Z"\u201C])', x):
            if cur and len(cur) + len(snt) > 480: out.append(cur); cur=snt
            else: cur=(cur + ' ' + snt).strip()
        if cur: out.append(cur)
    return out
TITLE=re.compile(r'<title[^>]*>(.*?)</title>',re.S)
def sections(raw, a, b):
    # split one entry at its titles; a bold phrase at the start becomes the title (Scofield's key words)
    out=[]; pos=0; title=''
    ms=list(TITLE.finditer(raw))
    chunks=[]
    if not ms: chunks=[('',raw)]
    else:
        if raw[:ms[0].start()].strip(): chunks.append(('',raw[:ms[0].start()]))
        for k,m in enumerate(ms): chunks.append((text(m.group(1)), raw[m.end(): ms[k+1].start() if k+1<len(ms) else len(raw)]))
    for t,body in chunks:
        if not t:
            m=re.match(r'\s*(?:<[^>]+>\s*)*<hi type="bold">(.*?)</hi>',body,re.S)
            if m: t=text(m.group(1)); body=body[m.end():]
        ps=paras(body)
        if ps or t: out.append([a,b,ps,t])
    return out
os.makedirs(OUT,exist_ok=True); n=0
for t,books in [('ot',range(0,39)),('nt',range(39,66))]:
    try: idx,get=load(t)
    except FileNotFoundError: continue
    if not idx: continue
    i=2
    for bi in books:
        cs=counts(bi); i+=1; out={}
        for c,nv in enumerate(cs,1):
            intro=get(idx[i]); i+=1; secs=[]; prev=None; groups=[]
            for v in range(1,nv+1):
                e=idx[i]; i+=1
                if not e[2]: continue
                if prev and e==prev[0]: prev[2]=v; continue
                prev=[e,v,v]; groups.append(prev)
            if B0 <= bi <= B1:
                if intro and text(intro): secs.extend(sections(intro,1,nv))
                for g in groups: secs.extend(sections(get(g[0]),g[1],g[2]))
                secs=[x for x in secs if x[2]]
                for x in secs:
                    if MODE=='chapter': x[0],x[1]=1,nv   # a chapter-block module keeps a whole psalm on its first verse
                    t=re.sub(r'^Psalm\s+\d+\s+','',x[3]).strip()
                    x[3]=t[:1].upper()+t[1:].lower() if t.isupper() else t
                if secs: out[str(c)]={'s':secs}; n+=sum(len(' '.join(x[2])) for x in secs)
        if B0 <= bi <= B1:
            if MODE=='book':
                if out: json.dump(out,open(os.path.join(OUT,f'{bi}.json'),'w'),ensure_ascii=False,separators=(',',':'))
            else:
                for c,v in out.items(): json.dump(v,open(os.path.join(OUT,f'{c}.json'),'w'),ensure_ascii=False,separators=(',',':'))
print('chars',n)
