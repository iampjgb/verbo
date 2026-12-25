#!/usr/bin/env python3
"""International Standard Bible Encyclopedia (James Orr, ed., 1915, public domain), from the CrossWire module ISBE 2.2 -> data/isbe/ix1.gz and c0-1.gz ... (150 articles each).
Usage: python3 -I tools/books/isbe_build.py <raw.json written by isbe_read.py> <where to write E.json>
Same marks as tyn_build.py: a reference is \\ue000shown\\ue001Book c:v\\ue002, a link to another article \\ue003shown\\ue001number\\ue002; '# ' and '## ' are headings, '* ' a list item.
Changes: names in capitals are set in ordinary letters, book names in references are written out, the lists of contents at the top are left out (the page makes its own). The wording is not changed."""
import re,json,gzip,os,sys,html,collections
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
BK="Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Songs,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi,Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation".split(',')
OS="Gen,Exod,Lev,Num,Deut,Josh,Judg,Ruth,1Sam,2Sam,1Kgs,2Kgs,1Chr,2Chr,Ezra,Neh,Esth,Job,Ps,Prov,Eccl,Song,Isa,Jer,Lam,Ezek,Dan,Hos,Joel,Amos,Obad,Jonah,Mic,Nah,Hab,Zeph,Hag,Zech,Mal,Matt,Mark,Luke,John,Acts,Rom,1Cor,2Cor,Gal,Eph,Phil,Col,1Thess,2Thess,1Tim,2Tim,Titus,Phlm,Heb,Jas,1Pet,2Pet,1John,2John,3John,Jude,Rev".split(',')
BI=dict(zip(OS,BK)); LEN=[{c:len(v) for c,v in json.load(open(f'{R}data/bsb/{b}.json')).items()} for b in range(66)]; miss=collections.Counter()
SMALL=set('of the and in to for or on at by with from a an as'.split())
def title(n):
    def w(m):
        x=m[0]
        if re.fullmatch(r'[IVX]+',x) and x not in('I','V','X') and len(x)>1: return x
        return x[0].upper()+x[1:].lower()
    o=re.sub(r"[A-Z][A-Z']*",w,n); o=re.sub(r'-([A-Z])(?=[a-z])',lambda m:'-'+m[1].lower(),o)
    ws=o.split(' '); return ' '.join(x.lower() if i and x.lower() in SMALL and not ws[i-1].endswith((';',':')) else x for i,x in enumerate(ws))
def ref(os_,shown):
    a=os_.replace('Bible:','').split('-'); p=a[0].split('.'); bk=BI.get(p[0])
    if not bk: miss[p[0]]+=1; return None,shown
    b=BK.index(bk); c=p[1] if len(p)>1 else None; v=p[2] if len(p)>2 else None
    if not c or c not in LEN[b]: miss['chapter']+=1; return None,shown
    z=a[1].split('.') if len(a)>1 else None; q=f'{bk} {c}'
    if v and not (z and z[0]==p[0] and z[1]==c and v=='1' and ':' not in shown and int(z[2])>=LEN[b][c]-1): q+=':'+v+('-'+z[2] if z and len(z)>2 and z[0]==p[0] and z[1]==c and z[2]!=v else '')
    m=re.match(r'\s*((?:[1-3] ?)?[A-Z][a-z]+)\.? (?=\d)',shown); t=(('Psalm' if bk=='Psalms' else bk)+' '+shown[m.end():]) if m else shown
    return q,t.replace('-','\u2013')
A=[a for a in json.load(open(sys.argv[1])) if re.sub(r'<[^>]+>|\s','',a[1])]   # the module has 32 empty entries
N=[a[0] for a in A]; IX={}
for i,n in enumerate(N):
    for k in [n]+re.split(r'; ?',n): IX.setdefault(re.sub(r'[^A-Z0-9]','',k.upper()),i)
for i,n in enumerate(N):   # DEAD SEA, THE; PSALMS, BOOK OF; ELIHU (1): also under the plain name
    for k in (re.sub(r'\s*\(.*','',n),n.split(',')[0]): IX.setdefault(re.sub(r'[^A-Z0-9]','',k.upper()),i)
