# Controleoverzicht

Uitgevoerd met Playwright en systeem-Chromium, lokale HTTP-server, software-WebGL. Geen Chromium-blokkade in deze omgeving.

| Eis | Status | Bewijs / begrenzing |
|---|---|---|
| Nieuwste main en aparte branch | Geslaagd | main `129757a`; eigen herstelbranch; geen merge of livepublicatie. |
| Inventarisatie en beslissingen per app | Geslaagd | `INVENTARISATIE.md` vóór wijzigingen; `VERWERKING.md` geeft definitieve keuzes. |
| Zichtbare tegellabels en aparte typering | Geslaagd | 31 kaarten, 21 niveaulabels, rendering en overloopcontrole op 1280/390 px. |
| Eén hoofdbeeld voor 2D/3D | Geslaagd | Tien labpagina's plus boot/helling: bronbeeld verborgen; canvas op dezelfde x/y/breedte/hoogte. Geen los paneel. |
| Instellingen en camerabediening | Geslaagd | Bestaande toestand blijft behouden; echte cameraverplaatsing met toetsen; terug naar zichtbaar 2D. |
| Geen onnodige 3D-renderlus in 2D | Geslaagd | Frame-id na terugschakelen nul; geen blijvend canvas-renderloop. |
| Druk: geometrie en contactoppervlakken | Geslaagd | Vijf contexten met dezelfde A2/A1-verhouding als de bron; bestaande p=F/A-logica behouden. |
| Boot en helling | Geslaagd | Ruimtelijke romp, waterlijn, ondergedompelde kiel; massa/dichtheid veranderen gedeelde diepgang; helling 25° gecontroleerd. |
| Reflections en Meetlab alleen 2D | Geslaagd | Vier spelvarianten en Meetlab laden zonder nieuwe 3D-interface. Instrumenten en spelcode blijven behouden. |
| Pauze/hervatten/herstart | Geslaagd | Echte Druk-toestand, vallende druppels, beide krachtenuitleggen en stroombeelden bevroren; gedeelde klok en herstart in labfamilies en Straling getest. |
| Druppels bij langzaam titreren | Geslaagd | Eén druppel van 0,05 mL zichtbaar bij drie buretstanden; coördinaten en bronvolume blijven gelijk tijdens pauze; pool telt 48 objecten. |
| pH- en volumelogica behouden | Geslaagd | Bestaande chemische formules en rekenfuncties niet gewijzigd; uitlezing en druppelteller gebruiken dezelfde werkelijk toegevoegde hoeveelheid. Geen onafhankelijke titratierekening. |
| Methodeverwijzingen uit zichtbare UI | Geslaagd | Alle onderwerpen van Druk en Hefbomen gerenderd en gecontroleerd; overige apps geïnventariseerd. Vakinhoudelijke getallen niet blind verwijderd. |
| Geen ontbrekende bronnen / scriptfouten | Geslaagd | Volledige suite: 54 doelen op 1280 en 390 px; gerichte herstel- en bedieningstests daarna. |
| Mobiele breedte overal zonder scrollen | Niet geslaagd | De twee bekende uitzonderingen van Schakelingenlab blijven: practicum 567 px en lab 615 px bij viewport 390 px. Conform AGENTS niet opnieuw ontworpen. Overige controles zonder pagina-overloop. |
| WebGL-terugval | Geslaagd | WebGL2, WebGL en experimental-webgl geblokkeerd; bronbeeld wordt weer zichtbaar en 2D blijft geselecteerd. |
| Bestaande functionaliteit | Geslaagd | Gerichte eerdere suite: koershoekmeter, instrumentbediening, katrolpijlen, 300 km/u, uitlegtekst en verminderde beweging. Audit van gedraaide/gespiegelde constructies en centrale CSS slaagt. |
| Bouwbronnen en site-uitvoer | Geslaagd | Elf gegenereerde pagina's byte-identiek aan de bronuitvoer; statische controle: 69 HTML-bestanden, 31 onderdelen, geen fouten. |
| Alle mogelijke opgaven en uitlegstappen afzonderlijk visueel beoordeeld | Niet gecontroleerd | Gedeelde motoren en representatieve toestanden getest; geen volledige handmatige beoordeling van iedere combinatie. |
| Echte telefoons/digiborden en didactische beoordeling docent | Niet gecontroleerd | Chromium-emulatie is geen hardwaretest of beoordeling door leerlingen/docent. |
| Live website / Plesk | Niet gecontroleerd | Niet gepubliceerd; deze opdracht test repository en lokale site. |

Herhaalbaar: `python3 tools/controleer.py`, `python3 tools/browsertest.py`, `python3 bronnen/tests/ruimte-browser.py --url http://127.0.0.1:8770 --browser /usr/bin/chromium` (serveer site/ vooraf). De browser kan in CI zonder expliciet pad worden gestart. De aanvullende bronanimatiecontrole is `python3 bronnen/tests/animatie-herstel-browser.py --url http://127.0.0.1:8770 --browser /usr/bin/chromium` en draait ook in CI. De bestaande bediening-/auditregressies staan eveneens in bronnen/tests/.

Screenshots vóór/na en de actuele testlogs worden als afzonderlijk bewijs-ZIP aangeboden, zodat ze niet in de live site terechtkomen. De volledige site-ZIP heeft direct `index.html` in de hoofdmap en een SHA-256-manifest in `versie.json`.
