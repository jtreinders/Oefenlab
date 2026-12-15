"""Inlezen van Natural Earth-gegevens (publiek domein) voor de geschiedeniskaarten.

Gebruikt:
- npm-pakket world-atlas 2.0.2 (Natural Earth 4.1.0 als TopoJSON): land en landsgrenzen, 1:10m en 1:50m;
- Natural Earth-GeoJSON uit github.com/nvkelso/natural-earth-vector: meren en rivieren, 1:10m en 1:50m.
Zie README.md voor de herkomst en hoe je de bestanden ophaalt.
"""
import json
from pathlib import Path

from shapely.geometry import shape, Polygon, MultiPolygon, LineString, MultiLineString
from shapely.ops import unary_union, linemerge
from shapely.validation import make_valid


class Bron:
    def __init__(self, map_):
        self.map = Path(map_)
        self._topo = {}

    # ---------- TopoJSON (world-atlas) ----------
    def _lees_topo(self, naam):
        if naam not in self._topo:
            self._topo[naam] = json.loads((self.map / 'world-atlas' / naam).read_text())
        return self._topo[naam]

    @staticmethod
    def _bogen(topo):
        sx, sy = topo['transform']['scale']
        tx, ty = topo['transform']['translate']
        bogen = []
        for boog in topo['arcs']:
            x = y = 0
            punten = []
            for dx, dy in boog:
                x += dx
                y += dy
                punten.append((x * sx + tx, y * sy + ty))
            bogen.append(punten)
        return bogen

    def _geometrie(self, topo, bogen, geo):
        def boog(i):
            return bogen[i] if i >= 0 else bogen[~i][::-1]

        def ring(indices):
            punten = []
            for i in indices:
                deel = boog(i)
                punten.extend(deel if not punten else deel[1:])
            return punten

        def vlak(p):
            ringen = [r for r in (ring(r) for r in p) if len(r) >= 4]
            return Polygon(ringen[0], ringen[1:]) if ringen and len(ring(p[0])) >= 4 else None

        if geo['type'] == 'Polygon':
            return vlak(geo['arcs'])
        if geo['type'] == 'MultiPolygon':
            delen = [d for d in (vlak(p) for p in geo['arcs']) if d is not None]
            return MultiPolygon(delen) if delen else None
        return None

    def land(self, schaal):
        topo = self._lees_topo(f'countries-{schaal}.json')
        bogen = self._bogen(topo)
        geos = [self._geometrie(topo, bogen, g) for g in topo['objects']['land']['geometries']]
        delen = []
        for g in geos:
            for p in (g.geoms if g is not None and g.geom_type == 'MultiPolygon' else [g]):
                if p is not None and p.bounds[1] > -60:
                    delen.append(make_valid(p))
        return unary_union(delen)

    def landen(self, schaal):
        topo = self._lees_topo(f'countries-{schaal}.json')
        bogen = self._bogen(topo)
        uit = {}
        for g in topo['objects']['countries']['geometries']:
            geo = self._geometrie(topo, bogen, g)
            if geo is None:
                continue
            naam = g['properties']['name']
            geo = make_valid(geo)
            uit[naam] = unary_union([uit[naam], geo]) if naam in uit else geo
        return uit

    # ---------- GeoJSON (natural-earth-vector) ----------
    def kenmerken(self, *bestanden):
        for bestand in bestanden:
            for ft in json.loads((self.map / bestand).read_text())['features']:
                yield ft['properties'], shape(ft['geometry'])

    def provincies(self, land):
        """Moderne provincies van één land (adm0_a3, bijvoorbeeld 'NLD') uit Natural Earth admin-1 1:10m."""
        return {props['name']: geo for props, geo in self.kenmerken('ne_10m_admin_1_states_provinces.geojson')
                if props.get('adm0_a3') == land}

    def rivier(self, *namen):
        """Alle stukken van een rivier uit 1:10m, samengevoegd tot zo weinig mogelijk lijnen."""
        delen = []
        for props, geo in self.kenmerken('ne_10m_rivers_lake_centerlines.geojson', 'ne_10m_rivers_europe.geojson'):
            if props.get('name') in namen:
                delen += list(geo.geoms) if geo.geom_type == 'MultiLineString' else [geo]
        return linemerge(MultiLineString(delen))
