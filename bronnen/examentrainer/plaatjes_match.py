"""Zoekt waar een los stuk afbeelding (fragment) in een andere afbeelding past (#993).

Gebruikt door bronnen/examentrainer/plaatjes.py (herstel) en tests/examentrainer/plaatjes.py (controle).
Twee mogelijkheden:
- 'binnen': het fragment staat helemaal in de strook (een dubbel plaatje);
- 'verder': het fragment steekt rechts (en eventueel boven of onder) buiten de strook uit; het deel dat
  overlapt valt precies samen. De strook is daar afgesneden; het fragment is de rest van dat plaatje.
Vergeleken wordt in grijswaarden, alleen waar strook en fragment allebei bestaan. De score is de gemiddelde
kwadratische afwijking (0 = gelijk). Ruis van WebP is verspreid; een echt verschil (een andere lijn, een pijlpunt)
zit op één plek. Daarom telt naast de gemiddelde afwijking ook de grootste afwijking in een klein vakje (PLEK).
Passen er meer losse plaatjes, dan wint het beste paar (plaatjes.py zoekt daarna opnieuw).
"""
import numpy as np
import cv2

DREMPEL = 0.0015       # gemiddelde kwadratische afwijking (grijs 0..1) over de hele overlap
PLEK = 0.18            # grootste gemiddelde afwijking in een vakje van 7 x 7 px. Echte stukken: <= 0,14 (foto's met
                       # WebP-ruis), meestal < 0,05. Andere plaatjes: een lijn of pijlpunt die anders loopt geeft >= 0,24.
MIN_BREED = 24         # px: minder horizontale overlap is te onzeker
MIN_INKT = 150         # zoveel donkere pixels moet het overlappende deel minstens hebben (niet wit op wit)


def grijs(im):
    """PIL-afbeelding -> float32-array, 0 = wit, 1 = zwart (inkt). Transparant = wit."""
    im = im.convert('RGBA')
    a = np.asarray(im, dtype=np.float32) / 255
    rgb = a[..., :3] * a[..., 3:4] + (1 - a[..., 3:4])
    return (1 - rgb.mean(axis=2)).astype(np.float32)


def _ccorr(beeld, sjabloon):
    return cv2.matchTemplate(beeld, sjabloon, cv2.TM_CCORR)


def kandidaten(strook, frag, masker=None):
    """Alle plekken (dx >= 0) met hun score. Geeft arrays (score, telling, inkt_f, inkt_s) en de opvulling.
    masker: waar de strook echt beeld heeft (na aanvullen is de rest wit opvulsel); standaard overal."""
    h, w = strook.shape
    hf, wf = frag.shape
    H, Wp = h + 2 * hf, w + wf
    m = np.ones((h, w), np.float32) if masker is None else masker.astype(np.float32)
    S = np.zeros((H, Wp), np.float32); S[hf:hf + h, :w] = strook * m
    V = np.zeros((H, Wp), np.float32); V[hf:hf + h, :w] = m
    Si = (S > 0.3).astype(np.float32)
    T = frag; T2 = T * T; Ti = (T > 0.3).astype(np.float32); E = np.ones_like(T)
    som_s2 = _ccorr(S * S, E)
    som_st = _ccorr(S, T)
    som_t2 = _ccorr(V, T2)
    telling = _ccorr(V, E)
    inkt_f = _ccorr(V, Ti)
    inkt_s = _ccorr(Si, E)
    ssd = som_s2 - 2 * som_st + som_t2
    score = np.where(telling > 0, ssd / np.maximum(telling, 1), 9)
    # dx kan maximaal w - MIN_BREED zijn (anders te weinig overlap); y-index 0..2hf+h-hf
    return score, telling, inkt_f, inkt_s, hf


def plaats(strook, frag, masker=None):
    """Beste plek van fragment frag in strook (grijs-arrays uit grijs()).
    Geeft (score, dx, dy, soort) of None; dy kan negatief zijn (fragment steekt boven uit)."""
    h, w = strook.shape
    hf, wf = frag.shape
    if w < MIN_BREED:
        return None
    if masker is None:
        masker = np.ones((h, w), bool)
    score, telling, inkt_f, inkt_s, pad = kandidaten(strook, frag, masker)
    ny, nx = score.shape
    xs = np.arange(nx)[None, :]
    breed = np.minimum(wf, w - xs)                     # horizontale overlap
    ok = (breed >= MIN_BREED) & (inkt_f >= MIN_INKT) & (inkt_s >= MIN_INKT)
    # minstens de helft van de fragmenthoogte moet in de strook vallen
    ok &= telling >= 0.5 * hf * breed
    if not ok.any():
        return None
    s = np.where(ok, score, 9)
    y, x = np.unravel_index(int(np.argmin(s)), s.shape)
    dy = int(y) - pad
    # wat buiten de strook valt (rechts, boven, onder): staat daar inkt, dan vult het fragment iets aan
    binnen = np.zeros_like(frag, dtype=bool)
    y0, y1 = max(0, -dy), min(hf, h - dy)
    x1 = max(0, min(wf, w - x))
    binnen[y0:y1, :x1] = masker[y0 + dy:y1 + dy, x:x + x1]
    rest = int(((frag > 0.3) & ~binnen).sum())
    soort = 'binnen' if rest <= 10 else 'verder'
    return float(s[y, x]), int(x), dy, soort


def plek(strook, frag, dx, dy, masker=None):
    """Grootste gemiddelde afwijking in een vakje van 7 x 7 px binnen de overlap."""
    h, w = strook.shape
    hf, wf = frag.shape
    y0, y1, x1 = max(0, dy), min(h, dy + hf), min(w, dx + wf)
    d = np.abs(strook[y0:y1, dx:x1] - frag[y0 - dy:y1 - dy, :x1 - dx])
    if masker is not None:
        d = d * masker[y0:y1, dx:x1]
    return float(cv2.blur(d, (7, 7)).max()) if d.size else 9.0


def past(strook, frag, masker=None):
    """Zoals plaats(), maar alleen als het fragment echt op die plek past (beide drempels)."""
    p = plaats(strook, frag, masker)
    if not p or p[0] > DREMPEL:
        return None
    return p if plek(strook, frag, p[1], p[2], masker) <= PLEK else None
