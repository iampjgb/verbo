#!/usr/bin/env python3
"""Smith's Bible Dictionary (1884, public domain) -> data/smith.gz: [[name, [paragraphs]], ...] in A to Z order. Source: the CrossWire SWORD module Smith.
Usage: python3 tools/books/smith_build.py <unpacked module folder>"""
import struct,re,json,gzip,os,sys,html
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; P=sys.argv[1]+'/modules/lexdict/rawld/smith/smith'
I=open(P+'.idx','rb').read(); D=open(P+'.dat','rb').read()
SM={'or','of','the','and','in','to','a','at','on','for','from','with'}
def case(n):
    if n!=n.upper(): return n
    w=re.sub(r"[A-Za-z]+",lambda m:m[0].capitalize(),n.lower()); w=re.sub(r"(?<=[’'])S\b",'s',w)
    return re.sub(r'(?<=[ (])(Or|Of|The|And|In|To|A|At|On|For|From|With)\b',lambda m:m[0].lower(),w)
def cut(s):
    out=[]
    s=re.sub(r'<scripRef[^>]*>(.*?)</scripRef>',lambda m:re.sub(r'\s+',' ',m[1]),s,flags=re.S); s=re.sub(r'</?i>','',s); s=re.sub(r'<term>(.*?)</term>',lambda m:case(m[1]),s,flags=re.S)
    k=[0]
    def li(m): k[0]+=1; return '\n\n%d. '%k[0]
    parts=re.split(r'<ol>',s); s=parts[0]
    for q in parts[1:]: k[0]=0; s+=re.sub(r'<li>\s*',li,q)
    s=re.sub(r'<li>\s*','\n\n',s); s=re.sub(r'</(li|ol)>','\n\n',s); assert '<' not in re.sub(r'<(?=\s|\d)','',s),s[:200]
    s=re.sub(r"\b[A-Z][A-Z'’-]{3,}\b",lambda m:m[0] if re.fullmatch(r'[IVXLC]+|INRI',m[0]) else '-'.join(x.capitalize() for x in m[0].split('-')),s)   # names in capitals become ordinary names
    s=html.unescape(s).replace('\xa0',' ').replace(':--',':').replace('--','\u2014')
    s=re.sub(r"(?<=\w)'(?=\w)",'\u2019',s); s=re.sub(r"(?<=s)'(?=\s)",'\u2019',s); s=re.sub(r'(^|[\s(\u2014])"',lambda m:m[1]+'\u201c',s).replace('"','\u201d'); s=re.sub(r"(^|[\s(\u2014\u201c])'",lambda m:m[1]+'\u2018',s).replace("'",'\u2019')
    for p in re.split(r'\n\s*\n',s):
        p=re.sub(r'\s+',' ',p).strip(); p=re.sub(r'\s+([,;.)])',r'\1',p); p=re.sub(r'\(\s+','(',p)
        if p and not re.fullmatch(r'\d+\.',p): out.append(p)
    return out
E=[]
for i in range(len(I)//6):
    o,l=struct.unpack('<IH',I[i*6:i*6+6]); r=D[o:o+l]
    try: r=r.decode('utf8')
    except UnicodeDecodeError: r=r.decode('cp1252')
    n,_,b=r.partition('\n'); n=case(re.sub(r'\s+',' ',n).strip()); b=cut(b)
    if not n or not b: continue
    # a very long article reads better in shorter paragraphs: break at its own numbered or (1) points is left as it is
    E.append([n,b])
E.sort(key=lambda e:re.sub(r'[^a-z]','',e[0].lower())); open(R+'data/smith.gz','wb').write(gzip.compress(json.dumps(E,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)); print(len(E),os.path.getsize(R+'data/smith.gz')//1024,'KB')
