#!/usr/bin/env python3
"""Statische acceptatiechecks voor publicatiepagina's; geen browseraudit."""
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "site"

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.footers = 0
        self.in_footer = False

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == "footer":
            self.in_footer = True
            self.footers += 1
        if tag == "a" and self.in_footer:
            self.links.append(data.get("href", ""))

    def handle_endtag(self, tag):
        if tag == "footer":
            self.in_footer = False

for naam in ("index.html", "disclaimer.html"):
    inhoud = (ROOT / naam).read_text(encoding="utf-8")
    parser = Links()
    parser.feed(inhoud)
    assert parser.footers == 1, f"{naam}: verwacht één footer"
    for link in ("disclaimer.html", "mailto:info@jtreinders.nl", "over-oefenlab.html", "voor-docenten.html"):
        assert link in parser.links, f"{naam}: footer mist {link}"
privacy = (ROOT / "disclaimer.html").read_text(encoding="utf-8")
for woord in ("localStorage", "sessionStorage", "IndexedDB", "hosting", "voorlopig"):
    assert woord in privacy, f"Privacytekst mist {woord}"
print("Statische privacy- en footercontrole geslaagd")
