# Rekenlab – eerste adaptieve proefversie

Werkkaart: **Ter controle**. Opdracht van de eigenaar: drie proefmodules met een gedeelde rekenengine, tests en één PR. Geen merge of publicatie. De expliciete opdracht bepaalt de uitvoeringsscope; de algemene goedkeuringsafspraken blijven gelden voor release en andere labs.

## Starten en testen

Vanuit de repositoryroot, met Python 3 en Node 20 of hoger:

```sh
python -m http.server 8000 --directory site
# Open http://localhost:8000/wiskunde/rekenlab/
node --test bronnen/rekenlab/tests/model.test.mjs
node --test bronnen/rekenlab/tests/g1-regressions.test.mjs
node bronnen/rekenlab/demo.mjs
```

Alle appbestanden staan direct in `site/wiskunde/rekenlab/`. Dit zijn de onderhoudbare bronnen; er is geen tweede gegenereerde kopie en geen bouwstap. ES-modules en een module-Web-Worker vereisen HTTP(S); openen als file:// wordt niet ondersteund.

Browserproef (de bestaande repository gebruikt ook Playwright):

```sh
npm install --prefix /tmp/rekenlab-test --no-audit --no-fund playwright@1.47.0
node /tmp/rekenlab-test/node_modules/playwright/cli.js install --with-deps chromium
NODE_PATH=/tmp/rekenlab-test/node_modules node bronnen/rekenlab/tests/browser.cjs
python tools/controleer.py
python tools/browsertest.py
```

Op Windows kan `REKENLAB_BROWSER` het pad naar een al geïnstalleerde Chromium/Edge-browser aangeven. `NODE_PATH` wijst dan naar de beschikbare node_modules-map; `PYTHON` kan de Python-executable aanwijzen. De browserproef start en stopt zelf zijn HTTP-server op poort 8098. Geen vaste browserwachttijden; wachten op zichtbare staat en servergereedheid. `REKENLAB_QUICK=1` draait alleen de gerichte bedieningsregressies en vervangt geen volledige run.

`.github/workflows/rekenlab.yml` draait model- en browserproeven. `model.test.mjs` importeert ook de G1-regressies; de afzonderlijke opdracht hierboven is voor gericht herhalen. De bestaande workflow blijft de algemene repositorycontrole uitvoeren. Geen wijzigingen aan bestaande workflows of tools.

## Architectuur

| Bestand | Verantwoordelijkheid |
|---|---|
| `skills.mjs` | 20 voorlopige proefvaardigheden, voorvaardigheden, varianten en aanpasbare beslisdrempels |
| `rational.mjs` | Exacte BigInt-breuken en begrensde getalinvoer |
| `generators.mjs` | Drie geregistreerde generatorfamilies; deterministisch op seed, tier, variant en versie |
| `check.mjs` | Eén antwoordcontrole, afzonderlijke numerieke/notatie/geometrische onderdelen en vermoedelijke foutpatronen |
| `adaptive.mjs` | Beheersing, stabiele niveaukeuze en herhalingssignalering per vaardigheid |
| `session.mjs` | Tien eerste antwoorden, voorvaardigheid en terugkeer, afbreken, idempotentie en export |
| `worker.mjs` | Afgeschermde rekenkern met een klein berichtenprotocol |
| `app.mjs`, `index.html`, `style.css` | Nederlandstalige bediening, SVG, hints, verbeterpogingen en lokale opslag |

De interface ontvangt `publicQuestion`, waarin `answer` en `patterns` ontbreken. Antwoordcontrole en adaptieve regels draaien uitsluitend in dezelfde gedeelde kern in de worker. Browserberichten en opgeslagen voortgang bevatten geen interne antwoordspecificatie. Een actieve opgave wordt bij herladen uit versie, seed en parameters geregenereerd. Een onbekende generatorversie wordt afgewezen.

**Beveiligingsgrens:** dit is volgens de repositoryafspraken een volledig statische app. De worker is een softwaregrens, geen geheimhoudings- of antimisbruikgrens. Wie broncode inspecteert, kan de generator uitvoeren of voortgang aanpassen. Serverzijdige geheime antwoordmodellen zijn zonder architectuurwijziging niet mogelijk en niet geïmplementeerd. Voor oefengebruik is dit expliciet een beperking; geen beveiligde toets of beloningsautoriteit.

## Beschikbare vaardigheden

Alle onderstaande IDs zijn lokale prototype-IDs, geen verzonnen invulling van de nog te valideren bank van 157 vaardigheden. Elke vaardigheid heeft één primaire meting; voorkennis telt uitsluitend mee wanneer die zelf bevraagd is.

