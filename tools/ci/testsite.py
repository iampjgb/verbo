"""What every browser test shares: the app on a local address, the test browser, and the errors all pages collect."""
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import json
import os
import time
from playwright.sync_api import Error, Page, TimeoutError

# Serve the real application at its production subpath, with an ephemeral
# loopback-only port; no external services or test user accounts.
ROOT = Path(os.environ.get('VERBO_TEST_REFERENCE') or Path(__file__).resolve().parents[2]).resolve()
if not (ROOT / 'app.js').is_file() or not (ROOT / 'index.html').is_file():
    raise RuntimeError(f'Invalid V3 test reference: {ROOT}')
SWAP = {}  # file name: how to change it before it is given out (a site that is only half updated)
class QuietHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        n = self.path.split('?')[0].split('/')[-1] or 'index.html'
        if n not in SWAP: return super().do_GET()
        b = SWAP[n]((ROOT / n).read_text(encoding='utf-8')).encode()
        self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8' if n.endswith('.html') else 'text/javascript; charset=utf-8')
        self.send_header('Cache-Control', 'no-cache'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b)

    def log_message(self, *_args):
        pass

site = TemporaryDirectory()
(Path(site.name) / 'v3').symlink_to(ROOT, target_is_directory=True)
server = ThreadingHTTPServer(('127.0.0.1', 0), partial(QuietHandler, directory=site.name))
Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/v3/'
FIXED_DATE = datetime(2026, 12, 21, 8, tzinfo=timezone.utc)
page_errors=[]
csp_hits=[]
# Playwright's own wait_for_function runs its text through eval inside the page, which the app's content security policy
# stops (v350). This one asks again from outside, in the same way as evaluate, until the answer is yes.
def _wait_for_function(self,expression,*,arg=None,timeout=None,polling=None):
 end=time.monotonic()+(12000 if timeout is None else timeout)/1000
 while True:
  try:
   h=self.evaluate_handle(expression,arg);ok=h.evaluate('x=>!!x');h.dispose() # yes or no as JavaScript sees it: an empty list counts as yes
   if ok:return
  except Error as e:
   if not any(k in str(e) for k in('Execution context was destroyed','Cannot find context','navigation')):raise
  if time.monotonic()>end:raise TimeoutError(f'Page.wait_for_function: Timeout exceeded: {expression[:200]}')
  self.wait_for_timeout(40)
Page.wait_for_function=_wait_for_function
# The trial slides a page, a drawer or the part under a row of choices after a tap (html[data-mv] while it moves). A test goes on
# once that is done, as a finger would: what was there before is still on the page while it moves. feel.py measures the movement
# itself and sets VERBO_TEST_MOTION=1. The live app never sets data-mv, so its tests don't wait.
if not os.environ.get('VERBO_TEST_MOTION'):
 from playwright.sync_api import Locator
 _click=Locator.click
 def _calm_click(self,*a,**k):
  r=_click(self,*a,**k)
  try:
   if self.page.evaluate('!!document.documentElement.dataset.mv'): self.page.wait_for_function('!document.documentElement.dataset.mv',timeout=3000)
  except Exception: pass
  return r
 Locator.click=_calm_click
 _back=Page.go_back
 def _calm_back(self,*a,**k):
  r=_back(self,*a,**k)
  try:
   self.wait_for_timeout(60)
   if self.evaluate('!!document.documentElement.dataset.mv'): self.wait_for_function('!document.documentElement.dataset.mv',timeout=3000)
  except Exception: pass
  return r
 Page.go_back=_calm_back
 # Escape steps back like Back does, and the page that comes back slides too
 from playwright.sync_api import Keyboard
 _press=Keyboard.press
 def _calm_press(self,key,*a,**k):
  r=_press(self,key,*a,**k)
  if key=='Escape':
   pg=getattr(self,'_verbo_page',None)
   try:
    if pg:
     pg.wait_for_timeout(60)
     if pg.evaluate('!!document.documentElement.dataset.mv'): pg.wait_for_function('!document.documentElement.dataset.mv',timeout=3000)
   except Exception: pass
  return r
 Keyboard.press=_calm_press
 _kb=Page.keyboard.fget
 def _kb_of(self): k=_kb(self); k._verbo_page=self; return k
 Page.keyboard=property(_kb_of)
 # the trial's start picture lies over everything until the first page is up: a test starts once it has gone, as a finger would
 _goto,_reload=Page.goto,Page.reload
 def _up(self):
  try:
   if 'trial.html' in self.url: self.wait_for_function("!document.getElementById('boot') || document.getElementById('boot').className === 'out'",timeout=4000)
  except Exception: pass
 def _calm_goto(self,*a,**k): r=_goto(self,*a,**k); _up(self); return r
 def _calm_reload(self,*a,**k): r=_reload(self,*a,**k); _up(self); return r
 Page.goto=_calm_goto; Page.reload=_calm_reload
# VERBO_TEST_ENGINE=webkit runs the same tests in Safari's engine. Each test gets a browser of its own with a real profile, because a private window there can't keep files
WEBKIT=os.environ.get('VERBO_TEST_ENGINE')=='webkit'
# what that engine reports when a page closes while something is still being read: it says nothing about the app
def noise(e): return WEBKIT and any(k in str(e) for k in('due to access control checks','Context is stopped','ResizeObserver loop'))
# the engine on Linux can't make touches; an iPhone can
TOUCH="try{new Touch({identifier:1,target:document})}catch(e){window.Touch=function(o){Object.assign(this,o)};window.TouchEvent=function(t,o){const e=new Event(t,o);for(const k of['touches','targetTouches','changedTouches'])e[k]=(o&&o[k])||[];return e}}"
class Safari:
 def __init__(self,pw): self.pw=pw;self.dirs=[]
 def new_context(self,**k):
  k.pop('permissions',None);st=k.pop('storage_state',None);d=TemporaryDirectory(ignore_cleanup_errors=True);self.dirs.append(d);c=self.pw.webkit.launch_persistent_context(d.name,**k);c.add_init_script(TOUCH)
  if st: c.add_init_script("if(!localStorage.length)for(const o of "+json.dumps(st['origins'])+")if(o.origin===location.origin)o.localStorage.forEach(x=>localStorage.setItem(x.name,x.value))")
  c.on('console',lambda m:csp_hits.append(m.text[:300]) if 'Content Security Policy' in m.text else None);return c
 def close(self): [d.cleanup() for d in self.dirs]
def launch(pw):
 if WEBKIT: return Safari(pw)
 b=pw.chromium.launch(executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None,args=os.environ.get('VERBO_TEST_ARGS','').split())
 # Every page in this run reports anything the content security policy stops: the app's own work must never be stopped.
 _ctx=b.new_context
 def _new_context(*a,**k):
   c=_ctx(*a,**k);c.on('console',lambda m:csp_hits.append(m.text[:300]) if 'Content Security Policy' in m.text else None);return c
 b.new_context=_new_context
 return b
def finish(b):
 left=[e for e in page_errors if not noise(e)]
 assert not left, left
 assert not csp_hits, csp_hits[:5]
 b.close();server.shutdown();site.cleanup()
