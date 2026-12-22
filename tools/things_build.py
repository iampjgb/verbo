"""Builds data/things.json and data/things/* pictures. Text and pictures: United Bible Societies handbooks (Hope 2005, Koops 2012, Pritz 2009), CC BY-SA 4.0; one-line summaries and key verses: ACAI, © Mission Mutual, CC BY-SA 4.0; a few descriptions: Easton 1897."""
import re,json,glob,collections,os,html,unicodedata
S='ubs-open-license/'; V='/home/claude/v3/'
from things_versif import eng
ws=lambda x:re.sub(r'\s+',' ',x).strip()
strip=lambda x:ws(html.unescape(re.sub('<.*?>','',x)))
BK='Genesis Exodus Leviticus Numbers Deuteronomy Joshua Judges Ruth 1_Samuel 2_Samuel 1_Kings 2_Kings 1_Chronicles 2_Chronicles Ezra Nehemiah Esther Job Psalm Proverbs Ecclesiastes Song_of_Solomon Isaiah Jeremiah Lamentations Ezekiel Daniel Hosea Joel Amos Obadiah Jonah Micah Nahum Habakkuk Zephaniah Haggai Zechariah Malachi Matthew Mark Luke John Acts Romans 1_Corinthians 2_Corinthians Galatians Ephesians Philippians Colossians 1_Thessalonians 2_Thessalonians 1_Timothy 2_Timothy Titus Philemon Hebrews James 1_Peter 2_Peter 1_John 2_John 3_John Jude Revelation'.replace('_','\u0001').split(); BK=[b.replace('\u0001',' ') for b in BK]
VC=[ {int(c):len(v) for c,v in json.load(open(f'{V}data/bsb/{i}.json')).items()} for i in range(66)]
def bn(b): return b if b<=39 else b if b<=66 else None  # UBS numbers books 1-66
def code(r):
    r=re.sub('^[A-Z]','',r); b,c,v=int(r[:3]),int(r[3:6]),int(r[6:9]); return eng(b,c,v)
def good(b,c,v): return 1<=b<=66 and c in VC[b-1] and 1<=v<=VC[b-1][c]
def say(m):
    out=[];last=None
    for p in re.findall(r'[A-Z]?\d{14}(?:-[A-Z]?\d{14})?',m.group(1)):
        a,*z=p.split('-'); b,c,v=code(a)
        if not 1<=b<=66: continue
        t=f'{BK[b-1]} {c}'+(f':{v}' if v else '') if (b!=last) else f'{c}'+(f':{v}' if v else ''); last=b
        if z:
            b2,c2,v2=code(z[0]); t+= f'–{v2}' if c2==c and v2 else f'–{c2}:{v2}' if v2 else f'–{c2}'
        out.append(t)
    return '; '.join(out) or '\u0002'
BAD=re.compile(r'translat|\brender|\bversion|this (hand)?book|handbook|equivalent|transliterat|receptor|\bsection\b|commentator|scholars? (who|have)|<l\b|<a>|English (word|reader)|lexicon|exegetical|this entry|as in the (case|previous)|footnote|illustration|see (above|below)',re.I)
def para(x):
    raw=re.sub(r'<Image Id="[^"]*"\s*/?>','',x); raw=re.sub(r'[;,]?\s*see (also )?<l\b[^>]*>[^<]*(<[^l/][^<]*)*</l>(?=\))','',raw); raw=re.sub(r'\s*\(\s*\)','',raw); raw=re.sub(r'(?<!\()(?<!\( )<i>([A-Z][a-z]+ [a-z]{3,})</i>',r'(\1)',raw)
    if '———' in raw: return ''
    if BAD.search(raw): 
        ss=re.split(r'(?<=[.!?])\s+(?=[A-Z“])',ws(re.sub(r'<(?!/?(s|l|a)\b)[^>]*>','',raw))); keep=[]
        for i,q in enumerate(ss):
            if BAD.search(q): break   # what follows a dropped sentence may lean on it, so the text stops there
            keep.append(q)
        raw=' '.join(keep)
        if len(raw)<60: return ''
    t=strip(re.sub(r'<s>(.*?)</s>',say,raw))
    if '\u0002' in t or not t: return ''
    t=re.sub(r'\s+([.,;:)])',r'\1',t); t=re.sub(r'(^|[\s(])"',r'\1“',t).replace('"','”'); return t
