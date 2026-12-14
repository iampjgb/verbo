# Finds the pauses in each narrated chapter, so verse start times can be worked out from them.
# Usage: python3 gaps.py <narrator> <first book 1-66> <last book> <out.json>
import json, os, re, subprocess, sys, time, concurrent.futures as cf
NARR = {'souer': ('souer', ''), 'hays': ('hays', '_H'), 'gilbert': ('gilbert', '_G')}
CODES = ['Gen','Exo','Lev','Num','Deu','Jos','Jdg','Rut','1Sa','2Sa','1Ki','2Ki','1Ch','2Ch','Ezr','Neh','Est','Job','Psa','Pro','Ecc','Sng','Isa','Jer','Lam','Ezk','Dan','Hos','Jol','Amo','Oba','Jon','Mic','Nam','Hab','Zep','Hag','Zec','Mal','Mat','Mrk','Luk','Jhn','Act','Rom','1Co','2Co','Gal','Eph','Php','Col','1Th','2Th','1Ti','2Ti','Tts','Phm','Heb','Jas','1Pe','2Pe','1Jn','2Jn','3Jn','Jud','Rev']
def url(n, b, c):
    d, s = NARR[n]; return 'https://openbible.com/audio/%s/BSB_%02d_%s_%03d%s.mp3' % (d, b + 1, CODES[b], c, s)
def gaps(n, b, c):
    f = '/tmp/a/%s_%d_%d.mp3' % (n, b, c)
    for tr in range(4):
        r = subprocess.run(['curl', '-sfL', '--retry', '3', '-o', f, url(n, b, c)])
        if r.returncode == 0 and os.path.exists(f) and os.path.getsize(f) > 1000: break
        time.sleep(3 * (tr + 1))
    else: return None
    p = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'silencedetect=noise=-40dB:d=0.15', '-f', 'null', '-'], capture_output=True, text=True).stderr
    os.remove(f)
    m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', p); dur = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])
    st = [float(x) for x in re.findall(r'silence_start: ([-\d.e]+)', p)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', p)]
    return {'d': round(dur, 2), 'g': [[round(max(0, a), 2), round(e, 2)] for a, e in zip(st, en)]}
if __name__ == '__main__':
    n, b0, b1, out = sys.argv[1], int(sys.argv[2]) - 1, int(sys.argv[3]) - 1, sys.argv[4]
    os.makedirs('/tmp/a', exist_ok=True)
    bsb = json.load(open('b/baf6ac7c375d6e5ac223fcd237efb379.json'))['b']
    jobs = [(b, c) for b in range(b0, b1 + 1) for c in range(1, len(bsb[b]) + 1)]
    res = {}
    with cf.ThreadPoolExecutor(4) as ex:
        for (b, c), r in zip(jobs, ex.map(lambda j: gaps(n, *j), jobs)):
            if r: res['%d:%d' % (b, c)] = r
            else: print('missing', b, c, flush=True)
    json.dump(res, open(out, 'w'), separators=(',', ':')); print('done', len(res), 'of', len(jobs))
