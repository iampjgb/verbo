# builds data/names2.json: how the Cebuano, Ilocano and Hiligaynon Bibles spell people and places (same way as mknames.py; run tl_names.py ceb|ilo|hil first)
# rows (person or place number, then the spellings)
import sys,re,json,collections,os; sys.path.insert(0,'/tmp/fix')
from lk import *
import difflib,unicodedata
src=open('/tmp/fix/tl_names.py').read(); exec(src[src.index('def nrm'):src.index('occ=')])
SM=lambda a,b:difflib.SequenceMatcher(None,nrm(a),nrm(b)).ratio()
sim=lambda w,t:max([SM(w,x) for x in names(t)]+[SM(w,y)*.98 for x in names(t) for y in re.split(r'[ ]',x) if len(y)>3 and y[0].isupper() and y not in('Mount','Valley','Gate','Brook','Plain','Vale','Country','Mother','Wife','Lower','Upper','River','Great','House','East','West','North','South','Water')]+[0])
VT=[t.split() for c in V.values() for t in c.values()]; wh=collections.defaultdict(list)
for i,l in enumerate(VT):
    for t in l: wh[t].append(i)

BAD={v:{'Lasha':['Gaza'],'Mother of Lemuel':['Lemuel'],'Wife of Simon':['Simon'],"Solomon's Portico":['Solomon'],'Parah':['Ofra'],'Shibah':['Seba'],'Egyptian Sea':['Egypt','Ehipto','Egipto'],'Brook of Egypt':['Egypt','Ehipto','Egipto'],'Hoshea':['Joel'],'Rabshakeh':['Rabsaris'],'Huz':['Buz'],'El-elohe-Israel':['Israel'],'Mahlah':['Hogla'],'Ben':['Benaya'],'Hur':['Ben-hur'],'Zechariah':['Shecania'],'Kedesh-naphtali':['Neftali'],'Selah':['Selah']} for v in('ceb','ilo','hil')}
ALL={'p1576':['Jesu-Cristo','Jesucristo','Cristo Jesus','Jesus','Cristo'],'p1661':['Juan'],'p1662':['Juan'],'p1929':['Maria Magdalena','Maria nga taga-Magdala','Maria a taga-Magdala'],'p2759':['Esteban'],'p2304':['Simon Pedro','Pedro','Cefas','Cephas'],'l508':['Grecia','Gresya'],'p1390':['Santiago'],'p1391':['Santiago'],'p1392':['Santiago']}
OUT={'src':'Names as spelled in the Cebuano, Ilocano and Hiligaynon Bibles, matched by tools/names'}
for ver in('ceb','ilo','hil'):
    N=json.load(open(f'/tmp/fix/tln_{ver}.json')); o={}; drop=[]; TX=' '.join(x for b in range(66) for c in json.load(open(R+f'{ver}/{b}.json')).values() for x in c)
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
    for t,l in ALL.items():
        l=[w for w in l if re.search(r'(?<![\w-])'+re.escape(w)+r'(?![\w-])',TX)]
        if l: o[t]=l
    print(ver,len(o),'dropped',len(drop),drop[:40],{t:o.get(t) for t in ALL}); OUT[ver]=';'.join(k+' '+','.join(v) for k,v in o.items())
json.dump(OUT,open('/home/claude/v3/data/names2.json','w'),ensure_ascii=False,separators=(',',':')); print(os.path.getsize('/home/claude/v3/data/names2.json'))
