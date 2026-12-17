"""Haalt de brongegevens voor Topografie op in een eigen, lege map (buiten de repository).

Gebruik:  python3 haal.py --map /pad/naar/topobron

Alleen deze bronnen worden gebruikt:
- Natural Earth (publiek domein), GeoJSON uit github.com/nvkelso/natural-earth-vector;
- PDOK (api.pdok.nl): Kadaster Bestuurlijke Gebieden (provincies, CC BY 4.0) en
  CBS Wijken en Buurten 2024 (gemeenten en buurten met inwoners en land/water, CC BY 4.0);
- de andere PDOK-lagen en de bronnen voor het Caribisch gebied: zie README.md.
"""
import argparse
import io
import json
import os
import ssl
import urllib.request
import zipfile
from pathlib import Path

sys_pad = Path(__file__).resolve().parent

NE = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'
NE_BESTANDEN = ['ne_10m_populated_places_simple', 'ne_10m_geography_regions_polys',
                'ne_10m_geography_marine_polys', 'ne_50m_admin_0_countries', 'ne_110m_admin_0_countries',
                'ne_10m_admin_0_countries', 'ne_10m_rivers_lake_centerlines', 'ne_50m_lakes']
PDOK_BG = 'https://api.pdok.nl/kadaster/bestuurlijkegebieden/ogc/v1/collections/'
PDOK_CBS = 'https://api.pdok.nl/cbs/wijken-en-buurten-2024/ogc/v1/collections/'
GEMEENTE_VELDEN = ['gemeentecode', 'gemeentenaam', 'aantal_inwoners', 'water', 'jaar']
BUURT_VELDEN = ['buurtcode', 'buurtnaam', 'gemeentecode', 'gemeentenaam', 'aantal_inwoners',
                'omgevingsadressendichtheid', 'water']


def context():
    ca = Path(os.path.expanduser('~/.ccr/ca-bundle.crt'))
    return ssl.create_default_context(cafile=str(ca)) if ca.exists() else None


def lees(url):
    with urllib.request.urlopen(url, context=context(), timeout=120) as r:
        return r.read()


def alle_paginas(url, velden=None):
    kenmerken = []
    while url:
        d = json.loads(lees(url))
        for f in d['features']:
            if velden:
                f['properties'] = {k: f['properties'].get(k) for k in velden}
            kenmerken.append(f)
        url = next((l['href'] for l in d.get('links', []) if l['rel'] == 'next'), None)
    return {'type': 'FeatureCollection', 'features': kenmerken}


WFS = 'request=GetFeature&service=WFS&version=2.0.0&outputFormat=application/json&srsName=EPSG:28992'


def wfs(basis, laag, velden=None, kies=None):
    """Alle kenmerken van een PDOK-WFS (hoogstens 1000 per keer). Coördinaten in RD (EPSG:28992)."""
    uit, start = [], 0
    while True:
        d = json.loads(lees(f'{basis}?{WFS}&typenames={laag}&count=1000&startIndex={start}'))['features']
        for f in d:
            if kies and not kies(f['properties']):
                continue
            if velden:
                f = {'type': 'Feature', 'properties': {k: f['properties'].get(k) for k in velden}, 'geometry': None}
            uit.append(f)
        if len(d) < 1000:
            return {'type': 'FeatureCollection', 'features': uit}
        start += 1000


def worldcover_land(tegels):
    """Land (alles behalve water) uit ESA WorldCover 10 m, 2021. Alleen het venster dat nodig is wordt gelezen."""
    import rasterio
    from rasterio.features import shapes
    from rasterio.windows import from_bounds
    from shapely.geometry import mapping, shape
    from shapely.ops import unary_union
    delen = []
    for tegel, kader in tegels:
        with rasterio.open('/vsicurl/https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/'
                           f'ESA_WorldCover_10m_2021_v200_{tegel}_Map.tif') as r:
            w = from_bounds(*kader, r.transform)
            a = r.read(1, window=w)
            land = ((a != 80) & (a != 0)).astype('uint8')
            delen += [shape(s).buffer(1e-5) for s, v in shapes(land, transform=r.window_transform(w)) if v == 1]
    heel = unary_union(delen)
    return mapping(max(getattr(heel, 'geoms', [heel]), key=lambda g: g.area))


def haal_caribisch(doel):
    """Kustlijnen van de zes eilanden. Aruba, Curaçao en Bonaire: geoBoundaries. Sint Maarten: ministerie VROMI via HDX."""
    gb = 'https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/main/releaseData/gbOpen/{0}/ADM0/geoBoundaries-{0}-ADM0.geojson'
    sxm = ('https://data.humdata.org/dataset/b09efeaa-f9ee-44f2-a8b9-c99956be95ef/resource/'
           'bfbe0026-2185-431d-bace-b07989ccd05d/download/sxm_admin_boundaries.geojson.zip')
    taken = {f'geoboundaries-{c}.geojson': (lambda c=c: lees(gb.format(c))) for c in ('ABW', 'CUW', 'BES')}
    taken['sint-maarten.geojson'] = lambda: zipfile.ZipFile(io.BytesIO(lees(sxm))).read('sxm_admin0.geojson')
    taken['saint-martin.geojson'] = lambda: lees(
        'https://geo.api.gouv.fr/communes/97801?fields=nom,contour&format=geojson&geometry=contour')
    taken['saba-statia.json'] = lambda: json.dumps({
        'Saba': worldcover_land([('N15W066', (-63.27, 17.6, -63.2, 17.66))]),
        'Sint Eustatius': worldcover_land([('N15W066', (-63.02, 17.45, -63, 17.54)), ('N15W063', (-63, 17.45, -62.93, 17.54))]),
    }).encode()
    for naam, haal in taken.items():
        pad = doel / naam
        if not pad.exists():
            pad.write_bytes(haal())
            print('opgehaald', naam)


