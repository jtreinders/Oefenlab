"""Eenvoudige, niet-fotorealistische weergave (in de stijl van Goodsell's 'Illustrate') van PDB-coördinaten.
Bolletjes per atoom, z-buffer, platte kleuren met lichte diepteschaduw en zwarte contouren."""
import sys, math, numpy as np
from PIL import Image

def lees(pad, met_h=False):
    atomen = []
    for r in open(pad):
        if not r.startswith(('ATOM', 'HETATM')): continue
        naam = r[12:16].strip(); el = (r[76:78].strip() or naam[0]).upper()
        if not met_h and (el == 'H' or naam.startswith('H')): continue
        try: x, y, z = float(r[30:38]), float(r[38:46]), float(r[46:54])
        except ValueError: continue
        res = r[17:20].strip(); ch = r[21].strip(); nr = int(r[22:26])
        atomen.append(dict(het=r.startswith('HETATM'), res=res, ch=ch, nr=nr, naam=naam, xyz=(x, y, z)))
    return atomen

def rot(ax, ay, az):
    cx, sx, cy, sy, cz, sz = math.cos(ax), math.sin(ax), math.cos(ay), math.sin(ay), math.cos(az), math.sin(az)
    Rx = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]); Ry = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Rz = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return Rz @ Ry @ Rx

def render(xyz, kleuren, groep, R, schaal, W, H, straal=1.7, centrum=None, slab=None):
    P = (xyz - (centrum if centrum is not None else xyz.mean(0))) @ R.T
    zbuf = np.full((H, W), -1e9); idx = np.full((H, W), -1, int)
    rp = straal * schaal
    for i, (x, y, z) in enumerate(P):
        if slab is not None and z > slab: continue
        cx, cy = W / 2 + x * schaal, H / 2 - y * schaal
        x0, x1, y0, y1 = int(cx - rp - 1), int(cx + rp + 2), int(cy - rp - 1), int(cy + rp + 2)
        x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
        if x0 >= x1 or y0 >= y1: continue
        yy, xx = np.mgrid[y0:y1, x0:x1]
        d2 = (xx - cx) ** 2 + (yy - cy) ** 2
        m = d2 <= rp * rp
        zz = z * schaal + np.sqrt(np.maximum(0, rp * rp - d2))
        sub = zbuf[y0:y1, x0:x1]; upd = m & (zz > sub)
        sub[upd] = zz[upd]; idx[y0:y1, x0:x1][upd] = i
    img = np.ones((H, W, 3))
    geldig = idx >= 0
    kl = np.array(kleuren)[np.clip(idx, 0, None)]
    zmin, zmax = zbuf[geldig].min(), zbuf[geldig].max()
    diep = (zbuf - zmin) / max(1e-6, zmax - zmin)
    licht = 0.72 + 0.28 * diep
    img[geldig] = (kl[geldig] * licht[geldig, None]).clip(0, 1)
    # contouren: grote diepteverschillen (zwart) en grens tussen groepen (donker)
    g = np.array(groep)[np.clip(idx, 0, None)]
    rand = np.zeros((H, W), bool); dun = np.zeros((H, W), bool)
    for dy, dx in ((0, 1), (1, 0), (0, -1), (-1, 0), (1, 1), (-1, -1)):
        zs = np.roll(np.roll(zbuf, dy, 0), dx, 1); gs = np.roll(np.roll(g, dy, 0), dx, 1); vs = np.roll(np.roll(geldig, dy, 0), dx, 1)
        rand |= geldig & (~vs | (zs - zbuf > 3.0 * schaal))
        dun |= geldig & vs & (gs != g) & (np.abs(zs - zbuf) < 3.0 * schaal)
    img[dun] *= 0.55
    img[rand] = 0.08
    return (img * 255).astype(np.uint8), P
