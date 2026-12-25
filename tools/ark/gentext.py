# Writes src/genesis.js: the verses of Genesis 5:32 to 9:17 from Verbo's own Berean Standard Bible
import json,sys
b=json.load(open(sys.argv[1]));o=[]
for c,x,y in((5,32,32),(6,5,22),(7,1,24),(8,1,22),(9,1,17)):
    for i in range(x,y+1): o.append(f"  '{c}:{i}': {json.dumps(b[str(c)][i-1],ensure_ascii=False)},")
open(sys.argv[2],'w').write("// Berean Standard Bible (public domain), copied by gentext.py from Verbo's own text. Don't edit by hand.\nexport const GEN = {\n"+'\n'.join(o)+"\n}\n// every verse from a to b, in one chapter: '6:5', '6:8'\nexport const range = (a, b) => { const [c, x] = a.split(':').map(Number), y = b ? +b.split(':')[1] : x; return Array.from({ length: y - x + 1 }, (q, i) => c + ':' + (x + i)) }\n")