| Module | IDs en varianten |
|---|---|
| A | `a.mul`: direct/context; `a.divide`: direct/omgekeerd; `a.missing`: factor links/rechts; `a.remainder`: kaal/context; `a.context`: vermenigvuldigen/delen; `a.order`: product eerst/haakjes |
| B | `b.recognize`: strook/getallenlijn; `b.equivalent`: voorgeschreven noemer/ontbrekende teller; `b.simplify`: echte/onechte breuk; `b.compare`: gelijke/ongelijke noemers; `b.order`: oplopend/aflopend; `b.add` en `b.subtract`: gelijke/ongelijke noemers; `b.quantity`: kaal/context |
| C | `c.read`: tabel/context; `c.fill`: volgende waarde/gat; `c.point`: één/twee punten; `c.formula` en `c.graph`: stijgend/dalend; `c.interpret`: waarde/groei |

Gewone deelsommen worden vanuit deler × geheel quotiënt opgebouwd. Restopgaven hebben een strikt positieve rest kleiner dan de deler; invoer `3 rest 1`. Decimale deelsommen zijn geen generatorvariant. De getalcontrole accepteert wel exacte decimale getallen met punt of komma.

Breuken worden exact vergeleken. Bij gelijkwaardigheid met een voorgeschreven noemer moet ook die noemer kloppen. Bij vereenvoudigen is een irreducibele teller/noemer vereist (gehele uitkomst bijvoorbeeld `2/1`). Negatieve gemengde getallen worden met het minteken voor het hele getal gelezen. Optellen en aftrekken betreffen in deze proef positieve breuken met niet-negatieve uitkomsten.

## Vijf moeilijkheidstiers

Tiers zijn **per vaardigheid** en geen leerjaren of vergelijkbare scores tussen vaardigheden. Module A gaat van tafels 1/2/5/10 via 3/4 en 6/8 naar 6/7/8/9 en 11/12/15/25; factoren lopen van 1–10 naar 3–15. Context, onbekende factor en bewerkingsvolgorde zijn afzonderlijke vaardigheden/varianten en staan als inhoudelijke kenmerken in het contract. Module B gebruikt eerst noemers 2/3/4/5/6 en later 6/8/9/10/12/15, met hogere uitbreidingsfactoren en hoeveelheden. Module C vergroot helling en startwaarde; dalende lijnen en meerdere constructiestappen blijven expliciet geregistreerd. Deze ladders moeten nog didactisch met leerlingen worden gekalibreerd.

## Beslisregels

- Begin per vaardigheid op tier 1; elke vaardigheid houdt een eigen geschiedenis bij.
- Drie opeenvolgende juiste eerste antwoorden zonder inhoudelijke hint op de actuele of hogere tier verhogen maximaal één tier. Antwoorden op een lagere tier verhogen de doel-tier niet. Een hint verbreekt de zelfstandige reeks.
- Eén fout verlaagt niets. Drie opeenvolgende foute eerste antwoorden verlagen maximaal één tier en starten zo mogelijk een voorvaardigheid. Na twee zelfstandige juiste antwoorden daarop volgt een hercheck op het eigen actuele niveau van de oorspronkelijke vaardigheid. Ook na maximaal vier voorvaardigheidsvragen volgt die hercheck: dit begrenst de hulproute, maar is geen bewijs dat de voorkennis beheerst is. Bij een aangepaste `prerequisiteSuccesses` boven vier groeit de limiet mee. Een hulproute start geen recursieve keten van steeds verdere voorvaardigheden. Na de hercheck volgen eerst twee gewone opgaven voor dat oorspronkelijke doel voordat een nieuwe hulproute kan starten. Andere geselecteerde doelen kunnen tussendoor aan bod komen.
- Een kandidaat-foutpatroon wordt pas na minstens twee overeenkomsten in de laatste vier pogingen als **vermoeden** teruggekoppeld. Een diagnostische vervolgvraag is een nieuwe, onafhankelijk meetellende opgave op de voorvaardigheid; geen zekere diagnose uit één toevallige uitkomst. Waar geen voorvaardigheid beschikbaar is, volgt nieuwe variatie met hintmogelijkheid.
- Voorlopig beheerst: tier minstens 3; minimaal 12 relevante recente antwoorden binnen maximaal 20; relevant betekent op of boven de actuele vaardigheidstier. Lagere ondersteuningsopgaven vormen geen bewijs voor beheersing van een hoger doel. Minstens 85% juist, minstens 70% juist én zonder hint, minstens twee zelfstandig juiste varianten. Vergelijking gebeurt met gehele kruismultiplicatie, zonder percentage-afronding: bij 12 pogingen zijn minstens 11 juiste nodig. Deze iets strengere interpretatie van zelfstandigheid voorkomt dat zelfstandige fouten meetellen als beheersingsbewijs.
- Na zeven dagen volgt herhaling met voorrang. Een fout bij herhaling wist het eerste-beheersingsfeit niet. Drie zelfstandige juiste antwoorden op doel-tier vernieuwen de herhalingsdatum. Dit is een eerste herhalingssignaal, geen gevalideerde maat voor duurzame beheersing.
- Extra ondersteuning begint één tier lager indien mogelijk. Na twee zelfstandige successen of maximaal vier lagere opgaven volgt een zelfstandige hercheck op de actuele doel-tier. Bij succes blijft die hercheck actief, zodat de bestaande reeks van drie zelfstandige successen promotie kan bewijzen; bij een fout of hint volgt opnieuw lagere ondersteuning. Na een tierwisseling begint de ondersteuning voor die nieuwe tier opnieuw. De leerling vraagt de inhoudelijke hint zelf op; het openen van die modus alleen is geen hintgebruik. Een voorvaardigheid wordt op haar eigen niveau getoetst; een hercheck van het oorspronkelijke doel ook. Vrij proberen registreert geen antwoorden.
- Lesmodus, ondersteuning en vrij adaptief verdelen oefentijd over de geselecteerde doelen met dezelfde planner. Iedere vraag telt voor precies één gekozen doel; een voorvaardigheidsvraag gebruikt de oefenbeurt van het oorspronkelijke doel. De score is het aantal ingediende antwoorden sinds de laatste beurt, plus een begrensde voorsprong voor verschuldigde herhaling (het aantal geselecteerde doelen) en voor een gereedstaande terugkeer (één). De hoogste score krijgt de volgende beurt; bij gelijke score beslist de selectievolgorde. Zo weegt didactische noodzaak mee zonder onbeperkte voorrang. Bij meer dan tien geselecteerde doelen past niet ieder doel in één reeks; de verdeling loopt daarom door over reeksen en afgebroken sessies.
- Variantkeuze gebruikt een eigen cyclische teller per vaardigheid. De maximaal honderd bewaarde antwoorden zijn geen teller. Een niet-beantwoorde, afgebroken opgave verbruikt geen variant of oefenbeurt.

