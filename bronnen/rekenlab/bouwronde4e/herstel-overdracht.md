# 4E: herstelronde en vrijgavepoorten

Uitgangspunt gecontroleerd op main `c280fa2`: **52 actief, generator 2.7.0**.
AGENTS.md, de volledige ontwerpmatrix, PR #276, de 4C-/4D-overdrachten,
opslag-/browsertests, acht historische fixtures en resultaatcontract 1.0 zijn
gelezen. PR #277 blijft een afzonderlijke boomkandidaat; de branch is niet
gewijzigd. Tijdens de hercontrole is ook #283 (Weerlab A3) geïnventariseerd;
die branch is niet gewijzigd. Main bevat inmiddels #272: de automatische nachtpublicatie staat
uitgeschakeld. Geen workflow, hosting, secret of publicatie aangepast.

Main is tijdens uitvoering bijgewerkt naar `8e16b86` (#282). Die wijziging is
uitsluitend Weerlab-ontwerpdocumentatie; alle geteste Rekenlab-/Rekenhuis-code
is bytegelijk aan c280fa2. Beide werkbranches zijn zonder conflict bijgewerkt.

## Inhoudelijk afgerond

- `.001`: geen arbitraire “handigste” eenheid. Iedere eenheidsvraag heeft één
  expliciete rapportage-afspraak. Bij instrumenten zijn bereik, resolutie,
  meetdoel en directe grootheidsaflezing begrensd. Alle vijf tiers, alle drie
  grootheden en alle antwoordopties zijn afzonderlijk beoordeeld en getoetst.
- `.010`: T4 combineert halve afrondstap met instrumentfout, of leidt resolutie
  af uit de toegestane afrondfout. T5 bepaalt verschilintervallen en zekerheid,
  of combineert twee afrondfouten bij instrumentkeuze voor twee meetwaarden.
  Onafhankelijke ankers omvatten ook overlap, nulgrenzen en te kleine bereiken.
- Alle elf makers gecontroleerd. De selectie blijft uitsluitend `.m.003`–`.007`,
  `.m.021`, `.v.024` en `.v.025`. `.025` heet inhoudelijk “Prijzen per maat”.
  `.001` en `.010` zijn alleen als afgebakende bron hersteld en blijven buiten
  de integratie; activering vraagt een afzonderlijke latere acceptatieronde.
  `.002` blijft buiten productie en `.v.008` blijft inactief.
- 375 voorbeelden en de dekkingsmatrix zijn opnieuw onafhankelijk gecontroleerd.
  De historische tegenvoorbeelden zijn bewaard. Geen docent-/leerlingproef
  of formele niveauvalidatie geclaimd.

## Werkelijk uitgevoerde regressies

Ruwe logs en procesuitgangen staan in `herstel-resultaten/`.

| Controle | Werkelijke uitslag |
|---|---|
| Volledige 4E-matrix plus onafhankelijke didactische hersteltests | 11/11; 375 × 625 = 234.375 matrixcontroles; geen skips |
| Rekenlab-modelingang plus alle Rekenhuis-modelmodules | 371/371; geen skips |
| Zelfstandige 4A/4B/4C/4D-bronregressies | 397/397; geen skips |
| Samengestelde mobiele ingang | Definitief exit 0 in 588,29 s, inclusief alle childtaken |
| Aanvullende historische browserproef | 120 gevallen, 24 oude sessies tot tien afgerond; negen versies, beide engines en alle vijf breedtes; exit 0 |
| Rekenhuis 5A, 5B, 5C, permanente bonus, 5G | Alle vijf volledig exit 0 |
| Repositorycontrole | 114 HTML-bestanden, alles in orde |
| Bron-/browserbouw Rekenlab en browserbouw Rekenhuis | 47 / 65 / 39 bestanden gelijk |
| Algemene Rekenlab-browser | Exit 0: 407 + 60 gevallen; 683 seconden onder belasting |
| Taal/antwoordvormen plus 4A | Exit 0: 80 + 320 gevallen, beide engines |
| Decimalen | Exit 0: 704 gevallen en 16 volledige reeksen; beide engines |

De mobiele proef is daadwerkelijk uitgevoerd met Chromium en WebKit op
375, 390, 430, 768 en 1280 px. De bestaande basisloop miste 768; die breedte is
toegevoegd met alle bestaande assertions. De samengestelde ingang behield de
antwoordtoestanden, gedeelde navigatie en de volledige 4B/4C/4D-matrices.
Gecontroleerd: tien opgaven, goed/fout, Volgende, verbeterd antwoord, hint,
eerste bewijs, verbeterpogingen, historische sessies, herladen, geblokkeerde
en beschadigde opslag, muntontvangst, dubbele ontvangst, vertrekbeveiliging,
Tab/Enter en focus. Er is geen child vroegtijdig afgebroken of achteraf groen
verklaard op grond van losse herhalingen.

De eerste volledige run slaagt onder gelijktijdige belasting in ongeveer
887 seconden. Een zelfstandige herhaling slaagt functioneel in 603,23 seconden,
net buiten de bestaande grens. Beide volledige logs blijven bewaard.

De definitieve volledige ingang slaagt in **588,29 seconden** (monotone
procesmeting, exit 0), binnen de bestaande 600 seconden. Alle oorspronkelijke
assertions zijn ongewijzigd. De onafhankelijke antwoordtoestandproef op 8116
start nu tegelijk met de basisproef op 8099; beide gebruiken eigen contexts en
browsers. De uitkomst wordt verplicht afgewacht en fouten worden doorgegeven;
ook bij een basisfout wordt de gestarte proef eerst afgewacht. Daarna blijven
de overige suites maximaal twee tegelijk draaien. Geen case, engine, assertion,
wachtrichtlijn of workflowlimiet verwijderd. Geen andere zware test-suite liep
tijdens deze meting. De ontvangen omgevingsstatuswijziging heeft de processen
niet afgebroken; hun volledige uitgang en tijdmeting zijn gecontroleerd.

## Historisch bewijs vóór enige integratie

`baseline-270.mjs --capture` haalt productiecode uit de vastgelegde main-commit,
weigert overschrijven en schrijft `v27-baseline.json`. Geen nieuwe versie gekozen.

- 307.500 volledige 2.7.0-vraagmodellen, vijf tiers, alle varianten, 500 seeds.
- 52 echte opgeslagen sessies, inclusief hint en pending vraag.
- Vraagmodelhash: `3968e0aede9fa78e8727726ca5b3c0a46e8275bca3496bf3cdfc7a2d7a8afc88`.
- Afzonderlijke herkomstcontrole uit git archive reconstrueert dezelfde bytes.
- `controleer-270.mjs` controleert de actuele runtime en hervat alle 52 saves
  tot tien antwoorden, met herstel na elk antwoord en geldig contract 1.0.
- De acht bestaande fixturebestanden zijn bytegelijk; hashes zijn vastgelegd.
  Bestaande G1/G2/G3, eerste antwoorden, beheersing en Rekenhuis-bonnen worden
  daarnaast door de 371 modeltests gecontroleerd.

De eerste baselinepoging faalde door de sandbox bij spawnSync git; die log is
bewaard. De geslaagde vastlegging en verificaties zijn afzonderlijk geregistreerd.
Geen fixture vernieuwd, geen leerlingvoortgang herschreven.

De aanvullende browser-historie.cjs opent twaalf onafhankelijke fixturegevallen:
de drie originele oude opslagvormen en negen versiecohorten van 1.0.0 tot
2.7.0. Op elke breedte/engine worden antwoorden, Volgende, versiebehoud en
herladen gecontroleerd. Op 390 px worden alle twaalf oude sessies in beide
engines tot tien antwoorden afgerond. Deze gerichte UI-proef gebruikt de
bevroren a.mul/a.divide-sessies; volledige historische vraagvormen en
rekeninhoud worden door de onafhankelijke model-/fixturematrix gedekt.

De eerste eigen historieproef vergeleek de private generatortekst met de UI.
De bestaande openbare taalpresentatie verbetert bijvoorbeeld “1 dienbladen”
naar “1 dienblad”, terwijl het historische privémodel ongewijzigd blijft.
De proef vergelijkt nu strikt met het bestaande publicQuestion-contract.
De mislukte poging en de werkelijk geslaagde volledige herhaling zijn apart
bewaard; geen productcode of historische verwachte tekst is aangepast.

## Werkelijke browseromgeving

Debian 13, Node 24.19.0, Python 3.12, Playwright 1.62.1;
Chromium 154.0.8037.57 via `/usr/bin/chromium` voor zowel REKENLAB_BROWSER als
REKENHUIS_BROWSER. WebKit 26.5/v2336 is werkelijk gestart uit
`/workspace/.oefenlab-browsers`. Alleen ontbrekende bibliotheken zijn lokaal
uitgepakt; geen systeeminstallatie. PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1
slaat de systeemindexcontrole over, geen engine of assertion. Startfouten en
installatielogs blijven beschikbaar; geen fysieke iPhone/Safari/schermlezerproef.

De screenshots in herstel-resultaten/beelden tonen de huidige
Rekenhuis-koppeling op 390/768/1280 px en de bestaande mobiele restinvoer. De door de test overschreven historische
beelden zijn teruggezet naar hun oorspronkelijke Git-bytes. Dit zijn nog
geen screenshots van nieuwe geïntegreerde meetvaardigheden.

## Poorten en volgende uitvoerbare stap

1. **Afgerond:** Rekenhuis-herstel-PR #284, gemergd via a439e1c. Alle bestaande
   assertions behouden, volledige ingang en 30 opslagproeven groen. Beide
   vereiste CI-runs werkelijk success (40756681537 en 40756681553). Main en
   relevante bestanden na merge geverifieerd. Bronbranch zonder conflict
   bijgewerkt; productiebestanden blijven bytegelijk.
2. **Afgerond:** alle algemene browseringangen en de volledige mobiele ingang
   zijn werkelijk groen; de definitieve mobiele tijd is 588,29 s. De aanvullende
   historische browserproef is ook volledig exit 0 (120 gevallen, 24 afrondingen).
3. Daarna de definitieve bronhead pushen en bestaande vereiste CI werkelijk
   laten uitvoeren. Geen skipped check als groen tellen. Actuele main/diff en
   open PR's opnieuw controleren vóór enige merge.
4. Pas na succesvolle bronmerge een nieuwe integratiebranch vanaf actuele main
   voor exact de acht geselecteerde IDs. Bestaande engine, planner, corrector,
   hints en beheersingsregistratie gebruiken; geen tweede engine.
5. Na integratie oude en nieuwe vragen/sessies, ontdubbelde inhoudscredit,
   eerste-antwoordbewijs en Rekenhuis-ontvangst onafhankelijk controleren.
   Pas na werkelijk groene controles een nieuwe generatorversie kiezen.
6. Nieuwe mobiele velden met vaste eenheden, alle tiers/antwoordvormen en echte
   reeksen/overdracht in beide engines plus screenshots zijn daarna verplicht.

Tot die poorten gesloten zijn: **NO-GO voor productieactivering en integratiemerge**.
Een integratiebranch vóór de bronmerge is uitdrukkelijk niet toegestaan en is
hier niet aangemaakt. Het bestaande integratievoorstel blijft het concrete
ontwerp voor de volgende stap. Er is geen handmatige publicatie gestart.
