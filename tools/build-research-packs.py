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

# Historical commentaries: original SWORD module, public-domain distribution
# terms verified in the module configuration. The KJV chapter/verse facts
# are from CrossReferences.org's CC BY 4.0 KJV mapping (pinned 1235f5c).
import io,zipfile,struct,zlib
KJV_COUNTS=[[31,25,24,26,32,22,24,22,29,32,32,20,18,24,21,16,27,33,38,18,34,24,20,67,34,35,46,22,35,43,55,32,20,31,29,43,36,30,23,23,57,38,34,34,28,34,31,22,33,26],[22,25,22,31,23,30,25,32,35,29,10,51,22,31,27,36,16,27,25,26,36,31,33,18,40,37,21,43,46,38,18,35,23,35,35,38,29,31,43,38],[17,16,17,35,19,30,38,36,24,20,47,8,59,57,33,34,16,30,37,27,24,33,44,23,55,46,34],[54,34,51,49,31,27,89,26,23,36,35,16,33,45,41,50,13,32,22,29,35,41,30,25,18,65,23,31,40,16,54,42,56,29,34,13],[46,37,29,49,33,25,26,20,29,22,32,32,18,29,23,22,20,22,21,20,23,30,25,22,19,19,26,68,29,20,30,52,29,12],[18,24,17,24,15,27,26,35,27,43,23,24,33,15,63,10,18,28,51,9,45,34,16,33],[36,23,31,24,31,40,25,35,57,18,40,15,25,20,20,31,13,31,30,48,25],[22,23,18,22],[28,36,21,22,12,21,17,22,27,27,15,25,23,52,35,23,58,30,24,42,15,23,29,22,44,25,12,25,11,31,13],[27,32,39,12,25,23,29,18,13,19,27,31,39,33,37,23,29,33,43,26,22,51,39,25],[53,46,28,34,18,38,51,66,28,29,43,33,34,31,34,34,24,46,21,43,29,53],[18,25,27,44,27,33,20,29,37,36,21,21,25,29,38,20,41,37,37,21,26,20,37,20,30],[54,55,24,43,26,81,40,40,44,14,47,40,14,17,29,43,27,17,19,8,30,19,32,31,31,32,34,21,30],[17,18,17,22,14,42,22,18,31,19,23,16,22,15,19,14,19,34,11,37,20,12,21,27,28,23,9,27,36,27,21,33,25,33,27,23],[11,70,13,24,17,22,28,36,15,44],[11,20,32,23,19,19,73,18,38,39,36,47,31],[22,23,15,17,14,14,10,17,32,3],[22,13,26,21,27,30,21,22,35,22,20,25,28,22,35,22,16,21,29,29,34,30,17,25,6,14,23,28,25,31,40,22,33,37,16,33,24,41,30,24,34,17],[6,12,8,8,12,10,17,9,20,18,7,8,6,7,5,11,15,50,14,9,13,31,6,10,22,12,14,9,11,12,24,11,22,22,28,12,40,22,13,17,13,11,5,26,17,11,9,14,20,23,19,9,6,7,23,13,11,11,17,12,8,12,11,10,13,20,7,35,36,5,24,20,28,23,10,12,20,72,13,19,16,8,18,12,13,17,7,18,52,17,16,15,5,23,11,13,12,9,9,5,8,28,22,35,45,48,43,13,31,7,10,10,9,8,18,19,2,29,176,7,8,9,4,8,5,6,5,6,8,8,3,18,3,3,21,26,9,8,24,13,10,7,12,15,21,10,20,14,9,6],[33,22,35,27,23,35,27,36,18,32,31,28,25,35,33,33,28,24,29,30,31,29,35,34,28,28,27,28,27,33,31],[18,26,22,16,20,12,29,17,18,20,10,14],[17,17,11,16,16,13,13,14],[31,22,26,6,30,13,25,22,21,34,16,6,22,32,9,14,14,7,25,6,17,25,18,23,12,21,13,29,24,33,9,20,24,17,10,22,38,22,8,31,29,25,28,28,25,13,15,22,26,11,23,15,12,17,13,12,21,14,21,22,11,12,19,12,25,24],[19,37,25,31,31,30,34,22,26,25,23,17,27,22,21,21,27,23,15,18,14,30,40,10,38,24,22,17,32,24,40,44,26,22,19,32,21,28,18,16,18,22,13,30,5,28,7,47,39,46,64,34],[22,22,66,22,22],[28,10,27,17,17,14,27,18,11,22,25,28,23,23,8,63,24,32,14,49,32,31,49,27,17,21,36,26,21,26,18,32,33,31,15,38,28,23,29,49,26,20,27,31,25,24,23,35],[21,49,30,37,31,28,28,27,27,21,45,13],[11,23,5,19,15,11,16,14,17,15,12,14,16,9],[20,32,21],[15,16,15,13,27,14,17,14,15],[21],[17,10,10,11],[16,13,12,13,15,16,20],[15,13,19],[17,20,19],[18,15,20],[15,23],[21,13,10,14,11,15,14,23,17,12,17,14,9,21],[14,17,18,6],[25,23,17,25,48,34,29,34,38,42,30,50,58,36,39,28,27,35,30,34,46,46,39,51,46,75,66,20],[45,28,35,41,43,56,37,38,50,52,33,44,37,72,47,20],[80,52,38,44,39,49,50,56,62,42,54,59,35,35,32,31,37,43,48,47,38,71,56,53],[51,25,36,54,47,71,53,59,41,42,57,50,38,31,27,33,26,40,42,31,25],[26,47,26,37,42,15,60,40,43,48,30,25,52,28,41,40,34,28,41,38,40,30,35,27,27,32,44,31],[32,29,31,25,21,23,25,39,33,21,36,21,14,23,33,27],[31,16,23,21,13,20,40,13,27,33,34,31,13,40,58,24],[24,17,18,18,21,18,16,24,15,18,33,21,14],[24,21,29,31,26,18],[23,22,21,32,33,24],[30,30,21,23],[29,23,25,18],[10,20,13,18,28],[12,17,18],[20,15,16,16,25,21],[18,26,17,22],[16,15,15],[25],[14,18,19,16,14,20,28,13,28,39,40,29,25],[27,26,18,17,20],[25,25,22,19,14],[21,22,18],[10,29,24,21,21],[13],[14],[25],[20,29,22,11,14,17,17,13,21,11,19,17,18,20,8,21,18,24,21,15,27,21]]
SWORD_HASHES={'JFB': {'modules/comments/zcom/jfb/nt.bzs': '4aa673c91e5d50c1a762e435914bfdfa9760ba01c90601da2b37639cf6b86db4', 'modules/comments/zcom/jfb/ot.bzs': '0cb741bf07cf710e7ad5cabe90517aaf43ccdf3a92bab527e8925441fb52b00e', 'modules/comments/zcom/jfb/ot.bzv': '9ca7806638bb062095fd49046c48e8b72a74c6fc645498b17d33d87d31f91556', 'modules/comments/zcom/jfb/nt.bzv': '695ca0063f406aa8a5542628a2f9ce0685ba0282d759b86f04656f19790c959a', 'modules/comments/zcom/jfb/ot.bzz': '58b063ebf038328915f99aeaf92b123d19ae22ba5ca5163c4c7a534cf60f384a', 'modules/comments/zcom/jfb/nt.bzz': '40594e36e8efbde9507785f2b049ee55d6cefcfddc13cdd91b45ad6e69145920'}, 'Clarke': {'modules/comments/zcom/clarke/nt.bzs': 'c63f303a8e57441938534373c8c669b2f31d5c34e30867ceb483f237bff93d6b', 'modules/comments/zcom/clarke/ot.bzs': 'fd19d0310f077312a1ab5f909d7b09b6423e1f285200c2ed29124340fe42fa09', 'modules/comments/zcom/clarke/ot.bzv': '45bebbfe0a9c6e2cab310f069e8d5640b206bb11534fd4ed0643b7c5a8cf29da', 'modules/comments/zcom/clarke/nt.bzv': '38c05f586fd9fcbd0c9a48f8cd1fb16d66cf3d3f75565a1540e2bd2ea34aa5eb', 'modules/comments/zcom/clarke/ot.bzz': 'b2b0c5a5d008bd99335e00c183a118e636a677c1b4401625fcc3d0d075be3bfc', 'modules/comments/zcom/clarke/nt.bzz': 'db07ce745636e481bd8f085fa150e8db5ee4512c031a251c870e23f3a7085bfe'}, 'Barnes': {'modules/comments/zcom/barnes/nt.czv': 'edd2d46416db52595af44811a49940527bba208bd6b73b7c30f480c21d63edae', 'modules/comments/zcom/barnes/nt.czz': 'd26ada7eba82d4c0c24c18ad8d8a520c1dfd5761e2bdc8161c6888bc665ea40a', 'modules/comments/zcom/barnes/nt.czs': 'a39f80ec47d108a43fda634c1234fc03827f32eac1636d614c01b424dfcf6302'}, 'Spurious': {'modules/comments/rawcom/spurious/nt': '39798ac1958d2dc5db9794720dd51868cb890471bf2da1cb004860ab6332392e', 'modules/comments/rawcom/spurious/nt.vss': '508303c02f1cbe586fbb0c941a9be1b0e301666c4bed7fb8b6c4c4672e57c5c0', 'modules/comments/rawcom/spurious/ot': '4b42d21362b3c03994fb0e4fd804b783d96eade47d685640e99b7b7128d0d1fb', 'modules/comments/rawcom/spurious/ot.vss': '6438e17de33f2fd15147263c235f1dcd4d522b3a9e46137b8d9ea68955f56529'}}
class CommentaryText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True);self.buf=[];self.lines=[];self.hidden=0
    def flush(self):
        s=' '.join(''.join(self.buf).split())
        if s:self.lines.append(s)
        self.buf=[]
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if tag in ('script','style','noscript'):self.hidden+=1
        if self.hidden:return
        if tag in ('title','p','br','h1','h2','h3','h4','h5','li','blockquote') or tag=='div' and ('sid' in d and d.get('type') in ('x-p','paragraph')):self.flush()
    def handle_endtag(self,tag):
        if tag in ('script','style','noscript') and self.hidden:self.hidden-=1;return
        if not self.hidden and tag in ('title','p','li','blockquote','h1','h2','h3','h4','h5'):self.flush()
    def handle_data(self,d):
        if not self.hidden:self.buf.append(d)
