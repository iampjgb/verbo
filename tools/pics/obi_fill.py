import json,os,urllib.request,time,io
from PIL import Image
M=json.load(open('pg.json')); n=0
for k,v in M.items():
    f=f'pg/{k}.img'
    ok=os.path.exists(f)
    if ok:
        try: ok=max(Image.open(f).size)>=500
        except Exception: ok=False
    if ok: continue
    try:
        b=urllib.request.urlopen(urllib.request.Request('https://openbibleimages.org/image-asset/'+v['s'],headers={'User-Agent':'VerboBible/1.0 (https://github.com/iampjgb/verbo)'}),timeout=60).read(); i=Image.open(io.BytesIO(b)).convert('RGB'); i.thumbnail((900,900)); i.save(f,'JPEG',quality=90); n+=1; time.sleep(2)
    except Exception as e: print(k,e)
print('filled',n)