De actuele voorlopige beheersing wordt na elk eerste antwoord opnieuw beoordeeld; bij onvoldoende recent bewijs vervalt die status. Het historische eerste-beheersingsfeit blijft behouden, ook na opnieuw leren. Aan het plafond van tier 5 heet de beslissing `consolidate`; de interface belooft dan geen zesde stap.

De bestaande beheersingsdrempels staan in `defaults` en kunnen ook via `new Practice(learner, session, config)` worden vervangen. Geen terugreactie vanuit spelresultaten.

G1 voegt daarnaast een begrenzing van vier hulpvragen (minimaal `prerequisiteSuccesses`), twee gewone doelvragen na een hercheck en de hierboven beschreven planningsvoorsprong toe in `session.mjs`. Dit zijn voorlopige routeringskeuzes, geen didactisch gevalideerde beheersingsnormen. Zij veranderen de bestaande drempels voor promotie of het historische eerste-beheersingsfeit niet.

De lokale opslag blijft schema 1. `learner.planner` bewaart beurt/wachttijd, afzonderlijke hulproutes, lagere ondersteuning en pauzes per oorspronkelijk doel; `skill.nextVariant` bewaart de variantcyclus. Oude `supportRoute`/`returnTo`-velden worden bij herstel overgenomen. Een oude actieve opgave zonder de nieuwe routevelden blijft beantwoordbaar en behoudt haar vooraf vastgelegde moeilijkheidsrelatie. Bestaande historische antwoorden en eerste-beheersingsfeiten blijven bewaard. De strengere uitsluiting van lager-tier-bewijs wordt pas bij de volgende antwoordverwerking toegepast; een actuele status kan dan vervallen bij onvoldoende bewijs op het doel-niveau.

G1 kalibreert geen inhoudelijke foutpatronen, kiest geen gerichte tafelkennis en definieert geen inhoudsvariatie buiten de bestaande variantlabels (G2). De oude herhalingsstreak en de identiteit van actieve exports blijven voor G3. Het resultaatcontract 1.0 en de Rekenhuis-interface zijn ongewijzigd; de planner wordt niet meegeëxporteerd.

## Interactieve constructie

Punten plaatsen en lijnankers kiezen werken via Pointer Events voor muis/touch en via de gelabelde x/y-velden met knoppen. Alleen de leerling kiest de punten en twee lijnankers. De doellijn wordt niet vooraf getekend. Terugnemen en opnieuw proberen blijven beschikbaar. De lijn wordt zichtbaar verlengd binnen het gekozen kader.

