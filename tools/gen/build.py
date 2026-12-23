# Builds data/gen/lines1.json for Library > Genealogy: family lines as lists of people, each checked against the verse it cites
# (the name must stand in that verse of the BSB, and the person record must list that verse). Run from the v3 folder.
import json,re,sys,os
D=json.loads(re.search(r'const D = \{"books":(\[\[.*?\]\])',open('index.html').read()).group(1)); BK=[b[0] for b in D]
T={}; IX={}; n=0
for i,b in enumerate(BK):
    k=json.load(open(f'data/kjv/{i}.json')); T[b]=json.load(open(f'data/bsb/{i}.json'))
    for c in range(1,len(k)+1):
        for v in range(1,len(k[str(c)])+1): IX[(b,c,v)]=n; n+=1
F=json.load(open('data/fact.json'))['p']; P=json.load(open('data/prof.json'))['p']
def vs(p):
    o=set(); a=0
    for d in p.get('v',[]): a+=d; o.add(a)
    return o
V=[vs(p) for p in P]; bad=[]
def ref(r): m=re.match(r'(.+) (\d+):(\d+)$',r); return m[1],int(m[2]),int(m[3])
def txt(r): b,c,v=ref(r); return T[b][str(c)][v-1]
base=lambda s:re.sub(r'\s*\(.*\)','',s).strip().lower()
def who(name,r,rec=None,extra='',pid=None):
    b,c,v=ref(r); i=IX[(b,c,v)]; t=txt(r)
    if name not in t: bad.append(('name not in verse',name,r,t[:90]))
    alt=[x.lower() for x in ([name]+(rec or []))]
    hit=[k for k in range(len(P)) if i in V[k] and k<len(F) and (base(F[k][0]) in alt or any(x.lower() in alt for x in P[k].get('a',[])))]
    if pid is not None: hit=[pid] if pid in hit or i in V[pid] else []
    if len(hit)!=1: bad.append(('people',name,r,[(k,F[k][0]) for k in hit] or [(k,F[k][0]) for k in range(len(P)) if i in V[k]][:8]))
    return [hit[0] if hit else None,name,r]+([extra] if extra else [])
def L(s,book=''):
    o=[]
    for x in s.split(','):
        m=re.match(r'\s*([A-Z][A-Za-z\u2019-]+)(?:=([A-Za-z/_-]+))? (?:([1-3]? ?[A-Z][a-z]+(?: [a-z]+)?) )?(\d+:\d+)\s*$',x); 
        if m[3]: book=m[3].strip()
        o.append(who(m[1],f'{book} {m[4]}',m[2].replace('_',' ').split('/') if m[2] else None))
    return o
def K(book,rows):
    # name, verse, length of reign in the words of the BSB (checked in that verse or the next one), other names, person id
    o=[]
    for a in rows:
        n_,cv,w=a[0],a[1],a[2]; rec=a[3] if len(a)>3 else None; pid=a[4] if len(a)>4 else None; r=(cv if cv[0].isdigit() and ' ' in cv else book+' '+cv); b,c,v=ref(r)
        t=T[b][str(c)][v-1]+' '+(T[b][str(c)][v] if v<len(T[b][str(c)]) else '')
        if w not in t: bad.append(('reign',n_,r,w,t[:200]))
        o.append(who(n_,r,rec,('Reigned ' if n_!='Athaliah' else 'Ruled ')+w,pid))
    return o
