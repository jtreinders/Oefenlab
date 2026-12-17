"""Bouwt de kaartgegevens voor Topografie (site/aardrijkskunde/topografie/data-*.js).

Gebruik:  python3 bouw.py --data /pad/naar/topobron [--check]
De brongegevens haal je eerst op met haal.py (zie README.md).

Per gebied (Nederland, Europa, Wereld) komt er één JavaScript-module met:
  gebied   naam, beginuitsnede, reliëfbeeld
  land     ondergrond (vlakken), grenzen (lijnen), meren (vlakken)
  items    alle plekken die je kunt aanwijzen of benoemen
  lijsten  welke plekken bij welke oefenlijst horen
  koppels  paren voor Koppelen (land - hoofdstad, provincie - hoofdstad)
"""
import argparse
import json
import math
import sqlite3
import sys
import unicodedata
from pathlib import Path

import numpy as np
import pyproj
import shapely
import shapely.ops
from shapely.geometry import box, shape, Point, Polygon, MultiPolygon, LineString
from shapely.ops import unary_union, linemerge, polylabel

HIER = Path(__file__).resolve().parent
sys.path.insert(0, str(HIER))
import namen  # noqa: E402

ROOT = HIER.parents[1]
UIT = ROOT / 'site' / 'aardrijkskunde' / 'topografie'

RELIEF = {  # zelfde beelden en bereik als Grenzen door de tijd (geschiedenis)
    'lage': ('relief-lage-landen.webp', [-4.5, 46.5, 14.5, 57.2]),
    'europa': ('relief-europa.webp', [-34, 20, 68, 74]),
    'wereld': ('relief-wereld.webp', [-180, -90, 180, 90]),
}


# ---------- hulpfuncties ----------
def lees(data, naam):
    return json.loads((data / naam).read_text())['features']


def slug(tekst):
    t = unicodedata.normalize('NFKD', tekst).encode('ascii', 'ignore').decode().lower()
    return ''.join(c if c.isalnum() else '-' for c in t).strip('-').replace('--', '-')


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


def codeer(coords, k):
    uit, vx, vy = [], 0, 0
    for x, y in coords:
        ix, iy = round(x * k), round(y * k)
        if uit and ix == vx and iy == vy:
            continue
        uit += [ix - vx, iy - vy]
        vx, vy = ix, iy
    return uit


def vlakken(geo, k, min_opp):
    """(Multi)polygoon -> [[ring, gat, ...], ...] gecodeerd."""
    uit = []
    for p in polygonen(geo):
        if p.area < min_opp:
            continue
        ringen = [codeer(p.exterior.coords, k)]
        ringen += [codeer(r.coords, k) for r in p.interiors if Polygon(r).area >= min_opp]
        ringen = [r for r in ringen if len(r) >= 8]
        if ringen and len(ringen[0]) >= 8:
            uit.append(ringen)
    return uit


def samen(delen):
    """Voeg lijnstukken samen tot zo lang mogelijke lijnen."""
    los = [l for d in delen for l in lijnen(d)]
    if len(los) == 1:
        return los[0]
    return linemerge(los)


def lijnstukken(geo, k):
    return [c for c in (codeer(l.coords, k) for l in lijnen(geo)) if len(c) >= 4]


def anker_vlak(geo, kader=None):
    delen = polygonen(geo.intersection(kader) if kader is not None else geo)
    groot = max(delen, key=lambda p: p.area)
    p = polylabel(groot, tolerance=max(groot.length / 2000, 1e-4))
    return [round(p.x, 3), round(p.y, 3)]


def anker_lijn(geo):
    langst = max(lijnen(geo), key=lambda l: l.length)
    p = langst.interpolate(0.5, normalized=True)
    return [round(p.x, 3), round(p.y, 3)]


def getal(n):
    return f'{n:,}'.replace(',', '.')


def miljoen(n):
    if n >= 1_000_000:
        m = n / 1_000_000
        tekst = f'{m:.1f}'.replace('.', ',') if m < 100 else f'{round(m)}'
        return f'ongeveer {tekst.removesuffix(",0")} miljoen'
    return f'ongeveer {getal(round(n, -3))}'


def item(id_, naam, laag, vorm, geo, anker, feit=None, alias=None):
    i = {'id': id_, 'naam': naam, 'laag': laag, 'vorm': vorm, 'geo': geo, 'anker': anker}
    if feit:
        i['feit'] = feit
    alias = [a for a in (alias or []) if a != naam]
    if alias:
        i['alias'] = alias
    return i


def simpel_vlak(geo, tol, kader=None):
    if kader is not None:
        geo = geo.intersection(kader)
    return shapely.make_valid(geo.simplify(tol, preserve_topology=True))


def landen_dekking(geos, tol):
    """Vereenvoudig landen samen, zodat gedeelde grenzen gelijk blijven."""
    geos = [MultiPolygon(polygonen(shapely.make_valid(shapely.set_precision(g, 1e-6)))) for g in geos]
    return [shapely.make_valid(g) for g in shapely.coverage_simplify(geos, tol, simplify_boundary=True)]


def grenslijnen(landen, land):
    """Landsgrenzen zonder de kust."""
    randen = unary_union([g.boundary for g in landen])
    kust = land.boundary.buffer(1e-4)
    return samen([randen.difference(kust)])


