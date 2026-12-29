#!/usr/bin/env python3
"""Build data/map/terrain/: relief shading for the maps, as grey JPEGs in a plain longitude/latitude grid
(so the app places them with the same sums it uses for everything else on the map).

Source: Mapzen Terrain Tiles on AWS (terrarium PNGs), elevation from SRTM, GMTED2010 and ETOPO1 (public domain).
usage: build/map_terrain.py [cache-folder]      (needs numpy, Pillow and curl)
Writes index.json: [[file, lon0, lat1, lon1, lat0, level], ...]
"""
import math, os, sys, json, subprocess, concurrent.futures as cf
import numpy as np
from PIL import Image
C = sys.argv[1] if len(sys.argv) > 1 else '/tmp/dem'; os.makedirs(C, exist_ok=True)
OUT = 'data/map/terrain/'; os.makedirs(OUT, exist_ok=True)

def get(z, x, y):
    p = f'{C}/{z}_{x}_{y}.png'
    if not os.path.exists(p):
        for k in range(4):
            r = subprocess.run(['curl', '-sS', '-m', '60', '-o', p, f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'])
            if r.returncode == 0: break
    return p
def tile(z, x, y):
    a = np.asarray(Image.open(get(z, x, y)).convert('RGB')).astype(np.float32)
    return a[:, :, 0] * 256 + a[:, :, 1] + a[:, :, 2] / 256 - 32768
def mx(lon, z): return (lon + 180) / 360 * 2 ** z * 256
def my(lat, z): return (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * 2 ** z * 256

def grid(lon0, lat1, lon1, lat0, step, z):
    lons = np.arange(lon0, lon1, step) + step / 2; lats = lat1 - (np.arange(0, lat1 - lat0, step) + step / 2)
    tx0, tx1 = int(mx(lon0, z) // 256), int(mx(lon1, z) // 256); ty0, ty1 = int(my(lat1, z) // 256), int(my(lat0, z) // 256)
    with cf.ThreadPoolExecutor(12) as ex: list(ex.map(lambda t: get(z, *t), [(x, y) for y in range(ty0, ty1 + 1) for x in range(tx0, tx1 + 1)]))
    M = np.zeros(((ty1 - ty0 + 1) * 256, (tx1 - tx0 + 1) * 256), np.float32)
    for ty in range(ty0, ty1 + 1):
        for tx in range(tx0, tx1 + 1): M[(ty - ty0) * 256:(ty - ty0 + 1) * 256, (tx - tx0) * 256:(tx - tx0 + 1) * 256] = tile(z, tx, ty)
    PX = np.array([mx(l, z) for l in lons]) - tx0 * 256; PY = np.array([my(l, z) for l in lats]) - ty0 * 256
    X, Y = np.meshgrid(PX, PY); x0 = np.clip(np.floor(X).astype(int), 0, M.shape[1] - 2); y0 = np.clip(np.floor(Y).astype(int), 0, M.shape[0] - 2); fx = X - x0; fy = Y - y0
    E = M[y0, x0] * (1 - fx) * (1 - fy) + M[y0, x0 + 1] * fx * (1 - fy) + M[y0 + 1, x0] * (1 - fx) * fy + M[y0 + 1, x0 + 1] * fx * fy
    return E

def shade(E, lat_mid, step, exag):
    K = math.cos(math.radians(lat_mid)); dy = step * 111320; dx = dy * K
    gy, gx = np.gradient(np.maximum(E, -500), dy, dx); gx *= exag; gy *= exag
    slope = np.arctan(np.hypot(gx, gy)); aspect = np.arctan2(-gx, gy)
    a = math.radians(360 - 315 + 90); zen = math.radians(45)
    hs = np.cos(zen) * np.cos(slope) + np.sin(zen) * np.sin(slope) * np.cos(a - aspect)
    flat = math.cos(zen)
    v = np.clip(hs / flat, 0, 1.15)                 # flat ground = 1 (white, so multiply leaves the map as it is)
    v = np.minimum(v, 1.0) ** 0.9
    return (v * 255).astype(np.uint8)

idx = []
def save(img, name, b, lvl, q):
    Image.fromarray(img, 'L').save(OUT + name, quality=q, optimize=True, progressive=True); idx.append([name] + [round(x, 4) for x in b] + [lvl])

# level 0: the Bible world, ~2.7 km per pixel
b = (22.0, 42.0, 52.0, 20.0); E = grid(*b, 0.025, 7); save(shade(E, 31, 0.025, 6.0), 'r0.jpg', b, 0, 72)
# level 1: the Holy Land, ~550 m per pixel
b = (33.6, 34.2, 37.4, 29.0); E = grid(*b, 0.005, 9); save(shade(E, 31.6, 0.005, 3.0), 'r1.jpg', b, 1, 74)
# level 2: the Holy Land in 0.4-degree tiles, ~150 m per pixel
st = 0.0014; T = 0.4
for i in range(int(round((37.4 - 33.6) / T))):
    for j in range(int(round((34.2 - 29.0) / T))):
        lo0 = 33.6 + i * T; la1 = 34.2 - j * T; bb = (lo0, la1, lo0 + T, la1 - T)
        E = grid(*bb, st, 11) if False else grid(*bb, st, 10)
        img = shade(E, la1 - T / 2, st, 2.0)
        if img.min() > 235: continue                 # flat or sea: nothing to shade
        save(img, f'r2_{i}_{j}.jpg', bb, 2, 70)
json.dump(idx, open(OUT + 'index.json', 'w'), separators=(',', ':'))
tot = sum(os.path.getsize(OUT + f) for f in os.listdir(OUT))
print('files', len(idx), 'bytes', tot)
