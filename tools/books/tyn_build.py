#!/usr/bin/env python3
"""Tyndale Open Study Notes (2022) -> data/intros1.gz, the introduction to each of the 66 books, and Tyndale Open Bible Dictionary (2023) -> data/tyn/ix1.gz and c0-1.gz ... .
Both are (C) Tyndale House Publishers, CC BY-SA 4.0, from https://tyndaleopenresources.com . Changes made here, which the licence asks us to name: book names in references are written out, lists of contents, pictures, maps and charts are left out.
Usage: python3 tools/books/tyn_build.py <study notes folder> <dictionary folder>
A reference in the text is \\ue000shown\\ue001Book c:v\\ue002, a link to another article \\ue003shown\\ue001number\\ue002. A paragraph that starts with '# ' or '## ' is a heading, with '* ' a list item."""
import re,json,gzip,os,sys,glob,html
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'; N,DI=sys.argv[1]+'/',sys.argv[2]+'/'
BK="Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Solomon,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi,Matthew,Mark,Luke,John,Acts,Romans,1 Corinthians,2 Corinthians,Galatians,Ephesians,Philippians,Colossians,1 Thessalonians,2 Thessalonians,1 Timothy,2 Timothy,Titus,Philemon,Hebrews,James,1 Peter,2 Peter,1 John,2 John,3 John,Jude,Revelation".split(',')
OS="Gen,Exod,Lev,Num,Deut,Josh,Judg,Ruth,1Sam,2Sam,1Kgs,2Kgs,1Chr,2Chr,Ezra,Neh,Esth,Job,Ps,Pr,Eccl,Song,Isa,Jer,Lam,Ezek,Dan,Hos,Joel,Amos,Obad,Jon,Mic,Nah,Hab,Zeph,Hag,Zech,Mal,Matt,Mark,Luke,John,Acts,Rom,1Cor,2Cor,Gal,Eph,Phil,Col,1Thes,2Thes,1Tim,2Tim,Titus,Phlm,Heb,Jas,1Pet,2Pet,1Jn,2Jn,3Jn,Jude,Rev".split(',')
BI=dict(zip(OS,BK)); BI.update({'Prov':'Proverbs','1Thess':'1 Thessalonians','2Thess':'2 Thessalonians','1John':'1 John','2John':'2 John','3John':'3 John','Jonah':'Jonah','Philem':'Philemon','Pss':'Psalms','Hagg':'Haggai','Esther':'Esther','Mt':'Matthew','Jos':'Joshua'})
ONE={'Obadiah','Philemon','2 John','3 John','Jude'}; miss={}
def ref(b,shown):
    b=b.split(';')[0]; m=re.match(r'([1-3]?[A-Za-z]+)\.?(.*)$',b); bk=BI.get(m[1]) if m else None
    if not bk: miss[m[1] if m else b]=miss.get(m[1] if m else b,0)+1; return None,shown
    r=m[2]; w=re.sub(r'^\s*(?:[1-3I]+\s*)?[A-Za-z]+\.?\s*(?=\d|$)','',shown) if re.match(r'\s*(?:[1-3]\s*)?[A-Z][a-z]*\.?\s+\d',shown) else None
    q=None; x=re.match(r'(\d+)\.(\d+)(.*)$',r)
    if x: q='%s %s:%s'%(bk,x[1],x[2]); y=re.match(r'-(\d+)\.(\d+)$',x[3]); z=re.match(r'-(\d+)',x[3]); q+='' if y else '-'+z[1] if z else ''
    elif re.match(r'\d+',r): q='%s %s'%(bk,re.match(r'\d+',r)[0])
    nm='Psalm' if bk=='Psalms' and re.match(r'\s*Ps\s',shown) else bk
    return q,(nm+' '+w if w is not None else shown)
IDS={}
def text(x):
    x=re.sub(r'<include_items[^>]*/>','',x)
    x=re.sub(r'<span class="(?:sc|lc)">(.*?)</span>',lambda m:m[1].upper(),x); x=re.sub(r'<span class="divine-name[^"]*">(.*?)</span>',lambda m:m[1].upper(),x)
    def a(m):
        h,t=html.unescape(m[1]),re.sub(r'<[^>]+>','',m[2]); t=html.unescape(t).replace('\xa0',' ')
        if h.startswith('?bref='): q,t=ref(h[6:],t); return '\ue000%s\ue001%s\ue002'%(t,q) if q else t
        t=t.replace('*','')
        if h.startswith('?item='):
            k=h[6:]; return '\ue003%s\ue001%d\ue002'%(t,IDS[k]) if k in IDS else t
        return t
    x=re.sub(r'<a [^>]*?href="([^"]*)"[^>]*>(.*?)</a>',a,x,flags=re.S); x=html.unescape(re.sub(r'<[^>]+>','',x)).replace('\xa0',' '); return re.sub(r'\s+',' ',x).strip()
