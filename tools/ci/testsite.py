"""What every browser test shares: the app on a local address, the test browser, and the errors all pages collect."""
from datetime import datetime, timezone
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
import os
import time
from playwright.sync_api import Error, Page, TimeoutError

# Serve the real application at its production subpath, with an ephemeral
# loopback-only port; no external services or test user accounts.
ROOT = Path(__file__).resolve().parents[2]
class QuietHandler(SimpleHTTPRequestHandler):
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
def launch(pw):
 b=pw.chromium.launch(executable_path=os.environ.get('VERBO_TEST_CHROMIUM') or None)
 # Every page in this run reports anything the content security policy stops: the app's own work must never be stopped.
 _ctx=b.new_context
 def _new_context(*a,**k):
   c=_ctx(*a,**k);c.on('console',lambda m:csp_hits.append(m.text[:300]) if 'Content Security Policy' in m.text else None);return c
 b.new_context=_new_context
 return b
def finish(b):
 assert not page_errors, page_errors
 assert not csp_hits, csp_hits[:5]
 b.close();server.shutdown();site.cleanup()
