# Rekenlab – drie adaptieve proefmodules

Werkkaart: **Ter controle — G1**. Actuele vervolgbranch: `fix/rekenlab-g1-engine-stabiliteit`. De eigenaar heeft uitsluitend G1 uit de fase-2-audit goedgekeurd: stabiliteit van ondersteuning, terugkeer, verdeling en sessieverwerking. De oorspronkelijke proefversie stond op `feature/rekenengine-prototype`; onderstaande eerdere overdracht blijft als historie bewaard. Geen merge, publicatie, sitebrede refactor of wijziging aan Rekenhuis. G2 en G3 zijn niet goedgekeurd voor uitvoering.

## Onderzoek en scope

Actuele standaardbranch onderzocht op 20 oktober 2026: `main`, commit `b97b671c1e4dbabbcf18f42f9ae67f2cedc9776d`. Gelezen: `AGENTS.md`, `README.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, `overdracht/CONTROLES.md`, de fase-2-overdracht Vergelijkingen, de bestaande rationale/lineaire helpers en grafiekbediening in Vergelijkingen, de exacte BigInt-benadering van Toetslab, gedeelde CSS, catalogus en controle-/CI-scripts. De repository heeft geen server- of pakketbouwstap nodig.

De recursieve boom en beschikbare branches zijn gecontroleerd: geen bestaande adaptieve rekenengine, centrale rekenvaardighedenbank of Rekenhuis-contract aangetroffen. De algemene rekenmachine is een ander soort hulpmiddel. Bestaande lessen/Toetslab-helpers hangen aan hun eigen bediening en voortgang; de nieuwe kern heeft daarom een eigen kleine, exacte rational-module en een expliciet contract. Bestaande labs zijn niet aangepast.

Recente Claude-wijzigingen en PR's onderzocht: open PR #43 (`presentatielab-vergelijkingen`) wijzigt onder andere `site/onderdelen.js`. De nieuwe PR laat dat bestand volledig ongemoeid om gelijktijdige wijzigingen te vermijden. **Nog af te stemmen:** één catalogustegel en bijbehorend kaartbeeld nadat die gedeelde wijziging is afgestemd. De testpagina is rechtstreeks bereikbaar op `wiskunde/rekenlab/index.html`. Er is geen fictieve werkende boek- of leerjaarkoppeling toegevoegd.

## Wat werkt

- Module A: tafels, exact delen, ontbrekende factor, delen met rest, context en bewerkingsvolgorde.
- Module B: herkennen met strook/getallenlijn, gelijkwaardigheid, vereenvoudigen, vergelijken, ordenen, optellen/aftrekken en deel van een hoeveelheid.
- Module C: tabel aflezen/aanvullen, punten plaatsen, formule naar tabel, eigen lijn construeren en grafiek interpreteren. Tabellen, schaal, punten en lijn hebben elk een eigen oordeel.
- 20 concrete proefvaardigheden, elk met twee varianten en vijf voorlopige tiers; onafhankelijke voortgang en terugkeer na voorvaardigheid.
- Tien eerste antwoorden per sessie, hints en verbeteringen, verschil tussen afgebroken/afgerond, lokale opslag en JSON-export.
- Interne antwoordmodellen blijven buiten de UI-gegevens. De gedeelde corrector en beslisregels draaien in een module-worker. Een statische worker biedt geen bescherming tegen broninspectie; dit is oefensoftware.

De actuele voorlopige beheersing kan bij onvoldoende recent bewijs weer vervallen; het historische eerste-beheersingsfeit blijft bestaan en wordt niet opnieuw uitgegeven bij opnieuw leren. Op tier 5 wordt verdere succesvolle oefening als consolidatie vastgelegd, zonder een niet-bestaande zesde stap te beloven.

Alle architectuur, tierkenmerken, beslisdrempels, generatoruitbreiding, meetmarges, resultaatinterface en beperkingen staan in [bronnen/rekenlab/LEESMIJ.md](../bronnen/rekenlab/LEESMIJ.md). Het voorgestelde contract staat in [resultaat.schema.json](../bronnen/rekenlab/resultaat.schema.json). Er is geen automatische bezorging naar Rekenhuis en geen spel- of muntberekening.

## Demonstreren

Start `python -m http.server 8000 --directory site` en open `http://localhost:8000/wiskunde/rekenlab/`. Kies module en vaardigheid, maak een reeks of gebruik Vrij proberen. Voor een tekenproef: kies Tabellen en grafieken → Lineaire grafiek tekenen. Vul de tabel in, plaats punten, kies Lijnpunten, bepaal twee lijnankers en controleer. Een andere geldige schaal wordt geaccepteerd.

