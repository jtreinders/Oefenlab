# 4L — integratie van de acht 4J-makers

Kandidaat 2.10.0 voegt rk.g.012, .014, .022, .023, .026, .033, .034 en .035
toe aan de 61 vrijgegeven vaardigheden. De PR en de daadwerkelijk geslaagde
Actions-run op de definitieve kandidaat bepalen de productieacceptatie.
Deze documentatie of bron-GO alleen activeert geen vrijgave. Geen publicatie.

De uitgangspositie is ongewijzigde main `e8260b89351a885b144febc88e274deceda861b7`.
Er was geen overlappende 4L-branch of open Rekenlab-integratie-PR. #418 blijft
historisch. #416, #417, #419 en #456 zijn gelezen; hun bron- en integratiegrenzen
blijven onderscheiden. Alle 61 bestaande definities en policies staan afzonderlijk
bevroren in `registry-290.json`. `v29-baseline.json` bevat 357.500 vraagmodellen
als exact vergelijkingshash en 61 echte opgeslagen sessies. De vastlegscripts
lezen uitsluitend de vastgezette ongewijzigde main, overschrijven geen fixture en
hebben vóór runtimewijzigingen de 2.9.0-vraagmodellen/sessies vastgelegd.
De oudere 2.8.0- en eerdere fixtures blijven ongewijzigd.

`v29Variants` sluit het historische cohort af. Elke oude generatorversie weigert
de nieuwe IDs; herstel valideert ook een selectie zonder actieve vraag tegen
haar eigen versie. Geen legacy-ID wordt hernoemd en geen historische beheersing
wordt overgezet naar nieuwe IDs. `registratie.json` beschrijft de kandidaat.

## Centrale antwoorden en bronbouw

De centrale corrector heeft één nieuw `composite`-omhulsel: het roept dezelfde
corrector aan voor ieder antwoorddeel. Bestaande numerieke `sequence`-antwoorden
blijven exact waardegericht. Alleen rk.g.026 gebruikt samengestelde delen met
voorgeschreven noemer of een vereenvoudigde niet-negatieve echte rest. Het teken
staat apart en geldt voor gehelen plus rest. Nulrest vereist 0/1. Leeg, ongeldige
invoer en elk fout verplicht veld maken de hele opgave fout. Alle andere makers
gebruiken de bestaande sequence-route; ja/nee wordt expliciet 1/0 gecodeerd.

De ongewijzigde canonieke 4J-maker wordt via de bestaande bouw gedistribueerd.
De façade gebruikt de maker-RNG en rationale kern; er is geen tweede corrector
of nieuwe generatorbouwronde. `acceptatiematrix.json` koppelt alle 40 tiercellen
met beide vormen aan #419-bronhashes, aangesloten maker en nieuwe bewijsreview.
De vijf tiers, twee vormen, drie hints en veldfeedback blijven behouden. Het
bestaande gelabelde invoerformulier bewaart concepten, ook bij wisselende aantallen
velden. Eerste antwoord, hulp en verbeterpogingen blijven gescheiden.

## Beheersingsbewijs en inhoudelijke tegencontrole

`bewijsreview.json` bevat de onafhankelijke review van de **nieuwe** regels,
met handeling, signaal en claimgrens per vaardigheid/tier. Dit is afzonderlijk van
#419 en van technische productieacceptatie. De reviewer vond drie tegenvoorbeelden:
ontbrekend coprime-bewijs bij ggd/kgv, vóór G3 uitgegeven vragen die op antwoordtijd
vers leken, en verwisselde breukproductfactoren die als twee inhouden telden.
Alle drie zijn hersteld en hebben gerichte regressies. De delingsvolgorde blijft
inhoudelijk gericht; de factorvolgorde van .034 wordt alleen in de façade genormaliseerd.

De bestaande opt-in signaalarchitectuur bewaart cumulatieve handelingen los van
recente prestatie op de actuele tier. Niet alle vormen leveren extra bewijs:
.012 T1 heeft maar één plaatswaardedeel, .014 heeft een uit de vraag afleidbare
terugcontrole en .033 geeft het herhaalmodel ook in de litersituatie al. Die
vormen worden niet als aparte zelfstandige strategie geteld. Wel onderscheiden
we de gevraagde deelproducten, delergroepen, beide ggd/kgv-richtingen en coprime,
beide breukomzettingen, nulrest, vereenvoudiging, teken, nulherhaling, oorspronkelijke
productcomponenten en omkeerfactor plus quotiënt. Gegeven structuur bewijst geen
zelfgekozen aanpak, verkortstrategie of vrij modelbegrip. Geen extra credit in
v.006/v.008 of andere oude doelen.

