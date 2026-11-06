# Urban & Street — technische en visuele beoordeling

**Actueel 6 november 2026:** ronde 2 (#347) en ronde 3 (#351) gemerged. [Overdracht en vervolgvoorstel](vervolgplanning.md). Geen productiepublicatie.

**Vervolg ronde 3:** zie [de actuele vergelijking en voorbeeldkamer](ronde-3/beoordeling.md).

**Vervolg 5 november 2026:** ronde 2 met bed, stoel en kleed staat in [PR #347](https://github.com/jtreinders/Oefenlab/pull/347). Zie [de actuele ronde-2-beoordeling](ronde-2/beoordeling.md) voor status, tests en beelden. De onderstaande beoordeling is de historische basis van PR #324.

4 november 2026. PR #324; branch `design/rekenhuis-urban-street-20261101`. Beoordeeld als **afgeschermde proef met drie meubels**, niet als voltooide collectie. Geen zelfstandige productiepublicatie.

## Hersteld

- De mislukte Actions-run [41346251755](https://github.com/jtreinders/Oefenlab/actions/runs/41346251755), job 124966595699, stopte bij `bouw-browser.py --check`: `browser/app.js` week af. Alle browsermodules opnieuw gegenereerd, inclusief de ontbrekende `browser/urban-shell.js`.
- Urban stond ten onrechte in `collections`. Opslagvalidatie vereiste daardoor een niet-bestaande Urban-voorbeeldinventaris en camera, ook bij oude saves. De twee actieve collecties blijven ongewijzigd; Urban is alleen een cataloguslabel met verborgen proefartikelen. Voorbeeldinventarissen bevatten weer exact de bestaande twintig meubels. Geen nieuw opslagformaat of automatische migratie.
- Catalogusvolgorde hersteld zodat bestaande productkeuzes niet verschuiven. IDs en prijzen van bestaand bezit, rekenregels, beloningen en opslagsleutel blijven gelijk.
- Wandstructuur wordt nu per massief wandsegment getekend, vóór raam en deurafwerking. Geen voegen over deuropeningen of betonnaden over glas. Westwand is daadwerkelijk beton; noordwand baksteen.
- Achtervlakken van Urban-meubelblokken worden per rotatie weggelaten; twaalf assets opnieuw opgebouwd. Manifesthoogte bureau klopt nu met de werkelijke 86 px.
- De oude assettest wees ook de verplichte SVG-namespace `http://www.w3.org/2000/svg` af. De controle verbiedt nu externe href/src-verwijzingen. Urban-regressies zijn aangesloten op `model.test.mjs`; vaste globale catalogusaantallen in fase-2/4-tests zijn vervangen door gerichte controles op bestaande collecties, unieke IDs en buitenartikelen.
- Verouderde proeftekst bijgewerkt. Actuele main `4484a7d` samengevoegd zonder tekstconflicten; open PR's #337, #336 en #308–310 hebben geen noodzakelijke Rekenhuis-voorganger.

## Echte browserbeelden

Chromium 129.0.6668.29 / Playwright 1.47, DPR 1, viewporthoogte 1000; touch ingeschakeld. De test gebruikt een nieuw lokaal testspel met drie normale modelbeloningen, koopt de meubels via de echte winkel en plaatst ze via de interface. Geen leerlingdata. De bestanden zijn directe browserscreenshots, zonder beeldbewerking.

| Breedte | Kamer en bediening | Materiaalbeeld | Winkel | Dezelfde inrichting zonder proefschil |
|---|---|---|---|---|
| 390 | [kamer](screenshots/390-kamer.png) | [materiaal](screenshots/390-materialen.png) | [winkel](screenshots/390-winkel.png) | [standaard](screenshots/390-standaard.png) |
| 768 | [kamer](screenshots/768-kamer.png) | [materiaal](screenshots/768-materialen.png) | [winkel](screenshots/768-winkel.png) | [standaard](screenshots/768-standaard.png) |
| 1280 | [kamer](screenshots/1280-kamer.png) | [materiaal](screenshots/1280-materialen.png) | [winkel](screenshots/1280-winkel.png) | [standaard](screenshots/1280-standaard.png) |

Twaalf aanvullende beelden: `screenshots/urban-{desk,shelf,sofa}-{0,1,2,3}.png`. Elk toont een werkelijk geplaatste en via de draaiknop gedraaide instantie. Reproduceerbaar met `bronnen/rekenhuis/tests/browser-urban.py` (server vanuit `site/` op :8099; URL en Chromium-pad zijn overschrijfbaar).

## Visueel oordeel

Vergelijkingsbronnen: de [goedgekeurde JPG](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg) en [Urban-materiaalkaart](../../bronnen/rekenhuis/visueel/urban-street-referentiekaart.svg). Het ontbrekende eerdere chatconcept is niet als bron gebruikt.

Op alle drie breedtes zijn warme baksteen en hout, neutraal beton, staal en petrol duidelijk te onderscheiden. Projectie blijft 80×40; rotaties wisselen de 2×1-voetafdruk correct naar 1×2. Bureau links, kast rechtsachter en bank vooraan staan binnen de vloer, met zichtbare contactschaduwen. Geen onbedoelde onderlinge overlap in de beoordeelde inrichting. Het raam blijft vrij van materiaalnaden. Winkeltekst en bediening blijven bereikbaar; geen horizontale paginaoverloop. De vaste ondernavigatie staat op volledige paginascreenshots halverwege de lange pagina omdat zij aan de viewport vastzit; alle aankoopknoppen zijn door werkelijk scrollen en klikken bereikt.

De kamer heeft geen RGB-/neonregie en verschilt duidelijk van Hardcore Gaming. De sobere monitor op het bureau is geen leidend gamingelement. De proef is technisch bruikbaar en visueel controleerbaar. De illustraties zijn echter eenvoudiger dan het goedgekeurde concept: houten meubelbladen en stof zijn nog vlak, beton mist fijne materiaalvariatie, boeken verdwijnen deels achter de kastplanken en de elliptische schaduwen zijn eenvoudig. Dit is geen claim dat de volledige conceptkwaliteit is bereikt.

## Uitgevoerde controles

- `python3 tools/controleer.py`: geen fouten; één bestaande waarschuwing over de leerhulpknop van Meetlab buiten deze scope.
- Beide `bouw-browser.py --check`: 42 Rekenhuis- en 75 Rekenlab-modules in orde.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: 91 tests geslaagd, 0 mislukt (laatste run circa 55 s).
- `sh bronnen/rekenlab/tests/snel.sh`: 185 tests geslaagd, 0 mislukt (circa 35 s).
- `urban-assets.test.mjs` en `urban-integration.test.mjs` afzonderlijk: 6 geslaagd, 0 mislukt; ook in de modelsuite opgenomen. Inclusief oude save/design, aankoop, saldo, botsing, vier rotaties, verplaatsen, opbergen, export/import en proefgebonden schil.
- `browser-urban.py`: geslaagd op 390/768/1280; drie winkelproducten, aankoop, twaalf rotaties, plaatsen, touchselectie, verplaatsen, opbergen, herladen en vergelijking met standaard. Geen consolefouten of HTTP-fouten. Zonder parameter geen Urban-winkeloptie; eigen gekocht bezit blijft beschikbaar. Cozy en Gaming houden elk tien geplaatste voorbeeldmeubels.
- `browser-phase5b.cjs`: geslaagd op 390/768/1280. Per breedte twintig zichtbare sommen, hervatten, beloning, plant kopen en plaatsen, Rekenlab/Rekenhuis herladen en tweede beloning. Ook geblokkeerde opslag, stille writes en falende readback met herstel: geen dubbele betaling.

- `browser-phase5a.cjs`: geslaagd; echte corrector en Rekenlab-overdracht op drie breedtes, scores 0/5/10, terugkeer, JSON-import, foutinjectie, dubbele ontvangers en gelijktijdige tabs; geen console-/netwerkfouten.

- `browser.cjs`: volledig geslaagd; permanente bonus/opslag 1–5, bestaande meubels, touchslepen, toetsenbord, huisbouw, doorgangen, verdiepingen, tuin en sport, proefprofielen 4B/4C/4D, winkel en echte bestandsimport. Tuinmatrix ook op 375 en 430 px. Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken.

## Nog inhoudelijk open

De proef bevat bureau (16 munten), kast (14) en bank (20): bestaande branchprijzen, geen wijziging aan economie. Bed, zelfstandige Urban-stoel, skateboard, sportposter, vloerkleed en verdere jongerenkamerdecoratie ontbreken. Fijnere hout-/stofstructuur, materiaalslijtage, rijkere lichtval en schaduwen verdienen een volgende illustratieronde. Het oorspronkelijke chatconcept ontbreekt nog als bestand. Urban blijft uitsluitend via `?urbanproef=1` beschikbaar; definitieve activering en uitbreiding van de collectie vallen buiten deze technische afronding. Safari/Firefox en echte hardware zijn niet getest.
