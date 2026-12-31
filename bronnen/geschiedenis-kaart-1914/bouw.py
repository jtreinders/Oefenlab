#!/usr/bin/env python3
"""Maakt site/geschiedenis/europa-1914-1923.js: Europa in 1914 en 1923 als SVG-paden (vak 480 x 330).

Bron: Natural Earth admin-1 1:10m (publiek domein); elke moderne provincie hoort bij een staat van toen.
Waar de oude grens dwars door een provincie loopt, staat hieronder een eigen lijn met ijkpunten in de opmerkingen.
Alle vlakken zijn samen vereenvoudigd, dus gedeelde grenzen passen precies. Zie README.md.

  python3 bouw.py --data /pad/met/geojson [--check]
"""
import argparse, json, math, sys
from collections import defaultdict
from pathlib import Path
from shapely import coverage_simplify, set_precision, transform
from shapely.geometry import Polygon, MultiPolygon, box, shape
from shapely.ops import unary_union

DOEL = Path(__file__).resolve().parents[2] / 'site/geschiedenis/europa-1914-1923.js'
KADER = box(-25, 28, 62, 72)

# ---------- eigen lijnen (lengte, breedte) ----------
# Duitse Rijk 1914, oostgrens: Memel, Schirwindt, Prostken, Soldau, Thorn, Kalisz (Russisch), Myslowitz.
OOST_DR = [(20.5, 56.2), (21.1, 55.9), (21.5, 55.6), (22.1, 55.05), (22.6, 54.85), (22.8, 54.4), (22.35, 53.75), (21.6, 53.4), (20.6, 53.2), (19.8, 53.15),
           (19.4, 52.97), (18.9, 53.05), (18.7, 52.9), (18.4, 52.65), (18.0, 52.35), (17.85, 52.1), (18.0, 51.7), (18.1, 51.4), (18.25, 51.15),
           (18.6, 50.95), (18.9, 50.65), (19.05, 50.45), (19.15, 50.22)]
DR_OOST = Polygon(OOST_DR + [(18.95, 49.95), (18.55, 49.92), (18.0, 50.02), (12, 49), (12, 56.5)])
# Galicië (Oostenrijk-Hongarije): Weichsel van Myslowitz tot Sandomierz, Brody, Zbroetsj.
GALICIE = Polygon([(19.15, 50.22), (19.15, 50.05), (19.9, 50.13), (20.5, 50.2), (21.1, 50.4), (21.8, 50.68), (22.5, 50.5), (23.5, 50.4), (24.0, 50.52),
                   (24.7, 50.35), (25.3, 50.1), (26.1, 49.9), (26.25, 49.3), (26.35, 48.5), (24, 47), (18, 48.5), (18.0, 50.02), (18.55, 49.92), (18.95, 49.95)])
# Noord-Sleeswijk: Duits tot 1920. Grens bij Ribe en ten zuiden van Kolding.
SLEESWIJK = Polygon([(8, 54.7), (8, 55.25), (8.75, 55.3), (9.1, 55.4), (9.6, 55.42), (9.95, 55.2), (10.15, 54.95), (9.9, 54.7)])
EUPEN = Polygon([(5.95, 50.15), (6.0, 50.75), (6.5, 50.75), (6.5, 50.15)])
# Westelijk Slovenië (Isonzodal, Idrija, Postojna): Italiaans vanaf 1920.
JULISCH = Polygon([(13.3, 46.6), (13.85, 46.45), (13.95, 46.2), (14.1, 46.05), (14.2, 45.85), (14.35, 45.65), (14.45, 45.45), (14.42, 45.33), (14.3, 45.25), (14.2, 44.7), (13.2, 44.7)])
# Duitsland en Polen in 1923, zie ook geschiedenis-ontwikkelronde/kaartdata/handwerk.py.
D23 = Polygon([(12, 56), (17.6, 55.2), (17.9, 54.83), (17.7, 54.2), (17.4, 53.9), (17.3, 53.6), (17, 53.2), (16.3, 52.9), (15.9, 52.6), (15.85, 52.25),
               (16.4, 51.9), (17.2, 51.6), (17.7, 51.25), (18.1, 51.15), (18.6, 50.85), (18.95, 50.45), (18.85, 50.3), (18.6, 50.15), (18.2, 49.95), (18.0, 49.8), (12, 49)])
