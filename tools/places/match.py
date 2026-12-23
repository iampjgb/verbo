import json,re,collections,os,glob
I={x['id']:x for x in map(json.loads,open('/tmp/obg/image.jsonl'))}; M={x['id']:x for x in map(json.loads,open('/tmp/obg/modern.jsonl'))}
A=[json.loads(l) for l in open('/tmp/obg/ancient.jsonl')]; FN={x[0][1:]:x[1] for x in json.load(open('/tmp/fix/fxn.json')) if x[0][1]=='l'}
BK='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
V=json.load(open('/home/claude/v3/data/vix.json'))['v']; wh=collections.defaultdict(set)
for k,vs in V.items():
    for v,t in vs.items():
        for x in t.split():
            if x[0]=='l': wh[x].add(k+'.'+v)
nr=lambda s:re.sub(r'[^a-z]','',re.sub(r'\(.*?\)|\d+$','',s.lower().replace('mount ','').replace('the ',''))).replace('kiriath','kirjath')
F={os.path.basename(f):f for f in glob.glob('/tmp/obg/th/**/*.jpg',recursive=True)}
av=[]; by=collections.defaultdict(list)
for i,a in enumerate(A):
    s=set()
    for v in a.get('verses') or []:
        b,cv=v['usx'].split(' '); c,vv=cv.split(':'); s.add(f"{BK.index(b)}.{c}.{vv}")
    av.append(s); 
    for x in s: by[x].append(i)
OK=lambda im:im and im['license'] not in('copyright','sentinel','attribution','GFDL')
out={}; st=collections.Counter(); sc=[]
for l,n in FN.items():
    w=wh.get(l,set()); c=collections.Counter(i for x in w for i in by.get(x,[]))
    best=None
    for i,k in c.items():
        a=A[i]; nm={nr(a['friendly_id'])}|{nr(x) for x in (a.get('translation_name_counts') or {})}
        if nr(n) not in nm: continue
        q=(k/len(w|av[i]),i)
        if best is None or q>best: best=q
    if not best: st['no match']+=1; continue
    a=A[best[1]]; t=(a.get('media') or {}).get('thumbnail'); cand=[]
    if t: cand.append((1000,t,''))
    for mid,x in sorted((a.get('modern_associations') or {}).items(),key=lambda z:-z[1]['score']):
        q=(M.get(mid,{}).get('media') or {}).get('thumbnail'); 
        if q: cand.append((x['score'],q,x['name']))
        break
    c2=[x for x in cand if OK(I.get(x[1]['image_id'])) and x[1]['file'] in F]
    if not c2: st['no open photo']+=1; continue
    s,t,mn=c2[0]
    if s<250: st['unsure site']+=1; continue
    im=I[t['image_id']]; st['ok']+=1; d=re.sub('<[^>]+>','',t['description'])
    out[l]=dict(n=n,a=a['friendly_id'],f=F[t['file']],id=t['image_id'],s=s,m=mn,d=d,by=im['author'] or im['credit'],lic=im['license'],url=im['credit_url'] or im['url'],w=im['width'],h=im['height'],j=round(best[0],2))
print(st); json.dump(out,open('/tmp/obg/out.json','w'),ensure_ascii=False)
print(collections.Counter(x['lic'] for x in out.values()), len({x['id'] for x in out.values()}))
print(collections.Counter(re.split(r' (at|of|in|near|on|from|along) ',x['d'])[0] for x in out.values()).most_common(50))
for k in ('Jerusalem','Bethel','Rome','Damascus','Jericho','Nazareth','Babylon','Egypt','Capernaum','Ephesus','Sodom','Eden','Judah','Canaan','Gilead','Paddan-aram','Euphrates','Golgotha','Mizpah'): print(k,[(l,x['d'],x['s'],x['j']) for l,x in out.items() if x['n'].split(' (')[0]==k])
# other open photos of the same place for places whose first photo isn't open
al=collections.defaultdict(list)
for im in I.values():
    if OK(im):
        for k in im['descriptions']: al[k].append(im['id'])
more={}
for l,n in FN.items():
    if l in out: continue
    w=wh.get(l,set()); c=collections.Counter(i for x in w for i in by.get(x,[]))
    for i,k in c.most_common():
        a=A[i]; nm={nr(a['friendly_id'])}|{nr(x) for x in (a.get('translation_name_counts') or {})}
        if nr(n) not in nm: continue
        ids=[(1000,a['id'])]+[(x['score'],m) for m,x in sorted((a.get('modern_associations') or {}).items(),key=lambda z:-z[1]['score'])[:1]]
        g=[(s,x,q) for s,q in ids if s>=250 for x in al.get(q,[])]
        if g: more[l]=(n,g[0][1],I[g[0][1]]['descriptions'][g[0][2]],g[0][0],len(g))
        break
print('more',len(more),[(x[0],re.sub('<[^>]+>','',x[2])) for x in more.values()][:60])
json.dump(more,open('/tmp/obg/more.json','w'))
