"""Maakt site/gedeeld/eigenschappen.js: trends in het periodiek systeem.

Bron: Python-pakket mendeleev 1.4.0 (MIT): elektronegativiteit (Pauling), covalente straal (Pyykkö, pm),
eerste ionisatie-energie (NIST Atomic Spectra Database, eV → kJ/mol × 96,485), natuurlijke isotopen (periodictable).
Gebruik: python3 bronnen/kernen/maak_eigenschappen.py [--check]
"""
import json, math, sys, pathlib
from mendeleev.fetch import fetch_table
import periodictable as pt

ROOT = pathlib.Path(__file__).resolve().parents[2]
UIT = ROOT / 'site/gedeeld/eigenschappen.js'

def schoon(x, n):
    return None if x is None or (isinstance(x, float) and math.isnan(x)) else round(float(x), n)

def maak():
    el = fetch_table('elements').set_index('atomic_number')
    ion = fetch_table('ionizationenergies')
    ion = ion[ion.ion_charge == 0].set_index('atomic_number')['ionization_energy']
    rijen = []
    for z in range(1, 119):
        e = el.loc[z]
        ie = ion.get(z)
        iso = []
        if z <= 92:
            p = pt.elements[z]
            iso = [[A, round(float(p[A].abundance), 4), round(float(p[A].mass), 6)] for A in p.isotopes if p[A].abundance]
        rijen.append({'Z': z, 'en': schoon(e.en_pauling, 2), 'r': schoon(e.covalent_radius_pyykko, 0),
                      'ie': schoon(None if ie is None else ie * 96.485, 0), 'iso': iso})
    regels = ',\n'.join('  ' + json.dumps(r, separators=(',', ':')) for r in rijen)
    return ('/* Gemaakt door bronnen/kernen/maak_eigenschappen.py — niet met de hand wijzigen.\n'
            '   Per element: en = elektronegativiteit (Pauling), r = covalente straal in pm (Pyykkö),\n'
            '   ie = eerste ionisatie-energie in kJ/mol (NIST, via mendeleev), iso = natuurlijke isotopen [A, voorkomen in %, massa in u]. */\n'
            f'export const EIGENSCHAPPEN = [\n{regels}\n];\n'
            'export const EIG_Z = Object.fromEntries(EIGENSCHAPPEN.map(e => [e.Z, e]));\n')

if __name__ == '__main__':
    t = maak()
    if '--check' in sys.argv:
        ok = UIT.exists() and UIT.read_text() == t
        print('actueel' if ok else 'verouderd'); sys.exit(0 if ok else 1)
    UIT.write_text(t); print('geschreven', UIT)
