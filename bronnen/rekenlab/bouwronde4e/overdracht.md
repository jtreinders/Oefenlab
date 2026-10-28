> Actuele herstelronde: zie [herstel-overdracht.md](herstel-overdracht.md) en [acceptatie.md](acceptatie.md). .001/.010 zijn als bron hersteld maar blijven buiten activering. De integratieselectie blijft acht IDs; productie blijft 52/2.7.0. Oudere bevindingen hieronder beschrijven de eerdere bronhead.

> Actuele acceptatieronde 28 oktober: lees [acceptatie.md](acceptatie.md) voor de definitieve selectie (acht GO, .001/.010 NO-GO), [voorstel-rk-m-002.md](voorstel-rk-m-002.md) voor open schatten en [integratievoorstel.md](integratievoorstel.md) voor de voorwaardelijke vervolgstap. Productiebasis: 52 actief, 2.7.0. Oudere tellingen en voorlopige adviezen hieronder zijn historisch. Vrijgavestatus en werkelijk uitgevoerde tests staan in acceptatie-overdracht.md.

> Actuele aanvulling 28 oktober: .001 heeft nu ook instrumentkeuze en conceptuele tieropbouw. .002 gebruikt referentiekeuze en situatieschattingen; open zelfstandig schatten blijft NO-GO. Er zijn 375 voorbeeldcellen. Zie de herbeoordeling in kritische-review.md en hercontrole-20261028.txt. Oudere aantallen en adviezen hieronder beschrijven de oorspronkelijke ronde.

# Overdracht 4E en voorstel integratieronde

Basis-main: e4c6416e058fae0b54fc7db55e71974ebadfdbe3, opnieuw opgehaald bij
eindcontrole op 28 oktober 2026. Alleen bronnen/rekenlab/bouwronde4e toegevoegd.
Geen productiewijziging, activering, merge of handmatige publicatie.

## Wat is opgeleverd

Elf makers met vijf tiers, deterministische API, centrale antwoordcontrole,
eigen BigInt-tekstorakel, volledige seedmatrix, bereikbaarheidstoets en 360
reproduceerbare docentvoorbeelden. Ontwerp, dekking, overlap, faseverslag,
ruwe testuitvoer en een tweede kritische review staan naast de code.
Tests lezen de openbare taak; ze kopiëren geen verwacht generatorantwoord.
Niet iedere nieuwe maker is didactisch rijp voor productie: zie de tabel.

| Kandidaat | Zelfstandige technische maker | Advies volgende inhoudelijke stap | Productie nu |
|---|---|---|---|
| rk.m.001 | GO als testbaar prototype | NO-GO integratie: tiers/afleiders verrijken | NO-GO |
| rk.m.002 | GO als testbaar prototype | NO-GO integratie: referentiekeuze en schatten verrijken | NO-GO |
| rk.m.003 | GO | GO voor afgebakende integratiebeoordeling | NO-GO |
| rk.m.004 | GO | GO voor review, eerst Meetlab-overlap beslissen | NO-GO |
| rk.m.005 | GO | GO voor review, eerst Meetlab-overlap beslissen | NO-GO |
| rk.m.006 | GO | GO voor afgebakende integratiebeoordeling | NO-GO |
| rk.m.007 | GO | GO voor review, eerst Meetlab-overlap beslissen | NO-GO |
| rk.m.010 | GO | GO voor beperkte interval/instrumentreview; breed meetbewijs NO-GO | NO-GO |
| rk.m.021 | GO | GO voor afgebakende integratiebeoordeling | NO-GO |
| rk.v.024 | GO | GO; gemengde eenheden en grens met .004 bewaken | NO-GO |
| rk.v.025 | GO | GO voor prijs per maat; geen volledig verbruiksdoel | NO-GO |

GO is een oordeel over dit conceptmateriaal, geen formele vrijgave of
leerlingacceptatie. Er is geen externe docentbeoordeling en geen leerlingproef.
De twee duidelijke NO-GO's worden niet opgenomen om een vaardigheidsaantal te
halen. .010 en de Meetlab-overlap hebben aanvullende expliciete grenzen.

## Samenloop

PR #248 is gemergd op deze basis en blijft zelfstandig. #246 is nog een open
concept met vijf procentdoelen; de voorgestelde 47/2.6.0 staan niet op main.
#261 is nog open en raakt de interface. Geen imports uit die branches en geen
branchwijzigingen daar. Open #262/#272–275 raken deze bronmap niet. De melding
over billing en gestopte CI in #246 is overgenomen als samenloopinformatie;
voor 4E is geen succesvolle GitHub-CI geclaimd en geen blokkade omzeild.

## Concreet voorstel voor de volgende ronde

1. Laat een docent de 360 voorbeelden en grenzen beoordelen. Los .001/.002
   inhoudelijk op of laat ze buiten de integratie. Beslis specifiek over de
   plaatsing naast Meetlab en de beperkte .010/.025-dekking. Doe daarna een echte
   PO-/vmbo-proef voor taal, eenheidsvelden en tierovergangen.
2. Integreer uitsluitend goedgekeurde IDs in de bestaande registry, worker en
   statische bouwroute. Geen tweede engine. Kies de nieuwe productieversie pas
   na inventarisatie van main en #246/#261 en eventuele 4D-integratie.
3. Ontwerp G2-eisen per primaire handeling, conversierichting en relevante
   dimensie. Gebruik de exported `structures` niet blind als aantal zelfstandige
   denkhandelingen. Context, tier en keuzeletter tellen niet als bewijs.
