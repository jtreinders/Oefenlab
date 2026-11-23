#!/usr/bin/env python3
"""Statische inventarisatie van privacy-relevante code in site/.

Dit is geen browser- of hostingaudit: indirecte calls, cookies via HTTP-headers,
serviceworkers en verzoeken uit externe scripts kunnen ontbreken.
"""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / "site"
PATRONEN = {
    "localStorage": r"\blocalStorage\b",
    "sessionStorage": r"\bsessionStorage\b",
    "indexedDB": r"\bindexedDB\b",
    "cookies": r"\bdocument\s*\.\s*cookie\b|\bCookieStore\b",
    "fetch": r"\bfetch\s*\(",
    "XMLHttpRequest": r"\bXMLHttpRequest\b",
    "sendBeacon": r"\bsendBeacon\s*\(",
    "WebSocket": r"\bWebSocket\s*\(",
    "EventSource": r"\bEventSource\s*\(",
    "serviceWorker": r"\bserviceWorker\b",
    "externe_URL": r"https?://[^\s\"'<>\\)]+",
}
EXTENSIES = {".html", ".js", ".mjs", ".css", ".json"}
UITSLUITEN = {"site/img/catalogus/afbeeldingen.json"}


def inventariseer(site=SITE, root=ROOT):
    resultaten = []
    for bestand in sorted(site.rglob("*")):
        if not bestand.is_file() or bestand.suffix.lower() not in EXTENSIES:
            continue
        pad = bestand.relative_to(root).as_posix()
        if pad in UITSLUITEN:
            continue
        for nummer, regel in enumerate(bestand.read_text(encoding="utf-8", errors="replace").splitlines(), 1):
            for categorie, patroon in PATRONEN.items():
                for treffer in re.finditer(patroon, regel):
                    resultaten.append({"bestand": pad, "regel": nummer, "categorie": categorie,
                                       "waarde": treffer.group(0)[:160]})
    return resultaten


if __name__ == "__main__":
    resultaten = inventariseer()
    print(json.dumps({
        "waarschuwing": "Statische broncode-inventarisatie, geen volledige privacy-/hosting-/browseraudit",
        "aantallen": dict(sorted(Counter(item["categorie"] for item in resultaten).items())),
        "treffers": resultaten,
    }, ensure_ascii=False, indent=2))