Grafiekcontrole heeft vier afzonderlijke onderdelen: exacte tabelwaarden, geldige schaal die alle doelpunten bevat, één-op-één gekoppelde punten en een lijn die op beide uiteinden van het gehele bedoelde interval x=0..3 voldoende klopt. Volgorde van punten maakt niet uit. Verticale, samenvallende en bijna-samenvallende lijnankers zijn ongeldig; ankers moeten minstens één x-eenheid uiteen liggen. Tolerantie is 0,12 coördinaateenheid, onafhankelijk van de schaalkeuze. Numerieke tabelwaarden hebben geen meettolerantie. Een positieve alternatieve stap met oplopende grenzen en maximaal 60 roosterlijnen per as wordt geaccepteerd; de schaal hoeft niet gelijk te zijn aan het voorbeeld. Tikken krijgen drie SVG-pixels marge bij de rand, waarna alleen de randcoördinaat wordt begrensd. Roosterinvoer wordt op één decimaal gezet; de toetsenbordroute accepteert ook exacte breuken en decimalen.

## Resultaatinterface voor Rekenhuis

Er is in de onderzochte actuele repository geen Rekenhuis-code of bestaand Rekenhuis-contract gevonden. Deze uitvoer is een voorstel voor de rekenzijde; er wordt geen Rekenhuis aangepast of aangeroepen. `Practice.summary()` en de JSON-bewaarknop leveren de structuur uit `resultaat.schema.json`.

- `sessionId` is uniek voor de sessie; `eventId` identificeert dezelfde statusuitvoer bij herhaalde export.
- Iedere rij bevat eigen `eventId`, `questionId`, `skillId`, `correct`, `difficultyRelation`, tier, variant, seed, generatorversie, inhoudelijke kenmerken en hintgebruik. `difficultyRelation` wordt **bij uitgifte vóór het antwoord** vastgelegd tegenover de dan geldende vaardigheidstier. Een volgende promotie wijzigt oude relaties niet. De huidige normale route geeft `appropriate`, ondersteuning kan `below` geven; `above` is gedefinieerd voor latere expliciete uitdaging.
- `completedTen` geldt uitsluitend bij exact tien eerste antwoorden met status completed. `allTenCorrect` is daaruit en uit alle rijen afleidbaar. Een afgebroken reeks is aborted.
- `firstMasteredSkills` bevat eerste beheersingsfeiten met stabiele gebeurtenis-ID; de learner-ledger voorkomt opnieuw aanmaken in volgende sessies. Opnieuw indienen van dezelfde questionId geeft de bestaande rij terug zonder nieuwe verwerking. Herhaalde exports bevatten dezelfde gebeurtenis-ID; een ontvanger moet op eventId ontdubbelen. Er is geen bezorging of ontvangstbevestiging geïmplementeerd.

`demo.mjs` levert drie complete modulevoorbeelden en veertig beslissingen in een zelfstandige tafelsroute. Antwoorden worden daar bewust uit het interne model gehaald; dit is een technische demonstratie, geen leerlingtest of invoerroute van de app.

## Nieuwe generator aansluiten

Voeg concrete vaardigheidsdefinities, voorvaardigheden en varianten toe in `skills.mjs`. Registreer een generator via `register(moduleId, factory)`. De factory retourneert presentatiegegevens, interne antwoordspecificatie, hint en moeilijkheidskenmerken. Gebruik bestaande antwoordtypen en voer onafhankelijke generatorproeven uit. De adaptieve kern en sessie hoeven daarvoor niet te veranderen. Een werkelijk nieuw antwoordtype vereist een uitbreiding in de centrale corrector en een bijpassende UI-presentatie, niet een tweede corrector.

## Grenzen en volgende fase

Geen volledige doelenbank, 35 families, boekkoppelingen, accounts, klassenbeheer, serveropslag, spelonderdelen, geldige officiële onderwijsnormen of beveiligde toetsing. Alleen de lopende sessie en vaardigheidsgeschiedenis (maximaal 100 pogingen per vaardigheid) worden bewaard; geen archief van alle oude sessies. Een nog niet ingediend tekstveld of getekende conceptlijn gaat bij herladen verloren; de opgave en eerdere antwoorden blijven. Opslagfouten blokkeren het oefenen niet. Eerste beheersingsfeiten gaan verloren wanneer de gebruiker de browseropslag wist; er is geen apparaatoverschrijdende identiteit.

Geen fysieke touchapparaten, Safari, Firefox of afzonderlijke schermlezerproef. Meetmarges en de betekenis van beheersing moeten met leerlingen worden onderzocht. Volgende stap: doelen/voorvaardigheden valideren, proeflessen uitvoeren, grafiekmarges op echte tablets beoordelen en samen met de andere ontwikkelchat het Rekenhuis-resultaatcontract vaststellen.