# ---------- Natural Earth hulp ----------
class NE:
    def __init__(self, data):
        self.data = data
        self._c = {}

    def __call__(self, naam):
        if naam not in self._c:
            self._c[naam] = lees(self.data, naam + '.geojson')
        return self._c[naam]

    def landen(self, schaal):
        return {f['properties']['ADM0_A3']: (f['properties'], shape(f['geometry']))
                for f in self(f'ne_{schaal}_admin_0_countries')}

    def hoofdsteden(self):
        uit = {}
        for f in self('ne_10m_populated_places_simple'):
            p = f['properties']
            if p['featurecla'] == 'Admin-0 capital':
                uit[p['adm0_a3']] = (p['name'], [round(p['longitude'], 3), round(p['latitude'], 3)])
        return uit

    def zee(self, naam):
        delen = [shape(f['geometry']) for f in self('ne_10m_geography_marine_polys') if f['properties']['name'] == naam]
        return unary_union(delen) if delen else None

    def regio(self, naam, klasse=None):
        delen = [shape(f['geometry']) for f in self('ne_10m_geography_regions_polys')
                 if f['properties']['NAME'] == naam and (klasse is None or f['properties']['FEATURECLA'] == klasse)]
        return unary_union(delen) if delen else None

    def rivier(self, bronnamen, kader):
        k = box(*kader)
        delen = [shape(f['geometry']) for f in self('ne_10m_rivers_lake_centerlines')
                 if f['properties'].get('name') in bronnamen and shape(f['geometry']).intersects(k)]
        return samen(delen) if delen else None


def land_items(ne_landen, codes, hoofdsteden, kader, tol, k, min_opp, dekking=None):
    """Landen en hun hoofdsteden als items, plus de koppels."""
    items, paren, weg = [], [], {}
    for code in codes:
        props, geo = ne_landen[code]
        geo = dekking[code] if dekking else simpel_vlak(geo, tol, kader)
        naam = namen.LAND_NAAM.get(code, props['NAME_NL'])
        feit = f'{miljoen(props["POP_EST"]).capitalize()} inwoners (schatting {props["POP_YEAR"]}, Natural Earth).'
        hs = hoofdsteden.get(code)
        hs_naam = None
        if hs and code not in namen.HOOFDSTAD_WEG:
            hs_naam = namen.HOOFDSTAD_NAAM.get(hs[0], hs[0])
            feit += f' Hoofdstad: {hs_naam}.'
        elif code in namen.HOOFDSTAD_WEG:
            weg[naam] = namen.HOOFDSTAD_WEG[code]
        geo_k = vlakken(geo, k, min_opp)
        if not geo_k:  # te klein na vereenvoudiging: houd het grootste deel
            geo_k = vlakken(max(polygonen(geo), key=lambda p: p.area), k, 0)
        lid = 'ld-' + code.lower()
        items.append(item(lid, naam, 'landen', 'vlak', geo_k, anker_vlak(geo, kader),
                          feit, namen.LAND_ALIAS.get(code)))
        if hs_naam:
            hid = 'hs-' + slug(hs_naam)
            items.append(item(hid, hs_naam, 'hoofdsteden', 'punt', hs[1], hs[1], f'Hoofdstad van {(namen.LAND_LIDWOORD[naam] + " ") if naam in namen.LAND_LIDWOORD else ""}{naam}.',
                              namen.HOOFDSTAD_ALIAS.get(hs_naam)))
            paren.append([lid, hid])
    return items, paren, weg


# ---------- Nederland ----------
_RD = pyproj.Transformer.from_crs(28992, 4326, always_xy=True)


def rd_graden(geo):
    """RD-coördinaten (EPSG:28992) naar lengte en breedte."""
    return shapely.transform(geo, lambda c: np.column_stack(_RD.transform(c[:, 0], c[:, 1])))


class Top500:
    """Lagen uit TOP500NL (Kadaster, GeoPackage)."""
    def __init__(self, data):
        self.c = sqlite3.connect(data / 'top500nl.gpkg')

    def __call__(self, laag, waar='1=1', kolommen='nederlandse_naam'):
        for *rest, b in self.c.execute(f'select {kolommen}, geom from top500nl_{laag} where {waar}'):
            kop = 8 + {0: 0, 1: 32, 2: 48, 3: 48, 4: 64}[(b[3] >> 1) & 7]
            yield rest, shapely.force_2d(shapely.from_wkb(bytes(b[kop:])))


def plaatsen_nl(data, top500):
    """Naam -> lijst van (inwoners, punt in RD, bron). Het punt is het midden van het grootste vlak van de woonkern."""
    uit = {}
    for laag in ('plaats_vlak', 'plaats_punt'):
        for (naam, inw), g in top500(laag, kolommen='nederlandse_naam, aantal_inwoners'):
            uit.setdefault(naam, []).append((inw or 0, g.area, g.centroid, 'Kadaster'))
    kernen = {}
    for f in lees(data, 'cbs-kernen-2021.geojson'):
        kernen.setdefault(f['properties']['naam2021'], f['properties'])
    for naam, delen in namen.CBS_KERNEN.items():
        ks = [kernen[d] for d in delen]
        uit[naam] = [(sum(k['aantalInwoners'] for k in ks), 0, Point(ks[0]['xKern'], ks[0]['yKern']), 'CBS, 2021')]
    d = json.loads((data / 'zaandam.json').read_text())['response']['docs'][0]
    assert d['woonplaatsnaam'] == 'Zaandam'
    uit['Zaandam'] = [(0, 0, shapely.from_wkt(d['centroide_rd']), 'BAG')]
    return uit


