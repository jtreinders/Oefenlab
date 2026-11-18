#!/usr/bin/env python3
"""Kleine regressie voor de statische privacy-inventarisatie."""
import tempfile
from pathlib import Path
from inventariseer import inventariseer

with tempfile.TemporaryDirectory() as tijdelijk:
    root = Path(tijdelijk)
    site = root / "site"
    site.mkdir()
    (site / "oefening.js").write_text(
        "localStorage.setItem('test', '1');\n"
        "fetch('/versie.json');\n"
        "document.cookie = 'test=1';\n"
        "const api = 'https://voorbeeld.nl/pad';\n",
        encoding="utf-8",
    )
    resultaat = inventariseer(site, root)
    categorieen = {r["categorie"] for r in resultaat}
    assert {"localStorage", "fetch", "cookies", "externe_URL"} <= categorieen
    assert all(r["bestand"] == "site/oefening.js" for r in resultaat)
print("Privacy-inventarisatie: regressie geslaagd")