def commentary_decode(data):
    value=data.decode("utf-8",errors="surrogateescape")
    return "".join(chr(ord(c)-0xDC00) if 0xDC80<=ord(c)<=0xDCFF else c for c in value)
def commentary_clean(raw):
    p=CommentaryText();p.feed(raw);p.flush()
    return '\n\n'.join(p.lines)
def sword_commentary(id,module,version):
    blob=fetch('https://crosswire.org/ftpmirror/pub/sword/packages/rawzip/'+module+'.zip')
    z=zipfile.ZipFile(io.BytesIO(blob))
    config=text(z.read('mods.d/'+module.lower()+'.conf'))
    a=dict(re.findall(r'(?m)^([A-Za-z][A-Za-z0-9]+)=(.*)$',config));a={k:v.strip() for k,v in a.items()}
    assert a['DistributionLicense']=='Public Domain' and a['Version']==version and a.get('Versification','KJV')=='KJV'
    assert len(KJV_COUNTS)==66 and sum(map(len,KJV_COUNTS))==1189 and sum(sum(x) for x in KJV_COUNTS)==31102
    for name,digest in SWORD_HASHES[module].items():
        assert hashlib.sha256(z.read(name)).hexdigest()==digest, name+' source content changed'
    prefix=a['DataPath'].removeprefix('./')
    files=[];bookmeta=[];count=0;anchors=0
    for t,books in [('ot',range(39)),('nt',range(39,66))]:
        if a['ModDrv']=='RawCom':
            if prefix+t+'.vss' not in z.namelist():continue
            idx=list(struct.iter_unpack('<IH',z.read(prefix+t+'.vss')));data=z.read(prefix+t)
            def getrow(i):
                off,n=idx[i];assert off+n<=len(data)
                return idx[i],commentary_decode(data[off:off+n]) if n else ''
        else:
            btype={'BOOK':'b','CHAPTER':'c'}[a['BlockType']]
            name=prefix+t+'.'+btype+'z'
            if name+'v' not in z.namelist():continue
            assert a['CompressType']=='ZIP' and a['ModDrv'] in ('zCom','zCom4')
            idx=list(struct.iter_unpack('<III' if a['ModDrv']=='zCom4' else '<IIH',z.read(name+'v')))
            blocks=list(struct.iter_unpack('<III',z.read(name+'s')));data=z.read(name+'z')
            plain=[]
            for off,n,size in blocks:
                assert off+n<=len(data)
                block=zlib.decompress(data[off:off+n]);assert len(block)==size
                plain.append(block)
            def getrow(i):
                b,off,n=idx[i]
                if not n:return idx[i],''
                assert 0<=b<len(plain) and off+n<=len(plain[b])
                return idx[i],commentary_decode(plain[b][off:off+n])
        if a['ModDrv']=='RawCom' and not any(n for off,n in idx):continue
        expected=2+sum(1+sum(1+n for n in KJV_COUNTS[b]) for b in books)
        assert len(idx)==expected,(module,t,len(idx),expected)
        pos=2
        for b in books:
            seen={};entries=[];index={};intro=[]
            def consume(i,anchor,check=None):
                k,raw=getrow(i)
                if check:assert check in raw,(module,b,anchor,raw[:150])
                if not raw:return
                if k not in seen:
                    cleaned=commentary_clean(raw)
                    if not cleaned:return
                    seen[k]=len(entries);entries.append({'text':cleaned,'anchors':[]})
                num=seen[k]
                if anchor:
                    entries[num]['anchors'].append(anchor)
                    index[anchor]=num
                else:intro.append(num)
            # Verify every explicitly encoded book and chapter milestone in
            # JFB and Clarke OSIS modules against the independent KJV map.
            strict=a.get('SourceType')=='OSIS'
            consume(pos,None,'osisID="'+OSIS[b]+'"' if strict else None)
            pos+=1
            for c,length in enumerate(KJV_COUNTS[b],1):
                consume(pos,f'{c}:0','osisID="'+OSIS[b]+'.'+str(c)+'"' if strict else None);pos+=1
                for v in range(1,length+1):
                    consume(pos,f'{c}:{v}');pos+=1
            if entries:
                files.append(save(f'{id}-{b}',{'entries':entries,'index':index,'intro':intro}))
                bookmeta.append(b);count+=len(entries);anchors+=sum(not s.endswith(':0') for s in index)
        assert pos==len(idx)
    min_count={'JFB':16000,'Clarke':18000,'Barnes':6000,'Spurious':100}[module]
    assert count>=min_count and len(bookmeta)>=({'JFB':66,'Clarke':66,'Barnes':27,'Spurious':19}[module]),(module,count,len(bookmeta))
    return dict(type='commentary',count=count,anchors=anchors,books=bookmeta,files=files)

