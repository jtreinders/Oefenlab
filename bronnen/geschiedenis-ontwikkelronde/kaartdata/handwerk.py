"""Historische gebieden en historische kust voor Grenzen door de tijd.

Werkwijze per peiljaar:
- moderne grenzen (1815, 1923, 1993) komen uit Natural Earth admin-0 1:10m (publiek domein);
- grenzen langs een rivier nemen de rivierlijn over uit Natural Earth 1:10m rivers;
- de overige lijnen zijn eigen intekening in grove stappen, met als richtlijn publiek-domeinkaarten uit
  W.R. Shepherd, Historical Atlas (1911 en 1923), zie README.md. Plaatsen in de opmerkingen dienen als ijkpunt.
Elk gebied is "vorm op het land"; bouw.py voegt het dichtstbijzijnde stuk zee toe en vereenvoudigt alle
gebieden van één peiljaar samen, zodat gedeelde grenzen precies gelijk blijven.
"""
from collections import deque

from shapely.geometry import Polygon, LineString, MultiLineString, Point, box
from shapely.ops import unary_union, substring, linemerge


# ---------- rivieren ----------
def _ketting(bron, namen, van, tot):
    """Rivierlijn tussen twee ijkpunten (lon, lat), in de richting van `van` naar `tot`."""
    geo = bron.rivier(*namen)
    stukken = list(geo.geoms) if geo.geom_type == 'MultiLineString' else [geo]
    stukken = [s for s in stukken if s.length > 0.01]

    def sleutel(p):
        return (round(p[0], 2), round(p[1], 2))

    buren = {i: set() for i in range(len(stukken))}
    for i, a in enumerate(stukken):
        for j, b in enumerate(stukken):
            if i < j:
                ea = {sleutel(a.coords[0]), sleutel(a.coords[-1])}
                eb = {sleutel(b.coords[0]), sleutel(b.coords[-1])}
                if ea & eb:
                    buren[i].add(j)
                    buren[j].add(i)
    pv, pt = Point(van), Point(tot)
    start = min(range(len(stukken)), key=lambda i: stukken[i].distance(pv))
    eind = min(range(len(stukken)), key=lambda i: stukken[i].distance(pt))
    vorige = {start: None}
    rij = deque([start])
    while rij:
        i = rij.popleft()
        for j in buren[i]:
            if j not in vorige:
                vorige[j] = i
                rij.append(j)
    pad = [eind]
    while pad[-1] != start:
        pad.append(vorige[pad[-1]])
    pad.reverse()
    punten = []
    for k, i in enumerate(pad):
        c = list(stukken[i].coords)
        if punten:
            if sleutel(c[-1]) == sleutel(punten[-1]):
                c.reverse()
            c = c[1:]
        elif len(pad) > 1:
            volgende = stukken[pad[1]]
            nk = {sleutel(volgende.coords[0]), sleutel(volgende.coords[-1])}
            if sleutel(c[0]) in nk:
                c.reverse()
        punten += c
    lijn = LineString(punten)
    a, b = lijn.project(pv), lijn.project(pt)
    deel = substring(lijn, min(a, b), max(a, b))
    c = list(deel.coords)
    return c if a <= b else c[::-1]


def vorm(*delen):
    punten = []
    for deel in delen:
        for p in deel:
            p = (float(p[0]), float(p[1]))
            if not punten or punten[-1] != p:
                punten.append(p)
    v = Polygon(punten)
    return v if v.is_valid else v.buffer(0)


