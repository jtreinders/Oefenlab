# 4K — integratie van meetprecisie: productie-NO-GO

**Vrijgavestatus 12 november 2026:** concept-PR [#456](https://github.com/jtreinders/Oefenlab/pull/456)
blijft open, niet Ready, niet gemergd en niet geactiveerd. Main blijft 60 / 2.8.0.
De kandidaat bevat 61 / 2.9.0, maar die versie is niet vrijgegeven.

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

De opdracht verbiedt workflowwijzigingen. Daarom geen runner-/Playwright-
wijziging, geen timeoutverhoging, geen merge en geen handmatige publicatie.
Een afzonderlijk toegestaan herstel van de browserinfrastructuur en daarna een
werkelijk groene volledige bestaande workflow zijn nodig vóór vrijgave.
De 4J-planning is voorbereid, maar de volgende integratie kan nog niet op een
vrijgegeven 4K-basis starten. De laatste documentatieaanvulling verandert geen
code van de geteste kandidaat.

Kandidaat vanaf main `7cb40347071de158d399756fd01ffe659860c83f`.
De inhoudelijk vrijgegeven maker en schaalrenderer uit #348 zijn ongewijzigd.
`runtime.mjs` neemt de sequence-adapter van #418 over; de oude ongeactiveerde
prototypecorrector en poort worden niet als tweede productieroute meegenomen.
De oorspronkelijke #418 blijft als historische concept-PR bestaan.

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
Representaties staan binnen `features`. Er zijn geen spel-, economie-, workflow-,
timeout-, hosting-, secret- of handmatige publicatiewijzigingen.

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
Deze draait ook vanuit de bestaande mobiele browsermatrix, zonder workflow- of
timeoutwijziging. Lokaal Chromium met Playwright 1.56.1: twintig gevallen, alle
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