IM={}
def lic(c):
    if re.search(r'OpenAI|unknown|\bN[CD]\b(?!E)|-NC|-ND|Press Office|Elbert Boot \(UBS\)$',c,re.I) : return False
    return bool(re.search(r'CC[ -]?(BY|0)|public domain|United Bible Societies',c,re.I))
def imgs(s):
    for m in re.finditer(r'<BibleImage\b[^>]*\bId="([^"]+)".*?</BibleImage>',s,re.S):
        b=m.group(0); c=ws(html.unescape((re.search(r'<Copyright>(.*?)</Copyright>',b,re.S) or [0,''])[1])); cap=strip((re.search(r'LanguageCode="en">.*?<Description>(.*?)</Description>',b,re.S) or re.search(r'<Caption>(.*?)</Caption>',b,re.S) or [0,''])[1]); f=(re.search(r'<FileName>(.*?)</FileName>',b) or [0,''])[1]
        o=IM.get(m.group(1),('','','')); IM[m.group(1)]=(o[0] or c,o[1] or cap,o[2] or f)
imgs(open(S+'images/ubs-release.xml',encoding='utf8').read())
AC=collections.defaultdict(list)
for d in('realia','fauna','flora'):
    for f in glob.glob(f'ACAI/{d}/json/*.json'):
        j=json.load(open(f))
        for k in j['alternate_sources'].get('ubs'+d,[]): AC[k].append(j)
EA={}
for x in json.load(open('th_easton.json')):
    x=x['fields']
    if x['matchType']=='unmatched' and x.get('dictText'): EA.setdefault(x['termLabel'].lower(),x['dictText'])
nk=lambda s:unicodedata.normalize('NFC',''.join(c for c in unicodedata.normalize('NFD',s) if not('\u0591'<=c<='\u05af' or c in '\u05bd\u05c0')))
LX={}
for L in 'HG':
    for k,e in json.load(open(f'{V}data/lex/{L}.json')).items():
        if str(e[2]).startswith('N:'): continue
        for w in str(e[0]).split(','): LX.setdefault((L,nk(w.strip())),k)
