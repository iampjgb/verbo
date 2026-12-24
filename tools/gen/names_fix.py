import json,re
fp=json.load(open('/home/claude/v3/data/fact.json'))['p']
JC='he grasps the heel, or takes the place of another'
B={'Judah':('praised','H3063'),'Juda':('praised','G2455'),'Jacob':(JC,'H3290'),'David':('beloved','H1732'),'Solomon':('peace','H8010'),'Rehoboam':('a people has enlarged','H7346'),'Zerubbabel':('sown in Babylon','H2216'),'Zorobabel':('sown in Babylon','G2216'),'Moses':('drawn out','H4872'),'Reuben':('behold, a son','H7205'),'Absalom':('my father is peace','H0053'),'Naomi':('my delight','H5281'),'Asher':('happy','H0836'),'Benjamin':('son of the right hand','H1144'),'Esau':('hairy','H6215'),'Abraham':('father of a multitude','H0085'),'Peter':('rock','G4074'),'Simon Peter':('rock','G4074'),'Paul':('small','G3972'),'Barnabas':('son of encouragement','G0921'),'Timotheus':('honoring God','G5095'),'Jehoiakim':('the LORD raises up','H3079'),'Daniel':('God is my judge','H1840'),'Uriah':('the LORD is my light','H0223'),'Samuel':('his name is God','H8050'),'Abimelech':('my father is king','H0040'),'Zedekiah':('the LORD is righteous','H6667'),'Satan':('adversary','H7854'),'Jesus Christ':('the LORD saves','G2424')}
ids={}
def put(i,m,k=None): ids[str(i)]=[m]+([k] if k else [])
for i,f in enumerate(fp):
    n=re.sub(r'\s*\(.*','',f[0]); nt=bool(f[3]) and int(f[3][0].split('.')[0])>=39
    if n in B and not (nt and B[n][1][0]=='H'): put(i,*B[n])
    if nt and (n=='John' or n.startswith('John the')): put(i,'the LORD has been gracious','G2491')
    if n=='Levi': put(i,'joined',"G3018" if nt else 'H3878')
    if n=='Joseph' and nt: put(i,'the LORD has added','G2501')
    if nt and n=='Jacob': put(i,JC,'G2384')
    if nt and n=='James': put(i,JC,'G2385')
    if nt and n=='Simeon': put(i,'heard','G4826')
    if nt and n.startswith('Judas'): put(i,'praised','G2455')
    if n=='Matthat': put(i,'gift of God','G3158')
    if n in('Artaxerxes','Ashpenaz','Ahasuerus','Cyrus','God','Holy Spirit','Silas','Adalia','Haahashtari'): ids[str(i)]=None
for i,m,k in ((1953,'gift','G3157'),(2439,'righteous','G4524'),(2441,'I have asked of God','G4528'),(2145,'comfort','G3486'),(1613,'the LORD has been gracious','G2489'),(2469,'heard',None),(1694,'the LORD has added',None),(239,'burden',None)): put(i,m,k)
put(1712,'the LORD is salvation','H3091')
for i in (854,312,1981,1397,1857,2116,901,82,2424,1976,1675): ids[str(i)]=None
json.dump(ids,open('/tmp/hb/ov.json','w'),ensure_ascii=False); print(len(ids))
