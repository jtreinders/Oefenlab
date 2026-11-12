# 4K — integratie van meetprecisie: 61 vaardigheden / 2.9.0

Deze integratie voegt rk.m.010 als 61e vaardigheid toe. De actuele vrijgave en
de exacte volledige acceptatierun staan op [PR #456](https://github.com/jtreinders/Oefenlab/pull/456).
Vrijgave vereist geslaagde model-, historie-, bouw- en browsercontroles op de
definitieve kandidaat. Overgeslagen verplichte browsercontroles tellen niet als bewijs.

## Browserinfrastructuur en eerdere blokkade

De zelfstandige [herstel-PR #458](https://github.com/jtreinders/Oefenlab/pull/458)
staat op main via commit `c33e45a722d851dcb401ca1ee586f44ab5d891c3`. Alleen de Rekenlab-runner
is vastgezet op Ubuntu 24.04, ondersteund door de bestaande Playwright 1.47.0.
[Infrastructuurrun 43290524831, poging 2](https://github.com/jtreinders/Oefenlab/actions/runs/43290524831/attempts/2)
slaagt volledig op het bestaande 60-cohort: 349/349 modellen, beide bouwcontroles
en alle drie verplichte browsersuites met echte Chromium- en WebKit-uitvoering.
Een WebKit-enginefout bij teruglinknavigatie uit poging 1 kwam in de volledige
herhaling niet terug. Beide pogingen blijven als bewijs beschikbaar. Geen
assertion, testselectie, Playwright-versie of timeout is veranderd.
Dit infrastructuurbewijs vervangt niet de volledige acceptatie van de 61-kandidaat.

De oorspronkelijke blokkade hieronder is historisch:

De echte [volledige workflow](https://github.com/jtreinders/Oefenlab/actions/runs/43287676695)
op codecommit `34863289b7e744020a2f8881427b5339d10f9a7a` bevestigt **358/358** modellen
groen in 238,51 s, inclusief historie/volume. Alle **352.500** 2.8.0-vraagmodellen
zijn exact gelijk; alle **60** historische 2.8.0-sessies zijn hervat en afgerond
met de ongewijzigde technische resultaatontvanger. Ook beide bouwcontroles groen.

Daarna faalt **Browser klaarzetten**. De bestaande `ubuntu-latest` is Ubuntu
26.04 (resolute); Playwright 1.47.0 vraagt onder meer `libicu74`, `libvpx9`,
`libxml2` en `libx264-164`, die daar niet beschikbaar zijn. Installatie eindigt
met apt-exit 100 / workflow-exit 1. De drie browserstappen zijn daardoor **skipped**,
geen groene historische browseracceptatie. Een herhaling op dezelfde runner-
configuratie lost deze pakketmismatch niet op. Geen inhoudelijke modeltest faalde.

De oorspronkelijke opdracht verbood workflowwijzigingen. Daarom bleef de
kandidaat toen concept. De latere herstelopdracht stond het afzonderlijke
infrastructuurherstel via #458 en conditionele vrijgave expliciet toe. Na het
bijwerken vanaf main draait de volledige bestaande workflow opnieuw op de
definitieve kandidaat. Geen handmatige publicatie. De 4J-planning blijft een
afzonderlijke volgende integratie en activeert geen extra vaardigheden.

De oorspronkelijke kandidaat vertrok vanaf main `7cb40347071de158d399756fd01ffe659860c83f`;
de definitieve kandidaat bevat ook de infrastructuurmerge `c33e45a7`.
De inhoudelijk vrijgegeven maker en schaalrenderer uit #348 zijn ongewijzigd.
`runtime.mjs` neemt de sequence-adapter van #418 over; de oude ongeactiveerde
prototypecorrector en poort worden niet als tweede productieroute meegenomen.
PR #418 is inhoudelijk vervangen door deze integratie; zij kan zonder merge
worden gesloten zodra de noodzakelijke overname is gecontroleerd. De oude PR
bewaart de historische prototypepoort en de reden voor de vervanging.

## G2 en G3

De tierfilter voor **recente prestaties** blijft intact. Daarnaast kan een
vaardigheid expliciet `signalPolicy` kiezen. Alleen rk.m.010 gebruikt dat beleid;
de 60 bestaande policies worden niet verruimd. Tien signalen beschrijven de twee
werkelijke vormen op elk van vijf tiers. Elk signaal vraagt twee verschillende
inhoudsgevallen, met een minimumtier, uitsluitend correct en zelfstandig op het
eerste antwoord. Geen afgeleide credit voor voorkennis, verbeteringen of hints.

`signalLedger` bewaart de twee laatste verschillende inhoudsgevallen per signaal
en representatieroute. Fouten wissen het betreffende signaal; hulp levert geen
nieuw primair bewijs. Bewijs is zeven dagen geldig (inclusief de exacte grens),
met beleidseigen aanpasbare termijn. De bestaande historie van maximaal 100
antwoorden, eerste-beheersingsledger, schema 1 en sessie-ID's blijven bestaan.
Het kleine register voorkomt verlies door promotie of het inkorten van historie.
Ontbrekende historische metadata worden niet aangevuld met fictief bewijs.

Bij T1 worden visueel, serieel en gemengd gebruik afzonderlijk bewaard. Eén
visueel en één serieel geval vormen niet samen twee bewijzen van één route.
Een seriële beheersingsroute claimt geen visuele plaatswaarneming. Wisselen is
toegestaan en geldt niet op zichzelf als inhoudelijke hint. Alle daadwerkelijk
getoonde vormen worden vóór het eerste antwoord geregistreerd en daarna niet
meer gewijzigd op die resultaatrij.

De bestaande planner reserveert maximaal één op vier eigen antwoorden voor een
ontbrekende handeling op haar eigen tier. Drie gewone doelvragen blijven
bereikbaar. Lagere consolidatie blijft `below`, verhoogt geen hogere tier en
vervangt geen G1-voorvaardigheidshercheck. Een doorlopende eigen teller blijft
werken na 100 antwoorden en over sessiegrenzen. Bij G3 worden de signalen opnieuw
gevraagd vanaf de start van die controle. Daarnaast blijven de drie zelfstandige
successen, drie inhouden en twee structuren op de referentietier noodzakelijk.
Een open controle en het oorspronkelijke eerste feit blijven bij terugval bestaan.

Dit beleid is herbruikbaar: nieuwe aansluitingen definiëren signaal, minimumtier,
uitgiftetier en variant, en eventueel gescheiden representaties. Geen nieuwe
adaptieve engine. De volgende ronde moet eigen policies inhoudelijk beoordelen;
geen automatische overname van meetprecisiesignalen door de acht 4J-kandidaten.

## Antwoorden, interface en versie

Alle tien bronvormen gebruiken de bestaande exacte rationale kern en centrale
`sequence`-corrector. Berekeningen én besluiten zijn verplicht. Besluiten zijn
apart gecodeerd als 1/0; gelijkwaardige rationale getallen blijven geldig. De
vaste eenheid staat in elk numeriek veldlabel. Een eenheid typen in een getalveld
wordt afgewezen. Intervalgrenzen staan apart; bij T4 wordt de open bovengrens
apart beoordeeld. Dit is geen significantecijfer- of vrij-betoogcorrector.

De runtime toont de oorspronkelijke SVG en de semantische streepjeslijst, zonder
vooraf berekende wijzerwaarde. De T5-instrumenttabel toont alle bereik-, resolutie-
en foutgegevens. Specifieke veldfeedback en `aria-invalid` verwijzen naar het
verkeerde invoerveld. Drie hints zijn bereikbaar vóór en na een eerste antwoord;
de laatste geeft de uitwerking. Vanaf hintgebruik blijft het eerste antwoord
geholpen. Verbeteringen zijn afzonderlijk `first:false, helped:true`. Conceptinvoer
gebruikt de bestaande lokale opslagroute. Tabwissels behouden de actieve invoer;
herladen herstelt de lopende vraag, concepten, hints en schaalroute.

De kandidaat heeft 61 vaardigheden en versie **2.9.0**. `v28Variants` bevriest het
60-cohort voor **2.8.0**; oudere cohorts blijven ongewijzigd. Historische opgaven
en sessies blijven op hun eigen versie. Nieuwe 4K-inhoud kan niet als 2.8.0
worden geregenereerd. Onbekende versies blijven afgewezen. De bestaande
`bouwronde4f/v28-baseline.json` is niet herschreven.

Resultaatcontract 1.0 en de technische Rekenhuis-validator blijven ongewijzigd.
Representaties staan binnen `features`. De browserinfrastructuurwijziging staat
afzonderlijk in #458. Er zijn geen spel-, economie-, timeout-, hosting-, secret-
of handmatige publicatiewijzigingen.

## Onafhankelijke controle en grenzen

De onafhankelijke bronbeoordeling uit #348 geldt voor de ongewijzigde maker.
T5 blijft beperkt tot expliciete numerieke onderbouwing en beslissingen; geen
vrije argumentatie, instrumentbediening of onderwijsnormcertificaat. De integratie
heeft geen nieuwe tweede-agent- of menselijke docentreview gekregen; die wordt
niet gesuggereerd door de testnaam "onafhankelijk". De rekenorakels zijn wel
onafhankelijk van de maker en lezen alleen publiek aangeboden gegevens.

`integration.test.mjs` toetst de echte kern en planner: bereikbaarheid,
bevordering, terugval, hulp, verbetering, duplicaten, vervalgrenzen, hervatten,
afbreken, gemengde G1-beurten, verse G3-signalen en de echte resultaatontvanger.
`legacy-decisions.json` bevat 180 hashes uit de **ongewijzigde main**: 60 doelen,
drie prestatieprofielen, 90 eerste antwoorden per traject. Dezelfde invoer moet
alle beslissingen en de volledige learner-toestand exact behouden. Dit is een
vóórvergelijking van echte implementaties, geen zelfverzonnen normoracle.
De volledige bevroren 2.8.0-proef is toegevoegd aan de bestaande modelingang.

Gerichte browserproef: `NODE_PATH=... node bronnen/rekenlab/tests/browser-precision.cjs`.
Deze draait verplicht vanuit de eerste bestaande bedieningssuite, zonder
workflow- of timeoutwijziging. De proef is uit de mobiele keten verplaatst nadat
run 43296833237 op haar ongewijzigde tienminutenlimiet eindigde: navigatie en
4B/4C/4D waren groen, maar de aansluitende meetprecisieproef was niet afgerond.
Alle veertig meetprecisiegevallen en assertions blijven gelijk; de eerste suite
heeft hiervoor ruimte binnen haar bestaande eigen limiet. De definitieve nieuwe
workflow op deze indeling moet volledig groen zijn vóór vrijgave. Lokaal Chromium met Playwright 1.56.1: twintig gevallen, alle
tiers/vormen en 390/1280, herstel, drie hints, verbeteringen, representaties,
veldfeedback, geen paginafouten, HTTP-fouten, externe verzoeken of overloop.
Vier schaalbeelden daadwerkelijk bekeken. Lokaal WebKit geprobeerd maar niet
startbaar wegens ontbrekende systeembibliotheken; GitHub gebruikt de bestaande
Playwright 1.47.0-omgeving voor Chromium én WebKit.

Geen fysieke schermlezer-, apparaat- of leerlingvalidatie. Een toegankelijkheids-
boom en geautomatiseerde bediening zijn geen vervanging voor zulke proeven.
Volledige historische en browseracceptatie moet de echte workflow op de stabiele
kandidaat aantonen. Zie de PR voor werkelijke CI-uitkomsten; een conceptstatus of
skipped controle telt niet als vrijgave. Geen merge of activering bij NO-GO.
