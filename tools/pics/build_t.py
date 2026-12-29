import json,os,re,sys,cv2,numpy as np
from PIL import Image
L=json.load(open('tlp.json')); I=json.load(open('tinfo.json')); R='/home/claude/v3/data/'; VER=sys.argv[1]
def P(k): return Image.open(f'/tmp/fix/pic/t{k}.jpg').convert('RGB')
def ok(k): return os.path.exists(f'pic/t{k}.jpg') and os.path.getsize(f'pic/t{k}.jpg')>2000
ART={'greb':'Pieter de Grebber','despax':'Jean-Baptiste Despax, photo by Didier Descouens','steph':'Tapestry after Raphael','anan':'Tapestry after Raphael','paulw':'Valentin de Boulogne','rome':'Gustave Doré'}
def meta(k):
    if str(k) in json.load(open('tplan3.json'))['X']:
        v=I[k]; assert re.match('Public domain|CC0|CC BY',v['lic']),v; return [ART.get(k,v['artist']),v['lic'],v['page']]
    v=I[str(k)]; p=L[int(k)][4] if str(k).isdigit() else 'T'; by='James Tissot' if p in('T','T et alia') else 'James Tissot and '+p.replace('Siminidy','Simonidy').replace('-François',' François')
    if 'Medhurst' in v['artist'] or 'Medhurst' in v['f']: by+=', scan by Phillip Medhurst'
    assert re.match('Public domain|CC0|CC BY',v['lic']),v; return [by,v['lic'],v['page']]
POS={'raven':25,'despax':10,'eun':40,'eph':45,'hers':22,71:6,73:5,74:8,75:6,77:8,78:4,79:12,80:4,'dove':3,'ded':6,23:65,26:45,29:55,30:20,45:20,53:55,55:25,57:45,58:4,65:45,67:12,93:8,95:45,100:48,107:12,108:25,116:35,117:15,118:30,120:72,121:30,122:75,130:45,137:12,138:20,139:38,148:30,150:50,155:25,157:20,162:20,165:8,168:50,170:70,172:20,191:10,214:25,217:15,218:80,221:50,224:15,226:35,235:45,246:8,248:20,249:35,254:40,261:15,266:40,268:12,273:5,301:0,305:60,170:62,307:20,309:30,175:20,152:40,180:35,19:30,184:25,314:8,316:10,265:4,40:30,129:6,12:6,72:4,70:4,310:6,186:12,265:4,36:28,227:12,125:6,92:62,7:8,'bez':6,141:8,64:4,40:30,39:38,174:60,146:10,10:20,6:20,18:6,86:78,76:4}
EV={335:'paulc',331:'steph',334:'eun',344:'pris',368:'ath',319:'lame',351:'lys',324:'anan',361:'lyd',388:'agr',373:'eph',394:'rome',338:'corn',2:3,4:8,5:6,25:9,31:10,42:15,52:19,82:40,86:18,104:56,108:61,110:64,111:63,113:66,114:60,115:69,121:86,126:125,128:141,130:152,140:169,145:175,152:184,153:189,156:229,144:210,184:289,452:347,455:349,463:299,467:352,478:311,479:314,481:316,486:308,498:310,499:312,72:20,134:165,151:211,480:315,488:309,161:'ded',40:'dove'}
PE={2274:('paulw',(.5,.22,.22)),831:('despax',(.55,.25,.42)),2106:('greb',(.47,.17,.26)),810:('raven',(.47,.31,.32)),1736:(80,(.46,.21,.3)),1320:(71,(.5,.2,.36)),933:(73,(.52,.13,.34)),336:(74,(.54,.18,.34)),2134:(75,(.31,.16,.32)),520:(77,(.32,.2,.3)),2416:(78,(.51,.17,.34)),2094:(129,(.5,.1,.5)),1696:(54,(.5,.08,.22)),2193:(12,(.5,.12,.62)),651:(72,(.37,.13,.42)),2954:(70,(.6,.17,.36)),2315:(83,(.61,.12,.22)),2314:(62,(.3,.17,.24)),985:(170,(.62,.53,.24)),2779:(55,(.72,.32,.3)),2242:(165,(.52,.22,.42)),1200:(273,(.45,.12,.5)),502:(301,(.52,.12,.36)),3080:(174,(.2,.61,.2)),2452:(186,(.53,.29,.5)),998:(227,(.43,.2,.38)),2093:(310,(.5,.12,.42)),1997:(351,(.62,.55,.35)),1029:(16,(.54,.17,.24)),2839:(7,(.62,.24,.55)),589:(8,(.3,.28,.32)),1306:(36,(.7,.2,.3)),58:(265,(.4,.15,.55)),546:('bez',(.5,.13,.5)),2387:(39,(.73,.36,.3)),2316:(96,(.13,.24,.26))}
if os.path.exists('pe2.json'): PE.update({int(k):(v[0],tuple(v[1])) for k,v in json.load(open('pe2.json')).items()})
ST=['paulw','paulc','ath','greb','despax','raven','hers',92,125,111,'calf',229,243,31,11,'dove',15,289,64,54,60]
J=json.loads(__import__('subprocess').run(['git','-C','/home/claude/v3','show','origin/v3:data/scene/scenes%d.json'%(2 if VER=='3' else int(VER)-1)],capture_output=True,text=True).stdout)
use=set()
for e,k in EV.items():
    if ok(k): J['e'][str(e)]=f't-{k}'; J['w'].pop(str(e),None); use.add(k)
