"""One part of smoke.py, so GitHub can run it in parts side by side: python tools/ci/smoke_part.py 1/3
A line '# == part N' in smoke.py starts a stretch of tests that belongs to part N. Every test must sit under one of them, and starts with a page of its own.
A helper written in another part (a function, a small book, a backup) is brought along by itself. With --check it only checks that every part is complete.
smoke.py alone still runs everything."""
import ast,builtins,os,re,sys
from pathlib import Path
HERE=Path(__file__).resolve().parent;SRC=(HERE/'smoke.py').read_text(encoding='utf-8')
# In Safari's engine (VERBO_TEST_ENGINE=webkit) the few tests between '# chrome only' lines are left out; the lines stay empty, so line numbers keep fitting. safari.py tests being offline there
if os.environ.get('VERBO_TEST_ENGINE')=='webkit': SRC=re.sub(r'(?ms)^ # chrome only: .*?^ # chrome only ends$',lambda m:'\n'*m[0].count('\n'),SRC)
def loads(n):
 """names this statement needs, in the order it needs them; what a function needs counts as soon as it is written"""
 return [x.id for x in ast.walk(n) if isinstance(x,ast.Name) and isinstance(x.ctx,ast.Load)]
def local(n):
 return {x.arg for x in ast.walk(n) if isinstance(x,ast.arg)}|{y.id for x in ast.walk(n) if isinstance(x,(ast.comprehension,ast.For)) for y in ast.walk(x.target) if isinstance(y,ast.Name)}|({y.id for x in ast.walk(n) if isinstance(x,ast.FunctionDef) for y in ast.walk(x) if isinstance(y,ast.Name) and isinstance(y.ctx,ast.Store)})
def stores(n):
 if isinstance(n,ast.FunctionDef): return {n.name}
 return {x.id for x in ast.walk(n) if isinstance(x,ast.Name) and isinstance(x.ctx,ast.Store)}
PAGE={'p','c','c2','b','q','p2','page'}
def helper(n):
 """may be brought along: it only writes something down and does not touch a page"""
 if isinstance(n,ast.FunctionDef): return True
 if not isinstance(n,ast.Assign): return False
 v=n.value
 if isinstance(v,ast.Lambda): return True
 return not (set(loads(v))-{x for l in ast.walk(v) if isinstance(l,ast.Lambda) for x in loads(l)})&PAGE
def build(part):
 tree=ast.parse(SRC);w=next(n for n in tree.body if isinstance(n,ast.With));marks=[(i+1,int(m[1])) for i,l in enumerate(SRC.split('\n')) if (m:=re.match(r' # == part (\d+)\b',l))]
 of=lambda line:next((k for at,k in reversed(marks) if at<line),0)
 top={x for n in tree.body if n is not w for x in stores(n)|{a.asname or a.name.split('.')[0] for a in getattr(n,'names',[])}}|set(dir(builtins))
 body=w.body;keep=set(i for i,n in enumerate(body) if of(n.lineno) in (0,part));bad=[]
 while True:
  known=set(top)|{'pw'};add=None
  for i in sorted(keep):
   n=body[i]
   for x in loads(n):
    if x in known or x in local(n) or x in stores(n): continue
    j=next((j for j in range(i-1,-1,-1) if x in stores(body[j])),None)
    if j is None or j in keep or not helper(body[j]): bad.append((n.lineno,x));known.add(x);continue
    add=j;break
   if add is not None: break
   known|=stores(n)
  if add is None: break
  keep.add(add);bad=[]
 w.body=[body[i] for i in sorted(keep)]
 return tree,bad,max((k for _,k in marks),default=0),[i for i in range(len(body)) if of(body[i].lineno)==part]
if __name__=='__main__':
 if '--check' in sys.argv:
  n=build(1)[2];assert n,'smoke.py has no parts'
  for k in range(1,n+1):
   bad=build(k)[1];assert not bad,f'Part {k} of smoke.py needs something from another part (line, name): {bad}'
  print(f'PASS: smoke.py runs in {n} parts');sys.exit()
 k,n=map(int,sys.argv[1].split('/'));tree,bad,have,_=build(k);assert have==n,(have,n);assert not bad,bad
 sys.argv=['smoke.py','--without-drawers'];sys.path.insert(0,str(HERE));exec(compile(tree,str(HERE/'smoke.py'),'exec'),{'__name__':'__main__','__file__':str(HERE/'smoke.py')})