OP23 = Polygon([(19.35, 54.6), (19.6, 55.2), (21.0, 55.4), (21.6, 55.15), (22.1, 55.05), (22.6, 54.85), (22.8, 54.4), (22.35, 53.75), (21.6, 53.4), (20.6, 53.2), (19.9, 53.3), (19.3, 53.6), (18.95, 53.9), (19.1, 54.2)])
DANZIG = Polygon([(18.5, 54.45), (18.4, 54.15), (18.75, 54.0), (18.95, 53.95), (19.1, 54.2), (19.35, 54.4), (19.3, 54.5), (18.7, 54.6)])
MEMEL = Polygon([(20.8, 55.25), (20.8, 55.95), (21.1, 55.9), (21.5, 55.6), (22.1, 55.05), (21.6, 55.0)])
# Pools in 1923 ten oosten van het huidige Polen: Wilna, Grodno, Brest, Pinsk, Rovno, Tarnopol, Lemberg.
POLEN_OOST = Polygon([(23.3, 54.2), (24.4, 54.5), (25, 55), (26, 55.4), (26.6, 55.7), (27.6, 55.75), (27.8, 54.8), (27.2, 53.9), (27, 53), (27.6, 52), (27.3, 51.3), (26.8, 50.5),
                      (26.1, 49.9), (26.35, 48.5), (25.5, 48.65), (24.9, 47.7), (24.0, 48.1), (22.9, 49.0), (22, 48.8), (22, 54)])
BESSARABIE = Polygon([(28, 45), (28, 46.6), (29.6, 46.4), (30.1, 46.35), (30.5, 46.1), (30, 45)])
KARELIE = Polygon([(28, 60), (28.5, 61.3), (31.6, 62.9), (31.9, 62), (32.6, 61.1), (31.2, 61.2), (30.3, 60.7), (29.9, 60.2), (29, 60.1)])
KARS = Polygon([(41.3, 41.7), (41.4, 41.2), (42.3, 40.4), (42.6, 39.9), (43.6, 40.0), (44.8, 39.7), (45, 41.7)])

NOORD_SERVIE = {'Sremski', 'Srednje-Banatski', 'Severno-Banatski', 'Južno-Banatski', 'Južno-Backi', 'Severno-Backi', 'Zapadno-Backi'}
OUD_ROEMENIE = {'Arges', 'Bacau', 'Botosani', 'Braila', 'Bucharest', 'Buzau', 'Calarasi', 'Constanta', 'Dolj', 'Dâmbovita', 'Galati', 'Giurgiu', 'Gorj', 'Ialomita',
                'Iasi', 'Ilfov', 'Mehedinti', 'Neamt', 'Olt', 'Prahova', 'Teleorman', 'Tulcea', 'Vaslui', 'Vrancea', 'Vâlcea'}
RUSLAND = {'RUS', 'FIN', 'EST', 'LVA', 'LTU', 'BLR', 'UKR', 'MDA', 'POL', 'GEO', 'ARM', 'AZE', 'ALD', 'KAZ'}
OTTO = {'TUR', 'SYR', 'LBN', 'ISR', 'PSX', 'JOR', 'IRQ', 'KWT', 'SAU'}
GEWOON = {'GBR': 'gb', 'IMN': 'gb', 'JEY': 'gb', 'GGY': 'gb', 'CYP': 'gb', 'CYN': 'gb', 'WSB': 'gb', 'ESB': 'gb', 'CNM': 'gb', 'MLT': 'gb', 'EGY': 'gb', 'IRL': 'gb', 'FRA': 'fr', 'MCO': 'fr', 'TUN': 'fr', 'DZA': 'fr', 'MAR': 'fr', 'AND': 'es',
          'ESP': 'es', 'PRT': 'pt', 'BEL': 'be', 'NLD': 'nl', 'LUX': 'lu', 'CHE': 'ch', 'LIE': 'ch', 'ITA': 'it', 'SMR': 'it', 'VAT': 'it', 'LBY': 'it', 'NOR': 'no', 'SWE': 'se', 'DNK': 'dk',
          'FRO': 'dk', 'ISL': 'dk', 'ALB': 'al', 'MNE': 'me', 'GRC': 'gr', 'BGR': 'bg', 'IRN': 'ir'}


