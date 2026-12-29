# builds data/place: photos of Bible places from OpenBible.info's image list (each photo has its own open licence)
import json,re,os,glob
from PIL import Image
O=json.load(open('/tmp/obg/out.json')); K=json.load(open('/tmp/obg/K.json')); I={x['id']:x for x in map(json.loads,open('/tmp/obg/image.jsonl'))}
D='/home/claude/v3/data/place/'; os.makedirs(D+'t',exist_ok=True)
drop={K[n] for n in (345,352,284,207,444,275,453,294,44,53,440)}
X={'l227':'i0f4627','l228':'i0f4627','l456':'i1e1f0b','l645':'i52a039','l552':'i6effe1','l1065':'i87d953'}
rec={}; P={}
def lic(s):
    if s=='PD': return 'Public domain'
    if s=='CC-Zero': return 'CC0'
    if s=='FAL': return 'Free Art License'
    if s=='OGL-1.0': return 'Open Government Licence 1.0'
    m=re.match(r'CC-(BY(?:-SA)?)-([\d.]+)(-\w+)?$',s); return f'CC {m[1]} {m[2]}'+(' '+m[3][1:] if m[3] else '')
def cap(d):
    d=re.sub(r'\s+',' ',re.sub('<[^>]+>','',d)).strip(); d=re.sub(r',? which is (?:possibly )?(?:just )?(?:visible|off-camera).*$','',d); d=re.sub(r'\b([A-Z][\w-]+) \d+\b',r'\1',d)
    d=re.sub(r'^panorama (?:of|looking \w+ (?:in|of|including)) ','',d) if re.match(r'^panorama of (?:the |a |hills|cliffs|mountains|ruins|stones|some)',d) else re.sub(r'^panorama of ','',d)
    d=re.sub(r'^closeup of ','',d); d=re.sub(r'^recent ruins','ruins',d); d=re.sub(r'^partially visible artifact','Artifact',d); return d[0].upper()+d[1:]
def add(i,src,d):
    if i in rec: return
    im=Image.open(src).convert('RGB'); w,h=im.size
    im.save(D+i+'.webp',quality=56,method=6); s=min(w,h); im.crop(((w-s)//2,(h-s)//2,(w+s)//2,(h+s)//2)).resize((120,120),Image.LANCZOS).save(D+'t/'+i+'.webp',quality=70,method=6)
    x=I[i]; rec[i]=[re.sub(r'~commonswiki.*$','',x['author'] or x['credit']),lic(x['license']),x['credit_url'],w,h,cap(d)]
for l,x in O.items():
    if x['id'] in drop or x['lic']=='GPL': continue
    add(x['id'],'/tmp/obg/th/'+x['f'].split('/')[-1],x['d']); P[l[1:]]=[x['id']]+([1] if x['s']<500 else [])
for l,i in X.items(): add(i,f'/tmp/obg/x_{i}.jpg',next(iter(I[i]['descriptions'].values()))); P[l[1:]]=[i]
j=[l for l,x in O.items() if x['n']=='Acco']; 
pt=next(l for l,x in O.items() if x['n']=='Ptolemais'); a=O[j[0]]; P[pt[1:]]=[a['id']]
json.dump({'src':'Photos listed by OpenBible.info (Bible Geocoding Data, CC BY 4.0), on Wikimedia Commons; each photo names its own licence','p':P,'i':rec},open(D+'pics1.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(P),len(rec),os.path.getsize(D+'pics1.json')); print(sorted({r[1] for r in rec.values()})); import random; random.seed(2); print([r[5] for r in random.sample(list(rec.values()),45)]); print(max(len(r[5]) for r in rec.values()),max(len(r[0]) for r in rec.values()))
