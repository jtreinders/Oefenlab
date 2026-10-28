> Actuele herstelronde: zie [herstel-overdracht.md](herstel-overdracht.md) en [acceptatie.md](acceptatie.md). .001/.010 zijn als bron hersteld maar blijven buiten activering. De integratieselectie blijft acht IDs; productie blijft 52/2.7.0. Oudere bevindingen hieronder beschrijven de eerdere bronhead.

> Actuele acceptatieronde 28 oktober: lees [acceptatie.md](acceptatie.md) voor de definitieve selectie (acht GO, .001/.010 NO-GO), [voorstel-rk-m-002.md](voorstel-rk-m-002.md) voor open schatten en [integratievoorstel.md](integratievoorstel.md) voor de voorwaardelijke vervolgstap. Productiebasis: 52 actief, 2.7.0. Oudere tellingen en voorlopige adviezen hieronder zijn historisch. Vrijgavestatus en werkelijk uitgevoerde tests staan in acceptatie-overdracht.md.

> Actuele aanvulling 28 oktober: .001 heeft nu ook instrumentkeuze en conceptuele tieropbouw. .002 gebruikt referentiekeuze en situatieschattingen; open zelfstandig schatten blijft NO-GO. Er zijn 375 voorbeeldcellen. Zie de herbeoordeling in kritische-review.md en hercontrole-20261028.txt. Oudere aantallen en adviezen hieronder beschrijven de oorspronkelijke ronde.

# Faseverslag 4E

## Fase 1 — 28 oktober 2026

Basis en opnieuw opgehaalde main: e4c6416e058fae0b54fc7db55e71974ebadfdbe3.
AGENTS.md volledig gelezen. Eigen branch codex/rekenlab-bouwronde4e.
Actieve registry daadwerkelijk geïmporteerd: 42 IDs; versions.mjs: 2.5.0.
De oudere bron-LEESMIJ met 40 is achterhaald. Geen actieve rk.m.-IDs.

Gelezen: ontwerpbank vaardigheden.json (design-2026-10-21), matrix.md,
fase37-vaardighedenmatrix.csv, 4A-LEESMIJ/integratieoverdracht,
4B-overdracht/runtime/gemeenschappelijk, 4C-LEESMIJ/index/makers,
4D-overdracht, rationale kern, random, check, skills, generatorfaçade,
G2-kalibratie en G3-overdracht, modelverzamelaar en browseringangen.

GitHub: #248 gemergd en aanwezig op main (zelfstandige procentveranderingen).
#246 open draft, head dc60ab49; 47 doelen/2.6.0 zijn een voorstel,
geen huidige productie. Conflicten gemeld en CI volgens PR geblokkeerd door
billing. Dit is een melding uit die PR, geen eigen uitgevoerde CI.
#261 open, head e677872b; antwoordknoppen/somweergave, raakt site/.
Verder open #262 en #272–275 (weer, publicatie, scheikunde): geen gedeelde 4E-bron.
Geen van deze branches gewijzigd. Git-fetch werkt met expliciete netwerktoegang.

### Inventaris en overlap

- Alle 42 actieve IDs staan in skills.mjs. Geen zelfstandig meet-/omrekendoel.
- rk.g.042: factor 10/100/1000 zonder dimensie. Nodige rekenstap,
  geen bewijs voor metrische relaties, kwadraten, kubussen of tijd.
- rk.g.036–043: decimalen, afronden, exact rekenen; maten als verpakking
  leveren geen afzonderlijk meetbewijs. rk.g.005/c.read: lijn/tabel aflezen,
  geen fysiek instrumentbewijs.
- a.context/a.remainder en b.quantity: contextbewerkingen, verpakkingen en
  breukdelen, ook continue maten. Niet opnieuw als meetvaardigheid tellen.
- rk.v.001–005/.007: referentiegrootheid, tabellen, eenheidswaarde en evenredigheid;
  vooral .004 bevat prijs/recept/afstand-per-tijd. Nieuwe samengestelde doelen
  moeten gemengde eenheden vereisen en krijgen geen tweede credit voor .004.
- 4C/.009–013 en 4D/.014–018: percentages, maten zijn context. Geen meetbewijs.
- Scheikunde Meetlab: instrumentaflezen, volume, massa en dichtheid;
  Massalab: massa en behoud. 4E simuleert geen fysieke meetbediening,
  meniscus, dichtheid of massabehoud en claimt daarvoor geen bewijs.
- Ontwerpbank .008/.009/.011–020/.022–042 blijven buiten selectie:
  aflezen/temperatuur/meetkunde/kalender/geld zijn eigen constructen.
  Meer stappen alleen is geen officiële extra vaardigheid.

G1: taakgerichte voorkennis, geen nieuwe algemene blokkades. G2: inhoud én
structuren, geen context- of tiercredit. G3: zelfstandige herhaling; hints en
verbetering veranderen eerste feiten niet. Alleen primair ID in evidenceSkills.
Resultaatcontract 1.0 en Rekenhuis-ontdubbeling blijven ongewijzigd.