def nederland(ne, data):
    K = 1000
    kader = box(1.6, 49.9, 9.4, 54.5)
    gem = lees(data, 'cbs-gemeenten-2024.geojson')
    land_nl = unary_union([shape(f['geometry']) for f in gem if f['properties']['water'] == 'NEE']).buffer(0)
    water_cbs = unary_union([shape(f['geometry']) for f in gem if f['properties']['water'] == 'JA']).buffer(0)
    pdok = {f['properties']['naam']: shape(f['geometry']) for f in lees(data, 'pdok-provinciegebied.geojson')}
    nl_heel = unary_union(list(pdok.values()))

    # Ondergrond: buurlanden (Natural Earth 1:10m) tot aan de PDOK-grens, plus Nederland uit CBS.
    ne10 = ne.landen('10m')
    alle = unary_union([g for c, (p, g) in ne10.items() if g.intersects(kader)]).intersection(kader)
    buren = unary_union([g for c, (p, g) in ne10.items() if c != 'NLD' and g.intersects(kader)]).intersection(kader)
    buren = buren.buffer(0.03).intersection(alle).difference(nl_heel)
    provs = {n: g.intersection(land_nl) for n, g in pdok.items()}
    namen_p = list(provs)
    vereenv = landen_dekking([provs[n] for n in namen_p] + [buren], 0.002)
    provs = dict(zip(namen_p, vereenv[:-1]))
    buren = vereenv[-1]
    land = unary_union([buren] + list(provs.values()))
    grenzen = grenslijnen(vereenv, land)
    inwoners = {f['properties']['gemeentenaam']: f['properties']['aantal_inwoners'] for f in gem
                if f['properties']['water'] == 'NEE'}
    gemeente_geo = {f['properties']['gemeentenaam']: shape(f['geometry']) for f in gem if f['properties']['water'] == 'NEE'}

    # Inwoners per provincie: som van de gemeenten waarvan een binnenpunt in de provincie ligt.
    prov_inw = {n: 0 for n in pdok}
    for gnaam, g in gemeente_geo.items():
        p = g.representative_point()
        for n, pg in pdok.items():
            if pg.contains(p):
                prov_inw[n] += inwoners[gnaam]
                break

    # Ligging van een stad: gewogen midden van de buurten (inwoners x adressendichtheid²),
    # zodat het drukke centrum telt en niet de dorpen in dezelfde gemeente.
    buurten = lees(data, 'cbs-buurten-steden-2024.geojson')
    stad_punt = {}
    for gnaam in namen.nl_stad_gemeenten(gem):
        bs = [b for b in buurten if b['properties']['gemeentenaam'] == gnaam]
        som = sx = sy = 0
        for b in bs:
            inw = max(b['properties']['aantal_inwoners'] or 0, 0)
            dicht = max(b['properties']['omgevingsadressendichtheid'] or 0, 0)
            w = inw * dicht * dicht
            if w <= 0:
                continue
            c = shape(b['geometry']).centroid
            som += w
            sx += w * c.x
            sy += w * c.y
        if not som:
            raise SystemExit(f'Geen buurten voor {gnaam}: haal cbs-buurten-steden-2024.geojson opnieuw op.')
        stad_punt[gnaam] = [round(sx / som, 3), round(sy / som, 3)]

    items = []
    lijst = {k: [] for k in ['provincies', 'hoofdsteden', 'steden', 'wateren', 'rivieren', 'eilanden']}
    paren = []
    for n in namen.PROVINCIES:
        hs = namen.PROVINCIES[n]
        hs_naam = namen.STAD_NAAM.get(hs, hs)
        pid = 'pv-' + slug(n)
        items.append(item(pid, n, 'provincies', 'vlak', vlakken(provs[n], K, 2e-5), anker_vlak(provs[n]),
                          f'{miljoen(prov_inw[n]).capitalize()} inwoners (CBS, 2024). Hoofdstad: {hs_naam}.',
                          namen.PROVINCIE_ALIAS.get(n)))
        lijst['provincies'].append(pid)
    steden = namen.nl_stad_gemeenten(gem)
    grote = steden[:namen.AANTAL_STEDEN]
    stad_id = {}
    for g in steden:
        naam = namen.STAD_NAAM.get(g, g)
        sid = 'st-' + slug(naam)
        stad_id[g] = sid
        lagen = 'steden' if g in grote else 'hoofdsteden'
        provincie = next(p for p, h in namen.PROVINCIES.items() if h == g) if g in namen.PROVINCIES.values() else None
        feit = f'De gemeente {g} had in 2024 {getal(inwoners[g])} inwoners (CBS).'
        if provincie:
            feit += f' Hoofdstad van de provincie {provincie}.'
        it = item(sid, naam, lagen, 'punt', stad_punt[g], stad_punt[g], feit, namen.STAD_ALIAS.get(g))
        if provincie and g in grote:
            it['lagen'] = ['steden', 'hoofdsteden']
        items.append(it)
        if g in grote:
            lijst['steden'].append(sid)
    for n, hs in namen.PROVINCIES.items():
        lijst['hoofdsteden'].append(stad_id[hs])
        paren.append(['pv-' + slug(n), stad_id[hs]])

    for naam, (x, y) in namen.NL_WATEREN_CBS.items():
        stuk = next(p for p in polygonen(water_cbs) if p.contains(Point(x, y)))
        geo = simpel_vlak(stuk, 0.002)
        wid = 'wa-' + slug(naam)
        items.append(item(wid, naam, 'wateren', 'vlak', vlakken(geo, K, 2e-5), anker_vlak(geo)))
        lijst['wateren'].append(wid)
    for naam, bron in namen.NL_WATEREN_NE.items():
        geo = simpel_vlak(ne.zee(bron).difference(land), 0.004, box(2.0, 51.0, 7.4, 54.3))
        wid = 'wa-' + slug(naam)
        items.append(item(wid, naam, 'wateren', 'vlak', vlakken(geo, K, 1e-4),
                          anker_vlak(geo, box(3.0, 51.5, 7.0, 54.0))))
        lijst['wateren'].append(wid)
    nl_kader = box(2.5, 50.4, 7.6, 54)
    vaarweg = {}
    for f in lees(data, 'nwb-vaarwegen.geojson'):
        if f['properties']['vaktype'] == 'D':
            vaarweg.setdefault(f['properties']['vwg_naam'], []).append(shape(f['geometry']))
    for naam, delen in namen.NL_RIVIEREN.items():
        if delen is None:
            geo = ne.rivier([naam], (2.5, 50.4, 7.6, 54)).intersection(nl_kader)
        else:
            geo = samen([g for d in delen for g in vaarweg[d]])
            if naam == 'Rijn':  # het Duitse stuk uit Natural Earth, vanaf de grens
                duits = ne.rivier(['Rhine'], (2.5, 50.4, 7.6, 54)).intersection(nl_kader).difference(nl_heel)
                duits = max((l for l in lijnen(duits)), key=lambda l: l.length)
                eind = max((Point(c) for l in lijnen(geo) for c in (l.coords[0], l.coords[-1])), key=lambda p: p.x)
                kant = min((Point(duits.coords[0]), Point(duits.coords[-1])), key=lambda p: p.distance(eind))
                geo = samen([geo, duits, LineString([eind, kant])])
        geo = geo.simplify(0.0008 if delen else 0.002)
        rid = 'ri-' + slug(naam)
        items.append(item(rid, naam, 'rivieren', 'lijn', lijnstukken(geo, K), anker_lijn(geo),
                          namen.NL_WATER_FEIT.get(naam), namen.NL_WATER_ALIAS.get(naam)))
        lijst['rivieren'].append(rid)
    for naam in namen.WADDENEILANDEN:
        geo = simpel_vlak(gemeente_geo[naam], 0.0015)
        eid = 'ei-' + slug(naam)
        items.append(item(eid, naam, 'gebieden', 'vlak', vlakken(geo, K, 2e-5), anker_vlak(geo),
                          f'Het eiland is een eigen gemeente met {getal(inwoners[naam])} inwoners (CBS, 2024).'))
        lijst['eilanden'].append(eid)

    # ---------- plaatsen van de basislijst en extra plaatsen per provincie ----------
    top500 = Top500(data)
    bekend = plaatsen_nl(data, top500)
    per_naam = {i['naam']: i for i in items if i['vorm'] == 'punt'}
    prov_lijsten, basis_steden = [], []
    for pnaam in namen.PROVINCIES:
        pid = 'pv-' + slug(pnaam)
        ids = {'basis': [], 'extra': []}
        for soort, tabel in (('basis', namen.BASIS_PLAATSEN), ('extra', namen.EXTRA_PLAATSEN)):
            for naam in tabel[pnaam]:
                it = per_naam.get(naam)
                if it is None:
                    kies = [(i, o, rd_graden(p), b) for i, o, p, b in bekend.get(naam, [])]
                    kies = [k for k in kies if pdok[pnaam].contains(k[2])]
                    if not kies:
                        raise SystemExit(f'{naam} niet gevonden in {pnaam}')
                    inw, _, punt, bron = max(kies, key=lambda k: (k[0], k[1]))
                    xy = [round(punt.x, 3), round(punt.y, 3)]
                    feit = f'Plaats in de provincie {pnaam}.'
                    if naam == 'Zaandam':
                        feit += ' De grootste plaats van de gemeente Zaanstad.'
                    elif inw:
                        feit += f' {miljoen(inw).capitalize()} inwoners ({bron}).'
                    it = item('st-' + slug(naam), naam, 'steden' if soort == 'basis' else 'plaatsen', 'punt', xy, xy,
                              feit, namen.PLAATS_ALIAS.get(naam))
                    items.append(it)
                    per_naam[naam] = it
                it['prov'] = pid
                ids[soort].append(it['id'])
        basis_steden += ids['basis']
        w, z, o, n = provs[pnaam].bounds
        prov_lijsten.append({'id': 'pr-' + slug(pnaam), 'naam': namen.PROVINCIE_MENU.get(pnaam, pnaam),
                             'groep': 'provincie', 'provincie': pid,
                             'bereik': [round(v, 2) for v in (w - .03, z - .03, o + .03, n + .03)],
                             'basis': ids['basis'], 'items': ids['basis'] + ids['extra']})

    # ---------- gebieden en bijzondere plekken ----------
    corop = {f['properties']['statnaam']: rd_graden(shape(f['geometry'])) for f in lees(data, 'cbs-corop-2024.geojson')}
    vlak = {
        'Randstad': shapely.MultiPoint([per_naam[n]['geo'] for n in namen.RANDSTAD]).convex_hull.buffer(0.06),
        'Rijnmond': corop['Groot-Rijnmond'].intersection(land_nl),
        'Twente': corop['Twente'],
        'Zeeuws-Vlaanderen': corop['Zeeuwsch-Vlaanderen'].intersection(land_nl),
        'Haarlemmermeer': gemeente_geo['Haarlemmermeer'],
        'Veluwe': unary_union([rd_graden(shape(f['geometry'])).buffer(0.004) for f in lees(data, 'natura2000-veluwe.geojson')]).buffer(-0.004),
        'De Biesbosch': unary_union([rd_graden(shape(f['geometry'])).buffer(0.002) for f in lees(data, 'nationale-parken.geojson')]).buffer(-0.002),
        'Schiphol': unary_union([rd_graden(g) for _, g in top500('functioneel_gebied_vlak', "nederlandse_naam = 'Amsterdam Airport Schiphol'")]),
    }
    gebieden = []
    for naam, geo in vlak.items():
        geo = simpel_vlak(geo, 0.002)
        gid = 'ge-' + slug(naam)
        items.append(item(gid, naam, 'gebieden', 'vlak', vlakken(geo, K, 5e-5), anker_vlak(geo),
                          namen.GEBIED_FEIT[naam], namen.GEBIED_ALIAS.get(naam)))
        gebieden.append(gid)
    dijk = samen([rd_graden(g.intersection(box(131000, 549500, 152000, 568000)))
                  for _, g in top500('wegdeel_lijn', "awegnummer = 'A7'", 'naam')]).simplify(0.001)
    items.append(item('ge-afsluitdijk', 'Afsluitdijk', 'gebieden', 'lijn', lijnstukken(dijk, K), anker_lijn(dijk),
                      namen.GEBIED_FEIT['Afsluitdijk'], namen.GEBIED_ALIAS['Afsluitdijk']))
    berg = Point(*namen.VAALSERBERG)
    if berg.distance(nl_heel.boundary) > 0.003:
        raise SystemExit('Vaalserberg ligt niet op de grens')
    berg = [round(berg.x, 3), round(berg.y, 3)]
    it = item('ge-vaalserberg', 'Vaalserberg', 'gebieden', 'punt', berg, berg, namen.GEBIED_FEIT['Vaalserberg'])
    it['teken'] = 'berg'
    items.append(it)
    gebieden += ['ge-afsluitdijk', 'ge-vaalserberg']
    basis = (lijst['provincies'] + basis_steden + lijst['eilanden'] + gebieden
             + ['wa-' + slug(n) for n in ('IJsselmeer', 'Markermeer', 'Oosterschelde', 'Westerschelde', 'Waddenzee')]
             + ['ri-' + slug(n) for n in ('IJssel', 'Lek', 'Maas', 'Nederrijn', 'Waal', 'Amsterdam-Rijnkanaal',
                                          'Noordzeekanaal', 'Nieuwe Waterweg')])

    # Meren en plassen in het land, zodat de kaart meer houvast geeft.
    meren = []
    for _, g in top500('waterdeel_vlak', "type_water = 'meer, plas'"):
        if g.area > 1_200_000:
            meren += vlakken(simpel_vlak(rd_graden(g), 0.001).intersection(land), K, 5e-5)

    return {
        'gebied': {'id': 'nederland', 'naam': 'Nederland', 'bereik': [3.2, 50.7, 7.3, 53.65],
                   'relief': RELIEF['lage'], 'k': K},
        'land': vlakken(simpel_vlak(land, 0.0015), K, 2e-5),
        'grenzen': lijnstukken(grenzen, K),
        'meren': meren,
        'items': items,
        'lijsten': [
            {'id': 'provincies', 'naam': 'De 12 provincies', 'items': lijst['provincies']},
            {'id': 'hoofdsteden', 'naam': 'Provinciehoofdsteden', 'items': lijst['hoofdsteden']},
            {'id': 'steden', 'naam': f'{len(lijst["steden"])} grote steden', 'items': lijst['steden']},
            {'id': 'wateren', 'naam': 'Wateren', 'items': lijst['wateren']},
            {'id': 'rivieren', 'naam': 'Rivieren en kanalen', 'items': lijst['rivieren']},
            {'id': 'eilanden', 'naam': 'Waddeneilanden', 'items': lijst['eilanden']},
            {'id': 'gebieden', 'naam': 'Gebieden en bijzondere plekken', 'items': gebieden},
            {'id': 'basis', 'naam': f'Hele basislijst ({len(basis)} plekken)', 'items': basis},
        ] + prov_lijsten,
        'laagnamen': {'rivieren': 'Rivieren en kanalen', 'gebieden': 'Eilanden en gebieden'},
        'koppels': [{'id': 'provincie-hoofdstad', 'naam': 'Provincie en hoofdstad', 'soortA': 'provincie',
                     'paren': paren, 'lijsten': ['provincies', 'hoofdsteden']}],
        'weg': {},
    }


