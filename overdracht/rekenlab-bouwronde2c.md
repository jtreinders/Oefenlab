# Rekenlab bouwronde 2c — gezamenlijke integratie kommagetallen

Werkkaart: **Ter controle**. Datum: 23 oktober 2026. Branch
`codex/rekenlab-bouwronde-2c`. Geen merge of publicatie. De expliciete opdracht
voor deze ronde is het implementatieakkoord binnen de hieronder beschreven scope.
Historische/testbasis: GitHub-main `ced58de05d7d215d4fde8902e293b9daaed98c96`.
Vóór oplevering bijgewerkt naar main `b26f77e` (PR #119). De tien tussentijdse
wijzigingen betreffen uitsluitend Rekenhuis-ontwerpbronnen en overdrachten;
geen gewijzigde productiecode, Rekenlab-tests of werkafspraken.

## Opgeleverd en afbakening

Alle acht vaardigheden rk.g.036–rk.g.043 staan in de bestaande registry,
generatorfaçade, planner, corrector, adaptieve bewijsregistratie, resultaten en
herstelroute. Rekenlab heeft 36 actieve vaardigheden. **Kommagetallen** is een
herkenbare module naast Getallen, Tafels en delen, Breuken en Tabellen en grafieken.
De tiers zijn rekencomplexiteit per vaardigheid, geen leerjaren. Geen schooltypekeuze.
De bestaande instapmodi en G1/G2/G3-drempels blijven gelden.

De twee canonieke pakketten blijven onder `bronnen/rekenlab/bouwronde2a/` en
`bouwronde2b/`. 2b heeft een kleine `runtime.mjs` met makers/registratiegegevens
zonder afhankelijkheid van de zelfstandige proefcorrectie. Geen tweede generator-
of correctorarchitectuur. De gedeelde seedgenerator is losgemaakt uit de oude
registry, met ongewijzigde berekening. Beide pakketten gebruiken voor afronden
dezelfde exacte BigInt-helper `decimal-exact.mjs`; 2b gebruikt die ook voor maal/delen.
De schaalrepresentatie van 2a blijft behouden voor plaatswaarden en eindnullen.

De bestaande bronbouw spiegelt 23 bestanden; de browserbouw levert 41 .js-modules.
Alle imports en de worker lopen via de gegenereerde distributie. De productie-
bootstrap en host-MIME-oplossing blijven behouden. Geen serverbouwstap.

## Inhoudelijke keuzes en beheersingsbewijs

### Afronden: zes structuren, ongewijzigd niveau

Alle zes essentiële structuren blijven vereist: richting, halve grens,
doorschuiven, valkuil van tussenafronding, beoordeling van een afronding en
omgekeerde grensvraag. Geen cosmetische variant en geen lagere beheersingsdrempel.

Vanaf tier 3 kiest de bestaande planner bij g.038 de minst recent aangeboden
structuur binnen het relevante venster, op de geplande tier. Hij kiest de passende
bestaande variant en zoekt deterministisch maximaal 512 seeds voor die echte
structuur. De gekozen seed/variant worden vóór uitgifte opgeslagen. Uitgifte-
relatie, tierpromotie, hintregistratie en G3 blijven gelijk. Tier 1–2 houdt de
bestaande basisopbouw; een expliciete ondersteuningsroute mag nog steeds een
lagere tier aanbieden. Die lagere vragen worden nooit hoger-tierbewijs.

Bij elke onderzochte starttier 3/4/5 en 100 sessieseeds: 30 antwoorden met herstel
na ieder antwoord, 11 vensters van twintig per stroom. **3.300/3.300 vensters**
bevatten de zes structuren; geen vraag onder de starttier. Dit onderzoekt
bereikbaarheid bij correct beantwoorden, geen garantie op beheersing bij fouten.
Alleen zelfstandig correcte eerste antwoorden leveren beheersingsdekking.

### Getallenlijn: zelfstandig een streepje aanwijzen

Letterkeuze uit drie/vier posities bewijst herkenning tussen voorgeselecteerde
posities en is onvoldoende voor zelfstandig plaatsen. Productie gebruikt daarom
de optionele zelfstandige plaatsingsvorm van de canonieke maker. De leerling
wijst een willekeurig streepje aan, via tik/muis, pijltjes, Home/End of twee knoppen.
Er staat vooraf geen antwoordpijl. Het antwoord is een privé streepjesindex en
wordt exact door de bestaande number-corrector beoordeeld. Geen XY-tolerantie.

Dit is een beperkte uitbreiding van **dezelfde** `mountIntegerLine`, geen nieuwe
lijnengine. Bij plaatsen is de cursor het antwoord en geen inhoudelijke hulp.
Bij aflezen/stap bepalen blijft de cursor telhulp en registreert hij ondersteuning.
Hints tellen in beide gevallen als hulp. Opnieuw wist een plaatsingskeuze.
Tekstalternatief, labels en bediening bevatten geen verborgen schaal of antwoord.
De zelfstandige ontwerpproef houdt haar oorspronkelijke letterkeuze zodat de oude
makersuite en beoordeling onderhoudbaar blijven. Productie krijgt expliciet de
optie `independentPlacement:true`.

Het bewijs betreft **exacte discrete plaatsing op gegeven streepjes**. Schatten
tussen streepjes, zelfstandig een schaal ontwerpen en gebruikte strategie worden
niet gemeten. De vijf g.037-structuren zijn vergelijken, uiterste kiezen, aflezen,
stap bepalen en zelfstandig plaatsen; alle vijf zijn voor beheersing vereist.

### Gesloten bewijssets

| ID | Vereiste structuren vanaf tier 3 |
| --- | --- |
| g.036 | cijferwaarde, samenstellen, hergroeperen, gelijkwaardigheid |
| g.037 | vergelijken, uiterste, aflezen, stap, discrete plaatsing |
| g.038 | richting, half, doorschuiven, tussenafrondvalkuil, beoordelen, grens |
| g.039 | plus met overdracht, plus ongelijk, min met lenen, min ongelijk, ontbrekend, strategie |
| g.040 | product, ontbrekende factor, ordecontrole/afronden |
| g.041 | exact delen, delen met expliciete afronding |
| g.042 | maal, delen, nullen, ontbrekend, plaatswaarde-effect |
| g.043 | breuk→decimaal, decimaal→vereenvoudigde breuk, gelijkwaardigheid, benadering |

Zes verschillende inhoudsgevallen per ID, alle vereiste structuren, minstens twee
varianten en de bestaande numerieke G2-eisen. 2b's oorspronkelijke tier/variant-
sleutels worden in de adapter naar taakstructuren vertaald; tier wordt al door
de bestaande relevantiefilter bewaakt. Een context van hetzelfde product of
quotiënt krijgt geen extra structuur. Canonieke inhoudssleutels blijven behouden.

Voorwaardelijke voorkennis uit de ontwerpbank is geen algemene toegangspoort.
Nieuwe IDs hebben geen automatische externe G1-fallback: eigen hints en
bestaande niveauverlaging blijven bereikbaar. Taakgebonden 2b-voorkennis blijft
metadata. Tekenverwarring wordt niet automatisch een plaatswaardetekort.
Iedere vraag telt voor exact één primaire vaardigheid. Geen credit voor bestaande
breuk-/plaatswaardedoelen uit een nieuw samengesteld antwoord.

## Versies, opslag en resultaatcontract

Vóór runtimewijzigingen zijn in `tests/fixtures/v22-compat.json` volledige
vraaghashes vastgelegd over alle historische skill/tier/variantcombinaties,
500 seeds per combinatie, plus voorbeelden en 14 actieve saves met hints:

| Versie | Volledig vergeleken vragen |
| --- | ---: |
| 1.0.0 | 100.000 |
| 2.0.0 | 107.500 |
| 2.1.0 | 137.500 |
| 2.2.0 | 147.500 |
| Totaal | 492.500 |

Alle volledige interne vragen, inclusief identiteit, antwoord, foutpatronen en
features, zijn exact gelijk. De fixture is op de ongewijzigde main gemaakt met
`bouwronde2c/leg-historie-vast.mjs <main-sha>`; niet opnieuw draaien op gewijzigde
code om een regressie te verbergen. Bestaande oudere fixtures blijven staan.

`v22Variants` bevriest de oorspronkelijke 28-skill-cohort. Alle vier oude versies
weigeren de acht nieuwe IDs. Hervatten houdt oorspronkelijke versie, vraag,
variant, seed en hintniveau; volgende vragen in die sessie houden haar versie.
Pas nieuwe sessies starten op 2.3.0. Geen historie wordt herschreven, aangevuld
of naar een andere vaardigheid gekopieerd. Nieuwe IDs starten zonder bewijs.

Schema 1, `rekenlab_v1`, historisch eerste-feitenregister en resultaatcontract 1.0
blijven gelijk. Verbeteringen blijven apart van eerste antwoorden. Ongewijzigde
exports houden dezelfde identiteit. Herstel en validatie gebruiken de bestaande
route. Rekenhuis-code en beloningsregels zijn niet gewijzigd.

## Leerlingpresentatie en grenzen

Nederlandse komma, passende antwoordinstructie, decimaal inputmode voor
getalantwoorden en gewone tekstinvoer voor vereenvoudigde breuken. Alle opties
met labels zijn met knoppen bedienbaar; drie hints worden via de bestaande
hintteller opgevraagd, uitleg verschijnt na controle. Eindnullen blijven in
opgaven/uitleg zichtbaar waar relevant. De waardecontrole verplicht geen exacte
hoeveelheid getypte eindnullen. Bij waardeantwoorden mag een exacte breuk ook:
g.043 breuk→decimaal bewijst dus numerieke equivalentie, geen zelfstandige
beheersing van decimale schrijfwijze. De andere richting vraagt wel een echt
vereenvoudigde teller/noemer.

Een voorgegeven handige strategie afmaken bewijst niet dat de leerling die zelf
koos. g.040 schatten is ordecontrole met een expliciete afrondopdracht. g.042
plaatswaardekeuze meet herkenning van het effect, geen vrije mondelinge verklaring.
Alle beheersingsclaims blijven voorlopig; een docent-/leerlingproef is nodig.
Fysieke iPhone-/Android-toetsenborden en een afzonderlijke schermlezerproef zijn
niet door emulatie bewezen.

## Tests en publicatieadvies

De daadwerkelijke uitvoer staat in
[`testresultaten.txt`](../bronnen/rekenlab/bouwronde2c/testresultaten.txt).

| Uitgevoerd | Resultaat |
| --- | --- |
| `node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs` | **200/200**: alle 123 bestaande tests, 7 groepen 2a, 63 tests 2b en 7 integratieregressies |
| Laatste gerichte model-/taalcontrole: `decimals-regressions.test.mjs language.test.mjs` | **16/16**, na de laatste metadata-/presentatieaanpassingen |
| Zelfstandige 2a-matrix, meegenomen in de modelsuite | **42.000** vragen, alle 105 tier/variantcombinaties, onafhankelijke exacte antwoorden/foutprocedures |
| Zelfstandige 2b-matrix, meegenomen in de modelsuite | **110.000** vragen, alle 55 tier/variantcombinaties, onafhankelijke exacte antwoorden/foutprocedures |
| Geïntegreerde onafhankelijke rekenmatrix | **80.000** vragen: 160 tier/variantcombinaties × 500 gespreide seeds; alle 40 vaardigheid/tiers |
| Historische replay en actieve saves | **492.500** volledige vragen exact gelijk; **14** saves hervat op oorspronkelijke versie |
| Afronddekking zonder niveauverlaging | **3.300/3.300** vensters van twintig bevatten alle zes structuren |
| `browser-decimals.cjs`, Chromium | **352** gevallen; **8** echte reeksen van tien |
| `browser-decimals.cjs`, WebKit | **352** gevallen; **8** echte reeksen van tien |
| `browser.cjs`, Chromium, volledige run | **407** hoofdcombinaties plus **60** aanvullende 1b-gevallen en G1/G2/G3-/herstelproeven |
| `browser-mobile.cjs`, Chromium én WebKit | **8** scherm/engine-combinaties met tien antwoorden, hervatten, export, touch, grafiek en tabs; oorspronkelijke MIME-blokkade in **4** situaties gereproduceerd |
| `browser-language.cjs`, Chromium én WebKit | **80** invoerproeven; restvelden, Tab/Enter, touch, nulrest, verbeteren en eerste antwoord |
| `node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs` | **60/60** |
| `tools/browsertest.py` via tijdelijke launcher voor systeem-Chromium | **69** pagina’s in orde op 390/1280; alleen de twee bekende Schakelingenlab-overloopmeldingen |
| Bronbouw / browserbouw met `--check` | **23** bronspiegels en **41** browsermodules in orde |
| `python3 tools/controleer.py` | **85** HTML-bestanden, alles in orde |
| `git diff --check` | Geen witruimtefouten |

De browsermatrix van de nieuwe vaardigheden gebruikt mobiele breedtes
375/390/430 en desktop 1280. Desktop omvat alle vijf tiers en alle varianten;
mobiel alle varianten op tier 1 en 5. De rekenmatrix controleert ook de middentiers
op mobiele inhoud. Geen horizontale overloop of overlappende lijnlabels in de
nieuwe matrix. De productie-bootstrap en echte module-worker werken op een host
die .mjs bewust met een onjuist MIME-type levert. Geen appfouten, ontbrekende
appbronnen of externe verzoeken. De mobiele en desktopplaatsing zijn ook visueel
bekeken; fysieke apparaten en schermlezers zijn afzonderlijke acceptatieproeven.

De zestien nieuwe browserreeksen controleren de echte Rekenhuis-ontvanger:
één reeks met hintgebruik, een fout eerste antwoord en een correcte verbetering;
één reeks volledig correct. Zonder booster: respectievelijk **23** en **30**
munten boven het startsaldo van 25. Het eerste antwoord blijft leidend. Herladen
en dezelfde contract-1.0-export opnieuw importeren geven geen dubbele beloning.
Bij bewust mislukte Rekenhuis-opslag blijft het saldo gelijk; opnieuw overdragen
na herstel geeft exact één beloning. Rekenlab met geblokkeerde opslag blijft
in de browsers oefenbaar. De ongewijzigde Rekenhuis-modelsuite controleert ook
de bestaande eerste-beheersingsbonus en boosters.

Alle expliciet gevraagde rekenvoorbeelden zijn exact gecontroleerd, inclusief
0,1 + 0,2; 0,7 > 0,65; 0,40 = 0,4; 1,005 → 1,01; 9,995 → 10,00;
1,449 → 1,4; 0,37 × 100; 37 : 1000; 3 : 0,5 en 1/8 → 0,125.
De onafhankelijke waarheidsbronnen gebruiken BigInt-breuken, geen gewone
floatingpointuitkomsten.

Testomgeving: Node 24.19.0, systeem-Chromium 154 en Playwright-WebKit 26.0
(build 2227). Ontbrekende WebKit-bibliotheken zijn lokaal buiten de repository
uitgepakt. De launcher van die download vervangt LD_LIBRARY_PATH; lokale
bibliotheken zijn daarom in zijn eigen sys/lib beschikbaar gemaakt. De initiële
hostvalidatie kent die lokale bibliotheken niet: alleen de hostvalidatie is
uitgezet, de echte WebKit-browser en tests zijn volledig uitgevoerd. Tools en
workflows zijn niet aangepast. De standaard algemene browserlauncher miste haar
gebundelde Chromium; een tijdelijke Python-launcher buiten de repo gebruikt het
geïnstalleerde systeem-Chromium. Eén eerdere WebKit-matrix eindigde met een
time-out bij paginaherstel; die telt niet als geslaagde run. De volledige laatste
run is opnieuw uitgevoerd en slaagt.

**Nog niet uitgevoerd:** fysieke iPhone-/Android-toetsenborden, echte Safari op
Apple-hardware, afzonderlijke schermlezerproef en didactische validatie met
leerlingen/docenten. De volledige Rekenhuis-inrichtingsbrowserproef is niet
herhaald; wel zijn de ongewijzigde modeltests en de echte nieuwe
Rekenlab→Rekenhuis-reeksen uitgevoerd. GitHub Actions worden pas bij het gereed
zetten van de PR gestart; lokale uitslagen zijn geen geclaimde CI-uitslagen.

**Advies: GO voor publicatie en een begeleide leerlingproef na beoordeling van
deze PR door JT.** Geen technische blocker gevonden. Begin met beperkte groepen,
controleer hun werkelijke mobiele invoer en toegankelijkheid en verzamel feedback
over taal/tieropbouw. Dit is geen gevalideerde beheersingsnorm of beveiligde toets.
Niet automatisch mergen of publiceren.

## Aanvulling: herstel GitHub-check PR #121

De aanvankelijke Rekenhuis-check liep vast door een ongelezen HTTP-logbuffer in
de testserver. Zie [oorzaak, bewijs en herstelproeven](rekenlab-bouwronde2c-herstel-pr121.md).
De correctie wijzigt uitsluitend de browsertest; de productiecode blijft gelijk.