# ---------- peiljaren ----------
def romeinen(bron):
    # Limes langs de Oude Rijn (Katwijk–Utrecht–Wijk bij Duurstede), de Nederrijn en de Rijn tot Rheinbrohl.
    oude_rijn = [(4.40, 52.205), (4.49, 52.162), (4.66, 52.133), (4.75, 52.085), (4.88, 52.088),
                 (5.01, 52.102), (5.12, 52.098), (5.20, 52.066), (5.34, 51.972)]
    nederrijn = _ketting(bron, ['Nederrijn'], (5.34, 51.97), (6.03, 51.88))
    rijn = _ketting(bron, ['Rhine', 'Rhein', 'Rhin'], (6.04, 51.87), (7.33, 50.49))
    # Opper-Germaanse limes (Taunus, Wetterau) tot de Main bij Großkrotzenburg.
    taunus = [(7.33, 50.49), (7.55, 50.42), (7.71, 50.33), (7.95, 50.26), (8.13, 50.19), (8.35, 50.23),
              (8.57, 50.27), (8.62, 50.37), (8.67, 50.43), (8.80, 50.48), (8.88, 50.42), (8.89, 50.39),
              (8.95, 50.29), (8.97, 50.18), (8.98, 50.08)]
    main = _ketting(bron, ['Main'], (8.98, 50.08), (9.14, 49.84))
    # Odenwaldlimes (zo liep de grens rond 125, de voorste limes kwam pas rond 160).
    odenwald = [(9.14, 49.84), (9.12, 49.70), (9.10, 49.57), (9.12, 49.45), (9.13, 49.37), (9.16, 49.23)]
    neckar = _ketting(bron, ['Neckar'], (9.16, 49.23), (9.37, 48.68))
    # Alblimes en Raetische grens tot de Donau bij Eining.
    raetie = [(9.37, 48.68), (9.57, 48.51), (9.89, 48.54), (10.15, 48.68), (10.33, 48.86), (10.71, 49.06),
              (10.97, 49.03), (11.27, 48.89), (11.50, 48.81), (11.78, 48.85)]
    donau = _ketting(bron, ['Donau', 'Danube'], (11.78, 48.85), (21.33, 44.77))
    # Dacia (provincie ten noorden van de Donau), oostgrens langs de Olt.
    dacia = [(21.33, 44.77), (21.6, 45.2), (21.9, 45.6), (22.0, 46.0), (22.3, 46.5), (22.7, 46.9),
             (23.17, 47.17), (23.8, 47.2), (24.5, 47.25), (24.9, 46.9), (25.4, 46.5), (25.7, 46.1), (25.7, 45.85)]
    olt = _ketting(bron, ['Olt'], (25.7, 45.85), (24.83, 43.74))
    donau2 = _ketting(bron, ['Donau', 'Danube'], (24.83, 43.72), (28.75, 45.23))
    oost = [(29.7, 45.2), (30.5, 44.8), (31.5, 43.0), (33.0, 42.3), (36.0, 42.0), (39.5, 41.6), (41.6, 41.65),
            (40.5, 40.6), (39.65, 40.0), (39.3, 39.2), (38.32, 38.35), (38.5, 37.5), (37.87, 37.06),
            (38.2, 36.3), (38.6, 35.4), (38.8, 34.6), (38.3, 33.5), (37.5, 32.2), (37.5, 30.5), (37.9, 26.8),
            (36.5, 26.8), (35.0, 27.5), (34.5, 28.0), (35.5, 24.0), (32.9, 24.0), (32.5, 23.8), (30.5, 25.5),
            (29.0, 29.0), (25.0, 29.5), (23.0, 31.0), (21.5, 32.2), (20.0, 30.5), (17.0, 30.8), (15.0, 31.0),
            (13.0, 31.5), (11.5, 32.0), (10.0, 33.2), (8.0, 34.0), (6.0, 34.8), (6.25, 35.3), (4.0, 35.5),
            (2.0, 35.6), (0.0, 35.2), (-1.5, 34.8), (-3.0, 35.1), (-4.5, 34.5), (-5.5, 34.0), (-6.8, 34.0),
            (-7.5, 34.2), (-12, 36)]
    # Brittannië tot de Muur van Hadrianus; Ierland en Schotland vallen erbuiten.
    west = [(-11, 44), (-6, 48.5), (-8, 51), (-5.8, 52), (-5.4, 53.5), (-5.2, 54.5), (-3.6, 54.85),
            (-3.22, 54.95), (-2.93, 54.89), (-2.6, 54.99), (-2.33, 55.01), (-2.14, 55.03), (-1.61, 54.97),
            (-1.53, 54.99), (-1.2, 55.1), (1.5, 54.5), (3.5, 53.3), (4.2, 52.3)]
    rijk = vorm(oude_rijn, nederrijn, rijn, taunus, main, odenwald, neckar, raetie, donau, dacia, olt,
                donau2, oost, west)
    return [('Romeinse Rijk', rijk)]


def jaar1000(bron):
    # Antwerpen (rechteroever) hoorde bij het rijk, Vlaanderen (linkeroever) bij West-Francië.
    westerschelde = [(3.0, 51.65), (3.58, 51.42), (3.85, 51.38), (4.05, 51.40), (4.2, 51.36), (4.30, 51.30),
                     (4.375, 51.255), (4.38, 51.225), (4.349, 51.197)]
    schelde = _ketting(bron, ['Schelde'], (4.349, 51.197), (3.31, 50.29))
    # Kamerijk (Cambrai) hoorde bij het rijk; de grens liep om het Kamerijkse heen en dan zuidwaarts
    # tussen Champagne (Frankrijk) en Lotharingen (rijk) tot bij Langres.
    zuid = [(3.31, 50.29), (3.15, 50.30), (3.05, 50.22), (3.05, 50.08), (3.15, 49.98), (3.40, 49.95), (3.8, 50.0),
            (4.2, 49.95), (4.55, 49.92), (4.75, 49.75), (4.85, 49.70), (4.95, 49.45), (4.95, 49.10),
            (4.9, 48.75), (5.0, 48.45), (5.15, 48.2), (5.35, 47.95), (5.45, 47.70)]
    gedeeld = westerschelde + schelde[1:] + zuid
    # West-Francië: oostgrens langs Saône en Rhône (daarachter het koninkrijk Bourgondië).
    # Uitzondering: Lyon en het Lyonnais ten westen van de Saône hoorden rond 1000 bij Bourgondië
    # (Shepherd, Historical Atlas 1926, p. 58-59). De grens buigt daarom om Lyon heen naar Givors.
    saone = [(5.45, 47.70), (5.59, 47.44), (5.39, 47.19), (5.26, 47.10), (5.15, 46.99), (5.02, 46.90),
             (4.85, 46.78), (4.91, 46.56), (4.83, 46.31), (4.73, 45.99), (4.70, 45.95), (4.55, 45.92),
             (4.45, 45.82), (4.43, 45.68), (4.55, 45.58), (4.72, 45.55), (4.77, 45.59)]
    rhone = _ketting(bron, ['Rhône'], (4.77, 45.59), (4.62, 43.71))
    westfrankisch = vorm(gedeeld, saone, rhone, [(4.40, 43.45), (4.4, 42.9), (3.3, 42.45), (2.5, 42.35),
                         (1.7, 42.5), (0.7, 42.75), (-0.5, 42.85), (-1.4, 43.2), (-1.8, 43.38), (-2.5, 44),
                         (-6, 44.6), (-6, 48.5), (-3, 50), (1.5, 51.2)])
    # Ottoonse rijk: Bourgondië, Moravië en de Slavische gebieden ten oosten van de Elbe vallen erbuiten.
    zuidoost = [(5.8, 47.75), (6.3, 47.75), (6.85, 47.65), (7.2, 47.55), (7.59, 47.56), (8.23, 47.60),
                (8.25, 47.3), (8.3, 46.9), (8.4, 46.5), (8.0, 46.0), (7.5, 45.6), (7.1, 45.2), (7.0, 44.7),
                (7.0, 44.2), (7.5, 43.78), (7.6, 43.4), (9, 43.5), (10.5, 42.5), (11.5, 41.5), (12.6, 41.0),
                (13.0, 41.2), (13.7, 41.6), (14.3, 41.9), (14.7, 42.1), (15.0, 42.5), (13.5, 44.5),
                (13.5, 44.8), (14.2, 45.0), (14.4, 45.4), (14.8, 45.6), (15.5, 45.9), (16.0, 46.4),
                (16.2, 47.0), (16.3, 47.6), (16.9, 48.0), (16.9, 48.6), (16.0, 48.7), (15.5, 48.9),
                (15.8, 49.3), (16.0, 49.8), (16.5, 50.2), (16.3, 50.6), (15.4, 50.85), (15.0, 51.0),
                (15.0, 51.5), (14.9, 52.0), (14.0, 52.1), (13.0, 51.95), (12.65, 51.87)]
    elbe = _ketting(bron, ['Elbe'], (12.50, 51.88), (10.57, 53.37))
    noord = [(10.57, 53.37), (10.55, 53.6), (10.35, 53.85), (10.3, 54.1), (10.13, 54.33), (9.67, 54.30),
             (9.3, 54.33), (9.09, 54.37), (8.95, 54.32), (8.6, 54.25), (7.5, 54.1), (5.5, 53.8), (4.5, 53.4),
             (4.2, 52.8), (3.6, 52.0)]
    ottoons = vorm(gedeeld[::-1], [(3.0, 51.65)], noord[::-1], elbe[::-1], zuidoost[::-1])
    return [('West-Francië', westfrankisch), ('Ottoonse rijk', ottoons)]


