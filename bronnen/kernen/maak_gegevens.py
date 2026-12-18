"""Maakt site/gedeeld/elementen.js en site/gedeeld/nucliden.js.

Bronnen (open):
- vervalgegevens: ICRP Publication 107 (2008), via het Python-pakket radioactivedecay 0.6.1 (MIT),
  dataset icrp107_ame2020_nubase2020; atoommassa's uit AME2020; stabiele kernen uit NUBASE2020.
- standaard-atoommassa's en natuurlijke isotopen: Python-pakket periodictable 2.1 (IUPAC-waarden).
- superzware kernen (Z ≥ 100 die niet in ICRP-107 staan): met de hand, afgerond, uit de publicaties
  van de ontdekkers (GSI, JINR/LLNL/ORNL, RIKEN). Het zijn metingen aan een paar atomen: 'ongeveer'.

Gebruik: python3 bronnen/kernen/maak_gegevens.py        (schrijft de bestanden)
         python3 bronnen/kernen/maak_gegevens.py --check (controleert of ze actueel zijn)
"""
import json, sys, pathlib
import periodictable as pt
import radioactivedecay as rd

ROOT = pathlib.Path(__file__).resolve().parents[2]
UIT_EL = ROOT / 'site/gedeeld/elementen.js'
UIT_NU = ROOT / 'site/gedeeld/nucliden.js'

NAMEN = ('waterstof helium lithium beryllium boor koolstof stikstof zuurstof fluor neon natrium magnesium aluminium silicium fosfor '
 'zwavel chloor argon kalium calcium scandium titaan vanadium chroom mangaan ijzer kobalt nikkel koper zink gallium germanium arseen '
 'seleen broom krypton rubidium strontium yttrium zirkonium niobium molybdeen technetium ruthenium rodium palladium zilver cadmium '
 'indium tin antimoon telluur jood xenon cesium barium lanthaan cerium praseodymium neodymium promethium samarium europium gadolinium '
 'terbium dysprosium holmium erbium thulium ytterbium lutetium hafnium tantaal wolfraam renium osmium iridium platina goud kwik '
 'thallium lood bismut polonium astaat radon francium radium actinium thorium protactinium uraan neptunium plutonium americium curium '
 'berkelium californium einsteinium fermium mendelevium nobelium lawrencium rutherfordium dubnium seaborgium bohrium hassium meitnerium '
 'darmstadtium roentgenium copernicium nihonium flerovium moscovium livermorium tennessine oganesson').split()
assert len(NAMEN) == 118

SYM = [pt.elements[z].symbol for z in range(1, 119)]
# periodictable gebruikt nog oude symbolen voor 113-118
SYM[112:118] = ['Nh', 'Fl', 'Mc', 'Lv', 'Ts', 'Og']

# rond 1869 bekend (Mendelejev ordende er ongeveer 63)
BEKEND_1869 = set('H Li Be B C N O F Na Mg Al Si P S Cl K Ca Ti V Cr Mn Fe Co Ni Cu Zn As Se Br Rb Sr Y Zr Nb Mo Ru Rh Pd Ag Cd In Sn Sb Te I Cs Ba La Ce Er Tb Ta W Os Ir Pt Au Hg Tl Pb Bi Th U'.split())
KUNSTMATIG = {43, 61, 85} | set(range(93, 119))  # eerst door mensen gemaakt

def plek(z):
    """(periode, groep, blok). La–Lu en Ac–Lr: groep 3 in de f-rij, zoals in Binas."""
    grenzen = [(1, 2), (3, 10), (11, 18), (19, 36), (37, 54), (55, 86), (87, 118)]
    for p, (a, b) in enumerate(grenzen, 1):
        if a <= z <= b:
            i = z - a
            break
    if p == 1:
        return p, (1 if z == 1 else 18), 's'
    if p in (2, 3):
        g = i + 1 if i < 2 else i + 11
        return p, g, 's' if i < 2 else 'p'
    if p in (4, 5):
        g = i + 1
        return p, g, 's' if g <= 2 else 'd' if g <= 12 else 'p'
    # periode 6 en 7
    if i < 2:
        return p, i + 1, 's'
    if i < 17:
        return p, 3, 'f'   # La..Lu / Ac..Lr in de f-rij
    g = i - 13
    return p, g, 'd' if g <= 12 else 'p'

SOORT = {}
for z in range(1, 119):
    s = SYM[z - 1]
    p, g, b = plek(z)
    if s in ('He', 'Ne', 'Ar', 'Kr', 'Xe', 'Rn'): k = 'edelgas'
    elif s in ('F', 'Cl', 'Br', 'I', 'At'): k = 'halogeen'
    elif g == 1 and s != 'H': k = 'alkali'
    elif g == 2: k = 'aardalk'
    elif s in ('B', 'Si', 'Ge', 'As', 'Sb', 'Te'): k = 'halfmet'
    elif s in ('H', 'C', 'N', 'O', 'P', 'S', 'Se'): k = 'nietmet'
    elif 57 <= z <= 71: k = 'lanthanide'
    elif 89 <= z <= 103: k = 'actinide'
    elif z >= 109: k = 'onbekend'
    elif b == 'd': k = 'overgang'
    else: k = 'metaal'
    SOORT[z] = k

