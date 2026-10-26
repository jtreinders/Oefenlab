# Rekenlab – drie adaptieve proefmodules

Werkkaart: **Ter controle — G3**. Actuele branch: `feature/rekenlab-g3-herhaling-resultaten`. G1/PR #50 en G2/PR #54 zijn gemergd; de G3-uitvoering is pas daarna begonnen. De eerdere G1/G2-tekst hieronder blijft historie. Geen merge, publicatie, sitebrede refactor of wijziging aan Rekenhuis vanuit deze uitvoering.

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

## G2 — didactische kalibratie en opgavevariatie

Basis op 21 oktober 2026: main `3865f9b701cf83728d14f6d89643ad8a73190f15`, inclusief gemergde PR #50 en de eerdere PR's #45/#46. Actuele instructies, ontwikkelafspraken, deze overdracht, bron-LEESMIJ, alle relevante appbronnen, schema en bestaande model/browser/G1-tests zijn gelezen. PR #50 is inhoudelijk vergeleken; geen G2-implementatie aangetroffen. De open parallelle PR #51 betreft Rekenhuis en wordt niet aangepast. De wijziging van doelgroeptekst naar “voorkennis” blijft bij Claude; geen gedeelde catalogus of andere app wordt vanuit G2 gewijzigd.

Het afgeronde fase-2-beoordelingsrapport uit deze chat blijft leidend voor vastgestelde fouten. De nieuwe opdracht keurt aanvullende uitwerking voor modules B/C goed naast de eerdere A-scope. Dat is een expliciete uitbreiding, geen onopgeloste inhoudelijke tegenspraak. De descriptoren en bewijscriteria zijn eerst vastgelegd in [g2-kalibratie.md](../bronnen/rekenlab/g2-kalibratie.md) en daarna geïmplementeerd/getoetst.

### Wat de reviewer aantreft

1. Een overzicht per skillId van alle inhoudelijke veranderingen, plus honderd beschrijvingen voor de vijf tiers, staat in de G2-kalibratie. Tiers blijven vaardigheidsspecifiek, zonder leerjaar-/referentieniveauclaims.
2. De drie bestaande generatorfamilies krijgen versie-2-inhoud: cumulatieve tafels, inverse/splits-/schaalverbanden, restinterpretatie, meerstapscontexten en discriminerende bewerkingsvolgorde; rijkere breukstructuren; verschillende tabellen, x-waarden en lineaire vormen. Er komen geen nieuwe skillIds, families of invoercomponenten.
3. Het bestaande features-contract registreert de kenmerken en inhoudsdekking. De standaardminima zijn vier inhoudsgevallen en twee essentiële structuren; bij a.mul zes feiten/twee tafelgroepen. `coveragePolicies` is per skillId configureerbaar. Alleen zelfstandig juiste eerste antwoorden tellen voor dekking. Cosmetische variatie wordt niet als nieuwe wiskundige inhoud geteld.
4. Tafelhiaten zijn vermoedens per daadwerkelijk bevraagde tafel: twee fouten in maximaal acht recente tafeluitkomsten; sluiten na drie zelfstandige successen op minstens twee verschillende andere factoren. Gerichte basisvragen krijgen hun eigen lagere tier, wisselen af met gewone oefening en veranderen de G1-verdeling niet. Een G1-voorvaardigheidshercheck blijft op het eigen niveau.
5. Foutpatronen gebruiken zichtbare gegevens en taakgebonden bewerkingen. Optellen van tellers/noemers, verkeerd gelijknamig maken, noemergrootte, onvolledig vereenvoudigen en alleen door de noemer delen zijn getest. Andere notatie alleen geeft geen diagnose van onvolledig vereenvoudigen. Eén fout blijft zonder zekere diagnose. Volgorde/restbetekenis leiden niet automatisch tot ongefundeerde tafel-/deeldiagnostiek.
6. De bestaande strook/getallenlijn tonen ook breuken boven 1. Strookgehelen zijn apart gemarkeerd; de lijn schaalt mee. De bestaande toegankelijke tekstalternatieven en invoer blijven. Grafieken houden tabel/schaal/punten/lijn als vier oordelen; toetsing gebruikt het werkelijke x-interval met onveranderde tolerantie 0,12. Geldige alternatieve schalen blijven geaccepteerd.

### Versies en behoud van voortgang

