"""Build attributed, independently downloadable research datasets.
Each failed source is explicitly unavailable; existing application data is untouched.
"""
import sys,json,re,hashlib,html,urllib.request,urllib.parse,xml.etree.ElementTree as ET
from pathlib import Path
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
root=Path(sys.argv[1]); out=root/'resources'/'research';out.mkdir(parents=True,exist_ok=True)
assets={};catalog=[]
def fetch(url):
    req=urllib.request.Request(url,headers={'User-Agent':'VerboBible/1.0 (github.com/iampjgb/verbo)'})
    with urllib.request.urlopen(req,timeout=45) as f:data=f.read(75000001)
    if not 0<len(data)<=75000000:raise ValueError('invalid source size')
    return data
def raw(repo,rev,path):return fetch('https://raw.githubusercontent.com/'+repo+'/'+rev+'/'+urllib.parse.quote(path,safe='/'))
def text(b):return b.decode('utf-8-sig')
def clean(s):return html.unescape(re.sub(r'<[^>]+>','',re.sub(r'<br\s*/?>','\n',str(s),flags=re.I))).strip()
def key(s):
    m=re.fullmatch(r'([GH])0*(\d+)[A-Za-z]?',str(s))
    return m.group(1)+str(int(m.group(2))) if m else None
def save(k,data):
    b=json.dumps(data,ensure_ascii=False,separators=(',',':')).encode();sha=hashlib.sha256(b).hexdigest()
    p='resources/research/'+k+'-'+sha[:16]+'.json';(root/p).write_bytes(b)
    assets[k]={'path':p,'sha256':sha,'bytes':len(b)};return k
def add(id,title,group,license,source,detail,fn,scope='Indexed edition'):
    r=dict(id=id,title=title,group=group,license=license,source=source,detail=detail,scope=scope)
    before=set(assets)
    try:
        r.update(fn(),status='available')
        assert r['files'] and all(k in assets for k in r['files'])
        print('Research imported:',id,r.get('count'),len(r['files']),flush=True)
    except Exception as e:
        for k in set(assets)-before:
            (root/assets[k]['path']).unlink(missing_ok=True);del assets[k]
        r.update(status='unavailable',files=[],error=type(e).__name__+': '+str(e)[:160])
        print('::warning::Research import unavailable: '+id+' '+r['error'],flush=True)
    catalog.append(r)
def pending(id,title,group,source,detail,license='Edition review required'):
    catalog.append(dict(id=id,title=title,group=group,license=license,source=source,detail=detail,scope='Not installed',status='planned',files=[]))
