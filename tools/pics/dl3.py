import json,os,wm
X=json.load(open('more.json')); done=set(json.load(open('/home/claude/v3/data/people/pics1.json')))
J=[(k,x[3]['th']) for k,x in X.items()]
for c in json.load(open('cand.json')):
    if str(c[0]) in done or f'{c[0]}_9' in X: continue
    for j,x in enumerate(c[3][:2]): J.append((f'{c[0]}_{j}',x[3]['th']))
n=0
for k,u in J:
    f=f'pic/{k}.jpg'
    if os.path.exists(f) and os.path.getsize(f)>2000: continue
    try: open(f,'wb').write(wm.get(u,True)); n+=1; print(n,k,flush=True)
    except Exception as e: print('no',k,e,flush=True)
print('end',flush=True)