def jaar1648(bron, landen):
    nl, be, lu, fr, de = (landen[n] for n in ('Netherlands', 'Belgium', 'Luxembourg', 'France', 'Germany'))
    maastricht = Point(5.69, 50.85).buffer(0.035)  # gemeenschappelijk bestuur Staten-Generaal en Luik
    # Opper-Gelre (Venlo, Roermond) en Overmaas bleven Spaans; ten noorden van Venlo de Maas als grens.
    maas = _ketting(bron, ['Maas'], (6.03, 51.56), (5.88, 51.75))
    limburg = vorm([(5.55, 51.20), (5.72, 51.33), (5.85, 51.45), (5.95, 51.53)], maas,
                   [(5.88, 51.80), (6.2, 51.85), (6.6, 51.8), (6.6, 50.6), (5.6, 50.6), (5.62, 51.0)])
    # Twee delen: Loon, Haspengouw, Luik, Hoei en Franchimont in het noorden; Dinant, Thuin en Couvin
    # in het zuiden. Het graafschap Namen (Spaans) lag ertussen.
    luik = unary_union([
        vorm([(5.27, 51.28), (5.45, 51.32), (5.60, 51.28), (5.84, 51.15), (5.78, 50.90), (5.72, 50.76),
              (5.70, 50.72), (5.95, 50.55), (6.05, 50.48), (5.85, 50.42), (5.65, 50.42), (5.40, 50.45),
              (5.22, 50.48), (5.05, 50.58), (4.95, 50.68), (5.00, 50.80), (5.05, 50.95), (5.10, 51.10),
              (5.20, 51.20)]),
        vorm([(4.22, 50.38), (4.55, 50.36), (4.82, 50.33), (4.98, 50.30), (5.05, 50.22), (4.95, 50.08),
              (4.70, 49.98), (4.48, 49.98), (4.22, 50.10)])])
    # Spaans in het huidige Frankrijk (Rijsel, Dowaai, Kamerijk, Valencijn) en Duitsland (Gelder, Bitburg).
    frans = vorm([(2.6, 51.12), (2.95, 50.80), (2.85, 50.6), (2.95, 50.40), (3.05, 50.25), (3.10, 50.10),
                  (3.30, 49.98), (3.7, 49.97), (4.15, 49.97), (4.5, 49.93), (4.9, 49.9), (4.8, 50.3),
                  (3.5, 51.5)])
    thionville = vorm([(5.9, 49.55), (6.4, 49.55), (6.35, 49.30), (6.0, 49.30)])
    duits = unary_union([vorm([(6.05, 51.65), (6.40, 51.62), (6.45, 51.45), (6.30, 51.30), (6.10, 51.22),
                               (5.95, 51.30)]),
                         vorm([(6.10, 50.30), (6.40, 50.30), (6.65, 50.05), (6.55, 49.85), (6.40, 49.78),
                               (6.10, 49.85)])])
    republiek = nl.difference(limburg).difference(maastricht)
    prinsbisdom = be.intersection(luik).difference(maastricht)
    spaans = unary_union([be, lu, nl.intersection(limburg), fr.intersection(frans), fr.intersection(thionville),
                          de.intersection(duits)]).difference(maastricht)
    # Maastricht krijgt een eigen vlak met de schaduw 'gedeeld': de app tekent het gearceerd in de kleuren
    # van de Republiek en Luik (tweeherigheid: Staten-Generaal en prinsbisschop van Luik, 1632-1794).
    return [('Republiek', republiek), ('Prinsbisdom Luik', prinsbisdom), ('Spaanse Nederlanden', spaans),
            ('Maastricht (gedeeld bestuur)', maastricht, 'gedeeld')], \
        ['Republiek', 'Spaanse Nederlanden', 'Prinsbisdom Luik', 'Maastricht (gedeeld bestuur)']