`node bronnen/rekenlab/demo.mjs` toont drie complete modulesessies en een tafelsroute van veertig juiste antwoorden. [demo-resultaten.json](../bronnen/rekenlab/demo-resultaten.json) is de reproduceerbare uitvoer. Na drie zelfstandige correcte antwoorden gaat de doel-tier één stap omhoog; na voldoende recente, gevarieerde successen verschijnt één eerste-beheersingsfeit. De demonstratie gebruikt interne modelantwoorden en is geen leerlingproef.

## Toegevoegde bestanden

- `site/wiskunde/rekenlab/`: tien bronbestanden, rechtstreeks uitvoerbaar zonder bouwstap: HTML, CSS, UI, worker, vaardighedendefinities, generatoren, rationale rekenkunde, corrector, adaptieve engine en sessies.
- `bronnen/rekenlab/`: onderhoudsinstructies, resultaat-JSON-schema, demonstratiescript en opgeslagen uitvoer; twee automatische testscripts onder `tests/`.
- `.github/workflows/rekenlab.yml`: uitsluitend de nieuwe moduleproeven. De bestaande controleworkflows/tools blijven ongewijzigd.
- Dit nieuwe overdrachtsdocument. Bestaande ontwikkelgeschiedenis is niet overschreven.

## Uitgevoerde controles

- Acht modeltestgroepen slagen op Node 24.19.0. **20.000 generatorinstanties**: alle 20 vaardigheden × vijf tiers × twee varianten × honderd seeds, onafhankelijk rekenorakel, reproduceerbaarheid, juiste/foute antwoorden en antwoordvormen.
- Aanvullende grensgevallen: exacte decimalen/breuken, gelijkwaardigheid versus notatie, rest, ongeldige invoer, tabellen, alternatieve schalen, ongeordende punten, ongeldige/verticale/korte lijnen en afzonderlijke grafiekonderdelen.
- Adaptieve scenario's: uitsluitend juist, herhaalde fouten, wisselend, veel hints, afzonderlijke tafels-/breukprestaties, configureerbare beheersingsdrempels, herhaling na acht dagen, voorvaardigheid en terugkeer over een sessiegrens.
- Sessie/integratie: tien eerste antwoorden, stoppen, verschillende vaardigheden, vooraf vastgelegde moeilijkheidsrelatie, verbeterpogingen zonder extra bewijs, hervatten en één eerste-beheersingsgebeurtenis over meerdere sessies en dubbele indiening.
- Browserproef in de geïnstalleerde **Microsoft Edge/Chromium-engine op Windows**: **120 combinaties** (20 vaardigheden × tiers 1/5 × 390/768/1280 px). Alle antwoordtypen via de UI, opnieuw proberen, geen horizontale pagina-overloop. Daarnaast grafiekconstructie met muis en geëmuleerde touch, hint/verkeerd/verbeterd, herladen, afbreken, tien opgaven afronden, vrije modus en geblokkeerde localStorage. Geen gemelde JavaScript-fouten, 404 of externe verzoeken. De desktop- en mobiele grafiekweergave zijn visueel bekeken.
- Bij deze proef gevonden en hersteld: klikken op de asrand werden door schermomrekening geweigerd; omrekening gebruikt nu de SVG-transformatie met begrensde randmarge. Opnieuw bij een afleesgrafiek behoudt de gegeven grafiek. Browserproeven controleren beide situaties.

De lokale werkmap bevat een via de GitHub-connector verkregen selectie van de actuele bestanden; een volledige geauthenticeerde Git-clone was hier niet beschikbaar. Oude werkmappen zijn niet als codebasis gebruikt; uitsluitend lokale fontbestanden met een exact gelijk Git-blobcontrolegetal zijn voor preview overgenomen. Daarom wordt een lokale beperkte controle niet als algemene repositorycontrole gepresenteerd. De bestaande `tools/controleer.py` en `tools/browsertest.py` moeten op de volledige PR-checkout in GitHub slagen; de definitieve checkstatus wordt in de PR vermeld.

## Niet geïmplementeerd en volgende fase

Geen 35 generatorfamilies, 157-doelenbank, 348 leerjaardoelen, boek-/leerjaarselectie, beveiligde toetsing, accounts, duurzaam gevalideerde beheersing, fysieke-apparatenproef of werkende Rekenhuis-ontvanger. De gekozen vaardigheden en tiers zijn een prototype; laat een docent ze kalibreren. Voor schermlezers, Safari/Firefox en echte tablets is nog een afzonderlijke praktijkproef nodig. Conceptinvoer/tekening wordt niet tussentijds opgeslagen; eerdere antwoorden en de actieve opgave wel.

Vervolgadvies: eerst proeflessen met deze drie modules; daarna vaardigheids-ID's/voorwaardennetwerk valideren, het voorgestelde resultaatcontract met de Rekenhuis-ontwikkelaar afspreken en pas dan meer families toevoegen. De catalogustegel hoort bij die afstemming met de lopende Presentatielab-wijziging. Release blijft een afzonderlijk besluit van de eigenaar.