# Source-backed historical grammar and theological classics. Preserve editions and their original quotations.
GUTENBERG_CLASSICS={
 39292:('A Greek Primer: For Beginners in New Testament Greek','Wallace N. Stearns','7288bda39738ad7ad43bf053b5472a375a8aa86fb577c0b089ee8aed48fa786a',162,'primer'),
 45001:('Institutes of the Christian Religion, Volume I','Jean Calvin','7254a4d3f053e171004b581b85ae2bef0dddf83789fc3807f3429876fd7cd313',2818,'calvin'),
 64392:('Institutes of the Christian Religion, Volume II','Jean Calvin','099df808c095ceb15a2ec055475aad77e280933f913054c024ed139f6f62129e',4774,'calvin'),
 17611:('Summa Theologica, Prima Pars','Thomas Aquinas','d8616c7565e14dc440a42a2af8b471ceec0b2e1c2d4d3a3c004dd10fa886513a',7860,'aquinas'),
 17897:('Summa Theologica, Prima Secundae','Thomas Aquinas','171be0c4397ecefb2896cebb2196fc83944a23885680094fb06678345e460dbd',8135,'aquinas'),
 18755:('Summa Theologica, Secunda Secundae','Thomas Aquinas','d599e4afec969b8934cf3fa61a222269891e08b79f2696b24ededd09cb9878c2',12081,'aquinas'),
 19950:('Summa Theologica, Tertia Pars','Thomas Aquinas','f720c6188b35bdfb2590ca827efa0ed715d417c788fd09a0fa41ff83d532e8bd',7408,'aquinas')}
