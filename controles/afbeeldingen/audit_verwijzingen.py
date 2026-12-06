#!/usr/bin/env python3
"""Audit rechtstreekse verwijzingen naar afgekeurde catalogusbeelden.

Uitvoeren vanaf de repository: python3 controles/afbeeldingen/audit_verwijzingen.py
Exitcode 1 bij verdachte leerlingverwijzingen; beheer en bronbestanden worden apart gemeld.
Deze statische scan bewijst NIET dat dynamisch opgebouwde URLs of browser-CSS veilig zijn.
"""
import html
import json
import re
import sys
from urllib.parse import unquote
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "site"
CATALOGUS = SITE / "img/catalogus/afbeeldingen.json"
UITSLUITINGEN = {"site/afbeeldingen/browser.js", "site/afbeeldingen/media-browser.js",
                 "site/afbeeldingenbibliotheek.html"}
EXTENSIES = {".html", ".js", ".mjs", ".css", ".json", ".svg"}
catalogus = json.loads(CATALOGUS.read_text(encoding="utf-8"))
afgekeurd = [a for a in catalogus if a["status"] == "afgekeurd"]
fouten = []
gevonden = []
# Groepeer letterlijke kandidaten één keer. De voorselectie is ruimer dan
# de bestaande woordgrenzen: daarna gebruikt de audit de precieze patronen.
controles = []
letterlijk = set()
for a in afgekeurd:
    pad, sleutel = a["pad"], a["id"]
    naam = Path(pad).name
    letterlijk.update((pad, naam, sleutel))
    controles.append((a, (
        re.compile(re.escape(pad)),
        re.compile(re.escape(naam)),
        re.compile(r"(?<![\w-])" + re.escape(sleutel) + r"(?![\w-])"),
    )))
kandidaat = re.compile("|".join(map(re.escape, sorted(letterlijk))) if letterlijk else r"(?!)")

for bestand in sorted(SITE.rglob("*")):
    if not bestand.is_file() or bestand.suffix not in EXTENSIES:
        continue
    rel = bestand.relative_to(ROOT).as_posix()
    if rel == "site/img/catalogus/afbeeldingen.json":
        continue  # Catalogus is bron van waarheid, geen leerlingverwijzing.
    tekst = bestand.read_text(encoding="utf-8", errors="replace")
    regels = []
    # Bewaar dezelfde drie varianten en regelnummers, maar decodeer elke regel
    # niet opnieuw voor elk afgekeurd item. Dubbele varianten tellen één keer.
    for nummer, regel in enumerate(tekst.splitlines(), 1):
        zonder_html = html.unescape(regel) if "&" in regel else regel
        zonder_url = unquote(zonder_html) if "%" in zonder_html else zonder_html
        varianten = tuple(dict.fromkeys((regel, zonder_html, zonder_url)))
        if any(kandidaat.search(v) for v in varianten):
            regels.append((nummer, regel, varianten))
    for a, patronen in controles:
        for nummer, regel, varianten in regels:
            if any(p.search(variant) for p in patronen for variant in varianten):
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