lost=collections.Counter(); NOT=set('LORD GOD JEHOVAH YAHWEH LITERATURE ISBE HDB BDB ERE HJP ZDMG MSS'.split())
def caps(x,me):   # "see ABILENE": the encyclopedia prints its own articles in capitals
    def f(m):
        t=m[0]; j=IX.get(re.sub(r'[^A-Z0-9]','',t)); return t if t in NOT or j is None or j==me else '\ue003%s\ue001%d\ue002'%(title(t),j)
    return ''.join(q if q[:1] in '\ue000\ue003' else re.sub(r"\b[A-Z][A-Z'\-]{3,}(?:,? (?:OF|THE|AND|IN|TO|[A-Z][A-Z'\-]{2,}))*\b",f,q) for q in re.split('([\ue000\ue003][^\ue002]*\ue002)',x))
def text(x,me):
    x=re.sub(r'</?hi[^>]*>|<lb/?>',lambda m:' ' if 'lb' in m[0] else '',x)
    def a(m):
        k,v,t=m[1],html.unescape(m[2]),html.unescape(m[3])
        if k=='osisRef': q,t=ref(v,t); return '\ue000%s\ue001%s\ue002'%(t,q) if q else t
        j=IX.get(re.sub(r'[^A-Z0-9]','',v.replace('ISBE:','').upper())); s=title(t) if t.isupper() else t
        if j is None: lost[v]+=1
        return s if j is None or j==me else '\ue003%s\ue001%d\ue002'%(s,j)
    x=re.sub(r'<ref (osisRef|target)="([^"]*)">(.*?)</ref>',a,x,flags=re.S); assert '<' not in x,x[:200]
    x=html.unescape(x); x=re.sub('\ue002,(?=\ue000)','\ue002, ',x); x=re.sub(r'\s+',' ',x).strip(); return x if x.isupper() else caps(x,me)
plain=lambda s:re.sub('\ue001[^\ue002]*\ue002','',s).replace('\ue000','').replace('\ue003','')
EN=r'(?:[IVXL]{1,6}\.|[A-Z]\.|\d{1,2}\.|\(\d{1,2}\)|\([a-z]\)|\([ivx]+\))'
def head(p):   # 0 no heading, 1 main, 2 lesser
    if '\ue000' in p or len(p)>110: return 0
    m=re.match(EN+r' ?(.+)$',p)
    if m and (p[-1] in ':.' and len(p)<=100 and not re.search(r'[.;] [A-Z]',m[1]) or m[1].isupper()) and not (p[0]=='(' and len(p)>80): return 1 if re.match(r'[IVXL]{1,6}\.|[A-Z]\.',p) else 2
    if re.fullmatch(r"[A-Z][A-Z ,'\-]{3,60}[.:]?",p): return 1
    return 0
