#!/usr/bin/env python3
"""Section titles of a Bible that has its own, from its USFM, into data/heads-<code>.json: the shape of data/heads.json,
{book: {chapter: [[verse, title], [verse, psalm title, 'd'], [verse, letter, 'qa']]}}.
  python3 -I tools/books/heads_build.py <zip or folder> asd
The words are never changed: only notes, line-break marks (//) and parallel references are left out. Two titles at one verse (a big one and a small one) are joined with a colon."""
import sys,re,json,zipfile,os,glob
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
ID='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
B=list(json.load(open(R+'data/heads.json'))); assert len(B)==66
src,code=sys.argv[1:3]
if os.path.isdir(src): T=[open(f,encoding='utf-8-sig').read() for f in glob.glob(src+'/**/*.usfm',recursive=True)]
else: z=zipfile.ZipFile(src); T=[z.read(n).decode('utf-8-sig') for n in z.namelist() if n.endswith('.usfm')]
def clean(x):
    x=re.sub(r'\\(f|x|fe)\s.*?\\\1\*','',x,flags=re.S); x=re.sub(r'\\\+?[a-z]+\d*\*','',x); x=re.sub(r'\\\+?[a-z]+\d*\s?','',x); x=x.replace('//',' ').replace('\u200b','')
    x=re.sub(r'[ \t\r\n]+',' ',x).strip(); return re.sub(r'\s+',' ',x.replace('\u00a0',' ')).replace("ʼ",'’')
out={b:{} for b in B}; n=dict(s=0,d=0,qa=0); odd=[]
for t in T:
    t=t.replace('\r',''); k=re.match(r'\\id (\w+)',t)[1]
    if k not in ID: continue
    i=ID.index(k); b=B[i]; V=json.load(open(f'{R}data/bsb/{i}.json')); t=re.sub(r'\\(f|x|fe)\s.*?\\\1\*','',t,flags=re.S)
    ch=0; v=0; wait=[]
    for m in re.finditer(r'\\(c|v|s\d?|sp|ms\d?|d|qa)\b[ \n]*([^\n\\]*(?:\\(?!(?:c|v|s\d?|sp|ms\d?|mr|r|d|qa|p|pi\d?|m|mi|q\d?|b|li\d?|cl|sr)\b)[^\n\\]*)*)',t):
        g,x=m[1],m[2]
        if g=='c':
            # a title inside the last verse heads the next chapter (1 Corinthians 12:31, Nehemiah 7:73)
            if wait: odd.append((k,ch,'moved to the next chapter',[w[1] for w in wait]))
            ch=int(re.match(r'\d+',x)[0]); v=0; continue
        if g=='v':
            v=int(re.match(r'\d+',x)[0])
            if wait:
                if v>len(V[str(ch)]): odd.append((k,ch,v,'past the last verse')); v=len(V[str(ch)])
                # speakers in the Song of Songs: one who only has the end of the verse before is left out
                sp=[w for w in wait if w[0]=='sp']; wait=[w for w in wait if w[0]!='sp' or w is sp[-1]]
                L=out[b].setdefault(str(ch),[]); s=[w for w in wait if w[0] in ('s','sp')]
                for w in wait:
                    if w[0]=='d': L.append([v,w[1],'d']); n['d']+=1
                    if w[0]=='qa': L.append([v,w[1],'qa']); n['qa']+=1
                if s:
                    a=s[0][1]
                    for w in s[1:]: a=a.rstrip(':')+': '+w[1]
                    L.append([v,a]); n['s']+=1
                wait=[]
            continue
        x=clean(x)
        if x and ch and not g.startswith('ms'): wait.append((g if g in ('sp','d','qa') else 's',x))
json.dump({b:{c:sorted(out[b][c],key=lambda h:h[0]) for c in sorted(out[b],key=int)} for b in B},open(f'{R}data/heads-{code}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(code,n,'chapters',sum(len(x) for x in out.values()),'odd',len(odd),odd[:12],os.path.getsize(f'{R}data/heads-{code}.json'))