A=[{'t':'Adam to Noah','p':L('Adam Genesis 5:1,Seth 5:3,Enosh 5:6,Kenan 5:9,Mahalalel=Mahalaleel 5:12,Jared 5:15,Enoch 5:18,Methuselah 5:21,Lamech 5:25,Noah 5:29')},
 {'t':'Noah to Abraham','n':'Luke 3:36 also names Cainan, between Arphaxad and Shelah.','p':L('Shem Genesis 11:10,Arphaxad 11:10,Shelah 11:12,Eber 11:14,Peleg 11:16,Reu 11:18,Serug 11:20,Nahor 11:22,Terah 11:24,Abram=Abraham 11:26')},
 {'t':'Abraham to David','p':L('Isaac Genesis 21:3,Jacob 25:26,Judah 29:35,Perez 38:29,Hezron Ruth 4:18,Ram 4:19,Amminadab 4:19,Nahshon 4:20,Salmon=Salmon/Salma 4:20,Boaz 4:21,Obed 4:21,Jesse 4:22,David 4:22')},
 {'t':'David to Jesus','n':'Matthew follows the kings through Solomon. Luke goes through David’s son Nathan, back to Adam. Many read Luke’s list as Mary’s family; others see two ways of tracing Joseph’s.',
  'two':[{'t':'In Matthew 1','n':'Matthew leaves out some kings: 1 Chronicles 3:11–12 also lists Ahaziah, Joash and Amaziah after Jehoram.','p':L('Solomon Matthew 1:6,Rehoboam 1:7,Abijah 1:7,Asa=Asa 1:7,Jehoshaphat 1:8,Joram=Jehoram 1:8,Uzziah=Azariah/Uzziah 1:8,Jotham 1:9,Ahaz 1:9,Hezekiah 1:9,Manasseh 1:10,Amon 1:10,Josiah 1:10,Jeconiah=Jehoiachin/Coniah 1:11,Shealtiel 1:12,Zerubbabel 1:12,Abiud 1:13,Eliakim 1:13,Azor 1:13,Zadok=Sadoc 1:14,Achim 1:14,Eliud 1:14,Eleazar 1:15,Matthan 1:15,Jacob 1:15,Joseph 1:16,Jesus=Jesus_Christ/Jesus 1:16')},
   {'t':'In Luke 3','p':L('Nathan Luke 3:31,Mattatha 3:31,Menna=Menan 3:31,Melea 3:31,Eliakim 3:30,Jonam=Jonan 3:30,Joseph 3:30,Judah=Juda 3:30,Simeon 3:30,Levi 3:29,Matthat 3:29,Jorim 3:29,Eliezer 3:29,Joshua=Jose 3:29,Er 3:28,Elmadam=Elmodam 3:28,Cosam 3:28,Addi 3:28,Melchi 3:28,Neri 3:27,Shealtiel=Salathiel 3:27,Zerubbabel=Zorobabel 3:27,Rhesa 3:27,Joanan=Joanna 3:27,Joda=Juda 3:26,Josech=Joseph 3:26,Semein=Semei 3:26,Mattathias 3:26,Maath 3:26,Naggai=Nagge 3:25,Esli 3:25,Nahum=Naum 3:25,Amos 3:25,Mattathias 3:25,Joseph 3:24,Jannai=Janna 3:24,Melchi 3:24,Levi 3:24,Matthat 3:24,Heli 3:23,Joseph 3:23,Jesus=Jesus_Christ/Jesus 3:23')}]}]
TR=[{'t':'Sons of Leah','m':who('Leah','Genesis 29:32'),'p':L('Reuben Genesis 29:32,Simeon 29:33,Levi 29:34,Judah 29:35,Issachar 30:18,Zebulun 30:20')},
 {'t':'Sons of Bilhah, Rachel’s servant','m':who('Bilhah','Genesis 30:5'),'p':L('Dan Genesis 30:6,Naphtali 30:8')},
 {'t':'Sons of Zilpah, Leah’s servant','m':who('Zilpah','Genesis 30:10'),'p':L('Gad Genesis 30:11,Asher 30:13')},
 {'t':'Sons of Rachel','m':who('Rachel','Genesis 30:22'),'n':'Joseph’s two sons each became a tribe (Genesis 48:5). Levi’s tribe served as priests and was given no land, so the land still had twelve shares.','p':L('Joseph Genesis 30:24,Benjamin 35:18')},
 {'t':'Sons of Joseph','p':L('Manasseh Genesis 41:51,Ephraim 41:52')}]
