# data/measure.json: Bible lengths and volumes, with every verse that uses the Hebrew or Greek word. Same shape as data/money.json
import json,re,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from meas import V,tx,R
C=45.7
L=[ # id, name, plural, cm, size, KJV, BSB, word, where from, note
['finger','Finger','fingers',C/24,'A quarter of a handbreadth','finger','finger','אֶצְבַּע, etsba','Hebrew for a finger.','Only Jeremiah uses it as a measure, for the bronze of the temple pillars.'],
['hand','Handbreadth','handbreadths',C/6,'Four fingers','hand breadth','handbreadth','טֶפַח, tefach','From a Hebrew word for spreading out: the open hand.','The width of the palm. David calls his days “handbreadths” because they are so few.'],
['span','Span','spans',C/2,'Half a cubit','span','span','זֶרֶת, zeret','Hebrew for the stretch from the thumb to the little finger.','The high priest’s breastpiece was one span square.'],
['cubit','Cubit','cubits',C,'Elbow to fingertip','cubit','cubit','אַמָּה, ammah; πῆχυς, pēchys','Both words also mean the forearm.','The main length in the Bible. Ezekiel’s temple uses a longer one, a cubit and a handbreadth.'],
['fathom','Fathom','fathoms',180,'Both arms stretched out','fathom','fathom','ὀργυιά, orguia','From a Greek word for stretching out.','Sailors measured the depth of the sea with it.'],
['reed','Reed','reeds',C*7,'Six long cubits','reed','rod','קָנֶה, qaneh','Hebrew for a reed or cane, cut to length as a measuring rod.','Ezekiel sees a man measure the temple with it.'],
['sabbath','Sabbath day’s journey','Sabbath day’s journeys',C*2000,'2,000 cubits by Jewish custom','sabbath day’s journey','Sabbath day’s journey','σαββάτου ὁδός, sabbatou hodos','Greek for a Sabbath’s road.','The distance Jews of that time would walk on a Sabbath. The Law gives no number.'],
['stadion','Stadion','stadia',18500,'About 607 feet','furlong','stadia, or changed to miles','στάδιον, stadion','Greek for a running track. The race in 1 Corinthians 9:24 is the same word.','The BSB often turns it into miles.'],
['milion','Mile','miles',148000,'A Roman mile, eight stadia','mile','mile','μίλιον, milion','From Latin mille, a thousand: a thousand double steps.','Roman soldiers could make people carry their load for one mile.']]
VOL=[
['log','Log','logs',.31,'A twelfth of a hin','log','log','לֹג, log','A Hebrew word whose origin is not certain.','Oil used when a person was healed of a skin disease.'],
['choinix','Choenix','choenixes',1.1,'One person’s grain for a day','measure','quart','χοῖνιξ, choinix','A Greek dry measure.','In Revelation it costs a whole day’s wage, a sign of famine.'],
['kab','Cab','cabs',1.2,'An eighteenth of an ephah','cab','cab','קַב, qav','Hebrew, perhaps from a word for hollow.','Named once, in the famine at Samaria.'],
['omer','Omer','omers',2.2,'A tenth of an ephah','omer','omer','עֹמֶר, omer','The same word as a sheaf of grain.','One omer of manna fed one person for a day.'],
['hin','Hin','hins',3.7,'A sixth of a bath','hin','hin','הִין, hin','A Hebrew word borrowed from Egypt.','Used for the oil and wine of the offerings.'],
['seah','Seah','seahs',7.3,'A third of an ephah','measure','seah, or measure','סְאָה, seah; σάτον, saton','The Greek word is taken from the Hebrew one.','The woman in the parable hid leaven in three of these.'],
['modios','Modius','modii',8.7,'A Roman grain measure','bushel','basket','μόδιος, modios','From Latin modius.','A tub that held this much. No one puts a lamp under it.'],
['ephah','Ephah','ephahs',22,'Ten omers','ephah','ephah','אֵיפָה, ephah','A Hebrew word borrowed from Egypt.','The main dry measure. A tenth of one was the usual flour offering.'],
['bath','Bath','baths',22,'Six hins, the same as an ephah','bath, measure','bath, or measure','בַּת, bat; βάτος, batos','A Hebrew word. The Greek one is taken from it.','The main liquid measure, for oil, wine and water.'],
['metretes','Metretes','metretae',39,'A Greek liquid measure','firkin','given in gallons','μετρητής, metrētēs','From a Greek word for measuring.','Each stone jar at Cana held two or three.'],
['lethek','Lethech','lethechs',110,'Half a homer','half homer','lethech','לֶתֶךְ, letek','A Hebrew word used only once.','Part of what Hosea paid for his wife.'],
['homer','Homer','homers',220,'Ten ephahs','homer','homer','חֹמֶר, chomer','Many link it with the Hebrew word for a donkey: one donkey’s load.','The largest dry measure, used for whole harvests.'],
['kor','Cor','cors',220,'The same as a homer','measure, cor','cor, or measure','כֹּר, kor; κόρος, koros','The Greek word is taken from the Hebrew one.','Solomon paid Hiram in cors of wheat.']]
drop={('hand','10|7:9'),('cubit','22|6:4'),('cubit','23|51:13'),('stadion','45|9:24')}; keep={'finger':{'23|52:21'},'reed':{f'25|{r}' for r in '40:3 40:5 40:6 40:7 40:8 41:8 42:16 42:17 42:18 42:19'.split()},'homer':set('2|27:16 3|11:32 22|5:10 25|45:11 25|45:13 25|45:14 27|3:2'.split()),'omer':{f'1|16:{r}' for r in (16,18,22,32,33,36)}}
one='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); tens=dict(twenty=20,thirty=30,forty=40,fifty=50,sixty=60,seventy=70,eighty=80,ninety=90)
def num(s):
    s=s.strip().lower().replace(',','')
    if re.fullmatch(r'\d+',s): return int(s)
    if s in('a','an'): return 1
    t=0;c=0
    for w in re.split(r'[ -]+',s):
        if w=='a': c=c or 1
        elif w in one: c+=one.index(w)+1
        elif w in tens: c+=tens[w]
        elif w=='hundred': c=(c or 1)*100
        elif w=='thousand': t+=(c or 1)*1000; c=0
        elif w!='and': return None
    return t+c or None
