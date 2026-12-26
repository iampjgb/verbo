import json,re,subprocess,sys,time,os,types
import numpy as np
from pocketsphinx import Decoder
SR=16000;DB=os.environ.get('VERBO','.')+'/data/'
ONES='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();TENS='zero ten twenty thirty forty fifty sixty seventy eighty ninety'.split()
def num(n):
    if n<20:return ONES[n]
    if n<100:return TENS[n//10]+(' '+ONES[n%10] if n%10 else '')
    if n<1000:return ONES[n//100]+' hundred'+(' '+num(n%100) if n%100 else '')
    return num(n//1000)+' thousand'+(' '+num(n%1000) if n%1000 else '')
def words(t):
    t=re.sub(r'(\d),(\d{3})',r'\1\2',t.replace('’',"'").replace('‘',"'"));t=re.sub(r'\d+',lambda m:' '+num(int(m.group()))+' ',t.lower())
    return [w for w in (x.strip("'") for x in re.sub(r"[^a-z' ]",' ',t).split()) if w]
_g=None;PRON={}
def g2p(w):
    global _g
    if _g is None:
        for m in ('nltk','nltk.corpus','nltk.tokenize','inflect','distance'): sys.modules[m]=types.ModuleType(m)
        sys.modules['nltk'].pos_tag=None;sys.modules['nltk'].data=types.SimpleNamespace(find=lambda *a:1);sys.modules['nltk'].download=lambda *a:0
        sys.modules['nltk.corpus'].cmudict=None;sys.modules['nltk.tokenize'].TweetTokenizer=lambda:types.SimpleNamespace(tokenize=None);sys.modules['inflect'].engine=lambda:None
        from g2p_en.g2p import G2p
        _g=object.__new__(G2p);_g.graphemes=["<pad>","<unk>","</s>"]+list("abcdefghijklmnopqrstuvwxyz")
        import g2p_en.g2p as gm
        src=open(gm.__file__).read();_g.phonemes=eval(re.search(r'phonemes = (\[.*?\]\s*(?:\+\s*\[.*?\])?)',src,re.S).group(1));_g.g2idx={g:i for i,g in enumerate(_g.graphemes)};_g.idx2g=dict(enumerate(_g.graphemes));_g.p2idx={p:i for i,p in enumerate(_g.phonemes)};_g.idx2p=dict(enumerate(_g.phonemes));_g.load_variables()
    if w not in PRON: PRON[w]=' '.join(re.sub(r'\d','',p) for p in _g.predict(w.replace("'",'')))
    return PRON[w]
def load(p):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout,np.int16)
class Al:
    def __init__(s,**k): s.k=k;s.d=Decoder(lm=None,samprate=SR,loglevel='FATAL',**k)
    def run(s,x,W,t0=0.):
        d=s.d
        for w in set(W):
            if d.lookup_word(w) is None: d.add_word(w,g2p(w),True)
        d.set_align_text(' '.join(W));d.start_utt();d.process_raw(x.tobytes(),full_utt=True);d.end_utt()
        if d.hyp() is None: return None
        r=[(q.word,t0+q.start_frame/100,t0+(q.end_frame+1)/100) for q in d.seg() if not q.word.startswith('<')and not q.word.startswith('[')]
        return r if len(r)==len(W) else None
if __name__=='__main__':
    print([(w,g2p(w)) for w in ('zipporah','oholibamah','rephan','tambourines')])
    vs=json.load(open(DB+'bsb/39.json'))['7'];stored=json.load(open(DB+'audio/39.json'))['7'];V=[words(v) for v in vs]
    for f in ('/tmp/BSB_40_Mat_007_H.mp3','/tmp/BSB_40_Mat_007.mp3','/tmp/BSB_40_Mat_007_G.mp3'):
        x=load(f);W=words('matthew chapter seven')+sum(V,[])
        for k in ({},{'beam':1e-80,'wbeam':1e-60,'pbeam':1e-80}):
            t=time.time();r=Al(**k).run(x,W);print(f,k,'seconds',round(time.time()-t,1),'ok',r is not None)
            if r: break
        if r:
            i=3;S=[]
            for v in V: S.append(round(r[i][1],1));i+=len(v)
            print(S,[q for q in r[:5]]);print([s/10 for s in stored]) if f.endswith('_H.mp3') else 0