`generators.mjs` kiest de versie. `generators-v1.mjs` bewaart de oorspronkelijke inhoud; `generators-v2.mjs` bevat de kalibratie voor dezelfde A/B/C-families. Nieuwe sessies krijgen 2.0.0; oude actieve sessies worden op 1.0.0 afgerond. De oude twintigduizend opgaven worden volledig vergeleken met een vóór implementatie vastgelegde SHA-256. Oude opgaven krijgen geen andere uitkomst, ook niet na herladen of opnieuw beoordelen.

Lokale schema 1, skillIds, histories, tiers, G1-routes en de eerste-beheersingsledger blijven behouden. Oude onbekende inhoudsdekking wordt niet verzonnen. Bestaande geldige beheersing houdt een beperkte overgang tot twaalf relevante nieuwe antwoorden zolang de oude numerieke criteria blijven kloppen; een concreet vermoeden van een tafelhiaat kan haar eerder laten vervallen. Daarna geldt de nieuwe inhoudscontrole. De overgang is geen permanente vrijstelling voor identieke nieuwe opgaven. Er ontstaat geen tweede historisch eerste-beheersingsfeit bij verlies/herwinnen.

`Practice.summary()`, resultaatcontract 1.0 en de Rekenhuis-ontvanger zijn niet gewijzigd. Een regressie laat echte versie-2-uitvoer door de bestaande ongewijzigde Rekenhuis-validator beoordelen. Extra inhoudskenmerken staan binnen het bestaande features-object. Er is geen automatische bezorging of nieuwe beloningslogica.

### Uitgevoerde controle

- **47/47 modeltestgroepen geslaagd**: acht oorspronkelijke groepen (oude rekenorakels/grafiekgrenzen op versie 1, toestand/sessies op de actuele kern), zestien G1-groepen en 23 G2-groepen. De G1-prioriteitsfixture bevat nu een geldig historisch eerste feit en controleert iedere beurt dat de herhalingsstatus actief blijft; geen verwachting verzwakt. Herleren oefent ook de werkelijk gesignaleerde tafelhiaten. De testverzamelaar blijft met de bestaande CI-opdracht draaien; geen algemene workflow of tool gewijzigd.
- **63.000 matrixgevallen met onafhankelijke verwachte antwoorden**: 20.000 voor versie 1 en 43.000 voor versie 2. De nieuwe matrix kruist alle vijf tiers/alle 43 variantnamen met tweehonderd opeenvolgende/gespreide seeds. Herhaal-/replayaanroepen en de aanvullende hashcontrole van dezelfde twintigduizend tellen niet als extra unieke matrixgevallen.
- Daarnaast 5.000 volgorde- en 1.000 rest/contextchecks en gerichte randen: volledige breuknotatie, equivalentie, halve/negatieve coördinaten, echte grafiekintervallen, alternatieve schalen, inhoudssleutels, oude opslag en geen dubbel eerste feit. Deze overlappen deels met de matrices; geen kunstmatig opgehoogd totaal.
- Profiel D houdt tafel 7 aantoonbaar bereikbaar in gemengde reeksen; een open vermoeden blokkeert beheersing. Na hervatten en gevarieerde zelfstandige successen sluit het vermoeden, zonder tweede eerste feit. Profiel H krijgt geen beheersing uit veertig herhalingen van één feit in twee presentaties. Alle twintig inhoudsbeleiden zijn toetsbaar en met echte variatie haalbaar.
- **295 browsercombinaties geslaagd**: op 1280 px alle twintig vaardigheden × alle vijf tiers × alle varianten; op 390/768 px de oorspronkelijke lage/hoge gevallen. Oorspronkelijke bediening en G1 blijven aanwezig. Extra G2-controles: breukmodellen boven 1, negatieve halve coördinaten via touch, andere grafiekschaal, ontbrekende noemer, restbetekenis, notatie versus diagnose en drie oude sessies via echte UI/worker. Geen consolefouten, 404 of externe verzoeken. Gerichte eindcontrole aanvullend, geen vervanging voor de volledige run.
- `python tools/controleer.py`: **75 HTML-bestanden en 35 onderdelen in 8 vakken**, alles in orde op de volledige checkout.
- Bestaande algemene `tools/browsertest.py`: **60 pagina's op 1280/390 px in orde**, alleen de twee vastgelegde Schakelingenlab-scrollwaarschuwingen. De repositorytool bleef ongewijzigd. Een tijdelijke runner buiten de repository kiest Edge en begrenst/logt browserstart, zoals bij G1. Browser/runtime-afhankelijkheden komen niet in de site.
- De actuele demo-uitvoer is opnieuw gemaakt met generator 2.0.0. De mobiele strook met meerdere gehelen en de grafiek met halve/negatieve waarden en alternatieve schaal zijn visueel bekeken. Volledige schermlezer-/fysieke-tablet-/Safari-/Firefox-/leerlingproeven zijn niet uitgevoerd.

