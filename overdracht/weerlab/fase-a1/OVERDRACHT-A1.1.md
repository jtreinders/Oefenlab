# Weerlab A1.1 — overdracht 28 oktober 2026

## Status en scope

Zelfstandig technisch prototype buiten `site/`. Geen productie-integratie, publicatie of merge. Geen visuele goedkeuring. Opdracht A1.1 is het scope-akkoord; oudere documenten met “wacht op akkoord” beperken deze opdracht niet.

## Inventarisatie

Gezaghebbende main bij inventarisatie: `16611a9796159bbe63a17f2e9d3228f89503baa3`.
PR #262: open concept, niet gemergd, head `7a0b7902628548d7dc0a4bd0f794cb67d9c2efbe`, branch `weerlab/fase-a1-landschap`. Vergelijking: drie eigen commits, 62 commits achter main. Eigen wijzigingen: referentiebeschrijving, technische HTML en afgekeurde SVG-plaatshouder. De bestaande PR-beschrijving is gelezen: weer was demonstratief, niet modelgebonden.

Gelezen en aanwezig op main: AGENTS.md; overdracht/ONTWIKKELAFSPRAKEN.md; Weerlab OVERDRACHT.md, 09-visuele-route.md, stijlgids.md en fase-a-laagarchitectuur.md. Geen aanvullende AGENTS.md in de Git-bestandslijst.
De referentiebeschrijving `fase-a1/VISUELE-REFERENTIE-2026-10-27.md` en twee proefbestanden bestaan op #262, niet op main.

Afwijkingen:
- OVERDRACHT.md is gedateerd 24 oktober en beschrijft inmiddels oude PR-standen.
- 09-visuele-route.md en stijlgids.md noemen Canvas als hoofdroute. Het latere architectuurcontract en deze opdracht wijzen die visuele route af.
- Het exacte bestand `wide_high_resolution_illustrated_landscape_scene.png` ontbreekt in beide gecontroleerde Git-bomen. Het oudere JPG onder referentie/ is een ander beeld en vervangt dit niet.
- Geen hoogwaardige transparante laagexports gevonden in de Weerlab-bestandslijst. Een afgevlakte PNG zou die exports ook niet vervangen.

Herbruikbaar: ongewijzigde rekenkern, modeltests, browserregressie, gedeelde lokale vormgeving, het principe van de bestaande alleen-lezen modelbeeld-adapter. Niet hergebruikt: afgekeurde Canvas-landschapstijl en eenvoudige landschap.svg als ontwerp.

## Technische opbouw

`modeladapter.mjs` importeert rechtstreeks de gezaghebbende kern. Geen kopie van de simulatie.
Vier invoertoestanden: 500/3000 m × 10/95% RV; temperatuur 15 °C, aanlandig, efficiëntie 1. De kern vult de overige standaardinvoer in. Alle getoonde resultaten worden tijdens gebruik berekend.

De kern:
- berekent terreinhoogte uit de vaste gaussdoorsnede, kust 12 km, kam 26 km;
- koelt stijgende onverzadigde lucht droogadiabatisch af, verzadigde lucht volgens temperatuurafhankelijke natadiabatische gradiënt;
- vergelijkt mengverhouding met verzadiging, condenseert overschot en verdeelt dat volgens neerslagefficiëntie;
- bewaart temperatuur, hoogte, damp, condensaat en neerslag per uitvoerinterval;
- heeft geen ijsfase, rivierafvoer of grondwatermodel.

Adapter behoudt invoer, samenvatting en puntwaarden. Alleen presentatievelden toegevoegd. Wolkindicatie bij condensaat of neerslag; bij efficiëntie 1 zou alleen condensaat ten onrechte geen wolken geven. Neerslagindicatie uitsluitend waar punt.regen > 0; sneeuwindicatie bij T ≤ 0. Geen zichtbare damp. Er wordt geen wolkomvang berekend. Modelprofiel apart als controlediagram, vaste schaal, geen landschapvervanging.

`assets.mjs` definieert acht onafhankelijk schakelbare lagen met broncategorie. Illustratie-assets zijn bewust leeg. Contract verwacht registratie op 1600 × 900, beschrijving en expliciet geen ingebakken weer. Reliëf vereist exacte scenariohoogte en profielcontract. Laden mislukt: betreffende laag verdwijnt en krijgt foutstatus. Het profielcontract vergt ook inhoudelijke controle van echte exports; metadata alleen bewijst de contour niet.

Desktop gebruikt het brede illustratievenster. Mobiel gebruikt eigen focusselectie kust/berg/bodem met andere viewBox; bediening en waarden blijven op leesbare grootte. Native knoppen, select en checkboxes werken via toetsenbord en touch. Geen animatie.

## Technisch / visueel / afhankelijk

