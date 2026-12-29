"""Makes the one sound file of the flood film: Barry Hays reads the story, Bob Souer has God's words.
python3 filmvoice.py HAYS SOUER [OUT]   (the BSB recordings of Genesis 7, public domain, from openbible.com; numpy, pocketsphinx, ffmpeg, node)
1. finds when each word is said in both recordings (pocketsphinx, told the text) and so when each caption starts -> src/film-times.js
2. asks src/film-cues.js where every piece goes, cuts the pieces in the quiet, evens out the two voices and lays them on the film's own clock
So second 60 of the file is second 60 of the film. Run it again whenever a gap in film-cues.js changes, then bundle.sh."""
import json, os, re, subprocess, sys
import numpy as np
from pocketsphinx import Decoder
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 16000; HQ = 44100; RQ = HQ / 220

def load(p, sr):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).astype(np.float64)

def level(x, sr, hop):  # dB every hop, over 25 ms
    w = int(sr * .025); c = np.concatenate([[0], np.cumsum(np.pad(x, (w // 2, w)) ** 2)]); i = np.arange(len(x) // hop) * hop
    return 10 * np.log10((c[i + w] - c[i]) / w + 1e-10)

def pauses(x, least=.10):  # [from, to] of every quiet stretch, in seconds, 5 ms steps
    h = SR // 200; L = level(x, SR, h); hi = np.percentile(L, 95); lo = np.percentile(L, 5); q = L < max(hi - 34, min(lo + 9, hi - 20))
    e = np.flatnonzero(np.diff(np.concatenate([[0], q.astype(int), [0]]))); return [(a / 200, b / 200) for a, b in zip(e[::2], e[1::2]) if (b - a) / 200 >= least]

MORE = {'noah': 'N OW AH', 'japheth': 'JH EY F EH TH', 'ham': 'HH AE M', 'shem': 'SH EH M', 'floodgates': 'F L AH D G EY T S', 'cubits': 'K Y UW B IH T S', 'inundated': 'IH N AH N D EY T IH D', 'blotted': 'B L AA T IH D', 'mountaintops': 'M AW N T AH N T AA P S', 'offspring': 'AO F S P R IH NG'}
def words(t): return re.sub(r"[^a-z' ]", ' ', t.lower().replace('’', "'").replace('150', 'one hundred and fifty')).split()

def align(x, text, t0):  # when each word is said. It finds the words of this text in this order, so a wrong or missing word shows as a failure or an odd length
    W = words(text); d = Decoder(lm=None, samprate=SR, loglevel='FATAL')
    for w in set(W):
        if d.lookup_word(w) is None: d.add_word(w, MORE[w], True)
    d.set_align_text(' '.join(W)); d.start_utt(); d.process_raw((np.clip(x / np.abs(x).max() * .9, -1, 1) * 32767).astype(np.int16).tobytes(), full_utt=True); d.end_utt()
    assert d.hyp(), 'the words don’t fit the sound'; r = [(t0 + s.start_frame / 100, t0 + (s.end_frame + 1) / 100) for s in d.seg() if not s.word.startswith('<')]; assert len(r) == len(W); return r

def cues():  # the film's plan, from the same code that the app runs
    s = "import('" + HERE + "/src/film-cues.js').then(m=>console.log(JSON.stringify({V:m.V_,B:m.BLOCKS,L:m.LONG})))"
    return json.loads(subprocess.run(['node', '-e', s], capture_output=True, text=True, check=True).stdout)

def measure(h, s):
    V = cues()['V']
    def go(x, P, a, b, vs):  # vs: the verses said between seconds a and b, each with the captions to keep
        r = align(x[int(a * SR):int(b * SR)], ' '.join(V[v].replace('|', ' ') for v in vs), a); k = 0; out = {}
        for v in vs:
            out[v] = []
            for c in V[v].split('|'): n = len(words(c)); t = r[k][0]; k += n; e = [p[1] for p in P if abs(p[1] - t) < .15]; out[v].append(round(min(e, key=lambda q: abs(q - t)) if e else t, 2)); z = r[k - 1][1]; out[v].append(round(z, 2))
        return out
    ph, ps = pauses(h), pauses(s); H = {}
    H = {**go(h, ph, 4, 47.3, '1234'), **go(h, ph, 83.2, 151.5, [str(v) for v in range(11, 19)]), **go(h, ph, 151.6, 205.4, [str(v) for v in range(19, 25)])}; S = go(s, ps, 3.9, 39.3, '1234')
    for n, q in ('Hays', H), ('Souer', S):  # caption ends that aren't the end of a verse only serve as a check
        for v, t in q.items():
            for i, c in enumerate(V[v].split('|')): print(f"  {n:6}7:{v:3}{t[2 * i]:7.2f} to {t[2 * i + 1]:7.2f}  {len(words(c)) / (t[2 * i + 1] - t[2 * i]):4.1f} words a second  {c[:40]}")
    pick = lambda q: q[::2] + q[-1:]; h_ = {v: pick(q) for v, q in H.items() if int(v) > 4}; h_ = {'1': H['1'][:2], **h_}; s_ = {v: pick(q) for v, q in S.items()}
    for q in h_, s_: f = [x for v in q.values() for x in v]; assert all(b > a for a, b in zip(f, f[1:])), 'the cues are out of order'
    J = lambda q: '{ ' + ', '.join(f'{v}: {json.dumps(t)}' for v, t in q.items()) + ' }'
    open(HERE + '/src/film-times.js', 'w').write("// made by filmvoice.py: the second each caption of Genesis 7 starts in the recording, then where the verse ends. In 7:1 Hays has only the first caption\nexport const HAYS = " + J(h_) + "\nexport const SOUER = " + J(s_) + '\n')

def loud(x):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-f', 'f32le', '-ar', str(HQ), '-ac', '1', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])

def join(hp, sp, out):
    c = cues(); R = {'N': load(hp, HQ), 'G': load(sp, HQ)}; Q = {k: level(x, HQ, 220) for k, x in R.items()}; film = np.zeros(int((c['L'] + .3) * HQ)); got = {'N': [], 'G': []}; put = []
    def quiet(k, t, a, b): i, j = int((t + a) * RQ), int((t + b) * RQ); n = i + int(np.argmin(Q[k][i:j])); return n / RQ, Q[k][n]
    for b in c['B']:
        k = b['who']; a, da = quiet(k, b['a0'], -.10, .06); z, dz = quiet(k, b['a1'], -.12, .2); x = R[k][int(a * HQ):int(z * HQ)].copy(); f, g = int(.02 * HQ), int(.05 * HQ); x[:f] *= np.linspace(0, 1, f); x[-g:] *= np.linspace(1, 0, g)
        got[k].append(x); put.append((k, b['t0'] + a - b['a0'], x)); print(f"  {'Hays ' if k == 'N' else 'Souer'} {a:7.2f} to {z:7.2f}, in the film at {b['t0']:6.2f}. Level where it is cut: {da:.0f} and {dz:.0f} dB")
    g = {k: 10 ** ((-16 - loud(np.concatenate(v))) / 20) for k, v in got.items()}; print('  gain', {k: round(20 * np.log10(v), 1) for k, v in g.items()}, 'dB')
    for k, t, x in put: i = int(t * HQ); film[i:i + len(x)] += x * g[k]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(HQ), '-ac', '1', '-i', '-', '-af', 'highpass=f=60,alimiter=limit=0.84:attack=4:release=60:level=0', '-ar', str(HQ), '-c:a', 'libmp3lame', '-b:a', '64k', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', out], input=film.astype(np.float32).tobytes(), check=True)
    y = load(out, HQ); print(f"  {out}: {os.path.getsize(out) / 1e6:.2f} MB, {len(y) / HQ:.2f} s for a film of {c['L']:.2f} s, {loud(y):.1f} LUFS, peak {20 * np.log10(np.abs(y).max()):.1f} dB")

if __name__ == '__main__':
    hp, sp = sys.argv[1:3]; measure(load(hp, SR), load(sp, SR)); join(hp, sp, sys.argv[3] if len(sys.argv) > 3 else HERE + '/../../data/ark/film1.mp3')