# ---------- Europa ----------
def europa(ne, data):
    K = 100
    kader = box(-34, 20, 68, 74)
    ne50 = ne.landen('50m')
    codes = [c for c, (p, g) in ne50.items() if g.intersects(kader)]
    dekking = dict(zip(codes, landen_dekking([ne50[c][1].intersection(kader) for c in codes], 0.03)))
    land = unary_union(list(dekking.values()))
    grenzen = grenslijnen(list(dekking.values()), land)
    meren = []
    for f in ne('ne_50m_lakes'):
        g = shape(f['geometry'])
        if g.intersects(kader) and g.area > 0.15:
            meren += vlakken(simpel_vlak(g, 0.03, kader), K, 0.02)
    items, paren, weg = land_items(ne50, namen.EUROPA_LANDEN, ne.hoofdsteden(), kader, 0.03, K, 0.001, dekking)
    lijst = {'landen': [i['id'] for i in items if i['laag'] == 'landen'],
             'hoofdsteden': [i['id'] for i in items if i['laag'] == 'hoofdsteden'],
             'eu': ['ld-' + c.lower() for c in namen.EU_LANDEN]}
    lijst['eu-hoofdsteden'] = [h for l, h in paren if l in lijst['eu']]
    for bron, naam in namen.EUROPA_ZEEEN.items():
        geo = simpel_vlak(ne.zee(bron), 0.04, kader)
        zid = 'ze-' + slug(naam)
        items.append(item(zid, naam, 'wateren', 'vlak', vlakken(geo, K, 0.005), anker_vlak(geo),
                          alias=namen.ZEE_ALIAS.get(naam)))
    lijst['zeeen'] = [i['id'] for i in items if i['laag'] == 'wateren']
    for naam, (bron, kd) in namen.EUROPA_RIVIEREN.items():
        geo = ne.rivier(bron, kd).simplify(0.02)
        rid = 'ri-' + slug(naam)
        items.append(item(rid, naam, 'rivieren', 'lijn', lijnstukken(geo, K), anker_lijn(geo),
                          alias=namen.RIVIER_ALIAS.get(naam)))
    lijst['rivieren'] = [i['id'] for i in items if i['laag'] == 'rivieren']
    for bron, naam in namen.EUROPA_GEBERGTEN.items():
        geo = simpel_vlak(ne.regio(bron), 0.03, kader)
        gid = 'gb-' + slug(naam)
        items.append(item(gid, naam, 'gebieden', 'vlak', vlakken(geo, K, 0.005), anker_vlak(geo),
                          alias=namen.GEBERGTE_ALIAS.get(naam)))
    lijst['gebergten'] = [i['id'] for i in items if i['laag'] == 'gebieden']
    return {
        'gebied': {'id': 'europa', 'naam': 'Europa', 'bereik': [-13, 33.5, 62, 71.5], 'relief': RELIEF['europa'], 'k': K},
        'land': vlakken(land, K, 0.004),
        'grenzen': lijnstukken(grenzen, K),
        'meren': meren,
        'items': items,
        'lijsten': [
            {'id': 'landen', 'naam': f'Alle {len(lijst["landen"])} landen', 'items': lijst['landen']},
            {'id': 'eu', 'naam': 'De 27 EU-landen', 'items': lijst['eu']},
            {'id': 'hoofdsteden', 'naam': 'Hoofdsteden', 'items': lijst['hoofdsteden']},
            {'id': 'eu-hoofdsteden', 'naam': 'Hoofdsteden van de EU-landen', 'items': lijst['eu-hoofdsteden']},
            {'id': 'zeeen', 'naam': 'Zeeën', 'items': lijst['zeeen']},
            {'id': 'rivieren', 'naam': 'Grote rivieren', 'items': lijst['rivieren']},
            {'id': 'gebergten', 'naam': 'Gebergten', 'items': lijst['gebergten']},
        ],
        'koppels': [{'id': 'land-hoofdstad', 'naam': 'Land en hoofdstad', 'soortA': 'land', 'paren': paren,
                     'lijsten': ['landen', 'eu', 'hoofdsteden', 'eu-hoofdsteden']}],
        'weg': weg,
    }


