import json,urllib.parse,wm
def api(**k):
    for n in range(5):
        j=json.loads(wm.get('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({**k,'format':'json','formatversion':2})))
        if 'error' not in j: return j
        print(str(j)[:200],flush=True); __import__('time').sleep(20)
    return j
j=api(action='query',titles='File:Tissot Moses and the Ten Commandments.jpg|File:Tissot Moses Speaks to Pharaoh.jpg|File:Brooklyn Museum - Nicodemus (Nicodème) - James Tissot - overall.jpg',prop='categories',cllimit=100)
cs=set(c['title'] for p in j['query']['pages'] for c in p.get('categories',[])); print(cs,flush=True)
A={}
def walk(c,d=0):
    k=''
    while True:
        q=dict(action='query',list='categorymembers',cmtitle=c,cmlimit=500,cmtype='file|subcat')
        if k: q['cmcontinue']=k
        j=api(**q); 
        for x in j.get('query',{}).get('categorymembers',[]):
            if x['title'].startswith('Category:'):
                if d<2: walk(x['title'],d+1)
            else: A.setdefault(x['title'][5:],c)
        k=j.get('continue',{}).get('cmcontinue')
        if not k: break
    print(c,len(A),flush=True); json.dump(A,open('tl.json','w'),ensure_ascii=False)
for c in cs:
    if 'issot' in c and 'Life of' not in c: walk(c)
print('end')