Technisch geïmplementeerd: adapter, vier modelscenario’s, acht rendergroepen, laagbediening, broncategorieën, ontbrekende-assetstatus, foutafhandeling, desktop/mobile structuur en modelprofielcontrole.

Visueel niet afgerond: geen hoogwaardige landschapsscène, wolkenillustratie, bodemillustratie of rivierillustratie. De lege illustratieruimte en schematische weermarkeringen zijn expliciet technische controles.

Afhankelijk van assets:
1. Exacte bron-PNG aanleveren, identiteit met SHA-256 vastleggen; origineel afzonderlijk bewaren.
2. Weerloze master en werkelijk gescheiden transparante lagen maken.
3. Reliëfvarianten 500/3000 m met kernprofiel registreren; geen afwijkende decoratieve toppen.
4. Hoogwaardige modelplaatsbare wolken/neerslag, water/bodem duidelijk schematisch.
5. Exportcontract inhoudelijk controleren en desktop/mobile composities met echte assets beoordelen.
6. Opdrachtgever beoordeelt visuele kwaliteit; daarna pas besluit over integratie.

## Reproduceren

Vanaf repositoryroot lokale HTTP-server starten, dan `overdracht/weerlab/fase-a1/` openen. Geen externe bestanden of installatie voor de demo nodig.

- `node --test overdracht/weerlab/fase-a1/test-modeladapter.mjs`
- `python3 overdracht/weerlab/fase-a1/test-browser.py`
- bestaande Weerlab-tests en repositorycontrole: zie BOUWEN.md.

## Uitgevoerd en gecontroleerd

- Branch #262 zonder conflicten bijgewerkt met actuele main; geen force-push en geen PR gemergd.
- Het exacte referentie-PNG is ook niet gevonden in de toegankelijke werkruimtebestanden onder `/workspace` en `/tmp`. Er is daarom niets als origineel gearchiveerd. Geen willekeurig ander beeld gebruikt.
- Acht adapter-/assettests geslaagd; vier scenario’s vergeleken met rechtstreeks aangeroepen kern, inclusief niet-muteren, profielhoogtes, condensatie, fase-indicatie, aflandige wind en efficiëntie nul.
- Bestaande modeltest: 1.241 controles, 216 rastergevallen, geslaagd. Structuurcontrole, module-syntaxcontrole, repositorycontrole (114 HTML-bestanden) en `git diff --check`: geslaagd.
- Nieuwe browsermatrix: vier scenario’s op 1280/390, acht lagen, modelbehoud bij laagwissel, toetsenbord, touch, drie mobiele focusgebieden, geen paginafouten, externe verzoeken of ontbrekende bestanden. Extra gecontroleerde foutinjectie: onleesbare illustratie wordt verwijderd, foutmelding verschijnt en scenario’s blijven werken.
- Standaard `run-browser.py` doorliep alle interacties maar eindigde op één console-404. De standaard testserver mist `/favicon.ico`. Met uitsluitend een 204-favicon-fixture via `test-regressie.py` slaagt de volledige ongewijzigde bestaande browser.py: 20 controles, inclusief uitleg, onderdelen, hoogte/wind, lagen, toetsenbord, pauze, herladen, geblokkeerde opslag en reduced motion. Deze testomgevingsafwijking is geen ongekwalificeerde groene standaardrun.
- `bronnen/weerlab/` en `site/aardrijkskunde/weerlab/` zijn bytegelijk aan actuele main; zie lege `testresultaten/productiebehoud.diff`. Bestaande fase2-screenshots zijn na testuitvoering hersteld; nieuwe beelden staan uitsluitend hier.
- Elf screenshots gemaakt: vier scenario’s × twee breedtes plus drie mobiele focusgebieden. Alle beelden als contactoverzicht visueel bekeken; hoge vochtige toestand ook op ware screenshot bekeken. Een overlappend label is gecorrigeerd en de matrix opnieuw uitgevoerd. Bediening/waarden passen zonder horizontale paginascroll. De lege illustratieruimte toont het ontbrekende werk; geen visuele acceptatie geclaimd.

Ruwe uitvoer: `testresultaten/` en `browser-resultaten.json`. Beelden: `screenshots/`. Assetinstructies: `ASSETCONTRACT.md`.

Niet getest: echte illustratiebestanden, inhoudelijke contourcontrole van toekomstige exports, oudere fysieke telefoon, Safari en een echte schermlezer. Mobiele focusgebieden zijn technisch werkzaam, maar hun uiteindelijke landschapcompositie vereist echte assets en beoordeling.

## GO / NO-GO

**GO voor assetproductie en een volgende technische/visuele proef met de vastgelegde interfaces. NO-GO voor visuele afronding, productie-integratie of merge zolang de exacte referentie, hoogwaardige laagexports en beoordeling door de opdrachtgever ontbreken.**