# ---------- Wereld ----------
def oppervlakte(g):
    R = 6371.0
    return shapely.transform(g, lambda c: [[math.radians(x) * R, math.sin(math.radians(y)) * R] for x, y in c]).area


def wereld(ne, data):
    K = 10
    kader = box(-180, -90, 180, 90)
    ne110 = ne.landen('110m')
    codes = list(ne110)
    dekking = dict(zip(codes, landen_dekking([ne110[c][1] for c in codes], 0.15)))
    land = unary_union(list(dekking.values()))
    grenzen = grenslijnen(list(dekking.values()), land)
    kandidaten = [c for c in codes if c not in namen.WERELD_NIET]
    opp = sorted(kandidaten, key=lambda c: -oppervlakte(ne110[c][1]))[:namen.WERELD_GROOT_OPP]
    inw = sorted(kandidaten, key=lambda c: -ne110[c][0]['POP_EST'])[:namen.WERELD_GROOT_INW]
    groot = sorted(set(opp) | set(inw), key=lambda c: namen.LAND_NAAM.get(c, ne110[c][0]['NAME_NL']))
    items, paren, weg = land_items(ne110, groot, ne.hoofdsteden(), kader, 0.15, K, 0, dekking)
    lijst = {'landen': [i['id'] for i in items if i['laag'] == 'landen'],
             'hoofdsteden': [i['id'] for i in items if i['laag'] == 'hoofdsteden']}
    delen = {}
    for f in ne('ne_10m_geography_regions_polys'):
        p = f['properties']
        if p['FEATURECLA'] == 'Continent' and p['NAME'] in namen.WERELDDELEN:
            delen.setdefault(namen.WERELDDELEN[p['NAME']], []).append(shape(f['geometry']))
    delen['Oceanië'] += [g for c, (p, g) in ne110.items() if p['CONTINENT'] == 'Oceania']
    for naam in ['Europa', 'Azië', 'Afrika', 'Noord-Amerika', 'Zuid-Amerika', 'Oceanië', 'Antarctica']:
        geo = simpel_vlak(unary_union(delen[naam]).buffer(0), 0.2)
        wid = 'wd-' + slug(naam)
        items.append(item(wid, naam, 'gebieden', 'vlak', vlakken(geo, K, 0.3), anker_vlak(geo, box(-180, -80, 180, 80)),
                          alias=namen.WERELDDEEL_ALIAS.get(naam)))
    lijst['werelddelen'] = [i['id'] for i in items if i['laag'] == 'gebieden']
    oceanen = {}
    for bron, naam in namen.OCEANEN.items():
        oceanen.setdefault(naam, []).append(ne.zee(bron))
    for naam, stukken in oceanen.items():
        geo = simpel_vlak(unary_union(stukken).buffer(0.01), 0.3)
        oid = 'oc-' + slug(naam)
        items.append(item(oid, naam, 'wateren', 'vlak', vlakken(geo, K, 0.5), anker_vlak(geo, box(-180, -70, 180, 80)),
                          alias=namen.OCEAAN_ALIAS.get(naam)))
    lijst['oceanen'] = [i['id'] for i in items if i['laag'] == 'wateren']
    for naam, (bron, kd) in namen.WERELD_RIVIEREN.items():
        geo = ne.rivier(bron, kd).simplify(0.1)
        rid = 'ri-' + slug(naam)
        items.append(item(rid, naam, 'rivieren', 'lijn', lijnstukken(geo, K), anker_lijn(geo),
                          alias=namen.RIVIER_ALIAS.get(naam)))
    lijst['rivieren'] = [i['id'] for i in items if i['laag'] == 'rivieren']
    return {
        'gebied': {'id': 'wereld', 'naam': 'Wereld', 'bereik': [-170, -58, 180, 84], 'relief': RELIEF['wereld'], 'k': K},
        'land': vlakken(land, K, 0.5),
        'grenzen': lijnstukken(grenzen, K),
        'meren': [],
        'items': items,
        'lijsten': [
            {'id': 'werelddelen', 'naam': 'Werelddelen', 'items': lijst['werelddelen']},
            {'id': 'oceanen', 'naam': 'Oceanen', 'items': lijst['oceanen']},
            {'id': 'landen', 'naam': f'{len(lijst["landen"])} grote landen', 'items': lijst['landen']},
            {'id': 'hoofdsteden', 'naam': 'Hoofdsteden van grote landen', 'items': lijst['hoofdsteden']},
            {'id': 'rivieren', 'naam': 'Grote rivieren', 'items': lijst['rivieren']},
        ],
        'koppels': [{'id': 'land-hoofdstad', 'naam': 'Land en hoofdstad', 'soortA': 'land', 'paren': paren,
                     'lijsten': ['landen', 'hoofdsteden']}],
        'weg': weg,
    }


