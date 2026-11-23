"""Onafhankelijke controle van de R/S-waarden in het Stereolab.

Leest de SMILES uit site/hoger-onderwijs/stereolab/kern.js en laat RDKit
(nieuwe CIP-labeler) de stereocentra benoemen. De uitvoer is de tabel
VERWACHT in bronnen/tests/stereo.test.mjs.

Alleen nodig als er moleculen bijkomen; niet in CI (RDKit staat daar niet).
    pip install rdkit
    python3 bronnen/stereolab/controleer-rdkit.py
"""
import json, re, sys
from pathlib import Path
from rdkit import Chem
from rdkit.Chem import rdCIPLabeler

kern = Path(__file__).resolve().parents[2] / "site/hoger-onderwijs/stereolab/kern.js"
tekst = kern.read_text(encoding="utf-8")
uit = {}
for m in re.finditer(r"\{id:'([^']+)'[^}]*?smiles:'([^']+)'", tekst):
    mid, smi = m.groups()
    mol = Chem.MolFromSmiles(smi)
    if mol is None:
        sys.exit(f"RDKit kan {mid} niet lezen: {smi}")
    rdCIPLabeler.AssignCIPLabels(mol)
    uit[mid] = [[a.GetIdx(), a.GetProp("_CIPCode")] for a in mol.GetAtoms() if a.HasProp("_CIPCode")]
print(json.dumps(uit, ensure_ascii=False, indent=1))
