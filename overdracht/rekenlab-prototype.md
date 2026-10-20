# Rekenlab – drie adaptieve proefmodules

Werkkaart: **Ter controle**. Branch: `feature/rekenengine-prototype`. Opdracht: de eerste werkende proefversie met drie modules en één gedeelde adaptieve infrastructuur. Geen merge, publicatie, sitebrede refactor of wijziging aan Rekenhuis.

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