# ---------- Caribisch deel van het Koninkrijk ----------
def caribisch(ne, data):
    K = 10000
    kader = box(-80, 5, -54, 24)
    def gb(code):
        g = shape(lees(data, f'geoboundaries-{code}.geojson')[0]['geometry'])
        return unary_union([d for d in polygonen(g) if d.area > 4e-6])
    klein = json.loads((data / 'saba-statia.json').read_text())
    sxm = shape(lees(data, 'sint-maarten.geojson')[0]['geometry']).buffer(0)
    smf = shape(json.loads((data / 'saint-martin.geojson').read_text())['geometry']).buffer(0).difference(sxm)
    bes = gb('BES')
    geo = {'Aruba': gb('ABW'), 'Bonaire': bes, 'Curaçao': gb('CUW'), 'Sint Maarten': sxm,
           'Saba': shape(klein['Saba']), 'Sint Eustatius': shape(klein['Sint Eustatius'])}
    # eerst de pixelranden licht afronden, dan vereenvoudigen
    geo = {n: simpel_vlak(g.buffer(0.0002).buffer(-0.0002), 0.00025) for n, g in geo.items()}
    smf = simpel_vlak(smf.buffer(0.0002).buffer(-0.0002), 0.00025)
    eigen = unary_union(list(geo.values()) + [smf])
    buren = [g.buffer(0) for _, g in ne.landen('10m').values()]
    buren = [g.intersection(kader) for g in buren if g.intersects(kader)]
    # de grove Natural Earth-versie van dezelfde eilanden weglaten
    buren = [d for g in buren for d in polygonen(g) if not d.intersects(eigen.buffer(0.02))]

    items, lijsten, paren = [], [], []
    for eiland, (feit, plekken) in namen.EILANDEN.items():
        eid = 'ei-' + slug(eiland)
        g = geo[eiland]
        it = item(eid, eiland, 'provincies', 'vlak', vlakken(g, K, 1e-7), anker_vlak(g), feit, namen.EILAND_ALIAS.get(eiland))
        items.append(it)
        ids = []
        for naam, soort, x, y, pf in plekken:
            if naam != 'Lac Bay' and g.distance(Point(x, y)) > 0.004:
                raise SystemExit(f'{naam} ligt niet op {eiland}')
            laag = {'hoofd': 'hoofdsteden', 'plaats': 'plaatsen'}.get(soort, 'gebieden')
            pl = item(f'cp-{slug(eiland)}-{slug(naam)}', naam, laag, 'punt', [x, y], [x, y], pf, namen.EILANDPLEK_ALIAS.get(naam))
            pl['prov'] = eid
            pl['bij'] = eiland
            if soort == 'berg':
                pl['teken'] = 'berg'
            items.append(pl)
            ids.append(pl['id'])
            if soort == 'hoofd':
                paren.append([eid, pl['id']])
        w, z, o, n = unary_union([g] + [Point(p[2], p[3]) for p in plekken]).bounds
        m = max(o - w, n - z) * .06
        lijsten.append({'id': 'el-' + slug(eiland), 'naam': eiland, 'provincie': eid,
                        'bereik': [round(v, 3) for v in (w - m, z - m, o + m, n + m)], 'items': ids})
    eilanden = [p[0] for p in paren]
    hoofd = [p[1] for p in paren]
    land = unary_union(buren + [eigen])
    grens = lijnstukken(samen([geo['Sint Maarten'].boundary.intersection(smf.buffer(0.0012))]).simplify(0.0003), K)
    return {
        'gebied': {'id': 'caribisch', 'naam': 'Caribisch deel van het Koninkrijk', 'bereik': [-70.8, 10.6, -62.2, 18.8],
                   'relief': None, 'k': K},
        'land': vlakken(land, K, 1e-7),
        'grenzen': grens,
        'meren': [],
        'items': items,
        'lijsten': [
            {'id': 'eilanden', 'naam': 'De zes eilanden', 'items': eilanden},
            {'id': 'hoofdplaatsen', 'naam': 'Hoofdsteden en hoofdplaatsen', 'items': hoofd},
        ] + lijsten,
        'koppels': [{'id': 'eiland-hoofdplaats', 'naam': 'Eiland en hoofdplaats', 'soortA': 'eiland', 'soortB': 'hoofdplaats', 'paren': paren,
                     'lijsten': ['eilanden', 'hoofdplaatsen']}],
        'weg': {},
        'laagnamen': {'provincies': 'Eilanden', 'hoofdsteden': 'Hoofdsteden en hoofdplaatsen', 'plaatsen': 'Plaatsen',
                      'gebieden': 'Bergen en bijzondere plekken'},
        'bijschriften': [{'naam': n, 'anker': [x, y]} for n, x, y in namen.CARIB_BIJSCHRIFT],
    }


