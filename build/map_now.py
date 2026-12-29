#!/usr/bin/env python3
"""Build data/map/now.json, the map's Now view.

Sources (download them first, then pass their paths):
  Natural Earth 10m admin 0 countries, boundary lines (land) and populated places (simple), public domain
  OpenBible.info Bible Geocoding ancient.jsonl, CC BY 4.0 (modern site names)
  Theographic places.json (links each fact.json place to its OpenBible id), CC BY-SA 4.0

usage: build/map_now.py COUNTRIES.geojson BOUNDARIES.geojson PLACES.geojson ancient.jsonl theographic-places.json
"""
import json, math, re, sys

R = 'data/'
LON0, LON1, LAT0, LAT1 = -12, 66, 8, 50          # everything the app's maps can show
CORE = (33.0, 37.6, 29.0, 34.6)                     # Israel, West Bank, Jordan, Lebanon: finer lines

def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1e-12
    i0, dm = 0, -1
    for i in range(1, len(pts) - 1):
        p = pts[i]; d = abs(dy * (p[0] - a[0]) - dx * (p[1] - a[1])) / L
        if d > dm: i0, dm = i, d
    if dm <= tol: return [a, b]
    return dp(pts[:i0 + 1], tol)[:-1] + dp(pts[i0:], tol)

def core(pts): return any(CORE[0] <= p[0] <= CORE[1] and CORE[2] <= p[1] <= CORE[3] for p in pts)
def hit(pts): xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; return not (max(xs) < LON0 or min(xs) > LON1 or max(ys) < LAT0 or min(ys) > LAT1)
def clamp(p): return [min(max(p[0], LON0 - 1), LON1 + 1), min(max(p[1], LAT0 - 1), LAT1 + 1)]
def q(pts): return [[round(p[0], 3), round(p[1], 3)] for p in pts]
def line(pts, ring):
    tol = 0.004 if core(pts) else 0.03
    c = [clamp(p) for p in pts]
    if ring and len(c) > 3: m = len(c) // 2; c = dp(c[:m + 1], tol)[:-1] + dp(c[m:], tol)
    else: c = dp(c, tol)
    s = q(c)
    out = [s[0]]
    for p in s[1:]:
        if p != out[-1]: out.append(p)
    return out if len(out) >= (4 if ring else 2) else None

cn, bd, pp, anc, theo = sys.argv[1:6]
C = json.load(open(cn)); out = {'c': [], 'b': [], 't': [], 'm': {}, 'a': []}
for f in C['features']:
    a3 = f['properties'].get('ADM0_A3'); g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    rings = []
    for poly in polys:
        if not hit(poly[0]): continue
        r = line(poly[0], True)
        if not r: continue
        rings.append(r)
        for h in poly[1:]:
            h2 = line(h, True)
            if h2: rings.append(h2)
    if rings: out['c'].append([a3, rings])
B = json.load(open(bd))
for f in B['features']:
    g = f['geometry']; ls = g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]
    for l in ls:
        if hit(l):
            r = line(l, False)
            if r: out['b'].append(r)
P = json.load(open(pp))
towns = []
for f in P['features']:
    lo, la = f['geometry']['coordinates']; r = f['properties'].get('scalerank', 10)
    if LON0 <= lo <= LON1 and LAT0 <= la <= LAT1 and r <= 8: towns.append([f['properties']['name'], round(la, 4), round(lo, 4), r])
towns.sort(key=lambda t: t[3]); out['t'] = towns
A = {}
for l in open(anc):
    d = json.loads(l); A[d['id']] = d
F = json.load(open(R + 'fact.json')); TP = json.load(open(theo))
assert len(TP) == len(F['pl'])
for i, row in enumerate(F['pl']):
    ob = TP[i]['fields'].get('openBibleUri', '').rsplit('/', 1)[-1]; d = A.get(ob)
    if not d or not d.get('identifications'): continue
    m = re.sub(r'<[^>]+>', '', d['identifications'][0].get('description', '')).strip()
    if not m or not m[0].isupper() or m.lower() == row[0].split(' (')[0].lower() or len(m) > 60 or re.search(r'\d', m): continue
    near = ''
    try:
        la, lo = float(row[5]), float(row[6]); K = math.cos(math.radians(la)); best = 9.0
        for t in towns:
            dk = math.hypot((t[1] - la) * 111, (t[2] - lo) * 111 * K)
            if dk < best and t[0].lower() not in m.lower(): best, near = dk, t[0]
    except ValueError: pass
    out['m'][str(i)] = [m, near] if near else [m]
# geographic area names (not claims about sovereignty): Natural Earth de facto lines
out['a'] = [['LEBANON', 33.75, 35.85], ['SYRIA', 33.0, 36.6], ['ISRAEL', 30.9, 34.8], ['JORDAN', 31.3, 36.2], ['WEST BANK', 31.95, 35.25], ['GAZA', 31.42, 34.38], ['EGYPT', 29.6, 32.2], ['SAUDI ARABIA', 28.3, 37.6], ['IRAQ', 33.2, 43.6], ['TURKEY', 38.8, 34.5], ['CYPRUS', 35.05, 33.2], ['IRAN', 32.5, 53.0], ['GREECE', 39.4, 22.0], ['ITALY', 42.5, 12.8]]
json.dump(out, open(R + 'map/now.json', 'w'), separators=(',', ':'))
print('countries', len(out['c']), 'borders', len(out['b']), 'towns', len(out['t']), 'modern', len(out['m']))