KG=[{'t':'One kingdom','p':K('',[('Saul','1 Samuel 13:1','forty-two years'),('David','2 Samuel 5:4','forty years'),('Solomon','1 Kings 11:42','forty years')])},
 {'t':'Kings of Judah','p':K('1 Kings',[('Rehoboam','14:21','seventeen years'),('Abijam','15:1','three years',['Abijah']),('Asa','15:9','forty-one years'),('Jehoshaphat','22:42','twenty-five years')])+K('2 Kings',[('Jehoram','8:16','eight years',None,1477),('Ahaziah','8:26','one year'),('Athaliah','11:3','six years'),('Joash','12:1','forty years',['Jehoash']),('Amaziah','14:1','twenty-nine years'),('Azariah','15:1','fifty-two years',['Uzziah']),('Jotham','15:32','sixteen years'),('Ahaz','16:1','sixteen years'),('Hezekiah','18:1','twenty-nine years'),('Manasseh','21:1','fifty-five years'),('Amon','21:19','two years'),('Josiah','22:1','thirty-one years'),('Jehoahaz','23:31','three months',['Shallum']),('Jehoiakim','23:36','eleven years',['Eliakim']),('Jehoiachin','24:8','three months',['Jeconiah','Coniah']),('Zedekiah','24:18','eleven years',['Mattaniah'])])},
 {'t':'Kings of Israel','p':K('1 Kings',[('Jeroboam','14:20','twenty-two years'),('Nadab','15:25','two years'),('Baasha','15:33','twenty-four years'),('Elah','16:8','two years'),('Zimri','16:15','seven days'),('Omri','16:23','twelve years'),('Ahab','16:29','twenty-two years'),('Ahaziah','22:51','two years')])+K('2 Kings',[('Jehoram','3:1','twelve years',['Joram'],1689),('Jehu','10:36','twenty-eight years'),('Jehoahaz','13:1','seventeen years',None,1458),('Jehoash','13:10','sixteen years',['Joash'],1618),('Jeroboam','14:23','forty-one years'),('Zechariah','15:8','six months',['Zachariah']),('Shallum','15:13','one full month'),('Menahem','15:17','ten years'),('Pekahiah','15:23','two years'),('Pekah','15:27','twenty years'),('Hoshea','17:1','nine years')])}]
PR=[{'t':'Levi to Aaron','p':L('Levi 1 Chronicles 6:1,Kohath 6:1,Amram 6:2,Aaron 6:3')},
 {'t':'Aaron to the exile','n':'This is the line in 1 Chronicles 6. Eli and Abiathar also served, from another branch of Aaron’s family (1 Kings 2:27; 1 Chronicles 24:3).','p':L('Eleazar 1 Chronicles 6:3,Phinehas 6:4,Abishua 6:4,Bukki 6:5,Uzzi 6:5,Zerahiah 6:6,Meraioth 6:6,Amariah 6:7,Ahitub 6:7,Zadok 6:8,Ahimaaz 6:8,Azariah 6:9,Johanan 6:9,Azariah 6:10,Amariah 6:11,Ahitub 6:11,Zadok 6:12,Shallum 6:12,Hilkiah 6:13,Azariah 6:13,Seraiah 6:14,Jehozadak=Jozadak 6:14')},
 {'t':'After the exile','p':L('Jeshua=Jeshua/Joshua Ezra 3:2')}]
out=[{'k':'adam','t':'Adam to Jesus','s':'Genesis, Ruth, Matthew 1 and Luke 3','sec':A},{'k':'tribes','t':'Twelve tribes','s':'The sons of Jacob, by mother','sec':TR},{'k':'kings','t':'Kings','s':'In order of reign, not always father to son','sec':KG},{'k':'priests','t':'Priests','s':'From Levi to the return from exile','sec':PR}]
for b in bad: print(b)
if not bad:
    os.makedirs('data/gen',exist_ok=True); json.dump(out,open('data/gen/lines1.json','w'),ensure_ascii=False,separators=(',',':')); print('written',os.path.getsize('data/gen/lines1.json'))