# ---------- nucliden uit ICRP-107 ----------
MODUS = {'α': 'a', 'β-': 'b-', 'β+': 'b+', 'EC': 'ec', 'β+ & EC': 'b+', 'IT': 'it', 'SF': 'sf'}
def modus(m):
    return MODUS.get(m, m.replace('β-', 'b-').replace('β+', 'b+').replace('α', 'a').replace(' ', ''))

NUC = {}
for naam in rd.DEFAULTDATA.nuclides:
    naam = str(naam)
    n = rd.Nuclide(naam)
    sym, rest = naam.split('-')
    meta = rest.endswith('m') or rest.endswith('n')
    A = int(rest.rstrip('mn'))
    if sym not in SYM:
        continue
    Z = SYM.index(sym) + 1
    t = n.half_life('s')
    massa = round(float(n.atomic_mass), 6)
    if t == float('inf'):
        NUC[naam] = {'Z': Z, 'A': A, 't': 0, 'm': massa}
        continue
    modes = n.decay_modes(); prog = n.progeny(); fr = n.branching_fractions()
    v = []
    for mo, d, f in zip(modes, prog, fr):
        if f < 1e-4: continue
        v.append([modus(mo), str(d), round(float(f), 4)])
    NUC[naam] = {'Z': Z, 'A': A, 't': float('%.4g' % t), 'm': massa, 'v': v, **({'meta': 1} if meta else {})}

# stabiele kernen die ICRP-107 niet noemt: natuurlijke isotopen uit periodictable
for z in range(1, 84):
    el = pt.elements[z]
    for A in el.isotopes:
        iso = el[A]
        naam = f'{SYM[z-1]}-{A}'
        if iso.abundance and iso.abundance > 0 and naam not in NUC:
            NUC[naam] = {'Z': z, 'A': A, 't': 0, 'm': round(float(iso.mass), 6)}

# bismut-209 is niet stabiel (Orsay 2003): t½ ≈ 2,01·10¹⁹ jaar, alfaverval
NUC['Bi-209'].update({'t': float('%.4g' % (2.01e19 * 365.25 * 86400)), 'v': [['a', 'Tl-205', 1]]})

# superzware kernen (ongeveer; metingen aan enkele atomen)
J = 365.25 * 86400
SUPER = [
 # naam, t½ (s), [[modus, dochter, fractie]]
 ('Md-258', 51.5 * 86400, [['a', 'Es-254', 1]]),
 ('No-259', 58 * 60, [['a', 'Fm-255', 0.75], ['ec', 'Md-259', 0.25]]),
 ('No-257', 25, [['a', 'Fm-253', 1]]),
 ('Lr-266', 11 * 3600, [['sf', 'SF', 1]]),
 ('Lr-262', 4 * 3600, [['ec', 'No-262', 1]]),
 ('Rf-267', 1.3 * 3600, [['sf', 'SF', 1]]),
 ('Rf-261', 68, [['a', 'No-257', 0.82], ['sf', 'SF', 0.18]]),
 ('Db-268', 16 * 3600, [['sf', 'SF', 1]]),
 ('Db-270', 1 * 3600, [['sf', 'SF', 1]]),
 ('Sg-269', 14 * 60, [['a', 'Rf-265', 1]]),
 ('Sg-265', 9, [['a', 'Rf-261', 1]]),
 ('Rf-265', 2.5 * 60, [['sf', 'SF', 1]]),
 ('Bh-270', 60, [['a', 'Db-266', 1]]),
 ('Bh-274', 54, [['a', 'Db-270', 1]]),
 ('Db-266', 22 * 60, [['sf', 'SF', 1]]),
 ('Hs-269', 16, [['a', 'Sg-265', 1]]),
 ('Mt-278', 4.5, [['a', 'Bh-274', 1]]),
 ('Ds-281', 13, [['sf', 'SF', 0.9], ['a', 'Hs-277', 0.1]]),
 ('Hs-277', 0.011, [['sf', 'SF', 1]]),
 ('Ds-273', 0.00024, [['a', 'Hs-269', 1]]),
 ('Rg-282', 100, [['a', 'Mt-278', 1]]),
 ('Cn-285', 30, [['a', 'Ds-281', 1]]),
 ('Cn-277', 0.00079, [['a', 'Ds-273', 1]]),
 ('Cn-282', 0.0008, [['sf', 'SF', 1]]),
 ('Nh-286', 9.5, [['a', 'Rg-282', 1]]),
 ('Fl-289', 1.9, [['a', 'Cn-285', 1]]),
 ('Fl-286', 0.12, [['sf', 'SF', 0.6], ['a', 'Cn-282', 0.4]]),
 ('Mc-290', 0.65, [['a', 'Nh-286', 1]]),
 ('Lv-293', 0.057, [['a', 'Fl-289', 1]]),
 ('Lv-290', 0.009, [['a', 'Fl-286', 1]]),
 ('Ts-294', 0.051, [['a', 'Mc-290', 1]]),
 ('Og-294', 0.0007, [['a', 'Lv-290', 1]]),
]
for naam, t, v in SUPER:
    sym, A = naam.split('-')
    NUC.setdefault(naam, {'Z': SYM.index(sym) + 1, 'A': int(A), 't': float('%.3g' % t), 'm': None, 'v': v, 'ongeveer': 1})