# Steden in Vlaanderen, Brabant en Opper-Gelre die zich in 1579 bij de Unie van Utrecht aansloten
# (datum van aansluiting), maar later weer verloren gingen. Ze komen als gearceerde cirkel op de kaart.
STEDEN_1579 = [('Gent', 3.72, 51.05, '4 februari 1579'), ('Venlo', 6.17, 51.37, '11 april 1579'),
               ('Ieper', 2.89, 50.85, '10 juli 1579'), ('Antwerpen', 4.40, 51.22, '29 juli 1579'),
               ('Breda', 4.78, 51.59, '13 september 1579'), ('Brugge', 3.22, 51.21, 'november 1579')]


def jaar1579(bron, landen):
    """De Unie van Atrecht (6 januari 1579) en de Unie van Utrecht (23 januari 1579).

    Unie van Utrecht: Holland, Zeeland (zonder Zeeuws-Vlaanderen, dat bij Vlaanderen hoorde), Utrecht,
    Gelre en Zutphen, de Ommelanden en Friesland (Friese steden en grietenijen vanaf 23 maart 1579).
    Moderne provinciegrenzen uit Natural Earth admin-1 als benadering. Overijssel en Drenthe sloten pas in
    1580 aan; de stad Groningen pas in 1594. Bron: Wikipedia NL 'Unie van Utrecht (1579)', Canon 'De Opstand'.
    Unie van Atrecht: Artesië, Henegouwen en Waals-Vlaanderen (Rijsel, Dowaai, Orchies; Rijsel vanaf
    30 maart 1579). Zonder Doornik en het Doornikse, en zonder Kamerijk (Kamerijkse). Eigen intekening
    met Shepherd, The Netherlands 1559-1609 (p. 117) als richtlijn; zie shepherd.py.
    """
    nl, be, fr = (landen[n] for n in ('Netherlands', 'Belgium', 'France'))
    prov = bron.provincies('NLD')
    zeeland = unary_union([p for p in polygonen_van(prov['Zeeland']) if p.centroid.y > 51.38])
    groningen_stad = Point(6.57, 53.22).buffer(0.03)
    utrecht = unary_union([prov[n] for n in ('Noord-Holland', 'Zuid-Holland', 'Utrecht', 'Gelderland',
                                             'Friesland', 'Groningen', 'Flevoland')] + [zeeland])
    utrecht = nl.intersection(utrecht.buffer(0.002)).difference(groningen_stad)
    # Van Ardres langs Sint-Omaars en Aire naar de Leie, langs Rijsel en Orchies, om Doornik heen, langs Ath
    # en Edingen, Charleroi, Chimay en Avesnes, om het Kamerijkse heen en via Bapaume, Sint-Pol en Hesdin terug.
    atrecht = vorm([(1.95, 50.82), (2.20, 50.84), (2.40, 50.72), (2.62, 50.66), (2.80, 50.70), (2.95, 50.74),
                    (3.10, 50.78), (3.22, 50.72), (3.26, 50.62), (3.30, 50.52), (3.42, 50.47), (3.55, 50.55),
                    (3.58, 50.68), (3.75, 50.75), (3.95, 50.76), (4.15, 50.71), (4.30, 50.60), (4.48, 50.47),
                    (4.48, 50.30), (4.38, 50.10), (4.22, 49.97), (3.95, 49.98), (3.75, 50.00), (3.62, 50.12),
                    (3.50, 50.22), (3.35, 50.26), (3.15, 50.12), (2.90, 50.04), (2.62, 50.12), (2.35, 50.22),
                    (2.05, 50.28), (1.90, 50.45), (1.92, 50.65)])
    steden = [(f'{naam} (Unie van Utrecht)', Point(x, y).buffer(0.035), 'kort') for naam, x, y, _ in STEDEN_1579]
    return ([('Unie van Utrecht', utrecht), ('Unie van Atrecht', unary_union([be, fr]).intersection(atrecht))]
            + steden), None


# Gebieden zonder eigen kust: zonder strook zee (zie bouw.gebieden).
BINNENLAND = {1579: {'Unie van Atrecht'}}


def polygonen_van(geo):
    return list(geo.geoms) if hasattr(geo, 'geoms') else [geo]


