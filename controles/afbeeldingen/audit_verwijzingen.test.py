#!/usr/bin/env python3
"""Regressies voor de statische audit, zonder volledige site of externe modules."""
import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

BRON = Path(__file__).with_name("audit_verwijzingen.py")


def controleer(tekst, verwacht_fout):
    with tempfile.TemporaryDirectory() as tijdelijk:
        root = Path(tijdelijk)
        script = root / "controles" / "afbeeldingen" / "audit_verwijzingen.py"
        script.parent.mkdir(parents=True)
        shutil.copyfile(BRON, script)
        catalogus = root / "site" / "img" / "catalogus" / "afbeeldingen.json"
        catalogus.parent.mkdir(parents=True)
        catalogus.write_text(json.dumps([{
            "id": "afgekeurd-voorbeeld",
            "pad": "img/test/afgekeurd-voorbeeld.webp",
            "status": "afgekeurd",
        }]), encoding="utf-8")
        pagina = root / "site" / "les.svg"
        pagina.write_text(tekst, encoding="utf-8")
        resultaat = subprocess.run(
            [sys.executable, str(script)], capture_output=True, text=True, check=False
        )
        if resultaat.returncode != (1 if verwacht_fout else 0):
            raise AssertionError((tekst, resultaat.returncode, resultaat.stdout, resultaat.stderr))
        rapport = json.loads(resultaat.stdout)
        assert bool(rapport["mogelijke_leerlingverwijzingen"]) == verwacht_fout, tekst


for inhoud in (
    "img/test/afgekeurd-voorbeeld.webp",
    "img%2Ftest%2Fafgekeurd-voorbeeld.webp",
    "img&#47;test&#47;afgekeurd-voorbeeld.webp",
    "afgekeurd-voorbeeld",
):
    controleer(inhoud, True)
controleer("img/test/goedgekeurd-voorbeeld.webp", False)
print("Auditverwijzingen: letterlijke, URL-gecodeerde, HTML-gecodeerde en SVG-verwijzingen getest.")
