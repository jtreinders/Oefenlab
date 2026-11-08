# Uitgevoerde controles — 8 november 2026

- `python tools/controleer.py`: 121 HTML-bestanden, geen fouten; bestaande waarschuwing Meetlab mist knop “Zo leer je dit”. Niet gewijzigd.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: 101/101 geslaagd, 54,3 s. Geen volledige Rekenlab- of spelbrowsermatrix gestart.
- Onderzoeksvalidator: 72 PNG/WebP-exports technisch geslaagd; geen semantische/visuele vrijgave.
- Exportherhaling na vastzetten sRGB-profiel: 72/72 bestandshashes gelijk. Aanvankelijke ICC-tijdstempelafwijking gedocumenteerd.
- Gevraagde afzonderlijke HTML-captures: 390/768/1280 × vier viewindices; geen horizontale paginaoverloop, ontbrekende beelden of pagina-JavaScriptfouten. Chromium 156, DPR 1. Dit zijn echte volledige screenshots, geen browsermockups.
- Geen fysieke mobiele test, onafhankelijke gebruikersscore of tijdmeting van menselijke illustrator. Geen bewezen kosten per goedgekeurd object.
- Alleen twee onderzoeksmappen gewijzigd; geen spelcode, catalogus/saves, sitebrede bestanden of workflows. PR #390/#391/#393 niet gewijzigd. Geen merge of publicatie.

Machineleesbare onderzoeksresultaten staan in `bronnen/rekenhuis/ai-assetworkflow-pilot/measurements/`; zware bestaande regressielogs worden niet meegekopieerd.
