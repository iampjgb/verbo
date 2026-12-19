"""Verse start times for the BSB audio (openbible.com/audio/hays), one file per book.

Word timings come from github.com/BSB-publishing/bsb-align (MIT), output/{CODE}/{CODE}_{NNN}_words.json.
Their verse keys and text can differ from data/bsb, so the words are matched to data/bsb by sequence,
and verses with no matched word get a time by spreading the gap between their neighbours.
Output: data/audio/{i}.json = {"chapter": [start of verse 1 in tenths of a second, ...]}.
Usage: python3 -I build/audio_times.py /path/to/bsb-align data/bsb data/audio
"""
import json, os, re, sys, difflib
CODES = "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV".split()
norm = lambda w: re.sub(r"[^a-z0-9]", "", w.lower())
def chapter(al, verses):
    aw = [(norm(w['text']), w['start']) for v in sorted(al['verses'], key=int) for w in al['verses'][v] if norm(w['text'])]
    bw, bv = [], []
    for i, t in enumerate(verses):
        for w in re.split(r"[\s\u2014\u2013-]+", t):
            if norm(w): bw.append(norm(w)); bv.append(i)
    if not aw or not bw: return None, 0
    T = [None] * len(bw); m = 0
    for a, b, n in difflib.SequenceMatcher(None, [x[0] for x in aw], bw, autojunk=False).get_matching_blocks():
        if n >= 2:
            for k in range(n): T[b + k] = aw[a + k][1]; m += 1
    known = [i for i, t in enumerate(T) if t is not None]
    if not known: return None, 0
    end = max(x[1] for x in aw)
    for i in range(len(T)):
        if T[i] is None:
            lo = max([k for k in known if k < i], default=None); hi = min([k for k in known if k > i], default=None)
            if lo is None: T[i] = max(0, T[hi] - 0.35 * (hi - i))
            elif hi is None: T[i] = min(end, T[lo] + 0.35 * (i - lo))
            else: T[i] = T[lo] + (T[hi] - T[lo]) * (i - lo) / (hi - lo)
    out = []
    for v in range(len(verses)):
        j = bv.index(v) if v in bv else None
        out.append(int(round(T[j] * 10)) if j is not None else (out[-1] if out else 0))
    for i in range(1, len(out)):
        if out[i] < out[i - 1]: out[i] = out[i - 1]
    return out, m / len(bw)
def main(al_dir, bsb_dir, out_dir):
    os.makedirs(out_dir, exist_ok=True); low = []; tot = good = 0
    for i, code in enumerate(CODES):
        bk = json.load(open(os.path.join(bsb_dir, f'{i}.json'))); res = {}
        for ch, verses in bk.items():
            p = os.path.join(al_dir, 'output', code, f'{code}_{int(ch):03d}_words.json')
            if not os.path.exists(p): continue
            t, q = chapter(json.load(open(p)), verses); tot += 1
            if t is None: continue
            res[ch] = t; good += 1
            if q < 0.8: low.append(f'{code} {ch} {q:.2f}')
        json.dump(res, open(os.path.join(out_dir, f'{i}.json'), 'w'), separators=(',', ':'))
    print('chapters', tot, 'timed', good, 'below 80% matched', len(low)); print('\n'.join(low[:40]))
if __name__ == '__main__': main(*sys.argv[1:4])