def staat14(p, naam, regio):
    """Lijst van (staat, vorm of None): de eerste die past krijgt het stuk, de laatste de rest."""
    if p == 'DEU': return [('dr', None)]
    if p == 'FRA' and naam in ('Haute-Rhin', 'Haut-Rhin', 'Bas-Rhin', 'Moselle'): return [('dr', None)]
    if p == 'BEL': return [('dr', EUPEN), ('be', None)]
    if p == 'DNK': return [('dr', SLEESWIJK), ('dk', None)]
    if p == 'POL': return [('dr', DR_OOST), ('oh', GALICIE), ('ru', None)]
    if p == 'LTU': return [('dr', MEMEL), ('ru', None)]
    if p == 'RUS' and naam == 'Kaliningrad': return [('dr', None)]
    if p == 'UKR' and naam in ('Transcarpathia', 'Chernivtsi'): return [('oh', None)]
    if p == 'UKR' and naam in ("L'viv", "Ivano-Frankivs'k", "Ternopil'"): return [('oh', GALICIE), ('ru', None)]
    if p in RUSLAND: return [('ru', None)]
    if p in ('AUT', 'HUN', 'CZE', 'SVK', 'SVN', 'HRV', 'BIH'): return [('oh', None)]
    if p == 'ITA' and (regio.startswith('Trentino') or naam in ('Gorizia', 'Trieste')): return [('oh', None)]
    if p == 'ROU': return [('ro', None)] if naam in OUD_ROEMENIE else [('oh', None)]
    if p == 'BGR' and naam in ('Dobrich', 'Silistra'): return [('ro', None)]
    if p == 'SRB': return [('oh', None)] if naam in NOORD_SERVIE else [('sr', None)]
    if p in ('KOS', 'MKD'): return [('sr', None)]
    if p == 'TUR': return [('ru', KARS), ('tr', None)]
    if p in OTTO: return [('tr', None)]
    return [(GEWOON[p], None)] if p in GEWOON else []


def staat23(p, naam, regio):
    if p == 'DEU': return [('dr', None)]
    if p == 'POL': return [('dz', DANZIG), ('dr', OP23), ('dr', D23), ('pl', None)]
    if p == 'RUS' and naam == 'Kaliningrad': return [('dr', None)]
    if p == 'RUS': return [('fi', KARELIE), ('su', None)]
    if p == 'LTU': return [('pl', POLEN_OOST), ('lt', None)] if naam in ('Vilniaus', 'Utenos') else [('lt', None)]
    if p == 'LVA': return [('lv', None)]
    if p == 'EST': return [('ee', None)]
    if p in ('FIN', 'ALD'): return [('fi', None)]
    if p == 'BLR': return [('pl', POLEN_OOST), ('su', None)]
    if p == 'UKR' and naam == 'Transcarpathia': return [('cs', None)]
    if p == 'UKR' and naam == 'Chernivtsi': return [('ro', None)]
    if p == 'UKR' and naam == 'Odessa': return [('ro', BESSARABIE), ('su', None)]
    if p == 'UKR': return [('pl', POLEN_OOST), ('su', None)]
    if p == 'MDA': return [('su', None)] if naam in ('Transnistria', 'Stîngă Nistrului', 'Camenca', 'Grigoriopol') else [('ro', None)]
    if p in ('GEO', 'ARM', 'AZE', 'KAZ'): return [('su', None)]
    if p == 'AUT': return [('at', None)]
    if p == 'HUN': return [('hu', None)]
    if p in ('CZE', 'SVK'): return [('cs', None)]
    if p == 'HRV' and naam == 'Istarska': return [('it', None)]
    if p == 'SVN': return [('it', JULISCH), ('jo', None)]
    if p in ('HRV', 'BIH', 'SRB', 'KOS', 'MKD', 'MNE'): return [('jo', None)]
    if p == 'ROU' or p == 'BGR' and naam in ('Dobrich', 'Silistra'): return [('ro', None)]
    if p == 'IRL': return [('ie', None)]
    if p == 'TUR': return [('tr', None)]
    if p in ('SYR', 'LBN'): return [('fr', None)]
    if p in ('ISR', 'PSX', 'JOR', 'IRQ', 'KWT'): return [('gb', None)]
    if p == 'SAU': return [('sa', None)]
    return [(GEWOON[p], None)] if p in GEWOON else []


# ---------- projectie: hoekgetrouwe kegel (Lambert, 40 en 58 graden) ----------
R = math.radians
F1, F2, L0 = R(40), R(58), 13
N = math.log(math.cos(F1) / math.cos(F2)) / math.log(math.tan(math.pi / 4 + F2 / 2) / math.tan(math.pi / 4 + F1 / 2))
FF = math.cos(F1) * math.tan(math.pi / 4 + F1 / 2) ** N / N
SCHAAL, X0, Y0, B, H = 600, 205, 158, 480, 330
RHO0 = FF / math.tan(math.pi / 4 + R(51) / 2) ** N


