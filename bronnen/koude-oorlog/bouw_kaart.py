#!/usr/bin/env python3
"""Bouwt site/geschiedenis/koude-oorlog/landen.js: de landen van Europa zoals ze in de Koude Oorlog bestonden.

Bron: Natural Earth (publiek domein), via npm-pakket world-atlas 2.0.2 (landen 1:50m) en ne_10m_admin_1_states_provinces.geojson
(Duitse deelstaten, voor de grens tussen BRD en DDR). Zie README.md. Nodig: Python 3 met shapely 2.1 of nieuwer.

    python3 bouw_kaart.py --data /pad/naar/kaartbron
"""
import argparse, json, sys
from pathlib import Path
from shapely import coverage_simplify
from shapely.geometry import box, shape
from shapely.ops import linemerge, unary_union

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER.parent / 'geschiedenis-ontwikkelronde' / 'kaartdata'))
from bron import Bron  # noqa: E402

UIT = HIER.parents[1] / 'site' / 'geschiedenis' / 'koude-oorlog' / 'landen.js'
VLAK = box(-26, 33, 62, 72)
GROEPEN = {
    'cs': ['Czechia', 'Slovakia'],
    'yu': ['Slovenia', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'],
    'be': ['Belgium'], 'nl': ['Netherlands'], 'lu': ['Luxembourg'], 'fr': ['France'], 'gb': ['United Kingdom'], 'ie': ['Ireland'],
    'dk': ['Denmark'], 'no': ['Norway'], 'se': ['Sweden'], 'fi': ['Finland'], 'is': ['Iceland'], 'es': ['Spain'], 'pt': ['Portugal'],
    'it': ['Italy'], 'gr': ['Greece'], 'tr': ['Turkey'], 'ch': ['Switzerland'], 'at': ['Austria'], 'pl': ['Poland'], 'hu': ['Hungary'],
    'ro': ['Romania'], 'bg': ['Bulgaria'], 'al': ['Albania'],
    # De Sovjet-Unie in delen: de binnengrenzen verschijnen pas op de kaart van 1991.
    'su-ru': ['Russia'], 'su-ee': ['Estonia'], 'su-lv': ['Latvia'], 'su-lt': ['Lithuania'], 'su-by': ['Belarus'], 'su-ua': ['Ukraine'],
    'su-md': ['Moldova'], 'su-ge': ['Georgia'], 'su-am': ['Armenia'], 'su-az': ['Azerbaijan'], 'su-kz': ['Kazakhstan'],
    'su-tm': ['Turkmenistan'], 'su-uz': ['Uzbekistan'],
}
OOST = ['Brandenburg', 'Mecklenburg-Vorpommern', 'Sachsen', 'Sachsen-Anhalt', 'Thüringen', 'Berlin']


def vlakken(g):
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--data', required=True); data = Path(ap.parse_args().data)
    landen = Bron(data).landen('50m')
    gebied = {k: unary_union([landen[n] for n in namen]).buffer(0) for k, namen in GROEPEN.items()}
    lander = {f['properties']['name']: shape(f['geometry']).buffer(0)
              for f in json.loads((data / 'ne_10m_admin_1_states_provinces.geojson').read_text())['features']
              if f['properties']['adm0_a3'] == 'DEU'}
    oost = unary_union([lander[n] for n in OOST]); west = unary_union([g for n, g in lander.items() if n not in OOST])
    assert len(lander) == 16
    de = landen['Germany']
    # Het land 1:50m wijkt aan de randen iets af van de deelstaten 1:10m: wat dichter bij het oosten ligt, hoort bij de DDR.
    rest = de.difference(oost).difference(west)
    ddr, brd = [de.intersection(oost)], [de.intersection(west)]
    for p in vlakken(rest):
        (ddr if p.distance(oost) + 1e-9 < p.distance(west) else brd).append(p)
    ddr = unary_union(ddr).buffer(.004).intersection(de); ddr = max(vlakken(ddr), key=lambda p: p.area).union(unary_union([p for p in vlakken(ddr) if p.area > .003]))
    gebied['ddr'] = ddr; gebied['brd'] = de.difference(ddr)
    namen = list(gebied)
    geo = [g.intersection(VLAK).buffer(0) for g in (gebied[n] for n in namen)]
    geo = list(coverage_simplify(geo, .02))
    # Het IJzeren Gordijn: de grens die twee landen delen.
    los = dict(zip(namen, geo)); gordijn = {}
    for deel, paren in {'noord': ['brd-ddr', 'brd-cs', 'at-cs', 'at-hu'], 'triest': ['at-yu', 'it-yu'],
                        'zuid': ['yu-hu', 'yu-ro', 'yu-bg', 'gr-bg', 'tr-bg']}.items():
        lijn = unary_union([los[a].intersection(los[b]) for a, b in (p.split('-') for p in paren)])
        lijn = linemerge([x for x in getattr(lijn, 'geoms', [lijn]) if x.geom_type == 'LineString'])
        gordijn[deel] = [[[round(x, 2), round(y, 2)] for x, y in l.coords] for l in getattr(lijn, 'geoms', [lijn])]
    uit = {}
    for n, g in zip(namen, geo):
        ringen = []
        for p in vlakken(g):
            if p.area < .02 and n not in ('lu',):
                continue
            ringen.append([p.exterior] + [r for r in p.interiors if abs(r.envelope.area) > .02])
        delen = []
        for poly in ringen:
            rr = []
            for r in poly:
                c = [(round(x * 100), round(y * 100)) for x, y in r.coords][:-1]
                v = [c[0][0], c[0][1]]
                for a, b in zip(c, c[1:]):
                    if a != b: v += [b[0] - a[0], b[1] - a[1]]
                rr.append(v)
            delen.append(rr)
        uit[n] = delen
    UIT.parent.mkdir(parents=True, exist_ok=True)
    UIT.write_text('''// Landen van Europa in de Koude Oorlog (1945-1991), als veelhoeken in graden.
// Gemaakt met bronnen/koude-oorlog/bouw_kaart.py. Niet met de hand aanpassen. Bron: Natural Earth (publiek domein).
// Per land een lijst vlakken, per vlak een lijst ringen; punten zijn verschillen in 1/100 graad.
const pak = r => { const u = []; let x = 0, y = 0; for (let i = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; u.push([x / 100, y / 100]); } return u; };
const ruw = ''' + json.dumps(uit, separators=(',', ':')) + ''';
export const landen = Object.fromEntries(Object.entries(ruw).map(([k, v]) => [k, v.map(vlak => vlak.map(pak))]));
// Het IJzeren Gordijn, als lijnen: noord (Oostzee tot Oostenrijk), triest (tot de Adriatische Zee) en zuid (langs Joegoslavië tot de Zwarte Zee).
export const gordijn = ''' + json.dumps(gordijn, separators=(',', ':')) + ''';
''')
    print(UIT, UIT.stat().st_size)


main()