def classic_body(num):
    title,author,digest,count,style=GUTENBERG_CLASSICS[num]
    t=text(fetch(f'https://www.gutenberg.org/cache/epub/{num}/pg{num}.txt')).replace('\r\n','\n').replace('\r','\n')
    a=re.search(r'\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\n',t,re.I);b=re.search(r'\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK',t,re.I)
    assert a and b and b.start()>a.end(),num
    body=t[a.end():b.start()].strip();assert hashlib.sha256(body.encode()).hexdigest()==digest,('source body changed',num)
    paras=[p.strip() for p in re.split(r'\n\s*\n',body) if p.strip()];assert len(paras)==count,(num,len(paras),count)
    rows=[];book='';headcount=0;question_ids=set()
    for s in paras:
        flat=' '.join(s.split())
        isheading=False;name=flat
        if style=='primer':isheading=bool(re.fullmatch(r'[IVX]+\. [A-Z][A-Z :]+',flat))
        elif style=='aquinas':
            qm=re.fullmatch(r'QUESTION ([1-9]\d{0,2})',flat)
            special={(17611,'ON FATE (In Four Articles)'):116,(17897,"OF MAN'S LAST END (In Eight Articles)"):1,(18755,"OF MAN'S VARIOUS DUTIES AND STATES IN GENERAL (In Four Articles)"):183}
            q=int(qm[1]) if qm else special.get((num,flat))
            if q and q not in question_ids:
                question_ids.add(q);isheading=True
                if not qm:name='Question '+str(q)+' · '+flat
        else:
            if re.match(r'^BOOK [IVX]+\.(?:\s|$)',flat):
                book=re.match(r'^BOOK ([IVX]+)',flat).group(1);isheading=True
            elif book and re.match(r'^Chapter [IVX]+\.\s|^CHAPTER [IVX]+\.(?:\s|$)',flat):
                isheading=True;name='Book '+book+' · '+flat
        if isheading:rows.append(['h',flat,name]);headcount+=1
        elif style=='primer' and len(s.splitlines())>1 and sum(bool(re.search(r'\S {2,}\S',ln)) for ln in s.splitlines())>=2:
            rows.append(['t',s])
        else:rows.append(['p',flat])
    expected={39292:9,17611:119,17897:114,18755:189,19950:90}
    if num in expected:
        assert headcount==expected[num],(num,headcount)
        if style=='aquinas':assert question_ids==set(range(1,expected[num]+1))
    else:assert headcount>=28,(num,headcount)
    return title,author,f'https://www.gutenberg.org/ebooks/{num}',rows

