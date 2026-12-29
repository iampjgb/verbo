import json,subprocess,time,os,sys
UA="VerboBible/1.0 (https://github.com/iampjgb/verbo; educational)"; C=json.load(open('cand.json')); os.makedirs('pic',exist_ok=True); t0=time.time(); gap=3; ok=0; bad=0
for i,nm,w,L in C:
    for j,x in enumerate(L[:2]):
        f=f'pic/{i}_{j}.jpg'
        if os.path.exists(f) and os.path.getsize(f)>2000: continue
        if time.time()-t0>float(sys.argv[1]): print('time',ok,bad); sys.exit()
        c=subprocess.run(['curl','-s','-m','40','-A',UA,'-o',f+'.t','-w','%{http_code}',x[3]['th']],capture_output=True,text=True).stdout
        if c=='200': os.replace(f+'.t',f); ok+=1; gap=max(2,gap*.9)
        else: bad+=1; gap=min(12,gap*1.35)
        time.sleep(gap)
print('done',ok,bad)
