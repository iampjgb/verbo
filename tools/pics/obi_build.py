import json,re,os,collections
src=open('obi_build_base.py').read(); i=src.index('P={};sh=[]')
g={}; exec(src[:i].replace("scenes1.json","_tmp.json"),g)   # EV, SW, meta, op, face, J as before
M,EV,SW,meta,op,face,J,Image=[g[k] for k in ('M','EV','SW','meta','op','face','J','Image')]; R=g['R']; os.remove(R+'scene/_tmp.json')
J.update({57:('kcs-glory-and-honor-kavod-and-doxa-glory-and-honor-kavod-and-doxa',(.5,.3,.24)),1319:('kcs-pronounce-a-blessing-barach-and-eulogeo-pronounce-a-blessing-barach-and-eulo',(.57,.32,.5)),0:('high-priest-with-ephod-breastpiece-and-censer',(.48,.28,.5)),635:('a-roman-centurion',(.5,.17,.3)),3123:('a-roman-soldier-in-armor',(.5,.14,.28)),654:('divine-serenity-in-the-lions-den',(.42,.2,.42)),2355:('priscilla-and-aquila-explain-the-way-to-apollos',(.5,.38,.34)),280:('priscilla-and-aquila-explain-the-way-to-apollos',(.72,.45,.34))})
EV.update({0:'obs-1-4-the-appearance-of-dry-land-and-seas',41:'stone-altar-with-fire-at-twilight',70:'kcs-glory-and-honor-kavod-and-doxa-glory-and-honor-kavod-and-doxa',78:'fiery-judgment-on-a-city',82:'a-man-leads-loaded-camels',125:'kcs-the-tabernacle-with-god-s-presence-as-a-pillar-of-fire',130:'man-blowing-a-trumpet-in-a-desert-encampment',151:'ark-of-the-covenant-carried-in-procession',269:'jesus-teaching-in-a-synagogue-in-galilee',271:'the-miraculous-catch-of-fish',277:'jesus-calls-andrew-and-peter',291:'wineskins',294:'john-the-baptist-imprisoned',298:'jesus-teaching-and-healing-in-galilee',299:'jesus-heals-a-mute-demoniac-in-the-presence-of-a-crowd',302:'first-century-funeral-procession',304:'three-women-of-the-first-century',306:'two-disciples-sent-out-approaching-a-village',308:'herod-antipas-in-royal-attire',321:'pilgrims-gather-in-herod-s-temple-colonnade',338:'a-roman-centurion',366:'bustling-port-of-thessalonica',374:'statue-of-artemis-diana-from-ephesus',378:'better-to-give',390:'roman-mediterranean-merchantman-alexandrian-grain-ship',395:'washing-of-hands-before-a-meal',405:'jesus-teaching-disciples-amidst-their-confusion',408:'jesus-debates-religious-leaders-in-the-temple',410:'ancient-clay-oil-lamp-illuminated-at-night',411:'jesus-rebuking-disciples-on-the-way-to-jerusalem',421:'pilgrims-gather-in-herod-s-temple-colonnade',422:'jesus-heals-a-man-with-dropsy-at-a-pharisee-s-house',427:'the-persistent-widow-and-unjust-judge',432:'jesus-triumphal-entry-into-jerusalem',435:'unripe-figs-on-a-branch',438:'flight-from-a-burning-city',442:'jesus-washes' if 'jesus-washes' in M else 'the-last-supper',450:'ishtar-gate-and-processional-way-of-babylon',454:'ishtar-gate-and-processional-way-of-babylon',497:'man-reading-an-ancient-scroll-in-a-library'})
EV[320]=EV.pop(321)
for k in EV.values(): assert k in M,k
NO='the-israelite-exile-to-babylon the-burning-bush elijah-prays-for-death the-good-shepherd-with-his-flock jesus-breaking-bread-at-the-last-supper earth-s-fragility-and-creation david-in-ecstatic-worship peacemakers kcs-passover-and-feast-of-unleavened-bread the-father-runs solomon-s-majestic-throne roman-greek-royal-diadem-band-of-kingship high-priest-wearing-the-tzitz-golden-plate grass-that-withers man-beside-a-broken-cistern salt roman-soldiers the-power-of-mustard-seed-faith floating-iron-axe-head-in-the-jordan-river-waters caiaphas-house-courtyard-jesus-on-trial jesus-contemplating-after-hearing-of-lazarus-s-death obs-19-1-god-sends-prophets-to-delivers-a-message'.split()
H=json.load(open(R+'heads.json')); BK={b.lower():b for b in H}; BK['psalms']=next(b for b in H if b.startswith('Psalm')); nv=json.load(open('nv.json'))
nm=lambda k:re.sub('^(kcs|obs-[0-9-]+?|m\\d+s\\d+(-v3)?|s\\d+)-(?=[a-z])','',k)[:40].strip('-')
OT=set(list(nv)[:39]); FIX={('1 Chronicles',5,1):None,('Luke',14,15):None,('Luke',12,35):'the-waiting-servant-and-returning-master',('Matthew',5,1):'sermon-on-the-mount',('Isaiah',5,1):'an-ancient-vineyard',('John',15,1):'grape-vine-on-a-trellis',('Luke',11,37):None,('Acts',8,26):None,('Mark',12,38):'jesus-teaching-in-the-temple-courtyard',('Matthew',26,6):'mary-of-bethany-holding-a-small-alabaster-perfume-jar',('Mark',14,3):'mary-of-bethany-holding-a-small-alabaster-perfume-jar',('Exodus',26,31):None}
A=collections.defaultdict(list); unk=set()
for k,v in M.items():
    if k in NO: continue
    for n,r in enumerate(x for x in re.split(r'\n|;',v['ref']) if x.strip()):
        m=re.match(r'\s*((?:\d )?[A-Za-z ]+?) (\d+):(\d+)(?:\s*[–-]\s*(?:(\d+):)?(\d+))?\s*$',r)
        if not m: unk.add(r.strip()); continue
        b=BK.get(m[1].lower()); c=int(m[2]); a=int(m[3]); c2=int(m[4] or c); z=int(m[5] or a)
        if not b: unk.add(r); continue
        ot=b in OT; jes='jesus' in k or re.search('transfiguration|last-supper|m4s|m5s|parable|samaritan|wise-men-follow|torn',k)
        if ot and jes and not re.search('triumph|crucifixion|torn',k): continue
        if k=='the-torn-temple-curtain' and (ot or (b,c)==('Hebrews',9)): continue
        if (k,b) in {('jerusalem-during-the-second-temple-period','Revelation'),('fiery-judgment-on-a-city','Luke'),('fiery-judgment-on-a-city','Isaiah')}: continue
        for ch in range(c,c2+1): A[b,ch].append((a if ch==c else 1, z if ch==c2 else nv[b][ch-1], n, k))
