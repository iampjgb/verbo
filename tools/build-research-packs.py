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

def reading_work(id,i,title,author,source,rows,join_opening=False):
    # Every source paragraph is retained in order; headings split sections and give exact jump anchors.
    pages=[];toc=[];current=[];n=0
    for line in rows:
        if current and ((line[0]=='h' and not (join_opening and all(r[0]=='h' for r in current))) or len(current)>=55 or n+len(line[1])>18000):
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

# Edition-comparison apparatus from the publisher's pinned, CC BY 4.0 XML.
SBLREV='489e9591fcb25c7d13c953247376aec4e3b5f431'
SBLBOOKS='Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split()
def sbl_apparatus():
    import zipfile,io
    archive=zipfile.ZipFile(io.BytesIO(fetch('https://codeload.github.com/Faithlife/SBLGNT/zip/'+SBLREV)))
    prefix='SBLGNT-'+SBLREV+'/'
    assert 'Attribution 4.0 International' in text(archive.read(prefix+'LICENSE'))
    files=[];count=0;anchors=0;inventory=[]
    for b,ab in enumerate(SBLBOOKS,39):
        path='data/sblgntapp/xml/'+ab+'.xml'
        data=archive.read(prefix+path);book=ET.fromstring(data)
        assert book.tag=='book',path
        groups=defaultdict(list);ref=None;key=None;notes=0
        for child in book:
            if child.tag=='verse':
                ref=''.join(child.itertext()).strip()
                match=re.search(r'(\d+):(\d+)',ref)
                assert match,(path,ref)
                key=str(int(match[1]))+':'+str(int(match[2]))
            elif child.tag=='note':
                assert ref and key,(path,child.tag)
                note=''.join(child.itertext())
                assert note.strip(),(path,ref)
                groups[key].append([ref,note]);notes+=1
            else:
                assert child.tag=='book-name',(path,child.tag)
        assert notes and notes==len(book.findall('note')),path
        if ab=='John':
            assert any('υἱὸν' in r[1] and 'αὐτοῦ' in r[1] for r in groups['3:16']),groups['3:16']
        files.append(save('sbl-apparatus-'+str(b),dict(groups)))
        count+=notes;anchors+=len(groups)
        inventory.append(dict(b=b,source='https://github.com/Faithlife/SBLGNT/blob/'+SBLREV+'/'+path,sha256=hashlib.sha256(data).hexdigest(),notes=notes))
    assert len(files)==27 and count==6934 and anchors>3500,(count,anchors)
    return dict(type='apparatus',books=list(range(39,66)),files=files,count=count,anchors=anchors,inventory=inventory)

# Adapt the source-order reStructuredText to offline reading sections. All
# paradigms and source-language examples remain text; no publisher logos.
UHGREV='5f7512b92b49d12ad1e15df9a6ef1876d1e0a11a'
def grammar_rows(src):
    import csv
    lines=src.splitlines();rows=[];buf=[];i=0
    def inline(s):
        s=re.sub(r':ref:\x60([^<\x60]+)<[^>\x60]+>\x60',r'\1',s)
        s=re.sub(r'\x60([^<\x60]+)<[^>\x60]+>\x60__?',r'\1',s)
        s=re.sub(r':\w+:\x60([^\x60]+)\x60',r'\1',s)
        return s.replace('**','').replace('\x60','')
    def flush():
        if buf:
            rows.append(['p',inline(' '.join(s.strip() for s in buf))]);buf.clear()
    while i<len(lines):
        line=lines[i];s=line.strip()
        if not s:
            flush();i+=1;continue
        if s.startswith(':github_url:') or re.fullmatch(r'\.\. _[^:]+:\s*',s):
            flush();i+=1;continue
        if s.startswith('.. image::'):
            flush();i+=1
            while i<len(lines) and (not lines[i].strip() or lines[i].startswith(' ')):i+=1
            continue
        if i+1<len(lines) and re.fullmatch(r'[=~\-^"+\x60]{3,}',lines[i+1].strip()):
            flush();rows.append(['h',inline(s)]);i+=2;continue
        if s.startswith('.. csv-table::'):
            flush();caption=s[len('.. csv-table::'):].strip();i+=1;table=[]
            while i<len(lines) and (not lines[i].strip() or lines[i].startswith((' ','\t'))):
                t=lines[i].strip()
                if t and not t.startswith(':'):table.append(t)
                i+=1
            if caption:rows.append(['p',inline(caption)])
            if table:rows.append(['t','\n'.join(' | '.join(inline(c) for c in r) for r in csv.reader(table))])
            continue
        if s.startswith('|') or s.startswith(('- ','* ','+ ')) or line.startswith((' ','\t')) or s.startswith('.. '):
            flush();rows.append(['p',inline(s)]);i+=1;continue
        buf.append(line);i+=1
    flush()
    return rows
def hebrew_grammar():
    import zipfile,io
    id='hebrew-reference';archive=zipfile.ZipFile(io.BytesIO(fetch('https://codeload.github.com/betheden/hebrew-grammar/zip/'+UHGREV)))
    prefix=next(n[:-len('index.rst')] for n in archive.namelist() if n.endswith('/content/index.rst'))
    index=text(archive.read(prefix+'index.rst'))
    front=text(archive.read(prefix+'front.rst'))
    assert 'Copyright © 2019 by unfoldingWord' in front and 'Attribution-ShareAlike 4.0' in front
    topics=[t for t in re.findall(r'(?m)^   ([a-z][a-z_]+)\s*$',index) if t not in ('front','back')]
    assert len(topics)==85 and len(set(topics))==85
    works=[]
    for i,topic in enumerate(topics):
        src=text(archive.read(prefix+topic+'.rst'));rows=grammar_rows(src)
        assert rows and rows[0][0]=='h' and len(rows)>=2,topic
        if topic=='stem_qal':
            assert any(r[0]=='t' and 'קָטַל' in r[1] for r in rows) and any('Qal Perfect Paradigm' in r[1] for r in rows)
        works.append(reading_work(id,i,rows[0][1],'Biblical Hebrew grammar','https://github.com/betheden/hebrew-grammar/blob/'+UHGREV+'/content/'+topic+'.rst',rows))
    return dict(type='collection',count=len(works),works=works,paragraphs=sum(w['paragraphs'] for w in works),files=[k for w in works for k in w['files']])


# Phase 11: publisher text with the original apparatus markers retained.
def sbl_text():
    import zipfile,io
    archive=zipfile.ZipFile(io.BytesIO(fetch('https://codeload.github.com/Faithlife/SBLGNT/zip/'+SBLREV)))
    prefix='SBLGNT-'+SBLREV+'/'
    assert 'Attribution 4.0 International' in text(archive.read(prefix+'LICENSE'))
    names='Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians|Ephesians|Philippians|Colossians|1 Thessalonians|2 Thessalonians|1 Timothy|2 Timothy|Titus|Philemon|Hebrews|James|1 Peter|2 Peter|1 John|2 John|3 John|Jude|Revelation'.split('|')
    volumes=[];inventory=[]
    for ab,label in zip(SBLBOOKS,names):
        path='data/sblgnt/text/'+ab+'.txt'
        data=archive.read(prefix+path);lines=text(data).splitlines()
        assert lines[0].strip() and not re.search(r'\d+:\d+',lines[0]),path
        chapters=defaultdict(list);previous=(0,0)
        for l in lines[1:]:
            if not l.strip():continue
            m=re.fullmatch(re.escape(ab)+r' (\d+):(\d+)\t(.+)',l)
            assert m,(path,l[:150])
            c,v=int(m[1]),int(m[2]);verse=m[3].strip()
            assert (c,v)>previous and c>0 and v>0 and verse,(ab,c,v)
            chapters[c].append((v,verse));previous=(c,v)
        assert list(chapters)==list(range(1,len(chapters)+1)),path
        if ab=='John':assert chapters[1][0][1].startswith('Ἐν ἀρχῇ ἦν ὁ λόγος') and any('ἠγάπησεν' in t for v,t in chapters[3] if v==16)
        if ab=='Mark':assert any('⟧' in t for v,t in chapters[16] if v==20)
        volumes.append((label,chapters,False))
        inventory.append(dict(label=label,heading=lines[0].strip(),source='https://github.com/Faithlife/SBLGNT/blob/'+SBLREV+'/'+path,sha256=hashlib.sha256(data).hexdigest(),records=sum(map(len,chapters.values()))))
    assert len(volumes)==27 and sum(len(c) for _,c,_ in volumes)==260
    result=edition('sbl-text',volumes)
    assert result['count']==7927,result['count']
    return dict(result,inventory=inventory)

# The pinned Greek grammar is an explicitly unfinished source edition.
# Keep its brief entries and source examples; do not invent missing content.
UGGREV='bbc135d2b0d0e01cc313682af06ffb698ec643f5'
class GrammarHTMLTable(HTMLParser):
    def __init__(self,styles):
        super().__init__(convert_charrefs=True);self.styles=styles;self.rows=[];self.row=None;self.cell=None;self.suffix=''
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if tag=='tr':self.row=[]
        elif tag in ('td','th') and self.row is not None:
            self.cell=[];markers=[]
            # Several source notes distinguish gray and yellow shaded cells.
            for klass in attrs.get('class','').split():
                color=self.styles.get(klass)
                if color and color not in markers:markers.append(color)
            for k in ('colspan','rowspan'):
                if int(attrs.get(k,'1'))>1:markers.append(k+' '+attrs[k])
            self.suffix=' ['+', '.join(markers)+']' if markers else ''
        elif tag=='br' and self.cell is not None:self.cell.append(' / ')
    def handle_data(self,d):
        if self.cell is not None:self.cell.append(d)
    def handle_endtag(self,tag):
        if tag in ('td','th') and self.cell is not None:
            self.row.append(' '.join(''.join(self.cell).split())+self.suffix);self.cell=None
        elif tag=='tr' and self.row is not None:
            self.rows.append(self.row);self.row=None

