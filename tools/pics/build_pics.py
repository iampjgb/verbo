import json,re,os,cv2,sys
from PIL import Image,ImageDraw,ImageFont
os.chdir('/tmp/fix'); C={c[0]:c for c in json.load(open('cand.json'))}
DROP={'1292_0','1914_0','742_1','651_0','3070_0','1472_0','1472_1','2954_0','2854_0','2926_1','2387_0','197_0','231_0','2035_0','2740_0','2335_0','2571_0','39_0','2435_0','2780_0','1188_0','264_0','872_1','2129_0','1319_1','2881_1','2138_1','1617_1','1720_1','1069_1'}|set(json.load(open('drop2.json')) if os.path.exists('drop2.json') else [])
MOVE={'1914_0':1916,'2035_0':2037,'39_0':38,'1617_1':1618}
KEEP=set(json.load(open('batch1.json'))) if os.path.exists('batch1.json') else None
pick={}
for i,c in C.items():
    for j in range(min(2,len(c[3]))):
        k=f'{i}_{j}'
        if not os.path.exists(f'pic/{k}.jpg') or (KEEP and k not in KEEP): continue
        if k in MOVE: pick.setdefault(MOVE[k],(k,c[3][j]))
        elif k not in DROP: pick.setdefault(i,(k,c[3][j]))
BN=sys.argv[1]
if BN!='1':
    A=json.load(open(f'b{BN}.json')); X={f'{i}_{j}':x for i,c in C.items() for j,x in enumerate(c[3])}; X.update(json.load(open('more.json')) if os.path.exists('more.json') else {}); pick={int(i):(k,X[k]) for i,k in A.items()}
P=json.load(open('/home/claude/v3/data/fact.json'))['p']+json.load(open('/home/claude/v3/data/people1.json'))['n']
det=cv2.FaceDetectorYN.create('yunet.onnx','',(320,320),.5,.3,50)
CR=json.load(open('crop.json')) if os.path.exists('crop.json') else {}
O='/home/claude/v3/data/people/'; os.makedirs(O+'w',exist_ok=True); os.makedirs(O+'a',exist_ok=True); meta={}; sh=[]
for i,(k,x) in sorted(pick.items()):
    im=Image.open(f'pic/{k}.jpg').convert('RGB'); W,H=im.size
    cv=cv2.cvtColor(__import__('numpy').array(im),cv2.COLOR_RGB2BGR); det.setInputSize((W,H)); _,F=det.detect(cv); F=[] if F is None else [f for f in F if f[2]>W*.035]
    if str(i) in CR: cx,cy,s=[a*b for a,b in zip(CR[str(i)],(W,H,W))]; how='hand'
    elif len(F): f=max(F,key=lambda f:f[2]*f[3]*f[14]); s=max(f[2],f[3])*2.1; cx=f[0]+f[2]/2; cy=f[1]+f[3]/2+s*.03; how='face'
    else: s=min(W,H)*(.62 if H>W*1.15 else .9); cx=W/2; cy=s/2+(H*.02 if H>W*1.15 else (H-s)/2); how='top'
    s=min(max(s,70),W,H); l=min(max(0,cx-s/2),W-s); t=min(max(0,cy-s/2),H-s)
    a=im.crop((int(l),int(t),int(l+s),int(t+s))).resize((132,132),Image.LANCZOS); a.save(f'{O}a/{i}.webp',quality=78,method=6)
    b=im.copy(); b.thumbnail((480,620)); b.save(f'{O}w/{i}.webp',quality=72,method=6)
    m=x[3]; art=re.sub(r'\s*\(.*','',m['artist']).strip(' ,;'); art=re.sub(r'^(Unknown author)+|Anonymous\s*Unknown author.*|Unknown.*$','Unknown artist',art) or 'Unknown artist'; art=re.sub(r'^(anonymous|see filename or category|unknown artist.*)$','Unknown artist',art,flags=re.I); art=re.sub(r'^(Published by Guillaume Rouill)$',r'\1é',art); art='Guillaume Rouillé, 1553' if 'Guillaume Rouill' in art else art; art={'Published by Guillaume Rouille':'Guillaume Rouillé, 1553','Guillaume Rouille':'Guillaume Rouillé, 1553'}.get(art,art)
    art=re.sub(r'^\d+ cen(t\.|tury|\.) icon painter$','Unknown icon painter, 18th century',art); art=re.sub(r'\s*\[.*$','',art); art='Unknown artist' if re.match(r'Public domain|Russisch|Rijksmuseum$|anonymous|Speculum|unknown|Copied and',art) else art; art=art.replace('sailko','Sailko').replace('Morgon','Morgan').replace('Bartolomeo Gajus','Bartolomeo Gai')
    meta[i]=[art[:60],m['lic'].replace('No restrictions','Public domain').replace('PDM-owner','Public domain'),m['page'],b.size[0],b.size[1]]+([m['kind']] if m.get('kind') else []); sh.append((i,a,how,P[i][0]))
json.dump(meta,open('/home/claude/v3/data/people/pics%s.json'%sys.argv[1],'w'),ensure_ascii=False,separators=(',',':'))
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',11); Wn=13; B=Image.new('RGB',(Wn*118,(-(-len(sh)//Wn))*132),'white'); d=ImageDraw.Draw(B)
for n,(i,a,how,nm) in enumerate(sh): B.paste(a.resize((110,110)),(n%Wn*118+4,n//Wn*132+18)); d.text((n%Wn*118+4,n//Wn*132+3),f'{i}{"" if how=="face" else "*" if how=="top" else "+"} {nm}'[:17],font=f,fill='black')
B.save('avs.png'); print(len(meta)); print({a:sum(1 for m in meta.values() if m[1]==a) for a in {m[1] for m in meta.values()}}); print([(k,m[0]) for k,m in meta.items() if 'nknown' in m[0]])
