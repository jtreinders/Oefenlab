#!/usr/bin/env python3
"""Audit rechtstreekse verwijzingen naar afgekeurde catalogusbeelden.

Uitvoeren vanaf de repository: python3 controles/afbeeldingen/audit_verwijzingen.py
Exitcode 1 bij verdachte leerlingverwijzingen; beheer en bronbestanden worden apart gemeld.
Deze statische scan bewijst NIET dat dynamisch opgebouwde URLs of browser-CSS veilig zijn.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "site"
CATALOGUS = SITE / "img/catalogus/afbeeldingen.json"
UITSLUITINGEN = {"site/afbeeldingen/browser.js", "site/afbeeldingen/media-browser.js",
                 "site/afbeeldingenbibliotheek.html"}
EXTENSIES = {".html", ".js", ".mjs", ".css", ".json"}
catalogus = json.loads(CATALOGUS.read_text(encoding="utf-8"))
afgekeurd = [a for a in catalogus if a["status"] == "afgekeurd"]
fouten = []
gevonden = []
for bestand in sorted(SITE.rglob("*")):
    if not bestand.is_file() or bestand.suffix not in EXTENSIES:
        continue
    rel = bestand.relative_to(ROOT).as_posix()
    if rel == "site/img/catalogus/afbeeldingen.json":
        continue  # Catalogus is bron van waarheid, geen leerlingverwijzing.
    tekst = bestand.read_text(encoding="utf-8", errors="replace")
    for a in afgekeurd:
        # Exact pad of bestandsnaam, inclusief eventueel URL-gecodeerde paden.
        # Een losse ID zonder bestandspad telt alleen bij expliciete selecties.
        naam = Path(a["pad"]).name
        pad = a["pad"]
        patronen = [re.escape(pad), re.escape(naam)]
        patronen.append(r"(?<![\w-])" + re.escape(a["id"]) + r"(?![\w-])")
        regels = tekst.splitlines()
        for nummer, regel in enumerate(regels, 1):
            if any(re.search(p, regel) for p in patronen):
                context = "beheer" if rel in UITSLUITINGEN else (
                    "test/metadata" if rel.endswith(".json") else "mogelijk_leerling")
                item = {"id": a["id"], "bestand": rel, "regel": nummer,
                        "context": context, "fragment": regel.strip()[:180]}
                gevonden.append(item)
                if context == "mogelijk_leerling":
                    fouten.append(item)
print(json.dumps({"catalogus": len(catalogus), "afgekeurd": len(afgekeurd),
                  "treffers": gevonden, "mogelijke_leerlingverwijzingen": fouten},
                 ensure_ascii=False, indent=2))
if fouten:
    print("WAARSCHUWING: controleer de gemelde verwijzingen handmatig.", file=sys.stderr)
    sys.exit(1)
