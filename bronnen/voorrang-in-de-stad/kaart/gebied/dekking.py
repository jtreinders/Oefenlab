"""Zuivere geometrische kaartdekking voor NWB-hartlijnen (geen GIS-dependency).

Een weg waarvan de beide eindpunten binnen de kaart vallen, kan door een gat
in een niet-rechthoekig blokmasker lopen. Controleer daarom ieder lijnsegment
tegen de werkelijk gekozen, 500m grote blokken. De marge is bewust een vierkant
rond de lijn (conservatief bij de kaartgrens), gemeten in lokale meters.
"""
from math import floor, isfinite


def _raakt_rechthoek(a, b, xmin, ymin, xmax, ymax):
    """Liang-Barsky intervalclipping, ook voor horizontale/verticale segmenten."""
    onder, boven = 0.0, 1.0
    for p, q, lo, hi in ((a[0], b[0], xmin, xmax), (a[1], b[1], ymin, ymax)):
        d = q - p
        if d == 0:
            if not lo <= p <= hi:
                return False
            continue
        s, t = (lo - p) / d, (hi - p) / d
        onder, boven = max(onder, min(s, t)), min(boven, max(s, t))
        if onder > boven:
            return False
    return True


def ontbrekende_blokken(lijn, vak, x0, y0, marge=15):
    """Geef ongekozen blokken die de hele lijncorridor (in meters) raakt.

    ``x0,y0`` zijn de lokale hoekcoördinaten van blok [0,0], niet het RD-nulpunt.
    Een grenscontact geldt als geraakt; een ontbrekende buur wordt dus niet
    verzwegen door drijvende-komma-afronding. Kies voor een rit langs de rand
    extra blokken, in plaats van wegen stilzwijgend buiten de kaart toe te laten.
    """
    if marge < 0 or not isfinite(marge):
        raise ValueError('ongeldige marge')
    lijn = [tuple(p[:2]) for p in lijn]
    if len(lijn) < 2 or any(len(p) != 2 or not all(isfinite(v) for v in p) for p in lijn):
        raise ValueError('lijn moet ten minste twee geldige x/y-punten hebben')
    buiten = set()
    for a, b in zip(lijn, lijn[1:]):
        # Een tile met index i kan de corridor raken aan de boven- of onderrand.
        i0 = floor((min(a[0], b[0]) - marge - x0) / 500 - 1e-10)
        i1 = floor((max(a[0], b[0]) + marge - x0) / 500)
        j0 = floor((min(a[1], b[1]) - marge - y0) / 500 - 1e-10)
        j1 = floor((max(a[1], b[1]) + marge - y0) / 500)
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                k = i, j
                if k in vak or k in buiten:
                    continue
                x, y = x0 + i * 500, y0 + j * 500
                if _raakt_rechthoek(a, b, x - marge, y - marge, x + 500 + marge, y + 500 + marge):
                    buiten.add(k)
    return buiten


def lijnbinnen(lijn, vak, x0, y0, marge=15):
    return not ontbrekende_blokken(lijn, vak, x0, y0, marge)
