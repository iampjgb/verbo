#!/usr/bin/env python3
"""Josephus, Wars of the Jews -> data/books/wars-of-the-jews.epub, one section a chapter.
Source: tlg0526.tlg004.perseus-eng2.xml from github.com/PerseusDL/canonical-greekLit (CC BY-SA 4.0; keep the credit), William Whiston's translation as printed in 1856.
Usage: python3 -I tools/books/wars_build.py <the xml file>. Only the typing is tidied: headings in sentence case (wars_heads.txt), quotation marks, spaces, and the slips of the scan listed in FIX. No word is modernised.
Every paragraph number has an id: s3 is Whiston's section 3 of the chapter (what dictionaries cite), n288 the standard section number."""
import re,html,zipfile,os,sys
import xml.etree.ElementTree as ET
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(H)); N='{http://www.tei-c.org/ns/1.0}'
# letters the scan read wrongly, whole words only; checked one by one in their sentences
FIX=dict(x.split(' ',1) for x in 'aftrighted affrighted;decollatlon decollation;lierod Herod;secptre sceptre;treament testament;turnouts tumors;mastere mastered;pompons pompous;otters others;advantge advantage;tipper upper;impeity impiety;rightings fightings;sheild shield;discontinuned discontinued;arrmy army;couldd could;profiled profited;eneimies enemies;prefered preferred;cutoff cut off;sence since;deploy destroy;Oabinius Gabinius;Engaddl Engaddi;Asealon Ascalon;Hyrcanas Hyrcanus;Malithus Malichus;Maliehus Malichus;Mariamac Mariamne;Pheroas Pheroras;Straho Strabo;Sirabe Strabo;Byzantiam Byzantium;Ptolenlais Ptolemais;Emnaus Emmaus;Suttonius Suetonius;Suelonius Suetonius;Puetonius Suetonius;Menmon Memnon;Petronins Petronius;Saturninns Saturninus;Pomponins Pomponius;Paulinns Paulinus;Spanhelm Spanheim;Tacitas Tacitus;Artemisins Artemisius;Henlochi Heniochi;Illyrlans Illyrians;Daeians Dacians;Akica Africa;Antiochtans Antiochians;Epiphaues Epiphanes;Denteronomy Deuteronomy;Tariehete Taricheae;Tarichete Taricheae;Tarichere Taricheae;Tarichem Taricheae;Tarichese Taricheae;Ganlonitis Gaulonitis;Priseus Priscus;Urnmidius Ummidius;Esscue Essene;Augtus Augustus;Pompelna Pompeius;Procumatia Procymatia;Seythopous Scythopolis;Cateehes Cateches;Scleucia Seleucia;Selcucia Seleucia;Semechouitis Semechonitis;Hyperberetens Hyperbereteus;Bnt But;Gisehala Gischala;Herodlum Herodium;Sealiger Scaliger;Seopus Scopus;Hipplicus Hippicus;Tereutius Terentius;Ailtiochus Antiochus;Fontellis Fonteius;Ternpli Templi;Arehelaus Archelaus;Cureanus Cumanus;Paeorus Pacorus;Machorus Macherus;Eithynia Bithynia'.split(';'))
HEAD=dict(l.rstrip('\n').split('|',1) for l in open(H+'/wars_heads.txt',encoding='utf-8') if l[0]!='#')
SHORT=lambda t: re.split(r'/|;|\. |\.$',re.sub(r'\{n\}','',t))[0].rstrip(' ,')
FULL=lambda t: t.replace('/','')
def tidy(s): return re.sub(r'(?<=[a-z])\.(?=[A-Z][a-z])','. ',re.sub(r' ,\s*(?=\w)',', ',re.sub(r' +([;:,.?!])(?=\s|$)',r'\1',s.replace("'",'\u2019').replace('--','\u2013'))))
def esc(s): return html.escape(tidy(re.sub(r'\s+',' ',s or '')),quote=False)
class Ch:
    def __init__(s): s.p=[]; s.notes=[]
