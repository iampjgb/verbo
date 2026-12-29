import json,os,cv2,numpy as np,re
from PIL import Image
from obi_events import EV
M=json.load(open('pg.json')); R='/home/claude/v3/data/'; os.makedirs(R+'scene/t',exist_ok=True); os.makedirs(R+'people/ow',exist_ok=True); os.makedirs(R+'people/oa',exist_ok=True)
for k in (78,181,417,450,262): EV.pop(k)
EV.update({263:'s10-jesus-grows-up',282:'john-the-baptist',277:'the-miraculous-catch-of-fish',408:'jesus-teaches-the-crowds'}); EV.pop(277); EV.pop(408)
SW={126:('13-10','The stone tablets'),156:('17-03','David and Goliath'),79:('05-05','Isaac is born'),104:('08-01','Joseph’s colorful robe'),110:('08-08','Joseph rules Egypt'),114:('08-12','Joseph and his brothers'),335:('46-02','The light from heaven'),346:('46-10','Sent out by sea'),42:('03-16','The rainbow'),38:('03-08','The flood'),40:('03-12','The dove')}
STO='the-baptism-of-jesus-by-john-the-baptist the-birth-of-jesus lazarus-comes-alive the-last-supper jesus-revealed-to-disciples-on-road-to-emmaus king-david-seated-on-throne-with-harp kcs-abraham-counts-the-stars abraham-prepares-to-sacrifice-isaac noah-s-ark-tebah-barge jesus-calls-andrew-and-peter jesus-saves-peter-from-sinking peter-denies-jesus paul-is-lowered-in-a-basket-outside-the-wall'.split()
def meta(k):
    v=M[k]; l=v['lic'].split('\n')[0]; t=v['lic']; by='Open Bible Images'
    if 'Jim Padgett' in t: by+=', adapted from Jim Padgett / Sweet Publishing'
    if 'w.wiki/TJFD' in t: by+=', from a photo of a temple model (w.wiki/TJFD)'
    return [by,{'CC BY':'CC BY 4.0','CC BY-SA':'CC BY-SA 4.0'}.get(l,l),'https://openbibleimages.org/image/'+v['s']]
def op(k): return Image.open(f'pg/{k}.img').convert('RGB')
det=cv2.FaceDetectorYN.create('/tmp/fix/yunet.onnx','',(320,320),.5,.3,50)
def face(im,cr):
    W,H=im.size
    if cr: cx,cy,s=cr[0]*W,cr[1]*H,cr[2]*W
    else:
        det.setInputSize((W,H)); F=det.detect(cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR))[1]; f=max(F,key=lambda f:f[2]*f[3]*f[14]); s=max(f[2],f[3])*2.1; cx=f[0]+f[2]/2; cy=f[1]+f[3]/2
    s=min(s,W,H); l=min(max(0,cx-s/2),W-s); t=min(max(0,cy-s/2),H-s); return im.crop((int(l),int(t),int(l+s),int(t+s))).resize((132,132),Image.LANCZOS)
S={}
for k in sorted(set(EV.values())|set(STO)):
    n=re.sub('^(kcs|obs-[0-9-]+?|m\\d+s\\d+(-v3)?|s\\d+)-(?=[a-z])','',k)[:40].strip('-'); im=op(k); b=im.copy(); b.thumbnail((640,640)); b.save(R+f'scene/{n}.webp',quality=74,method=6)
    W,H=im.size; s=min(W,H); x=(W-s)//2; y=int((H-s)*.3); im.crop((x,y,x+s,y+s)).resize((144,144),Image.LANCZOS).save(R+f'scene/t/{n}.webp',quality=74,method=6); S[n]=meta(k)+list(b.size); M[k]['n']=n
