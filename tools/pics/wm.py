import urllib.request,urllib.error,time
UA='VerboBible/1.0 (https://github.com/iampjgb/verbo; educational)'
def get(u,raw=False):
    # one request at a time; when the site says to wait, wait as long as it says
    while True:
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=40).read(); time.sleep(8); return b if raw else b.decode()
        except urllib.error.HTTPError as e:
            if e.code!=429 and e.code<500: raise
            r=int(e.headers.get('retry-after') or 60); print('wait',r,flush=True); time.sleep(r+5)