### Beperkingen en later voorstel

De dekkingsminima, tafelvermoedens en tierdescriptoren zijn experimentele keuzes, geen officiële onderwijsnormen. Eindantwoorden bewijzen geen werkelijke strategie of automatiseringssnelheid. Cumulatieve oefening is bewust toegestaan; een tier is geen garantie dat iedere individuele vraag moeilijker is dan iedere lagere vraag. Een paar inhoudsgevallen dekken niet een hele vaardigheid. Niet elk conceptueel probleem heeft binnen deze twintig IDs een passende aparte voorvaardigheid; feedback blijft dan binnen de bestaande taakvormen.

G3 is niet uitgevoerd: de bekende oude herhalingsstreak en actieve exportidentiteit blijven een apart aandachtspunt. Geen accounts, duurzame herhaling, volledige doelenbank, overige families of Rekenhuis-wijzigingen. Voor later wordt een kleine docent-/leerlingproef op de descriptoren, contexten en dekkingsminima voorgesteld; strategie-invoer of nieuwe representaties vragen apart ontwerp. Na deze ene G2-pullrequest stopt de uitvoering en wordt de eigenaar om beoordeling gevraagd. Geen automatische merge of publicatie.

### Eindintegratie op actuele main

Pullrequest: [Rekenlab G2 #54](https://github.com/jtreinders/Oefenlab/pull/54). Tijdens oplevering werden Rekenhuis #52 en Presentatielab #53 door de eigenaar samengevoegd. Main `6b44bdf` is zonder conflicten opgenomen; geen Rekenlab-bron overlapte. Op die basis slagen opnieuw 47/47 Rekenlab-groepen, 19/19 huidige Rekenhuis-modelgroepen, `controleer.py` en `audit-controles.py`. De 295 gerichte browsercombinaties gebruiken dezelfde ongewijzigde Rekenlab-bronnen. De eerste vier GitHub-workflows op G2-commit `205a52b` waren alle groen. De bijgewerkte branch wordt opnieuw door GitHub gecontroleerd; definitieve uitslagen staan bij de PR. Geen merge of publicatie uitgevoerd.


## G3 — herhaling en betrouwbare resultaatregistratie

Basis: actuele main `c54c934`, met gemergde PR #54 en de recente Rekenhuis-/Bloedsomlooplab-wijzigingen. Die andere apps blijven ongemoeid. Vooronderzoek en startvoorwaarde zijn gecontroleerd; de eerder gereproduceerde oude herhalingsstreak en actieve exportidentiteit waren nog aanwezig. De volledige regels, compatibiliteit, tests, beperkingen en het klassentestadvies staan in [G3-herhaling en resultaten](../bronnen/rekenlab/g3-herhaling-resultaten.md).

- `review.mjs` en `adaptive.mjs`: eigen controle met bewijsstart, referentietier, gedeeltelijk verloop, configureerbare intervallen/dekking en behoud van historisch eerste feit. Oude promotiesuccessen tellen niet opnieuw mee. Verlies/herwinnen en lagere/hogere tiers worden afzonderlijk verwerkt.
- `session.mjs`: behoud van de G1-planner en G2-features; nieuwe uitgiftemetadata, gecontroleerde sessie-identiteit en een apart lokaal verbeterlog. Eerste antwoorden en vooraf bepaalde moeilijkheidsrelatie blijven onveranderd. Actieve uitvoer krijgt bij gewijzigde inhoud een andere ID. Definitieve nieuwe resultaat-ID en voltooiingsmarker zijn onderscheiden; oude definitieve IDs blijven gelijk.
- `recovery.mjs`, `worker.mjs`, `app.mjs`: validatie/herstel per onderdeel en waar mogelijk een herstelkopie. Een defecte sessie wist geen geldige historische registratie. Geen nieuwe invoercomponent, account of infrastructuur.
- Contract 1.0 en het JSON-schema blijven behouden. De actuele Rekenhuis-validator accepteert afgeronde/afgebroken resultaten en weigert actieve voortgang; positieve/negatieve tests beschermen dit. Verbeteringen leveren geen nieuwe eerste-antwoorden of beloningsgegevens.
- 70/70 Rekenlab-modelgroepen, inclusief alle G1/G2-regressies en 23 G3-groepen; 28/28 huidige Rekenhuis-modelgroepen als leesbare compatibiliteitscontrole. De bestaande generatorreeksen tellen 63.000 parametersets; geen nieuwe families. `controleer.py` (76 HTML, 36 onderdelen) en de controleregel-audit slagen. De algemene browsercontrole heeft 61 pagina’s in orde met twee bekende Schakelingenlab-waarschuwingen. De gerichte browsermatrix heeft 295 combinaties en G3-workerproeven; een volledige herhaling is geslaagd. De eerste feedback-time-out, aangescherpte fixture-synchronisatie en definitieve GitHub-uitslag worden in de G3-beschrijving/PR vermeld.

De tijd in bestaande G1/G2-testhulpen is bij sessiestart expliciet gemaakt. De G1-stresstest stelt ook de nieuwe herhalingsdrempel uit, zodat dezelfde blijvende-voorrangsconditie getest wordt; geen verwachtingen verzwakt. De demo gebruikt dezelfde expliciete klok en is opnieuw gegenereerd. De drempels zijn experimenteel, geen officiële onderwijsnormen. Opslag wissen/rollback en gelijktijdige tabbladen blijven grenzen van dit lokale prototype. Geen automatische merge of publicatie; na de ene G3-PR volgt beoordeling door de eigenaar.


## Centrale vaardighedenbank — nieuwe ontwerpinventarisatie

Werkkaart: **Voorstel klaar, ter beoordeling**. Na PR #61 heeft de opdrachtgever de herkomst uit fases 18–20 verduidelijkt en een nieuwe systematische inventarisatie met onderwijsbronnen goedgekeurd. Zie [het herbouwverslag](rekenlab-herbouw-vaardighedenbank.md) en [de volledige ontwerpmatrix](rekenlab-vaardighedenbank-ontwerp/matrix.md). Het ontwerp bevat 162 eigen vaardigheidsrecords en 44 kandidaatfamilies, zonder de historische aantallen als verplicht totaal te gebruiken. Jaarplaatsingen en centrale koppelingen blijven voorlopig. Alle twintig huidige skillIds, productiecode, voortgang, G1/G2/G3 en resultaatcontract 1.0 blijven ongewijzigd. Deze documentatie activeert geen bank; technische uitvoering en publicatie wachten op afzonderlijke beoordeling.

## Fase 38 — beoordeling en voorbereiding eerste uitbreiding

Zie [de volledige inhoudelijke beoordeling](rekenlab-fase38-beoordeling.md): 162 individuele skills, 44 families, gecontroleerde twintig-koppeltabel en negen uitgewerkte voorstellen met 45 tiers. De eerste voorgestelde code-PR omvat zes IDs; PR #65 levert inmiddels herbruikbare losse getalbegripgeneratoren, maar activeert ze niet. Fase 38 corrigeert alleen een bronlocator en levert documentatie/controledata. Implementatie, nieuwe runtime-IDs en publicatie wachten op afzonderlijk akkoord.

## Bouwronde 1a — zes goedgekeurde gehele-getallenvaardigheden

Werkkaart: **Ter controle**. Na akkoord op fase 38 zijn rk.g.003/.004/.006/.007/.008/.009 toegevoegd onder module G. Zie [de implementatieoverdracht](rekenlab-bouwronde1a.md) voor de dertig voorlopige tiers, hergebruik van PR #65/#67, gesloten bewijssets, bron-/distributiecontrole, versie 2.1.0 met bevroren v1/v2-replay en testresultaten. Bestaande twintig IDs, resultaatcontract 1.0 en leerlingvoortgang blijven behouden. 1b en de volledige centrale bank zijn niet geactiveerd. Geen automatische merge of publicatie.

## Bouwronde 1b — getalnamen en getallenlijn

Werkkaart: **Ter controle**. Op main inclusief PR #69 zijn rk.g.002 en rk.g.005 aangesloten, samen 28 runtimevaardigheden. Zie [de 1b-overdracht](rekenlab-bouwronde1b.md) voor de tien tiers, twee varianten per vaardigheid, drie gesloten bewijsstructuren, getalnaamkeuze zonder spellingcorrectie, toegankelijke getallenlijn met telhulp en gedeelde duizendtalspaties. Nieuwe sessies gebruiken 2.2.0; 55.000 historische 2.1-tuples en bestaande v1/v2-fixtures beschermen replay. G1/G2/G3, oude voortgang en contract 1.0 blijven behouden. De overdracht bevat werkelijke tests en beperkingen. Geen volledige bankactivatie, Rekenhuis-wijziging, automatische merge of publicatie.
