import json,re,unicodedata,sys
from collections import defaultdict,Counter
src=open('/tmp/hb/words_build.py').read(); g={'__name__':'x','__file__':'/tmp/hb/words_build.py'}; exec(src,g)
SG,SH,LX,cnt,pos=g['SG'],g['SH'],g['LX'],g['cnt'],g['pos']
def lx(k):
    p=k[0]+k[1:].zfill(4); return LX[k[0]].get(p) or next((LX[k[0]][p+a] for a in 'AGBH' if p+a in LX[k[0]]),None)
plain=lambda w: ''.join(c for c in unicodedata.normalize('NFD',w.split(',')[0].lower()) if not unicodedata.combining(c)).replace('ς','σ')
CM=str.maketrans({'θ':'τ','δ':'τ','φ':'π','β':'π','χ':'κ','γ':'κ','ξ':'κ','ψ':'π','ζ':'τ'})
def stem(w): return re.sub(r'(ομαι|αμαι|υμι|ημι|ωμι|ευω|αω|εω|οω|υω|ω|ος|ον|ης|ησ|η|α|ις|ισ|υσ|υς|οσ|ασ)$','',plain(w)) or plain(w)
sk=lambda w: re.sub(r'(.)\1+',r'\1',re.sub(r'[αειουηω\W]','',w).translate(CM))
def ok(ch,pa):
    a,b=sk(plain(ch)),sk(stem(pa)); s=stem(pa)
    if len(b)>=2:
        it=iter(a); return all(c in it for c in b[:3 if len(b)>3 else 2])
    return len(s)>=2 and s[:3].translate(CM) in plain(ch).translate(CM)
FIX={'G5045':['G5088'],'G5043':['G5088'],'G5098':['G5097'],'G5092':[],'G5091':['G5092'],'G5093':['G5092'],'G4102':['G3982'],'G4100':['G4102'],'G2222':['G2198'],'G2226':['G2198'],'G1242':['G1303'],'G1322':['G1321'],'G3101':['G3129'],'G2378':['G2380'],'G2334':['G2300'],'G1107':['G1097'],'G1199':['G1210'],'G50':['G3539'],'G227':['G2990'],'G53':['G40'],'G38':['G37'],'G37':['G40'],'G41':['G40'],'G42':['G40'],'G5115':[],'G4155':[],'G5457':['G5316'],'G5461':['G5457'],'G4487':['G2046'],'G859':['G863'],'G2811':[],'G2810':[]}
par={};built={};fromH={};cut=[]
for k,v in SG.items():
    d=v.get('derivation','') or ''
    if k in FIX: par[k]=FIX[k][:1]; continue
    cl=re.split(r';',d)[0]
    ids=[f'{a}{int(b)}' for a,b in re.findall(r'\b([HG])(\d{1,5})\b',cl)]; ids=[x for x in dict.fromkeys(ids) if x!=k]
    H=[x for x in ids if x[0]=='H']; 
    if H: fromH[k]=H[:1]; continue
    if not ids or re.search(r'akin|perhaps|probably|apparently|uncertain|maybe|same as|compare|idea|alternate|or else',cl.split('(')[0]) and not re.search(r'^\s*from',cl): 
        if not re.search(r'form|participle|variation|contract|neuter|feminine|plural',cl): continue
    good=[x for x in ids if x in SG and ok(v['lemma'],SG[x]['lemma'])]
    bad=[x for x in ids if x not in good]
    c=[x for x in good if pos(x)] or good
    if c: par[k]=[c[-1]]
    if len(good)>1: built[k]=good
    if bad and not c: cut.append((sum(cnt[k].values()),k,v['lemma'],[(x,SG.get(x,{}).get('lemma')) for x in bad],cl[:70]))
