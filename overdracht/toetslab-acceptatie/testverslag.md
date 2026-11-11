# Testverslag — 11 november 2026

## Actuele basis en representativiteit

Gelezen: `AGENTS.md`, ontwikkelafspraken, fase-3- en fase-4-overdracht,
`BOUWEN.md`, relevante generatoren, modellen, renderers, scorers en tests;
ook de toepasselijke ontwerpafspraken. De expliciete opdracht staat deze
acceptatietests en kleine aantoonbare reparaties toe. Geen redesign,
afbeeldingswijziging, andere app, gedeelde component of workflow gewijzigd.

PR [#38](https://github.com/jtreinders/Oefenlab/pull/38) en
[#39](https://github.com/jtreinders/Oefenlab/pull/39) zijn met hun beschrijving
en wijzigingen gecontroleerd. De bronhistorie vanaf fase 4 is via de GitHub
commits-per-pad gecontroleerd. De motor en modellen zijn sindsdien niet
inhoudelijk gewijzigd. Wel kwamen erbij of veranderden:

| Commit | Latere verandering |
|---|---|
| 20035c9ce6 | Hart en bloedvaten |
| c5d7ef8e01, fb95eb5e43 | Reactielab-leerdoel en kloppend maken |
| 3b994348ab | SEO in site-uitvoer |
| 398f49daf3 | Verbrandingen |
| 1e6514e123 | Bewegingen |
| 66717d0e6c, 7c45d73c3a | Verkeersvragen/APK-opties |
| 85d3464dfc | Kracht en beweging |
| bb7988a264 | Stoffen onderbouw, Water en canonical in bouwscript |
| 39a6b79e57 | Heelal |

De tests laden de actuele bronbanken dynamisch. De oude-bankvergelijking
gebruikt de historische motor alleen als referentie voor scorecontracten;
zij kopieert niets terug. Zij omvat nu **610** automatisch nagekeken vaste
vragen, tegenover de historische 287. De browserregressie omvat **1.403**
vragen-per-niveau, tegenover de historische 683. De canonical, nieuwe banken
en actuelere site-uitvoer zijn behouden. De 96 doel-families en hun rubrics
zijn nog representatief voor de bestaande VG/KR-orakels.

## Reproduceerbare modelcontrole

De bestaande omvangrijke, nog actuele tests zijn hergebruikt. Geen nieuwe
zware matrix of Actions-job toegevoegd. Iedere familie krijgt 1.000 seeds:
`Math.imul(i,2654435761) >>> 0`, `i = 0..999`, voor ieder aangeboden jaar/niveau.
Dit zijn **40.000 respectievelijk 56.000 verschillende familie/seed-paren**,
evenwichtig verdeeld. De grotere jaar/niveau-aantallen herhalen dezelfde seeds
om het generatiecontract in alle metadata-combinaties te controleren; dat
zijn geen extra unieke inhoudsvarianten.

| Bank | Jaar/niveau-instanties | Onafhankelijke controles | Extra extremen | Beschadigde modellen |
|---|---:|---|---:|---:|
| Vergelijkingen | 110.000 | 112.560 tekst-/breukorakels, inclusief extremen | 2.560 | 800 afgewezen |
| Krachten | 136.000 | 92.000 numerieke/tekenorakels + 44.000 begripscontroles | 7.168, opnieuw onafhankelijk gecontroleerd (4.992 numeriek/tekenen, 2.176 begrip) | 1.120 afgewezen |
| Vlakke figuren, regressie | 103.000 | 72.000 tekstorakels | bestaande grensgevallen | 720 afgewezen |

Alle generaties slagen zonder hergeneratie of reserve. Er zijn 1.920
algebra-, 2.112 krachten- en 1.344 meetkundefiltercombinaties gecontroleerd.
De nieuw toegevoegde controle van modeltussenregels en alle drie
volgorderegels gebruikt het bestaande onafhankelijke algebra-orakel.
A vult 16 onafhankelijke meerkeuzeberekeningen aan (massa/gewicht, andere g,
resultante en drukverhouding): de oude semantische controle controleerde
hier alleen de keuze-code en niet alle getallen in de antwoordtekst.

Een generator die zonder fout een vraag maakt of zijn eigen validator
passeert, is op zichzelf geen onafhankelijk correctheidsbewijs. De VG-test
rekent met eigen BigInt-breuken en een eigen tekstparser. KR leest getallen
uit tekst en SVG, componenten uit getekende pijlen en steunverhoudingen uit
de verandering van getekende touwlengte. Begripscontrole blijft deels een
expliciete semantische koppeling met bronmetadata, aangevuld met inhoudelijk
lezen van de volledige familievarianten in de generator.

## Beoordeling

**3.294 aanvullende, expliciet getelde beoordelingsgevallen** in A, verdeeld
over alle 96 families met seeds `0,1,2026,4294967295`. De matrix bevat het
aantal per familie; de twee extra p02-regressies komen daar nog bij.
De bestaande modeltests bevatten daarnaast scorer-/parsergevallen; die zijn
niet opnieuw als onderdeel van dit getal geteld.

Getest: alle meerkeuzeopties, juist/leeg/fout/ongeldig, alternatieve exacte
breuken en rekenroutes, één foute tabelcel/coördinaat/veld/component,
ongeldige tussenregels, procespunt, verkeerde eenheden, nulvector en
verschoven vrije vector. Niet elk type kent elk scenario: meerkeuze heeft
geen eenhedenveld; een éénpuntsvraag heeft geen deelpunten; exact rekenen
heeft geen afrondingsmarge. Die gevallen worden niet als geslaagde
niet-bestaande functionaliteit gepresenteerd.

Grenzen: grafiek 0,2 verticale eenheid; aflezen 0,15; inklemmen 0,1/0,01;
per gegenereerd fysicagetal en deelveld de werkelijke `tol`; vectorcomponenten
10⁻⁶ N; puntzone 0,2 model-cm; pijlhoek 4° en pijllengte 0,1 model-cm.
Binnen/op/buiten zijn gericht getest. De kleine bestaande reken-epsilons
(10⁻¹⁰ bij numeriek, 10⁻⁹ bij puntzone, 10⁻⁸ bij pijlhoek/lengte)
zijn onderscheiden van de didactische marge: de buitengevallen liggen
buiten die epsilons. Exacte algebra gebruikt rationale vergelijkingen.

Beide bevestigde fouten staan met invoer, oorzaak, herstel en regressie in
het foutenrapport. Scores liggen in alle A-gevallen tussen 0 en maximum;
de som van toegekende criteria klopt. Browser AB controleert som/maxima,
foutanalyse (fout versus overgeslagen), onveranderde scores en geschiedenis
na driemaal inleveren. Geen opslagstructuur of scoregewicht gewijzigd.

## Browserresultaten

Chromium met Playwright, via lokale HTTP-server:

| Suite | Bereik | Resultaat |
|---|---|---|
| VB | 40 families × 390/768/1280/1920 px | geslaagd |
| KB | 56 families × dezelfde vier breedtes; extra touch/pen/capture/cancel | geslaagd |
| Vlakke figuren | 36 families × vier breedtes + alle actuele vaste banken/niveaus | geslaagd; 1.403 vragen-per-niveau |
| AB | Alle 96 families in toetsmodus; seed 2026, selectie-PRNG 20261111 | geslaagd |

Muis, geëmuleerde touch en pen, toetsenbord, tekenen en numerieke
alternatieven, interne zoom, scrollen, navigatie en vaste vraagdata zijn
gecontroleerd. Punten/pijlen blijven na navigatie behouden. Geen modelpijl,
antwoordlijn, goede/foute keuze-opmaak, hintknop of beoordeling vóór inleveren;
terugnavigatie toont geen beoordeling. Oude geschiedenis blijft behouden,
ook die van een andere bank; herladen houdt afgeronde resultaten vast.
Geen JavaScript-fouten, ontbrekende bestanden of externe verzoeken in de
gerichte Toetslab-runs. Geblokkeerde localStorage werkt zonder uitval.
De mobiele grafiek- en pijlweergave zijn ook visueel bekeken.

De volledige sitebrowsercontrole en laatste repositorycontrole staan bij
de definitieve controle hieronder. Alleen die controles mogen uitspraken
over andere pagina's onderbouwen.

## Commando's

Vanaf repositoryroot, Python Playwright en `/usr/bin/chromium` beschikbaar:

```sh
python3 bronnen/toetslab/build.py
# Alleen gewijzigde bouwuitvoer naar site kopiëren; vergelijk alle geproduceerde bestanden.
node bronnen/toetslab/tests/vergelijkingen.cjs
node bronnen/toetslab/tests/krachten.cjs
node bronnen/toetslab/tests/acceptatie.cjs
python3 bronnen/toetslab/tests/vergelijkingen-browser.py --browser /usr/bin/chromium
python3 bronnen/toetslab/tests/krachten-browser.py --browser /usr/bin/chromium
python3 bronnen/toetslab/tests/acceptatie-browser.py
TOETSLAB_BASIS_ENGINE=/tmp/toetslab-basis-engine.js node bronnen/toetslab/tests/vlakke-figuren.cjs
python3 bronnen/toetslab/tests/vlakke-figuren-browser.py --browser /usr/bin/chromium
python3 tools/controleer.py
git diff --check
```

Bij een ondiepe checkout is `/tmp/toetslab-basis-engine.js` gelezen via
GitHub uit commit `b4b9ed6dbc46f68e154ccaa0bf7fb9a503c3048e`, zoals BOUWEN.md
ondersteunt. Historische `tl*.js` met absolute `/home/claude`-paden zijn niet
uitgevoerd: hun relevante actuele regressie zit in de genoemde suites.
`build.py` heeft geen `--check`-implementatie; alle geproduceerde sitebestanden
zijn daarom bytegewijs met de bestaande website vergeleken. `index.html` is
een bestaand niet-gegenereerd bestand en wordt niet verwijderd.

AB en A zijn lichte aanvullende scripts. De bestaande vierbreedtesuites
worden niet vanuit A opnieuw gestart; de inhoudelijke orakels worden dus
niet onnodig verdubbeld. Geen workflowaanpassing. Testuitvoer, JSON en
screenshots staan uitsluitend onder `/tmp`, niet in deze overdracht.

## Niet uitgevoerd en resterende risico's

- Touch/pen zijn Chromium-emulatie. Geen fysieke telefoon/tablet/pen, Safari,
  Firefox, schermlezer of formele WCAG-audit. Viewportbreedte is geen fysiek apparaat.
- Didactiek is inhoudelijke bureaubeoordeling van de families/generatorvarianten,
  geen leerlingonderzoek of onafhankelijke docentpanelbeoordeling. RTTI hangt
  mede van voorkennis af; wensen W1–W3 zijn afzonderlijk gerapporteerd.
- W4: kleine aslabels kunnen op 390 px dicht op elkaar staan; invoeralternatief
  en interne vergroting werken. Geen beeldwijziging binnen deze opdracht.
- Een statische clienttoets verbergt antwoorden in de normale interface;
  antwoorddata/code blijven met ontwikkelaarstools inspecteerbaar. Deze test
  bewijst geen beveiligde centrale examinering of bescherming tegen codewijziging.
- Zoals bestaand: alleen afgeronde resultaten worden na herladen bewaard;
  een lopende volledige toets wordt niet hervat. Geen nieuwe opslag ingevoerd.
- Geen uitputtend bewijs over alle 2³² seeds of alle denkbare vrije invoer.
  De seeds, extreme keuzes, onafhankelijke berekeningen en gerichte foutgevallen
  zijn reproduceerbare acceptatie-evidence, geen formeel correctheidsbewijs.
- Geen merge, hostingcontrole of publicatie uitgevoerd.

## Laatste basiscontrole

Tijdens de eindcontrole werd main `01c60cceef4b8359f6f27ff775675851aa44c92e`
(PR #445, alleen Waterlab-tekst en een bijbehorende test). De acceptatiebranch
is daarop gezet; er is geen overlap met Toetslab. De bovengenoemde
Toetslab-resultaten gelden voor bytegelijk gebleven Toetslab-bronnen op deze
basis, plus de twee hier beschreven reparaties. De brede browserrun is op
de eerste basis gestart; de gewijzigde Waterlab-pagina wordt op de nieuwe
basis aanvullend via hetzelfde browsercontrolescript gecontroleerd.

Definitieve resultaten:

- `tools/controleer.py`: **123 HTML-bestanden**, alles in orde; 52 onderdelen
  in 10 vakken. Ook na bijwerken van main geslaagd.
- `tools/browsertest.py`: **105 pagina's in orde**, geen JavaScript-fouten,
  externe bestanden of ontbrekende bestanden. Twee waarschuwingen in het
  ongewijzigde Schakelingenlab: practicum **625 px**, lab **674 px** bij 390 px.
  Deze actuele maten vervangen de historische maten uit de fase-overdrachten.
- Aanvullende Waterlab-run na PR #445: **1 pagina op beide breedtes geslaagd**.
  Voor beide runs is het bestaande script uitgevoerd met een tijdelijke
  launch-wrapper die `/usr/bin/chromium` kiest; de Waterlab-run gebruikt
  alleen die pagina en een eigen poort. Het repositoryscript is niet gewijzigd.
- De laatste volledige VG/KR-modeltests en vierbreedtebrowsersuites slagen;
  de meetkunde-/oude-bankregressies eveneens. A: **3.294 gevallen geslaagd**;
  AB: **96 families, historie, gemengde deelscores, herhaald inleveren en
  tijdseenhedenregressie geslaagd**.
- Na bijwerken van main opnieuw gebouwd: **alle geproduceerde sitebestanden
  bytegelijk**; tijdelijke `out/` verwijderd. `git diff --check` geslaagd.

Daarmee zijn de 96 families binnen de hierboven afgebakende automatische en
inhoudelijke controle geaccepteerd, met afzonderlijk gerapporteerde didactische
wensen en apparaat-/browserbeperkingen. Release blijft bij de eigenaar.