## Eindcontrole na PR #45

PR #45 is tijdens de eindcontrole buiten deze chat samengevoegd en de ontwikkelbranch is verwijderd. Er is vanuit deze uitvoering geen merge of publicatie uitgevoerd. Twee in de eindcontrole gevonden correcties staan daarom op `fix/rekenlab-beheersing-en-tierplafond`, gebaseerd op de daarna actuele main `aa1163b81e81f5a3e5985cdb1716385076bda438`. De vijf betrokken bestanden zijn opnieuw gelezen en waren inhoudelijk gelijk aan de oorspronkelijke PR; geen gelijktijdige bronwijzigingen overschreven.

De correcties onderscheiden consolidatie op tier 5 van een echte promotie en beoordelen actuele beheersing opnieuw bij veranderende prestaties. Nieuwe regressies controleren het tierplafond en verliezen/herwinnen van beheersing met behoud van precies hetzelfde historische eerste-beheersingsfeit. De acht modeltestgroepen met 20.000 generatorgevallen slagen ook na deze correcties. Demo-uitvoer en instructies zijn bijgewerkt; geen wijziging aan UI, generatoren, andere labs of het Rekenhuis-contract.

## G1 — stabiliteit van de adaptieve engine

Uitgangspunt: actuele `main` op commit `c6e17e731e1eefe185255c2bd5cafbdc113654e7`, inclusief gemergde PR #46. De eigenaar heeft de G1-scope uit het afgeronde analyserapport expliciet goedgekeurd. Gelezen: actuele repositoryinstructies, ontwikkelafspraken, deze overdracht, algemene controle-overdracht, bron-LEESMIJ, engine, worker/UI, model-/browsertests en resultaatinterface. De tien leerlingprofielen uit fase 31 blijven het beoordelingskader; G1 lost de inhoudelijke verwachtingen van D en H nog niet op.

