# Step 2 of the Things build: spell the original words the way Verbo's dictionary does, and fill missing Strong's numbers on an exact, single match.
import json,unicodedata,re,collections
H=json.load(open('data/lex/H.json'));G=json.load(open('data/lex/G.json'))
def pt(s): s=unicodedata.normalize('NFD',s).lower(); return ''.join(c for c in s if not ('\u0591'<=c<='\u05af' or c=='\u05bd')).strip()
ix=collections.defaultdict(set)
for D in (H,G):
    for k,v in D.items(): ix[(('A' if v[2].startswith('A') else k[0]),pt(v[0]))].add(re.match(r'[HG]\d+',k).group(0))
def look(id):
    D=H if id[0]=='H' else G; n='%s%04d'%(id[0],int(re.sub(r'\D','',id))); return [D[k] for k in [n]+[n+c for c in 'ABCDEFGHIJK'] if k in D]
d=json.load(open('data/things.json')); f=t=0
for x in d['l']:
    for w in x['w']:
        if not w[4]:
            m=ix.get((w[2],pt(w[0])),())
            if len(m)==1: i=next(iter(m)); w[4]=i[0]+str(int(i[1:])); f+=1
        if w[4]:
            w[4]=w[4][0]+str(int(re.sub(r'\D','',w[4])))
            v=next((v for v in look(w[4]) if v[1] and pt(v[0])==pt(w[0])),None)
            if v and v[1].replace('.','')!=w[1]: w[1]=v[1].replace('.',''); t+=1
json.dump(d,open('data/things.json','w'),ensure_ascii=False,separators=(',',':')); print('ids filled',f,'respelled',t)
