#!/usr/bin/env python3
"""Bouwt de oortekening voor het Geluidlab uit oor-bron.svg.

Wat dit script doet:
- haalt de Tsjechische labels en de pijlen uit de bron (die zet het lab zelf, in het Nederlands);
- rondt de coördinaten af, zodat het bestand kleiner wordt;
- zet de tekening en de losse delen (voor het oplichten en aanklikken) als JavaScript
  tussen de markeringen OOR-TEKENING in site/natuurkunde/geluidlab.html.

Gebruik:  python3 bronnen/geluidlab/maak_oor.py          (bouwt opnieuw)
          python3 bronnen/geluidlab/maak_oor.py --check  (controleert of het lab actueel is)

Bron en licentie: zie LEESMIJ.md in deze map.
"""
import json
import pathlib
import re
import sys

HIER = pathlib.Path(__file__).resolve().parent
BRON = HIER / "oor-bron.svg"
DOEL = HIER.parent.parent / "site" / "natuurkunde" / "geluidlab.html"
BEGIN = "/* OOR-TEKENING: gebouwd met bronnen/geluidlab/maak_oor.py; niet met de hand aanpassen */"
EINDE = "/* EINDE OOR-TEKENING */"

# Delen van de tekening die het lab kan laten oplichten (id's uit oor-bron.svg).
DELEN = {
    "oorschelp": ["path52", "path60", "path62", "path64"],
    "gehoorgang": ["path58"],
    "trommelvlies": ["path56"],
    "hamer": ["path54"],
    "aambeeld": ["path48"],
    "stijgbeugel": ["path38"],
    "trommelholte": ["path2501"],
    "eustachius": ["path2501", "path16", "path20"],
    "slakkenhuis": ["path18", "path22"],
    "evenwicht": ["path18", "path2517"],
    "gehoorzenuw": ["path2473"],
}


def verwijder_laag(svg, laag_id):
    i = svg.find('id="%s"' % laag_id)
    if i < 0:
        return svg
    a = svg.rfind("<g", 0, i)
    diepte, j = 0, a
    while True:
        n1 = svg.find("<g", j + 1)
        n2 = svg.find("</g>", j + 1)
        if n1 != -1 and n1 < n2:
            diepte, j = diepte + 1, n1
        elif diepte == 0:
            return svg[:a] + svg[n2 + 4:]
        else:
            diepte, j = diepte - 1, n2


def rond(d):
    return re.sub(r"-?\d+\.\d+", lambda m: ("%.1f" % float(m.group(0))).rstrip("0").rstrip("."), d)


def bouw():
    svg = BRON.read_text(encoding="utf-8")
    for laag in ("layer3", "layer4"):
        svg = verwijder_laag(svg, laag)
    svg = re.sub(r"<metadata.*?</metadata>", "", svg, flags=re.S)
    svg = re.sub(r"<sodipodi:namedview.*?/>", "", svg, flags=re.S)
    svg = re.sub(r"<inkscape:perspective.*?/>", "", svg, flags=re.S)
    svg = re.sub(r"<!--.*?-->", "", svg, flags=re.S)
    svg = re.sub(r'\s(?:sodipodi|inkscape):[\w-]+="[^"]*"', "", svg)
    svg = re.sub(r'\sxmlns:(?:sodipodi|inkscape|dc|cc|rdf)="[^"]*"', "", svg)
    svg = re.sub(r'\bd="([^"]+)"', lambda m: 'd="%s"' % rond(m.group(1)), svg)
    svg = re.sub(r"\s+", " ", svg).replace("> <", "><").strip()
    svg = svg[svg.find("<svg"):]

    paden = {}
    for m in re.finditer(r"<path\b[^>]*>", svg):
        el = m.group(0)
        i = re.search(r'\bid="([^"]+)"', el)
        d = re.search(r'\bd="([^"]+)"', el)
        if i and d:
            paden[i.group(1)] = d.group(1)
    delen = {naam: [paden[p] for p in ids] for naam, ids in DELEN.items()}

    js = "%s\nconst OOR_SVG=%s;\nconst OOR_DELEN=%s;\n%s" % (
        BEGIN, json.dumps(svg, ensure_ascii=False), json.dumps(delen, ensure_ascii=False, separators=(",", ":")), EINDE)
    return js


def main():
    js = bouw()
    html = DOEL.read_text(encoding="utf-8")
    patroon = re.compile(re.escape(BEGIN) + r".*?" + re.escape(EINDE), re.S)
    if not patroon.search(html):
        sys.exit("Markering OOR-TEKENING niet gevonden in %s" % DOEL)
    nieuw = patroon.sub(lambda m: js, html)
    if "--check" in sys.argv:
        if nieuw != html:
            sys.exit("geluidlab.html is niet actueel: draai bronnen/geluidlab/maak_oor.py")
        print("Oortekening is actueel.")
        return
    DOEL.write_text(nieuw, encoding="utf-8")
    print("Oortekening ingebouwd (%d tekens)." % len(js))


if __name__ == "__main__":
    main()