nk=lambda s:re.sub(r'[^a-z]','',re.sub('^'+EN,'',s).lower()); E=[]; cont=0; st=collections.Counter()
for i,(n,x) in enumerate(A):
    ps=[text(p,i) for p in re.findall(r'<p>(.*?)</p>',x,re.S)]; ps=[p for p in ps if p and not re.match(r'CONTENTS?(?:[.:]?$| \([A-Z1I]\))|={5,}',p,re.I)]
    looks=lambda p:len(plain(p))<=110 and (re.match(EN+' ?',p) or re.fullmatch(r'LITERATURE[.:]?',p)) and not p.endswith(':')
    a=next((k for k,p in enumerate(ps[:4]) if looks(p)),None)
    if a is not None:   # the list of contents: a run of short numbered lines whose names come again below as headings
        b=a
        while b<len(ps) and looks(ps[b]) and not (head(ps[b]) and b+1<len(ps) and len(plain(ps[b+1]))>200 and b>a+1): b+=1
        run=ps[a:b]; later={nk(plain(p)) for p in ps[b:] if len(plain(p))<=110}|{nk(plain(p)[:len(plain(q))+4]) for p in ps[b:b+400] for q in run if plain(p).lower().startswith(plain(q).lower().rstrip('.')) }
        if len(run)>=3 and sum(nk(plain(p)) in later for p in run)>=len(run)*.4: ps=ps[:a]+ps[b:]; cont+=1
    say=''   # the sound of the name, as the encyclopedia spells it: mel-a-ti'-a
    m=re.match(r"((?:[a-z][a-z'`\-]*)(?:,? -?[a-z][a-z'`\-]*){0,8})\s*(?=\(|: ?|\. ?See |\.$)",ps[0]) if ps else None
    if m and ("'" in m[1] or ' ' not in m[1]) and m[1] not in('see','a','the'):
        say=m[1]; q=ps[0][m.end():].lstrip(' :.'); ps[0]=q
        if not q: ps=ps[1:]
        elif q[0].islower(): ps[0]=q[0].upper()+q[1:]
    o=[]
    for p in ps:
        h=head(plain(p)) if '\ue000' not in p else 0
        if h:
            t=p.rstrip(' .:'); t=re.sub(r'^('+EN+r') ?(.+)$',lambda m:m[1]+' '+(title(m[2]) if m[2].isupper() else m[2]),t) if re.match(EN,t) else title(t); o.append('#'*h+' '+t); st['h%d'%h]+=1; continue
        m=re.match(r'\((\d{1,2})\) (.+)$',p,re.S); o.append('* %s. %s'%(m[1],m[2]) if m else p)
    if len(o)>1 and re.fullmatch(r'\(.*\)[:.,]?',plain(o[0])) and o[1][0] not in '#*': o[:2]=[o[0]+' '+o[1]]   # the Hebrew and Greek forms, and the text they belong to
    # a heading from a list of contents: nothing under it, and the same heading comes again later
    o=[p for k,p in enumerate(o) if not(p.startswith('#') and k+1<len(o) and o[k+1].startswith('#') and p in o[k+1:])]
    # a heading with nothing under it at the end
    while o and o[-1].startswith('#'): o.pop()
    E.append([title(n),o]+([say] if say else []))
def snip(e):
    t=[plain(p) for p in e[1] if not p.startswith('#')]; s=t[0] if t else ''
    if re.fullmatch(r'\(.*\)[:.,]?',s) and len(t)>1: s=t[1]
    s=re.sub(r'^\((?:[^()]|\([^()]*\))*\)[:.,;]? *(?=\S)','',s)
    if len(s)<30 and len(t)>1: s=next((x for x in t if len(x)>45),s)   # only the sound of the word, or a label
    s=re.sub(r'^\* ?(\d+\. )?|^\d+\. ','',s); s=s[:1].upper()+s[1:]; return s if len(s)<=90 else re.sub(r'\s+\S*$','',s[:90])+'\u2026'
def see(e):
    if len(e[1])!=1 or len(plain(e[1][0]))>140: return None
    m=re.findall('\ue003[^\ue001]*\ue001(\\d+)\ue002',e[1][0]); return [int(m[0]),0] if len(m)==1 and re.search(r'\b[Ss]ee \ue003[^\ue002]*\ue002[^\ue003]{0,6}$',e[1][0]) else None
def put(f,o): d=json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(); g=gzip.compress(d,9,mtime=0); open(R+f,'wb').write(g); return len(g)
os.makedirs(R+'data/isbe',exist_ok=True); n=[put('data/isbe/c%d-1.gz'%(c//150),E[c:c+150]) for c in range(0,len(E),150)]
ix=put('data/isbe/ix1.gz',[[e[0],snip(e)]+(see(e) or []) for e in E]); json.dump(E,open(sys.argv[2],'w'),ensure_ascii=False)
print(len(E),'articles, chunks',len(n),sum(n),'largest',max(n),'index',ix,'contents removed',cont,dict(st),'pointers',sum(bool(see(e)) for e in E),'\nrefs lost',miss.most_common(12),'links lost',sum(lost.values()),lost.most_common(12))