json.dump({'e':{i:M[k]['n'] for i,k in EV.items()},'w':SW,'s':S},open(R+'scene/scenes1.json','w'),ensure_ascii=False,separators=(',',':'))
J={1576:('jesus-revealed-to-disciples-on-road-to-emmaus',None),671:('king-david-seated-on-throne-with-harp',None),2304:('peter-denies-jesus',(.57,.26,.27)),1661:('m2s1-john-prepares-the-way',(.42,.36,.26)),1924:('mary-receiving-the-annunciation',None),1701:('mary-and-joseph-present-baby-jesus-at-the-temple',(.7,.24,.4)),1744:('judas-conspires-with-the-jewish-leaders',(.55,.28,.38)),896:('obs-7-2-esau-sells-his-birthright-for-a-bowl-of-stew',None),830:('s4-mary-visits-elizabeth',None),2923:('birth-of-john-the-baptist-foretold',(.67,.33,.34)),1623:('job-and-his-comforters',(.22,.37,.27)),2132:('ruth-and-naomi-in-a-grain-field',(.62,.27,.36)),2453:('kcs-samuel-anointing-saul-as-king-in-the-wilderness',(.31,.24,.3)),2460:('kcs-samuel-anointing-saul-as-king-in-the-wilderness',(.52,.48,.28)),674:('deborah-judges-israel-under-the-palm-tree',None),1821:('the-writing-of-the-book-of-luke',(.32,.3,.32)),1797:('lazarus-and-the-dogs-at-the-rich-man-s-gate-akuo-m4s18',(.58,.27,.38)),1292:('abraham-prepares-to-sacrifice-isaac',(.2,.4,.3)),575:('ruth-m1s3-ruth-and-boaz-at-the-threshing-floor',(.78,.25,.22)),1923:('m4s4-jesus-mary-and-martha-in-bethany',(.59,.27,.24)),
2435:('ruth-m1s2-ruth-gleans-in-boaz-s-field',None),2914:('zacchaeus-climbs-a-tree',None),463:('jesus-heals-blind-bartimaeus-near-jericho',(.8,.55,.24)),1925:('mary-of-bethany-holding-a-small-alabaster-perfume-jar',None),2726:('simeon-holding-the-infant-jesus-in-the-temple',None),1173:('herod-antipas-in-royal-attire',None),1018:('hagar-in-the-desert-god-sees-you',None),3110:('woman-healed-by-touching-jesus-garment',(.43,.6,.22)),3120:('the-widow-s-offering-in-the-temple',None),3113:('the-boy-s-loaves-and-fish-for-jesus',(.5,.5,.9)),3104:('roman-officer-caring-for-sick-servant',None),3108:('woman-wiping-jesus-feet-with-hair',None),3106:('jesus-healing-of-man-s-withered-hand',(.24,.35,.3)),3109:('the-demoniac-of-gadara-breaking-chains',None),3105:('jesus-heals-a-paralytic-lowered-through-a-roof',(.5,.34,.42)),3101:('the-magi-visit-jesus',(.68,.4,.36)),2745:('the-queen-of-sheba-visits-king-solomon',(.88,.34,.22)),3072:('the-widow-s-endless-oil-poured-into-jars',(.5,.5,.9))}
P={};sh=[]
for i,(k,c) in J.items():
    im=op(k); a=face(im,c); a.save(R+f'people/oa/{i}.webp',quality=80,method=6); b=im.copy(); b.thumbnail((560,560)); b.save(R+f'people/ow/{i}.webp',quality=74,method=6); P[i]=meta(k)+list(b.size)+['ai']; sh.append((i,a))
json.dump(P,open(R+'people/pics3.json','w'),ensure_ascii=False,separators=(',',':'))
B=Image.new('RGB',(13*118,(-(-len(sh)//13))*118),'white')
for n,(i,a) in enumerate(sh): B.paste(a.resize((112,112)),(n%13*118,n//13*118))
B.save('f.png'); print(len(P),len(S),len(EV),[i for i,_ in sh])
# batch 2 keeps only the paintings
m=json.load(open('/tmp/fix/b2.json')); m={k:v for k,v in m.items() if not v.endswith('_8')}; json.dump(m,open('/tmp/fix/b2.json','w'))