# ---------- schrijven ----------
KOP = {
    'caribisch': 'Caribisch deel van het Koninkrijk: Aruba, Bonaire en Curaçao (geoBoundaries, CC BY 4.0), Sint Maarten (VROMI via HDX, '
                 'CC BY-IGO), Saint-Martin (geo.api.gouv.fr, Licence Ouverte), Saba en Sint Eustatius (ESA WorldCover 2021, CC BY 4.0), '
                 'plaatsen (GeoNames, CC BY 4.0), buurlanden (Natural Earth, publiek domein).',
    'nederland': 'Nederland: provincies, plaatsen, meren en Afsluitdijk (Kadaster/PDOK, CC BY 4.0), gemeenten, buurten, streken '
                 'en water (CBS/PDOK, CC BY 4.0), natuurgebieden (RVO/PDOK, publiek domein), vaarwegen (Rijkswaterstaat/PDOK), '
                 'buurlanden en zeeën (Natural Earth 1:10m, publiek domein).',
    'europa': 'Europa: landen, meren, zeeën, rivieren, gebergten en hoofdsteden (Natural Earth, publiek domein).',
    'wereld': 'Wereld: landen 1:110m, werelddelen, oceanen, rivieren en hoofdsteden (Natural Earth, publiek domein).',
}


