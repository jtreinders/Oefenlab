#!/usr/bin/env python3
"""Rekent met RDKit elke R, S en elk alkeen na uit de hulpteksten van Stereochemie en van Substitutie en eliminatie.
Nodig: pip install rdkit. Gebruik: python3 bronnen/stereolab/controleer-hulpteksten.py"""
import sys

from rdkit import Chem
from rdkit.Chem import rdCIPLabeler
from rdkit.Chem.EnumerateStereoisomers import EnumerateStereoisomers

fout = 0


def zeg(ok, t):
    global fout
    fout += not ok
    print(('ok    ' if ok else 'FOUT  ') + t)


def label(smi):
    m = Chem.MolFromSmiles(smi)
    rdCIPLabeler.AssignCIPLabels(m)
    return [a.GetProp('_CIPCode') for a in m.GetAtoms() if a.HasProp('_CIPCode')]


def volgorde(hoogste, laagste):
    """True als `hoogste` voor `laagste` gaat. Methode: een centrum met F, H en de twee groepen. CH2CH3 gaat zeker voor CH3 (de ijk).
    Krijgt het centrum met `hoogste` op de plek van CH2CH3 dezelfde letter als de ijk, dan is de volgorde gelijk."""
    ijk = label('F[C@@H](CC)C')
    return label(f'F[C@@H]({hoogste}){laagste}') == ijk != label(f'F[C@@H]({laagste}){hoogste}')


zeg(volgorde('CO', 'C#N'), 'CH2OH gaat voor C≡N')
zeg(volgorde('CCl', 'C(C)(C)C'), 'CH2Cl gaat voor C(CH3)3')
zeg(volgorde('C(C)C', 'CCBr'), 'CH(CH3)2 gaat voor CH2CH2Br')
zeg(volgorde('CCCl', 'CCC'), 'CH2CH2Cl gaat voor CH2CH2CH3')
zeg(volgorde('c1ccccc1', 'C(C)(C)C'), 'de benzeenring gaat voor C(CH3)3')
zeg(volgorde('C(=O)O', 'CO') and volgorde('CS', 'C(=O)O'), 'CH2SH > COOH > CH2OH')
zeg(volgorde('C(=O)OC', 'C#N') and volgorde('C#N', 'C'), 'COOCH3 > CN > CH3')

centra = lambda s: Chem.FindMolChiralCenters(Chem.MolFromSmiles(s), includeUnassigned=True, useLegacyImplementation=False)
zeg(len(centra('CCC(C)CCCC')) == 1, '3-methylheptaan heeft één stereocentrum')
zeg(len(centra('CCCC(C)CCC')) == 0, '4-methylheptaan heeft er geen')
zeg(len(centra('ClCBr')) == 0, 'CH2BrCl is niet chiraal')
zeg(len(centra('CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C')) == 8, 'cholesterol heeft 8 stereocentra')
iso = {Chem.MolToSmiles(x) for x in EnumerateStereoisomers(Chem.MolFromSmiles('CCC(O)C(O)CC'))}
zeg(len(iso) == 3, f'hexaan-3,4-diol: {len(iso)} stereo-isomeren')

ser, cys = 'N[C@@H](CO)C(=O)O', 'N[C@@H](CS)C(=O)O'  # precies dezelfde ruimtelijke bouw, O vervangen door S
zeg(label(ser) != label(cys), f'serine {label(ser)} en cysteïne {label(cys)}: zelfde bouw, andere letter')

# SN2: X vervangen door Nu met inversie. In SMILES: Nu op de plek van X zetten en @ en @@ omkeren.
def sn2(voor, x, nu):
    draai = voor.replace('@@', '#').replace('@', '@@').replace('#', '@')
    return draai.replace(x, nu, 1)


v = 'Br[C@@H](C)C(=O)OC'
if label(v) != ['R']:
    v = 'Br[C@H](C)C(=O)OC'
na = sn2(v, 'Br', 'N#C')
zeg(label(v) == ['R'] and label(na) == ['R'], f'(R)-methyl-2-broompropanoaat + CN⁻ met inversie: {label(v)} → {label(na)}')
b = 'Br[C@@H](C)CC'
zeg(label(b) != label(sn2(b, 'Br', 'I')), 'ijk: 2-broombutaan + I⁻ met inversie draait de letter wel om')
sys.exit(1 if fout else 0)