def greek_grammar_rows(src,read_include):
    import csv,io
    # Expand only the source's local paradigm includes. Never run source HTML.
    def include(m):
        name=m[1]
        assert re.fullmatch(r'includes/paradigm_[a-z_]+\.txt',name),name
        alias={'includes/paradigm_verbs_indicative_athematic.txt':'includes/paradigm_indicative_athematic.txt','includes/paradigm_verbs_subjunctive.txt':'includes/paradigm_subjunctive.txt','includes/paradigm_verbs_imperative.txt':'includes/paradigm_imperative.txt','includes/paradigm_verbs_infinitive.txt':'includes/paradigm_infinitive.txt'}
        content=read_include(alias.get(name,name))
        if re.fullmatch(r'paradigm_[a-z_]+',content.strip()):
            return '\n\nThe source has a placeholder only for this paradigm.\n\n'
        return '\n\n'+content+'\n\n'
    src=re.sub(r'(?m)^\s*\.\. include::\s*([^\s]+)[ \t]*$',include,src)
    def table(m):
        html_data=m[0]
        styles={}
        for klass,style in re.findall(r'\.([\w-]+)\s*\{([^}]+)\}',html_data):
            col=re.search(r'background-color\s*:\s*(#[a-fA-F0-9]{3,6}|[a-zA-Z]+)',style)
            if not col:continue
            color=col[1].lower()
            if color in ('#c0c0c0','#ccc','#cccccc','#d9d9d9','gray','grey'):styles[klass]='gray'
            elif color in ('#fffc9e','#fffe65','#ffff00','yellow'):styles[klass]='yellow'
        parsed=GrammarHTMLTable(styles);parsed.feed(re.search(r'(?is)<table\b.*?</table>',html_data)[0]);parsed.close()
        assert parsed.rows and all(row for row in parsed.rows)
        buf=io.StringIO();csv.writer(buf,lineterminator='\n').writerows(parsed.rows)
        return '\n\n.. csv-table:: Source paradigm table (plain-text adaptation; shaded cells and merged spans labeled)\n\n'+'\n'.join('  '+l for l in buf.getvalue().splitlines())+'\n\n'
    src,n=re.subn(r'(?ims)^[ \t]*\.\. raw:: html[ \t]*\n.*?</table>(?:[ \t]*</?br\s*/?>)?[ \t]*',table,src)
    assert '.. raw::' not in src and not re.search(r'<(?:style|table|tr|td|th)\b',src,re.I)
    src=re.sub(r'(?m)^\s*\.\. rubric::\s*([^\n]+)$',lambda m:'\n\n'+m[1].strip()+'\n'+('-'*len(m[1].strip()))+'\n',src)
    rows=grammar_rows(src)
    # Present source emphasis as readable plain text, not literal RST markers.
    for row in rows:
        row[1]=re.sub(r'(?<!\*)\*(?=\S)([^*\n]*?\S)\*(?!\*)',r'\1',row[1])
        if row[0]=='h':row[1]=row[1].replace('\\_',' ').replace('_',' ')
    # Empty outline-only source pages stay visible but cannot be mistaken for sourced definitions.
    if not any(r[0] in ('p','t') and r[1].strip() for r in rows):
        rows.append(['p','This topic has headings only in the pinned source edition; no definition or explanation is supplied.'])
    assert rows and rows[0][0]=='h'
    return rows,n

def greek_grammar():
    import zipfile,io
    id='greek-reference';archive=zipfile.ZipFile(io.BytesIO(fetch('https://codeload.github.com/betheden/greek-grammar/zip/'+UGGREV)))
    prefix=next(n[:-len('index.rst')] for n in archive.namelist() if n.endswith('/content/index.rst'))
    index=text(archive.read(prefix+'index.rst'));front=text(archive.read(prefix+'front.rst'))
    license=text(archive.read(prefix.removesuffix('content/')+'LICENSE'))
    assert 'Attribution-ShareAlike 4.0' in license and 'https://unfoldingword.org/ugg/' in front and 'https://door43.org/' in license
    topics=[]
    for l in index.splitlines():
        if not re.fullmatch(r'\s{3,}(?:[a-z][a-z_]+|.+<[a-z][a-z_]+>)\s*',l):continue
        m=re.search(r'<([a-z_]+)>',l);t=m[1] if m else l.strip()
        if t not in ('front','back'):topics.append('cond' if t=='conditional' else t)
    available={n[len(prefix):-4] for n in archive.namelist() if re.fullmatch(re.escape(prefix)+r'[a-z_]+\.rst',n)}-{'index','front','back'}
    assert len(topics)==96 and len(set(topics))==96 and set(topics)==available
    works=[];tables=0;empty=[]
    for i,topic in enumerate(topics):
        src=text(archive.read(prefix+topic+'.rst'))
        rows,n=greek_grammar_rows(src,lambda name:text(archive.read(prefix+name)));tables+=n
        if any('headings only in the pinned source' in r[1] for r in rows):empty.append(topic)
        if topic=='paradigms':assert n==15 and any(r[0]=='t' and 'ἀρχή' in r[1] for r in rows) and any(r[0]=='t' and '[gray]' in r[1] for r in rows)
        title=rows[0][1] if topic!='cond' else 'Conditional particles'
        works.append(reading_work(id,i,title,'unfoldingWord Greek Grammar (draft source edition)','https://github.com/betheden/greek-grammar/blob/'+UGGREV+'/content/'+topic+'.rst',rows,join_opening=True))
    assert tables==19 and set(empty)=={'particle_error','particle_foreign','tense_no_tense_stated'},(tables,empty)
    return dict(type='collection',count=len(works),works=works,paragraphs=sum(w['paragraphs'] for w in works),tableCount=tables,outlineOnly=empty,files=[k for w in works for k in w['files']])


# New Testament primary witness evidence, not a synthesized critical apparatus.
CNTR='4e743a41a4b2ca010ece53229cd272aa59b1efe6'
CNTR_URL='https://github.com/Center-for-New-Testament-Restoration/transcriptions/tree/'+CNTR

def cntr_witnesses():
    import zipfile,io
    archive=zipfile.ZipFile(io.BytesIO(fetch('https://codeload.github.com/Center-for-New-Testament-Restoration/transcriptions/zip/'+CNTR)))
    prefix='transcriptions-'+CNTR+'/'
    readme=text(archive.read(prefix+'README.md'))
    assert 'Alan Bunning' in readme and 'CC BY-SA 4.0' in readme
    names=[n for n in archive.namelist() if re.fullmatch(re.escape(prefix)+r'class 1/[A-Za-z0-9]+\.txt',n)]
    assert len(names)==130
    data=[defaultdict(list) for _ in range(27)];inventory=[];count=0;dups=0
    for path in names:
        witness=path.rsplit('/',1)[-1].removesuffix('.txt');b=archive.read(path)
        lines=text(b).splitlines();seen=set();refset=set()
        for line_no,line in enumerate(lines,1):
            m=re.fullmatch(r'(\d{2})(\d{3})(\d{3}) (.+)',line)
            assert m,(witness,line_no)
            book,c,v=map(int,m.groups()[:3]);assert 40<=book<=66 and 0<c<=150 and 0<=v<=176,(witness,line)
            ref=f'{c}:{v}';k=(book,ref)
            if k in seen:dups+=1
            seen.add(k);refset.add(book-1)
            # Retain the exact MES text, absent/present markers, source line and multiple source entries.
            data[book-40][ref].append([witness,m[4],line_no]);count+=1
        inventory.append(dict(id=witness,records=len(lines),books=sorted(refset),sha256=hashlib.sha256(b).hexdigest()))
    assert count==41956 and dups==4 and all(data),(count,dups)
    john=data[3]['3:16'];assert {'01','03','P66','P75'}<=set(row[0] for row in john)
    assert any(row[0]=='P66' and 'x{ηαγαπηησεν} {ηγαπησεν}' in row[1] for row in john)
    files=[save(f'cntr-{b+39}',dict(rows)) for b,rows in enumerate(data)]
    return dict(type='witnesses',count=count,witnesses=len(inventory),inventory=inventory,books=list(range(39,66)),duplicateReferences=dups,files=files)