# ---- checked by eye: a preposition is not the root of a compound, and these groups are families of their own
BL={plain(v['lemma']):k for k,v in SG.items()}
PREP={k for w in 'ἀνά ἀντί ἀπό διά εἰς ἐκ ἐν ἐπί κατά μετά παρά περί πέραν πρό πρός σύν ὑπέρ ὑπό εὖ ἅμα οὐ μή τὶς ὁ ἄν εἰ ἤ'.split() for k in [next((x for x,v in SG.items() if v['lemma'].split(',')[0]==w),None)] if k}|{'G1'}
GRP=[('ἄγγελος',r'αγγελ'),('ἀγρός',r'^αγρ(ο|ι|α|ε)(σ|ν|αυ|υ|ελ)'),('πεῖρα',r'(?<!σ)πειρα'),('περισσός',r'περισσ'),('ταλαίπωρος',r'ταλαιπωρ'),('στηρίζω',r'^(επι)?στηρι|αστηρικ'),('στρώννυμι',r'στρων|στρωτ'),('σταυρός',r'σταυρ'),('στερεός',r'^στερε'),('μιμνήσκω',r'μιμνησκ|^μνη(μ|στ)|μνησι|^μνει|^μναομ'),('φράσσω',r'^φρασσ|^φραγ'),('στρέφω',r'στρεφ|στροφ'),('ἐντέλλομαι',r'^εντελλ|^εντολ|^ενταλμ'),('ἀνατέλλω',r'ανατελλ|^ανατολ'),('βάσις',r'(βαινω|βασισ|βιβαζω|αναβασμοσ|(παρα|προσ)βατοσ)$'),('ἀποκρίνομαι',r'αποκρι'),('ἀπόλλυμι',r'απολλυ|απωλει'),('ἐκτείνω',r'τεινω$|τεινομαι$|εκτεν'),('ἐκχέω',r'^(εκ|επι|κατα|συγ|υπερεκ|αιματεκ|ανα|προσ)?(χεω|χυνω|χυσισ|χυσια)$'),('ἔξεστι',r'εξεστ|εξουσι'),('ἀνοίγω',r'ανοιγ|ανοιξ'),('καθέζομαι',r'καθημαι$|καθιζω$|καθεζομ|καθεδρ|^εγκαθετ'),('λύω',r'^(ανα|απο|δια|επι|εκ|κατα|παρα|ακατα)?(λυω|λυομαι|λυσισ|λυτοσ|λυμα|λυτικοσ)$'),('ἀνάγκη',r'αναγκ|αναγκαι'),('ἀπαντάω',r'(ανταω|αντησισ)$'),('προφήτης',r'προφητ'),('πρῶτος',r'πρωτ(οσ|ον|ευω)$|πρωτοκαθ|πρωτοκλι|^πρωτωσ|πρωτοστ'),('πρόβατον',r'^προβατ'),('πρόσωπον',r'προσωπ'),('πρωΐα',r'^πρωι'),('πόῤῥω',r'^πορρω'),('ἐνδύω',r'(ενδυ|εκδυ|επενδυ)(?!ναμ)'),('χράομαι',r'χρη(στ|σι|ζ|μα)|χραομ|^χρεια'),('ὀργή',r'οργι[ζσλ]'),('ὄρθρος',r'^ορθρ'),('ὄρνις',r'^ορνε'),('ὀρέγομαι',r'^ορεξ|^οργυι'),('πλήσσω',r'πλησσω$|^πλη[γκ]'),('πλατύς',r'^πλατ'),('πλέω',r'πλεω$|^πλο(ι|ο)|πλοεω$'),('ἄρτιος',r'αρτι(ζ|σ[μι])'),('ταπεινός',r'ταπειν'),('πεινάω',r'(?<!τα)πειν'),('σκληρός',r'^σκληρ'),('ἀκριβῶς',r'^ακριβ'),('βιβρώσκω',r'^βρω|βρωτ'),('θεράπων',r'^θεραπ'),('πόνος',r'^πονηρ|πονεω$'),('παλαιός',r'παλαι'),('οἶκος',r'οικοδομ'),('ῥίπτω',r'ριπτ|^ριπ'),('ἄνθρωπος',r'ανθρωπ'),('θεῖον',r'^θειωδ'),('μέλλω',r'^μελλω'),('ἀποκτείνω',r'^ανθρωποκτον'),('ἀναλίσκω',r'αναλισκω$'),('προσδοκάω',r'^προσδοκ'),('βλέπω',r'βλεπω$')]
NO={'G2974','G5078x','G1188','G1385'}
for w in 'κωφός δοκός δεξιός πρός πρίν πρῶρα πρηνής στῆθος αἰφνίδιος ἄφνω ἐξάπινα ἐξαίφνης τόξον τέκτων σκύβαλον σάββατον βάθος κώμη πλάξ ἐνδόμησις ἄρτι ἀρτέμων κράββατος βάτος βαθύνω ὑστερέω ὕστερος ἀποστερέω δεῖπνον πρόσφατος σκολιός τράγος τρώγω κῶλον αὐτόματος ἀγαλλιάω φυσιόω τυφλός σπεῖρα μέλλω ἀποκτείνω πελεκίζω μνάομαι ἀγέλη φῶς'.split():
    k=BL.get(plain(w)); 
    if k and w not in('μνάομαι','φῶς','ἐξαίφνης'): par.pop(k,None)
par[BL[plain('ἐξαίφνης')]]=par[BL[plain('ἐξάπινα')]]=par[BL[plain('αἰφνίδιος')]]=[BL[plain('ἄφνω')]]
par[BL[plain('ὑστερέω')]]=[BL[plain('ὕστερος')]];par['G5078']=['G5045'];par[BL[plain('σαββατισμός')]]=[BL[plain('σάββατον')]];par[BL[plain('πεποίθησις')]]=['G3982']
for k in list(par):
    if par[k] and par[k][0] in PREP and k not in FIX: par.pop(k)
