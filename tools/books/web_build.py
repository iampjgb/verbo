#!/usr/bin/env python3
"""World English Bible, 66 books -> data/web/<book>.json, same shape as data/kjv. Source: https://ebible.org/Scriptures/eng-web_usfm.zip (the standard edition, with the name Yahweh; the file engwebp is another edition) (public domain).
Usage: python3 tools/books/web_build.py <folder with the unpacked .usfm files>. The words are never changed (the name World English Bible may only be used for the unchanged text):
notes, headings, psalm titles and Strong's tags are left out, and Romans 14:24-26 goes to 16:25-27, where the other Bibles in Verbo have it."""
import re,glob,json,os,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
def book(t):
    t=re.sub(r'\\(f|x|fe)\s.*?\\\1\*','',t,flags=re.S)
    t=re.sub(r'\\\+?w\s+([^\\|]*?)(\|[^\\]*?)?\\\+?w\*',r'\1',t,flags=re.S)
    t=re.sub(r'\\\+?(wj|nd|add|qs|wh|bk|sc|it|tl|qt|k|em)(\*|\s)','',t)   # a closing marker never takes the space after it
    out={}; c=v=None
    for m in re.finditer(r'\\([a-z]+\d?)\*?[ \n]?([^\\]*)',t):
        k,x=m[1],m[2]
        if k=='c': c=str(int(re.match(r'\s*(\d+)',x)[1])); out[c]={}; v=None
        elif k=='v': n,x=re.match(r'\s*(\d+)\s*(.*)',x,re.S).groups(); v=int(n); out[c][v]=x
        elif k in('d','ms1','cl','mt1','mt2','mt3','s1','sp','h','toc1','toc2','toc3','id','ide','rem','r'): continue
        elif c and v: out[c][v]+=' '+x
    cl=lambda x:re.sub(r'\s+([,.;:!?”’)])',r'\1',re.sub(r'\s+',' ',x)).strip()
    return {c:[cl(d.get(i,'')) for i in range(1,max(d)+1)] for c,d in out.items()}
if __name__=='__main__':
    IDS='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()   # the 66 books only
    F=[glob.glob(sys.argv[1]+'/*-'+i+'*.usfm') for i in IDS]; assert all(len(f)==1 for f in F),F; F=[f[0] for f in F]
    B=[book(open(f,encoding='utf-8-sig').read()) for f in F]
    r=B[44]
    if len(r['14'])==26: r['16']=r['16'][:24]+['']*(24-len(r['16'][:24]))+r['14'][23:]; r['14']=r['14'][:23]
    os.makedirs(R+'data/web',exist_ok=True)
    for i,b in enumerate(B): json.dump(b,open(R+f'data/web/{i}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
