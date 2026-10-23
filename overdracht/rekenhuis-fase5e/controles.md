# Controles fase 5E

23 oktober 2026. Basis main `ced58de05d7d215d4fde8902e293b9daaed98c96`.
Alle checks betreffen het onderzoeksmodel of regressie van de ongewijzigde app.
Geen nieuwe spelwerking of schema-5-migratie geïmplementeerd of getest.

| Controle | Daadwerkelijk resultaat |
| --- | --- |
| `node bronnen/rekenhuis/balans/bouwvoortgang.mjs` en `--check` | Zes onderzoeksbestanden gegenereerd en byte voor byte gecontroleerd; 324 spaaruitkomsten, 522 bouwstappen |
| Kruiscontrole 5D | Alle drie antwoordprofielopbrengsten gelijk aan de eerdere echte-reward-enumeratie; A/B/C-routekosten, reeksen en weken bij vijf gemiddeld exact gelijk |
| Bouwsommen en migratiemapping | Alle stapprijzen positief en maximaal 100; sommen per huis-/grondtype en per oude sportfase exact; alle 57 variant/project/oude-fasecombinaties gecontroleerd op resterende kosten, voltooid altijd nul |
| `node bronnen/rekenhuis/balans/simuleer.mjs --check` | Tien eerdere 5D-bestanden gelijk; 5120 beloningspatronen/formules bevestigd |
| `python3 tools/controleer.py` | Alles in orde; 85 HTML-bestanden, 37 onderdelen in negen vakken |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | 33 browsermodules in orde |
| `node bronnen/rekenhuis/tests/model.test.mjs` | 60/60 geslaagd, geen failures of skips; bestaande migraties, beloningen, boosters, huis-/sportbetalingen, herhaling en import/export |
| `REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5c.cjs` | Geslaagd op 390/768/1280 px: bestaande hulp en spaardoeltekst, toetsenbordplaatsing/draaien/opbergen, herladen, docentlijst en echte export; ook zonder opslag |
| `python3 tools/browsertest.py` via tijdelijke lokale Chromium-launcher | 69 pagina's in orde; geen JS-/netwerkfouten. Alleen de twee bekende Schakelingenlab-scrollwaarschuwingen (567/615 px op 390 px) |
| Documentlinks en scope | Alle lokale links bestaan; uitsluitend de tien genoemde onderzoeks-/overdrachtsbestanden toegevoegd; geen diff in `site/`, `tools/`, `.github/` of `bronnen/rekenlab/` |
| `git diff --check` en staged check | Geslaagd |
| Actuele main vóór oplevering opnieuw opgehaald | Nog steeds `ced58de05d7d215d4fde8902e293b9daaed98c96` |

Omgeving: Node 24.19.0, Python 3.12.14, Chromium 154.0.8037.57 op Linux.
Voor de algemene Python-browserproef koos alleen het tijdelijke proces
`BrowserType.launch(executable_path='/usr/bin/chromium')`; geen repositorytool
gewijzigd. Browserproeven zijn uitgevoerd met toegang tot lokale sockets.
De gerichte 5C-proef test de huidige spaardoeltekst en huidige spelbediening,
niet de nieuwe voorgestelde voortgangsbalk of bouwstappen.

Ruwe uitvoer is tijdens de sessie lokaal bewaard onder `/tmp/rekenhuis-5e-*`;
het reproduceerbare resultaat staat hierboven. Geen nieuwe tests met vaste
siteaantallen, afhankelijkheden of workflows toegevoegd. Geen echte leerlingen,
fysieke tablets, nieuwe illustraties, toekomstige migratie of klasseneffecten
getest. Die onderdelen vragen een latere implementatie- en beoordelingsronde.