# ---------- standaardisotoop per element ----------
STANDAARD = {}
for z in range(1, 119):
    el = pt.elements[z]
    nat = [(el[A].abundance, A) for A in el.isotopes if el[A].abundance]
    if nat and z < 84:
        STANDAARD[z] = f'{SYM[z-1]}-{max(nat)[1]}'
        continue
    kand = [k for k, x in NUC.items() if x['Z'] == z and not x.get('meta')]
    if not kand:
        STANDAARD[z] = None
        continue
    # zware natuurlijke elementen: het bekendste natuurlijke isotoop; anders het langstlevende
    vaste = {'Bi': 'Bi-209', 'Th': 'Th-232', 'U': 'U-238', 'Ra': 'Ra-226', 'Rn': 'Rn-222', 'Po': 'Po-210', 'Pa': 'Pa-231',
             'Ac': 'Ac-227', 'Fr': 'Fr-223', 'At': 'At-210', 'Pu': 'Pu-239', 'Am': 'Am-241', 'Bk': 'Bk-249', 'Cf': 'Cf-251'}
    if SYM[z-1] in vaste and vaste[SYM[z-1]] in NUC:
        STANDAARD[z] = vaste[SYM[z-1]]
        continue
    STANDAARD[z] = max(kand, key=lambda k: (NUC[k]['t'] == 0, NUC[k]['t']))

def stabiel_element(z):
    return any(x['t'] == 0 for x in NUC.values() if x['Z'] == z)

ELEMENTEN = []
for z in range(1, 119):
    p, g, b = plek(z)
    el = pt.elements[z]
    massa = None
    if any(el[A].abundance for A in el.isotopes) or z in (90, 91, 92):
        massa = round(float(el.mass), 1)
    ELEMENTEN.append({'Z': z, 'sym': SYM[z-1], 'naam': NAMEN[z-1], 'p': p, 'g': g, 'blok': b, 'soort': SOORT[z],
                      'massa': massa, 'std': STANDAARD[z], 'stabiel': stabiel_element(z),
                      **({'k1869': 1} if SYM[z-1] in BEKEND_1869 else {}), **({'kunst': 1} if z in KUNSTMATIG else {})})

def js_el():
    regels = ',\n'.join('  ' + json.dumps(e, ensure_ascii=False, separators=(',', ':')) for e in ELEMENTEN)
    return ('/* Gemaakt door bronnen/kernen/maak_gegevens.py — niet met de hand wijzigen.\n'
            '   118 elementen: Z, symbool, naam, periode (p), groep (g), blok, soort, standaard-atoommassa (u, 1 decimaal;\n'
            '   alleen voor elementen met een stabiele of zeer langlevende vorm), standaardisotoop (std), stabiel (heeft een stabiele kern),\n'
            '   k1869 (rond 1869 bekend), kunst (eerst door mensen gemaakt). Bronnen: zie maak_gegevens.py. */\n'
            f'export const ELEMENTEN = [\n{regels}\n];\n'
            'export const BIJ_Z = Object.fromEntries(ELEMENTEN.map(e => [e.Z, e]));\n'
            'export const BIJ_SYM = Object.fromEntries(ELEMENTEN.map(e => [e.sym, e]));\n')

def js_nu():
    rij = []
    for k in sorted(NUC, key=lambda k: (NUC[k]['Z'], NUC[k]['A'], k)):
        x = NUC[k]
        rij.append(f'  {json.dumps(k)}:{json.dumps(x, ensure_ascii=False, separators=(",", ":"))}')
    return ('/* Gemaakt door bronnen/kernen/maak_gegevens.py — niet met de hand wijzigen.\n'
            '   Per kern: Z, A, t = halveringstijd in seconden (0 = stabiel), m = atoommassa in u (AME2020),\n'
            '   v = [vervalwijze, dochter, fractie]; a = alfa, b- = bèta-min, b+ = bèta-plus, ec = elektronvangst, it = gammaverval\n'
            '   (isomere overgang), sf = spontane splijting. ongeveer = superzware kern, gemeten aan een paar atomen.\n'
            '   Bronnen: ICRP Publication 107 (2008), AME2020, NUBASE2020 (via radioactivedecay 0.6.1); zie maak_gegevens.py. */\n'
            'export const NUCLIDEN = {\n' + ',\n'.join(rij) + '\n};\n')

if __name__ == '__main__':
    uit = {UIT_EL: js_el(), UIT_NU: js_nu()}
    if '--check' in sys.argv:
        fout = [str(p) for p, t in uit.items() if not p.exists() or p.read_text() != t]
        print('verouderd: ' + ', '.join(fout) if fout else 'actueel')
        sys.exit(1 if fout else 0)
    for p, t in uit.items():
        p.write_text(t)
    print(len(ELEMENTEN), 'elementen,', len(NUC), 'nucliden')
