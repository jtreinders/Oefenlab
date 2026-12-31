"""Bouwt site/geschiedenis/tweede-wereldoorlog/kaarten.js: drie kaarten (Europa, Azië, Nederland) in stukken met een status per moment.

  python3 bronnen/tweede-wereldoorlog/kaarten.py /pad/naar/kaartbron
  kaartbron: ne_50m_admin_0_countries.geojson en ne_10m_admin_1_states_provinces.geojson
  (https://github.com/nvkelso/natural-earth-vector, map geojson; publiek domein). Nodig: shapely 2.1 en node.

Duitsland, Oost-Pruisen en Polen vóór 1939 komen uit geschiedenis/tijdreislab/grenzen.js. De frontlijnen zijn eigen intekening in grove
stappen; ze zijn bedoeld voor het overzicht, niet om op te meten. Zie README.md."""
import json, math, subprocess, sys
from pathlib import Path
import shapely
from shapely.geometry import Polygon, MultiPolygon, MultiLineString, box, shape
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[2]
BRON = Path(sys.argv[1])
UIT = ROOT / 'site/geschiedenis/tweede-wereldoorlog/kaarten.js'
land = {}
for f in json.load(open(BRON / 'ne_50m_admin_0_countries.geojson'))['features']:
    land[f['properties']['ADM0_A3']] = shape(f['geometry']).buffer(0)
js = "import(process.argv[1]).then(m=>console.log(JSON.stringify(m.gebieden[1923])))"
g23 = {n: g for n, *g in json.loads(subprocess.check_output(['node', '-e', js, str(ROOT / 'site/geschiedenis/tijdreislab/grenzen.js')]))}


def ringen(x):
    """Zoekt in de opgeslagen vorm alle ringen [[lon, lat], …]."""
    if isinstance(x, list) and x and isinstance(x[0], list) and x[0] and isinstance(x[0][0], (int, float)):
        return [x]
    return [r for y in x if isinstance(y, list) for r in ringen(y)]