4. Behoud G1-ondersteuning zonder nieuwe algemene voorkennisblokkade. Alleen het
   eerste zelfstandige antwoord telt. Hints en verbeterpogingen geven geen nieuw
   beheersingsbewijs. G3-herhaling loopt via bestaande sessies; geen credit voor
   onderliggende decimalen, verhoudingen, procenten of andere meetdoelen.
5. Test echte worker-/sessievragen, hervatten, exportcontract 1.0 en Rekenhuis
   met alle nieuwe IDs. Bewaar iedere historische versie/cohort/seed en alle oude
   saves. Gebruik de bestaande belonings- en ontdubbelroute; maak geen nieuwe
   beloningsautoriteit. Controleer dubbele export en eerste beheersingsbonus.
6. Verifieer op mobiel 375/390/430 px en in Chromium/WebKit de vaste eenheden,
   lange maten, superscripts, keuzeopties, toetsenbord en foutfeedback. Deze
   makers hebben alleen getal- en keuzeantwoorden, dus geen nieuwe meer-veldinvoer
   nodig. Als later uur/minuutvelden worden toegevoegd, test dan labelvolgorde,
   focus en gezamenlijke controle; dat werk is in deze ronde niet uitgevoerd.

## Verwachte gevolgen

Nu: exact nul extra actieve vaardigheden, dezelfde productieversie 2.5.0 en
hetzelfde contract 1.0. Historische sessies, voortgang, leerlinginterface en
Rekenhuis zijn bytegelijk gebleven omdat site/ niet is gewijzigd.

Als later alle elf worden goedgekeurd: theoretisch 42 + 11 = 53 op deze basis,
of 47 + 11 = 58 als #246 eerst wordt geïntegreerd. Met de twee huidige NO-GO's
buiten selectie: maximaal negen kandidaten (51 respectievelijk 56), nog vóór
besluiten over overlap en beperkte constructdekking. Dit zijn scenario's,
geen beloofde volgende aantallen. Andere integraties kunnen de basis veranderen.

Een nieuwe productiegeneratorversie/cohort is nodig voor werkelijk nieuwe
sessies. Vanaf deze main is 2.6.0 rekenkundig de volgende minor maar #246 claimt
die al: na die integratie ligt een volgende vrije minor voor de hand. Leg geen
versienummer vast en herschrijf geen bestaande ondersteunde generator.
Ontwerpversie 0.1.0 uit deze map mag nooit een productiesave worden.

De leerlinginterface moet de vaste antwoordeenheid direct naast het veld tonen,
interpretatievragen als keuzes tonen en hints pas op verzoek vrijgeven.
Nieuwe bewijsregels en eventuele labels in Rekenhuis horen bij integratie,
met volledige regressie; hier is geen Rekenhuis-productcode gewijzigd.

## Aanvulling 28 oktober: voorbereiding volgende acceptatie

Lees de herbeoordeling onderaan kritische-review.md als actuele status van
.001/.002; eerdere tabellen hierboven zijn de historische beoordeling.
.001 is verrijkt voor didactische acceptatie. .002 heeft nu referentiekeuze en
situatieschattingen zonder expliciete schaalfactor, maar blijft NO-GO voor
brede productie-integratie zolang open schatantwoorden en verantwoording niet
eerlijk beoordeeld worden. Deze ronde kiest bewust geen productieversie.

Er zijn nu 375 voorbeeldcellen door de derde .001-variant. De volledige matrix
gebruikt 625 seeds per cel: 234.375 controles, geen unieke-opgavenaantal.
Zie hercontrole-20261028.txt voor werkelijke aantallen en uitslagen.
Alle wijzigingen blijven in deze bronmap; de overige negen makers, site/,
sessiearchitectuur, historische versies, registry en Rekenhuis zijn ongewijzigd.
PR #276 blijft concept; geen productieactivatie, merge of handmatige publicatie.

## Afhankelijkheden na integratie 4C

PR #261 en #246 zijn op 28 oktober na daadwerkelijk groene CI gemergd;
main 16611a9 heeft 47 actieve vaardigheden en generator 2.6.0.
De afzonderlijke integratie-PR #279 voor 4D heeft lokaal 52 doelen en 2.7.0
getest en wacht bij deze overdracht op de definitieve verplichte CI.
Behandel 2.7.0 daarom als gereserveerd voor 4D; kies voor 4E pas een versie
na controle van actuele main en nieuwe compatibiliteitsfixtures.
Dit verandert geen 4E-acceptatieadvies: .001 klaar voor didactische herbeoordeling,
.002 nog NO-GO voor breed zelfstandig open schatten, overige negen met de
beperkingen uit kritische-review.md. Elf kandidaten blijven buiten productie.
De bestaande 7/7 brontests en 234.375 matrixcontroles zijn uitgevoerd vóór deze
zuiver documentaire aanvulling; geen maker, voorbeeld of productcode gewijzigd.

Nacontrole: #279 is inmiddels na groene CI 40699719880 (Rekenlab) en
40699719890 (Controle en zip) gemergd als befe8cdc32ac7af1b435ec9d89b5a1da0c262f9a.
Main is na ophalen bytegelijk aan de geteste Rekenlab-bronnen: 52 actief,
2.7.0, historisch 2.6.0-cohort 47 en rk.v.008 inactief. Daarmee is 2.7.0
bezet; 4E moet bij eventuele integratie eerst dit 52-doelen-cohort bevriezen.
De livepublicatie liep tijdens de afzonderlijke controle nog op 2.5.0.
