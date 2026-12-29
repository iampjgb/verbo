"""The notebook's leather, linen and paper, drawn from nothing but numbers for Verbo: python3 tools/textures.py icons
Each tile repeats without a seam (every wave and distance wraps around the edge). They are laid over a colour, so they are grey and mostly light.
A changed tile needs a new file name: browsers keep the old one."""
import sys
import numpy as np
from PIL import Image
OUT = sys.argv[1] if len(sys.argv) > 1 else 'icons'
R = np.random.default_rng(2026)
def noise(n, lo, hi, tilt=1.0, turn=0.0):
    """soft random waves between two wavelengths; tilt over 1 stretches them, turn (radians) turns them"""
    f = np.fft.fftfreq(n) * n; x, y = np.meshgrid(f, f); u, v = x * np.cos(turn) + y * np.sin(turn), (y * np.cos(turn) - x * np.sin(turn)) / tilt
    r = np.hypot(u, v); keep = np.exp(-(r / (n / lo)) ** 2) * (1 - np.exp(-(r / (n / hi)) ** 2))
    z = np.fft.ifft2(np.fft.fft2(R.standard_normal((n, n))) * keep).real; return z / z.std()
def light(h, k):
    """light from the top left on a surface of height h"""
    return k * ((np.roll(h, 1, 1) - np.roll(h, -1, 1)) + (np.roll(h, 1, 0) - np.roll(h, -1, 0)))
def save(z, name, mean, lo):
    z = z - z.mean() + mean; Image.fromarray(np.clip(z, lo, 255).astype('uint8')).convert('RGB').save(f'{OUT}/{name}.webp', quality=82, method=6)
# leather: uneven grains with a fold between them, some finer than others
n = 512; g = 58; yy, xx = np.mgrid[0:n, 0:n]; wx, wy = xx + 2.4 * noise(n, 14, 60), yy + 2.4 * noise(n, 14, 60)
gy, gx = np.mgrid[0:g, 0:g]; pts = (np.stack([gx, gy], -1).reshape(-1, 2) + R.uniform(.08, .92, (g * g, 2))) * n / g; a = np.full((n, n), 1e9); b = a.copy()
for px, py in pts:
    dx, dy = np.abs(wx - px) % n, np.abs(wy - py) % n; d = np.hypot(np.minimum(dx, n - dx), np.minimum(dy, n - dy)); b = np.minimum(b, np.maximum(a, d)); a = np.minimum(a, d)
h = 1 - np.exp(-((b - a) / 2.3) ** 1.4); h = h + .05 * noise(n, 3, 9)
save(26 * (h - 1) + light(h, 24) + .8 * noise(n, 20, 60), 'nbk-leather2', 230, 100)
# linen: over and under, with threads that are never quite even
n = 480; t = 6; yy, xx = np.mgrid[0:n, 0:n]; i, j = xx // t, yy // t; m = n // t; over = (i + j) % 2 == 0
def threads():
    w = np.repeat(R.normal(0, 1, m), t); return w
slub = noise(n, 5, 90, 9.0); slub2 = noise(n, 5, 90, 9.0, np.pi / 2); wa, we = threads()[None, :], threads()[:, None]
u, v = (xx % t + .5) / t * 2 - 1, (yy % t + .5) / t * 2 - 1
warp = np.sqrt(np.clip(1 - .72 * u ** 2, 0, 1)) * (1 - .30 * v ** 2) + .035 * wa + .05 * slub2; weft = np.sqrt(np.clip(1 - .72 * v ** 2, 0, 1)) * (1 - .30 * u ** 2) + .035 * we + .06 * slub
h = np.where(over, warp, weft - .10); save(170 * (h - h.mean()) + 7 * noise(n, 2, 5) + 5 * slub, 'nbk-linen2', 188, 90)
# paper: a barely uneven sheet
n = 512; h = noise(n, 12, 70, 1.6, .5) + .45 * noise(n, 5, 14); save(light(h, 2.3) + .6 * noise(n, 2, 4), 'nbk-paper2', 250, 236)