OBJ=re.compile('^(alabaster|an-|ancient|animal|galilean|grape|grain|golden|hyssop|lamp|oil-lamp|roman-coin|shofar|scorpion|the-front|unripe|young-donkey|high-priest-s|a-roman|roman-s|first-century-(gal|jew|wom)|inside|proposed|jerusalem|herod-s-temple|the-outside|sparrows|shepherds-bag|storm|syrian|small|stone-altar|vultures|woven|worn|victor|m0223|phoen|man-wearing|cup|farmer|daily)')
D={}; used=set(EV.values())|set(g['STO']); hn=vn=0; rep=[]
for (b,ch),L in A.items():
    secs=[h for h in H[b].get(str(ch),[]) if not (len(h)>2 and h[2])]; N=nv[b][ch-1]; cand=[]
    for i,h in enumerate(secs):
        a=h[0]; z=secs[i+1][0]-1 if i+1<len(secs) else N
        for (x,y,n,k) in L:
            ov=min(z,y)-max(a,x)+1
            if ov<=0: continue
            jac=ov/(max(z,y)-min(a,x)+1); s=jac-.04*n-(.35 if OBJ.match(k) else 0)
            if s>=.42: cand.append((s,a,k,h[1]))
    head={a:k for (B0,C0,a),k in FIX.items() if (B0,C0)==(b,ch) and k}; t=set(head.values()); cand=[q for q in cand if (b,ch,q[1]) not in FIX]
    for s,a,k,ti in sorted(cand,key=lambda q:-q[0]):
        if a in head or k in t: continue
        head[a]=k; t.add(k); rep.append((b,ch,a,ti,k,round(s,2)))
    # best picture for each verse, stored as runs
    run=[]
    for v in range(1,N+1):
        q=[(y-x+1>14,OBJ.match(k) is not None and y-x+1>3,n,y-x,k) for x,y,n,k in L if x<=v<=y and y-x<30]
        k=min(q)[4] if q else None
        if run and run[-1][2]==k: run[-1][1]=v
        elif k: run.append([v,v,k])
        elif run: run.append([v,v,None])
    run=[r for r in run if r[2]]
    if head or run: D.setdefault(b,{})[ch]=[{a:nm(k) for a,k in sorted(head.items())},[[a,z,nm(k)] for a,z,k in run]]; used|=set(head.values())|{r[2] for r in run}; hn+=len(head); vn+=sum(r[1]-r[0]+1 for r in run)