CAT={'1':'Work and tools','2':'War','3':'Buildings','4':'Worship','5':'Household','6':'Clothing','7':'Music','8':'Travel','9':'Food and drink','10':'Personal','11':'Weights and money'}
NAME={'Kinor, small lyre, lute':'Lyre (kinor)','Nevel, large lyre, guitar, harp':'Harp, large lyre (nevel)','Metrētēs':'Measure (metretes)','Artabē':'Measure (artaba)','Clean animals (Deut 14:4-6)':'Clean animals','Tabernacle: Washstand, basin, bowl':'Bronze basin of the tabernacle','Temple: Sea, tank':'Bronze sea of the temple','Temple: Movable stand, cart, stand, base':'Movable stands of the temple','Covenant Box, Ark of the Covenant':'Ark of the Covenant','Table for consecrated bread':'Table for the consecrated bread'}
out=[];st=collections.Counter()
for K,f in (('o','REALIA'),('a','FAUNA'),('p','FLORA')):
    s=open(S+f'flora-fauna-realia/XML/{f}_1.1_en.xml',encoding='utf8').read(); s=re.sub(r'<!--.*?-->','',s,flags=re.S); imgs(s)
    for k,b in re.findall(r'<ThemLex_Entry Key="([^"]+)">(.*?)</ThemLex_Entry>',s,re.S):
        t=strip(re.search(r'<Title>(.*?)</Title>',b,re.S).group(1)); t=NAME.get(t,t)
        refs=sorted({code(r) for r in re.findall(r'<Reference>([A-Z]?\d{14})',b)}); refs=[r for r in refs if good(*r)]
        if not refs: continue
        sec={}
        for a,x in re.findall(r'<Section\b([^>]*)>(.*?)</Section>',b,re.S):
            h=strip((re.search(r'<Heading>(.*?)</Heading>',x,re.S) or [0,''])[1]).lower(); c=(re.search(r'Content="(\w+)"',a) or [0,''])[1]
            key='d' if c=='description' or h.startswith(('description and usage','discussion and desc')) else 'u' if c=='usage' else 's' if 'significance' in h else 'm' if c=='discussion' else None
            if key:
                p=[];lost=False
                for q0 in re.findall(r'<Paragraph>(.*?)</Paragraph>',x,re.S):
                    q=para(q0)
                    if q and lost and re.match(r'(However|But|Moreover|Therefore|Thus|In a similar|In case|This|These|They|It|Nevertheless|Furthermore|On the other|Also|Another|Such)\b',q): q=''
                    if q: p.append(q)
                    lost=not q or BAD.search(q0) is not None
                if p: sec.setdefault(key,[]).extend(p)
        words=[]
        for L,x in re.findall(r'<LanguageSet Language="(\w+)">(.*?)</LanguageSet>',b,re.S):
            le=strip((re.search(r'<Lemma>(.*?)</Lemma>',x,re.S) or [0,''])[1]); tr=strip((re.search(r'<Transliteration>(.*?)</Transliteration>',x,re.S) or [0,''])[1]); n=len([r for r in {code(r) for r in re.findall(r'<Reference>([A-Z]?\d{14})',x)} if good(*r)])
            if L=='Latin' or not le or not n: continue
            ids=[LX.get(('G' if L=='Greek' else 'H',nk(w.strip()))) for w in le.split(',')]; words.append([le,tr,L[0],n,next((i for i in ids if i),'')])
        a=AC.get({'o':'realia','a':'fauna','p':'flora'}[K]+':'+k,[]); a=sorted(a,key=lambda j:(j['localizations']['eng']['preferred_label'].lower() not in t.lower(),len(j['alternate_sources'].get('ubsrealia',[]))))
        lead='';kr=[]
        if a:
            e=a[0]['localizations']['eng']; ds=e.get('descriptions') or []; lead=ds[0]['description'] if ds else ''; 
            if e['preferred_label'].lower() not in t.lower() and len(a)>1: lead=''
            kr=[eng(int(r[:2]),int(r[2:5]),int(r[5:8])) for r in a[0].get('key_references') or []]
        RS=set(refs); kr=[r for r in kr if r in RS][:5]
        if not kr: step=max(1,len(refs)//4); kr=refs[::step][:4]
        src=''
        if not sec.get('d') and not sec.get('u'):
            for w in [t.lower()]+[q.strip().lower() for q in re.split(r'[,(]',t)]:
                if w in EA:
                    x=re.sub(r'\[([^\]]*)\]\([^)]*\)',r'\1',EA[w]); ps=[ws(q) for q in re.split(r'\n\s*\n',x) if ws(q)]; sec['d']=ps[:3]; src='e'; break
        ims=[i for i in dict.fromkeys(re.findall(r'<Image Id="([^"]+)"',b)+re.findall(r'<BibleImage\b[^>]*\bId="([^"]+)"',b)) if i in IM and lic(IM[i][0]) and IM[i][2] and not re.search(r'_(hans|hant|prt|sp)$|table-class|FFR_map',i)]
        r2=collections.OrderedDict()
        for bb,c,v in refs: r2.setdefault(bb-1,[]).append(f'{c}.{v}')
        out.append({'t':t,'k':K,'c':CAT[k.split('.')[0]] if K=='o' else {'a':'Animal','p':'Plant'}[K],'l':lead,**sec,**({'e':1} if src else {}),'w':words,'n':len(refs),'r':';'.join(f'{b}:'+','.join(v) for b,v in r2.items()),'q':[f'{b-1}.{c}.{v}' for b,c,v in kr],'im':ims[:2],'key':K+k})
        st[K]+=1; st[K+' lead']+=bool(lead); st[K+' text']+=bool(sec); st[K+' easton']+=bool(src); st[K+' pic']+=bool(ims); st['nothing']+=not(sec or lead or ims); st['w']+=len(words); st['w id']+=sum(bool(w[4]) for w in words)
# two things of the same name: say which
c=collections.Counter(x['t'].lower() for x in out); print([k for k,v in c.items() if v>1])
print(st,len(out),len(json.dumps(out,ensure_ascii=False))//1024,'KB'); json.dump(out,open('things2.json','w'),ensure_ascii=False)
if __name__=='__main__':
    for n in ('Lion','Fig','Sword','Oil lamp and wick','Ark of the Covenant','Helmet'):
        x=next((x for x in out if x['t']==n),None); print(json.dumps(x,ensure_ascii=False)[:1500] if x else n); print()
    print([x['t'] for x in out if not(x['l'] or x.get('d') or x.get('u') or x.get('m') or x.get('s'))])
# ---- pictures: one large file each, and small ones together on five sheets so the list works offline
if os.environ.get('PICS'):
    from PIL import Image
    D=V+'data/things/'; os.makedirs(D,exist_ok=True); DROP={('o1.1.1',)}; 
    skip={'Yoke','Idols'}; n=132; cols=10; done={}; order=[]
    LAB={'a3.17.1':'Owl (bath ya‘anah)'}
    for x in out:
        if x['key'].startswith('a3.17.'): x['t']='Owl ('+x['t'][0].lower()+x['t'][1:]+')'
        P=[] if x['t'] in skip else x['im']; x['p']=[]
        for i in P:
            c,cap,f=IM[i]; fn=re.sub(r'[^a-z0-9]+','-',i.lower()).strip('-')
            if fn not in done:
                im=Image.open(f'img/raw/{i}.jpg').convert('RGB'); big=im.copy(); big.thumbnail((800,1000),Image.LANCZOS); big.save(D+fn+'.webp',quality=72,method=6); done[fn]=1
            cap='' if re.search('[\u4e00-\u9fff]',cap) or len(cap)>140 else cap.rstrip('.')
            x['p'].append([fn,cap,re.sub(r'\s*,\s*$','',c.replace('© ©','©'))])
        if x['p']: x['g']=len(order); order.append(P[0])
    for s0 in range(0,len(order),100):
        L=order[s0:s0+100]; sh=Image.new('RGB',(cols*n,(len(L)+cols-1)//cols*n),'white')
        for k,i in enumerate(L):
            im=Image.open(f'img/raw/{i}.jpg').convert('RGB'); m=min(im.size); r=im.width/im.height
            if r>2.4 or r<.42: t=Image.new('RGB',(m if m>max(im.size)//2 else max(im.size)//2,)*2,'white'); q=im.copy(); q.thumbnail(t.size,Image.LANCZOS); t.paste(q,((t.width-q.width)//2,(t.height-q.height)//2)); im=t
            else: a=(im.width-m)//2; b=int((im.height-m)*.35); im=im.crop((a,b,a+m,b+m))
            sh.paste(im.resize((n,n),Image.LANCZOS),(k%cols*n,k//cols*n))
        sh.save(D+f'sheet{s0//100}.webp',quality=74,method=6)
    c=collections.Counter(x['t'].lower() for x in out)
    for x in out:
        if c[x['t'].lower()]>1: x['t']+=' ('+{'Work and tools':'farming','Worship':'altar','Plant':'plant','Household':'household'}.get(x['c'],x['c'].lower())+')'
    c=collections.Counter(x['t'].lower() for x in out); seen=collections.Counter()
    for x in out:
        if c[x['t'].lower()]>1: seen[x['t']]+=1; x['t']+=' '+str(seen[x['t']]) if seen[x['t']]>1 else ''
    for x in out: x.pop('im')
    out.sort(key=lambda x:re.sub(r'^[^a-z]+','',x['t'].lower()))
    j={'src':'UBS handbooks © United Bible Societies, CC BY-SA 4.0, shortened; summaries and key verses: ACAI © Mission Mutual, CC BY-SA 4.0','sheets':(len(order)+99)//100,'l':out}
    json.dump(j,open(V+'data/things.json','w'),ensure_ascii=False,separators=(',',':')); print('things.json',os.path.getsize(V+'data/things.json')//1024,'KB; pictures',len(done),sum(os.path.getsize(D+f) for f in os.listdir(D))//2**20,'MB; sheets',sum(os.path.getsize(D+f) for f in os.listdir(D) if f.startswith('sheet'))//1024,'KB'); print([x['t'] for x in out if re.search(r'\d$',x['t'])],[x['t'] for x in out if x['key'].startswith('a3.17')])
