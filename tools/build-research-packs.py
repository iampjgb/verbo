"""Build attributed, independently downloadable research datasets.
Each failed source is explicitly unavailable; existing application data is untouched.
"""
import sys,json,re,hashlib,html,urllib.request,urllib.parse,urllib.error,time,xml.etree.ElementTree as ET
from pathlib import Path
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
root=Path(sys.argv[1]); out=root/'resources'/'research';out.mkdir(parents=True,exist_ok=True)
assets={};catalog=[]
def fetch(url):
    req=urllib.request.Request(url,headers={'User-Agent':'VerboBible/1.0 (github.com/iampjgb/verbo)'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req,timeout=60) as f:data=f.read(75000001)
            if not 0<len(data)<=75000000:raise ValueError('invalid source size')
            return data
        except (urllib.error.URLError,TimeoutError,ConnectionError) as e:
            if isinstance(e,urllib.error.HTTPError) and e.code not in (429,500,502,503,504):raise
            if attempt==2:raise
            time.sleep(2**attempt)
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
        # Schema v2 actually stores a single string or null; v1 examples use arrays.
        ids=e.get('strongs')
        if isinstance(ids,str):ids=[ids]
        if not isinstance(ids,list):continue
        for n in ids:
            k=key(n)
            if not k or k[0]!='G':continue
            v=dict(id=e.get('id',''),lemma=e.get('lemma',''),transliteration=e.get('transliteration') or '',grammar=e.get('grammar') or '',text=e.get('text',''),pages=(e.get('source') or {}).get('print_pages',[]),review=(e.get('extraction') or {}).get('review_status','unspecified'))
            if v['text'] and v not in rows[k]:rows[k].append(v)
    assert len(data)>6000 and len(rows)>3000 and rows.get('G26') and rows.get('G2532'), f'Thayer coverage: {len(data)} entries, {len(rows)} mapped identifiers'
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
def syntax_rows(repo,rev,file,expected_chapters):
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
    assert set(rows)==set(expected_chapters),f'{file}: expected chapters {list(expected_chapters)}, got {sorted(rows)}'
    return rows
def syntax_collection(id,repo,rev,specs):
    # Download concurrently but publish only after every expected chapter parsed.
    # Keep pack assets independently addressable by book and chapter, as before.
    def load(spec):
        b,file,chapters=spec
        return b,syntax_rows(repo,rev,file,chapters)
    files=[];count=0;anchors=0;seen=set()
    with ThreadPoolExecutor(max_workers=8) as pool:
        for b,rows in pool.map(load,specs):
            for c,v in sorted(rows.items()):
                assert (b,c) not in seen
                seen.add((b,c));count+=len(v);anchors+=len({r[0] for r in v})
                files.append(save(id+'-'+str(b)+'-'+str(c),v))
    assert len(files)==sum(len(spec[2]) for spec in specs)
    return dict(type='syntax',count=count,anchors=anchors,chapters=len(files),files=files)
GREEK_BOOKS=[
 ('matthew',28),('mark',16),('luke',24),('john',21),('acts',28),('romans',16),
 ('1corinthians',16),('2corinthians',13),('galatians',6),('ephesians',6),
 ('philippians',4),('colossians',4),('1thessalonians',5),('2thessalonians',3),
 ('1timothy',6),('2timothy',4),('titus',3),('philemon',1),('hebrews',13),('james',5),
 ('1peter',5),('2peter',3),('1john',5),('2john',1),('3john',1),('jude',1),('revelation',22)]
HEBREW_BOOKS=[('Gen',50),('Exo',40),('Lev',27),('Num',36),('Deu',34),('Jos',24),('Jdg',21),('Rut',4),('1Sa',31),('2Sa',24),('1Ki',22),('2Ki',25),('1Ch',29),('2Ch',36),('Ezr',10),('Neh',13),('Est',10),('Job',42),('Psa',150),('Pro',31),('Ecc',12),('Sng',8),('Isa',66),('Jer',52),('Lam',5),('Ezk',48),('Dan',12),('HOS',14),('Jol',4),('Amo',9),('Oba',1),('Jon',4),('Mic',7),('Nam',3),('Hab',3),('Zep',3),('Hag',2),('Zec',14),('Mal',3)]
def greek_syntax():
    specs=[(39+i,f'Nestle1904/lowfat/{i+1:02d}-{name}.xml',range(1,n+1)) for i,(name,n) in enumerate(GREEK_BOOKS)]
    return syntax_collection('macula-greek','Clear-Bible/macula-greek','8423afe47b9e8f24b7772e808af45c7159a6fe7e',specs)
def hebrew_syntax():
    specs=[(i,f'WLC/lowfat/{i+1:02d}-{name}-{c:03d}-lowfat.xml',[c]) for i,(name,n) in enumerate(HEBREW_BOOKS) for c in range(1,n+1)]
    return syntax_collection('macula-hebrew','Clear-Bible/macula-hebrew','47db250bd55d0d8577f2a94fba114ef16c35b23c',specs)
def gutenberg(id,num):
    t=text(fetch('https://www.gutenberg.org/cache/epub/'+str(num)+'/pg'+str(num)+'.txt'))
    a=re.search(r'\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\n',t,re.I)
    b=re.search(r'\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK',t,re.I)
    assert a and b and b.start()>a.end()
    paras=[p.strip() for p in re.split(r'\r?\n\s*\r?\n',t[a.end():b.start()]) if p.strip()]
    assert len(paras)>100
    return dict(type='book',count=len(paras),files=[save(id+'-'+str(i//80),paras[i:i+80]) for i in range(0,len(paras),80)])
# Attribution-preserving research adapters (no inferred Strong's or verse links).
OSIS=['Gen','Exod','Lev','Num','Deut','Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh','Esth','Job','Ps','Prov','Eccl','Song','Isa','Jer','Lam','Ezek','Dan','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal','Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev']
OSHB='db6c5c9b46b8f39346f10915ddb1a70dcd429901'
UBS='b5ec693622d2a116eb3b0442e37b7e078275e16d'
VULG='59b18c5af5845728c275d5b7178ad0d024172b1f'
SWETE='26bad3eb42bba98471d154c954e36a6f30a0279d'
TORREY='eeb9b7418be4d02c497d142da3b9890fad356252'
def mapping():
    root=ET.fromstring(raw('openscriptures/morphhb',OSHB,'wlc/VerseMap.xml'))
    data=[{'forward':{},'shifted':[]} for _ in range(39)]
    n=0
    for v in root.iter():
        if v.tag.split('}')[-1]!='verse':continue
        w,k=v.get('wlc'),v.get('kjv')
        if not w or not k:raise ValueError('Missing source mapping')
        m=re.fullmatch(r'(\w+)\.(\d+)\.(\d+)(?:![a-z])?',w);q=re.fullmatch(r'(\w+)\.(\d+)\.(\d+)(?:![a-z])?',k)
        assert m and q and m[1]==q[1] and m[1] in OSIS[:39]
        i=OSIS.index(m[1]);wk=f'{m[2]}:{m[3]}';kk=f'{q[2]}:{q[3]}'
        rec=[int(m[2]),int(m[3]),w,k,v.get('type')]
        data[i]['forward'].setdefault(kk,[]).append(rec)
        if wk!=kk:data[i]['shifted'].append(wk)
        n+=1
    assert n==1978 and data[0]['forward']['31:55'][0][0:2]==[32,1]
    assert data[18]['forward']['13:5'][0][4]=='partial'
    files=[save(f'variants-map-{i}',{'forward':r['forward'],'shifted':sorted(set(r['shifted']))}) for i,r in enumerate(data)]
    return dict(type='map',count=n,files=files)
def ubs_lex(hebrew):
    lang='hebrew' if hebrew else 'greek'
    id='ubs-'+lang
    file='UBSHebrewDic-v0.9.4-en.JSON' if hebrew else 'UBSGreekNTDic-v1.1-en.JSON'
    entries=json.loads(raw('ubsicap/ubs-open-license',UBS,'dictionaries/'+lang+'/JSON/'+file))
    rows=defaultdict(list);count=0
    for e in entries:
        mapped=sorted({k for s in e.get('StrongCodes') or [] if (k:=key(s)) and k.startswith('H' if hebrew else 'G') and re.fullmatch(r'[GH]0*\d+',s)})
        if not mapped:continue
        meanings=[]; review=False; grammar=[]
        for base in e.get('BaseForms') or []:
            grammar.extend(base.get('PartsOfSpeech') or [])
            for meaning in base.get('LEXMeanings') or []:
                domains='; '.join(dict.fromkeys(x.get('Domain','') for x in (meaning.get('LEXDomains') or [])+(meaning.get('LEXSubDomains') or []) if x.get('Domain')))
                for sense in meaning.get('LEXSenses') or []:
                    if sense.get('LanguageCode')!='en':continue
                    definition=source_markup(sense.get('DefinitionLong') or sense.get('DefinitionShort') or '')
                    gloss=', '.join(str(x) for x in sense.get('Glosses') or [])
                    parts=[x for x in [definition,('Glosses: '+source_markup(gloss)) if gloss else '',('Domains: '+domains) if domains else '',source_markup(sense.get('Comments'))] if x]
                    if not parts:continue
                    if sense.get('AIGenerated') or sense.get('HumanCheckRecommended'):
                        review=True;parts.append('Source flags this sense for human checking or identifies AI-generated content.')
                    refs=meaning.get('LEXReferences') or []
                    if refs:
                        unique=list(dict.fromkeys(source_ref(r) for r in refs if isinstance(r,str)))
                        if unique:parts.append('Source references (edition numbering): '+ '; '.join(unique[:50])+ (f' (and {len(unique)-50} additional references; see original source)' if len(unique)>50 else ''))
                    meanings.append('\n'.join(parts))
        if not meanings:continue
        rec=dict(id=e.get('MainId'),lemma=e.get('Lemma'),grammar='; '.join(dict.fromkeys(grammar)),text='\n\n'.join(f'{i+1}. {s}' for i,s in enumerate(meanings)),review='source_flags_present' if review else '',mapped=mapped)
        for k in mapped:rows[k].append(rec)
        count+=1
    assert len(rows)>(6500 if hebrew else 4500) and rows.get('H430' if hebrew else 'G26'),f'{id}: {len(rows)} mapped codes'
    result=lex(id,rows);result['headwords']=count;return result
def morphology():
    files=[];total=0
    for lang,name in [('greek','TEGMC - Translators Expansion of Greek Morphhology Codes - STEPBible.org CC BY.txt'),('hebrew','TEHMC - Translators Expansion of Hebrew Morphology Codes - STEPBible.org CC BY.txt')]:
        s=text(raw('STEPBible/STEPBible-Data',STEP,'Morphology codes/'+name))
        assert 'CC BY 4.0' in s
        rows={}
        for block in re.split(r'(?m)^\$\s*$',s):
            lines=[x.rstrip() for x in block.strip().splitlines() if x.strip()]
            if len(lines)<2:continue
            p=lines[0].split('\t',1)
            if len(p)!=2 or not re.fullmatch(r'[A-Za-z][A-Za-z0-9/-]{0,28}',p[0]):continue
            # Code, explicit expansion, description/explanation and source example.
            rows[p[0]]=[p[1].strip()]+[x.strip().strip('"') for x in lines[1:4]]
        assert len(rows)>250,f'{lang} morphology: {len(rows)}'
        total+=len(rows);files.append(save('grammar-'+lang,rows))
    return dict(type='grammar',count=total,files=files)
def torrey_topics():
    root=ET.fromstring(raw('neuu-org/bible-topics-dataset',TORREY,'data/00_raw/xml/torrey_ttt.xml'))
    groups=defaultdict(list); index=[]; total=0
    for gl in root.iter('glossary'):
        term=None
        for el in gl:
            if el.tag=='term':term=' '.join(''.join(el.itertext()).split())
            elif el.tag=='def' and term:
                rows=[]
                for para in el.iter('p'):
                    desc=' '.join(''.join(para.itertext()).split())
                    refs=[]
                    for sr in para.iter('scripRef'):
                        m=re.fullmatch(r'Bible:(\w+)\.(\d+)\.(\d+)(?:-(\w+)\.(\d+)\.(\d+))?',sr.get('osisRef',''))
                        if not m or m[1] not in OSIS:continue
                        # A range is kept as such; link only to its start verse.
                        b=OSIS.index(m[1]);c,v=int(m[2]),int(m[3])
                        if min(c,v)<1:continue
                        refs.append([b,c,v,sr.get('passage') or sr.get('osisRef')])
                    if desc:rows.append([para.get('class',''),desc,refs])
                if rows:
                    char=re.sub('[^a-z]','',term.lower())[:1] or 'other'
                    i=len(groups[char]);groups[char].append({'title':term,'rows':rows});index.append([term,char,i]);total+=sum(len(x[2]) for x in rows)
                term=None
    assert len(index)>=620 and total>19000 and any(t[0]=='Access to God' for t in index),(len(index),total)
    files=[save('torrey-index',index)]+[save('torrey-'+k,r) for k,r in sorted(groups.items())]
    return dict(type='topic',count=len(index),references=total,files=files)
def edition(id,volumes):
    files=[];books=[];n=0
    for label,chapters,rtl in volumes:
        assert chapters and all(v for v in chapters.values())
        i=len(books);bookkey=f'{id}-book-{i}'
        files.append(save(bookkey,[[c,[[v,t] for v,t in vs]] for c,vs in sorted(chapters.items())]))
        books.append({'label':label,'chapters':sorted(chapters),'key':bookkey,'rtl':rtl})
        n+=sum(len(v) for v in chapters.values())
    return dict(type='edition',count=n,books=books,files=files)
def vulgate():
    v=json.loads(raw('scrollmapper/bible_databases',VULG,'sources/la/VulgClementine/VulgClementine.json'))
    out=[]
    for b in v['books']:
        chapters={}
        for c in b['chapters']:
            verses=[(x['verse'],x['text']) for x in c['verses'] if isinstance(x.get('text'),str) and x['text'].strip()]
            if verses:chapters[int(c['chapter'])]=verses
        if chapters:out.append((b['name'],chapters,False))
    assert len(out)==73 and out[0][1][1][0][0]==1
    return edition('vulgate',out)
def mt_reader():
    ns='{http://www.bibletechnologies.net/2003/OSIS/namespace}'
    def load(name):
        tree=ET.fromstring(raw('openscriptures/morphhb',OSHB,'wlc/'+name+'.xml'))
        chapters=defaultdict(list)
        for v in tree.iter(ns+'verse'):
            m=re.fullmatch(r'(\w+)\.(\d+)\.(\d+)',v.get('osisID',''))
            if not m or m[1]!=name:continue
            # Direct text words plus segmentation marks; omit footnotes and preserve source word divisions.
            words=[]
            for ch in v:
                if ch.tag in (ns+'w',ns+'seg'):
                    t=''.join(ch.itertext()).strip()
                    if t:words.append(t.replace('/',''))
            if words:chapters[int(m[2])].append((int(m[3]),' '.join(words)))
        assert chapters and 1 in chapters,name
        return (name,chapters,True)
    with ThreadPoolExecutor(max_workers=8) as pool:out=list(pool.map(load,OSIS[:39]))
    assert len(out)==39 and sum(len(c) for b,c,r in out)==929
    return edition('mt',out)
# Pinned source book filenames are enumerated rather than guessed; the source is not a complete critical edition.
SWETE_FILES=['01.Genesis.txt', '02.Exodus.txt', '03.Leviticus.txt', '04.Numeri.txt', '05.Deuteronomium.txt', '06.Josue.txt', '08.Judices.txt', '10.Ruth.txt', '11.Regnorum_I.txt', '12.Regnorum_II.txt', '13.Regnorum_III.txt', '14.Regnorum_IV.txt', '15.Paralipomenon_I.txt', '16.Paralipomenon_II.txt', '17.Esdras_A.txt', '18.Esdras_B.txt', '19.Esther.txt', '20.Judith.txt', '21.Tobias.txt', '23.Machabaeorum_i.txt', '24.Machabaeorum_ii.txt', '25.Machabaeorum_iii.txt', '26.Machabaeorum_iv.txt', '27.Psalmi.txt', '28.Odae.txt', '29.Proverbia.txt', '31.Canticum.txt', '32.Job.txt', '33.Sapientia_Salomonis.txt', '34.Ecclesiasticus.txt', '35.Psalmi_Salomonis.txt', '36.Osee.txt', '37.Amos.txt', '38.Michaeas.txt', '39.Joel.txt', '40.Abdias.txt', '41.Jonas.txt', '42.Nahum.txt', '43.Habacuc.txt', '44.Sophonias.txt', '45.Aggaeus.txt', '46.Zacharias.txt', '47.Malachias.txt', '48.Isaias.txt', '49.Jeremias.txt', '50.Baruch.txt', '51.Threni_seu_Lamentationes.txt', '52.Epistula_Jeremiae.txt', '53.Ezechiel.txt', '54.Susanna_translatio_Graeca.txt', '55.Susanna_Theodotionis_versio.txt', '56.Daniel_translatio_Graeca.txt', '57.Daniel_Theodotionis_versio.txt', '58.Bel_et_Draco_translatio_Graeca.txt', '59.Bel_et_Draco_Theodotionis_versio.txt']
def septuagint():
    def load(fname):
        rows=defaultdict(lambda:defaultdict(list))
        for line in text(raw('nathans/lxx-swete',SWETE,'data/'+fname)).splitlines():
            m=re.fullmatch(r'(\d+)\.(\d+)\.([\dA-Za-z]+)\s+(.+)',line.strip())
            if not m:continue
            rows[int(m[2])][m[3]].append(m[4])
        assert rows,fname
        return (fname.split('.',1)[1].removesuffix('.txt').replace('_',' '),{c:[(v,' '.join(t)) for v,t in vs.items()] for c,vs in rows.items()},False)
    with ThreadPoolExecutor(max_workers=8) as pool:out=list(pool.map(load,SWETE_FILES))
    assert len(out)==len(SWETE_FILES)
    return edition('lxx',out)

def hottp():
    tree=ET.fromstring(raw('ubsicap/ubs-open-license',UBS,'HOTTP/HOTTP.XML'))
    entries=[{} for _ in range(39)]; index=[defaultdict(list) for _ in range(39)]; count=0
    for e in tree.iter('HOTTP_Entry'):
        id=e.attrib['Id']; refs=[]
        for r in e.findall('References/Reference'):
            token=r.text or ''
            assert re.fullmatch(r'\d{14}',token)
            b,c,v=int(token[:3])-1,int(token[3:6]),int(token[6:9])
            assert 0<=b<39 and c>0 and v>=0
            if (b,c,v) not in refs:refs.append((b,c,v))
        assert refs
        rec={'id':id,'remark':e.findtext('Remark') or '', 'suggestion':e.findtext('Suggestion') or '',
             'refs':refs,'alternatives':[]}
        for a in e.findall('Alternatives/Alternative'):
            rec['alternatives'].append({'reading':a.findtext('Source') or '', 'rating':a.findtext('Rating') or '',
               'literal':a.findtext('Literal') or '', 'factors':[f.text for f in a.findall('Factors/Factor') if f.text],
               'versions':[v.text for v in a.findall('Versions/Version/Text') if v.text]})
        for b,c,v in refs:
            entries[b][id]=rec;index[b][f'{c}:{v}'].append(id)
        count+=1
    assert count==4515 and all(entries) and index[0]['1:1']
    files=[save(f'hottp-{b}',{'index':dict(index[b]),'entries':entries[b]}) for b in range(39)]
    return dict(type='criticism',count=count,files=files)

# Historical texts and cultural study sources with explicit source editions.
FATHERS='129d3db34aae638aef5998861a82546c0f59a873'
FATHER_WORKS=['Clement of Rome/First Epistle to the Corinthians.html','Ignatius of Antioch/Epistle to the Ephesians.html','Ignatius of Antioch/Epistle to the Magnesians.html','Ignatius of Antioch/Epistle to the Philadelphians.html','Ignatius of Antioch/Epistle to the Romans.html','Ignatius of Antioch/Epistle to the Smyrnaeans.html','Ignatius of Antioch/Epistle to the Trallians.html','Ignatius of Antioch/Epistle to Polycarp.html','Polycarp of Smyrna/Epistle to the Philippians.html','Polycarp of Smyrna/Martyrdom of Polycarp.html','Justin Martyr/The First Apology.html','Justin Martyr/The Second Apology.html','Justin Martyr/Dialogue with Trypho.html','Athanasius of Alexandria/On the Incarnation of the Word.html','Augustine of Hippo/A Treatise on Faith and the Creed.html','Augustine of Hippo/A Treatise on Grace and Free Will.html','Augustine of Hippo/Enchiridion- On Faith, Hope and Love.html','Tertullian/On Baptism.html','Tertullian/On Prayer.html','Tertullian/Against Praxeas.html','Didache/Didache.html']
from html.parser import HTMLParser
class HistoricalText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.rows=[];self.buf=[];self.kind='p';self.hidden=0;self.br=False
    def flush(self):
        s=' '.join(''.join(self.buf).split())
        if s:self.rows.append([self.kind,s])
        self.buf=[];self.br=False
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style','noscript'):self.hidden+=1
        if self.hidden:return
        if tag in ('h1','h2','h3','h4','h5','h6','p','section','article','li','blockquote','div'):
            self.flush();self.kind='h' if tag.startswith('h') else 'p'
        if tag=='br':self.flush()
        if tag=='span' and any(k=='class' and 'footnote' in v for k,v in attrs):self.flush()
        if tag=='sup':self.buf.append(' [')
    def handle_endtag(self,tag):
        if tag in ('script','style','noscript') and self.hidden:self.hidden-=1;return
        if self.hidden:return
        if tag=='sup':self.buf.append('] ')
        if tag in ('h1','h2','h3','h4','h5','h6','p','section','article','li','blockquote','div'):
            self.flush();self.kind='p'
    def handle_data(self,d):
        if not self.hidden:self.buf.append(d)
def fathers_collection():
    files=[];works=[];total=0
    def load(path):
        s=text(raw('HistoricalChristianFaith/Writings-Database',FATHERS,path))
        assert not re.search(r'ChatGPT|AI.generated|machine.translat',s,re.I)
        parser=HistoricalText();parser.feed(s);parser.flush()
        assert len(parser.rows)>15 and sum(len(r[1]) for r in parser.rows)>5000,path
        return parser.rows
    with ThreadPoolExecutor(max_workers=8) as pool:
        for i,(path,rows) in enumerate(zip(FATHER_WORKS,pool.map(load,FATHER_WORKS))):
            pages=[];current=[];n=0
            for line in rows:
                if current and (len(current)>=55 or n+len(line[1])>18000):pages.append(current);current=[];n=0
                current.append(line);n+=len(line[1])
            if current:pages.append(current)
            keys=[save(f'fathers-starter-{i}-{j}',r) for j,r in enumerate(pages)]
            files.extend(keys);total+=len(rows);author,title=path.split('/',1)
            works.append(dict(author=author,title=title.removesuffix('.html'),files=keys,source='https://github.com/HistoricalChristianFaith/Writings-Database/blob/'+FATHERS+'/'+urllib.parse.quote(path,safe='/')))
    return dict(type='collection',count=len(works),paragraphs=total,works=works,files=files)
USFM='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
def source_ref(token):
    # The first nine digits identify book, chapter and verse. Do not infer
    # English alignment, or convert noncanonical IDs without a source map.
    m=re.fullmatch(r'[HGL]?(\d{3})(\d{3})(\d{3})\d{5,8}',token)
    if not m:return token
    b,c,v=map(int,m.groups())
    if not 1<=b<=66:return token
    return USFM[b-1]+' '+str(c)+':'+str(v) if v else USFM[b-1]+' '+str(c)
def source_markup(s):
    def replace(m):
        t,v=m.groups()
        if t=='L':return v.split('<',1)[0]
        if t=='S':return '; '.join(dict.fromkeys(source_ref(a) for a in v.split()))
        if t=='D':return 'domain '+v
        if t=='N':return '[note '+v+']'
        return v
    return re.sub(r'\{([A-Z]+):([^{}]+)\}',replace,str(s or ''))
def xml_text(el):
    if el is None:return ''
    pieces=[el.text or '']
    for ch in el:
        if ch.tag=='Image':pass
        elif ch.tag=='s':pieces.append('; '.join(source_ref(x) for x in ''.join(ch.itertext()).split()))
        elif ch.tag=='l':pieces.append(re.sub(r'<(?:FAUNA|FLORA|REALIA):[^>]+>','', ''.join(ch.itertext())))
        else:pieces.append(xml_text(ch))
        pieces.append(ch.tail or '')
    return ' '.join(''.join(pieces).split())
def thematic_handbook(kind):
    id='ubs-'+kind.lower()
    tree=ET.fromstring(raw('ubsicap/ubs-open-license',UBS,'flora-fauna-realia/XML/'+kind+'_1.1_en.xml'))
    index=[];groups=defaultdict(list);n=0
    for e in tree.findall('ThemLex_Entry'):
        title=xml_text(e.find('Title'));key=e.attrib['Key']
        if not title:continue
        sections=[]
        for sec in e.findall('Sections/Section'):
            heading=xml_text(sec.find('Heading'));sub=xml_text(sec.find('SubHeading'))
            paras=[r for p in sec.findall('Paragraphs/Paragraph') if (r:=xml_text(p))]
            lemmas=[]
            for l in sec.findall('LanguageSets/LanguageSet'):
                refs=list(dict.fromkeys(source_ref(r.text or '') for r in l.findall('References/Reference') if r.text))
                lemmas.append({'language':l.get('Language',''),'lemma':xml_text(l.find('Lemma')),'transliteration':xml_text(l.find('Transliteration')),'refs':refs})
            if heading or sub or paras or lemmas:sections.append(dict(heading=heading,sub=sub,paras=paras,lemmas=lemmas))
        intro=xml_text(e.find('Intro'))
        if sections or intro:
            group=key.split('.')[0];row=len(groups[group]);groups[group].append(dict(title=title,key=key,intro=intro,sections=sections));index.append([title,group,row]);n+=1
    assert n>=({'FAUNA':90,'FLORA':100,'REALIA':400}[kind]),(kind,n)
    return dict(type='handbook',count=n,files=[save(id+'-index',index)]+[save(id+'-'+g,rows) for g,rows in groups.items()])
def parallel_passages():
    r=ET.fromstring(raw('ubsicap/ubs-open-license',UBS,'parallel passages/ParallelPassages.xml'))
    entries=[{} for _ in range(66)];indexes=[defaultdict(list) for _ in range(66)]
    count=0;refs=0
    for p in r.findall('Passage'):
        rows=[];anchors=[]
        for v in p.findall('Verse'):
            expr=v.text or ''; m=re.fullmatch(r'([1-3A-Z]+) (\d+):([\d,-]+)',expr)
            assert m and m[1] in USFM,expr
            b=USFM.index(m[1]);c=int(m[2]);vs=[]
            for q in m[3].split(','):
                a,_,z=q.partition('-');vs.extend(range(int(a),int(z or a)+1))
            anchors.extend((b,c,x) for x in vs);rows.append(dict(ref=expr,hebrew=v.get('HEB',''),greek=v.get('GRK','')))
            refs+=1
        count+=1
        for b,c,v in set(anchors):
            entries[b][str(count)]=rows;indexes[b][f'{c}:{v}'].append(str(count))
    assert count==2193 and refs==5266
    return dict(type='parallel',count=count,references=refs,files=[save(f'parallel-{b}',dict(index=dict(indexes[b]),entries=entries[b])) for b in range(66)])

add('tsk','Treasury of Scripture Knowledge','References','CC BY 4.0','https://github.com/CrossReferences-org/bible-cross-references','CrossReferences.org, TSK adaptation, pinned 1235f5c. KJV verse numbering; source anchor groups retained.',tsk)
add('step-greek','STEP / Abbott-Smith Greek','Languages','CC BY 4.0','https://stepbible.github.io/STEPBible-Data/','STEPBible.org, Tyndale House Cambridge; TBESG pinned 5de0a47; plain-text adaptation.',step)
add('step-hebrew','STEP Hebrew metadata','Languages','CC BY 4.0 (metadata only)','https://stepbible.github.io/STEPBible-Data/','STEPBible.org, Tyndale House Cambridge; TBESH pinned 5de0a47. Restricted Online Bible Meaning excluded.',lambda:step(True))
add('bdb','Brown–Driver–Briggs','Languages','CC BY 4.0 / public-domain original','https://github.com/openscriptures/HebrewLexicon','Open Scriptures Hebrew Bible Project; pinned 21c9add; BDB transcription work in progress, Strong’s mapping via LexicalIndex.',bdb)
add('thayer','Thayer’s Greek Lexicon','Languages','CC0 / public-domain original','https://github.com/nigelmsipa/thayers-greek-lexicon-dataset','1889 edition, pinned e4a42b1; AI-assisted OCR transcription marked needs review by its source, not an independently checked edition; explicit Strong’s mappings only.',thayer,'Mapped subset · OCR needs review')
add('macula-greek','MACULA Greek Syntax','Languages','CC BY 4.0','https://github.com/Clear-Bible/macula-greek/','MACULA Greek Linguistic Datasets © 2022–2024 Biblica, Inc.; Nestle1904, pinned 8423afe; syntax/morphology/text only.',greek_syntax,'New Testament · 27 books')
add('macula-hebrew','MACULA Hebrew Syntax','Languages','CC BY 4.0','https://github.com/Clear-Bible/macula-hebrew/','MACULA Hebrew Linguistic Datasets © 2022–2024 Biblica, Inc.; Groves Center syntax and Open Scriptures Hebrew Bible; pinned 47db250; syntax/morphology only.',hebrew_syntax,'Old Testament · 39 books (WLC numbering)')
add('josephus-antiquities','Josephus — Antiquities','History','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/2848','William Whiston translation, Project Gutenberg 2848; paragraph order preserved.',lambda:gutenberg('josephus-antiquities',2848),'Historical text')
add('josephus-wars','Josephus — Jewish War','History','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/2850','William Whiston translation, Project Gutenberg 2850; paragraph order preserved.',lambda:gutenberg('josephus-wars',2850),'Historical text')
add('variants','Hebrew–English verse numbering','Languages','CC BY 4.0','https://github.com/openscriptures/morphhb','Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb; VerseMap WLC↔KJV, pinned db6c5c9; explicit full and partial mappings. This is a versification map, not a textual-critical apparatus.',mapping,'1,978 source mappings')
add('ubs-greek','UBS Greek semantic dictionary','Languages','CC BY-SA 4.0','https://github.com/ubsicap/ubs-open-license/tree/b5ec693622d2a116eb3b0442e37b7e078275e16d/dictionaries/greek','UBS Dictionary of New Testament Greek © United Bible Societies, 2023. Adapted from Semantic Dictionary of Biblical Greek © UBS 2018–2023; explicit Strong’s mappings, English sense summaries and domain labels. Adapted data remains CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/.',lambda:ubs_lex(False),'Strong’s-mapped English senses')
add('ubs-hebrew','UBS Hebrew semantic dictionary','Languages','CC BY-SA 4.0','https://github.com/ubsicap/ubs-open-license/tree/b5ec693622d2a116eb3b0442e37b7e078275e16d/dictionaries/hebrew','UBS Dictionary of Biblical Hebrew © United Bible Societies, 2023. Adapted from Semantic Dictionary of Biblical Hebrew © UBS 2000–2023. Explicit Hebrew Strong’s mappings; retained source review flags. Adapted data remains CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/.',lambda:ubs_lex(True),'Strong’s-mapped English senses')
add('grammar','Biblical morphology reference','Languages','CC BY 4.0','https://stepbible.github.io/STEPBible-Data/','STEPBible.org, Tyndale House Cambridge; TEGMC and TEHMC, pinned 5de0a47; reformatted source explanations and examples. Not a complete grammar textbook.',morphology,'Greek and Hebrew morphology codes')
add('torrey','Torrey’s Topical Textbook','References','Public-domain original / CC BY 4.0 dataset','https://github.com/neuu-org/bible-topics-dataset','R. A. Torrey, 1897; CCEL ThML transcription preserved in neuu-org dataset, pinned eeb9b74. Adapted headings, original paragraph text, explicit passage links; source range opens at its first verse.',torrey_topics,'Topical reference')
add('vulgate','Clementine Vulgate','Languages','Public Domain','https://github.com/scrollmapper/bible_databases/tree/59b18c5af5845728c275d5b7178ad0d024172b1f/sources/la/VulgClementine','Clementine Latin Vulgate, source dataset pinned 59b18c5; source verse numbering; five empty source placeholders excluded. No inferred alignment with English texts.',vulgate,'73 nonempty source books')
add('mt','Masoretic Text — WLC','Languages','CC BY 4.0 / public-domain base text','https://github.com/openscriptures/morphhb','Original work of the Open Scriptures Hebrew Bible available at https://github.com/openscriptures/morphhb; pinned db6c5c9. Direct text and segmentation; footnotes excluded. WLC source numbering.',mt_reader,'39 Old Testament books')
add('lxx','Septuagint — Swete','Languages','CC BY-SA 4.0','https://github.com/nathans/lxx-swete','H. B. Swete, Greek Old Testament; nathans/lxx-swete from OpenGreekAndLatin First1KGreek, pinned 26bad3e. Token lines joined by source reference; source variants and book inventory preserved. Adapted data CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/.',septuagint,'Available source books and variant sections; not a complete critical edition')
add('hottp','Hebrew Old Testament Text Project','Languages','CC BY-SA 4.0','https://github.com/ubsicap/ubs-open-license/tree/b5ec693622d2a116eb3b0442e37b7e078275e16d/HOTTP','United Bible Societies, HOTTP © 1973–1980, 2003–2023. Source committee notes, suggested readings, ratings and factors; third-party version quotation fields excluded. Adapted data remains CC BY-SA 4.0. Source verse numbering retained.',hottp,'4,515 committee records; not a full manuscript apparatus')
add('fathers-starter','Early Christian Writings — selected works','History','Public-domain historical translations','https://github.com/HistoricalChristianFaith/Writings-Database/tree/'+FATHERS,'21 selected classic titles from the source collection; historical translations from Ante-Nicene and Nicene/Post-Nicene Fathers traditions. Source text, headings and footnote numbers preserved in plain text; selected works only, not a comprehensive patristic corpus.',fathers_collection,'Selected patristic texts')
for kind,title,credit in [('FAUNA','Animals in the Bible','Edward R. Hope, All Creatures Great and Small © 2005'),('FLORA','Plants and Trees in the Bible','Robert Koops, Each According to its Kind © 2012'),('REALIA','Human-made Things in the Bible','Ray Pritz, The Works of Their Hands © 2009')]:
    add('ubs-'+kind.lower(),title,'History','CC BY-SA 4.0','https://github.com/ubsicap/ubs-open-license/tree/'+UBS+'/flora-fauna-realia','United Bible Societies © 2025. Adapted from '+credit+' United Bible Societies. Source text, headings, language forms and references; separately licensed images not bundled. Adapted data remains CC BY-SA 4.0.',lambda kind=kind:thematic_handbook(kind),'Text-only cultural handbook')
add('parallel','UBS Bible Parallel Passages','References','CC BY-SA 4.0','https://github.com/ubsicap/ubs-open-license/tree/'+UBS+'/parallel%20passages','UBS Parallel Passage Database © 2023 United Bible Societies. BHS, UBSGNT5 and LXX source references; match-code strings retained in data, not applied to NASB or ESV text. Adapted data remains CC BY-SA 4.0.',parallel_passages,'Explicit source parallel groups')
for id,title,group,source,detail in [
 ('jfb','Jamieson–Fausset–Brown','Commentary','https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=JFB','Public-domain SWORD module; verse-range import pending.'),
 ('vincent','Vincent’s Word Studies','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('robertson','Robertson’s Word Pictures','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('fathers','Complete Church Fathers','History','https://ccel.org/fathers','21 selected classic works now included; comprehensive collection pending.'),
 ('textual-variants','Complete textual-critical witness apparatus','Languages','https://github.com/ubsicap/ubs-open-license/tree/master/HOTTP','HOTTP committee notes included; comprehensive Greek and Hebrew witness-specific apparatus and manuscript-level verification pending.'),
 ('grammar-textbook','Comprehensive biblical grammar textbooks','Languages','https://stepbible.github.io/STEPBible-Data/','Morphology lookup included; full scholarly grammar textbooks pending.'),
 ('archaeology','Archaeology, culture and manuscripts','History','https://commons.wikimedia.org/','UBS cultural handbooks included; object-level archaeology, citations and media import pending.'),
 ('theology','Comparative systematic and biblical theology','Theology','https://ccel.org/','Starter thematic chains and selected classical theological writings included; comprehensive scholarship pending.'),
 ('formats','OSIS, USFM and USX import','Tools','https://ubsicap.github.io/usfm/','Existing native imports retained; adapters pending.')
]:pending(id,title,group,source,detail)
(out/'manifest.json').write_text(json.dumps(dict(schema=1,catalog=catalog,assets=assets),ensure_ascii=False,separators=(',',':')))
print('RESEARCH_PACK_SUMMARY',json.dumps(dict(available=[r['id'] for r in catalog if r['status']=='available'],unavailable=[r['id'] for r in catalog if r['status']=='unavailable'],planned=[r['id'] for r in catalog if r['status']=='planned'],bytes=sum(a['bytes'] for a in assets.values()))))