def inl(e,c):
    o=esc(e.text)
    for x in e:
        t=x.tag.replace(N,'')
        if t=='note': c.notes.append(inl(x,c).strip()); n=len(c.notes); o=o.rstrip()+f'<a epub:type="noteref" href="#fn{n}">{n}</a>'
        elif t=='q': a,b=('\u2018','\u2019') if x.get('rend')=='single' else ('\u201c','\u201d'); o+=a+inl(x,c).strip()+b
        elif t in('emph','foreign','title','term'): o+='<i>'+inl(x,c)+'</i>'
        elif t in('gloss','placeName','date','ref'): o+=inl(x,c)
        elif t in('lb','milestone'): o+=' '
        else: raise SystemExit('unknown '+t)
        o+=esc(x.tail)
    return re.sub(r'(</a>) +([,.;:])',r'\1\2',re.sub(r' {2,}',' ',o))
def caps(s):
    # printed books set the first word or two of a chapter in capitals
    m=re.match(r"((?:[A-Z\u2019]+\b[ ,]*)+)(?=[^A-Z]|[A-Z][a-z])",s)
    if not m or len(re.sub('[^A-Z]','',m[1].split()[0]))<2: return s
    w=m[1]; f=w.split(' ',1); k=f[0][0]+f[0][1:].lower()+(' '+f[1].lower() if len(f)>1 and f[1] else ' ' if len(f)>1 else ''); CAPS.append((w,k)); return k+s[len(w):]
CAPS=[]
def read(f):
    t=open(f,encoding='utf-8').read()
    h=t.index('<body'); n=0
    for a,b in FIX.items(): q,k=re.subn(r'\b'+a+r'\b',b,t[h:]); assert k,a; t=t[:h]+q; n+=k
    print('scan slips put right',n)
    out=[]
    for b in ET.fromstring(t.encode()).iter(N+'div'):
        if b.get('subtype')!='book': continue
        c=None; bk=b.get('n')
        for d in b:
            if d.get('subtype')!='section': continue
            first=True; wn=None
            for x in d:
                g=x.tag.replace(N,'')
                if g=='milestone' and x.get('unit')=='Whiston_chapter': c=Ch(); c.id=bk+'.'+x.get('n').replace('pr.','0'); out.append(c)
                elif g=='milestone': wn=x.get('n')
                elif g=='head':
                    nt=x.find(N+'note')
                    if nt is not None: c0=Ch(); c0.id=c.id if c else ''; pend=inl(nt,c0).strip(); (c or HOLD).notes.append(pend)
                elif g=='p':
                    s=inl(x,c).strip(); s=re.sub(r'^(<a [^>]*>\d+</a>)?\s*',lambda m:m[0].strip(),s); lead=re.match(r'<a [^>]*>\d+</a>',s); lead=lead[0] if lead else ''; s=lead+caps(s[len(lead):].strip())
                    c.p.append((f'<p id="s{wn}"><span id="n{d.get("n")}"></span><b>{wn}.</b> ' if first else '<p>')+s+'</p>'); first=False
                else: raise SystemExit('unknown block '+g)
    return out