def lex(id,rows):
    bins=defaultdict(dict)
    for k,v in rows.items():
        if v:bins[k[0]+str(int(k[1:])//500)][k]=v
    assert len(rows)>1000
    return dict(type='lex',count=len(rows),files=[save(id+'-'+k,v) for k,v in sorted(bins.items())])
STEP='5de0a47f35f0fc13dfe1430d104e5db8a4285f9c'
def step(hebrew=False):
    lang='Hebrew' if hebrew else 'Greek';prefix='H' if hebrew else 'G'
    src='TBES'+prefix+' - Translators Brief lexicon of Extended Strongs for '+lang+' - STEPBible.org CC BY.txt'
    data=text(raw('STEPBible/STEPBible-Data',STEP,'Lexicons/'+src))
    assert 'CC BY 4.0' in data
    rows=defaultdict(list)
    for line in data.splitlines():
        p=line.split('\t')
        if len(p)<8 or not re.fullmatch(prefix+r'\d{4,5}[A-Za-z]?',p[0]) or not p[3]:continue
        v=dict(id=p[0],lemma=p[3],transliteration=p[4],grammar=p[5],gloss=p[6],
            text='Extended identifier and metadata only; Online Bible definition excluded.' if hebrew else clean(p[7]))
        if v not in rows[key(p[0])]:rows[key(p[0])].append(v)
    assert rows['H430' if hebrew else 'G26']
    return lex('step-hebrew' if hebrew else 'step-greek',rows)
def bdb():
    repo='openscriptures/HebrewLexicon';rev='21c9add13bc727d3a951361778e97e3ff7afd1ce'
    ns='{http://openscriptures.github.com/morphhb/namespace}'
    src=ET.fromstring(raw(repo,rev,'BrownDriverBriggs.xml'))
    index=ET.fromstring(raw(repo,rev,'LexicalIndex.xml'))
    entries={e.get('id'):e for e in src.iter(ns+'entry')}
    def flatten(node):
        result=node.text or ''
        for ch in node:
            if ch.tag!=ns+'status':result+=flatten(ch)+('\n' if ch.tag==ns+'sense' else '')
            result+=ch.tail or ''
        return result
    rows=defaultdict(list)
    for e in index.iter(ns+'entry'):
        w=e.find(ns+'w')
        for ref in e.findall(ns+'xref'):
            n=ref.get('strong','');bid=ref.get('bdb','')
            if not n.isdigit() or bid not in entries:continue
            v=dict(id=bid,lemma=''.join(w.itertext()) if w is not None else '',transliteration=w.get('xlit','') if w is not None else '',text=flatten(entries[bid]).strip())
            k='H'+str(int(n))
            if v not in rows[k]:rows[k].append(v)
    assert rows['H430'] and rows['H1']
    return lex('bdb',rows)
def thayer():
    data=json.loads(raw('nigelmsipa/thayers-greek-lexicon-dataset','e4a42b1cea86c3cb592b3e87c350fac6e9c46b13','data/thayer_lexicon.json'))
    rows=defaultdict(list)
    for e in data:
        for n in e.get('strongs') or []:
            k=key(n)
            if not k or k[0]!='G':continue
            v=dict(id=e.get('id',''),lemma=e.get('lemma',''),grammar=e.get('grammar',''),text=e.get('text',''),pages=(e.get('source') or {}).get('print_pages',[]))
            if v['text'] and v not in rows[k]:rows[k].append(v)
    assert len(data)>6000 and len(rows)>3000
    return lex('thayer',rows)
def tsk():
    repo='CrossReferences-org/bible-cross-references';rev='1235f5c20924b122b67569a0bc767dba301d4e8c'
    with ThreadPoolExecutor(max_workers=3) as pool:
        books,verses,refs=list(pool.map(lambda p:json.loads(raw(repo,rev,'json/'+p)),['bible_books.json','bible_verses.json','cross_references.json']))
    names=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation']
    def nn(s):
        t=re.sub('[^a-z0-9]','',s.lower())
        return {'psalm':'psalms','songofsongs':'songofsolomon','canticles':'songofsolomon'}.get(t,t)
    ix={nn(n):i for i,n in enumerate(names)}
    bm={b['id']:ix[nn(b['name_eng'])] for b in books if nn(b['name_eng']) in ix}
    assert set(bm.values())==set(range(66))
    lookup={v['id']:[bm[v['book_id']],int(v['kjv_ch']),int(v['kjv_vs'])] for v in verses if v['book_id'] in bm and v.get('kjv_ch') and v.get('kjv_vs')}
    by=defaultdict(lambda:defaultdict(list));n=0
    for row in refs:
        a=lookup.get(row['verse_id'])
        if not a:continue
        groups=[]
        for g in row.get('refs',[]):
            if not isinstance(g,list):continue
            group=[]
            for z in g:
                if z in lookup and lookup[z] not in group:group.append(lookup[z])
            if group:groups.append(group);n+=1
        if groups:by[a[0]][str(a[1])+':'+str(a[2])].append([row.get('kjv',''),groups])
    assert len(by)==66 and n>200000 and by[0]['1:1']
    return dict(type='verse',count=n,files=[save('tsk-'+str(b),v) for b,v in sorted(by.items())])
def syntax(id,repo,rev,file,b):
    tree=ET.fromstring(raw(repo,rev,file));rows=defaultdict(list)
    def node(n,ref):
        if n.tag=='w':
            if not n.get('ref','').startswith(ref+'!'):return None
            return dict(word=n.text or '',lemma=n.get('lemma',''),role=n.get('role',''),kind=n.get('class',''),morph=n.get('morph',''),strong=n.get('strong','') or n.get('strongnumberx',''))
        if n.tag!='wg':return None
        children=[x for ch in n for x in [node(ch,ref)] if x]
        return dict(role=n.get('role',''),kind=n.get('class',''),rule=n.get('rule',''),children=children) if children else None
    for sent in tree.iter('sentence'):
        refs=sorted({w.get('ref','').split('!')[0] for w in sent.iter('w') if '!' in w.get('ref','')})
        for ref in refs:
            m=re.search(r' (\d+):(\d+)$',ref)
            if not m:continue
            c,v=map(int,m.groups());children=[x for ch in sent for x in [node(ch,ref)] if x]
            if children:rows[c].append([v,children,len(refs)>1])
    assert rows and rows[1]
    return dict(type='syntax',count=sum(len(x) for x in rows.values()),files=[save(id+'-'+str(b)+'-'+str(c),v) for c,v in sorted(rows.items())])
def gutenberg(id,num):
    t=text(fetch('https://www.gutenberg.org/cache/epub/'+str(num)+'/pg'+str(num)+'.txt'))
    a=re.search(r'\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\n',t,re.I)
    b=re.search(r'\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK',t,re.I)
    assert a and b and b.start()>a.end()
    paras=[p.strip() for p in re.split(r'\r?\n\s*\r?\n',t[a.end():b.start()]) if p.strip()]
    assert len(paras)>100
    return dict(type='book',count=len(paras),files=[save(id+'-'+str(i//80),paras[i:i+80]) for i in range(0,len(paras),80)])
add('tsk','Treasury of Scripture Knowledge','References','CC BY 4.0','https://github.com/CrossReferences-org/bible-cross-references','CrossReferences.org, TSK adaptation, pinned 1235f5c. KJV verse numbering; source anchor groups retained.',tsk)
add('step-greek','STEP / Abbott-Smith Greek','Languages','CC BY 4.0','https://stepbible.github.io/STEPBible-Data/','STEPBible.org, Tyndale House Cambridge; TBESG pinned 5de0a47; plain-text adaptation.',step)
add('step-hebrew','STEP Hebrew metadata','Languages','CC BY 4.0 (metadata only)','https://stepbible.github.io/STEPBible-Data/','STEPBible.org, Tyndale House Cambridge; TBESH pinned 5de0a47. Restricted Online Bible Meaning excluded.',lambda:step(True))
add('bdb','Brown–Driver–Briggs','Languages','CC BY 4.0 / public-domain original','https://github.com/openscriptures/HebrewLexicon','Open Scriptures Hebrew Bible Project; pinned 21c9add; BDB transcription work in progress, Strong’s mapping via LexicalIndex.',bdb)
add('thayer','Thayer’s Greek Lexicon','Languages','CC0 / public-domain original','https://github.com/nigelmsipa/thayers-greek-lexicon-dataset','1889 edition, pinned e4a42b1; OCR transcription; explicit Strong’s mappings only.',thayer,'Mapped subset')
add('macula-greek','MACULA Greek Syntax','Languages','CC BY 4.0','https://github.com/Clear-Bible/macula-greek/','MACULA Greek Linguistic Datasets © 2022–2024 Biblica, Inc.; Nestle1904 John, pinned 8423afe; syntax/morphology/text only.',lambda:syntax('macula-greek','Clear-Bible/macula-greek','8423afe47b9e8f24b7772e808af45c7159a6fe7e','Nestle1904/lowfat/04-john.xml',42),'John pilot')
add('macula-hebrew','MACULA Hebrew Syntax','Languages','CC BY 4.0','https://github.com/Clear-Bible/macula-hebrew/','MACULA Hebrew Linguistic Datasets © 2022–2024 Biblica, Inc.; Groves Center syntax and Open Scriptures Hebrew Bible; pinned 47db250; syntax/morphology only.',lambda:syntax('macula-hebrew','Clear-Bible/macula-hebrew','47db250bd55d0d8577f2a94fba114ef16c35b23c','WLC/lowfat/01-Gen-001-lowfat.xml',0),'Genesis 1 pilot')
add('josephus-antiquities','Josephus — Antiquities','History','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/2848','William Whiston translation, Project Gutenberg 2848; paragraph order preserved.',lambda:gutenberg('josephus-antiquities',2848),'Historical text')
add('josephus-wars','Josephus — Jewish War','History','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/2850','William Whiston translation, Project Gutenberg 2850; paragraph order preserved.',lambda:gutenberg('josephus-wars',2850),'Historical text')
for id,title,group,source,detail in [
 ('torrey','Torrey’s Topical Textbook','References','https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=Torrey','Public-domain SWORD module; topic decoder pending.'),
 ('jfb','Jamieson–Fausset–Brown','Commentary','https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=JFB','Public-domain SWORD module; verse-range import pending.'),
 ('vincent','Vincent’s Word Studies','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('robertson','Robertson’s Word Pictures','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('fathers','Complete Church Fathers','History','https://ccel.org/fathers','Selected Fathers remain in existing library; comprehensive collection pending.'),
 ('ubs','UBS Semantic Dictionaries','Languages','https://github.com/ubsicap/ubs-open-license','CC BY-SA 4.0; semantic mapping and share-alike packaging pending.'),
 ('lxx','Septuagint','Languages','https://crosswire.org/sword/modules/','Choose redistributable Greek edition; CrossWire LXX noncommercial license.'),
 ('mt','Masoretic Text comparison','Languages','https://github.com/openscriptures/morphhb','Original text already present; edition comparison pending.'),
 ('vulgate','Latin Vulgate','Languages','https://crosswire.org/sword/modules/','Edition and versification alignment pending.'),
 ('variants','Textual variants and versification','Languages','https://stepbible.github.io/STEPBible-Data/','Witness and verse mapping adapters pending.'),
 ('grammar','Biblical grammar library','Languages','https://stepbible.github.io/STEPBible-Data/','Full grammar reference pending.'),
 ('archaeology','Archaeology, culture and manuscripts','History','https://commons.wikimedia.org/','Object-level rights, citations and media import pending.'),
 ('theology','Comparative systematic and biblical theology','Theology','https://ccel.org/','Starter original thematic chains included; comprehensive scholarship pending.'),
 ('formats','OSIS, USFM and USX import','Tools','https://ubsicap.github.io/usfm/','Existing native imports retained; adapters pending.')
]:pending(id,title,group,source,detail)
(out/'manifest.json').write_text(json.dumps(dict(schema=1,catalog=catalog,assets=assets),ensure_ascii=False,separators=(',',':')))
print('RESEARCH_PACK_SUMMARY',json.dumps(dict(available=[r['id'] for r in catalog if r['status']=='available'],unavailable=[r['id'] for r in catalog if r['status']=='unavailable'],planned=[r['id'] for r in catalog if r['status']=='planned'],bytes=sum(a['bytes'] for a in assets.values()))))
