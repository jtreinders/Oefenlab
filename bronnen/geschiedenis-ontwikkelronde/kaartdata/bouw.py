"""Bouwt de kaartgegevens voor Grenzen door de tijd.

Gebruik:  python3 bouw.py --data <map met brongegevens> [--check]
Zie README.md voor het ophalen van de brongegevens.

Schrijft:
  site/geschiedenis/land-europa.js        Natural Earth 1:50m, uitsnede Europa, met meren en rivieren
  site/geschiedenis/land-lage-landen.js   Natural Earth 1:10m, uitsnede Lage Landen, met meren en rivieren
  site/geschiedenis/tijdreislab/grenzen.js  gebieden per peiljaar en de historische kust
"""
import argparse
import sys
from pathlib import Path

import shapely
from shapely.geometry import box, Polygon, MultiPolygon, LineString, MultiLineString, Point
from shapely.ops import unary_union, linemerge

from bron import Bron
import handwerk

HIER = Path(__file__).resolve().parent
ROOT = HIER.parents[2]
SITE = ROOT / 'site' / 'geschiedenis'

EUROPA = (-34, 20, 68, 74)
LAGE_LANDEN = (-4.5, 46.5, 14.5, 57.2)
KADER = (-25, 22, 60, 72)  # gebieden per peiljaar worden binnen dit kader berekend


# ---------- hulpfuncties ----------
def polygonen(geo):
    if geo.is_empty:
        return []
    if geo.geom_type == 'Polygon':
        return [geo]
    if geo.geom_type in ('MultiPolygon', 'GeometryCollection'):
        return [g for d in geo.geoms for g in polygonen(d)]
    return []


def lijnen(geo):
    if geo.is_empty:
        return []
    if geo.geom_type == 'LineString':
        return [geo]
    if geo.geom_type in ('MultiLineString', 'GeometryCollection'):
        return [g for d in geo.geoms for g in lijnen(d)]
    return []


def rond(punten, d):
    uit = []
    for x, y in punten:
        p = [round(x, d), round(y, d)]
        p = [int(v) if v == int(v) else v for v in p]
        if not uit or uit[-1] != p:
            uit.append(p)
    return uit


DECODEER = ('// Punten zijn compact opgeslagen: per ring het eerste punt en daarna verschillen, in 1/k graad.\n'
            'const d=(r,k)=>{const u=[];let x=0,y=0;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];u.push([x/k,y/k]);}return u;};\n')


def codeer(ring, k):
    """[[lon,lat],...] -> [x0,y0,dx,dy,...] in gehele 1/k graden."""
    uit, vx, vy = [], 0, 0
    for x, y in ring:
        ix, iy = round(x * k), round(y * k)
        if uit and ix == vx and iy == vy:
            continue
        uit += [ix - vx, iy - vy]
        vx, vy = ix, iy
    return uit


def js(waarde):
    """Compacte JSON zonder spaties."""
    import json
    return json.dumps(waarde, separators=(',', ':'), ensure_ascii=False)


def vlakken(geo, tolerantie, decimalen, min_opp):
    uit = []
    for p in polygonen(geo.simplify(tolerantie, preserve_topology=True)):
        if p.area < min_opp:
            continue
        ringen = [rond(p.exterior.coords, decimalen)]
        ringen += [rond(r.coords, decimalen) for r in p.interiors if Polygon(r).area >= min_opp]
        if len(ringen[0]) >= 4:
            uit.append([r for r in ringen if len(r) >= 4])
    return uit


# ---------- ondergrond ----------
def ondergrond(bron, schaal, bereik, tol, dec, min_opp, meren_bestanden, meer_min, rivieren_bestand, rivier_rang, rivier_tol):
    kader = box(*bereik)
    land = bron.land(schaal).intersection(kader)
    meren = []
    gezien = []
    for props, geo in bron.kenmerken(*meren_bestanden):
        if not geo.intersects(kader):
            continue
        geo = geo.intersection(kader)
        if geo.area < meer_min or any(geo.intersection(g).area > 0.5 * geo.area for g in gezien):
            continue
        gezien.append(geo)
        naam = props.get('name') or ''
        delen = vlakken(geo, tol, dec, meer_min / 4)
        if delen:
            meren.append([naam, delen])
    rivieren = []
    for props, geo in bron.kenmerken(rivieren_bestand):
        if (props.get('scalerank') or 99) > rivier_rang or not geo.intersects(kader):
            continue
        for lijn in lijnen(geo.intersection(kader)):
            punten = rond(lijn.simplify(rivier_tol).coords, dec)
            if len(punten) >= 2:
                rivieren.append(punten)
    return {
        'decimalen': dec,
        'land': vlakken(land, tol, dec, min_opp),
        'meren': meren,
        'rivieren': rivieren,
    }


def decimalen_van(data):
    return data['decimalen']


def schrijf_ondergrond(pad, kop, bereik, data):
    k = 10 ** decimalen_van(data)
    land = [[codeer(r, k) for r in p] for p in data['land']]
    meren = [[naam, [[codeer(r, k) for r in p] for p in delen]] for naam, delen in data['meren']]
    rivieren = [codeer(r, k) for r in data['rivieren']]
    tekst = (f'// {kop}\n// Gemaakt met bronnen/geschiedenis-ontwikkelronde/kaartdata/bouw.py. Niet met de hand aanpassen.\n'
             + DECODEER +
             f'export const bereik = {js(list(bereik))};\n'
             f'export const meren = {js(meren)}.map(([n,v])=>[n,v.map(p=>p.map(r=>d(r,{k})))]);\n'
             f'export const rivieren = {js(rivieren)}.map(r=>d(r,{k}));\n'
             f'export default {js(land)}.map(p=>p.map(r=>d(r,{k})));\n')
    return {pad: tekst}