def jaar1815(landen):
    nl, be, lu, fr = (landen[n] for n in ('Netherlands', 'Belgium', 'Luxembourg', 'France'))
    # Eupen, Malmedy en Sankt Vith werden in 1815 Pruisisch (pas in 1920 Belgisch).
    oostkantons = vorm([(6.01, 50.80), (6.01, 50.75), (5.99, 50.70), (6.00, 50.62), (6.02, 50.55),
                        (6.00, 50.47), (5.98, 50.40), (5.99, 50.33), (6.00, 50.22), (6.08, 50.13), (6.6, 50.13),
                        (6.6, 50.80)])
    # Savoye en Nice hoorden van 1815 tot 1860 bij het koninkrijk Sardinië.
    savoye = vorm([(5.97, 46.17), (5.82, 46.10), (5.82, 45.93), (5.75, 45.75), (5.70, 45.65), (5.63, 45.58),
                   (5.70, 45.50), (5.77, 45.42), (5.95, 45.35), (6.10, 45.30), (6.25, 45.18), (6.40, 45.06),
                   (6.60, 45.10), (7.5, 45.1), (7.5, 44.4), (6.90, 44.35), (6.85, 44.15), (6.90, 43.98),
                   (7.10, 43.85), (7.19, 43.70), (7.19, 43.55), (8.0, 43.5), (8.0, 46.6), (6.0, 46.6)])
    koninkrijk = unary_union([nl, be, lu]).difference(oostkantons)
    frankrijk = fr.difference(savoye)
    return [('Verenigd Koninkrijk der Nederlanden', koninkrijk), ('Koninkrijk Frankrijk', frankrijk)]


DUITSLAND_1923 = [[6, 53.5], [8, 55], [12, 54.6], [14.5, 54], [16.8, 54.6], [18, 54.83], [17.7, 54.2], [17.4, 53.9],
                  [17.3, 53.6], [17, 53.2], [16.3, 52.9], [15.9, 52.6], [15.85, 52.25], [16.4, 51.9], [17.2, 51.6],
                  [17.7, 51.25], [18.1, 51.15], [18.6, 50.85], [18.95, 50.45], [18.85, 50.3], [18.6, 50.15],
                  [18.2, 49.95], [17.7, 50.3], [16.9, 50.2], [16.3, 50.6], [15.5, 50.8], [14.8, 50.9], [13, 50.5],
                  [12.5, 48.7], [13, 47.6], [9.6, 47.5], [7.5, 48.1], [6, 49.7], [6.2, 51], [7, 52.5]]
OOST_PRUISEN = [[19.3, 54.4], [20.6, 55], [22, 55.05], [22.8, 54.4], [22.5, 53.6], [21.5, 53.3], [20.2, 53.15],
                [19.6, 53.3], [19, 53.9]]
POLEN_1923 = [[18, 54.83], [18.8, 54.6], [18.5, 54.4], [18.6, 54.1], [19, 53.9], [19.6, 53.3], [20.2, 53.15],
              [21.5, 53.3], [22.5, 53.6], [22.8, 54.4], [23.5, 54.2], [24.4, 54.5], [25, 55], [26, 55.4], [26.6, 55.7],
              [27.6, 55.6], [27.8, 54.8], [27.2, 53.9], [27, 53], [27.6, 52], [27.3, 51.3], [26.8, 50.5], [26, 49.8],
              [26.6, 48.25], [25.5, 48], [24.7, 47.9], [23.5, 48.6], [22.6, 49.1], [21, 49.4], [19.8, 49.2],
              [19, 49.4], [18.6, 49.7], [18.2, 49.95], [18.6, 50.15], [18.85, 50.3], [18.95, 50.45], [18.6, 50.85],
              [18.1, 51.15], [17.7, 51.25], [17.2, 51.6], [16.4, 51.9], [15.85, 52.25], [15.9, 52.6], [16.3, 52.9],
              [17, 53.2], [17.3, 53.6], [17.4, 53.9], [17.7, 54.2]]


def jaar1923(landen):
    # West- en zuidgrens: gelijk aan nu (Eupen-Malmedy sinds 1920 Belgisch, Noord-Sleeswijk Deens,
    # Elzas-Lotharingen Frans). Oostgrens: eigen intekening na Versailles en de volksstemming in Silezië.
    oost = vorm(DUITSLAND_1923).intersection(box(12.8, 45, 25, 56))
    duitsland = unary_union([landen['Germany'], oost])
    return [('Duitsland', duitsland, None), ('Oost-Pruisen (Duitsland)', vorm(OOST_PRUISEN), 0),
            ('Polen', vorm(POLEN_1923), None)]


def jaar1993(landen):
    return [('Nederland', landen['Netherlands']), ('België', landen['Belgium']), ('Duitsland', landen['Germany'])]


