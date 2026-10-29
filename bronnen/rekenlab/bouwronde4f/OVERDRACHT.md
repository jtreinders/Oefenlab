# Rekenlab 4F — kandidaatacceptatie en zelfstandig schatten

## Resultaat

**60 actieve vaardigheden / generator 2.8.0 blijft behouden.**
[Definitieve didactische acceptatie](acceptatie.md): rk.m.001 en rk.m.010 zijn
NO-GO voor activering. Er is geen nieuwe productieversie gekozen en geen
kandidaat toegevoegd om een aantal te halen.

- **.001:** alle 45 cellen en alle opties beoordeeld. De expliciete
  rapportage-afspraak voorkomt onterechte afkeuring van een andere bruikbare
  eenheid. Instrumentgeschiktheid blijft onvoldoende bepaald: bijvoorbeeld
  “precies” vullen met een watermeter zonder resolutie en een paperclip op
  een precisiebalans zonder bereik. Hogere vragen vereisen bovendien niet
  consequent nieuwe handelingen. De beoordeling geeft per situatie de blokkade.
- **.010:** alle 30 cellen en alle opties onafhankelijk nagerekend. Geen gevonden
  rekenfout in het expliciete afrond-/foutgrensmodel. T4/T5 vragen wel extra
  handelingen, maar T1/T2/T3 zijn na schaalnormalisatie dezelfde taak. Dat is
  onvoldoende bewijs voor de gevraagde vijf oplopende complexiteitsniveaus.
- **.002:** [afzonderlijk contract en werkend prototype](../schatten-prototype/LEESMIJ.md)
  met eigen getal, eenheid, referentiemaat en toelichting; exacte taakgebonden
  banden en meerdere verdedigbare antwoorden. Onderbouwing gaat naar
  docentreview; geen automatische tekstscore, beheersing of munten. Inactief,
  uitsluitend in bronnen/, geen wijziging van de centrale corrector.

