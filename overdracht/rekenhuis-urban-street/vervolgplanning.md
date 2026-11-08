# Urban & Street — overdracht en voorstel ronde 4

**Actualisatie ronde 5:** [visuele resultaten, beelden en controles](ronde-5/resultaten.md), [PR #369](https://github.com/jtreinders/Oefenlab/pull/369). Voor de volgende ronde geldt het afzonderlijke [ronde-6-voorstel](ronde-6-voorstel.md); ronde 6 is niet gebouwd. Het onderstaande document bewaart de historische planning uit ronde 3/4.

Uitvoering van de hierna beschreven huisreparatie en tweede indeling: [resultaten ronde 4](ronde-4/resultaten.md). De overige materiaal- en catalogusvoorstellen hieronder zijn niet uitgevoerd.

6 november 2026. **Ronde 2 en ronde 3 zijn afgerond en gemerged. Ronde 4 is niet gebouwd. Geen productiepublicatie uitgevoerd.** Deze overdracht is gebaseerd op de actuele GitHub-main, niet op oudere workspace-zipbestanden of ontbrekende chatbeelden.

## 1. Actuele staat en vrijgave

- Ronde 2: [PR #347](https://github.com/jtreinders/Oefenlab/pull/347), merge `a73059c`. Bed, stoel en kleed toegevoegd, generator en bestanden gelijkgetrokken; 60 directe screenshots.
- Ronde 3: [PR #351](https://github.com/jtreinders/Oefenlab/pull/351), merge `b0d3a36`. Skateboard, sportposter, lamp, materiaalverfijning en apart opgeslagen voorbeeldspel; 73 directe screenshots.
- Na beide merges zijn de relevante bestanden op main vergeleken met de geaccepteerde PR-heads. Geen afwijkingen.
- Definitieve ronde-3-head `1a314dd`: [algemene CI](https://github.com/jtreinders/Oefenlab/actions/runs/42171096109) en [Rekenhuis-CI](https://github.com/jtreinders/Oefenlab/actions/runs/42171096164) geslaagd. PR-browser-/zip-jobs zijn conform de bestaande workflow overgeslagen; browserbewijs komt uit werkelijk uitgevoerde lokale suites.
- Laatste modellen: **97 Rekenhuis + 185 Rekenlab = 282 geslaagd, 0 mislukt**. De twaalf Urban-deeltests zijn in de 97 opgenomen.
- De algemene `browser.cjs` is op 6 november onafgebroken geslaagd, inclusief oude saves 1–5, opslag/bonus, bouwen/verdiepingen, tuin/sport en 4B/4C/4D. Ook beide 5A/5B-koppelingssuites zijn opnieuw volledig geslaagd. Geen onverwachte console-/netwerkfouten. Een onderbroken eerdere run is niet als volledige vrijgave geteld.
- Browserbouw: 43 Rekenhuis- en 75 Rekenlab-modules in orde. Generatorcontrole: alle 36 SVG's en manifest exact. Websitecontrole: geen fouten; bestaande Meetlab-leerhulpwaarschuwing buiten scope.

De gewone winkel activeert Urban niet. Lokaal of in een later door JT samengestelde site:

- `wiskunde/rekenhuis/?urbanproef=1`: Urban-artikelen en schil bij het gewone spel; normale voortgang blijft behouden.
- `wiskunde/rekenhuis/?urbanproef=1&urbanvoorbeeld=1`: ingerichte 6×6-voorbeeldkamer met **eigen** voortgang. Zonder `urbanproef=1` activeert het extra veld niets.

Dit zijn routes in de bronversie, geen claim dat de gewijzigde website op de hosting staat.

## 2. Gerealiseerde objecten

| Artikel | Stabiele product-ID | Munten | Voetafdruk | Laag | Plaatsbare rotaties |
|---|---|---:|---|---|---|
| Industrieel bureau | `urban-desk` | 16 | 2×1 | furniture | 0, 1, 2, 3 |
| Stalen boekenkast | `urban-shelf` | 14 | 2×1 | furniture | 0, 1, 2, 3 |
| Petrolkleurige bank | `urban-sofa` | 20 | 2×1 | furniture | 0, 1, 2, 3 |
| Industrieel bed | `urban-bed` | 18 | 1×2 | furniture | 0, 1, 2, 3 |
| Petrolkleurige stoel | `urban-chair` | 9 | 1×1 | furniture | 0, 1, 2, 3 |
| Grafisch vloerkleed | `urban-rug` | 8 | 3×2 | floor | 0, 1, 2, 3 |
| Street-skateboard | `urban-skateboard` | 7 | 1×1 | furniture, op de vloer | 0, 1, 2, 3 |
| Sportposter | `urban-sport-poster` | 10 | 2×1 | wall | 0 en 3 |
| Industriële vloerlamp | `urban-floor-lamp` | 11 | 1×1 | furniture | 0, 1, 2, 3 |

Alle negen hebben vier SVG-bestanden. De twee achteraanzichten van de poster zijn bronaanzichten, geen extra toegestane wanden. De lamp is grotendeels rotatiesymmetrisch. Het kleed mag onder meubels liggen; twee kleden overlappen niet. Het skateboard bezet bewust een eigen meubeltegel en kan niet onder een bed worden geschoven.

De basisinrichting kost samen **113 munten**. Als rekenvoorbeeld: 25 startmunten plus drie foutloze passende reeksen van elk 30 munten is 115, zonder andere uitgaven of extra bonussen. Dit is geen garantie voor iedere leerling; resultaten, boosters en beheersing verschillen. Economie en beloningen zijn niet gewijzigd.

Plant in betonnen pot en basketbalstandaard zijn deze ronde bewust niet toegevoegd. De collectie heeft negen duidelijk verschillende artikelen; kwaliteit ging vóór catalogusomvang.

## 3. Bronnen, generator en reproduceerbare controle

- [generate-urban.mjs](../../bronnen/rekenhuis/assets/generate-urban.mjs): enige illustratiebron voor alle negen objecten en 36 aanzichten.
- [illustrations.json](../../site/wiskunde/rekenhuis/assets/urban-trial/illustrations.json): maten, hoogtes, vier paden en vloeranker. Transparant 320×320, anker (160,180), projectie `(x-y)*40,(x+y)*20-z`.
- [config.mjs](../../site/wiskunde/rekenhuis/config.mjs): product-ID's, prijzen, voetafdrukken, lagen en toegestane rotaties.
- [room-shell.mjs](../../site/wiskunde/rekenhuis/room-shell.mjs) en [urban-shell.mjs](../../site/wiskunde/rekenhuis/urban-shell.mjs): geclipte baksteen/betonstructuur, raamdiepte, plankvariatie en daglicht.
- [world.mjs](../../site/wiskunde/rekenhuis/world.mjs): bestaande plaatsing plus `hasWestWindow` en opt-in raambescherming voor de nieuwe poster.
- [urban-review.mjs](../../site/wiskunde/rekenhuis/urban-review.mjs): negen afzonderlijk gekochte/geplaatste voorbeeldobjecten; sleutel `rekenhuis_urban_voorbeeld_v1`, profiel `urban-example-v1`. De loader leest de gewone sleutel niet. Een bestaande geldige voorbeeldsave wordt herladen, niet opnieuw ingericht.

```sh
node bronnen/rekenhuis/assets/generate-urban.mjs
node bronnen/rekenhuis/assets/generate-urban.mjs --check
python3 bronnen/rekenhuis/bouw-browser.py
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
node --test bronnen/rekenhuis/tests/model.test.mjs
sh bronnen/rekenlab/tests/snel.sh
python3 tools/controleer.py
```

SVG's nooit handmatig naast de generator aanpassen. Browsermodules zijn distributiebestanden: wijzig de `.mjs`-bron en bouw opnieuw. De hosting blijft gewone statische bestanden zonder Node/npm op de server.

Voor browserherhaling: serveer `site/` op :8099; `browser-urban.py` gebruikt Playwright met instelbare `REKENHUIS_URL` en `REKENHUIS_BROWSER`. Standaard drie breedtes; `REKENHUIS_WIDTHS=1280` is alleen een gerichte herhaling, geen volledige matrix. De proef wacht op werkelijk opgeslagen state én een gerenderde kamer.

`browser-urban-audit.py` controleert console/bronnen/overloop en meet een vaste zes-meubelscène. `REKENHUIS_AUDIT_DEMO=1` meet het negen-objectenvoorbeeld. De mediane drie series van dertig renders dienen alleen als lokale vergelijking. Een echte telefoon, WebKit/Firefox en schermlezer zijn niet getest.

## 4. Visuele staat en resterende verbeteringen

[Beoordeling ronde 2](ronde-2/beoordeling.md) · [ontwerp ronde 3](ronde-3/ontwerp.md) · [vergelijking en beelden](ronde-3/beoordeling.md) · [vier SVG-aanzichten](ronde-3/assetkaart.png).

Referenties blijven de [goedgekeurde concept-JPG](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg), de [Urban-materiaalkaart](../../bronnen/rekenhuis/visueel/urban-street-referentiekaart.svg) en de oudere [Urban-beelden](screenshots/). Een ontbrekend eerder chatconcept is niet als vastgelegd bestand opgevoerd.

Ronde 3 heeft meer herkenbare materialen en een complete jongerenkamer. Baksteen varieert, beton heeft fijne structuur/gietnaden, raam en vensterbank hebben diepte, hout heeft nerf/knopen, stof heeft lichte weeflijnen en staal randlicht. Raamlicht blijft onder meubels en vervalt wanneer er geen raam is. De lamp hergebruikt de bestaande verlichting, pauze en reduced motion.

Het resultaat blijft eenvoudige vectorillustratie. Het schilderachtige detailniveau en de zachte volumeschaduwen van het goedgekeurde concept zijn niet volledig bereikt. Prioriteiten:

1. Verfijn contact- en vormschaduwen, vooral onder stoelpoten, bed en kast; houd licht consistent bij rotatie.
2. Geef stof zachtere plooien/volume en hout minder regelmatig herhaalde nerf. Behoud rust op 390 px.
3. Vergroot vormvariatie van kast, bed en werkplek voordat er veel nieuwe decoratie verschijnt.
4. Controleer afmetingen en lichtwerking op echte mobiele hardware en vervolgens WebKit/Firefox.

De gecontroleerde zes-meubelmeting was vergelijkbaar met ronde 2: 181/150/166 tegenover 182/167/147 ms voor dertig renders op 390/768/1280. Dit is DOM/scène-opbouw in lokaal Chromium, geen gegarandeerde hardwareframesnelheid.

## 5. Technische aandachtspunten

- **Geen derde actieve collectie toevoegen zonder apart opslag-/migratievoorstel.** `collections` bevat Cozy/Gaming; Urban is een proeflabel in de catalogus. PR #324 herstelde juist ongeldige oude saves door voortijdige activering. Voorbeeldinventarissen en camera's mogen niet onbedoeld een nieuwe verplichte sleutel krijgen.
- Normale sleutel, resultaatcontract, bonnen, boosters, permanente bonus en oude productdata blijven gelijk. Vergelijking met ronde-2-merge `a73059c` bevestigde alle 42 bestaande catalogusrecords en zes sportprojecten. Alleen bestaande Urban-SVG's kregen materiaalverfijning.
- `avoidWindows` geldt uitsluitend voor de nieuwe sportposter. Bestaande wanddecoraties behouden hun plaatsingsgeldigheid. Pas de beperking niet alsnog algemeen toe: dat kan oude saves met andere wandlijsten ongeldig maken.
- Raampositie is nog vast in de bestaande architectuur. Als raamafmetingen veranderen, moeten renderer, posterbegrenzing en tests samen worden bijgewerkt. Wisselen tussen achterwanden gaat via opbergen, draaien en opnieuw plaatsen.
- Het bestaande wandraakvlak in `hit-geometry.mjs` is afgestemd op twee tegels brede lijsten. Een nieuw smal/groot wandobject vereist eerst een gericht ontwerp voor zijn raakvlak; niet alleen een andere SVG maken.
- **Huisoverzicht:** `renderer.mjs` toont de Urban-schil in de geselecteerde kamer via een presentatiekopie van de bestaande stijl. `house-renderer.mjs` geeft de opgeslagen kamerstijl rechtstreeks door. Daardoor is de schil in het overzicht nog de basisarchitectuur, terwijl Urban-meubels behouden blijven. Onderzoek dit vóór een tweede Urban-kamer; wijzig geen opgeslagen stijl om alleen de presentatie te repareren.
- Verander een bestaande voorbeeldsave niet automatisch wanneer `urbanLayout` later verandert. Bied een tweede voorbeeld expliciet apart aan en test isolatie/terugkeer opnieuw.
- Houd beeldbestanden en gegevens gescheiden. Eén statische totaalkamer vervangt nooit losse producten of plaatsing.

## 6. Logische volgende kamers en collecties

**Aanbevolen: eerst een tweede Urban-indeling.** Een werk-/atelierkamer naast de huidige rust-/jongerenkamer levert meer herkenbare variatie met bestaande objecten en dezelfde materiaalregie. Dit vraagt minder catalogusuitbreiding dan direct een nieuwe collectie.

Daarna zijn een rustige Scandinavische/Japandi-kamer of een Urban-terras logische onderzoeksrichtingen. De stijlnamen bestaan al als historische labels, maar zijn geen vrijgegeven actieve collecties. Ook die zouden eerst een eigen bron-/materiaalkaart, optionele proef en opslagvrije acceptatie nodig hebben. Cozy/Gaming hoeven hiervoor niet te worden aangepast.

## 7. Concreet voorstel ronde 4 — nog niet uitgevoerd

**Doel:** twee goed leesbare Urban-indelingen, rijkere materialen en maximaal twee duidelijk verschillende nieuwe meubels/decoraties. Geen wijziging van economie, rekenregels, gewone saves of productiepublicatie.

### A. Grotere indelingen en tweede kamer

De actuele bouwconfiguratie ondersteunt al een grote kamer van **6×8 voor 1500 munten**, kleine kamers 4×4 voor 800 en extra verdiepingen 6×6 voor 2000. Maximaal acht verdiepingen en twaalf kamers per verdieping zijn bestaande grenzen; een nieuwe kamerarchitectuur is dus niet nodig voor dit onderzoek.

Onderzoek eerst twee indelingen met de huidige negen artikelen: een 6×8-werk-/rustkamer en een tweede indeling met meer vrije vloer voor sport/street. Gebruik bestaande aansluitingen/deuren, houd raam en doorgangen vrij en toets iedere plaatsing met het model. Maak beide indelingen zichtbaar in het huisoverzicht met een kleine proefgebonden presentatie-oplossing; gewone stijlen/saves blijven gelijk.

Gebruik hiervoor een apart voorbeeld, geen gratis uitbreiding van een echt spel. Verlaag de 1500-muntenprijs niet om de demo sneller te tonen. Houd de huidige 6×6-voorbeeldsave intact. Eerst ontwerp/plaatsingsmatrix en echte beelden beoordelen, daarna pas de tweede demo bouwen.

### B. Meer meubelvariatie, begrensd

Kies na de indelingsproef maximaal twee aanvullingen. Aanbevolen kandidaten:

- Een open stalen kledingrek, ongeveer 2×1, duidelijk anders dan de bestaande boekenkast.
- Een plant in betonnen pot, ongeveer 1×1, als rustig contrast met staal en baksteen.

Een basketbal met standaard kan als alternatief voor de plant worden onderzocht; niet alle opties tegelijk toevoegen. Product-ID's, prijzen en definitieve maten worden pas bij scopevaststelling gekozen. Geen van deze kandidaten is nu toegevoegd of gereserveerd in de catalogus.

### C. Wandafwerking, textuur en licht

Maak eerst enkele materiaalclose-ups met minder regelmatige houtnerf, zachtere stofplooien en verfijnde schaduwcontouren. Onderzoek een rustige accent-/betonvariant als kamerafwerking voordat hiervoor meerdere vrijwel gelijke koopbare wandproducten worden gemaakt. Nieuwe opgeslagen afwerkingswaarden vragen een afzonderlijk contractvoorstel; vervang bestaande waarden niet stilzwijgend.

Behoud daglicht als hoofdlicht, warm lamplicht als accent en het ontbreken van RGB/neonregie. Gebruik compacte reproduceerbare vectorvormen; geen zware filter- of animatiearchitectuur voor één object.

### D. Acceptatie en volgorde

1. Actuele main, open PR's en overdracht opnieuw lezen; eigen branch vanaf main.
2. Huisoverzicht/presentatie en twee indelingen onderzoeken, met modelmatig bewezen plaatsing binnen bestaande maten.
3. Materiaalclose-ups verbeteren en op 390 px beoordelen vóór catalogusuitbreiding.
4. Alleen daarna maximaal twee onderscheidende objecten uitwerken, elk los koopbaar en plaatsbaar, met stabiele IDs en reproduceerbare aanzichten.
5. Oude saves, catalogusdata, beloningen, proefafscherming, aparte voorbeeldopslag en echte import/export opnieuw controleren.
6. Screenshotvergelijking op 390/768/1280, dezelfde rendermeting en waar mogelijk echte hardware/WebKit. Alle vereiste controles groen vóór merge; geen zelfstandige publicatie.

Dit is een onderbouwd vervolgvoorstel, **geen start of vrijgave van ronde-4-bouw**.