# ---------- historische kust ----------
def kust(bron):
    """Water dat er in een peiljaar was maar nu land is. [naam, van, tot, vlakken]: water van `van` tot `tot`."""
    ijsselmeer = next(g for p, g in bron.kenmerken('ne_10m_lakes.geojson') if p.get('name') == 'IJsselmeer')
    flevoland = Polygon(ijsselmeer.interiors[0])
    meer = Polygon(ijsselmeer.exterior)
    # Noordoostpolder: oude kust Lemmer–Kuinre–Blokzijl–Vollenhove; Urk en Schokland waren eilanden.
    nop = Polygon([(5.55, 52.86), (5.712, 52.846), (5.78, 52.82), (5.84, 52.792), (5.90, 52.76), (5.961, 52.726),
                   (5.955, 52.70), (5.954, 52.680), (5.93, 52.655), (5.88, 52.63), (5.83, 52.605), (5.78, 52.59),
                   (5.70, 52.585), (5.55, 52.60)])
    urk = Polygon([(5.585, 52.655), (5.61, 52.672), (5.625, 52.662), (5.60, 52.648)])
    schokland = Polygon([(5.765, 52.625), (5.775, 52.66), (5.782, 52.658), (5.772, 52.623)])
    eilanden = unary_union([urk, schokland])
    # Wieringermeer (drooggelegd 1930) en het Amsteldiep (afgesloten 1924): Wieringen was een eiland.
    wieringermeer = Polygon([(4.93, 52.885), (5.0, 52.905), (5.045, 52.93), (5.08, 52.90), (5.13, 52.80),
                             (5.10, 52.765), (5.03, 52.76), (4.95, 52.78), (4.89, 52.83), (4.87, 52.875)])
    amsteldiep = Polygon([(4.845, 52.905), (4.875, 52.93), (4.895, 52.905), (4.87, 52.878)])
    afsluitdijk = Polygon([(5.03, 52.94), (5.06, 52.99), (5.40, 53.14), (5.43, 53.10), (5.38, 53.07),
                           (5.07, 52.93)])
    zuiderzee = unary_union([meer, nop, afsluitdijk]).difference(eilanden)
    knardijk = Polygon([(5.0, 52.6), (5.40, 52.505), (5.60, 52.36), (5.6, 52.2), (5.0, 52.2)])
    zuidflevo = flevoland.intersection(knardijk)
    oostflevo = flevoland.difference(knardijk)
    # Vóór de vorming van de Zuiderzee (stormvloeden in de 12e en 13e eeuw): het Flevomeer of Almere,
    # met het Vlie als uitloop naar de Waddenzee. Grove schets.
    almere = Polygon([(5.05, 52.42), (5.10, 52.36), (5.18, 52.33), (5.30, 52.31), (5.42, 52.31), (5.52, 52.34),
                      (5.60, 52.39), (5.67, 52.45), (5.73, 52.52), (5.75, 52.58), (5.71, 52.63), (5.63, 52.67),
                      (5.52, 52.70), (5.42, 52.72), (5.34, 52.76), (5.29, 52.82), (5.26, 52.90), (5.23, 52.98),
                      (5.21, 53.05), (5.17, 53.10), (5.12, 53.09), (5.13, 53.00), (5.17, 52.91), (5.20, 52.82),
                      (5.18, 52.75), (5.12, 52.68), (5.07, 52.60), (5.04, 52.52)])
    # Haarlemmermeer (drooggelegd 1849-1852) en het IJ bij Amsterdam (afgedamd voor het Noordzeekanaal, 1872).
    haarlemmermeer = Polygon([(4.62, 52.36), (4.68, 52.395), (4.76, 52.35), (4.79, 52.33), (4.76, 52.29),
                              (4.72, 52.26), (4.64, 52.21), (4.57, 52.22), (4.56, 52.25), (4.60, 52.31)])
    ij = Polygon([(4.66, 52.455), (4.78, 52.43), (4.90, 52.39), (5.02, 52.39), (5.03, 52.37), (4.90, 52.373),
                  (4.78, 52.41), (4.66, 52.44)])
    return [
        ['Flevomeer en Almere', -9999, 1170, almere],
        ['Zuiderzee', 1170, 1932, zuiderzee],
        ['Wieringermeer', 1170, 1930, wieringermeer],
        ['Amsteldiep', 1170, 1924, amsteldiep],
        ['IJ', 1170, 1872, ij],
        ['Haarlemmermeer', 1500, 1852, haarlemmermeer],
        ['Noordoostpolder', 1932, 1942, nop.difference(eilanden)],
        ['Oostelijk Flevoland', 1932, 1957, oostflevo],
        ['Zuidelijk Flevoland', 1932, 1968, zuidflevo],
    ]


# ---------- rijken buiten Europa (wereldkaart, proef fase 1) ----------
# Grove benaderingen voor de wereldkaart (1 graad is daar een paar pixels). Eigen intekening en moderne grenzen
# (Natural Earth); geen kaart van Shepherd. Bronnen: Wikipedia (Ottomaanse Rijk, Safaviden, Mogolrijk, Ming-
# dynastie, Sengoku-periode, Tokugawa-shogunaat). Vazalstaten (Krim, Walachije, Moldavië, Transsylvanië,
# Rajputvorsten deels) zijn niet apart getekend.
WERELDKADER = (-20, 0, 150, 60)

# Ottomaanse Rijk rond 1579: Balkan met Ottomaans Hongarije (Boeda, Temesvár), Anatolië, de Levant, Irak
# (Bagdad, Basra), de Hidjaz en Jemen. Westrand door de Adriatische en Ionische Zee; Ragusa en Venetiaans
# Dalmatië vallen erbuiten.
_OTTOMAANS = [(16.2, 45.2), (17.0, 45.9), (17.8, 46.6), (18.6, 47.3), (18.8, 47.9), (19.6, 47.95), (20.2, 47.6),
              (21.0, 47.2), (21.7, 46.5), (22.4, 45.6), (22.4, 44.7), (23.0, 43.8), (25.0, 43.65), (27.0, 44.1),
              (28.0, 44.0), (28.3, 45.4), (29.7, 45.3), (30.0, 46.3), (31.0, 46.6), (31.5, 45.5), (31.5, 44.0),
              (36.0, 42.5), (41.0, 42.2), (41.7, 41.6), (42.5, 41.2), (43.0, 40.5), (44.0, 39.6), (44.2, 38.0),
              (45.0, 37.2), (45.8, 35.8), (45.9, 34.5), (46.5, 33.0), (47.8, 31.5), (48.6, 30.4), (48.5, 29.9),
              (47.9, 29.3), (46.5, 29.1), (44.5, 29.5), (43.0, 31.0), (40.0, 32.0), (38.5, 31.5), (38.0, 29.5),
              (39.0, 27.5), (40.5, 25.0), (41.5, 22.5), (43.0, 19.5), (43.5, 18.5), (44.5, 17.0), (45.0, 15.0),
              (46.0, 13.3), (45.2, 12.6), (43.3, 12.5), (42.3, 15.5), (40.8, 18.5), (38.7, 21.5), (37.4, 24.5),
              (35.3, 27.5), (34.7, 29.3), (34.2, 31.4), (33.8, 32.5), (32.0, 34.3), (31.8, 35.8), (30.0, 35.8),
              (28.0, 35.5), (26.5, 35.0), (23.0, 35.9), (21.0, 36.5), (20.0, 38.5), (19.3, 40.0), (19.0, 42.0),
              (18.5, 42.4), (18.2, 42.9), (17.5, 43.3), (16.9, 43.9), (16.4, 44.6)]