oud = {n: unary_union([Polygon(r).buffer(0) for r in ringen(g)]) for n, g in g23.items()}
alleen = lambda g: MultiPolygon([p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']) if not g.is_empty else MultiPolygon()


def snij(stukken, vlak):
    """Knipt elk stuk in een deel binnen en een deel buiten het vlak."""
    uit = []
    for n, g in stukken:
        for d in (g.intersection(vlak), g.difference(vlak)):
            d = alleen(d)
            if d.area > .02:
                uit.append((n, d))
    return uit


def west(punten):
    """Vlak ten westen van een lijn die van noord naar zuid loopt."""
    return Polygon([(-40, punten[0][1] + 20), (punten[0][0], punten[0][1] + 20)] + punten + [(punten[-1][0], punten[-1][1] - 20), (-40, punten[-1][1] - 20)]).buffer(0)


def pad(g, proj):
    uit = []
    for p in getattr(g, 'geoms', [g]):
        for r in [p.exterior, *p.interiors]:
            c = [proj(*q) for q in r.coords]
            t = [f'{x:.1f} {y:.1f}'.replace('.0', '') for x, y in c]
            t = [q for i, q in enumerate(t) if i == 0 or q != t[i - 1]]
            if len(t) > 3:
                uit.append('M' + 'L'.join(t[:-1]) + 'Z')
    return ''.join(uit)


def maak(stukken, status, venster, proj, tol):
    stukken = [(n, alleen(g.intersection(venster))) for n, g in stukken]
    stukken = [(n, g) for n, g in stukken if not g.is_empty]
    simp = shapely.coverage_simplify([g for _, g in stukken], tol)
    groep, heel = {}, {}
    for (n, oudg), g in zip(stukken, simp):
        heel.setdefault(n, []).append(g)
        groep.setdefault((n, status(n, oudg.representative_point(), max(oudg.geoms, key=lambda p: p.area).representative_point())), []).append(pad(g, proj))
    # landsgrenzen apart, zodat de naden tussen stukken van één land niet te zien zijn
    heel = {n: unary_union(g) for n, g in heel.items()}
    namen, lijn = list(heel), []
    for i, a in enumerate(namen):
        for b in namen[i + 1:]:
            if heel[a].intersects(heel[b]):
                k = heel[a].boundary.intersection(heel[b].boundary)
                k = [x for x in getattr(k, 'geoms', [k]) if x.geom_type == 'LineString']
                if not k:
                    continue
                d = shapely.line_merge(MultiLineString(k))
                lijn += ['M' + 'L'.join('%.0f %.0f' % proj(*q) for q in x.coords) for x in getattr(d, 'geoms', [d]) if len(x.coords) > 1]
    return [[n, s, ''.join(d)] for (n, s), d in groep.items() if ''.join(d)] + [['grens', '', ''.join(lijn)]]


# ---------- Europa ----------
def lcc(lat1, lat2, lat0, lon0):
    r = math.radians
    n = math.log(math.cos(r(lat1)) / math.cos(r(lat2))) / math.log(math.tan(math.pi / 4 + r(lat2) / 2) / math.tan(math.pi / 4 + r(lat1) / 2))
    F = math.cos(r(lat1)) * math.tan(math.pi / 4 + r(lat1) / 2) ** n / n
    rho = lambda la: F / math.tan(math.pi / 4 + r(la) / 2) ** n
    return lambda lo, la: (rho(la) * math.sin(n * r(lo - lon0)), rho(lat0) - rho(la) * math.cos(n * r(lo - lon0)))


L = lcc(40, 58, 47, 17)
S = 620
eu = lambda lo, la: (222 + S * L(lo, la)[0], 186 - S * L(lo, la)[1])
DE = unary_union([oud['Duitsland'], oud['Oost-Pruisen (Duitsland)']])
PL = oud['Polen']
alle = unary_union(list(land.values()))
rest = lambda *k: unary_union([land[x] for x in k]).difference(DE).difference(PL)
E = {'Duitsland': unary_union([DE.intersection(alle), land['AUT']]).difference(land['CZE']), 'Polen': PL.intersection(alle),
     'Danzig': land['POL'].difference(DE).difference(PL),
     'Sovjet-Unie': rest('RUS', 'BLR', 'UKR', 'GEO', 'ARM', 'AZE', 'KAZ'), 'Moldavië': rest('MDA'), 'Baltische landen': rest('EST', 'LVA', 'LTU'),
     'Joegoslavië': rest('SRB', 'HRV', 'BIH', 'SVN', 'MKD', 'MNE', 'KOS')}
for n, *k in [('Tsjechië', 'CZE'), ('Slowakije', 'SVK'), ('Nederland', 'NLD'), ('België', 'BEL', 'LUX'), ('Frankrijk', 'FRA'), ('Groot-Brittannië', 'GBR', 'MLT', 'CYP', 'IMN'),
              ('Ierland', 'IRL'), ('Spanje', 'ESP', 'AND'), ('Portugal', 'PRT'), ('Zwitserland', 'CHE', 'LIE'), ('Zweden', 'SWE'), ('Noorwegen', 'NOR'), ('Denemarken', 'DNK'),
              ('Finland', 'FIN', 'ALD'), ('Italië', 'ITA', 'SMR', 'VAT'), ('Albanië', 'ALB'), ('Hongarije', 'HUN'), ('Roemenië', 'ROU'), ('Bulgarije', 'BGR'), ('Griekenland', 'GRC'),
              ('Turkije', 'TUR'), ('Libië', 'LBY'), ('Tunesië', 'TUN'), ('Algerije', 'DZA'), ('Marokko', 'MAR'), ('Egypte', 'EGY'), ('Syrië en Libanon', 'SYR', 'LBN'),
              ('Midden-Oosten', 'ISR', 'PSX', 'JOR', 'IRQ', 'SAU', 'KWT'), ('Iran', 'IRN')]:
    E[n] = rest(*k)
# frontlijnen, van noord naar zuid
POLEN39 = west([(22.6, 54.5), (22.9, 53.9), (21.7, 53.0), (22.6, 52.4), (23.6, 52.1), (23.6, 51.5), (24.0, 50.8), (23.0, 50.4), (22.6, 49.8), (22.7, 49.0)])
F41 = west([(30.9, 60.2), (30.9, 59.6), (32, 58.6), (33, 57.2), (35.9, 56.9), (36.9, 55.8), (37.3, 54.2), (37.6, 52), (37.6, 50), (38.6, 48.3), (38.8, 47.2), (36.5, 45.6), (36.5, 44.5)])
F42 = west([(30.9, 60.2), (30.9, 59.6), (32, 58.4), (32.4, 57), (34.3, 56.3), (34.8, 54.5), (36.8, 53), (38.8, 51.9), (39.6, 50.8), (42.2, 49.7), (44.2, 49.1), (44.4, 48.5), (44.8, 46.5), (45, 43.6), (42, 43.3), (38.6, 44.3), (37.5, 44)])
F43 = west([(30.6, 60.2), (30.8, 59.6), (31.3, 58.4), (30.6, 56), (30.9, 54.4), (30.2, 52.6), (28.9, 51.6), (29.5, 50), (31.9, 49.2), (33.4, 48.3), (34.8, 47.6), (33.6, 46.5), (36.6, 45.9), (36.6, 44)])
F44 = west([(26.8, 59.8), (26.6, 58), (25.4, 57), (23.6, 56.2), (22.8, 55), (22.4, 53.8), (21.3, 52.6), (21.4, 51.3), (21.6, 50.4), (21.9, 49.5), (24.2, 48.4), (25.6, 47.6), (23.6, 46.4), (21.4, 46.2), (21.2, 45), (22.6, 43.8), (22.4, 41)])
F45O = west([(14.3, 54.3), (14.4, 53.2), (14.6, 52.2), (15.1, 51.2), (17.2, 50.4), (18.8, 49.6), (19.8, 48.7), (18.5, 47.9), (17.6, 46.8), (18.2, 45.8), (18.6, 44.6), (18.2, 43.4), (17, 42.8), (15, 42)])
F45W = west([(5.0, 51.72), (5.9, 51.85), (6.2, 51.3), (6.3, 50.5), (6.6, 49.6), (8, 49), (7.7, 47.6), (7, 46), (7.6, 44.4), (7.6, 43.5)])
F44W = west([(3.3, 51.5), (4.6, 51.35), (5.6, 51.1), (6.1, 50.8), (6.1, 49.8), (6.2, 49), (6.9, 48.2), (6.9, 47.4), (7, 46), (7.2, 44.2), (7.6, 43.5)])
VICHY = Polygon([(-1.6, 43), (-.9, 43.3), (-.3, 45), (.5, 46.3), (.8, 47.2), (2.4, 46.9), (3.8, 46.8), (5.6, 46.9), (6.1, 46.4), (8, 46), (8, 42), (10, 43.2), (10, 41), (3, 42)]).buffer(0)
ITAL43 = Polygon([(8, 36), (19, 36), (19, 42), (14.6, 42.3), (14, 41.6), (13.6, 41.2), (10.5, 41.2), (10.5, 43.2), (8, 43.2)])
ITAL44 = Polygon([(8, 36), (19, 36), (19, 43.9), (13.2, 44), (11.5, 44.1), (10.1, 43.9), (9.9, 43.2), (8, 43.2)])
ALAMEIN = box(24, 20, 28.95, 32)
stuk = [(n, alleen(g.buffer(0))) for n, g in E.items()]
for v in (POLEN39, F41, F42, F43, F44, F45O, F45W, F44W, VICHY, ITAL43, ITAL44, ALAMEIN):
    doel = {id(POLEN39): ('Polen',), id(VICHY): ('Frankrijk',), id(ITAL43): ('Italië',), id(ITAL44): ('Italië',), id(ALAMEIN): ('Egypte',), id(F44W): ('Frankrijk', 'België', 'Nederland'), id(F45W): ('Frankrijk', 'België', 'Nederland', 'Duitsland'),
            id(F45O): ('Duitsland', 'Polen', 'Danzig', 'Slowakije', 'Hongarije', 'Joegoslavië', 'Tsjechië'), id(F44): ('Baltische landen', 'Polen', 'Sovjet-Unie', 'Duitsland', 'Hongarije', 'Slowakije', 'Joegoslavië')}.get(id(v), ('Sovjet-Unie',))
    stuk = snij([s for s in stuk if s[0] in doel], v) + [s for s in stuk if s[0] not in doel]
#        sep39 okt39 jul40 jun41 dec41 okt42 dec43 sep44 feb45 mei45
VAST = {'Duitsland': 'dddddddddg', 'Danzig': 'dddddddddg', 'Tsjechië': 'bbbbbbbbbg', 'Slowakije': 'dddddddddg', 'Polen': 'gbbbbbbbbg', 'Sovjet-Unie': 'ssssgggggg', 'Moldavië': 'nnssdddggg',
        'Baltische landen': 'nnssbbbbgg', 'Joegoslavië': 'nnnbbbbbbg', 'Nederland': 'nnbbbbbbbg', 'België': 'nnbbbbbggg', 'Frankrijk': 'ggbbbbbggg', 'Groot-Brittannië': 'g' * 10,
        'Ierland': 'n' * 10, 'Spanje': 'n' * 10, 'Portugal': 'n' * 10, 'Zwitserland': 'n' * 10, 'Zweden': 'n' * 10, 'Turkije': 'n' * 10, 'Noorwegen': 'nnbbbbbbbg', 'Denemarken': 'nnbbbbbbbg',
        'Finland': 'nnnndddggg', 'Italië': 'nnddddbbbg', 'Albanië': 'bbbbbbbbgg', 'Hongarije': 'nnnddddddg', 'Roemenië': 'nnnddddggg', 'Bulgarije': 'nnnddddggg', 'Griekenland': 'nnnbbbbbgg',
        'Libië': 'nnddddgggg', 'Tunesië': 'ggnnnngggg', 'Algerije': 'ggnnnngggg', 'Marokko': 'ggnnnngggg', 'Egypte': 'g' * 10, 'Syrië en Libanon': 'ggnngggggg', 'Midden-Oosten': 'g' * 10, 'Iran': 'nnnngggggg'}


def status(n, p, _):
    s = list(VAST[n])
    if n == 'Polen':
        if not POLEN39.contains(p): s[1] = s[2] = s[3] = 's'
        if not F44.contains(p): s[7] = 'g'
        if not F45O.contains(p): s[8] = 'g'
    if n == 'Sovjet-Unie':
        for i, f in ((4, F41), (5, F42), (6, F43), (7, F44)):
            if f.contains(p): s[i] = 'b'
    if n == 'Baltische landen' and not F44.contains(p): s[7] = 'g'
    if n == 'Joegoslavië' and not F45O.contains(p): s[8] = 'g'
    if n in ('Duitsland', 'Danzig', 'Hongarije', 'Slowakije') and (not F45O.contains(p) or F45W.contains(p)): s[8] = 'g'
    if n in ('Nederland', 'België', 'Frankrijk'):
        if F45W.contains(p): s[8] = 'g'
        elif n == 'Nederland': s[8] = 'b'
        if not F44W.contains(p) and n != 'België': s[7] = 'b'
    if n == 'Frankrijk' and VICHY.contains(p): s[2:6] = 'nnnn'
    if n == 'Frankrijk' and p.x > 8.4 and p.y < 43.2: s[6] = s[7] = 'g'   # Corsica
    if n == 'Italië':
        if ITAL43.contains(p): s[6] = 'g'
        if ITAL44.contains(p): s[7] = s[8] = 'g'
    if n == 'Egypte' and ALAMEIN.contains(p): s[5] = 'b'
    return ''.join(s)


EUROPA = maak(stuk, status, box(-24, 24, 78, 69), eu, .07)

# ---------- Azië ----------
az = lambda lo, la: (8 + ((lo if lo > 0 else lo + 360) - 88) * 3.62, 212 - la * 3.75)
A = {}
for n, *k in [('Japan', 'JPN', 'KOR', 'PRK', 'TWN'), ('Rusland', 'RUS'), ('Mongolië', 'MNG'), ('Thailand', 'THA'), ('Indochina', 'VNM', 'LAO', 'KHM'), ('Birma', 'MMR'), ('India', 'IND', 'BGD', 'BTN', 'NPL'),
              ('Malakka', 'MYS', 'SGP', 'BRN'), ('Filipijnen', 'PHL'), ('Nederlands-Indië', 'IDN', 'TLS'), ('Nieuw-Guinea', 'PNG', 'SLB'), ('Australië', 'AUS'), ('China', 'CHN', 'HKG', 'MAC'), ('Hawaï', 'USA')]:
    A[n] = unary_union([land[x] for x in k if x in land])
MANTSJ = Polygon([(118, 54), (119.5, 49), (116, 46.5), (118, 42.5), (119.8, 40), (125, 39.5), (132, 42), (136, 48), (127, 54)])
KUST = Polygon([(110, 42), (110.5, 38), (111, 35), (114, 34.5), (114.5, 31), (112, 30), (116, 29.5), (119.5, 29.5), (125, 31), (123, 38), (119.8, 40), (118, 42.5)])
KANTON = Polygon([(112.5, 21), (112.5, 23.8), (114.8, 23.8), (115, 21)])
HAINAN = box(108.3, 18, 111.2, 20.2)
NG = Polygon([(130, 2), (156, -2), (156.5, -8.5), (148.5, -9.0), (147, -8.4), (141, -5.8), (138, -7.6), (130, -8.5)])
astuk = [(n, alleen(g.buffer(0))) for n, g in A.items()]
for v, d in ((MANTSJ, 'China'), (unary_union([KUST, KANTON, HAINAN]).difference(MANTSJ), 'China'), (NG, 'Nieuw-Guinea')):
    astuk = snij([s for s in astuk if s[0] == d], v) + [s for s in astuk if s[0] != d]
#        dec41 aug42 aug45
AV = {'Japan': 'ddd', 'Rusland': 'nnn', 'Mongolië': 'nnn', 'Thailand': 'ndd', 'Indochina': 'bbb', 'Birma': 'gbg', 'India': 'ggg', 'Malakka': 'gbb', 'Filipijnen': 'gbg', 'Nederlands-Indië': 'gbb',
      'Nieuw-Guinea': 'ggg', 'Australië': 'ggg', 'China': 'ggg', 'Hawaï': 'ggg'}


def astatus(n, p, _):
    if n == 'China' and (MANTSJ.contains(p) or KUST.contains(p) or KANTON.contains(p) or HAINAN.contains(p)): return 'bbb'
    if n == 'Nieuw-Guinea' and NG.contains(p): return 'gbg'
    return AV[n]


AZIE = maak(astuk, astatus, unary_union([box(80, -40, 180, 58), box(-162, 18, -154, 23)]), az, .22)

# ---------- Nederland ----------
nlp = lambda lo, la: (96 + (lo - 3.1) * 62.5, 322 - (la - 50.62) * 101.5)
prov = [(f['properties'], shape(f['geometry']).buffer(0)) for f in json.load(open(BRON / 'ne_10m_admin_1_states_provinces.geojson'))['features'] if f['properties'].get('adm0_a3') in ('NLD', 'BEL', 'DEU')]
nlprov = [g for q, g in prov if q['adm0_a3'] == 'NLD' and g.intersects(box(3, 50, 8, 54))]
NLD = unary_union(nlprov).intersection(box(3, 50, 8, 54))
meren = json.loads(subprocess.check_output(['node', '-e', "import(process.argv[1]).then(m=>console.log(JSON.stringify(m.meren)))", str(ROOT / 'site/geschiedenis/land-lage-landen.js')]))
NLD = NLD.difference(unary_union([Polygon(r).buffer(0) for n, *g in meren if 'sselmeer' in n or 'arker' in n for r in ringen(g)] or [Polygon()]))
NLD = NLD.difference(Polygon([(5.0, 52.22), (5.0, 52.6), (5.62, 52.62), (5.86, 52.56), (5.8, 52.42), (5.55, 52.33), (5.37, 52.29), (5.25, 52.3)]))   # Flevoland was nog water
ZUID = Polygon([(3, 51.63), (4.1, 51.63), (4.4, 51.70), (4.75, 51.73), (5.1, 51.73), (5.4, 51.8), (5.6, 51.9), (5.85, 51.95), (6.0, 51.87), (5.98, 51.73), (6.12, 51.6), (6.15, 51.4), (5.98, 51.22), (5.9, 51.1), (6.0, 51.0), (6.3, 50.9), (6.3, 50), (3, 50)])
WESTNL = Polygon([(3, 54), (7.5, 54), (7.5, 53.44), (5.4, 53.3), (5.3, 53.0), (5.35, 52.5), (5.3, 52.28), (5.42, 52.15), (5.56, 52.04), (5.6, 51.94), (5.5, 51.85), (5.4, 51.7), (3, 51.5)])
nstuk = [('Nederland', alleen(NLD))]
for v in (ZUID, WESTNL):
    nstuk = snij(nstuk, v)
for k in ('BEL', 'DEU'):
    nstuk.append((k, alleen(unary_union([g for q, g in prov if q['adm0_a3'] == k]).buffer(0).difference(NLD.buffer(.004)))))
#        sep44 nov44 20apr45 5mei45
nstat = lambda n, p, _: 'xxxx' if n != 'Nederland' else 'bggg' if ZUID.contains(p) else 'bbbg' if WESTNL.contains(p) else 'bbgg'
NL = maak(nstuk, nstat, box(1.6, 50.6, 9.3, 53.8), nlp, .008)

plek = lambda pr, **k: {n: [round(v) for v in pr(*c)] for n, c in k.items()}
data = {'EUROPA': EUROPA, 'AZIE': AZIE, 'NEDERLAND': NL,
        'P_EUROPA': plek(eu, Berlijn=(13.4, 52.5), Londen=(-.1, 51.5), Parijs=(2.35, 48.85), Moskou=(37.6, 55.75), Stalingrad=(44.5, 48.7), Warschau=(21, 52.2), Rome=(12.5, 41.9), Normandie=(-.9, 49.4), Leningrad=(30.3, 59.9),
                         Auschwitz=(19.2, 50.03), Sobibor=(23.6, 51.45), Westerbork=(6.6, 52.9), Rotterdam=(4.5, 51.9), Bergen=(9.9, 52.75), Theresienstadt=(14.15, 50.5), Amsterdam=(4.9, 52.4)),
        'P_AZIE': plek(az, PearlHarbor=(-157.9, 21.4), Tokio=(139.7, 35.7), Hiroshima=(132.5, 34.4), Nagasaki=(129.9, 32.75), Batavia=(106.8, -6.2), Singapore=(103.8, 1.35), Birmaspoor=(98.6, 14.6)),
        'P_NL': plek(nlp, Amsterdam=(4.9, 52.37), Rotterdam=(4.48, 51.92), Arnhem=(5.9, 51.98), Nijmegen=(5.86, 51.84), Eindhoven=(5.48, 51.44), Westerbork=(6.61, 52.92), Wageningen=(5.67, 51.97), Maastricht=(5.7, 50.85), Groningen=(6.57, 53.22), DenHaag=(4.3, 52.07))}
UIT.parent.mkdir(parents=True, exist_ok=True)
UIT.write_text('/* Gemaakt met bronnen/tweede-wereldoorlog/kaarten.py. Niet met de hand aanpassen. Landen: Natural Earth (publiek domein); fronten: eigen intekening, ongeveer.\n'
               '   Elk stuk: [naam, status per moment, pad]. d = Duitsland of Japan en bondgenoten, b = bezet, g = geallieerd, n = neutraal, s = Sovjet-Unie vóór juni 1941, x = buurland. */\n'
               + ''.join(f'export const {k} = {json.dumps(v, ensure_ascii=False, separators=(",", ":"))};\n' for k, v in data.items()))
print(UIT.stat().st_size, {k: len(v) for k, v in data.items()})