def reading_work(id,i,title,author,source,rows):
    # Every source paragraph is retained in order; headings split sections and give exact jump anchors.
    pages=[];toc=[];current=[];n=0
    for line in rows:
        if current and (line[0]=='h' or len(current)>=55 or n+len(line[1])>18000):
            pages.append(current);current=[];n=0
        if line[0]=='h':toc.append([len(pages),line[2] if len(line)>2 else line[1]])
        current.append(line[:2]);n+=len(line[1])
    if current:pages.append(current)
    assert sum(len(p) for p in pages)==len(rows) and all(0<=k<len(pages) for k,_ in toc)
    keys=[save(f'{id}-{i}-{j}',r) for j,r in enumerate(pages)]
    return dict(title=title,author=author,source=source,files=keys,toc=toc,paragraphs=len(rows))

def classic_collection(id,numbers):
    with ThreadPoolExecutor(max_workers=4) as pool:works=[reading_work(id,i,*record) for i,record in enumerate(pool.map(classic_body,numbers))]
    return dict(type='collection',count=len(works),paragraphs=sum(w['paragraphs'] for w in works),works=works,files=[k for w in works for k in w['files']])

def damascene_collection():
    id='damascene';works=[]
    for i in range(1,5):
        path=f'John Damascene/An Exact Exposition of the Orthodox Faith/Book {i}.html'
        data=text(raw('HistoricalChristianFaith/Writings-Database',FATHERS,path))
        assert not re.search(r'ChatGPT|AI.generated|machine.translat',data,re.I),path
        if i==1:assert 'Translated by S. D. F. Salmond' in data and '1899' in data,path
        parser=HistoricalText();parser.feed(data);parser.flush();rows=parser.rows
        assert len(rows)>65 and sum(len(row[1]) for row in rows)>18000,(path,len(rows))
        works.append(reading_work(id,i-1,f'An Exact Exposition of the Orthodox Faith — Book {i}','John Damascene','https://github.com/HistoricalChristianFaith/Writings-Database/blob/'+FATHERS+'/'+urllib.parse.quote(path,safe='/'),rows))
    return dict(type='collection',count=len(works),paragraphs=sum(w['paragraphs'] for w in works),works=works,files=[k for w in works for k in w['files']])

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
for id,module,title,version,scope,detail in [
    ('jfb','JFB','Jamieson–Fausset–Brown Commentary','3.0','Whole Bible','Commentary Critical and Explanatory on the Whole Bible (1871), CCEL electronic edition, SWORD module v3.0.'),
    ('clarke','Clarke','Adam Clarke’s Commentary','2.0','Whole Bible','Adam Clarke’s historical Methodist commentary, SWORD module v2.0, source Wikisource.'),
    ('barnes','Barnes','Barnes’ New Testament Notes','1.1','New Testament','Albert Barnes’ historical New Testament commentary, SWORD module v1.1. Legacy non-UTF-8 bytes preserved as Latin-1; historical views are the source author’s.'),
]:
    add(id,title,'Languages' if id=='spurious' else 'Commentaries','Public Domain','https://www.crosswire.org/sword/modules/ModInfo.jsp?modName='+module,detail+' KJV source versification; module index preserved and markup adapted to plain text. KJV reference mapping checked against CrossReferences.org (CC BY 4.0).',lambda id=id,module=module,version=version:sword_commentary(id,module,version),scope)
