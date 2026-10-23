# Controlebewijs ontwerpconsolidatie

Uitgevoerd op 23 oktober 2026 tegen main `689fd74c8fdbc2519ff2326ec8a9a7698aabad33` plus uitsluitend documentatie.

- `controlerapport.json`: uitvoer van `python3 tools/controleer.py --rapport controlerapport.json`; geslaagd.
- `homepage-b-resultaten.json`: ongewijzigde gerichte homepage-B-test, 18/18 groepen; systeem-Chromium 154.0.8037.57. De tijdelijke launcher selecteerde alleen de aanwezige browser en Playwright-driver. Geen site- of testcode gewijzigd.
- `browsertest.txt`: volledige sitebrowsertest; 68 pagina’s geslaagd, twee bekende waarschuwingen voor Schakelingenlab/practicum op mobiel.
- `seo-nulmeting.json`: broninventarisatie van title, description, canonical, robots en meta refresh voor alle 84 HTML-bestanden; geen live HTTP- of Google-indexeringscontrole.

Daarnaast slaagde `python3 bronnen/tests/audit-controles.py`. Geen fysieke Safari/iPhone-, Android- of schermlezeracceptatie uitgevoerd. Zie het werkregister voor de grenzen van deze controles.