Tijdens de controle is main bijgewerkt naar `c5ef644a8ce0149968beb63a89b3c4c94a867be8` (PR #49). De vergelijking bevat uitsluitend drie Presentatielab-bestanden, geen gewijzigde instructies of Rekenlab-bestanden. De G1-branch is zonder conflict naar die main bijgewerkt; de Presentatielab-inhoud is ongewijzigd overgenomen en hoort niet bij de G1-diff.

### Veranderd gedrag

- `session.mjs`: variantkeuze gebruikt de eigen teller per vaardigheid en valt voor oude opslag terug op de laatst beantwoorde variant. Zo blijft variatie beschikbaar na de honderdste bewaarde poging.
- Ondersteuningsmodus gaat na twee zelfstandige lagere-tier-successen naar een hercheck op het actuele eigen niveau. Ook na maximaal vier lagere hulpvragen volgt een hercheck, zonder daarmee succes te claimen. Zelfstandige doel-tier-successen kunnen vervolgens volgens de bestaande drie-antwoordenregel promotie bewijzen; een fout of hint in de hercheck hervat de lagere ondersteuning.
- Een voorvaardigheidsroute is per oorspronkelijk doel opgeslagen. Na twee zelfstandige successen of maximaal vier voorvaardigheidsvragen volgt een hercheck van dat oorspronkelijke doel, op zijn eigen actuele niveau. Geen recursieve keten van steeds meer voorvaardigheden. Na de hercheck eerst twee gewone doelvragen voordat opnieuw een hulproute kan beginnen. Bij een aangepaste succesdrempel boven vier groeit de hulpgrens mee.
- De planner bewaart wachttijd over sessies, afbreken en herladen. Herhaling krijgt een begrensde voorsprong, een gereedstaande terugkeer ook. Voorvaardigheidsvragen tellen als oefentijd voor het oorspronkelijke geselecteerde doel. Dit is geen garantie dat twintig doelen ieder in één reeks van tien passen; zij blijven over opeenvolgende reeksen bereikbaar.
- `adaptive.mjs`: lager-tier-successen kunnen geen hogere doel-tier-beheersing bewijzen. Alleen antwoorden op of boven het actuele vaardigheidsniveau tellen voor die status. De afzonderlijke historie, tier en eerste-beheersingsledger per skillId blijven intact. Bij de volgende antwoordverwerking kan een actuele status vervallen als daarvoor alleen lager bewijs beschikbaar was; er wordt geen historisch eerste feit gewist of opnieuw uitgegeven.

### Opslag en resultaatinterface

De lokale opslag blijft schema 1, met aanvullende interne planner- en variantvelden. Oude hulproutes, terugkeermarkeringen en actieve opgaven zonder nieuwe routevelden worden hersteld. Niet-ingediende opgaven verbruiken geen hulpantwoord, variant of oefenbeurt. Eén reeks blijft exact tien eerste antwoorden, inclusief werkelijk bevraagde voorvaardigheden; verbeteringen/dubbele indiening tellen niet nogmaals mee.

`Practice.summary()`, contractversie 1.0, de resultaatrijen en het historische eerste-beheersingsfeit houden hun bestaande vorm en betekenis. Plannergegevens komen niet in de export. Geen wijziging aan `resultaat.schema.json`, Rekenhuis, andere apps, generatoren, corrector, vormgeving, workflows of algemene tools.

### Regressies en afbakening

`g1-regressions.test.mjs` voegt zestien gerichte groepen toe en wordt vanuit de bestaande modeltest geïmporteerd, zodat de bestaande CI-opdracht ze meeneemt. Zij bestrijken 1.200 zelfstandige successen, blijvende variatie/beheersing, eigen niveaus en hints, positieve en blijvend falende hulproutes, twee gelijktijdige routes, oude opslag, hervatten/afbreken/selectie wisselen, ongelijke vaardigheden, gemengde reeksen en eerlijke verdeling. Een planner-stresstest houdt met een expliciet verhoogde consolidatiedrempel de herhalingsvoorrang 240 antwoorden actief bij twintig gekozen doelen; dit is een testfixture en geen productnorm.

De browserproef is uitgebreid met hervatten van een hulproute via de echte worker, terugkeer en afbreken, twee gemengde reeksen van tien op een mobiel formaat en controle van de bestaande JSON-export. De oorspronkelijke 120 scherm/vaardigheid-combinaties en overige bedieningsregressies blijven behouden.

De oude auditchecks zijn opnieuw uitgevoerd. Vier G1-assertions slagen nu: variatie na honderd, behoud van beheersing bij voortdurende variatie, doorstroom uit ondersteuning en het niet onbeperkt verdringen van andere doelen. Drie bewust niet-opgeloste auditchecks blijven rood: oude herhalingsstreak, ID van actieve exports (G3), en niet-onderscheidende volgordevragen (G2). De profielproeven blijven 10 geslaagd / 2 niet gehaald: gerichte tafelkennis D en inhoudsvariatie H2 blijven G2. Deze rode auditproeven zijn afzonderlijk auditmateriaal; zij zijn niet stilzwijgend uit een productie-CI verwijderd of als geslaagd gerapporteerd.

De nieuwe grens van vier hulpvragen, de twee gewone doelvragen en de prioriteitsscore zijn voorlopige routeringskeuzes, geen didactisch gevalideerde normen. De bestaande betekenis van varianten, diagnosecodes, tijdsgebonden herhaling en actieve bericht-ID's is niet herontworpen. Fysieke tablets, Safari/Firefox, schermlezers en echte leerlingen blijven buiten deze technische controle.

### Uitgevoerde G1-controles

- `node --test bronnen/rekenlab/tests/model.test.mjs`: 24/24 groepen geslaagd, inclusief de acht bestaande groepen met 20.000 generatorinstanties en zestien G1-groepen. Ook de afzonderlijke G1-opdracht slaagt (16/16).
- `node bronnen/rekenlab/tests/browser.cjs`: volledige run met 120 scherm/vaardigheid/niveau-combinaties plus oorspronkelijke bediening en nieuwe G1-regressies geslaagd in Edge/Chromium. Geen consolefouten, 404 of externe verzoeken. De gerichte snelle run is aanvullend uitgevoerd, niet als vervanging voor de volledige run.
- `python tools/controleer.py`: op de volledige checkout 74 HTML-bestanden en 34 onderdelen in 8 vakken gecontroleerd; alles in orde.
- Bestaande `tools/browsertest.py`: 59 pagina's op 1280 en 390 px in orde; alleen de twee reeds in AGENTS.md vastgelegde horizontale-scrollwaarschuwingen voor Schakelingenlab/practicum. Het script is ongewijzigd uitgevoerd met een tijdelijke runner buiten de repository die geïnstalleerde Microsoft Edge kiest, voortgang logt en browserstart/new-page begrenst. Python Playwright 1.64.0 met de beschikbare Node-runtime; Node-browserproef gebruikt de gebundelde Playwright 1.62.1. De runner en afhankelijkheden zijn geen sitewijziging.
- De auditkwaliteitschecks en profielproeven zijn afzonderlijk opnieuw uitgevoerd met de hierboven beschreven resterende G2/G3-uitkomsten. Geen formele duurzaamheids- of onderwijsvalidatie geclaimd.

Er is nu een volledige actuele Git-checkout gebruikt. De beperking uit de oorspronkelijke proefversieoverdracht over een beperkte bestandsselectie geldt niet voor deze G1-controle. Release blijft een afzonderlijk besluit van de eigenaar.