Twee verschillende inhouden per signaal binnen zeven dagen zijn een begrensde
spreidingscontrole. Fouten trekken betrokken signalen in; hints en verbeteringen
geven geen zelfstandig eerste bewijs. Lager bewijs blijft bewaard maar vervangt
geen hogere prestatie. Eén van vier eigen beurten kan ontbrekende signalen op
hun uitgiftetier aanvullen; G1-routes en drie gewone doelbeurten blijven bereikbaar.
G3 vraagt alle vereiste signalen opnieuw plus bestaande referentietierprestaties.
Alleen de nieuwe policies vragen hiervoor expliciet juiste review-ID en uitgifte
vanaf de controle-start. Ontbrekende oude metadata leveren geen fictief bewijs.
De bestaande 61 policies, inclusief Meetprecisie, blijven ongewijzigd.

## Acceptatie en grenzen

De modelingang behoudt alle bestaande imports en voegt de contract- en
integratieproeven toe. Onafhankelijke antwoorden gebruiken uitsluitend zichtbare
opgaven/veldlabels uit het #419-orakel. Elke verplichte component wordt afzonderlijk
fout, leeg en ongeldig gemaakt. De echte plannerproeven dekken beheersing,
terugval, verval, verse G3, gemengde selectie, afbreken, hervatten en één historisch
eerste-beheersingsfeit. De ongewijzigde resultaatontvanger wordt als regressie gebruikt.

`browser-arithmetic.cjs` draait verplicht verdeeld over twee bestaande suites:
de eerste vier doelen (.012/.014/.022/.026) in de bedieningssuite, de overige
vier (.023/.033/.034/.035) in de antwoordsuite. Samen zijn dit alle 320 gevallen (acht vaardigheden × vijf tiers × twee vormen × twee schermmaten ×
twee engines). Elke cel gebruikt de echte UI, worker en opslag; verwacht antwoord
uit zichtbaar orakel. Noemer/vereenvoudiging, toetsenbord-Enter, concepten/herladen,
veldfeedback, drie hints, verbetering met behoud eerste antwoord, voortgang en
horizontale overloop worden gecontroleerd. De oorspronkelijke suites blijven staan.
Workflows, time-outs, secrets, publicatie-instellingen, Rekenhuis en resultaatcontract
1.0 zijn niet gewijzigd. De definitieve run moet alle verplichte model-, historie-,
bouw- en browserstappen uitvoeren; skipped geldt niet als groen.

Lokaal is Chromium beschikbaar; WebKit-installatie mist systeembibliotheken en de
omgeving verleent geen rootinstallatie. De volledige bestaande Actions-route op
Ubuntu 24.04 levert het vereiste Chromium- en WebKit-bewijs. Geen fysieke Safari-,
schermlezer-, docent- of leerlingvalidatie geclaimd. Praktijkvalidatie is volgens
AGENTS.md geen zelfstandige mergeblokkade; zij blijft een vervolgstap.

De eerdere run 43731519290 bewees alle 320 4J-browsergevallen, maar de laatste
suite bereikte daarna haar tienminutengrens tijdens de bestaande verhoudingstests.
Daarom zijn uitsluitend de nieuwe gevallen verdeeld over twee bestaande suites.
Geen geval of assertion is weggelaten en geen workflow of timeout gewijzigd.
De definitieve run op de actuele branch moet beide delen en alle oude suites
volledig afronden voordat de productie-PR mag worden gemergd.

Run 43757381235 bevestigde opnieuw de volledige modellen en bouw; de eerste
suite overschreed daarna haar limiet na geslaagde bestaande gevallen en Meetprecisie.
Meetprecisie en het eerste 4J-deel draaien daarom parallel met eigen contexts
en opslag. Alle oude en nieuwe assertions blijven verplicht; de suites en hun
time-outs blijven ongewijzigd.

De gecombineerde uitvoering in run 43758999696 toonde concurrentie tussen de
WebKit-campagnes: het 4J-basisdeel slaagde volledig, maar Meetprecisie was nog
niet afgerond bij de suitegrens. In de huidige indeling start Meetprecisie
tijdens de bestaande schermproeven; de drie schermmaten gebruiken eigen contexts.
Meetprecisie rondt verplicht af vóór het 4J-basisdeel. Alle schermgevallen, beide
engines en de oorspronkelijke assertions blijven behouden.

De testservers voor de bedienings- en antwoordsuite gebruiken HTTP/1.1 om
verbindingen bij de vele module-/workerimports te hergebruiken. Dezelfde Python-
server serveert dezelfde statische bestanden en MIME-types; er is geen extra
cache of aangepaste antwoordinhoud. De oorspronkelijke browserassertions
blijven intact. Hosting en publicatie-instellingen zijn niet gewijzigd.
