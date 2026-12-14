# Matches the pauses that gaps.py measured in each narrated chapter to the BSB verses,
# and writes one timing file per narrator: {"book:chapter": [length, start of verse 1, verse 2, ...]}
# in hundredths of a second (book counted from 0). Usage: align.py <gaps dir> <out dir>
# Checked against the published word-level alignment of the Hays recordings
# (github.com/BSB-publishing/bsb-align): 89% of verse starts within 1 second, median 0.12 s.
import json, math, re, sys
import os
V = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'b') + '/'
B = json.load(open(V+'baf6ac7c375d6e5ac223fcd237efb379.json'))['b']
H = json.load(open(V+'572ea86ad1090c18c36ea64da5c51c5b.json'))
NAMES = ["Genesis","Exodus","Leviticus","Numbers","Deuteronomy","Joshua","Judges","Ruth","1 Samuel","2 Samuel","1 Kings","2 Kings","1 Chronicles","2 Chronicles","Ezra","Nehemiah","Esther","Job","Psalm","Proverbs","Ecclesiastes","Song of Solomon","Isaiah","Jeremiah","Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos","Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah","Haggai","Zechariah","Malachi","Matthew","Mark","Luke","John","Acts","Romans","1 Corinthians","2 Corinthians","Galatians","Ephesians","Philippians","Colossians","1 Thessalonians","2 Thessalonians","1 Timothy","2 Timothy","Titus","Philemon","Hebrews","James","1 Peter","2 Peter","1 John","2 John","3 John","Jude","Revelation"]
PK, WK, CK = 4, 0, 3
def clen(s):
    s = re.sub(r'<[^>]*>', '', s)
    return len(re.sub(r'[^A-Za-z0-9]', '', s)) + PK*len(re.findall(r'[,;:.!?—]', s)) + WK*len(s.split()) + CK

def units(b, c, heads=True):
    vs = B[b][c-1]
    hd = {}
    if heads:
        for x in H.get(f'{b}:{c}', []): hd.setdefault(x[0], []).append(x[2])
    U = [('intro', clen(NAMES[b] + ' chapter ' + str(c)), None)]
    for i, t in enumerate(vs):
        if len(re.sub(r'<[^>]*>', '', t).strip()) < 2: continue
        for h in hd.get(i+1, []): U.append(('head', clen(h) + 6, None))
        U.append(('v', clen(t), i+1))
    return U

BW = 0.3
CAP = 1.2
def merge(g):
    out=[]
    for x in g:
        if out and x[0]-out[-1][1] < MG: out[-1]=[out[-1][0], x[1]]
        else: out.append(list(x))
    return out
MG=0.12
def align(d, g, U):
    g = merge(g)
    # speech start / end
    s0 = g[0][1] if g and g[0][0] <= 0.05 else 0.0
    e0 = g[-1][0] if g and g[-1][1] >= d - 0.05 else d
    inner = [x for x in g if x[0] > s0 + 0.01 and x[1] < e0 - 0.01]
    C = [s0] + [x[1] for x in inner]           # candidate unit starts
    W = [0.0] + [x[1]-x[0] for x in inner]     # gap length before each candidate
    n, m = len(U), len(C)
    if m < n: return None
    tot = sum(u[1] for u in U); rate = (e0 - s0 - sum(W[1:])*0.5) / tot
    # dp[i][j]: unit i starts at candidate j
    INF = 1e18
    cum = [0]
    for u in U: cum.append(cum[-1]+u[1])
    dp = [dict() for _ in range(n)]
    dp[0][0] = (0.0, -1)
    for i in range(n):
        if not dp[i]: return None
        exp = U[i][1]*rate
        wgt = 0.5 if U[i][0] == 'intro' else 1.0
        last = (i == n-1)
        nxt = {}
        for j, (cst, _) in dp[i].items():
            if last:
                act = e0 - C[j]
                cc = cst + wgt*math.log(max(act,0.05)/exp)**2
                nxt[('end', j)] = cc
                continue
            # next unit start k > j
            for k in range(j+1, m):
                act = C[k] - C[j] - W[k]
                if act > exp*3.5 + 2: break
                if act < exp*0.3 - 0.3: continue
                # remaining feasibility
                if m - k < n - i - 1: break
                bonus = BW*min(W[k], CAP)
                cc = cst + wgt*math.log(max(act,0.05)/exp)**2 - bonus
                o = dp[i+1].get(k)
                if o is None or cc < o[0]: dp[i+1][k] = (cc, j)
        if last:
            if not nxt: return None
            (_, j), best = min(nxt.items(), key=lambda kv: kv[1])
            path = [j]
            for ii in range(n-1, 0, -1):
                j = dp[ii][j][1]; path.append(j)
            path.reverse()
            return best, [C[p] for p in path], rate
    return None

def chapter(gd, b, c, heads=True):
    k = f'{b}:{c}'
    if k not in gd: return None
    U = units(b, c, heads)
    r = align(gd[k]['d'], gd[k]['g'], U)
    if not r: return None
    cost, st, rate = r
    vs = [(U[i][2], round(st[i], 2)) for i in range(len(U)) if U[i][0] == 'v']
    return cost, vs, rate


if __name__ == '__main__':
    import sys, hashlib
    gdir, odir = sys.argv[1], sys.argv[2]
    for narr in ['souer', 'hays', 'gilbert']:
        gd = {}
        for p in (1, 18, 40): gd.update(json.load(open(f'{gdir}/gaps-{narr}-{p}.json')))
        res = {}
        for k in gd:
            b, c = map(int, k.split(':'))
            r = chapter(gd, b, c, False)
            if not r: continue
            st = dict(r[1]); n = len(B[b][c-1]); arr = [None]*n; nxt = None
            for v in range(n, 0, -1):
                if v in st: nxt = st[v]
                arr[v-1] = round((st.get(v, nxt if nxt is not None else gd[k]['d']))*100)
            res[k] = [round(gd[k]['d']*100)] + arr
        s = json.dumps(res, separators=(',', ':'))
        h = hashlib.md5(s.encode()).hexdigest()
        open(f'{odir}/{h}.json', 'w').write(s)
        print(narr, h, len(res), 'chapters')