miss=[k for k in ST if not ok(k)]; use|={k for k in ST if ok(k)}
if int(VER)>3:
    for b,c,a,k in json.load(open('tplan2.json'))['R']:
        if k in (0,2,14,33,35,37,52,59,88,89,164,194,220,260,278,288) or not ok(k): continue
        d=J['v'].setdefault(b,{}).setdefault(str(c),[{},[]]); d[0].setdefault(str(a),f't-{k}'); use.add(k)
        if str(k).isdigit() and L[k][0]==b and L[k][1]==c:
            v=int(re.match(r'\d+',L[k][2])[0])
            if not any(x<=v<=y for x,y,_ in d[1]): d[1].append([v,v,f't-{k}']); d[1].sort()
if int(VER)>4:
    for b,c,a,k,v in json.load(open('r3.json')):
        d=J['v'].setdefault(b,{}).setdefault(str(c),[{},[]]); d[0][str(a)]=f't-{k}'; use.add(k)
        if not any(x<=v<=y for x,y,_ in d[1]): d[1].append([v,v,f't-{k}']); d[1].sort()
    J['v']['Genesis']['49'][1]=[[1,2,'t-69'],[3,4,'t-78'],[5,7,'t-79'],[8,12,'t-80'],[13,13,'t-70'],[14,15,'t-71'],[16,18,'t-72'],[19,19,'t-73'],[20,20,'t-74'],[21,21,'t-75'],[22,26,'t-76'],[27,27,'t-77'],[28,33,'t-69']]; use|={69,70,71,72,73,74,75,76,77,78,79,80}
for k in use:
    n=f't-{k}'; im=P(k); W,H=im.size; b=im.copy(); b.thumbnail((560,620)); os.makedirs(R+'scene/t',exist_ok=True); b.save(R+f'scene/{n}.webp',quality=74,method=6)
    s=min(W,H); x=(W-s)//2; y=int((H-s)*POS.get(k,20)/100); im.crop((x,y,x+s,y+s)).resize((144,144),Image.LANCZOS).save(R+f'scene/t/{n}.webp',quality=76,method=6); J['s'][n]=meta(k)+list(b.size)+['art','']+([POS[k]] if k in POS else [])
json.dump(J,open(R+f'scene/scenes{VER}.json','w'),ensure_ascii=False,separators=(',',':'))
os.makedirs(R+'people/tx',exist_ok=True); os.makedirs(R+'people/tb',exist_ok=True); Q={}; sh=[]
for i,(k,c) in PE.items():
    if not c or not ok(k): continue
    im=P(k); W,H=im.size; s=min(c[2]*W,W,H); x=min(max(0,c[0]*W-s/2),W-s); y=min(max(0,c[1]*H-s/2),H-s); a=im.crop((int(x),int(y),int(x+s),int(y+s))).resize((132,132),Image.LANCZOS); a.save(R+f'people/tb/{i}.webp',quality=80,method=6); b=im.copy(); b.thumbnail((520,620)); b.save(R+f'people/tx/{i}.webp',quality=74,method=6); Q[i]=meta(k)+list(b.size)+['','']+([POS[k]] if k in POS else []); sh.append(a)
json.dump(Q,open(R+'people/pics8.json','w'),ensure_ascii=False,separators=(',',':'))
B=Image.new('RGB',(13*118,236),'white'); [B.paste(a.resize((112,112)),(n%13*118,n//13*118)) for n,a in enumerate(sh)]; B.save('f.png'); print('scenes',len(use),'missing story',miss,'people',len(Q),'events',len(J['e'])+len(J['w']),'heads',sum(len(x[0]) for b in J['v'].values() for x in b.values()))