# Pinned public-domain English historical translations; no machine-translated works.
PATRISTIC_WORKS={'anf-classics': [['Irenaeus/Irenaeus Against Heresies Book 1.html', 'Against Heresies — Book 1', 'b5deaf46c068604375859f18e95e461c9b05c193'], ['Irenaeus/Irenaeus Against Heresies Book 2.html', 'Against Heresies — Book 2', 'e2b7a94a881cddd644f09cae124fe88f8adb14ba'], ['Irenaeus/Irenaeus Against Heresies Book 3.html', 'Against Heresies — Book 3', '54ebfa81082e6326eeae75a5f705569733973207'], ['Irenaeus/Irenaeus Against Heresies Book 4.html', 'Against Heresies — Book 4', '0506e1b51e7248870ccc3a6602be2d77c9ffe8d4'], ['Irenaeus/Irenaeus Against Heresies Book 5.html', 'Against Heresies — Book 5', 'b90ba3a80491f01ba2789889ff098c5ca6351ade'], ['Origen of Alexandria/Against Celsus/Book 1.html', 'Against Celsus — Book 1', '88b4e2c540b6b21d7a4af9f4ff52497c9efcaba6'], ['Origen of Alexandria/Against Celsus/Book 2.html', 'Against Celsus — Book 2', '0fc58dbc28a024703f3ead262e9bb97cdb99b457'], ['Origen of Alexandria/Against Celsus/Book 3.html', 'Against Celsus — Book 3', '290939aeaad69afacfc06283c10030fe43cbd6cd'], ['Origen of Alexandria/Against Celsus/Book 4.html', 'Against Celsus — Book 4', '1ddaeb80c810908790965c604dd624ed28571827'], ['Origen of Alexandria/Against Celsus/Book 5.html', 'Against Celsus — Book 5', '8efad90bb158c394ac03208878c2940d4e278900'], ['Origen of Alexandria/Against Celsus/Book 6.html', 'Against Celsus — Book 6', 'e240c932ebbb14b0602a80a2ef03e58c4e8299dd'], ['Origen of Alexandria/Against Celsus/Book 7.html', 'Against Celsus — Book 7', 'ef54474a69925819c0a2bc3d4091834c34ab0636'], ['Origen of Alexandria/Against Celsus/Book 8.html', 'Against Celsus — Book 8', '51ea6c4e48abd50f87a96ca283e7f1471cc86c6f']], 'eusebius-history': [['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 1.html', 'Church History — Book 1', '6cc15ff7f2a5688887063e5de9e8f550fbc2d81c'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 2.html', 'Church History — Book 2', 'a21e86210aec932f4e2b06a278ba9785a08f6981'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 3.html', 'Church History — Book 3', '204b35b45b7cca61c919bedf8557edf68228e02f'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 4.html', 'Church History — Book 4', '51dabe4e3ee9f5307ca2f67f7351f7782d1b0423'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 5.html', 'Church History — Book 5', '6e79e3b1767ca313d8d52fb53a3c492f9a0bb305'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 6.html', 'Church History — Book 6', '12bb8b3134590e7bc267fa7fff9a319f37a29474'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 7.html', 'Church History — Book 7', 'ad6d80a718ff2096c83aeba823b7ba97839c555d'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 8.html', 'Church History — Book 8', '1ca875bedfa87ff78cbbad633f0c3d7ae7834335'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 9.html', 'Church History — Book 9', 'af382c7b378f1d3de24dd921d11d956b76472c3a'], ['Eusebius of Caesarea/THE CHURCH HISTORY OF EUSEBIUS/Book 10.html', 'Church History — Book 10', '2e5da8aacc968f288e3754c19279c86432521794']], 'augustine-classics': [['Augustine of Hippo/Confessions/Book 1.html', 'Confessions — Book 1', '11c01915a603ae0e10dcb5ab38690142f821196a'], ['Augustine of Hippo/Confessions/Book 2.html', 'Confessions — Book 2', '27b359a260150dab9e9f7026fd3990ecce993ddb'], ['Augustine of Hippo/Confessions/Book 3.html', 'Confessions — Book 3', 'd36535d361eb1f60559b93d2a6d92ee01578eca6'], ['Augustine of Hippo/Confessions/Book 4.html', 'Confessions — Book 4', 'b66386a69a52715f38f286b7371ea9a6b6c7021a'], ['Augustine of Hippo/Confessions/Book 5.html', 'Confessions — Book 5', '342f0a2e5f7de916ddecc38b639e8893346b2df5'], ['Augustine of Hippo/Confessions/Book 6.html', 'Confessions — Book 6', 'c7a8fac46505a6a6dbe4c3eca2810899d0936b2a'], ['Augustine of Hippo/Confessions/Book 7.html', 'Confessions — Book 7', '852f27ce426179835dd31508b2484af7bc4b5113'], ['Augustine of Hippo/Confessions/Book 8.html', 'Confessions — Book 8', 'c5d9142eb9690dc74fec77f5ce23c36c1c385514'], ['Augustine of Hippo/Confessions/Book 9.html', 'Confessions — Book 9', 'ab396ed8c64b4973ffd4f9813d6cb1baf9942088'], ['Augustine of Hippo/Confessions/Book 10.html', 'Confessions — Book 10', 'e33ba45e5b75f55a536ecc40db285bb77932e555'], ['Augustine of Hippo/Confessions/Book 11.html', 'Confessions — Book 11', 'f4b362c0f51154710fd101cd7118a0e5d32e867e'], ['Augustine of Hippo/Confessions/Book 12.html', 'Confessions — Book 12', '862d673a592806870a5aa32879e2cbc5c6bb7ed7'], ['Augustine of Hippo/Confessions/Book 13.html', 'Confessions — Book 13', 'a8243da8873d2dce60069c0404a1f1d3c0151e4c'], ['Augustine of Hippo/On Christian Doctrine/Book 1.html', 'On Christian Doctrine — Book 1', '73b73e89ad35db4c9f75e959aeaeb4e7dfc29330'], ['Augustine of Hippo/On Christian Doctrine/Book 2.html', 'On Christian Doctrine — Book 2', 'b3c456e1ab0eacb4026a350c563c6d3ebc271a6d'], ['Augustine of Hippo/On Christian Doctrine/Book 3.html', 'On Christian Doctrine — Book 3', '059b32444eefe51414a38db2499d4bf12eae206c'], ['Augustine of Hippo/On Christian Doctrine/Book 4.html', 'On Christian Doctrine — Book 4', '893bf3934e46550884cf93e5f14af3dafd0ec399'], ['Augustine of Hippo/The City of God/Book 1.html', 'The City of God — Book 1', '2d3514f2def408fb14b3373eacc06f019408a43f'], ['Augustine of Hippo/The City of God/Book 2.html', 'The City of God — Book 2', 'd6cd0fa343a7a6005d20b36d1b426309585e6b84'], ['Augustine of Hippo/The City of God/Book 3.html', 'The City of God — Book 3', 'ecccb915fcf16e970ab6e558e92aa170d9dc2753'], ['Augustine of Hippo/The City of God/Book 4.html', 'The City of God — Book 4', 'd144c637ae35286c49fd58b9df73e66cb7cc782e'], ['Augustine of Hippo/The City of God/Book 5.html', 'The City of God — Book 5', 'e172b1a5266c45ce746cf05fc251711136754848'], ['Augustine of Hippo/The City of God/Book 6.html', 'The City of God — Book 6', '08b2ea0730a95ff810d8b1120ab68787d7b6605d'], ['Augustine of Hippo/The City of God/Book 7.html', 'The City of God — Book 7', 'eb2952ac49642742f22258b4e6ccd7248e8ae9e0'], ['Augustine of Hippo/The City of God/Book 8.html', 'The City of God — Book 8', '7b2cce01e1ba80489b41580f9c6950aea78df58f'], ['Augustine of Hippo/The City of God/Book 9.html', 'The City of God — Book 9', 'cbff121eeeb087636cae6282a0be2d7ebea128c3'], ['Augustine of Hippo/The City of God/Book 10.html', 'The City of God — Book 10', 'c48694c34ab420b2260d761950d1eb452eda2382'], ['Augustine of Hippo/The City of God/Book 11.html', 'The City of God — Book 11', '7f9fa83acc1fc612406935e695064e293e6cdef0'], ['Augustine of Hippo/The City of God/Book 12.html', 'The City of God — Book 12', '438d4a5a9a2713a2e2ff3ab3414d1c8fb69098c5'], ['Augustine of Hippo/The City of God/Book 13.html', 'The City of God — Book 13', '9745362524781c24efa7aadbd6b568ebaadfadde'], ['Augustine of Hippo/The City of God/Book 14.html', 'The City of God — Book 14', '6a0eb777becf9e9b9bf1c7f1e19ace594e260531'], ['Augustine of Hippo/The City of God/Book 15.html', 'The City of God — Book 15', 'f7395ac1c84a55d29f84e6da8b7dae3e42956eec'], ['Augustine of Hippo/The City of God/Book 16.html', 'The City of God — Book 16', 'b8de64eb2f5ea071551e78336f277c42f6532b9e'], ['Augustine of Hippo/The City of God/Book 17.html', 'The City of God — Book 17', 'cfa9c393acdf04ced16746a5379226af14cd3232'], ['Augustine of Hippo/The City of God/Book 18.html', 'The City of God — Book 18', 'a7b5e14adb2da81693d58370fdaf0a7ce9bff694'], ['Augustine of Hippo/The City of God/Book 19.html', 'The City of God — Book 19', '073b6b42192738975b8573cef01c79d822cc3e40'], ['Augustine of Hippo/The City of God/Book 20.html', 'The City of God — Book 20', '4cd977adbf02871a9a33bccfdca3f1de4adf210e'], ['Augustine of Hippo/The City of God/Book 21.html', 'The City of God — Book 21', 'b81b5888931032378db5c55d759bc105f7508c1b'], ['Augustine of Hippo/The City of God/Book 22.html', 'The City of God — Book 22', 'ce76884943cc644dfd484bf6e093618e869b1a1b']], 'greek-fathers': [['Cyril of Jerusalem/CATECHETICAL LECTURES/Procatechesis.html', 'Catechetical Lectures — Prologue', '50ee645f4fd9be359be5f036dba1ff94fc6f2f82'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 1.html', 'Catechetical Lectures — Lecture 1', '1e560bad81cd912e2dbba7805ac6c78906889cee'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 2.html', 'Catechetical Lectures — Lecture 2', '3636442b94a917d219e7138bd5415a1e61ebf63a'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 3.html', 'Catechetical Lectures — Lecture 3', 'f5aea99316de5fa1454bac1f31cf69192e5f6105'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 4.html', 'Catechetical Lectures — Lecture 4', '9f74d6725cb4e516f93b80b680e2f0332bff779e'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 5.html', 'Catechetical Lectures — Lecture 5', '8ad69ef9ca3c94c40c41f6b3df164816eba4b276'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 6.html', 'Catechetical Lectures — Lecture 6', 'e9c73a17ce0ee816b1c0fd699fa6eb6aaa9f02c6'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 7.html', 'Catechetical Lectures — Lecture 7', '0b84db27aa75e8255ad557975fbcdd673c2ad841'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 8.html', 'Catechetical Lectures — Lecture 8', '77aad80324123005396b109ad7996a206e4f5b5a'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 9.html', 'Catechetical Lectures — Lecture 9', '2adb621209be62741477da471be1760a38d8a47a'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 10.html', 'Catechetical Lectures — Lecture 10', '50ee860f2238dd59973af410892c8c560a959d21'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 11.html', 'Catechetical Lectures — Lecture 11', '5bf40d80b223d70c3b906b178bc4c34b86d8dc1c'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 12.html', 'Catechetical Lectures — Lecture 12', '836c2c3023c4c9f672dfaa9502d75478bf7fa7f0'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 13.html', 'Catechetical Lectures — Lecture 13', '7bb13b6b2bbc411b3d7dee6c9274babbde47a205'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 14.html', 'Catechetical Lectures — Lecture 14', 'd1a54d6b2287b88894d599bec1c5bd2306bd15e7'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 15.html', 'Catechetical Lectures — Lecture 15', '16f5ece3ca3a59dc8219e13055e9d1eb72847b6c'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 16.html', 'Catechetical Lectures — Lecture 16', 'ccadbd2d0b9d103e8096b1c8e4b50dbec767e3bc'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 17.html', 'Catechetical Lectures — Lecture 17', '60b74b7e74ed9a1ca8e0558fc180ae938e4fda3d'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 18.html', 'Catechetical Lectures — Lecture 18', '60cb2d5865520d5cc4c16653cbea1fb8bdc437ab'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 19.html', 'Catechetical Lectures — Lecture 19', 'dd88ed23400c0549f41c7fa2889701c7aeb14237'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 20.html', 'Catechetical Lectures — Lecture 20', '20dcd378ce2d0fdbb74ef3c6221ad2a4b0c3dd3e'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 21.html', 'Catechetical Lectures — Lecture 21', 'f4c6415281ea43cb48afbae10556e8da4b4a0ae4'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 22.html', 'Catechetical Lectures — Lecture 22', 'd3705153fbe4127422a4dbe7cc0077a8a6918613'], ['Cyril of Jerusalem/CATECHETICAL LECTURES/Lecture 23.html', 'Catechetical Lectures — Lecture 23', '5d571e4afdd69fc2ac30e22eb9d142648a000b0d'], ['Basil of Caesarea/ON THE SPIRIT.html', 'On the Holy Spirit', 'd13eb7ce9627133eb79ba534be8b4bce3e8d8928'], ['Basil of Caesarea/The Hexaemeron/Homily 1-In the Beginning God Made the Heaven and the Earth.html', 'Hexaemeron — Homily 1', 'd91d65df863d274460189248c367c997c70a2ce0'], ['Basil of Caesarea/The Hexaemeron/Homily 2-"The Earth Was Invisible and Unfinished".html', 'Hexaemeron — Homily 2', '8bdad41384bd456eb5d3b58ee09a667aec4b6884'], ['Basil of Caesarea/The Hexaemeron/Homily 3-On the Firmament.html', 'Hexaemeron — Homily 3', '51e46a8f86ca5ff5812acf8c4503af7076450579'], ['Basil of Caesarea/The Hexaemeron/Homily 4-Upon the Gathering Together of the Waters.html', 'Hexaemeron — Homily 4', '17cc498db1656970ed0d565b23378a4f9f346509'], ['Basil of Caesarea/The Hexaemeron/Homily 5-The Germination of the Earth.html', 'Hexaemeron — Homily 5', '903f3d6ee5331c5f3e8ecf0086e3ae874481a958'], ['Basil of Caesarea/The Hexaemeron/Homily 6-The Creation of Luminous Bodies.html', 'Hexaemeron — Homily 6', '942ae94812a0fbe9ff6d981936dbe959f93bc31f'], ['Basil of Caesarea/The Hexaemeron/Homily 7-The Creation of Moving Creatures.html', 'Hexaemeron — Homily 7', '2fb2a419b82638df519219a57f54272d9922c7b9'], ['Basil of Caesarea/The Hexaemeron/Homily 8-The Creation of Fowl and Water Animals.html', 'Hexaemeron — Homily 8', '4c14b2419cc6aec6b14cda065f2eb36ffe712b29'], ['Basil of Caesarea/The Hexaemeron/Homily 9-The Creation of Terrestrial Animals.html', 'Hexaemeron — Homily 9', '8db34bb4befe4dca4a3380230f9b4819621622cb']]}
def patristic_expanded(id):
    specs=PATRISTIC_WORKS[id]
    def parse(spec):
        path,title,sha=spec;data=raw('HistoricalChristianFaith/Writings-Database',FATHERS,path)
        assert hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==sha,path
        s=text(data);assert not re.search(r'ChatGPT|AI.generated|machine.translat',s,re.I),path
        assert '<article class="writing"' in s and '</article>' in s,path
        parser=HistoricalText();parser.feed(s);parser.flush()
        assert len(parser.rows)>10 and sum(len(r[1]) for r in parser.rows)>3500,path
        # Only headings from the source become navigation anchors; source text/footnote numbers follow source order.
        author=path.split('/',1)[0]
        return title,author,'https://github.com/HistoricalChristianFaith/Writings-Database/blob/'+FATHERS+'/'+urllib.parse.quote(path,safe='/'),parser.rows
    with ThreadPoolExecutor(max_workers=10) as pool:
        works=[reading_work(id,i,*rec) for i,rec in enumerate(pool.map(parse,specs))]
    return dict(type='collection',count=len(works),paragraphs=sum(w['paragraphs'] for w in works),works=works,files=[f for w in works for f in w['files']])

