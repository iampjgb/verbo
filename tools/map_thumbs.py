"""Draws the small Atlas pictures (data/map/thumbs/<id>-3.jpg) with the app's own map engine.
Run from the repository root after changing the maps, then give the files a new number and update atPic and sw.js:
  python3 -m http.server 8790 &  python3 tools/map_thumbs.py"""
import io, json, os
from PIL import Image
from playwright.sync_api import sync_playwright
OUT = 'data/map/thumbs'; N = '3'; os.makedirs(OUT, exist_ok=True)
FIND = """()=>{const el=document.querySelector('button');let f=el[Object.keys(el).find(k=>k.startsWith('__reactFiber'))];while(f){const s=f.stateNode;for(const x of [s,s&&s.logic,s&&s.impl])if(x&&x.mapSvg){window.A=x;return true}f=f.return}return false}"""
LOAD = """async()=>{A.stLoad();A.atGet('ane');const X=await(await fetch('data/map/atlas2.json')).json();for(let i=0;i<30;i++){A.mapSvg({W:190,H:96,lat:32,lon:35.3,span:3,uid:'w',era:'nt'});await new Promise(r=>setTimeout(r,200))}window.M=X.maps.concat(X.jy.map(j=>A.atGet(j.id)));return A._fx?M.map(m=>m.id):null}"""
SHOW = """([id,w,h])=>{const m=M.find(x=>x.id===id);let d=document.getElementById('thx');if(!d){d=document.createElement('div');d.id='thx';document.body.appendChild(d)}d.style.cssText='position:fixed;left:0;top:0;z-index:99999;overflow:hidden;width:'+w+'px;height:'+h+'px';
 d.innerHTML=id==='library'?A.mapSvg({W:190,H:96,lat:32.4,lon:35.3,span:3.2,uid:'lat',era:'nt',areas:M.find(x=>x.id==='israel_nt').areas,areaNames:false,names:false}):A.atThumbDraw(m);return d.innerHTML.length}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=4, service_workers='block'); p = c.new_page()
    p.goto('http://127.0.0.1:8790/'); p.wait_for_timeout(3000); assert p.evaluate(FIND); ids = p.evaluate(LOAD); assert ids
    total = 0
    for i in ids + ['library']:
        w, h = (190, 96) if i == 'library' else (92, 69)
        assert p.evaluate(SHOW, [i, w, h]) > 100; p.wait_for_timeout(500)
        im = Image.open(io.BytesIO(p.screenshot(clip={'x': 0, 'y': 0, 'width': w, 'height': h}))).convert('RGB').resize((w * 3, h * 3), Image.LANCZOS)
        f = f'{OUT}/{i}-{N}.jpg'; im.save(f, quality=84); total += os.path.getsize(f)
    print(len(ids) + 1, 'pictures', total // 1024, 'KB', json.dumps(ids))
