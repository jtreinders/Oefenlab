# Weerlab A2.1 — 28 oktober 2026

Vervolg op de volledige [A2-overdracht](../fase-a2/LEESMIJ.md), vanaf PR #281-head `4e7b7c586218bf5abd3043b401d4e8861bc30e1d`. De proefroute blijft `aardrijkskunde/weerlab/?proef=landschap`. Niet gemergd of gepubliceerd.

## Illustratie en bediening

- Nieuwe geschilderde kust met branding, rotsen, zandmonding en aangesloten rivier. Het brede blauwe water op de steile bergflank is vervangen door een korte rivier met natuurlijke oevers aan de bergvoet. De rivier daalt in beeld van rechtsboven naar de zee linksbeneden. Visueel gecontroleerd bij beide bergprofielen; de bestaande reliëfcontouren blijven ongewijzigd. De gezamenlijke monding past bij beide hoogtes; beide waterexports gebruiken daarom hetzelfde voorgrondbeeld. Dit is schematische afvoer, geen berekende rivierloop.
- Wolken verschijnen langs de berekende wolkenzone, inclusief begin en einde, op geselecteerde bestaande modelpunten. Wolken, regen en sneeuw zijn groter. De voorwaarden blijven `c > 0 || regen > 0` en `regen > 0`, met sneeuw bij pakkettemperatuur ≤ 0 °C. De rekenkern en modeladapter zijn ongewijzigd. Symboolomvang, afstand en verticale offsets blijven schematisch.
- Het landschap staat centraal; de bestaande interactieve SVG staat in **Modeldoorsnede bekijken**. Deze opent automatisch bij Uitleg en hoogtes zonder passende illustratie. Terug naar een scenario sluit de automatische terugval. Handmatig openen bij een passend scenario blijft mogelijk. Alle onderdelen, modellagen, hoogte-, wind- en animatiebediening zijn behouden.
- Vier scenario's staan op mobiel in twee kolommen. Beeldfocus en illustratielagen staan bij het beeld. Onderdelen en modellagen zijn inklapbaar; hoogte en wind blijven direct bereikbaar. Waarden staan als leesbare HTML buiten het beeld. Proefkeuzes schrijven nog steeds niet naar gewone opslag.
- Bij hoog/vochtig is de volledige pagina 2180 px hoog op 390 px (A2: 3195; circa 32% minder). Desktop: 1570 px in plaats van 2328. Dit betreft de standaard gesloten onderdelen, met alle uitleg en instellingen nog beschikbaar.

## Korte visuele vergelijking

Bekijk de [primaire referentie](../referenties/wide_high_resolution_illustrated_landscape_scene.png), [A2 vóór](../fase-a2/scene-hoog-vochtig-1280.png) en [A2.1 na](scene-hoog-vochtig-1280.png).

| Aspect | Referentie | A2.1 ten opzichte van A2 |
| --- | --- | --- |
| Zee → land | Branding, zand, riviermonding vormen één landschap | Rechte kustrand vervangen door aangesloten geschilderde monding met rots- en grasoevers |
| Rivier | Meanders door een breed dal naar zee | Kortere dalende rivier aan de bergvoet; geen brede waterbaan meer op de steile flank |
| Detaillering | Geschilderd 2D/2,5D, rijk reliëf | Schilderwerk behouden; nieuw kustdetail sluit hierop aan |
| Weer | Grote wolkenzone en leesbare regen | Meerdere berekende wolkankers en grotere neerslagbeelden; geen vast weer uit de referentie overgenomen |
| Presentatie | Landschap als hoofdbeeld | Dubbele standaardweergave opgeheven; modeldoorsnede inklapbaar behouden |

Het brede rivierdal en de panoramische diepte van de referentie zijn nog niet volledig bereikt: de exacte bestaande modeldoorsnede bepaalt de bergcontour, en de bodemstrook blijft relatief groot. Op het mobiele totaalbeeld blijft neerslag klein; **Berg en weer** biedt de leesbare uitsnede. Dit is een verbetering van de proefmodus, geen claim van volledige visuele acceptatie of gereedheid voor standaardvervanging.

