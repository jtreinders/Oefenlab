# Testrapport Stoffenonderzoekslab

Uitgevoerd op 17 oktober 2026, met Chromium 151 (Playwright) en software-WebGL (SwiftShader).

| Controle | Uitkomst |
|---|---|
| `tests/model.mjs` | Geslaagd: eenheden, balkvolume, dichtheid, filtratie, thermische uitzetting, leerdoelconfiguraties en 909 onderdompelposities met volumebehoud |
| `tests/browser.cjs` | Geslaagd: 226 schermen/vragen; alle 18 leerdoelen in complete rondes; alle modules, tabs, experimentkeuzes en 2D/3D-schakelaars |
| Resoluties | 1280 × 900 en 390 × 800; geen horizontale overloop |
| Kernproeven | Onbekende stoffen, vijf veiligheidssituaties, vier mengsels, vier filtraties, alcohol, weegschaal/tarra, drie maatcilinderschalen, balk, drie onderdompelvoorwerpen, zes omrekenrichtingen, vergelijking, dichtheidsberekening, drijven/zweven/zinken, verwarmen |
| Browserconsole en netwerk | 0 JavaScript-fouten, 0 ontbrekende runtimebestanden, 0 externe runtimeverzoeken |
| Opslag | Voortgang blijft na herladen; de app opent en werkt bij geblokkeerde localStorage |
| WebGL-fallback | Alle WebGL-contexttypen geblokkeerd; 2D blijft zichtbaar en bruikbaar met melding |
| Animatie zonder verminderde beweging | Geslaagd: beweging, pauze, hervatten, opnieuw, behoud bij 2D/3D, uitleg pauzeren |
| Toegankelijkheid | Toetsenbordfocus 3 px; tabpijltjes, native invoer en alternatieven voor slepen/draaien. Geen volledige schermlezeraudit uitgevoerd |
| Bouwen | Gecontroleerd; publicatiebestanden zijn uit de geleverde bron opgebouwd |

De machineleesbare uitkomst staat in `stoffenonderzoekslab-testresultaten.json`. De zes beelden staan in `stoffenonderzoekslab-beelden/`.

## Controle van de gehele repository

De wijziging is gebaseerd op `main` commit `95b68f8` (inclusief de inmiddels samengevoegde reparatie van 3D en bediening). Alleen de nieuwe app, documentatie, kaartafbeelding en één extra kaartblok worden toegevoegd.

`tools/controleer.py` is lokaal uitgevoerd. De lokaal opgehaalde repository mist uitsluitend het bestaande bestand `natuurkunde/straling/animatie.html`: het GitHub-uitleesgereedschap levert voor dit grote bestand geen inhoud. Daardoor meldde de lokale volledige controle één ontbrekend bestaand bestand, buiten deze wijziging. Er zijn geen lokale fouten voor het nieuwe lab. Het bestand is aantoonbaar aanwezig op `main`; het wordt niet gewijzigd, nagemaakt of omzeild. De GitHub-PR-controle draait op een volledige checkout en is daarom de volledige sitecontrole.

Niet getest: fysieke telefoon, Chromebook, digibord, echte leerlingen of een volledige WCAG-audit. De simulaties zijn vereenvoudigd zoals beschreven in de overdracht.


## Versie 1.1 — controle op 19 oktober 2026

Basis `main`: `9a8ac6657ba92052997606ef1802caa6121d72e9`. Chrome via Node/Playwright, lokale HTTP-server, software-WebGL; minder beweging in de brede tests, echte beweging in de animatietest.

| Controle | Uitkomst |
|---|---|
| `tests/model.mjs` | Geslaagd: alle bestaande modelcontroles, 18 doelen en 909 onderdompelposities. |
| `tests/browser.cjs` | Geslaagd: 226 schermen/vragen, bestaande proeven, complete rondes voor alle doelen, opslag, 2D/3D en fallback. |
| `tests/loading.cjs` | Geslaagd: geen `.mjs`-runtimeverzoeken, ontbrekende modules geven een zichtbare herstelactie. |
| `tests/animation.cjs` | Geslaagd: pauze, hervatten, reset en behoud bij 2D/3D; uitleg pauzeren. |
| `tests/research.mjs` | Geslaagd: versievalidatie, onderzoeksstatus, behouden notities, meetreeksen en criteria voor drie niveaus. |
| `tests/research-browser.cjs` | Geslaagd: oude voortgang blijft; notities en meetregels bij instellingen, tabs, 2D/3D en herladen; bewust nieuw onderzoek; alle drie opdrachten afgerond; voorspelling en verdamping alcohol; gerichte foutfeedback; goedgekeurd beeld laadt; falende beeldbank blokkeert niet; toetsenbord en touch-emulatie. |
| Breedtes | 390, 768 en 1280 px; alle experimenten zonder horizontale pagina-overloop in de nieuwe controle. |
| Runtime nieuwe routes | Geen JavaScript-paginafouten, ontbrekende bestanden of externe verzoeken in de geslaagde onderzoeksbrowsertest. |
| `tools/controleer.py` | Geslaagd: 72 HTML-bestanden; Alles in orde. |
| Bouw en scope | Bron/publicatie synchroon gecontroleerd; uitsluitend labbestanden en eigen overdracht/testbeelden gewijzigd. |

Voor de brede test is een bestaande timingfout bij herladen gecorrigeerd: eerst op de geladen activiteit wachten en daarna pas de bewaarde voortgang lezen. Uitlegtests kiezen op de inhoud van het juiste antwoord, omdat de antwoordpositie nu wisselt. De nieuwe beeldtest wacht op werkelijk geladen pixels. WebGL-suites zijn achtereenvolgens uitgevoerd; gelijktijdige browsers konden lokaal incidenteel geen WebGL-context krijgen.

Reproduceren vanaf de repositorymap, met lokale server in `site/` op poort 8765 en Playwright beschikbaar:

```sh
python bronnen/stoffenonderzoekslab/build.py
python tools/controleer.py
node bronnen/stoffenonderzoekslab/tests/model.mjs
node bronnen/stoffenonderzoekslab/tests/research.mjs
node bronnen/stoffenonderzoekslab/tests/loading.cjs
node bronnen/stoffenonderzoekslab/tests/browser.cjs
node bronnen/stoffenonderzoekslab/tests/animation.cjs
node bronnen/stoffenonderzoekslab/tests/research-browser.cjs
```

Optioneel `BROWSER_PATH` naar een geïnstalleerde Chromium-browser en `NODE_PATH` naar Playwright; `SHOTS_DIR` bepaalt de uitvoermap. Screenshots en machineleesbare nieuwe resultaten: `stoffenonderzoekslab-beelden/v1-1/`.

Geen fysieke touchapparaten of schermlezer getest; touch-emulatie is geen volledige fysieke validatie. Geen leerlingproef of volledige WCAG-audit. De Python-sitebrowsertest kon lokaal niet draaien omdat Playwright in de Python-runtime ontbreekt. Er zijn geen gedeelde workflows gewijzigd.