# Venetiaans: Korfoe, Kefalonia en Zakynthos, Kythira; Kreta tot de Kretenzische Oorlog (vanaf 1645; Candia tot 1669).
_VENETIAANS = [box(19.3, 39.3, 20.05, 39.95), box(20.2, 37.6, 21.0, 38.5), box(22.8, 36.1, 23.15, 36.45)]
_KRETA = box(23.4, 34.8, 26.4, 35.75)


def ottomaans(landen, jaar):
    noordafrika = unary_union([
        landen['Egypt'].intersection(box(24, 22, 37, 32)),
        landen['Libya'].intersection(box(9.5, 29.5, 25.0, 33.5)),   # Tripoli (1551) en de kust
        landen['Tunisia'],                                            # Tunis (1574)
        landen['Algeria'].intersection(box(-1.8, 33.5, 8.7, 37.2)),  # Algiers en de kust
        landen['Saudi Arabia'].intersection(box(48.5, 24.5, 51.0, 28.5)),  # Lahsa (al-Hasa)
    ])
    geo = unary_union([vorm(_OTTOMAANS), noordafrika]).difference(unary_union(_VENETIAANS))
    if jaar < 1645:
        geo = geo.difference(_KRETA)
    if jaar > 1636:
        geo = geo.difference(box(41, 12, 47, 17))  # eyalet Jemen tot 1636
    return geo


def safavidisch(landen, jaar):
    """Iran met Azerbeidzjan en Jerevan, Herat en (tot 1638, behalve 1595-1622) Kandahar."""
    oost = box(60, 29, 66.8, 37) if jaar < 1638 else box(60, 32.6, 64.5, 37)
    return unary_union([landen['Iran'], landen['Azerbaijan'], landen['Armenia'],
                        landen['Afghanistan'].intersection(oost)])


# Mogolrijk onder Akbar (1579): Kabul, Punjab, Hindoestan, Rajputana, Malwa, Gujarat (1573), Bihar en Bengalen
# (1576). Zonder Kasjmir (1586), Sindh (1591), Orissa (1592), Khandesh en de Deccan.
_MOGOL_1579 = [(68.3, 34.3), (69.5, 35.3), (71.5, 35.0), (73.0, 34.0), (74.6, 32.8), (75.8, 32.2), (77.2, 31.0),
               (78.5, 30.0), (80.2, 28.9), (83.0, 27.4), (84.5, 27.2), (86.0, 26.6), (88.1, 26.4), (89.8, 26.2),
               (91.5, 25.2), (91.0, 24.0), (91.0, 22.6), (90.5, 21.5), (88.0, 21.6), (87.4, 22.2), (86.0, 22.6),
               (84.0, 23.3), (82.0, 23.8), (80.5, 22.5), (78.0, 22.3), (76.0, 22.0), (74.5, 21.8), (73.3, 21.3),
               (72.6, 20.5), (70.3, 20.6), (68.6, 22.3), (68.9, 23.8), (70.6, 24.2), (71.0, 26.5), (69.8, 28.5),
               (70.5, 29.5), (69.6, 31.5), (70.2, 33.2), (69.0, 33.2)]
# Mogolrijk onder Shah Jahan (1648): ook Kasjmir, Sindh, Orissa, Kandahar (1638-1649) en de noordelijke Deccan
# (Ahmadnagar, 1636). Bijapur en Golkonda (schatplichtig) en Arakan (Chittagong) vallen erbuiten.
_MOGOL_1648 = [(64.3, 32.8), (66.0, 34.0), (68.5, 35.2), (70.5, 35.6), (72.5, 35.3), (73.8, 35.0), (75.6, 34.6),
               (76.0, 33.6), (75.8, 32.2), (77.2, 31.0), (78.5, 30.0), (80.2, 28.9), (83.0, 27.4), (84.5, 27.2),
               (86.0, 26.6), (88.1, 26.4), (89.8, 26.2), (91.5, 25.2), (91.6, 24.0), (91.2, 23.0), (90.8, 21.8),
               (88.0, 21.4), (86.8, 20.6), (85.8, 19.6), (84.6, 19.0), (83.5, 19.6), (81.5, 19.8), (79.5, 19.2),
               (77.5, 18.4), (75.6, 17.6), (74.2, 17.9), (73.6, 19.5), (73.2, 20.5), (72.7, 20.4), (70.3, 20.6),
               (68.6, 22.3), (68.2, 23.5), (67.2, 24.2), (66.6, 25.0), (66.7, 25.8), (67.3, 27.5), (67.8, 29.0),
               (67.0, 30.5), (66.6, 31.0), (64.5, 31.3)]

