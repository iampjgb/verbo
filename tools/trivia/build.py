# data/trivia.json from tools/trivia/questions.txt: each answer is checked against its verse in the Berean Standard Bible
import json,re,os,sys
from collections import Counter
H=os.path.dirname(os.path.abspath(__file__)); R=os.environ.get('V3','/home/claude/v3')+'/'
BK=re.findall(r'\["([^"]+)",\d+,"[on]t"\]',open(R+'index.html',encoding='utf8').read())[:66]; T={}
def tx(ref):
    b,c=ref.rsplit(' ',1); c,v=c.split(':'); a,*z=v.split('-'); k=BK.index(b); T.setdefault(k,json.load(open(R+f'data/bsb/{k}.json',encoding='utf8'))); L=T[k][c][int(a)-1:int(z[0]) if z else int(a)]; assert L,ref; return k,int(c),int(a),int(z[0]) if z else int(a),re.sub('<[^>]+>','',' '.join(L))
out=[];bad=[];seen=Counter()
for ln in open(H+'/questions.txt' if os.path.exists(H+'/questions.txt') else H+'/q.txt',encoding='utf8'):
    ln=ln.rstrip('\n')
    if not ln or ln[0]=='#': continue
    p=ln.split('|')
    if len(p)!=8: bad.append(('FIELDS',ln)); continue
    s,q,a,w1,w2,w3,ref,must=p; k,c,v,v2,t=tx(ref); n=lambda x:re.sub(r'[^a-z0-9 ]','',x.lower().replace('-',' ').replace('’s','')); low=n(t)
    need=must.split() if must else [w for w in a.split() if w.lower() not in('and','the','of','a','an')]
    miss=[w for w in need if n(w) not in low]
    if miss: bad.append(('VERSE',q,a,ref,miss,t[:260]))
    if len({a,w1,w2,w3})!=4: bad.append(('DUP',ln))
    seen[q]+=1
    out.append([s,q,a,w1,w2,w3,k,c,v,v2])
bad+=[('TWICE',q) for q,m in seen.items() if m>1]
json.dump({'src':'Questions written for Verbo, many adapted from unfoldingWord Translation Questions (CC BY-SA 4.0). The original work by unfoldingWord is available from unfoldingword.org/utq. This set is shared under the same licence.','q':out},open(R+'data/trivia.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    print(len(out),Counter(x[0] for x in out),len({x[6] for x in out}),'books')
    for b in bad: print(b)
