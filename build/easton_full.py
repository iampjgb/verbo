# Builds data/eas.json: the whole text of Easton entries that data/fact.json keeps cut short, paragraph starts and name meanings.
# Source: Theographic Bible Metadata json/easton.json (https://github.com/robertrouse/theographic-bible-metadata), CC BY-SA 4.0.
# Usage: python3 build/easton_full.py easton.json data/fact.json data/eas.json
import json,re,sys
E=json.load(open(sys.argv[1])); F=json.load(open(sys.argv[2]))
OS={'Gen':'Genesis','Exod':'Exodus','Lev':'Leviticus','Num':'Numbers','Deut':'Deuteronomy','Josh':'Joshua','Judg':'Judges','Ruth':'Ruth','1Sam':'1 Samuel','2Sam':'2 Samuel','1Kgs':'1 Kings','2Kgs':'2 Kings','1Chr':'1 Chronicles','2Chr':'2 Chronicles','Ezra':'Ezra','Neh':'Nehemiah','Esth':'Esther','Job':'Job','Ps':'Psalm','Prov':'Proverbs','Eccl':'Ecclesiastes','Song':'Song of Solomon','Isa':'Isaiah','Jer':'Jeremiah','Lam':'Lamentations','Ezek':'Ezekiel','Dan':'Daniel','Hos':'Hosea','Joel':'Joel','Amos':'Amos','Obad':'Obadiah','Jonah':'Jonah','Mic':'Micah','Nah':'Nahum','Hab':'Habakkuk','Zeph':'Zephaniah','Hag':'Haggai','Zech':'Zechariah','Mal':'Malachi','Matt':'Matthew','Mark':'Mark','Luke':'Luke','John':'John','Acts':'Acts','Rom':'Romans','1Cor':'1 Corinthians','2Cor':'2 Corinthians','Gal':'Galatians','Eph':'Ephesians','Phil':'Philippians','Col':'Colossians','1Thess':'1 Thessalonians','2Thess':'2 Thessalonians','1Tim':'1 Timothy','2Tim':'2 Timothy','Titus':'Titus','Phlm':'Philemon','Heb':'Hebrews','Jas':'James','1Pet':'1 Peter','2Pet':'2 Peter','1John':'1 John','2John':'2 John','3John':'3 John','Jude':'Jude','Rev':'Revelation','1Macc':'1 Maccabees'}
def link(m):
    txt,code=m.group(1),m.group(2)
    mm=re.match(r'^((?:[1-3] )?[A-Z][A-Za-z]*\.?(?: of [A-Z][a-z]+\.?)?) (\d.*)$',txt)
    if mm and code in OS: return OS[code]+' '+mm.group(2)
    return txt
def conv(t):
    t=re.sub(r'\[([^\]]+)\]\(/[a-z0-9]+#([1-3]?[A-Za-z]+)\.[^)]*\)',link,t)
    t=re.sub(r'\*\*?([^*]+)\*\*?',r'\1',t)
    ps=[re.sub(r'[ \t]+',' ',p).strip() for p in re.split(r'\n\s*\n|\n',t)]
    return [p for p in ps if p]
N=lambda s: re.sub(r'[^a-z]','',re.sub(r'(?:\b[1-3]? ?[A-Z][a-z]+\.? )?\d+[\d:,;\- ]*','',re.sub(r'\([^)]*\)','',s)).lower())
import difflib
recs=[]
for r in E:
    f=r['fields']; ps=conv(f.get('dictText','') or '')
    if ps: recs.append((f.get('termID'),f.get('index'),ps))
idx={}
for i,(tid,ix,ps) in enumerate(recs):
    k=N(' '.join(ps))[:30]
    if len(k)>=20: idx.setdefault(k,[]).append(i)
out={}; stats={'cut':0,'cutok':0,'all':0,'ok':0}
for key in ('p','pl'):
    for j,row in enumerate(F[key]):
        if len(row)<2 or not isinstance(row[1],str) or not row[1]: continue
        d=row[1]; cut=d.rstrip().endswith('\u2026'); stats['all']+=1; stats['cut']+=cut
        dd=d.rstrip().rstrip('\u2026').rstrip()
        nd=N(dd); hit=None; pre=''
        # try offsets at sentence starts
        starts=[0]+[m.end() for m in re.finditer(r'[.,;]\s+',dd)][:6]
        for s0 in starts:
            k=N(dd[s0:])[:30]
            if k in idx:
                best=0
                for i in idx[k]:
                    full=N(' '.join(recs[i][2]))[:400]; tail=N(dd[s0:])[:400]
                    r=difflib.SequenceMatcher(None,full[:len(tail)],tail).ratio()
                    if r>best and r>=0.9: best=r; hit=i; pre=dd[:s0].strip()
            if hit is not None: break
        if hit is None: continue
        stats['ok']+=1; stats['cutok']+=cut
        ps=list(recs[hit][2])
        ent={}
        if pre:
            if pre.endswith('.') : ent['m']=pre[:-1]
            else: ps[0]=pre+' '+ps[0]
        if cut: ent['t']=ps
        else:
            if len(ps)>1:
                # paragraph start offsets inside the desc text
                b=[]; body=dd[len(pre):].lstrip() if 'm' in ent else dd
                pos=0
                for p in ps[1:]:
                    w=p[:25]; k2=body.find(w,pos)
                    if k2>0: b.append(k2); pos=k2
                if b: ent['b']=b
        if ent: out[key+str(j)]=ent
print(stats, len(out))
s=json.dumps(out,ensure_ascii=False,separators=(',',':'))
open(sys.argv[3],'w',encoding='utf-8').write(s); print(len(s.encode()))