def paras(b,skip,H1,H2,L):
    out=[]
    for c,p in re.findall(r'<p class="([^"]*)"[^>]*>(.*?)</p>',b,re.S):
        if c in skip: continue
        m=re.match(r'\s*<span class="intro-h2[^"]*">(.*?)</span>(.*)$',p,re.S)
        if m: out.append('## '+text(m[1]).rstrip('. ')); p=m[2]
        t=text(p)
        if not t: continue
        out.append(('# ' if c in H1 else '## ' if c in H2 else '* ' if c in L else '')+t)
    return out
T=open(N+'BookIntros.xml',encoding='utf8').read(); S=open(N+'BookIntroSummaries.xml',encoding='utf8').read(); it=lambda t:re.findall(r'<item [^>]*>.*?</item>',t,re.S)
bk=lambda x:BI[re.search(r'<refs>([1-3]?[A-Za-z]+)',x)[1]]
SU={bk(x):[text(p) for c,p in re.findall(r'<p class="([^"]*)"[^>]*>(.*?)</p>',x,re.S)][1:] for x in it(S)}; IN={}
for x in it(T):
    p=paras(x,set(),{'intro-h1'},set(),{'intro-list','intro-list-sp'}); s=SU[bk(x)]; IN[bk(x)]={'f':[[s[i],s[i+1]] for i in range(0,len(s),2)],'p':p}
assert len(IN)==66 and all(len(v['f'])==4 and len(v['p'])>5 for v in IN.values())
def put(f,o): d=json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(); g=gzip.compress(d,9,mtime=0); open(R+f,'wb').write(g); return len(d),len(g)
print('intros',put('data/intros1.gz',[IN[b] for b in BK]))
A=[]
for f in glob.glob(DI+'Articles/*.xml'):
    for x in it(open(f,encoding='utf8').read()):
        t=re.search(r'<title>(.*?)</title>',x,re.S)
        if t: A.append((html.unescape(re.sub(r'<[^>]+>','',t[1])).replace('*','').replace('\xa0',' ').strip(),re.search(r' name="([^"]*)"',x)[1],x))
A.sort(key=lambda a:(re.sub(r'[^a-z0-9 ]','',a[0].lower()),a[1]))
for i,(t,n,x) in enumerate(A): IDS[n+'_Article_TyndaleOpenBibleDictionary']=i
E=[]
for t,n,x in A:
    p=paras(x,{'h1','toc','preview-list','preview-list-first','preview-list-1','h2-preview','preview-text'},{'h2','h2-list'},{'h3','h4','h5'},{'list','list-text','list-space','list-1','list-0','list-text-fl'}); E.append([t,p])
plain=lambda s:re.sub('\ue001[^\ue002]*\ue002','',s).replace('\ue000','').replace('\ue003','')
os.makedirs(R+'data/tyn',exist_ok=True); K=150; n=0
for c in range(0,len(E),K): n+=put('data/tyn/c%d-1.gz'%(c//K),E[c:c+K])[1]
def snip(e):
    s=next((plain(p) for p in e[1] if not p.startswith('#')),''); s=re.sub(r'^\* (1\. )?','',s); return s if len(s)<=90 else re.sub(r'\s+\S*$','',s[:90])+'\u2026'
def see(e):   # an entry that only sends you on: [article, number in its list or 0]
    if len(e[1])!=1: return None
    p=e[1][0]; m=re.findall('\ue003([^\ue001]*)\ue001(\\d+)\ue002',p)
    if len(m)!=1 or len(plain(p))>190 or not re.search(r'\b[Ss]ee \ue003[^\ue002]*\ue002[^\ue003]{0,6}$',p) or not re.match(r'See |KJV |Alternate |Another |Variant |Hebrew |Greek |Douay |Rendering |Form ',p): return None
    n=re.search(r'#(\d+)',m[0][0]); return [int(m[0][1]),int(n[1]) if n else 0]
ix=put('data/tyn/ix1.gz',[[e[0],snip(e)]+(see(e) or []) for e in E]); print(len(E),'articles',ix,'chunks',n,'empty',sum(not e[1] for e in E),'pointers',sum(bool(see(e)) for e in E)); print('not our books',miss)
json.dump(E,open('/tmp/nb/tyn/E.json','w'),ensure_ascii=False)
