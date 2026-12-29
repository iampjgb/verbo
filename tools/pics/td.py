import json,urllib.parse,wm,re,os,sys,html
L=json.load(open('tlp.json')); pl=json.load(open(sys.argv[1])); I=json.load(open('tinfo.json')) if os.path.exists('tinfo.json') else {}
J=[(str(i),L[i][5]) for i in pl['ids']]+list(pl.get('X',{}).items()); need=[(k,f) for k,f in J if k not in I]
st=lambda s:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>',' ',s or ''))).strip()
for a in range(0,len(need),25):
    B=need[a:a+25]
    while True:
        j=json.loads(wm.get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',titles='|'.join('File:'+f for _,f in B),prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=500,format='json',formatversion=2))))
        if 'query' in j: break
        wm.time.sleep(20)
    n={x['to']:x['from'] for x in j['query'].get('normalized',[])}
    for p in j['query']['pages']:
        t=n.get(p['title'],p['title'])[5:]
        if 'imageinfo' not in p: print('none',t,flush=True); continue
        i=p['imageinfo'][0]; e=i['extmetadata']
        for k,f in B:
            if f==t: I[k]=dict(f=f,th=i['thumburl'],page=i['descriptionurl'],w=i['width'],h=i['height'],lic=st(e.get('LicenseShortName',{}).get('value')),artist=st(e.get('Artist',{}).get('value'))[:120],date=st(e.get('DateTimeOriginal',{}).get('value'))[:40])
    json.dump(I,open('tinfo.json','w'),ensure_ascii=False); print('info',len(I),flush=True)
n=0
# small thumbnails first; full originals have a much stricter limit, so they go last
J.sort(key=lambda q: 'thumb.' not in I.get(q[0],{}).get('th',''))
for k,f in J:
    p=f'pic/t{k}.jpg'
    if k not in I or os.path.exists(p) and os.path.getsize(p)>2000: continue
    try: open(p,'wb').write(wm.get(I[k]['th'],True)); n+=1; print(n,k,flush=True)
    except Exception as e: print('no',k,e,flush=True)
print('end',flush=True)