def haal_nederland(doel):
    """Extra bronnen voor de basislijst en de provinciekaarten."""
    pdok = 'https://service.pdok.nl/'
    taken = {
        'top500nl.gpkg': lambda: lees(pdok + 'kadaster/brt-topnl/atom/downloads/top500nl_Compleet.gpkg'),
        'nwb-vaarwegen.geojson': lambda: alle_paginas(
            'https://api.pdok.nl/rws/nationaal-wegenbestand-vaarwegen/ogc/v1/collections/vaarwegvakken/items?f=json&limit=1000',
            ['vwg_naam', 'vaktype']),
        'cbs-kernen-2021.geojson': lambda: wfs(pdok + 'cbs/bevolkingskernen/2021/wfs/v1_0', 'bevolkingskernen',
                                               ['naam2021', 'provincie', 'xKern', 'yKern', 'aantalInwoners']),
        'cbs-corop-2024.geojson': lambda: wfs(pdok + 'cbs/gebiedsindelingen/2024/wfs/v1_0',
                                              'gebiedsindelingen:coropgebied_gegeneraliseerd'),
        'nationale-parken.geojson': lambda: wfs(pdok + 'rvo/nationaleparken/wfs/v2_0', 'nationaleparken',
                                                kies=lambda p: 'Biesbosch' in p['naam']),
        'natura2000-veluwe.geojson': lambda: wfs(pdok + 'rvo/natura2000/wfs/v1_0', 'natura2000:natura2000',
                                                 kies=lambda p: p['naamN2K'] == 'Veluwe'),
        'zaandam.json': lambda: lees('https://api.pdok.nl/bzk/locatieserver/search/v3_1/free?q=Zaandam&fq=type:woonplaats&rows=1'),
    }
    for naam, haal in taken.items():
        pad = doel / naam
        if pad.exists():
            continue
        inhoud = haal()
        pad.write_bytes(inhoud if isinstance(inhoud, bytes) else json.dumps(inhoud).encode())
        print('opgehaald', naam)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--map', required=True)
    a = ap.parse_args()
    doel = Path(a.map)
    doel.mkdir(parents=True, exist_ok=True)
    for naam in NE_BESTANDEN:
        pad = doel / f'{naam}.geojson'
        if not pad.exists():
            pad.write_bytes(lees(NE + naam + '.geojson'))
            print('opgehaald', pad.name)
    for col in ['provinciegebied', 'landgebied']:
        pad = doel / f'pdok-{col}.geojson'
        if not pad.exists():
            pad.write_text(json.dumps(alle_paginas(PDOK_BG + col + '/items?f=json&limit=100')))
            print('opgehaald', pad.name)
    pad = doel / 'cbs-gemeenten-2024.geojson'
    if not pad.exists():
        pad.write_text(json.dumps(alle_paginas(PDOK_CBS + 'gemeenten/items?f=json&limit=1000', GEMEENTE_VELDEN)))
        print('opgehaald', pad.name)
    # Buurten alleen van de gemeenten die als stad in de app komen (voor de ligging van het centrum).
    import sys
    sys.path.insert(0, str(sys_pad))
    import namen
    pad = doel / 'cbs-buurten-steden-2024.geojson'
    if not pad.exists():
        gemeenten = json.loads((doel / 'cbs-gemeenten-2024.geojson').read_text())['features']
        codes = {f['properties']['gemeentenaam']: f['properties']['gemeentecode'] for f in gemeenten}
        uit = []
        for g in sorted(namen.nl_stad_gemeenten(gemeenten)):
            uit += alle_paginas(PDOK_CBS + f'buurten/items?f=json&limit=1000&gemeentecode={codes[g]}', BUURT_VELDEN)['features']
        pad.write_text(json.dumps({'type': 'FeatureCollection', 'features': uit}))
        print('opgehaald', pad.name)
    haal_nederland(doel)
    haal_caribisch(doel)
    meta = {'pdok-bestuurlijkegebieden': json.loads(lees('https://api.pdok.nl/kadaster/bestuurlijkegebieden/ogc/v1?f=json')).get('links'),
            'pdok-cbs-wijken-en-buurten-2024': json.loads(lees('https://api.pdok.nl/cbs/wijken-en-buurten-2024/ogc/v1?f=json')).get('links')}
    (doel / 'pdok-metadata.json').write_text(json.dumps(meta, indent=1))


if __name__ == '__main__':
    main()