## Fase 2 — selectie vastgelegd vóór bouw

Elf kandidaten: rk.m.001–007, rk.m.010, rk.m.021, rk.v.024 en rk.v.025.
Het bestaande bank-ID blijft leidend. Meerstapsomrekeningen zitten in gemengde
maten en toepassingsstructuren, geen kunstmatige twaalfde kandidaat.
.001 kiest grootheid/eenheid; .002 schat vanuit referenties; .003–007 rekenen
exact om; .010 beoordeelt precisie; .021 gebruikt tijdrelaties; .024/.025
verbinden expliciete referenties met noodzakelijke eenheidsomzetting.
Zie didactisch-ontwerp.md en de uiteindelijke dekkings- en overlapmatrix.

## Fase 3 — makers en contract

Elf zelfstandige makers en façade gebouwd. Vijf tiers, twee of drie varianten,
expliciete vaste antwoordeenheid, drie hints, uitleg en foutfeedback. Centrale
check blijft scorer, rationale kern en RNG blijven gedeeld. Publieke modellen
geven geen privémodel of vroege hints. Tijd gebruikt 60 en expliciete volgende
dag; kwadratische en kubieke maatfactoren zijn apart; tarieven noemen per 1
referentiemaat. Geen productieadapter of engine gebouwd.

## Fase 4 — onafhankelijk pakket

Eigen BigInt-orakel leest zichtbare tekst/opties. Eerst handankers gecontroleerd,
inclusief hectare, m²/cm², m³/l, uur/min, middernacht, m/s en euro/kg.
Tijdens ontwikkeling een fout in het orakel zelf hersteld: ha is 10000 m²,
niet 100 m². Seedmatrix, foute opties, notatie-equivalenten, vaste eenheden,
factorfouten, afronding en automatische bereikbaarheid toegevoegd. Testuitvoer
staat in testresultaten.txt; definitieve run volgt na kritische review.

## Fase 5 — materiaal voor docentreview

360 voorbeelden geproduceerd en onafhankelijk nagerekend, één per combinatie
van ID/tier/variant/inhoudsdimensie. Alle prompts, juiste antwoorden, strategie,
drie hints en typische foutfeedback opgenomen. Afleiders en tieropbouw zijn
kritisch beoordeeld. .001/.002 niet stilzwijgend vrijgegeven; twijfel en NO-GO
staan in ontwerp/review. Geen externe docent- of leerlingproef uitgevoerd.

## Fase 6 — bestaande regressie

Bestaande Rekenlab-modelverzamelaar: 255/255 groen. Rekenhuis: 82/82 groen.
Repositorycontrole: alles in orde. Browserdistributie 50 en bronbouw 32 bestanden
in orde met --check; niets herbouwd of gewijzigd. Hints, eerste feiten,
historische generatoren/saves, G1/G2/G3 en contract 1.0 vallen onder de bestaande
suites. Browserproeven draaien uitsluitend tegen bestaande productieapp.

## Fase 7 — opleverdocumenten

LEESMIJ, didactisch ontwerp, dekking, overlap, orakel/tests, 360 voorbeelden,
testverslag, overdracht en GO/NO-GO per kandidaat zijn aanwezig. Nu nul actieve
toevoegingen; latere aantallen, versie/cohort, oude sessies, vaste eenheidsvelden,
meer-veldinvoer, bewijsbeleid en Rekenhuis zijn expliciet als integratiewerk
beschreven. .001/.002 blijven NO-GO voor integratie; andere kandidaten hebben
afgebakende reviewadviezen en geen productie-GO.

## Fase 8 — kritische eindcontrole

Tweede reviewpass uitgevoerd; zie kritische-review.md. Onder meer lage
maattiers, concrete tussenstappen, centen, tijdsrichtingen en realistische
fietssnelheden hersteld. Alle 225.000 definitieve 4E-vragen groen, 7 tests.
360 voorbeelden hermaakt en nagekeken. 355 extra bronregressies groen.
Bestaande basisbrowser: 407 + 60 gevallen groen. Mobiele Chromium-keten volledig
geslaagd inclusief negen navigatiebreedtes, opslag/vertrek/ontvangst en 80
4B-gevallen. Eerste browserpoging stopte door ontbrekende standaard Chromium;
met de bestaande expliciete systeem-browseropties herhaald, niets verzwakt.
WebKit niet geïnstalleerd/niet getest. Geen browserclaim over de nieuwe makers.

Main en open PR's opnieuw gecontroleerd; main nog e4c6416 en geen nieuwe
Rekenlab-PR naast #246/#261. Alleen eigen map gewijzigd. Laatste herhaling op de
oplevercommit gebruikt dezelfde volledige 4E-suite en relevante regressies;
uitvoer van die herhaling wordt in de concept-PR verantwoord. Geen merge of
activering. Open didactische punten zijn benoemd, niet als voltooid gemarkeerd.