## Herkomst en reproduceerbaarheid

`originelen/kust-rivier.png` is de nieuwe transparante beeldgeneratie voor deze opdracht. Invoer: bestaande zee-/waterlaag en primaire eigen ontwerpstudie als stijlreferentie. Geen externe voorbeeldbeelden gekopieerd. De generatie leverde 1672 × 941 px; `export-assets.cjs` registreert de kust-/rivierstrook als transparante 1600 × 900 WebP-exports (uitsnede, schaal en positionering met Sharp; `NODE_PATH` naar een installatie met `sharp` volstaat). Het origineel blijft bewaard. Lucht, reliëf, vegetatie, bodem en losse weerbeelden blijven uit A1.3. Geen ingebakken wolken, neerslag, labels of pijlen in de nieuwe waterlaag.

Bronwijzigingen: `bronnen/weerlab/{index.html,style.css,app.mjs,beeld/illustratie.mjs,beeld/assets.mjs,beeld/assets/{zee-kust,water-500,water-3000}.webp}`. De sitekopie is opnieuw gebouwd met `build.py`. Browsermatrix uitgebreid in `tests/proef-browser.py`. Geen gedeelde bestanden, workflows, hosting of gewone modelrenderer gewijzigd.

## Controles

- `node bronnen/weerlab/tests/model.mjs`: **1241 controles, 216 rastergevallen geslaagd**; [log](model.txt).
- `node bronnen/weerlab/tests/illustratie.mjs`: **8 tests geslaagd**; [log](adapter.txt).
- `python3 bronnen/weerlab/tests/structure.py` en `python3 tools/controleer.py`: **geslaagd**; [structuur](structuur.txt), [repository](repository.txt).
- Bestaande `regressie-fixture.py`: **geslaagd**, inclusief uitleg, toetsenbord, lagen, wind, pauzeren, opslag en reduced motion; [log](regressie-fixture.txt), [resultaat](regressie.json). De bekende site-favicon wordt uitsluitend door de testfixture als 204 beantwoord. Geen faviconwijziging of nieuwe uitzondering in productie.
- `proef-browser.py`: **geslaagd** op 1280/768/390 px, vier scenario's, exacte neerslagankers en wolkzoneankers tegen de kern, illustratievarianten, modeluitklapper, lagen, windomkering, terugval bij tussenhoogte, zeven uitlegstappen, toetsenbord, gewone opslag, geblokkeerde opslag, reduced motion en ontbrekende sneeuwasset. Geen horizontale overloop, externe verzoeken, onverwachte 404 of script-/consolefouten; [log](browser.txt), [resultaat](browser-resultaten.json).
- Normale route extra vergeleken met de oorspronkelijke PR-head: **pixelgelijk op 1280 en 390 px**, bij vrije hoogte 2200 m en stilgezette animaties. [Resultaat](normale-route.json), reproduceerbaar met [controle-normale-route.py](controle-normale-route.py). De bestaande browserregressie dekt aanvullend de volledige gewone bediening.
- Alle vier desktop- en mobiele scènes en de mobiele bergfocus visueel bekeken. Niet getest: fysieke apparaten, Safari, echte schermlezer en hele-site browserronde. Visuele beoordeling door JT blijft open.

## Screenshots

| Scenario | Desktop 1280 | Mobiel 390 |
| --- | --- | --- |
| Laag/droog | [pagina](laag-droog-1280.png) | [pagina](laag-droog-390.png) |
| Hoog/droog | [pagina](hoog-droog-1280.png) | [pagina](hoog-droog-390.png) |
| Laag/vochtig | [pagina](laag-vochtig-1280.png) | [pagina](laag-vochtig-390.png) |
| Hoog/vochtig | [pagina](hoog-vochtig-1280.png) | [pagina](hoog-vochtig-390.png) |

Losse `scene-*.png`, vier `focus-*-390.png`, [open illustratielagen](lagen-open-390.png), [open modelbediening](modelbediening-open-390.png) en `normaal-{a2,a21}-{1280,390}.png` staan eveneens in deze map.