add('greek-primer','A Greek Primer — Wallace Stearns','Languages','Public-domain historical textbook (US)','https://www.gutenberg.org/ebooks/39292','Wallace N. Stearns (1914), Project Gutenberg eBook 39292, text edition. Original Greek examples and table spacing preserved; source artwork not included; historical pedagogy, not modern comprehensive grammar.',lambda:classic_collection('greek-primer',[39292]),'Nine introductory lessons')
add('calvin-institutes','Calvin — Institutes of the Christian Religion','Theology','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/45001','Jean Calvin, translated by John Allen; Project Gutenberg eBooks 45001 and 64392. Both source volumes, original quotations and footnotes preserved. Historical Reformed theology, not a statement of Verbo doctrine.',lambda:classic_collection('calvin-institutes',[45001,64392]),'Two source volumes · Reformed tradition')
add('aquinas-summa','Aquinas — Summa Theologica','Theology','Public-domain historical translation (US)','https://www.gutenberg.org/ebooks/17611','Thomas Aquinas, Fathers of the English Dominican Province translation; Project Gutenberg eBooks 17611, 17897, 18755, 19950. Four principal published parts; posthumous Supplement not included. Historical Catholic theology, not a statement of Verbo doctrine.',lambda:classic_collection('aquinas-summa',[17611,17897,18755,19950]),'Four principal parts · Catholic tradition')
add('damascene','John Damascene — An Exact Exposition of the Orthodox Faith','Theology','Public-domain historical translation','https://github.com/HistoricalChristianFaith/Writings-Database/tree/'+FATHERS+'/John%20Damascene','John of Damascus, S. D. F. Salmond translation, Nicene and Post-Nicene Fathers, Series II, volume IX (1899). Four source books, headings and footnote numbers preserved. Historical Eastern Christian theology, not a statement of Verbo doctrine.',damascene_collection,'Four source books · Eastern Christian tradition')
for id,title,group,source,detail in [
 ('vincent','Vincent’s Word Studies','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('robertson','Robertson’s Word Pictures','Commentary','https://crosswire.org/sword/modules/','Edition-specific rights and verse indexing pending.'),
 ('fathers','Complete Church Fathers','History','https://ccel.org/fathers','21 selected classic works now included; comprehensive collection pending.'),
 ('textual-variants','Complete textual-critical witness apparatus','Languages','https://github.com/ubsicap/ubs-open-license/tree/master/HOTTP','HOTTP committee notes included; comprehensive Greek and Hebrew witness-specific apparatus and manuscript-level verification pending.'),
 ('grammar-textbook','Comprehensive biblical grammar textbooks','Languages','https://stepbible.github.io/STEPBible-Data/','Morphology lookup and Stearns’ nine-lesson Greek primer included; comprehensive Greek and Hebrew grammar references pending.'),
 ('archaeology','Archaeology, culture and manuscripts','History','https://commons.wikimedia.org/','UBS cultural handbooks included; object-level archaeology, citations and media import pending.'),
 ('theology','Comparative systematic and biblical theology','Theology','https://ccel.org/','Starter thematic chains and original texts from Calvin, Aquinas and John Damascene included; comparative synthesis and comprehensive modern scholarship pending.'),
 ('formats','Full translation integration for OSIS, USFM and USX','Tools','https://ubsicap.github.io/usfm/','Basic local scripture imports included as chaptered personal library books; translation-selector integration, full markup and edition alignment pending.')
]:pending(id,title,group,source,detail)
(out/'manifest.json').write_text(json.dumps(dict(schema=1,catalog=catalog,assets=assets),ensure_ascii=False,separators=(',',':')))
print('RESEARCH_PACK_SUMMARY',json.dumps(dict(available=[r['id'] for r in catalog if r['status']=='available'],unavailable=[r['id'] for r in catalog if r['status']=='unavailable'],planned=[r['id'] for r in catalog if r['status']=='planned'],bytes=sum(a['bytes'] for a in assets.values()))))