# Ming-China (1579): de provincies van het eigenlijke China, met Liaodong. Zonder Tibet, Xinjiang, Qinghai,
# Binnen-Mongolië, Mantsjoerije buiten Liaodong en Taiwan. Moderne provinciegrenzen als benadering.
_MING = ['Beijing', 'Tianjin', 'Hebei', 'Shanxi', 'Shaanxi', 'Henan', 'Shandong', 'Jiangsu', 'Shanghai', 'Anhui',
         'Zhejiang', 'Jiangxi', 'Fujian', 'Hubei', 'Hunan', 'Guangdong', 'Guangxi', 'Hainan', 'Sichuan',
         'Chongqing', 'Guizhou', 'Yunnan', 'Gansu', 'Ningxia', 'Liaoning']


def japan(bron):
    """Japan zonder Ezo (Hokkaido, Ainu-gebied) en zonder het koninkrijk Riukiu (Okinawa)."""
    prov = bron.provincies('JPN')
    return unary_union([g for n, g in prov.items() if n not in ('Hokkaidō', 'Okinawa')])


def wereld(bron, landen, jaar):
    """Definities voor de wereldkaart. Volgorde bepaalt de kleur (kleuren gaan om de beurt rond)."""
    if jaar == 1579:
        ming = unary_union([g for n, g in bron.provincies('CHN').items() if n in _MING])
        return [('Ottomaanse Rijk', ottomaans(landen, jaar)), ('Safavidisch Perzië', safavidisch(landen, jaar)),
                ('Mogolrijk', vorm(_MOGOL_1579)), ('Ming-China', ming),
                ('Japan (verdeeld, Sengoku-tijd)', japan(bron))]
    if jaar == 1648:
        return [('Ottomaanse Rijk', ottomaans(landen, jaar)), ('Safavidisch Perzië', safavidisch(landen, jaar)),
                ('Mogolrijk', vorm(_MOGOL_1648)), ('Japan (Tokugawa-shogunaat)', japan(bron))]
    return []


# ---------- bouwen ----------
def bouw(bron, gebieden):
    from bouw import SITE, js, vlakken, KADER, codeer, DECODEER
    landen = bron.landen('10m')
    kader = box(*KADER)
    land = bron.land('10m').intersection(kader)
    wereldkader = box(*WERELDKADER)
    wereldland = bron.land('50m').intersection(wereldkader)
    wereldlanden = {n: g.intersection(wereldkader) for n, g in bron.landen('50m').items() if g.intersects(wereldkader)}
    landen = {n: g.intersection(kader) for n, g in landen.items() if g.intersects(kader)}
    jaren = {
        125: (romeinen(bron), None),
        1000: (jaar1000(bron), None),
        1579: jaar1579(bron, landen),
        1648: jaar1648(bron, landen),
        1815: (jaar1815(landen), None),
        1923: (jaar1923(landen), None),
        1993: (jaar1993(landen), None),
    }
    uit = {}
    for jaar, (definities, volgorde) in jaren.items():
        definities = [d if len(d) == 3 else (d[0], d[1], None) for d in definities]
        binnenland = BINNENLAND.get(jaar, set()) | {d[0] for d in definities if d[2] == 'kort'}
        lijst = gebieden(bron, land, jaar, definities, 0.003, binnenland=binnenland)
        if volgorde:
            lijst.sort(key=lambda r: volgorde.index(r[0]))
        rijken = wereld(bron, wereldlanden, jaar)
        if rijken:
            # Apart berekend in een eigen kader en grover vereenvoudigd: alleen voor de wereldkaart.
            lijst += gebieden(bron, wereldland, jaar, [(r[0], r[1], None) for r in rijken], 0.1,
                              bereik=WERELDKADER)
        uit[jaar] = [[naam, codeer(ring, 1000)] + ([schaduw] if schaduw is not None else [])
                     for naam, ring, schaduw in lijst]
    water = [[naam, van, tot, [[codeer(r, 1000) for r in p] for p in vlakken(geo, 0.0008, 3, 0.00001)]]
             for naam, van, tot, geo in kust(bron)]
    tekst = ('// Gebieden per peiljaar en historische kust voor Grenzen door de tijd.\n'
             '// Gemaakt met bronnen/geschiedenis-ontwikkelronde/kaartdata/bouw.py. Niet met de hand aanpassen.\n'
             '// Ondergrond en moderne grenzen: Natural Earth (publiek domein). Historische lijnen: eigen intekening,\n'
             '// zie bronnen/geschiedenis-ontwikkelronde/kaartdata/README.md.\n'
             + DECODEER +
             f'const g = {js({str(k): v for k, v in uit.items()})};\n'
             'export const gebieden = Object.fromEntries(Object.entries(g).map(([j,rs])=>'
             '[j,rs.map(([n,r,...x])=>[n,d(r,1000),...x])]));\n'
             f'export const water = {js(water)}.map(([n,van,tot,v])=>[n,van,tot,v.map(p=>p.map(r=>d(r,1000)))]);\n')
    return {SITE / 'tijdreislab' / 'grenzen.js': tekst}
