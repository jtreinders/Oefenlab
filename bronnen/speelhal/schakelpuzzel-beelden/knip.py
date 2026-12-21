"""Knip losse, transparante onderdelen uit de goedgekeurde ontwerpplaten.

Per onderdeel: een uitsnede, de achtergrond weg (flood fill vanaf de rand op achtergrondkleuren),
eventueel gewiste stukken (tekst, druppels, vlammen) en 'vaten': de binnenkant van glas wordt
doorzichtig en gaat als apart masker mee, zodat het spel er zelf vloeistof in kan tekenen.
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd


def laad(pad):
    return np.asarray(Image.open(pad).convert('RGB')).astype(np.int16)


def bg_palet(rgb, k=8):
    """Achtergrondkleuren: kleuren langs de rand van de uitsnede (grof gekwantiseerd)."""
    rand = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    q = (rand // 12) * 12 + 6
    kleuren, n = np.unique(q, axis=0, return_counts=True)
    return kleuren[np.argsort(-n)[:k * 3]]


def lum(rgb):
    return rgb[:, :, 0] * 0.3 + rgb[:, :, 1] * 0.59 + rgb[:, :, 2] * 0.11


def achtergrond(rgb, tol=34, extra=None, lijn=24):
    """Masker (True = achtergrond): verbonden met de rand en dicht bij een randkleur.
    Bijna zwarte pixels (de omlijning van de tekening) zijn nooit achtergrond."""
    pal = bg_palet(rgb)
    if extra is not None:
        pal = np.concatenate([pal, np.array(extra)])
    pal = pal[lum(pal[None])[0] >= lijn]
    d = np.min(np.linalg.norm(rgb[:, :, None, :] - pal[None, None, :, :], axis=3), axis=2)
    lijkt = (d < tol) & (lum(rgb) >= lijn)
    lab, _ = nd.label(lijkt)
    randlabels = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(randlabels))
    # ingesloten vlakken in de achtergrondkleur (paneel tussen statief, kolf en koeler; door glas heen): ook weg
    grootte = nd.sum(lijkt, lab, range(1, lab.max() + 1))
    groot = [i + 1 for i, g in enumerate(grootte) if g > 0.004 * lijkt.size]
    bg |= np.isin(lab, groot)
    # losse eilandjes achtergrond (bv. tussen de poten) die helemaal omsloten zijn: ook weg als ze groot genoeg zijn
    return bg


def poly_masker(vorm, polys, x0, y0):
    im = Image.new('L', (vorm[1], vorm[0]), 0)
    d = ImageDraw.Draw(im)
    for p in polys:
        if p[0] == 'ellips':
            _, cx, cy, rx, ry = p
            d.ellipse([cx - rx - x0, cy - ry - y0, cx + rx - x0, cy + ry - y0], fill=255)
        elif p[0] == 'rect':
            _, a, b, c, e = p
            d.rectangle([a - x0, b - y0, c - x0, e - y0], fill=255)
        else:
            d.polygon([(x - x0, y - y0) for x, y in p], fill=255)
    return np.asarray(im) > 0


def vat(rgb, seed, x0, y0, donker=46, krimp=1, binnen=None, wand=205, sluit=3):
    """Binnenkant van een glazen vat: niet donker (omlijning) en niet heel licht (glaswand),
    verbonden met het zaadpunt; gaten (glansstrepen) gevuld."""
    L = lum(rgb)
    licht = (L > donker) & (L < wand)
    if binnen is not None:
        licht &= binnen
    lab, _ = nd.label(licht)
    zaden = seed if isinstance(seed[0], (tuple, list)) else [seed]
    labels = set()
    for zx, zy in zaden:
        sy, sx = zy - y0, zx - x0
        l = lab[sy, sx]
        r = 1
        while not l and r < 20:   # zaadpunt op een lijntje: zoek een buurpixel
            blok = lab[max(0, sy - r):sy + r + 1, max(0, sx - r):sx + r + 1]
            nz = blok[blok > 0]
            l = int(np.bincount(nz).argmax()) if nz.size else 0
            r += 1
        assert l, 'zaadpunt ligt op een donkere lijn'
        labels.add(l)
    m = nd.binary_closing(np.isin(lab, list(labels)), iterations=sluit)
    m = nd.binary_fill_holes(m)
    if krimp:
        m = nd.binary_erosion(m, iterations=krimp)
    return m


def knip(plaat, rect, tol=34, wis=(), houd=None, vaten=(), extra_bg=None, schaal=0.35, bewaar_grootste=True, vul=0):
    """Geeft (RGBA-beeld, {naam: maskerbeeld}, info) terug, al verkleind met 'schaal'."""
    x0, y0, x1, y1 = rect
    rgb = plaat[y0:y1, x0:x1]
    alpha = ~achtergrond(rgb, tol, extra_bg)
    if vul:   # gaten binnen de figuur (donkere vlakken die op de achtergrond leken) weer dicht
        alpha = nd.binary_fill_holes(nd.binary_closing(alpha, iterations=vul))
    if houd:
        alpha &= poly_masker(rgb.shape, houd, x0, y0)
    if wis:
        alpha &= ~poly_masker(rgb.shape, wis, x0, y0)
    if bewaar_grootste:
        lab, n = nd.label(alpha)
        if n > 1:
            grootte = nd.sum(alpha, lab, range(1, n + 1))
            groot = [i + 1 for i, s in enumerate(grootte) if s > 0.002 * alpha.sum()]
            alpha = np.isin(lab, groot)
    maskers = {}
    for v in vaten:
        m = vat(rgb, v['zaad'], x0, y0, v.get('donker', 46), v.get('krimp', 1),
                poly_masker(rgb.shape, v['binnen'], x0, y0) if v.get('binnen') else None, v.get('wand', 205), v.get('sluit', 3))
        if v.get('behoud_grijs'):   # bv. een ring vóór het glas: grijze pixels blijven bij de voorkant
            mx, mn = rgb.max(axis=2), rgb.min(axis=2)
            grijs = ((mx - mn) < 0.28 * np.maximum(mx, 1)) & (lum(rgb) < 175)
            m = m & ~(grijs & poly_masker(rgb.shape, v['behoud_grijs'], x0, y0))
        if v.get('gat', True):
            alpha &= ~m
        maskers[v['naam']] = m
    rgba = np.dstack([rgb.astype(np.uint8), (alpha * 255).astype(np.uint8)])
    im = Image.fromarray(rgba, 'RGBA')
    # rand van alpha iets zachter niet nodig: pixelstijl. Verklein met premultiplied alpha (geen grijze randen).
    w, h = max(1, round(im.width * schaal)), max(1, round(im.height * schaal))
    pre = rgba.astype(np.float32)
    pre[:, :, :3] *= pre[:, :, 3:4] / 255
    klein = Image.fromarray(pre.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
    k = np.asarray(klein).astype(np.float32)
    a = k[:, :, 3:4]
    k[:, :, :3] = np.where(a > 0, np.clip(k[:, :, :3] * 255 / np.maximum(a, 1), 0, 255), 0)
    k[:, :, 3] = np.where(k[:, :, 3] < 24, 0, k[:, :, 3])
    beeld = Image.fromarray(k.astype(np.uint8), 'RGBA')
    mk = {}
    for naam, m in maskers.items():
        mi = Image.fromarray((m * 255).astype(np.uint8), 'L').resize((w, h), Image.LANCZOS)
        mk[naam] = mi
    return beeld, mk, {'w': w, 'h': h, 'schaal': schaal, 'x0': x0, 'y0': y0}


def p2s(info, x, y):
    """Plaatcoördinaat -> spritecoördinaat (in pixels van de sprite)."""
    return [round((x - info['x0']) * info['schaal'], 1), round((y - info['y0']) * info['schaal'], 1)]