# ---------- gebieden per peiljaar ----------
def ring_uit(geo):
    """Maak één ring van een (multi)polygoon. Eilanden en gaten worden met een heen-en-terugbrug
    aan de hoofdring gekoppeld. Zo blijft het formaat [[lon,lat],...] en klopt de punt-in-polygoontest."""
    delen = sorted(polygonen(geo), key=lambda p: -p.area)
    if not delen:
        return []
    hoofd = shapely.geometry.polygon.orient(delen[0], 1)
    ring = list(hoofd.exterior.coords)[:-1]
    extra = [list(r.coords)[:-1] for r in hoofd.interiors]
    for p in delen[1:]:
        p = shapely.geometry.polygon.orient(p, 1)
        extra.append(list(p.exterior.coords)[:-1])
        extra += [list(r.coords)[:-1] for r in p.interiors]
    for stuk in extra:
        # dichtstbijzijnde punten
        beste = None
        for i, a in enumerate(ring):
            for j, b in enumerate(stuk):
                d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
                if beste is None or d < beste[0]:
                    beste = (d, i, j)
        _, i, j = beste
        lus = stuk[j:] + stuk[:j] + [stuk[j]]
        ring = ring[:i + 1] + lus + ring[i:]
    return ring


def gebieden(bron, land, peiljaar, definities, tol, marge=0.3, binnenland=(), bereik=KADER):
    """definities: lijst (naam, vorm, extra). Elk gebied krijgt het land binnen zijn vorm plus een strook
    zee eromheen, zodat eilanden voor de kust meekleuren. Gebieden van één peiljaar overlappen nooit en
    worden samen vereenvoudigd, zodat gedeelde grenzen precies gelijk blijven. De kust zelf zit niet in de
    ring: de app knipt de kleur af op het land van de ondergrond. Gebieden in `binnenland` liggen niet aan zee en
    krijgen geen strook: anders kan die strook als dun lijntje over ongekleurd land lopen."""
    kader = box(*bereik)
    bezet = Polygon()
    vormen = []
    for naam, vorm, *extra in definities:
        deel = vorm.intersection(land).difference(bezet)
        deel = MultiPolygon([p for p in polygonen(shapely.set_precision(deel, 1e-5)) if p.area > 2e-3])
        vormen.append((naam, deel, extra, vorm.difference(land).buffer(-0.01)))
        bezet = unary_union([bezet, deel])
    anders = MultiPolygon([p for p in polygonen(land.difference(bezet.buffer(0.003))) if p.area > 2e-3]).buffer(0.004)
    buren = [unary_union([anders] + [d.buffer(0.004) for _, d, _, _ in vormen if d is not eigen])
             for _, eigen, _, _ in vormen]
    genomen = Polygon()
    geos = []
    for (naam, deel, extra, zee), niet in zip(vormen, buren):
        if naam in binnenland:
            geheel = deel.difference(genomen)
        else:
            schort = deel.simplify(0.01).buffer(marge, quad_segs=3).difference(niet)
            geheel = unary_union([deel, schort, zee.difference(niet)]).intersection(kader).difference(genomen)
        geheel = MultiPolygon([Polygon(p.exterior, [r for r in p.interiors
                                                    if Polygon(r).intersection(niet).area > 0.002])
                               for p in polygonen(shapely.set_precision(geheel, 1e-5)) if p.area > 1e-3])
        geos.append(geheel)
        genomen = unary_union([genomen, geheel])
    geos = list(shapely.coverage_simplify(geos, tol, simplify_boundary=True))
    uit = []
    for (naam, _, extra, _), geo in zip(vormen, geos):
        uit.append([naam, rond(ring_uit(geo), 3)] + list(extra))
    return uit


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--data', required=True)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--alleen', choices=['ondergrond', 'grenzen'])
    args = parser.parse_args()
    bron = Bron(args.data)
    bestanden = {}
    if args.alleen != 'grenzen':
        europa = ondergrond(bron, '50m', EUROPA, 0.022, 2, 0.02,
                            ['ne_50m_lakes.geojson'], 0.12,
                            'ne_50m_rivers_lake_centerlines.geojson', 4, 0.05)
        bestanden |= schrijf_ondergrond(SITE / 'land-europa.js',
                                        'Natural Earth 1:50m (land, meren, rivieren), uitsnede Europa. Publiek domein.',
                                        EUROPA, europa)
        lage = ondergrond(bron, '10m', LAGE_LANDEN, 0.0012, 3, 0.00005,
                          ['ne_10m_lakes.geojson', 'ne_10m_lakes_europe.geojson'], 0.003,
                          'ne_10m_rivers_lake_centerlines.geojson', 8, 0.01)
        bestanden |= schrijf_ondergrond(SITE / 'land-lage-landen.js',
                                        'Natural Earth 1:10m (land, meren, rivieren), uitsnede Lage Landen. Publiek domein.',
                                        LAGE_LANDEN, lage)
    if args.alleen != 'ondergrond':
        bestanden |= handwerk.bouw(bron, gebieden)
    fout = False
    for pad, tekst in bestanden.items():
        if args.check:
            if not pad.exists() or pad.read_text() != tekst:
                print(f'Verouderd: {pad.relative_to(ROOT)}')
                fout = True
        else:
            pad.write_text(tekst)
            print(f'{pad.relative_to(ROOT)}: {len(tekst.encode()) / 1024:.1f} KB')
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