NW=r'(?:\d[\d,]*|(?:(?:a )?(?:(?:'+'|'.join(sorted(one+list(tens)+['hundred','thousand'],key=len,reverse=True))+r')[ -]?)+))'
FR={'half a':.5,'half an':.5,'a quarter':.25,'a quarter of a':.25,'a third of a':1/3,'a sixth of a':1/6,'a sixth of an':1/6,'a tenth of a':.1,'a tenth of an':.1,'two-tenths of an':.2,'three-tenths of an':.3}
def amounts(t,s,p):
    s,p=s.lower(),p.lower(); out=[]; t=t.replace('’',"'"); U=f'(?:{p}|{s})'
    rx=re.compile(r"\b(?:(?P<f>half an?|a quarter(?: of a)?|a third of a|a sixth of an?|a tenth of an?|(?:two|three)-tenths of an) "+s+r"|(?P<a>an?|one|each) (?:long )?"+s+r"(?P<ah> and a half)?(?!s)|(?P<n>"+NW+r")(?P<nh> ?and a half)? ?(?:long )?"+p+r"(?P<sp> and a span)?)\b",re.I)
    for m in rx.finditer(t):
        if m['f']: q=FR[m['f'].lower()]
        elif m['a']:
            if m['a'].lower()=='each': continue
            q=1+(.5 if m['ah'] else 0)
        else:
            q=num(m['n']); 
            if q is None: continue
            q+=(.5 if m['nh'] else 0)+(.5 if m['sp'] else 0)
        if q not in out: out.append(q)
    return out
