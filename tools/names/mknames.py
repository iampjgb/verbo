# builds data/names1.json: how each Tagalog Bible spells people and places (person or place number, then the spellings)
import sys; sys.path.insert(0,'/tmp/fix')
from lk import *
import difflib,unicodedata
src=open('/tmp/fix/tl_names.py').read(); exec(src[src.index('def nrm'):src.index('occ=')])
SM=lambda a,b:difflib.SequenceMatcher(None,nrm(a),nrm(b)).ratio()
sim=lambda w,t:max([SM(w,x) for x in names(t)]+[SM(w,y)*.98 for x in names(t) for y in re.split(r'[ ]',x) if len(y)>3 and y[0].isupper() and y not in('Mount','Valley','Gate','Brook','Plain','Vale','Country','Mother','Wife','Lower','Upper','River','Great','House','East','West','North','South','Water')]+[0])
VT=[t.split() for c in V.values() for t in c.values()]; wh=collections.defaultdict(list)
for i,l in enumerate(VT):
    for t in l: wh[t].append(i)
BAD={'adb':{'Shibah':['Seba'],'Parah':['Ophra'],'Plain of Aven':['Panginoon'],'Simon the Tanner':['Simong'],'Mother of Lemuel':['Lemuel'],'Wife of Simon':['Simon'],'Lasha':['Gaza'],'Selah':['Selah']},
     'asd':{'River':['Beor'],'Great Sea':['Gaza'],'Sea of Galilee':['Galilea'],'Unni':['Uno'],'Calah':['Cale'],'Plain of Aven':['Panginoon'],'Mother of Lemuel':['Lemuel'],'Wife of Simon':['Simon'],'Shibah':['Seba'],'Parah':['Ofra'],"Solomon's Portico":['Solomon']}}
ADD={'adb':{'p1576':['Jesucristo','Cristo Jesus','Cristo']},'asd':{'p1576':['Kristo Hesus','Hesu-Kristo','Hesukristo','Hesus','Kristo'],'p2759':['Esteban'],'l508':['Grecia','Gresya'],'p2304':['Simon Pedro','Pedro','Cefas'],'p1390':['Santiago'],'p1391':['Santiago'],'p1392':['Santiago']}}
OUT={'src':'Names as spelled in Ang Dating Biblia (1905) and Ang Salita ng Diyos, matched by tools/names'}
for ver in('adb','asd'):
    N=json.load(open(f'/tmp/fix/tln_{ver}.json')); o={}; drop=[]
    for t,l in N.items():
        k=[]
        for w in l:
            r=sim(w,t); b=names(t)[0]
            if w in BAD[ver].get(b,[]): drop.append((b,w)); continue
            if r<.85 and len(wh[t])<40:
                o2=[u for i in wh[t][:12] for u in VT[i] if u!=t and u[0] in 'pl' and names(u) and sim(w,u)>r+.08]
                if o2: drop.append((b,w,names(o2[0])[0])); continue
            if r<.6 and len(wh[t])<4: drop.append((b,w)); continue
            k.append(w)
        if k: o[t]=k
    o.update(ADD[ver]); print(ver,len(o),'dropped',len(drop),drop[:90])
    OUT[ver]=';'.join(k+' '+','.join(v) for k,v in o.items())
json.dump(OUT,open('/home/claude/v3/data/names1.json','w'),ensure_ascii=False,separators=(',',':')); print(os.path.getsize('/home/claude/v3/data/names1.json'))
