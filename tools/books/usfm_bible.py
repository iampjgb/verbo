#!/usr/bin/env python3
"""Turns a USFM Bible from eBible.org into data/<code>/0.json to 65.json (chapter: list of verses), the shape of data/asd.
  python3 -I tools/books/usfm_bible.py cebocb_usfm.zip ceb
The words are never changed: headings, psalm titles, notes and cross-references are left out, lines of poetry are joined by a space.
Verses that a Bible joins (\\v 3-4) stand at the first number; the rest are ''. So is a verse a Bible leaves out. The number of verses follows data/bsb."""
import sys,re,json,zipfile,os
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
ID='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
DROP=r'\\(?:id|ide|h|toc\d|mt\d?|ms\d?|mr|s\d?|r|sr|d|cl|cp|cd|rem|sp|qa|sts|ip|is\d?|th\d|thr\d)\b[^\n]*'
z=zipfile.ZipFile(sys.argv[1]); code=sys.argv[2]; out=R+'data/'+code+'/'; os.makedirs(out,exist_ok=True); seen=set(); joined=[]; odd=[]; tot=0
for n in z.namelist():
    if not n.endswith('.usfm'): continue
    t=z.read(n).decode('utf-8-sig').replace('\r',''); k=re.match(r'\\id (\w+)',t)[1]
    if k not in ID: continue
    b=ID.index(k); seen.add(b); B=json.load(open(f'{R}data/bsb/{b}.json')); o={}
    t=re.sub(r'\\(f|x|fe)\s.*?\\\1\*','',t,flags=re.S); t=re.sub(r'\\(fm|rq|va|vp|ca)\s.*?\\\1\*','',t,flags=re.S); t=re.sub(DROP,'',t)
    for c in re.split(r'\\c\s+',t)[1:]:
        m=re.match(r'(\d+)',c); ch=m[1]; V=['']*len(B.get(ch,[])); pre=re.split(r'\\v\s+',c[m.end():])
        if re.sub(r'\\\+?[a-z]+\d*\*?','',pre[0]).strip(): odd.append((k,ch,'text before verse 1',pre[0].strip()[:60]))
        for v in pre[1:]:
            m=re.match(r'(\d+)(?:\s*-\s*(\d+))?\s*',v); x=re.sub(r'\n\s*\\[a-z]+\d*(?=\s|$)',' ','\n'+v[m.end():]); x=re.sub(r'\\\+?[a-z]+\d*(?:\*| )','',x); x=re.sub(r'\\\+?[a-z]+\d*\*?',' ',x); x=re.sub(r'\s+',' ',x.replace('\u200b','')).strip()
            a=int(m[1]); 
            if a>len(V): odd.append((k,ch,a,'past the last BSB verse',x[:60])); (V and x) and V.__setitem__(-1,(V[-1]+' '+x).strip()); continue
            if V[a-1]: odd.append((k,ch,a,'twice'))
            V[a-1]=(V[a-1]+' '+x).strip(); tot+=1
            if m[2]: joined.append((b,int(ch),a,int(m[2])))
        o[ch]=V
    # 2 Corinthians 13 has 13 verses in the Biblica Bibles: their 12 is 12 and 13 here, their 13 is 14
    if k=='2CO' and len(o['13'])==14 and not o['13'][13]: o['13'][13]=o['13'][12]; o['13'][12]=''; joined.append((b,13,12,13))
    if set(o)!=set(B): odd.append((k,'chapters differ'))
    json.dump(o,open(out+f'{b}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
J={(b,c,v) for b,c,a,z2 in joined for v in range(a+1,z2+1)}
gap=[(ID[b],c,i+1) for b in range(66) for c,V in json.load(open(out+f'{b}.json')).items() for i,x in enumerate(V) if not x and (b,int(c),i+1) not in J]
print(code,'books',len(seen),'verses with text',tot,'joined away',len(J),'left out',len(gap),gap,'\nodd',len(odd),odd[:20])