PR [#289](https://github.com/jtreinders/Oefenlab/pull/289) is gemergd als
`b6742b0abf2ce1763b7f4723dd3275e190a70530`. Geteste head
`3d4a13378ef41a38197ed01807738fcef5bba3c7` heeft twee echte groene Actions:
[Rekenlab](https://github.com/jtreinders/Oefenlab/actions/runs/40834064863) en
[Controle en zip](https://github.com/jtreinders/Oefenlab/actions/runs/40834064860).
De prototypebestanden zijn na merge bytegelijk geverifieerd; site/, Rekenhuis,
workflows en tools zijn ongewijzigd. De acceptatiebranch is zonder conflict
bijgewerkt naar die main. PR [#290](https://github.com/jtreinders/Oefenlab/pull/290)
bevat uitsluitend deze afzonderlijke beoordeling, baseline en regressiebewijzen.

## Werkelijk uitgevoerde controles

Ruwe logs, procesexits, monotone browserlooptijden en fingerprints staan in
[resultaten](resultaten/). Een groene berekeningstest is geen didactisch GO.
Geen skips, afgebroken processen of losse groene kindregels tellen als totaalbewijs.

| Controle | Volledig resultaat |
|---|---|
| Tweede kandidaatcontrole | 5/5; .001: 34560 contractopties; .010: 56250 onafhankelijke optieoordelen; T1–T3-schaaltegenvoorbeeld |
| Bestaande 4E-bronmatrix/hersteltests | 11/11, 234375 cellen/seeds, geen skips |
| Gezamenlijke Rekenlab-/Rekenhuis-modelingang | 398/398, geen skips; G1/G2/G3, primaire credit, eerste antwoorden, hints, verbetering, export en beloningen |
| Bestaande zelfstandige 4A–4D-bronnen | 397/397, geen skips |
| Oude volledige historie tot 2.6.0 | 1507500 exacte modellen, 179 hervatte sessies |
| Bevroren 2.7.0 | 307500 exacte modellen, 52 hervatte sessies |
| Nieuw bevroren 2.8.0 | 352500 exacte modellen, 60 hervatte sessies; onafhankelijke herkomstcontrole |
| Geïntegreerde meetbrowsermatrix | 900 gevallen, 16 volledige reeksen; beide engines, vijf breedtes, echte Rekenhuis-ontvangst en ontdubbeling |
| Historische browsermatrix | 120 gevallen, 24 volledige reeksen; negen versies, beide engines, vijf breedtes |
| Opslag/toetsenbord | 48/48: acht IDs, beide engines, normale/geblokkeerde/beschadigde opslag |
| Eenheden, notaties en verbeterfeedback | 32 scenario's plus exacte niet-eindige tijdsbreuken; eerste antwoord behouden |
| Algemene Rekenlab-browser | 407 combinaties plus 60 aanvullende gevallen; volledige ingang exit 0 |
| Taal/antwoordvormen plus volledige 4A-kindproef | 80 plus 320 gevallen, 16 volledige reeksen; volledige ingang exit 0 |
| Decimalen | 704 gevallen, 16 volledige reeksen; volledige ingang exit 0 |
| Volledige mobiele ingang | **Volledige ingang exit 0 in 567,459861091 s**, binnen 600 s; beide engines en alle kinderen afgerond |
| Zes Rekenhuis-browseringangen | hoofdproef, 5A, 5B, 5C, permanente bonus en 5G alle volledig exit 0 |
| Bronbouw / browserbouw / repository | 57 bestanden / 75 modules / geen fouten |
| Afzonderlijk schattingsprototype (#289) | 7 tests, 12614 onafhankelijke grens-/SI-controles; 50 browsergevallen, beide engines, vijf breedtes; repository groen |

Historie totaal: **2167500 exacte vraagmodellen en 291 hervatte sessies**.
De 2.8.0-baseline is vóór iedere eventuele productiewijziging vastgelegd vanaf
`ed1bcfed3432378eaa67fbf00f399a6407981032`; hash
`d894f294c0d35daaa241f3766b986fe71fe3bc6156b9b9f1656e7fb1461fcba2`.
Capture weigert overschrijven. De herkomst wordt opnieuw opgebouwd uit git;
de actuele runtime wordt daarnaast apart vergeleken en alle saves worden tot
tien antwoorden hervat met geldig resultaatcontract 1.0. Geen oude fixture is
bijgewerkt om een test te laten slagen.

De mobiele hoofdingang omvat alle oorspronkelijke basisgevallen, antwoordtoestanden,
gedeelde navigatie en de volledige 4B/4C/4D-kinderen. De monotone tijd wordt vanaf
processtart tot de echte exit gemeten, inclusief kinderen en afsluiting. De
complete definitieve run slaagt in **567,459861091 seconden**, binnen de bestaande
600 seconden, op een rustige omgeving zonder andere zware suite.

De bestaande 4B-proef wordt nu via zijn bestaande enginekeuze als twee verplichte
taken in de bestaande pool van twee workers uitgevoerd, op eigen origins.
Daardoor kan de tweede vrije worker ook de laatste matrix afwerken. De volledige
160 gevallen en 16 reeksen blijven behouden (twee engine-uitkomsten van ieder
80 gevallen en acht reeksen). De WebKit-startteller behoudt expliciet dezelfde
sessie-IDs en seeds als na de oorspronkelijke Chromium-run. Alle testlichamen,
assertions, overige matrices en de 600-secondenlimiet blijven intact.
`behoud-van-browseringangen.json` legt de exacte beperkte controller-/startteller-
wijziging vast; alle overige bytes zijn gelijk aan de oorspronkelijke main.
Geen Rekenhuis-testbestand, workflow of productiebestand is gewijzigd.

De definitieve mobiele run gebruikt de reeds aanwezige Chromium 129.0.6668.29,
de Chromiumversie bij de gepinde Playwright 1.47-workflow. De besturingsbibliotheek
blijft hier Playwright 1.62.1 en de echte WebKit-engine blijft 26.5/v2336. Dit is
geen claim dat de complete lokale installatie identiek is aan GitHub. De andere
volledige browsermatrices gebruiken Chromium 154 en dezelfde WebKit 26.5.
Beide Chromiumversies en WebKit zijn daadwerkelijk gestart.

De vijf volledige eerdere runs met Chromium 154 eindigen functioneel met exit 0
in 621,49 / 631,16 / 621,33 / 628,15 / 626,61 seconden; de ongewijzigde ingang
met Chromium 129 in 609,60 s. Die zes runs tellen niet als groen tijdsbewijs.
Tijdelijke experimenten met grotere lokale accept-wachtrijen, een vroegere
navigatiestart en een andere workerverdeling hebben de totale tijdpoort niet
gesloten en zijn teruggedraaid. Diagnosepatch, assertiebehoudcontrole, alle ruwe
logs en tijdmetingen blijven afzonderlijk bewaard. Geen assertion, testcase,
engine, wachtrichtlijn of workflowlimiet is verwijderd of verruimd.

De Rekenhuis-proeven controleren onder meer twee echte ontvangers tegelijk,
dubbele exports/herladen, permanente en tijdelijke bonus, hulp en verbeteringen,
quota en readback-fouten, oude saves, tabbladsynchronisatie en herstel vóór/na
JSON-write. Er wordt nergens een tweede beloningsautoriteit ingevoerd.

## Behoud, reviewgrenzen en vrijgave

De app- en fixture-fingerprint omvat 1271 ongewijzigde bestanden. Resultaatcontract
1.0, economie, historische versies/saves, alle bestaande vaardigheden en de
navigatie blijven bytegelijk. De bewijsvoorwaarden voor eventuele latere
activering staan per kandidaat in acceptatie.md; onderliggende conversies en
afronding mogen geen dubbele credit opleveren. Geen nieuwe G2-policy is aangezet.

Browseromgeving: Node 24.19.0, Playwright 1.62.1; de bestaande browsermatrices
gebruiken echte Chromium 154 via `/usr/bin/chromium` en echte WebKit 26.5/v2336.
De mobiele tijdpoort is met Chromium 129 uitgevoerd, zoals hierboven beschreven. Alleen ontbrekende browserlibraries
zijn lokaal uitgepakt. Viewports 375/390/430/768/1280; toetsenbord, labels,
zichtbare focus, touch, feedback en overloop gecontroleerd. Geen volledige
WCAG-certificering, fysieke telefoon, echte Safari-app, schermlezer of
leerlingproef geclaimd. Voorbeelden/tiers zijn geen formele 1F/2F-validatie.

Twee mobiele/desktopbeelden van de bestaande meetvragen en één mobiel
prototypebeeld zijn rechtstreeks bekeken: vaste eenheden, ruime invoer,
keuzeopties, hint-/verbeterfeedback en zichtbare focus zijn leesbaar. Lange vragen
vereisen verticaal scrollen. De bestaande tests schrijven op historische
beeldpaden; de nieuwe bytes worden apart bewaard en de oorspronkelijke
Git-bytes hersteld, met een hashmanifest. Bestaande afbeeldingen worden niet als
nieuwe implementatiewijziging meegeleverd.

Eerdere sandboxfouten bij baselinevastlegging, samengevouwen testisolatie-uitvoer,
de onjuiste prototype-testverwachting over 999 ml en de zes te lange mobiele runs
blijven als diagnoses bewaard. Zij tellen niet als groen vrijgavebewijs.

Main en open PR's zijn opnieuw gecontroleerd: #277 (boom) en #287 (Weerlab)
blijven afzonderlijk en ongewijzigd. Definitieve head, echte CI-runlinks en
merge-/namaincontrole van #290 worden in de PR vastgelegd, zonder een
zelfverwijzende documentatiecommit na de CI. Geen merge zolang een vereiste
poort openstaat. Geen hosting-, workflow- of secretwijziging en geen handmatige
publicatie.
