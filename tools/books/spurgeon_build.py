#!/usr/bin/env python3
"""Spurgeon, Morning and Evening -> data/books/morning-and-evening.epub, one section a day. Source: the month files at https://www.ccel.org/s/spurgeon/morn_eve/ ("Public Domain -- Copy Freely"), saved as 01AM.html ... 12PM.html.
Usage: python3 tools/books/spurgeon_build.py <folder>. Only the typing is tidied: dashes, quotation marks and italics."""
import re,html,zipfile,os,sys
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; MN='January February March April May June July August September October November December'.split()
def nice(s):
    s=re.sub(r'\s+',' ',s).strip(); s=re.sub(r'\s*--+\s*','\u2014',s); s=re.sub(r"(^|[\s(\[\u2014]_?|(?<=[\s(\u2014])_)\"\s?(?=\S)",lambda m:m[1]+'\u201c',s).replace('"','\u201d'); s=re.sub(r"(^|[\s(\[\u2014\u201c_])'(?!(?:tis|twas|twill|gainst|neath|mid|mong|Tis|Twas)\b)",lambda m:m[1]+'\u2018',s).replace("'",'\u2019')
    s=html.escape(s,quote=False); return re.sub(r'_([^_]+)_',r'<i>\1</i>',s)
def month(f):
    t=html.unescape(open(f,encoding='latin-1').read()); t=t[t.index('<pre>')+5:]; t=t.split('</pre>')[0]; out={}
    for q in re.split(r'(?m)^\*\s*(?=\d\d/\d\d)',t)[1:]:
        h,b=q.split('\n',1); m,d=map(int,re.match(r'(\d\d)/(\d\d)',h).groups()); B=[x for x in re.split(r'\n[ \t]*\n|\n(?=   \S)',b.replace('\r','')) if x.strip()]; out[(m,d)]=B
    return out
def day(B):
    # the verse comes first, with its reference at the end of it or on its own line
    k=next(i for i,x in enumerate(B[:4]) if re.search(r'--\s*\d?\s*[A-Z][A-Za-z ]+\.? \d+',x)); head=' '.join(B[:k+1]); q,ref=re.match(r'(.*?)--\s*((?:\d\s*)?[A-Z][^"]*)$',re.sub(r'\s+',' ',head).strip()).groups(); return nice(q),nice(ref),B[k+1:]
def body(P):
    o=''
    for x in P:
        L=[l for l in x.split('\n') if l.strip()]
        verse=len(L)>1 and max(map(len,L))<58 and sum(len(l.strip()) for l in L)/len(L)<46
        o+='<blockquote><p>'+'<br/>'.join(nice(l) for l in L)+'</p></blockquote>' if verse else '<p>'+nice(x)+'</p>'
    return o
if __name__=='__main__':
    A,E={},{}
    for m in range(1,13): A.update(month(f'{sys.argv[1]}/{m:02d}AM.html')); E.update(month(f'{sys.argv[1]}/{m:02d}PM.html'))
    days=[(m,d) for m in range(1,13) for d in range(1,[31,29,31,30,31,30,31,31,30,31,30,31][m-1]+1)]; miss=[x for x in days if x not in A or x not in E]; print('days',len(days),'missing',miss)
    F={}; 
    for x in days:
        s=''
        for n,S in(('Morning',A),('Evening',E)):
            if x not in S: continue
            q,r,P=day(S[x]); assert P,x; s+=f'<h2 id="{n.lower()}">{n}</h2><blockquote><p>{q}</p><p>{r}</p></blockquote>'+body(P)
        F[x]=f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>{MN[x[0]-1]} {x[1]}</title></head><body><h1>{MN[x[0]-1]} {x[1]}</h1>{s}</body></html>'
    fn=lambda x:f'd{x[0]:02d}{x[1]:02d}.xhtml'
    ab='<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml"><head><title>About this book</title></head><body><h1>About this book</h1><p>Charles Haddon Spurgeon (1834\u20131892) wrote a short reading for the morning and the evening of every day of the year.</p><p>The text is in the public domain. It was scanned and corrected by Ernie Stefanik and shared by Mark Fuller of the Bible Foundation, and comes from the Christian Classics Ethereal Library, ccel.org, marked \u201cPublic Domain, Copy Freely\u201d. For Verbo, only the typing was tidied: dashes, quotation marks and italics.</p></body></html>'
    nav=''.join(f'<li><a href="{fn((m,1))}">{MN[m-1]}</a><ol>'+''.join(f'<li><a href="{fn((m,d))}">{MN[m-1]} {d}</a></li>' for (a,d) in days if a==m)+'</ol></li>' for m in range(1,13))
    P=R+'data/books/morning-and-evening.epub'; z=zipfile.ZipFile(P,'w',zipfile.ZIP_DEFLATED,compresslevel=9); I=lambda n:zipfile.ZipInfo(n,(2026,12,24,0,0,0))
    def w(n,t,c=zipfile.ZIP_DEFLATED): i=I(n); i.compress_type=c; z.writestr(i,t)
    w('mimetype','application/epub+zip',zipfile.ZIP_STORED); w('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
    al=[fn(x) for x in days]; w('OEBPS/content.opf','<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">verbo-morning-and-evening</dc:identifier><dc:title>Morning and Evening</dc:title><dc:creator>C. H. Spurgeon</dc:creator><dc:language>en</dc:language><meta property="dcterms:modified">2026-12-24T00:00:00Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="about" href="about.xhtml" media-type="application/xhtml+xml"/>'+''.join(f'<item id="{f[:-6]}" href="{f}" media-type="application/xhtml+xml"/>' for f in al)+'</manifest><spine>'+''.join(f'<itemref idref="{f[:-6]}"/>' for f in al)+'<itemref idref="about"/></spine></package>')
    w('OEBPS/nav.xhtml',f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Contents</title></head><body><nav epub:type="toc"><ol>{nav}<li><a href="about.xhtml">About this book</a></li></ol></nav></body></html>'); w('OEBPS/about.xhtml',ab)
    for x in days: w('OEBPS/'+fn(x),F[x])
    z.close(); print(os.path.getsize(P)//1024,'KB')