names=collections.defaultdict(set); [names[nm(k)].add(k) for k in used]; assert all(len(x)==1 for x in names.values()),[x for x in names.values() if len(x)>1]
S={}
def desc(k):
    d=M[k].get('desc','').split('\n')[0]; d=d if len(d)<=150 else re.sub(r'[,;:]?\s+\S*$','',d[:150])+'…'; return d
for k in sorted(used):
    n=nm(k); im=op(k); b=im.copy(); b.thumbnail((640,640)); f=R+f'scene/{n}.webp'
    if not os.path.exists(f): b.save(f,quality=74,method=6)
    W,HH=im.size; s=min(W,HH); x=(W-s)//2; y=int((HH-s)*.3)
    if not os.path.exists(R+f'scene/t/{n}.webp'): im.crop((x,y,x+s,y+s)).resize((144,144),Image.LANCZOS).save(R+f'scene/t/{n}.webp',quality=74,method=6)
    S[n]=meta(k)+list(b.size)+['ai',desc(k)]
json.dump({'e':{i:nm(k) for i,k in EV.items()},'w':{i:w for i,w in SW.items() if i not in EV},'s':S,'v':D},open(R+'scene/scenes2.json','w'),ensure_ascii=False,separators=(',',':'))
P={}
for i,(k,c) in J.items():
    im=op(k)
    if not os.path.exists(R+f'people/oa/{i}.webp'): face(im,c).save(R+f'people/oa/{i}.webp',quality=80,method=6); b=im.copy(); b.thumbnail((560,560)); b.save(R+f'people/ow/{i}.webp',quality=74,method=6); im=b
    else: im=Image.open(R+f'people/ow/{i}.webp')
    P[i]=meta(k)+list(im.size)+['ai']
json.dump(P,open(R+'people/pics4.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(S),'scenes',len(P),'people',len(EV),'events; heads',hn,'verses',vn,'chapters',sum(len(x) for x in D.values()),'unk',len(unk),list(unk)[:12])
open('rep.txt','w').write('\n'.join(map(str,sorted(rep))))
B=Image.new('RGB',(8*118,118),'white'); [B.paste(Image.open(R+f'people/oa/{i}.webp').resize((112,112)),(n*118,0)) for n,i in enumerate((57,1319,0,635,3123,654,2355,280))]; B.save('f.png')