def punt(lo, la):
    rho, th = FF / math.tan(math.pi / 4 + R(la) / 2) ** N, N * R(lo - L0)
    return X0 + SCHAAL * rho * math.sin(th), Y0 - SCHAAL * (RHO0 - rho * math.cos(th))


def lees(data):
    for ft in json.loads((Path(data) / 'ne_10m_admin_1_states_provinces.geojson').read_text())['features']:
        p = ft['properties']; g = shape(ft['geometry'])
        if p['adm0_a3'] and g.intersects(KADER): yield p['adm0_a3'], p['name'] or '', p['region'] or '', g.buffer(0).intersection(KADER)


def vlakken(g): return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']


def kaart(stukken, kies):
    delen = defaultdict(list)
    for p, naam, regio, g in stukken:
        for wie, vorm in kies(p, naam, regio):
            deel = g if vorm is None else g.intersection(vorm)
            if vorm is not None: g = g.difference(vorm)
            if not deel.is_empty: delen[wie].append(deel)
    namen, raam = sorted(delen), box(-4, -4, B + 4, H + 4)
    vorm = [set_precision(transform(unary_union(delen[n]).buffer(1e-6), lambda c: [punt(a, b) for a, b in c]).buffer(0), .02) for n in namen]
    for i in range(len(vorm)):   # geen overlap door afronding
        for j in range(i): vorm[i] = vorm[i].difference(vorm[j]) if vorm[i].intersects(vorm[j]) else vorm[i]
    vorm = [MultiPolygon([q for q in vlakken(v) if q.area > .1]) for v in vorm]
    uit = {}
    for n, v in zip(namen, coverage_simplify(vorm, .9)):
        d = ''
        for q in vlakken(v.buffer(0).intersection(raam)):
            if q.area < 1.2: continue
            for ring in [q.exterior] + [r for r in q.interiors if Polygon(r).area > 3]:
                pts = [(round(x, 1), round(y, 1)) for x, y in ring.coords[:-1]]
                d += 'M' + 'L'.join(f'{x:g} {y:g}' for x, y in pts) + 'Z'
        if d: uit[n] = d
    return uit


def main():
    a = argparse.ArgumentParser(); a.add_argument('--data', required=True); a.add_argument('--check', action='store_true'); o = a.parse_args()
    stukken = list(lees(o.data))
    k = {1914: kaart(stukken, staat14), 1923: kaart(stukken, staat23)}
    plek = {n: [round(v) for v in punt(*q)] for n, q in {'Sarajevo': (18.41, 43.86), 'Berlijn': (13.4, 52.52), 'Wenen': (16.37, 48.21), 'Parijs': (2.35, 48.86), 'Londen': (-.13, 51.5),
            'Sint-Petersburg': (30.3, 59.94), 'Belgrado': (20.46, 44.82), 'Verdun': (5.38, 49.16), 'Ieper': (2.89, 50.85), 'Den Haag': (4.3, 52.07), 'München': (11.58, 48.14), 'Versailles': (2.12, 48.8), 'Warschau': (21.01, 52.23), 'Constantinopel': (28.98, 41.01), 'Rome': (12.5, 41.9), 'Tannenberg': (20.1, 53.5), 'Neurenberg': (11.08, 49.45)}.items()}
    tekst = ('/* Europa in 1914 en 1923 als SVG-paden in een vak van 480 x 330. Gemaakt met bronnen/geschiedenis-kaart-1914/bouw.py; niet met de hand aanpassen.\n'
             '   Ondergrond: Natural Earth (publiek domein). Oude grenzen: eigen intekening, vereenvoudigd. */\n'
             + ''.join(f'export const E{j} = {json.dumps(v, ensure_ascii=False)};\n' for j, v in k.items()) + f'export const PLEK = {json.dumps(plek, ensure_ascii=False)};\n')
    if o.check:
        gelijk = DOEL.exists() and DOEL.read_text() == tekst; print('actueel' if gelijk else 'verouderd'); sys.exit(not gelijk)
    DOEL.write_text(tekst); print(DOEL, len(tekst), {j: len(v) for j, v in k.items()})


main()