def js(w):
    return json.dumps(w, separators=(',', ':'), ensure_ascii=False)


def schrijf(d):
    g = d['gebied']
    k = g['k']
    relief = {'bestand': g['relief'][0], 'bereik': g['relief'][1]} if g['relief'] else None
    gebied = {'id': g['id'], 'naam': g['naam'], 'bereik': g['bereik'], 'relief': relief}
    tekst = (f'// {KOP[g["id"]]}\n'
             '// Gemaakt met bronnen/topografie/bouw.py. Niet met de hand aanpassen.\n'
             '// Punten zijn compact opgeslagen: per ring het eerste punt en daarna verschillen, in 1/k graad.\n'
             f'const k={k};\n'
             'const d=r=>{const u=[];let x=0,y=0;for(let i=0;i<r.length;i+=2){x+=r[i];y+=r[i+1];u.push([x/k,y/k]);}return u;};\n'
             'const vl=v=>v.map(p=>p.map(d));\n'
             f'export const gebied = {js(gebied)};\n'
             f'export const land = vl({js(d["land"])});\n'
             f'export const grenzen = {js(d["grenzen"])}.map(d);\n'
             f'export const meren = vl({js(d["meren"])});\n'
             f'export const items = {js(d["items"])}.map(i=>({{...i,geo:i.vorm==="punt"?i.geo:i.vorm==="lijn"?i.geo.map(d):vl(i.geo)}}));\n'
             f'export const lijsten = {js(d["lijsten"])};\n'
             f'export const koppels = {js(d["koppels"])};\n'
             f'export const weggelaten = {js(d["weg"])};\n'
             + (f'export const laagnamen = {js(d["laagnamen"])};\n' if d.get('laagnamen') else '')
             + (f'export const bijschriften = {js(d["bijschriften"])};\n' if d.get('bijschriften') else ''))
    return UIT / f'data-{g["id"]}.js', tekst


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--data', required=True)
    ap.add_argument('--check', action='store_true')
    a = ap.parse_args()
    data = Path(a.data)
    ne = NE(data)
    fout = False
    totaal = 0
    for maak in (nederland, caribisch, europa, wereld):
        pad, tekst = schrijf(maak(ne, data))
        totaal += len(tekst.encode())
        if a.check:
            if not pad.exists() or pad.read_text() != tekst:
                print(f'Verouderd: {pad.relative_to(ROOT)}')
                fout = True
        else:
            pad.write_text(tekst)
            print(f'{pad.relative_to(ROOT)}: {len(tekst.encode()) / 1024:.1f} KB')
    print(f'Samen {totaal / 1024:.0f} KB' + (' (controle)' if a.check else ''))
    sys.exit(1 if fout else 0)


if __name__ == '__main__':
    main()