for hd,rx in GRP:
    h=BL[plain(hd)]
    for k,v in SG.items():
        if k!=h and k not in FIX and re.search(rx,plain(v['lemma'])): par[k]=[h]
    par.pop(h,None)
    if hd=='ἀποκρίνομαι': par[h]=['G2919']
    if hd in ('ὄρθρος',): pass
def root(k):
    s=[k]
    while par.get(s[-1]) and len(s)<12 and par[s[-1]][0] not in s: s.append(par[s[-1]][0])
    return s[-1]
F=defaultdict(list)
for k in SG: F[root(k)].append(k)

import xml.etree.ElementTree as ET
N='{http://openscriptures.github.com/morphhb/namespace}'; en={}
for e in ET.parse('/tmp/hb/LI.xml').getroot().iter(N+'entry'):
    x=e.find(N+'xref'); t=e.find(N+'etym'); st=x.get('strong') if x is not None else None
    en[e.get('id')]=dict(w=(e.findtext(N+'w') or '').strip(),s='H'+str(int(st)) if st and st.isdigit() else '',a=(x.get('aug') if x is not None else '') or '',ty=t.get('type') if t is not None else '',r=(t.get('root') if t is not None else '') or '',to=[z.strip() for z in ((t.text or '') if t is not None else '').split(',') if z.strip()])
hf=defaultdict(list)
for i_,e in en.items():
    if e['ty']=='sub':
        for m in e['to']:
            if m in en: hf[m].append(i_)
fams=[];kx=defaultdict(list)
def addf(rk,rt,mem):
    mem=[m for m in dict.fromkeys(mem) if m and m!=rk]
    if 'H3068' in mem: rk,rt,mem='','הוה',['H3068','H3050']  # God's name; the others here come from another root with the same letters
    if not mem or (not rk and len(mem)<2): return
    fams.append([rk,rt,' '.join(mem)])
    for m in ([rk] if rk else [])+mem:
        if len(fams)-1 not in kx[m]: kx[m].append(len(fams)-1)
for m,subs in sorted(hf.items(),key=lambda z:(en[z[0]]['a'] or 'a')): addf(en[m]['s'],en[m]['r'] or en[m]['w'],[en[x]['s'] for x in subs])
for r_,l in F.items(): addf('' if r_=='G5045' else r_,'τεκ, τεχ' if r_=='G5045' else SG[r_]['lemma'],l)
# the sense marked a comes first
prim={}
for i_,e in en.items():
    if e['s'] and e['a'] in ('','a') and e['s'] not in prim:
        m=e['to'][0] if e['ty']=='sub' and e['to'] else i_; prim[e['s']]=en.get(m,{}).get('s') or en.get(m,{}).get('r')
for k,l in kx.items():
    if k in prim: l.sort(key=lambda q:(fams[q][0] or fams[q][1])!=prim[k])
BK=g['BK']; one=g['one']
out={'src':"Hebrew roots: Brown-Driver-Briggs word index, Open Scriptures (CC BY 4.0). Greek: Strong's dictionary, 1890, with doubtful links left out",'f':fams,'k':{k:v for k,v in kx.items()},'b':{k:' '.join(v) for k,v in built.items()},'h':{k:v[0] for k,v in fromH.items()},'n':{k:sum(c.values()) for k,c in cnt.items()},'o':{k:f'{BK[one[k][0]]} {one[k][1]}' for k,c in cnt.items() if sum(c.values())==1}}
json.dump(out,open(g['R']+'data/words/roots.json','w'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    cut.sort(reverse=True); print(len(par),len(cut),sum(1 for f in F.values() if len(f)>1))
    for c in cut[:70]: print(*c)
    for k in ('G5045','G5092','G1577','G4100','G26','G5485','G1343','G2316','G2222','G4151','G3056'): print(k,SG[k]['lemma'],'root',SG[root(k)]['lemma'],[SG[x]['lemma'] for x in F[root(k)]][:30])
    print(sorted(((len(v),SG[r]['lemma']) for r,v in F.items()),reverse=True)[:20])

    print(len(fams),sum(1 for f in fams if f[2][0]=='H'))
    for k in ('H6718','H6719','H6720','H1','H157','H430','H3068','H7965','H6944','H2617','H571','H4428','H8451','H8104','H1288','H85','H120','G5045','G2222','G5485'):
        for q in kx.get(k,[]): f=fams[q]; print(k,'<',f[0],f[1],'>',[ (x,(lx(x) or ['?','?','?','?'])[3]) for x in f[2].split()][:14])
        if k not in kx: print(k,'none')