HOLD=Ch()
X=lambda t,b:f'<?xml version="1.0" encoding="utf-8"?><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>{html.escape(t)}</title></head><body>{b}</body></html>'
if __name__=='__main__':
    C=read(sys.argv[1]); assert not HOLD.notes; assert [c.id for c in C]==[k for k in HEAD if k[-1] not in 'bt']
    fn=lambda c:'c'+c.id.replace('.','-')+'.xhtml'; F={}; nav=''
    for c in C:
        b,k=c.id.split('.'); h=FULL(HEAD[c.id]).replace('{n}','<a epub:type="noteref" href="#fn1">1</a>')
        top=(f'<h1>Book {b}</h1><p><i>{HEAD[b+".b"]}.</i></p>' if k==('0' if b=='1' else '1') else '')
        F[c]=X(f'Book {b}, chapter {k}',top+(f'<h2>Preface</h2>' if k=='0' else f'<h2>Chapter {k}</h2><h3>{h}</h3>')+''.join(c.p)+''.join(f'<aside epub:type="footnote" id="fn{i+1}"><p>{n}</p></aside>' for i,n in enumerate(c.notes)))
    for b in '1234567':
        L=[c for c in C if c.id[0]==b]; nav+=f'<li><a href="{fn(L[0])}">Book {b}. {HEAD[b+".t"]}</a><ol>'+''.join(f'<li><a href="{fn(c)}">'+('Preface' if c.id=='1.0' else c.id.split('.')[1]+'. '+html.escape(SHORT(HEAD[c.id]),quote=False))+'</a></li>' for c in L)+'</ol></li>'
    ab='<h1>About this book</h1><p>Flavius Josephus was a Jewish priest who led troops in Galilee against Rome, was captured, and later wrote this history of the war of AD 66 to 73. He saw much of it himself, including the siege of Jerusalem, but he wrote as a guest of the Roman emperors, so he is not a neutral witness.</p><p>William Whiston translated it in 1737. The notes are his too. They show the views of his time, and some of what he says about the Jewish people is harsh and unfair.</p><p>The numbers are book, chapter and section. A dictionary that says \u201cWars 6.5.3\u201d or \u201cBJ, VI, v, 3\u201d means book 6, chapter 5, section 3.</p><p>The text is from the Perseus Digital Library at Tufts University, https://www.perseus.tufts.edu/, taken from the edition of 1856 and shared under CC BY-SA 4.0. The source file is at https://github.com/PerseusDL/canonical-greekLit. For Verbo, headings were set in ordinary letters, and quotation marks, spacing and slips of the scan were tidied, and the seven books were given short titles in the contents list. This edition is shared under the same licence.</p>'
    P=R+'/data/books/wars-of-the-jews.epub'; z=zipfile.ZipFile(P,'w',zipfile.ZIP_DEFLATED,compresslevel=9)
    def w(n,t,c=zipfile.ZIP_DEFLATED): i=zipfile.ZipInfo(n,(2026,12,25,0,0,0)); i.compress_type=c; z.writestr(i,t)
    w('mimetype','application/epub+zip',zipfile.ZIP_STORED); w('META-INF/container.xml','<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
    al=[fn(c) for c in C]; w('OEBPS/content.opf','<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">verbo-wars-of-the-jews</dc:identifier><dc:title>Wars of the Jews</dc:title><dc:creator>Flavius Josephus</dc:creator><dc:language>en</dc:language><dc:rights>CC BY-SA 4.0, Perseus Digital Library</dc:rights><meta property="dcterms:modified">2026-12-25T00:00:00Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="about" href="about.xhtml" media-type="application/xhtml+xml"/>'+''.join(f'<item id="{f[:-6]}" href="{f}" media-type="application/xhtml+xml"/>' for f in al)+'</manifest><spine>'+''.join(f'<itemref idref="{f[:-6]}"/>' for f in al)+'<itemref idref="about"/></spine></package>')
    w('OEBPS/nav.xhtml',X('Contents',f'<nav epub:type="toc"><ol>{nav}<li><a href="about.xhtml">About this book</a></li></ol></nav>')); w('OEBPS/about.xhtml',X('About this book',ab))
    for c in C: ET.fromstring(F[c].encode()); w('OEBPS/'+fn(c),F[c])
    z.close(); print(len(C),'chapters',sum(len(c.p) for c in C),'paragraphs',sum(len(c.notes) for c in C),'notes',os.path.getsize(P)//1024,'KB'); 
    if '-v' in sys.argv: print(CAPS); print([SHORT(HEAD[c.id]) for c in C])
