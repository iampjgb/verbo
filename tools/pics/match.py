import json,re,collections,urllib.parse
D='/home/claude/v3/data/'; P=json.load(open(D+'fact.json'))['p']; Q=json.load(open(D+'prof.json'))['p']; m1=json.load(open(D+'people1.json')); W=json.load(open(D+'who.json'))['p']; R=json.load(open('wd.json')); M=json.load(open('lic.json'))
n=lambda s:re.sub('[^a-z]','',re.sub(r'\(.*?\)','',s.lower())); by=collections.defaultdict(set)
for i,x in enumerate(P):
    for a in [x[0]]+(Q[i].get('a') or [])+([m1['b'][str(i)]] if str(i) in m1['b'] else []): by[n(a)].add(i)
for k,x in enumerate(m1['n']): by[n(x[0])].add(3069+k)
new=lambda s:next(3069+k for k,x in enumerate(m1['n']) if x[0]==s)
one=lambda s:max((i for i,x in enumerate(P) if x[0]==s),key=lambda i:P[i][2])
HAND={'Simon the Zealot':'Simon','Rebecca':'Rebekah','Andrew the Apostle':'Andrew','Matthew the Apostle':'Matthew','Thomas the Apostle':'Thomas','Bartholomew the Apostle':'Bartholomew','Matthias the Apostle':'Matthias','Saint James the Elder':'James (Son of Zebedee)','James, son of Alphaeus':'James (Son of Alphaeus)','Uriah the Hittite':'Uriah','Melchizedek':'Melchisedec','Doeg the Edomite':'Doeg','Joseph of Arimathea':'Joseph (of Arimathea)','Lydia of Thyatira':'Lydia','Jeroboam I':'Jeroboam','Simon of Cyrene':'Simon','Cornelius the Centurion':'Cornelius','Yael':'Jael','Avishag':'Abishag','Phoebe':'Phebe','Baruch ben Neriah':'Baruch','Jeconiah':'Jehoiachin'}
N2={'wife of Manoah':'Samson’s mother','Daughter of Jephthah':'Jephthah’s daughter','Naked fugitive':'Young man who fled at Jesus’ arrest','paralytic':'Man lowered through the roof',"Jairus' daughter":'Jairus’s daughter','Gerasene demoniac':'Man with the legion of demons','the woman taken in adultery':'Woman caught in adultery','Paralytic at Bethesda':'Man at the pool of Bethesda','Wise woman of Abel':'Wise woman of Abel Beth-maacah'}
HAND.update({'Jude the Apostle':'Jude','Saint Apollos':'Apollos','Ahitophel':'Ahithophel','Aristarchus of Thessalonica':'Aristarchus','Lazarus of Bethany':'Lazarus','Zechariah ben Jehoiada':'Zechariah','Ahijah the Shilonite':'Ahijah','Mary of Bethany':'Mary (sister of Lazarus)','Mary of Clopas':'Mary (wife of Cleophas)','Cyrus the Great':'Cyrus','Zilpa':'Zilpah','Arpachshad':'Arphaxad',"Saint Peter's mother-in-law":'Mother of the Wife of Simon','Lazarus the Beggar':'Lazarus'})
cnt=lambda i:P[i][2] if i<3069 else 50
have={57,79,671,810,831,896,912,985,1524,1576,1661,1696,1701,1744,1798,1924,2094,2106,2193,2274,2304,2342}
OK=re.compile(r'^(Public domain|CC0|CC BY(-SA)? \d|No restrictions|PDM)')
out={};no=[]
for k,(l,u,d) in R.items():
    t=urllib.parse.unquote(u.split('/')[-1]).replace('_',' '); m=M.get(t)
    if not m or not OK.match(m['lic']) : continue
    c=by.get(n(l)) or set()
    if l=='Ethiopian eunuch': c={new('Ethiopian eunuch')}
    elif l=='Witch of Endor': c={new('Medium of Endor')}
    elif 'Samaritan woman' in l: c={new('Samaritan woman at the well')}
    elif l in N2: c={new(N2[l])}
    elif l in HAND:
        try: c={one(HAND[l])}
        except ValueError: pass
    if not c: no.append(l); continue
    i=max(c,key=cnt)
    out.setdefault(i,[]).append([l,d,t,m,len(c)])
L=sorted((i for i in out if i not in have),key=lambda i:-cnt(i)); print(len(L),'people; no match',len(no),no[:80])
json.dump([[i,(P[i][0] if i<3069 else m1['n'][i-3069][0]),(W.get(str(i)) or [''])[0] if i<3069 else m1['n'][i-3069][1],out[i]] for i in L],open('cand.json','w'))
print([ (P[i][0] if i<3069 else '+',len(out[i])) for i in L][:60])
