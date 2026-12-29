"""The very first visit over a phone connection, on a computer slowed down 4 times: python tools/perf/first.py [folder of the app] [rounds]
The server packs files as GitHub Pages does and shares one slow line (MBIT, default 9, a normal 4G; LAG in ms, default 85) between everything asked for, the worker's files too."""
import gzip,json,mimetypes,os,statistics as st,sys,tempfile,threading,time
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
APP=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).resolve().parents[2]).resolve();N=int(sys.argv[2]) if len(sys.argv)>2 else 3;MBIT=float(os.environ.get('MBIT','9'));LAG=float(os.environ.get('LAG','85'))/1000
gz={};line=threading.Lock();free=[0.0];log=[]
def body(f):
 if f not in gz:
  b=f.read_bytes();gz[f]=(gzip.compress(b,6),1) if f.suffix in('.js','.html','.json','.css','.txt','.webmanifest','.svg') else (b,0)
 return gz[f]
class H(BaseHTTPRequestHandler):
 protocol_version='HTTP/1.1'
 def log_message(self,*a): pass
 def do_GET(self):
  u=self.path.split('?')[0].removeprefix('/v3/') or 'index.html';f=APP/u
  if not f.is_file(): self.send_response(404);self.send_header('Content-Length','0');self.end_headers();return
  b,z=body(f);t0=time.time();time.sleep(LAG);self.send_response(200);self.send_header('Content-Type',mimetypes.guess_type(str(f))[0] or 'application/octet-stream');self.send_header('Cache-Control','max-age=600')
  if z: self.send_header('Content-Encoding','gzip')
  self.send_header('Content-Length',str(len(b)));self.end_headers()
  for i in range(0,len(b),16384):
   c=b[i:i+16384]
   with line: free[0]=max(free[0],time.time())+len(c)*8/(MBIT*1e6);w=free[0]-time.time()
   if w>0: time.sleep(w)
   try: self.wfile.write(c)
   except OSError: return
  log.append((t0,time.time(),u,len(b)))
srv=ThreadingHTTPServer(('127.0.0.1',0),H);srv.daemon_threads=True;threading.Thread(target=srv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{srv.server_port}/v3/'
W="""(()=>{window.__h=window.__c=0;const t=setInterval(()=>{if(!__h&&document.querySelector('.hqx .hqc'))__h=performance.now();if(__h&&!document.getElementById('vb-boot')){__c=performance.now();clearInterval(t)}},16);window.__slow=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__slow.push(e.duration))).observe({type:'longtask',buffered:true})})()"""
R={};add=lambda k,v:R.setdefault(k,[]).append(v)
with sync_playwright() as pw:
 for i in range(N):
  log.clear();c=pw.chromium.launch_persistent_context(tempfile.mkdtemp(),executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None,viewport={'width':390,'height':844},is_mobile=True,has_touch=True);p=c.pages[0];p.set_default_timeout(120000);c.add_init_script(W);cd=c.new_cdp_session(p);cd.send('Emulation.setCPUThrottlingRate',{'rate':4});t0=time.time();p.goto(URL,wait_until='commit')
  while not p.evaluate('window.__c||0'):
   if time.time()-t0>120: raise SystemExit('FAILED: Home not there within 2 minutes')
   p.wait_for_timeout(50)
  h,k=p.evaluate('[__h,__c]');add('Home there',h);add('Home clear',k);add('KB until then',sum(x[3] for x in log if x[1]<t0+k/1000)/1024)
  for a,go,ok in [('Bible, right after','read',".rinf .verse[data-v='5']"),('Search, right after','search','.srtop input'),('Library, right after','library','.xtools')]:
   add(a,p.evaluate("([t,s])=>new Promise(r=>{const a=performance.now();__vbApp.goTab(t);const g=()=>[...document.querySelectorAll(s)].some(e=>e.offsetParent)?r(performance.now()-a):requestAnimationFrame(g);g()})",[go,ok]));p.wait_for_timeout(1200)
  if i==0: first=[(round((b-t0)*1000),u,n>>10) for a,b,u,n in sorted(log,key=lambda x:x[1])][:45]
  t=time.time()
  while time.time()-t<150 and not p.evaluate("localStorage.getItem('verbo-offready')==='1'"): p.wait_for_timeout(500)
  if not p.evaluate("localStorage.getItem('verbo-offready')==='1'"): raise SystemExit('FAILED: not ready offline within 150 s')
  add('Ready offline, s',time.time()-t0);add('MB in all',sum(x[3] for x in log)/1048576);D={};[D.setdefault(x[2],[]).append(x[3]) for x in log];add('KB asked for twice',sum(sum(v[1:]) for v in D.values())/1024);tw=sorted(((sum(v[1:])>>10,k) for k,v in D.items() if len(v)>1),reverse=True)[:12];c.close()
print(f'{APP.name}: first visit, {MBIT:g} Mbit, {LAG*1000:.0f} ms');[print(f'{k:24}{st.median(v):.0f}   ({min(v):.0f} to {max(v):.0f})') for k,v in R.items()]
if os.environ.get('LIST'): print(first);print('twice',tw)
srv.shutdown()