# More public-domain NPNF primary texts, pinned at the exact HTML blob.
# Passage pointers are the printed opening headings, not inferred exposition
# coverage. For the Sermon on the Mount the source describes book-level scope.
PATRISTIC_PHASE12={'chrysostom-romans': [{'path': 'John Chrysostom/Homilies/On Romans/Homily 1.html', 'title': 'Homily 1', 'sha': 'fa1aabd9c4affe6ea94205f9dd9e4e9ce4dd0c3d', 'size': 24824, 'header': 'ROM. I. 1, 2', 'opening': [[44, 1, 1, 2]], 'openingLabel': 'Romans 1:1–2'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 2.html', 'title': 'Homily 2', 'sha': '92ce370651daac1f33ada430c3b42f38cdeeeebf', 'size': 41785, 'header': 'ROM. I. 8', 'opening': [[44, 1, 8, 8]], 'openingLabel': 'Romans 1:8'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 3.html', 'title': 'Homily 3', 'sha': 'fc2e5cc3cb905740d76f488cba7e9ac70fe3c0be', 'size': 27495, 'header': 'ROM. I. 18', 'opening': [[44, 1, 18, 18]], 'openingLabel': 'Romans 1:18'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 4.html', 'title': 'Homily 4', 'sha': '8f490ccbc80e56b2c331cc69a2ea290ad2569e1e', 'size': 21159, 'header': 'ROM. I. 26, 27', 'opening': [[44, 1, 26, 27]], 'openingLabel': 'Romans 1:26–27'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 5.html', 'title': 'Homily 5', 'sha': 'ed2d0c70cf5c24934841bb758227252e6ecfc422', 'size': 47844, 'header': 'ROM. I. 28', 'opening': [[44, 1, 28, 28]], 'openingLabel': 'Romans 1:28'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 6.html', 'title': 'Homily 6', 'sha': '39b156723e92e599e1b06c01216af1e2bf44a413', 'size': 42797, 'header': 'ROM. II. 17, 18', 'opening': [[44, 2, 17, 18]], 'openingLabel': 'Romans 2:17–18'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 7.html', 'title': 'Homily 7', 'sha': '16fb4509e071be63ac291ff67e86819813006902', 'size': 56798, 'header': 'ROM. III. 9-18', 'opening': [[44, 3, 9, 18]], 'openingLabel': 'Romans 3:9–18'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 8.html', 'title': 'Homily 8', 'sha': '14fd08c5e582a51db9539e1f282cb1f07036bbc9', 'size': 56133, 'header': 'ROM. IV. 1, 2', 'opening': [[44, 4, 1, 2]], 'openingLabel': 'Romans 4:1–2'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 9.html', 'title': 'Homily 9', 'sha': 'b82d4252df337ae891d606b724db10513473f1ad', 'size': 32119, 'header': 'ROM. IV. 23', 'opening': [[44, 4, 23, 23]], 'openingLabel': 'Romans 4:23'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 10.html', 'title': 'Homily 10', 'sha': 'fb1897f9c2b3eed05a9bdbf5aec2bd44a4de759b', 'size': 39496, 'header': 'ROM. V. 12', 'opening': [[44, 5, 12, 12]], 'openingLabel': 'Romans 5:12'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 11.html', 'title': 'Homily 11', 'sha': 'cc25f7e2e4b68d3b08b6762f9330d054c3ff4415', 'size': 43796, 'header': 'ROM. VI. 5', 'opening': [[44, 6, 5, 5]], 'openingLabel': 'Romans 6:5'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 12.html', 'title': 'Homily 12', 'sha': 'bbeba7ebfe20aa249b6e968ddf5c5681da17b531', 'size': 59904, 'header': 'ROM. VI. 19', 'opening': [[44, 6, 19, 19]], 'openingLabel': 'Romans 6:19'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 13.html', 'title': 'Homily 13', 'sha': 'bc9bd886ed12f6be52817133967ad1ca4f32a05a', 'size': 69128, 'header': 'ROM. VII. 14', 'opening': [[44, 7, 14, 14]], 'openingLabel': 'Romans 7:14'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 14.html', 'title': 'Homily 14', 'sha': 'd4b4620e78942f2597ba1458319ef16c68f3a621', 'size': 69434, 'header': 'ROM. VIII. 12, 13', 'opening': [[44, 8, 12, 13]], 'openingLabel': 'Romans 8:12–13'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 15.html', 'title': 'Homily 15', 'sha': '9e08d5260c9a4d44a7425f427e5a025628f9207e', 'size': 35055, 'header': 'ROM. VIII. 28', 'opening': [[44, 8, 28, 28]], 'openingLabel': 'Romans 8:28'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 16.html', 'title': 'Homily 16', 'sha': 'e8d56c6a18ac4f4e135de20e9cfbdc9cb4aa8d4e', 'size': 67720, 'header': 'ROM. IX. 1', 'opening': [[44, 9, 1, 1]], 'openingLabel': 'Romans 9:1'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 17.html', 'title': 'Homily 17', 'sha': '24e81b47d8d66f315c10c9d0a0640a53d3c92e23', 'size': 36088, 'header': 'ROM. X. 1', 'opening': [[44, 10, 1, 1]], 'openingLabel': 'Romans 10:1'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 18.html', 'title': 'Homily 18', 'sha': '2ee8e2618c79f154087694a45d12f383e40d86c9', 'size': 43843, 'header': 'ROM. X. 14, 15', 'opening': [[44, 10, 14, 15]], 'openingLabel': 'Romans 10:14–15'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 19.html', 'title': 'Homily 19', 'sha': '8fa20c963ad813a41095a83d57449736eb5b61da', 'size': 53249, 'header': 'ROM. XI. 7', 'opening': [[44, 11, 7, 7]], 'openingLabel': 'Romans 11:7'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 20.html', 'title': 'Homily 20', 'sha': 'de7ff77b1c9dbb252683d8683cde330e8b1b41c6', 'size': 27297, 'header': 'ROM. XII. 1', 'opening': [[44, 12, 1, 1]], 'openingLabel': 'Romans 12:1'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 21.html', 'title': 'Homily 21', 'sha': 'd8e4111550d882ab6820ae1b3df149fac8e58867', 'size': 29077, 'header': 'ROM. XII. 4, 5', 'opening': [[44, 12, 4, 5]], 'openingLabel': 'Romans 12:4–5'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 22.html', 'title': 'Homily 22', 'sha': 'de77ccdcb7b47b8e7c5b46479d9eada9d88c3fba', 'size': 24204, 'header': 'ROM. XII. 14', 'opening': [[44, 12, 14, 14]], 'openingLabel': 'Romans 12:14'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 23.html', 'title': 'Homily 23', 'sha': '469dd8d2ae6f707f9c5fd11ae4bf19d25a7e41c4', 'size': 33648, 'header': 'ROM. XIII. 1', 'opening': [[44, 13, 1, 1]], 'openingLabel': 'Romans 13:1'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 24.html', 'title': 'Homily 24', 'sha': 'da01241c7c86233483dfa48bbf1f359130eff819', 'size': 24273, 'header': 'ROM. XIII. 11', 'opening': [[44, 13, 11, 11]], 'openingLabel': 'Romans 13:11'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 25.html', 'title': 'Homily 25', 'sha': '3a1740e15d9c15d5886caf4b8f5534b97b7125fb', 'size': 44281, 'header': 'ROM. XIV. 1, 2', 'opening': [[44, 14, 1, 2]], 'openingLabel': 'Romans 14:1–2'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 26.html', 'title': 'Homily 26', 'sha': '42d8333853fd7c503fbf050cd31824cfe5a4ec60', 'size': 26106, 'header': 'ROM. XIV. 14', 'opening': [[44, 14, 14, 14]], 'openingLabel': 'Romans 14:14'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 27.html', 'title': 'Homily 27', 'sha': '33a678b6922ce6195b49a1af9ffcf14deb9d09a7', 'size': 23930, 'header': 'ROM. XIV. 25-27', 'opening': [[44, 14, 25, 27]], 'openingLabel': 'Romans 14:25–27'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 28.html', 'title': 'Homily 28', 'sha': '2c44bb20cb5960d84fad5511f9afdb22184ba343', 'size': 19103, 'header': 'ROM. XV. 8', 'opening': [[44, 15, 8, 8]], 'openingLabel': 'Romans 15:8'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 29.html', 'title': 'Homily 29', 'sha': 'e04a91fc04ece5ccc7765136d17be83dd95c08d6', 'size': 29970, 'header': 'ROM. XV. 14', 'opening': [[44, 15, 14, 14]], 'openingLabel': 'Romans 15:14'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 30.html', 'title': 'Homily 30', 'sha': '7d9e71948cc3762457ca687ee9a1ea71041232f7', 'size': 29859, 'header': 'ROM. XV. 25-27', 'opening': [[44, 15, 25, 27]], 'openingLabel': 'Romans 15:25–27'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 31.html', 'title': 'Homily 31', 'sha': '9b29d31c47dd85a5c6d028668756890abcb7501f', 'size': 36482, 'header': 'ROM. XVI. 5', 'opening': [[44, 16, 5, 5]], 'openingLabel': 'Romans 16:5'}, {'path': 'John Chrysostom/Homilies/On Romans/Homily 32.html', 'title': 'Homily 32', 'sha': 'e1f709a79e215c8c4b55210cec75eaed4a39a6ad', 'size': 27219, 'header': 'ROM. XVI. 17, 18', 'opening': [[44, 16, 17, 18]], 'openingLabel': 'Romans 16:17–18'}], 'chrysostom-ephesians': [{'path': 'John Chrysostom/Homilies/On Ephesians/Homily 1.html', 'title': 'Homily 1', 'sha': '2bf7f6c0e040b05c0590a91e1333dd664a5fb0b7', 'size': 22643, 'header': 'Chapter I. Verses 1-2', 'opening': [[48, 1, 1, 2]], 'openingLabel': 'Ephesians 1:1–2'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 2.html', 'title': 'Homily 2', 'sha': 'd4d0e41d2cbd302a988495c0f1055be99afce2cc', 'size': 21688, 'header': 'Chapter I. Verses 11-14', 'opening': [[48, 1, 11, 14]], 'openingLabel': 'Ephesians 1:11–14'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 3.html', 'title': 'Homily 3', 'sha': '565d8a31fb4906495bcda461f0d483e2c9f61ae9', 'size': 28174, 'header': 'VERSES. 15-20', 'opening': [], 'openingLabel': 'Verses 15–20 (chapter unstated in heading)'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 4.html', 'title': 'Homily 4', 'sha': '76f09ceb029910ec2994a6b49d232621eb33d9dc', 'size': 23909, 'header': 'Chapter. II. Verses 1-3', 'opening': [[48, 2, 1, 3]], 'openingLabel': 'Ephesians 2:1–3'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 5.html', 'title': 'Homily 5', 'sha': 'a6c8d261f406df817497cb9e866baf2a47bfd4b1', 'size': 20478, 'header': 'Chapter II. Verses 11, 12', 'opening': [[48, 2, 11, 12]], 'openingLabel': 'Ephesians 2:11–12'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 6.html', 'title': 'Homily 6', 'sha': 'd4796580c93892bb354d81120ca241fff184cf72', 'size': 23715, 'header': 'Chapter II. Verses 17-22', 'opening': [[48, 2, 17, 22]], 'openingLabel': 'Ephesians 2:17–22'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 7.html', 'title': 'Homily 7', 'sha': '4ae3c0b9a91cd0637feb959aa9a2f07c4c3f967b', 'size': 22557, 'header': 'Chapter III. Verses 8-11', 'opening': [[48, 3, 8, 11]], 'openingLabel': 'Ephesians 3:8–11'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 8.html', 'title': 'Homily 8', 'sha': '64966f4df4e13b843f5742c1931a024b9de7bf99', 'size': 51316, 'header': 'Chapter IV. Verses 1, 2', 'opening': [[48, 4, 1, 2]], 'openingLabel': 'Ephesians 4:1–2'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 9.html', 'title': 'Homily 9', 'sha': '9747b9c074751f1bd6820986b5516920d393ac1b', 'size': 21612, 'header': 'Chapter IV. Verses 1-3', 'opening': [[48, 4, 1, 3]], 'openingLabel': 'Ephesians 4:1–3'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 10.html', 'title': 'Homily 10', 'sha': '71f251429f28f0c1c7d17aa04dc78537e38aa9bf', 'size': 17177, 'header': 'EPHESIANS IV. 4', 'opening': [[48, 4, 4, 4]], 'openingLabel': 'Ephesians 4:4'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 11.html', 'title': 'Homily 11', 'sha': '59e7c0a0646f653519d1d584a775549c7beef77b', 'size': 30803, 'header': 'Ephesians iv. 4-7', 'opening': [[48, 4, 4, 7]], 'openingLabel': 'Ephesians 4:4–7'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 12.html', 'title': 'Homily 12', 'sha': '54e1bbf7dcea3a387ce0007ef30c0f8e060208a1', 'size': 16541, 'header': 'Ephesians iv. 17', 'opening': [[48, 4, 17, 17]], 'openingLabel': 'Ephesians 4:17'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 13.html', 'title': 'Homily 13', 'sha': '1deb7299e548cd9e883d62cbdedeb9d02b4463c3', 'size': 24305, 'header': 'Ephesians iv. 17-19', 'opening': [[48, 4, 17, 19]], 'openingLabel': 'Ephesians 4:17–19'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 14.html', 'title': 'Homily 14', 'sha': 'aa01225eeaf0d02153612d26d262bcc50f23610b', 'size': 20143, 'header': 'Ephesians iv. 25-27', 'opening': [[48, 4, 25, 27]], 'openingLabel': 'Ephesians 4:25–27'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 15.html', 'title': 'Homily 15', 'sha': '29b68bf004eb47958912327b38cbad81708afe12', 'size': 20937, 'header': 'Ephesians iv. 31', 'opening': [[48, 4, 31, 31]], 'openingLabel': 'Ephesians 4:31'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 16.html', 'title': 'Homily 16', 'sha': '90ed550b49bca51087b1af8f7d1ba4124870725c', 'size': 15353, 'header': 'Ephesians iv. 31, 32', 'opening': [[48, 4, 31, 32]], 'openingLabel': 'Ephesians 4:31–32'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 17.html', 'title': 'Homily 17', 'sha': '00add0d33bd9e5bff8e826e0d396a9820530ea85', 'size': 17713, 'header': 'Ephesians iv. 32, And v. 1, 2', 'opening': [[48, 4, 32, 32], [48, 5, 1, 2]], 'openingLabel': 'Ephesians 4:32; 5:1–2'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 18.html', 'title': 'Homily 18', 'sha': '191acc7f51b57bb954bfe030d4e4d1ba3abe38ef', 'size': 22673, 'header': 'Ephesians v. 5, 6', 'opening': [[48, 5, 5, 6]], 'openingLabel': 'Ephesians 5:5–6'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 19.html', 'title': 'Homily 19', 'sha': 'e551b3e0a943b7d032c6de3d10123f9397af7c0a', 'size': 28993, 'header': 'Ephesians v. 15, 16, 17', 'opening': [[48, 5, 15, 17]], 'openingLabel': 'Ephesians 5:15–17'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 20.html', 'title': 'Homily 20', 'sha': '0dc826cd15c4bfd6ed1b1e7ebef12ef53a0cd120', 'size': 51215, 'header': 'Ephesians v. 22-24', 'opening': [[48, 5, 22, 24]], 'openingLabel': 'Ephesians 5:22–24'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 21.html', 'title': 'Homily 21', 'sha': '0f4dfeb03be2c7d100d168b256458caed9a0069d', 'size': 22299, 'header': 'EPHESIANS vi. 1-3', 'opening': [[48, 6, 1, 3]], 'openingLabel': 'Ephesians 6:1–3'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 22.html', 'title': 'Homily 22', 'sha': '1cb2c49cf427b322481d6ef1fdbdabfd0a8a4c46', 'size': 30115, 'header': 'EPHESIANS vi. 5-8', 'opening': [[48, 6, 5, 8]], 'openingLabel': 'Ephesians 6:5–8'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 23.html', 'title': 'Homily 23', 'sha': 'dca4c3851141d5fdf9ac902a252ecae2d05f553a', 'size': 17114, 'header': 'Ephesians vi. 14', 'opening': [[48, 6, 14, 14]], 'openingLabel': 'Ephesians 6:14'}, {'path': 'John Chrysostom/Homilies/On Ephesians/Homily 24.html', 'title': 'Homily 24', 'sha': '60af6dda88f527b0862ff61a26aa28eae01dd97d', 'size': 28375, 'header': 'Ephesians vi. 14-17', 'opening': [[48, 6, 14, 17]], 'openingLabel': 'Ephesians 6:14–17'}], 'augustine-trinity': [{'path': 'Augustine of Hippo/On The Trinity/Book 1.html', 'title': 'On the Trinity — Book 1', 'sha': '1e6e87192acaa13d2377b88a219e71ba9205ceee', 'size': 122959}, {'path': 'Augustine of Hippo/On The Trinity/Book 2.html', 'title': 'On the Trinity — Book 2', 'sha': 'f22bbba3e831c1689d69f2aaafa2ee15c5163b24', 'size': 101743}, {'path': 'Augustine of Hippo/On The Trinity/Book 3.html', 'title': 'On the Trinity — Book 3', 'sha': 'cba1bdbbc7d2de8e409cbdbf58035ff4be7fcbd6', 'size': 77479}, {'path': 'Augustine of Hippo/On The Trinity/Book 4.html', 'title': 'On the Trinity — Book 4', 'sha': 'c056102af99fcdd0c84b71323cdd0c1a002f2f3a', 'size': 102004}, {'path': 'Augustine of Hippo/On The Trinity/Book 5.html', 'title': 'On the Trinity — Book 5', 'sha': '6373b7ceb2950fb3e055c266876da6c78877ac25', 'size': 55242}, {'path': 'Augustine of Hippo/On The Trinity/Book 6.html', 'title': 'On the Trinity — Book 6', 'sha': '696aedba31a5698a1f2882e19b56d36889473f58', 'size': 36535}, {'path': 'Augustine of Hippo/On The Trinity/Book 7.html', 'title': 'On the Trinity — Book 7', 'sha': 'd8d6918915e0da7ba0445292f0b2f07c91b32df2', 'size': 55098}, {'path': 'Augustine of Hippo/On The Trinity/Book 8.html', 'title': 'On the Trinity — Book 8', 'sha': 'a32a3a9c5f9d7b252cd7c6cbb3f58108de54806b', 'size': 53073}, {'path': 'Augustine of Hippo/On The Trinity/Book 9.html', 'title': 'On the Trinity — Book 9', 'sha': '7062d56dceb1755a42069c1fe0ffe55226eadf44', 'size': 50582}, {'path': 'Augustine of Hippo/On The Trinity/Book 10.html', 'title': 'On the Trinity — Book 10', 'sha': '8fd5a7cd175eefa0cd789b54fe44dd20e1c0e478', 'size': 49865}, {'path': 'Augustine of Hippo/On The Trinity/Book 11.html', 'title': 'On the Trinity — Book 11', 'sha': '97f2c013052ac4332edcb15f396a6e837d2ce5c6', 'size': 56534}, {'path': 'Augustine of Hippo/On The Trinity/Book 12.html', 'title': 'On the Trinity — Book 12', 'sha': '14639d975172efa832b5f8e842333ac6c85a7bfd', 'size': 57039}, {'path': 'Augustine of Hippo/On The Trinity/Book 13.html', 'title': 'On the Trinity — Book 13', 'sha': '3767ed8e5ab7ba2a4d3369915a776b7167413d3c', 'size': 90530}, {'path': 'Augustine of Hippo/On The Trinity/Book 14.html', 'title': 'On the Trinity — Book 14', 'sha': '1b97059c4d70da73fde1cd270f42d20ae11a7558', 'size': 84607}, {'path': 'Augustine of Hippo/On The Trinity/Book 15.html', 'title': 'On the Trinity — Book 15', 'sha': 'b2c413979d4dd135ee868d933707b66abdadc27d', 'size': 164972}], 'augustine-sermon': [{'path': "Augustine of Hippo/OUR LORD'S SERMON ON THE MOUNT/Book 1.html", 'title': 'Sermon on the Mount — Book 1', 'sha': 'ec7124667d4da55d9e1a0b809cc765ba622d7c11', 'size': 207857, 'openingLabel': 'Matthew 5 (book scope)', 'chapterScope': [[39, 5]]}, {'path': "Augustine of Hippo/OUR LORD'S SERMON ON THE MOUNT/Book 2.html", 'title': 'Sermon on the Mount — Book 2', 'sha': 'b10e5418e887c70a2dfe9d9312b6a7d2271cd91d', 'size': 198914, 'openingLabel': 'Matthew 6–7 (book scope)', 'chapterScope': [[39, 6], [39, 7]]}], 'athanasius-discourses': [{'path': 'Athanasius of Alexandria/Four Discourses Against the Arians/Discourse 1.html', 'title': 'Discourse 1', 'sha': '0452d17b52e4478f1a85685390113ca3d3576690', 'size': 272976}, {'path': 'Athanasius of Alexandria/Four Discourses Against the Arians/Discourse 2.html', 'title': 'Discourse 2', 'sha': '1973cde6927477899de2dec35911300f88751ddf', 'size': 331693}, {'path': 'Athanasius of Alexandria/Four Discourses Against the Arians/Discourse 3.html', 'title': 'Discourse 3', 'sha': 'efa055cdb75deffd04ac53f40c819a10a6ac11ec', 'size': 291303}, {'path': 'Athanasius of Alexandria/Four Discourses Against the Arians/Discourse 4.html', 'title': 'Discourse 4', 'sha': 'c33fb865f9feb167b6671d28b515e1cfab67d11d', 'size': 93941}], 'gregory-orations': [{'path': 'Gregory of Nazianzus/Orations/Oration 27.html', 'title': 'Theological Oration 27', 'sha': '53f804b20dbbf3ec9aca2e6b00f5aacfb3b5af8d', 'size': 23841}, {'path': 'Gregory of Nazianzus/Orations/Oration 28.html', 'title': 'Theological Oration 28', 'sha': 'b9fa79e65cd1192442e9ca01450014512526fb45', 'size': 74098}, {'path': 'Gregory of Nazianzus/Orations/Oration 29.html', 'title': 'Theological Oration 29', 'sha': '4ab084ee5f1225468711b59bdf19f8f657f4d914', 'size': 56538}, {'path': 'Gregory of Nazianzus/Orations/Oration 30.html', 'title': 'Theological Oration 30', 'sha': '9a465da5471370559e9edf458c3e57da5c3fda2b', 'size': 53036}, {'path': 'Gregory of Nazianzus/Orations/Oration 31.html', 'title': 'Theological Oration 31', 'sha': '98a47211fb11062d3372511158be36b0c0bab389', 'size': 63240}], 'ambrose-faith': [{'path': 'Ambrose of Milan/Exposition of the Christian Faith/Book 1.html', 'title': 'Exposition of the Christian Faith — Book 1', 'sha': '8205b99cbcfc2aeb87d125410d3395a527f21334', 'size': 153227}, {'path': 'Ambrose of Milan/Exposition of the Christian Faith/Book 2.html', 'title': 'Exposition of the Christian Faith — Book 2', 'sha': 'c8272cad8ec250d84c461ed77089e836fbd87270', 'size': 123122}, {'path': 'Ambrose of Milan/Exposition of the Christian Faith/Book 3.html', 'title': 'Exposition of the Christian Faith — Book 3', 'sha': '84fdf291c849cae78288e903c501f68cf96a3c33', 'size': 129623}, {'path': 'Ambrose of Milan/Exposition of the Christian Faith/Book 4.html', 'title': 'Exposition of the Christian Faith — Book 4', 'sha': 'fd5a266ddbeeef88178c37f54185a84a77b0f7f4', 'size': 128679}, {'path': 'Ambrose of Milan/Exposition of the Christian Faith/Book 5.html', 'title': 'Exposition of the Christian Faith — Book 5', 'sha': '35e0c0e65f166352286c88c2014a03a977084ec5', 'size': 181162}]}
PATRISTIC_PHASE12.update({'chrysostom-philippians': [{'path': 'John Chrysostom/Homilies/On Philippians/Homily 1.html', 'sha': '289f51339c1303870150ea94089db173151ddb06', 'size': 22269, 'title': 'Philippians — Homily 1', 'header': 'Philippians i. 1, 2', 'opening': [[49, 1, 1, 2]], 'openingLabel': 'Philippians 1:1–2'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 2.html', 'sha': '5dfa6ab533150f25e5d97e8c78b07add5bf67fd1', 'size': 26046, 'title': 'Philippians — Homily 2', 'header': 'Philippians i. 8-11', 'opening': [[49, 1, 8, 11]], 'openingLabel': 'Philippians 1:8–11'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 3.html', 'sha': 'f5ee9765eb0d1ed63613188e53705a7b1ecca90d', 'size': 21344, 'title': 'Philippians — Homily 3', 'header': 'Philippians i. 18-20', 'opening': [[49, 1, 18, 20]], 'openingLabel': 'Philippians 1:18–20'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 4.html', 'sha': '432916e2de242ed330bcff0ddae17c4e4de17093', 'size': 24484, 'title': 'Philippians — Homily 4', 'header': 'Philippians i. 22-26', 'opening': [[49, 1, 22, 26]], 'openingLabel': 'Philippians 1:22–26'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 5.html', 'sha': '5b6b2db36d19a812e82b9ef8d1c21e44299b2374', 'size': 16280, 'title': 'Philippians — Homily 5', 'header': 'Philippians ii. 1-4', 'opening': [[49, 2, 1, 4]], 'openingLabel': 'Philippians 2:1–4'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 6.html', 'sha': 'a264375a17c2525ad5955e73cbe5c8ba32936579', 'size': 32537, 'title': 'Philippians — Homily 6', 'header': 'Philippians ii. 5-8', 'opening': [[49, 2, 5, 8]], 'openingLabel': 'Philippians 2:5–8'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 7.html', 'sha': '1f3fe08a5e14838aa168f6ef421fffadb2b50f51', 'size': 32116, 'title': 'Philippians — Homily 7', 'header': 'Philippians ii. 5-11', 'opening': [[49, 2, 5, 11]], 'openingLabel': 'Philippians 2:5–11'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 8.html', 'sha': 'c75fc3e6fb2f22294468aae3ffd8e9839a93a2b6', 'size': 23829, 'title': 'Philippians — Homily 8', 'header': 'Philippians ii. 12-16', 'opening': [[49, 2, 12, 16]], 'openingLabel': 'Philippians 2:12–16'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 9.html', 'sha': '482e176127193cadd79f0dcd8fe045584d5704f2', 'size': 32318, 'title': 'Philippians — Homily 9', 'header': 'Philippians ii. 19-21', 'opening': [[49, 2, 19, 21]], 'openingLabel': 'Philippians 2:19–21'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 10.html', 'sha': '3232c2cf128ab6d7f40202af1edbe2949b472e3d', 'size': 25187, 'title': 'Philippians — Homily 10', 'header': 'Philippians iii. 1-3', 'opening': [[49, 3, 1, 3]], 'openingLabel': 'Philippians 3:1–3'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 11.html', 'sha': 'a580af8cd3c21599824d0630aecabb12f9d36e70', 'size': 21462, 'title': 'Philippians — Homily 11', 'header': 'Philippians iii. 7-10', 'opening': [[49, 3, 7, 10]], 'openingLabel': 'Philippians 3:7–10'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 12.html', 'sha': '61e5c49f361757b0adfa0b011f489c55f4553dca', 'size': 19075, 'title': 'Philippians — Homily 12', 'header': 'Philippians iii. 13, 14', 'opening': [[49, 3, 13, 14]], 'openingLabel': 'Philippians 3:13–14'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 13.html', 'sha': '02c7704025d1b4cc2470675e2f295da0c3fee7d9', 'size': 19200, 'title': 'Philippians — Homily 13', 'header': 'Philippians iii. 18-21', 'opening': [[49, 3, 18, 21]], 'openingLabel': 'Philippians 3:18–21'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 14.html', 'sha': '149979d66f0e2b27efeb54354def476b3d94d2e2', 'size': 15632, 'title': 'Philippians — Homily 14', 'header': 'Philippians iv. 4-7', 'opening': [[49, 4, 4, 7]], 'openingLabel': 'Philippians 4:4–7'}, {'path': 'John Chrysostom/Homilies/On Philippians/Homily 15.html', 'sha': 'd86f3140a9a4216f803e6eb5a66b03a946935e59', 'size': 30912, 'title': 'Philippians — Homily 15', 'header': 'Philippians iv. 10-14', 'opening': [[49, 4, 10, 14]], 'openingLabel': 'Philippians 4:10–14'}], 'chrysostom-colossians': [{'path': 'John Chrysostom/Homilies/On Colossians/Homily 1.html', 'sha': 'a513cadbedab28c6f53086c61e555fc3651ba7a4', 'size': 31449, 'title': 'Colossians — Homily 1', 'header': 'Colossians i. 1, 2', 'opening': [[50, 1, 1, 2]], 'openingLabel': 'Colossians 1:1–2'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 2.html', 'sha': '8c756bcad3ae2999a3c7a7366b5e84fb0cf26b0b', 'size': 31130, 'title': 'Colossians — Homily 2', 'header': 'Colossians i. 9, 10', 'opening': [[50, 1, 9, 10]], 'openingLabel': 'Colossians 1:9–10'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 3.html', 'sha': '6d774d0c604b997641368324be965e2407ce1709', 'size': 23099, 'title': 'Colossians — Homily 3', 'header': 'Colossians i. 15-18', 'opening': [[50, 1, 15, 18]], 'openingLabel': 'Colossians 1:15–18'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 4.html', 'sha': '4da79a022127548e28be24cdbf28b56260e6b5f4', 'size': 22934, 'title': 'Colossians — Homily 4', 'header': 'Colossians i. 21, 22', 'opening': [[50, 1, 21, 22]], 'openingLabel': 'Colossians 1:21–22'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 5.html', 'sha': '1af1a2849b3c1bd0c1082f27154f4f83db19f5da', 'size': 22822, 'title': 'Colossians — Homily 5', 'header': 'Colossians i. 26-28', 'opening': [[50, 1, 26, 28]], 'openingLabel': 'Colossians 1:26–28'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 6.html', 'sha': '0573f14ae442aca3cff066593150f56083d89467', 'size': 19020, 'title': 'Colossians — Homily 6', 'header': 'Colossians ii. 6, 7', 'opening': [[50, 2, 6, 7]], 'openingLabel': 'Colossians 2:6–7'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 7.html', 'sha': '8bf33034d02d27817db2566b1f1aacc749b8c273', 'size': 27271, 'title': 'Colossians — Homily 7', 'header': 'Colossians ii. 16-19', 'opening': [[50, 2, 16, 19]], 'openingLabel': 'Colossians 2:16–19'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 8.html', 'sha': '3407284d6323d005f3168baee9816221ffcf4b6a', 'size': 32046, 'title': 'Colossians — Homily 8', 'header': 'Colossians iii. 5-7', 'opening': [[50, 3, 5, 7]], 'openingLabel': 'Colossians 3:5–7'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 9.html', 'sha': '5b74ad048e8c9aab9e3c34251eea482e19d47120', 'size': 16982, 'title': 'Colossians — Homily 9', 'header': 'Colossians iii. 16, 17', 'opening': [[50, 3, 16, 17]], 'openingLabel': 'Colossians 3:16–17'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 10.html', 'sha': 'e44be177dc2bbb170e684736a4a376574eb0754d', 'size': 27943, 'title': 'Colossians — Homily 10', 'header': 'Colossians iii. 18-25', 'opening': [[50, 3, 18, 25]], 'openingLabel': 'Colossians 3:18–25'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 11.html', 'sha': 'c63e9010bdd679a0ced48d9b9b3bf6f9d1976151', 'size': 24305, 'title': 'Colossians — Homily 11', 'header': 'Colossians iv. 5, 6', 'opening': [[50, 4, 5, 6]], 'openingLabel': 'Colossians 4:5–6'}, {'path': 'John Chrysostom/Homilies/On Colossians/Homily 12.html', 'sha': '100503a5f1cdafb25b07593f19d8cd3554391063', 'size': 36336, 'title': 'Colossians — Homily 12', 'header': 'Colossians iv. 12, 13', 'opening': [[50, 4, 12, 13]], 'openingLabel': 'Colossians 4:12–13'}], 'chrysostom-titus': [{'path': 'John Chrysostom/Homilies/On Titus/Homily 1.html', 'sha': '12fa381513bf809c0919060e089f746495f1a850', 'size': 23027, 'title': 'Titus — Homily 1', 'header': 'Titus i. 1-4', 'opening': [[55, 1, 1, 4]], 'openingLabel': 'Titus 1:1–4'}, {'path': 'John Chrysostom/Homilies/On Titus/Homily 2.html', 'sha': '1ac16c22e86c494139822989fcb71db737439f2d', 'size': 19212, 'title': 'Titus — Homily 2', 'header': 'Titus i. 5, 6', 'opening': [[55, 1, 5, 6]], 'openingLabel': 'Titus 1:5–6'}, {'path': 'John Chrysostom/Homilies/On Titus/Homily 3.html', 'sha': '33110d1114e61891465e149b5ab4b2ef3d6fa924', 'size': 17725, 'title': 'Titus — Homily 3', 'header': 'Titus i. 12-14', 'opening': [[55, 1, 12, 14]], 'openingLabel': 'Titus 1:12–14'}, {'path': 'John Chrysostom/Homilies/On Titus/Homily 4.html', 'sha': 'ab5bf1d935047a02e1751957c54e97a9932e7a87', 'size': 20269, 'title': 'Titus — Homily 4', 'header': 'Titus ii. 2-5', 'opening': [[55, 2, 2, 5]], 'openingLabel': 'Titus 2:2–5'}, {'path': 'John Chrysostom/Homilies/On Titus/Homily 5.html', 'sha': 'df47f75ce1d1f348f6355bc6d1e566ef1c862f24', 'size': 23311, 'title': 'Titus — Homily 5', 'header': 'Titus ii. 11-14', 'opening': [[55, 2, 11, 14]], 'openingLabel': 'Titus 2:11–14'}, {'path': 'John Chrysostom/Homilies/On Titus/Homily 6.html', 'sha': '0872a8cd2eea4c94375fdc42bccdb5358c0b49f2', 'size': 17943, 'title': 'Titus — Homily 6', 'header': 'Titus iii. 8-11', 'opening': [[55, 3, 8, 11]], 'openingLabel': 'Titus 3:8–11'}], 'chrysostom-philemon': [{'path': 'John Chrysostom/Homilies/On Philemon/Homily 1.html', 'sha': '9484a2de5d92ae4a6e48107ee09d94cb08410bef', 'size': 14611, 'title': 'Philemon — Homily 1', 'header': 'Philemon i. 1-3', 'opening': [[56, 1, 1, 3]], 'openingLabel': 'Philemon 1:1–3'}, {'path': 'John Chrysostom/Homilies/On Philemon/Homily 2.html', 'sha': 'bc4e14f53c6ff0b1bd0d2ac2d7b3361f0fc190a0', 'size': 22980, 'title': 'Philemon — Homily 2', 'header': 'Philemon i. 4-6', 'opening': [[56, 1, 4, 6]], 'openingLabel': 'Philemon 1:4–6'}, {'path': 'John Chrysostom/Homilies/On Philemon/Homily 3.html', 'sha': 'c823c33c2698d1e21487cda1e5a03e90b91b1e26', 'size': 16168, 'title': 'Philemon — Homily 3', 'header': 'Philemon i. 17-19', 'opening': [[56, 1, 17, 19]], 'openingLabel': 'Philemon 1:17–19'}]})
def patristic_phase12(id):
    specs=PATRISTIC_PHASE12[id]
    def parse(spec):
        path=spec['path'];data=raw('HistoricalChristianFaith/Writings-Database',FATHERS,path)
        assert len(data)==spec['size'] and hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==spec['sha'],path
        s=text(data);assert not re.search(r'ChatGPT|AI.generated|machine.translat',s,re.I),path
        assert '<article class="writing"' in s and '</article>' in s,path
        parser=HistoricalText();parser.feed(s);parser.flush()
        rows=parser.rows;assert len(rows)>=8 and sum(len(r[1]) for r in rows)>3500,path
        # Opening citation must be explicitly printed in the source text.
        if 'header' in spec:
            assert any(r[1].startswith(spec['header']) for r in rows[:12]),(path,spec['header'],rows[:3])
        if 'chapterScope' in spec:
            expected='fifth chapter of Matthew' if spec['chapterScope']==[[39,5]] else 'sixth and seventh chapters of Matthew'
            assert any(expected in r[1] for r in rows[:4]),path
        author=path.split('/',1)[0];title=spec['title']
        if id=='chrysostom-romans':title='Romans — '+title
        if id=='chrysostom-ephesians':title='Ephesians — '+title
        return spec,title,author,'https://github.com/HistoricalChristianFaith/Writings-Database/blob/'+FATHERS+'/'+urllib.parse.quote(path,safe='/'),rows
    with ThreadPoolExecutor(max_workers=10) as pool:
        works=[]
        for i,(spec,title,author,source,rows) in enumerate(pool.map(parse,specs)):
            w=reading_work(id,i,title,author,source,rows,join_opening=True)
            w.update({k:spec[k] for k in ('opening','openingLabel','chapterScope') if k in spec})
            works.append(w)
    assert len(works)==len(specs)
    book={'chrysostom-romans':44,'chrysostom-ephesians':48,'augustine-sermon':39,'chrysostom-philippians':49,'chrysostom-colossians':50,'chrysostom-titus':55,'chrysostom-philemon':56}.get(id)
    result=dict(type='collection',count=len(works),paragraphs=sum(w['paragraphs'] for w in works),works=works,files=[f for w in works for f in w['files']])
    if book is not None:result['passageBooks']=[book]
    if id=='chrysostom-romans':
        assert len(works)==32 and all(w.get('opening') for w in works)
        assert works[26]['opening']==[[44,14,25,27]]
    if id=='chrysostom-ephesians':
        assert len(works)==24 and sum(bool(w.get('opening')) for w in works)==23
        assert works[2]['opening']==[] and works[16]['opening']==[[48,4,32,32],[48,5,1,2]]
    return result


# The Met Open Access collection. Public domain IS confirmed at the object level;
# references reflect thematic historical context, never evidence of a specific biblical event.
MET_ARTIFACTS=[
 (545281,'Ancient Egypt','A Middle Kingdom granary model illustrates storage, administration and scribal record keeping. It is not associated with Joseph or a specific event in Genesis.',[[0,41,48],[0,41,49]]),
 (328935,'Ancient Levant','A Late Bronze Age Canaanite storage jar illustrates regional pottery and material culture. It is not attributed to any biblical figure.',[[0,12,5],[1,3,8]]),
 (322611,'Neo-Assyrian world','A palace panel associated with Ashurnasirpal II provides a visual example of Neo-Assyrian royal art. It predates the named later Assyrian rulers in Kings and is not a depiction of a biblical event.',[[11,15,19],[11,18,13]]),
 (328792,'Neo-Babylonian world','A temple archive inventory illustrates administrative cuneiform in the late seventh to early sixth centuries BCE; the museum dates it to one of two possible reigns.',[[11,24,1],[26,1,1]]),
 (321723,'Neo-Babylonian world','A temple archive record about sheep and offerings illustrates the bookkeeping of the Babylonian period. The reign is uncertain in the museum title.',[[11,24,1]]),
 (327419,'Achaemenid Persian world','A Persian drinking vessel illustrates elite dining and craftsmanship; it is not identified as a vessel from Esther’s court.',[[16,1,7],[14,1,1]]),
 (241622,'Roman world','A Roman terracotta lamp illustrates a common ancient lighting technology. It is not an object directly connected to a Gospel event.',[[39,5,15],[39,25,1],[41,8,16]]),
 (247456,'Roman world','A decorated Roman lamp illustrates material culture of the first century CE and the imagery of coins and gifts. It is not attributed to any New Testament person.',[[39,25,1],[41,8,16]])]

def met_artifacts():
    import base64
    def read(item):
        oid,group,context,refs=item
        obj=json.loads(fetch('https://collectionapi.metmuseum.org/public/collection/v1/objects/'+str(oid)))
        assert obj['objectID']==oid and obj['isPublicDomain'] is True and obj['title'] and obj['objectDate'] and obj['accessionNumber'],oid
        assert obj['objectURL']=='https://www.metmuseum.org/art/collection/search/'+str(oid),oid
        image=obj['primaryImageSmall'];assert image.startswith('https://images.metmuseum.org/'),oid
        im=fetch(image);assert im[:3]==b'\xff\xd8\xff' and 10000<len(im)<2000000,(oid,len(im))
        fields={k:obj.get(k,'') for k in ['objectID','title','objectDate','period','culture','medium','dimensions','creditLine','accessionNumber','objectURL','department','city','country','region','geographyType']}
        return dict(**fields,group=group,context=context,refs=refs,image=base64.b64encode(im).decode(),imageSource=image,imageSha256=hashlib.sha256(im).hexdigest(),license='CC0 1.0')
    with ThreadPoolExecutor(max_workers=4) as pool:rows=list(pool.map(read,MET_ARTIFACTS))
    return dict(type='artifacts',count=len(rows),files=[save('met-archaeology',rows)])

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
add('cntr','CNTR Greek Manuscript Witnesses','Languages','CC BY-SA 4.0','https://github.com/Center-for-New-Testament-Restoration/transcriptions/tree/'+CNTR,'Alan Bunning and the Center for New Testament Restoration © 2020–2026. Class 1 source files generated October 1, 2026, pinned 4e743a4. Exact Manuscript Encoding Specification (MES) text, source line numbers and duplicate reference records preserved. Adapted verse index CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/. No normalized collation or inferred omissions; this is a witness explorer, not a complete critical apparatus.',cntr_witnesses,'130 primary witness files · 27 NT books')
for id,title,notice in [
 ('anf-classics','Ante-Nicene Classics — Irenaeus and Origen','Against Heresies, five books (Ante-Nicene Fathers vol. 1, Roberts and Rambaut); Against Celsus, eight books (ANF vol. 4, Frederick Crombie).'),
 ('eusebius-history','Eusebius — Church History','Church History, ten books; Arthur Cushman McGiffert translation, Nicene and Post-Nicene Fathers Series II vol. 1 (1890).'),
 ('augustine-classics','Augustine — Major Works','Confessions, thirteen books (J. G. Pilkington, NPNF I vol. 1); The City of God, twenty-two books (Marcus Dods), On Christian Doctrine, four books (J. F. Shaw), NPNF I vol. 2.'),
 ('greek-fathers','Greek Fathers — Cyril and Basil','Cyril of Jerusalem, Procatechesis and twenty-three Catechetical Lectures (E. H. Gifford, NPNF II vol. 7); Basil of Caesarea, On the Holy Spirit and nine Hexaemeron homilies (Blomfield Jackson, NPNF II vol. 8).')]:
    add(id,title,'History','Public-domain historical translations','https://github.com/HistoricalChristianFaith/Writings-Database/tree/'+FATHERS,notice+' Pinned source HTML adapted to plain text, source headings and footnote numbers retained; historical perspectives are those of the original authors and editors. Not a modern critical edition.',lambda id=id:patristic_expanded(id),str(len(PATRISTIC_WORKS[id]))+' source book/lecture components')
add('met-archaeology','Biblical World — Open Access Artifacts','History','CC0 1.0','https://www.metmuseum.org/about-the-met/policies-and-documents/open-access','The Metropolitan Museum of Art Open Access API: museum object metadata and public-domain photographs, verified object-by-object. Verbo contextual descriptions and thematic passage links are editorial, not evidence of particular biblical events. Source credit line and object URL on every artifact.',met_artifacts,'Eight museum objects with offline photographs')

add('sbl-apparatus','SBLGNT — Edition Comparison Apparatus','Languages','CC BY 4.0','https://github.com/Faithlife/SBLGNT/tree/'+SBLREV+'/data/sblgntapp/xml','The SBL Greek New Testament © 2010 Society of Biblical Literature and Logos Bible Software; edited by Michael W. Holmes. Pinned publisher XML, adapted into an offline index; source labels and exact note text preserved at the starting verse. Comparative printed editions, not individual manuscripts. License: https://creativecommons.org/licenses/by/4.0/.',sbl_apparatus,'27 New Testament books')
add('hebrew-reference','Biblical Hebrew Grammar (adapted)','Languages','CC BY-SA 4.0','https://github.com/betheden/hebrew-grammar/tree/'+UHGREV+'/content','Copyright © 2019 by unfoldingWord. The original work by unfoldingWord is available from https://www.unfoldingword.org/uhg. Adapted from the pinned reference grammar: headings, examples and paradigms converted to reading sections; source links and markup simplified, publisher logos excluded. Adaptation licensed CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/. Original illustrative quotations are not Verbo translation text.',hebrew_grammar,'85 source grammar topics')

add('sbl-text','SBL Greek New Testament','Languages','CC BY 4.0','https://github.com/Faithlife/SBLGNT/tree/'+SBLREV+'/data/sblgnt/text','The SBL Greek New Testament © 2010 Society of Biblical Literature and Logos Bible Software; edited by Michael W. Holmes. Publisher’s pinned text adapted to chapter/verse JSON; all apparatus symbols, punctuation and bracketed readings retained, no inferred alignment with NASB or ESV. License: https://creativecommons.org/licenses/by/4.0/.',sbl_text,'27 New Testament books · publisher verse numbering')
add('greek-reference','Biblical Greek Grammar (draft source edition)','Languages','CC BY-SA 4.0','https://github.com/betheden/greek-grammar/tree/'+UGGREV+'/content','Designed by unfoldingWord and built by the Door43 World Missions Community. Original work available at https://unfoldingword.org/ugg/ and https://door43.org/. Adaptation converts source examples and paradigms to plain text; 19 HTML tables converted, merged cell spans and shading labeled, incomplete source topics and placeholder paradigms explicitly marked. Source illustrations omitted. Adapted data CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/. Original example glosses remain source text, not NASB or ESV quotations.',greek_grammar,'96 source topics · 3 headings-only outlines · draft')

# Historical source translations preserve their original wording, citations and
# period perspectives. No third-party modern translation text is synthesized.
for id,title,group,notice in [
 ('chrysostom-romans','John Chrysostom — Homilies on Romans','Commentaries','Thirty-two homilies, translated by J. Walker, J. Sheppard and H. Browne, revised by George B. Stevens (NPNF I, vol. 11, 1889). Original source opening headings are indexed exactly; numbering in Homily 27 follows the printed source.'),
 ('chrysostom-ephesians','John Chrysostom — Homilies on Ephesians','Commentaries','Twenty-four homilies, translation revised by Gross Alexander (NPNF I, vol. 13, 1889). The argument/preface is not included. Opening headings indexed where chapter is explicit; Homily 3 does not give a chapter in its source heading.'),
 ('augustine-trinity','Augustine — On the Trinity','Theology','Fifteen books, Arthur West Haddan translation (NPNF I, vol. 3, 1887).'),
 ('augustine-sermon','Augustine — On the Sermon on the Mount','Commentaries','Two books, William Findlay translation (NPNF I, vol. 6, 1888); source identifies Matthew 5 and Matthew 6–7 respectively. Links are book-scope, not verse-specific.'),
 ('athanasius-discourses','Athanasius — Four Discourses Against the Arians','Theology','Four discourses in the traditional NPNF source attribution, John Henry Newman and Archibald Robertson translation (NPNF II, vol. 4, 1892).'),
 ('gregory-orations','Gregory of Nazianzus — Five Theological Orations','Theology','Orations 27–31, Charles Gordon Browne and James Edward Swallow translation (NPNF II, vol. 7, 1894).'),
 ('ambrose-faith','Ambrose — Exposition of the Christian Faith','Theology','Five books, H. de Romestin, E. de Romestin and H. T. F. Duckworth translation (NPNF II, vol. 10, 1896).'),
 ('chrysostom-philippians', 'John Chrysostom — Homilies on Philippians', 'Commentaries', '15 homilies from Nicene and Post-Nicene Fathers, Series I, vol. 13 (Philip Schaff ed., 1889). Source opening headings indexed; this is not a full verse-level index.'),
 ('chrysostom-colossians', 'John Chrysostom — Homilies on Colossians', 'Commentaries', '12 homilies from Nicene and Post-Nicene Fathers, Series I, vol. 13 (Philip Schaff ed., 1889). Source opening headings indexed; this is not a full verse-level index.'),
 ('chrysostom-titus', 'John Chrysostom — Homilies on Titus', 'Commentaries', '6 homilies from Nicene and Post-Nicene Fathers, Series I, vol. 13 (Philip Schaff ed., 1889). Source opening headings indexed; this is not a full verse-level index.'),
 ('chrysostom-philemon', 'John Chrysostom — Homilies on Philemon', 'Commentaries', '3 homilies from Nicene and Post-Nicene Fathers, Series I, vol. 13 (Philip Schaff ed., 1889). Source opening headings indexed; this is not a full verse-level index.')
]:
    add(id,title,group,'Public-domain historical translation','https://github.com/HistoricalChristianFaith/Writings-Database/tree/'+FATHERS,notice+' Pinned source HTML adapted to readable text; original scripture quotations, footnotes and historical positions remain the source author’s, not Verbo doctrine or NASB/ESV translation text.',lambda id=id:patristic_phase12(id),str(len(PATRISTIC_PHASE12[id]))+' source book/homily/oration components')

for id,title,group,source,detail in [
 ('vincent','Vincent’s Word Studies','Commentary','https://sermonindex.net/commentary/vincentws/','Historical work and SermonIndex edition identified as public domain; pinned digital module integrity and Scripture indexing still pending.'),
 ('robertson','Robertson’s Word Pictures','Commentary','https://www.crosswire.org/sword/modules/ModInfo.jsp?modName=RWP','SWORD distribution license is copyrighted, free non-commercial distribution. Not bundled; an independently cleared digital source is needed.'),
 ('fathers','Complete Church Fathers','History','https://ccel.org/fathers','21 starter works and 219 additional source book/lecture/homily components included; comprehensive collection pending.'),
 ('textual-variants','Complete textual-critical witness apparatus','Languages','https://github.com/ubsicap/ubs-open-license/tree/master/HOTTP','HOTTP committee notes, CNTR Class 1 Greek witness transcriptions and the SBLGNT edition-comparison apparatus included; comprehensive normalized critical apparatus and manuscript-level verification pending.'),
 ('grammar-textbook','Comprehensive biblical grammar textbooks','Languages','https://stepbible.github.io/STEPBible-Data/','Morphology lookup, Stearns’ nine-lesson Greek primer, 96 draft Greek grammar topics and 85 Hebrew reference grammar topics included; comprehensive teaching curricula and independent source-critical review pending.'),
 ('archaeology','Archaeology, culture and manuscripts','History','https://commons.wikimedia.org/','UBS cultural handbooks and eight CC0 Met artifacts with photographs included; broader archaeology and manuscript image collections pending.'),
 ('theology','Comparative systematic and biblical theology','Theology','https://ccel.org/','Starter thematic chains and original texts from Calvin, Aquinas, John Damascene, Augustine, Athanasius, Gregory of Nazianzus and Ambrose included; comparative synthesis and comprehensive modern scholarship pending.'),
 ('formats','Full translation integration for OSIS, USFM and USX','Tools','https://ubsicap.github.io/usfm/','Native local Bible version picker supports exact numeric OSIS/USFM/USX references and multi-file editions in Read and Compare; source chapter reader still supports bridges and alternate numbering. Full rich markup, footnotes, noncanonical books and verified cross-versification alignment remain pending.')
]:pending(id,title,group,source,detail)
(out/'manifest.json').write_text(json.dumps(dict(schema=1,catalog=catalog,assets=assets),ensure_ascii=False,separators=(',',':')))
print('RESEARCH_PACK_SUMMARY',json.dumps(dict(available=[r['id'] for r in catalog if r['status']=='available'],unavailable=[r['id'] for r in catalog if r['status']=='unavailable'],planned=[r['id'] for r in catalog if r['status']=='planned'],bytes=sum(a['bytes'] for a in assets.values()))))

