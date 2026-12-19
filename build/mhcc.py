# Builds data/mh/0.json to 65.json from the CrossWire SWORD module MHCC 2.0 (Matthew Henry's Concise Commentary, public domain),
# as shipped in the Ubuntu/Debian package sword-comm-mhcc (version 2.0-2; the module notes its text source as
# https://ccel.org/ccel/h/henry/mhcc/cache/mhcc.txt). Run: python3 -I build.py <module dir> <kjv dir> <out dir>
import struct, zlib, sys, re, json, html, os
D, KJV, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
def load(t):
    bzs=open(D+t+'.bzs','rb').read(); bzv=open(D+t+'.bzv','rb').read(); bzz=open(D+t+'.bzz','rb').read()
    blocks=[struct.unpack('<III',bzs[i:i+12]) for i in range(0,len(bzs),12)]
    idx=[struct.unpack('<IIH',bzv[i:i+10]) for i in range(0,len(bzv),10)]
    cache={}
    def get(e):
        b,o,sz=e
        if sz==0: return ''
        if b not in cache:
            off,csz,usz=blocks[b]; cache[b]=zlib.decompress(bzz[off:off+csz])
        return cache[b][o:o+sz].decode('utf-8','replace')
    return idx,get
def counts(bi):
    d=json.load(open(os.path.join(KJV,f'{bi}.json'))); return [len(d[str(c)]) for c in range(1,len(d)+1)]
def text(t):
    t=re.sub(r'</?(?:reference|hi|foreign|q|transChange)\b[^>]*>','',t); t=re.sub(r'<[^>]+>',' ',t); t=html.unescape(t); t=re.sub(r'\s+',' ',t).strip()
    return re.sub(r'\s+([.,;:!?)])',r'\1',t)
def paras(raw):
    parts=re.split(r'<div[^>]*sID="[^"]*"[^>]*type="x-p"[^>]*/>|<lb\s*/>|<p>|</p>',raw)
    out=[]
    for x in (re.sub(r'^-+\s*','',text(p)) for p in parts):
        if not x: continue
        # the source keeps each verse group as one paragraph; long ones are split between sentences so they read easily on a phone
        if len(x) <= 700: out.append(x); continue
        cur=''
        for snt in re.split(r'(?<=[.!?])\s+(?=[A-Z])', x):
            if cur and len(cur) + len(snt) > 480: out.append(cur); cur=snt
            else: cur=(cur + ' ' + snt).strip()
        if cur: out.append(cur)
    return out
VT=re.compile(r'<(?:title|hi)[^>]*>\s*Verses?\s+(\d+)(?:\s*[-\u2013]\s*(\d+))?\s*</(?:title|hi)>')
os.makedirs(OUT,exist_ok=True); total=0; nosec=[]
for t,books in [('ot',range(0,39)),('nt',range(39,66))]:
    idx,get=load(t); i=2
    for bi in books:
        cs=counts(bi); i+=1; out={}
        for c,nv in enumerate(cs,1):
            raw=[get(idx[i])]; i+=1; seen=set()
            for v in range(1,nv+1):
                e=idx[i]; i+=1
                if e[2] and e not in seen: seen.add(e); raw.append(get(e))
            raw=' '.join(raw)
            outline=[[text(a), text(b).strip('()')] for a,b in re.findall(r'<row>\s*<cell>(.*?)</cell>\s*<cell>(.*?)</cell>\s*</row>',raw,re.S)]
            ms=list(VT.finditer(raw)); secs=[]
            for k,m in enumerate(ms):
                a=int(m.group(1)); b=int(m.group(2) or a); body=raw[m.end(): ms[k+1].start() if k+1<len(ms) else len(raw)]
                body=re.sub(r'<chapter[^>]*/>','',body); ps=paras(body)
                if ps: secs.append([a,min(b,nv),ps])
            if not secs:
                body=re.sub(r'<table>.*?</table>','',raw,flags=re.S); body=re.sub(r'<title[^>]*>.*?</title>','',body,flags=re.S); ps=paras(body)
                if ps: secs=[[1,nv,ps]]; nosec.append(f'{bi}:{c}')
            if secs or outline: out[str(c)]={'o':outline,'s':secs}; total+=sum(len(' '.join(s[2])) for s in secs)
        json.dump(out,open(os.path.join(OUT,f'{bi}.json'),'w'),ensure_ascii=False,separators=(',',':'))
    assert i==len(idx)
print('chars',total,'chapters without Verses titles',len(nosec),nosec[:10])