MAN={('stadion','41|24:13'):[60],('stadion','42|6:19'):[25,30],('stadion','42|11:18'):[15],('stadion','65|14:20'):[1600],('stadion','65|21:16'):[12000],('cubit','42|21:8'):[200],('milion','39|5:41'):[1,2],('metretes','42|2:6'):[2,3],('kab','11|6:25'):[.25],('choinix','65|6:6'):[1,3],('seah','39|13:33'):[3],('seah','41|13:21'):[3],('bath','41|16:6'):[100],('kor','41|16:7'):[100],('sabbath','43|1:12'):[1],('finger','23|52:21'):[4],('fathom','43|27:28'):[20,15],('cubit','8|17:4'):[6.5],('cubit','25|40:5'):[6],('reed','25|40:5'):[],('reed','25|41:8'):[1],('cubit','25|41:8'):[6],('span','8|17:4'):[],('cubit','0|6:16'):[1],
 ('cubit','25|43:13'):[1],('hand','25|40:5'):[1],('hand','25|43:13'):[1],('cubit','25|45:2'):[500,50],('homer','25|45:11'):[],('ephah','25|45:11'):[],('bath','25|45:11'):[],('bath','25|45:14'):[],('homer','25|45:14'):[],('kor','25|45:14'):[],('ephah','1|16:36'):[1],('homer','25|45:13'):[],('homer','2|27:16'):[1],('span','22|40:12'):[],('cubit','10|7:24'):[],('cubit','13|4:3'):[]}
out={}; 
def verses(m,u):
    ks=set(V[m]) if m in V else set()
    if m=='ephah': ks|=set(V['issaron'])
    if m=='sabbath': ks={(43,'1:12')}
    r=[]
    for b,ref in sorted(ks,key=lambda x:(x[0],*map(int,x[1].split(':')))):
        k=f'{b}|{ref}'
        if (m,k) in drop or (m in keep and k not in keep[m]): continue
        c,v=map(int,ref.split(':')); t=tx(b,c,v)
        if (m,k) in MAN: a=MAN[(m,k)]
        elif m=='reed': a=[1] if 'one rod' in t else []
        else: a=amounts(t,u[1],u[2])
        lg=1 if m=='cubit' and b==25 and 40<=c<=47 else 0
        r.append([b,ref,[[round(q,4)]+([1] if lg else []) for q in a]])
    return r
for p,LL in (('l',L),('v',VOL)):
    for u in LL: out[p+':'+u[0]]=verses(u[0],u); u[3]=round(u[3],3)
j={'l':L,'v':VOL,'x':{'l':[['Goliath’s height','1 Samuel 17:4','Six cubits and a span. The oldest Hebrew copy and the Greek say four cubits and a span.',[6.5],'cubit'],['Noah’s ark','Genesis 6:15','300 by 50 by 30 cubits',[300,50,30],'cubit'],['Og’s iron bed','Deuteronomy 3:11','9 by 4 cubits',[9,4],'cubit'],['The ark of the covenant','Exodus 25:10','2½ by 1½ by 1½ cubits',[2.5,1.5,1.5],'cubit'],['Solomon’s temple','1 Kings 6:2','60 by 20 by 30 cubits',[60,20,30],'cubit'],['Haman’s gallows','Esther 5:14','50 cubits high',[50],'cubit'],['The new Jerusalem','Revelation 21:16','12,000 stadia each way',[12000],'stadion']],
 'v':[['Manna for one person','Exodus 16:16','An omer a day',[1],'omer'],['What Ruth gleaned','Ruth 2:17','About an ephah of barley',[1],'ephah'],['The leavened flour','Matthew 13:33','Three seahs, enough for many loaves',[3],'seah'],['A jar at Cana','John 2:6','Two or three metretae each',[2,3],'metretes'],['Solomon’s bronze Sea','1 Kings 7:26','2,000 baths',[2000],'bath'],['Wheat for one day at Solomon’s court','1 Kings 4:22','30 cors of fine flour',[30],'kor']]},'g':out}
json.dump(j,open(R+'data/measure.json','w'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    for k,v in out.items():
        print('##',k,len(v)); 
        if k in('l:cubit',): 
            for b,ref,a in v: 
                c,q=map(int,ref.split(':')); n=len(re.findall('cubit',tx(b,c,q))); 
                if n!=len(a): print('  ',b,ref,a,n,[m for m in re.findall(r'(?:\S+ ){0,5}cubits?(?: and a half)?',tx(b,c,q))])
        else: print('  ',' '.join(f'{b}|{r}={[x[0] for x in a]}' for b,r,a in v))
