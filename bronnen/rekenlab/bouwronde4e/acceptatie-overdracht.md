> Actuele herstelronde: zie [herstel-overdracht.md](herstel-overdracht.md) en [acceptatie.md](acceptatie.md). .001/.010 zijn als bron hersteld maar blijven buiten activering. De integratieselectie blijft acht IDs; productie blijft 52/2.7.0. Oudere bevindingen hieronder beschrijven de eerdere bronhead.

# Overdracht acceptatie en integratievoorbereiding 4E

28 oktober 2026. **NO-GO voor bronmerge en productie-integratie.** PR #276
blijft open als concept. Dit is een onderbouwde blokkade, geen afgeronde merge.

## Gecontroleerde uitgangssituatie

AGENTS.md geheel gelezen, evenals de 4C-/4D-overdrachten, regressieverslagen,
4E-ontwerp/voorbeelden/dekking/reviews, makers, façade en onafhankelijk orakel.
#246 (16611a9), #261 (8426a84) en #279 (befe8cd) zijn daadwerkelijk gemergd;
dit is zowel via GitHub als de actuele gitgeschiedenis bevestigd. Main bij
uitvoering: 18ba9d52ff5e3463000830886081e977c548b090. De bestaande bronbranch
van #276 is zonder conflicten met deze main samengevoegd: 45302e0.
De rekencode waarop de tests draaien is daarmee exact aan te wijzen; latere
wijzigingen zijn acceptatiedocumentatie en onderzoeks-/testartefacten.

Voor deze ronde had geen enkele 4E-maker een productie-GO. .001 was verrijkt
voor nieuwe acceptatie; .002 bleef breed NO-GO; de overige negen hadden slechts
een begrensd advies voor vervolgbeoordeling. De nieuwe definitieve beoordeling
staat in acceptatie.md en vervangt deze voorlopige adviezen.

Open PR's geïnventariseerd: #277 Rekenhuis-boomkandidaat, #272 publicatie,
#262 Weerlab. De bestandslijst van #277 heeft geen overlap met de 4E-bronmap.
Geen van deze branches gewijzigd of gemergd. #276 had geen reviewcommentaren
of onopgeloste reviewthreads bij deze controle. Geen workflows gewijzigd.

## Inhoudelijke oplevering

- acceptatie.md: alle tien IDs, vijf tiers afzonderlijk, handelingen, antwoord,
  eenheden, hulp, foutfeedback, overlap en uitsluitingscriteria.
- Acht GO's voor begrensde bronselectie: .m.003–.007, .m.021, .v.024 en .v.025.
  Route 52→60 in vier mogelijke pakketten. .025 uitsluitend prijzen per maat.
- .m.001 NO-GO wegens niet-eenduidige eenheidsafleiders en onvoldoende sterke
  hogere begripsvragen; .m.010 NO-GO wegens identieke hogere tiers. Reproduceerbare
  tegenvoorbeelden in acceptatie-resultaten/didactische-tegenvoorbeelden.json.
- voorstel-rk-m-002.md: eigen getal, eigen eenheid, situatiespecifieke tolerantie,
  optionele onderbouwing en concrete acceptatiecriteria. Geen nieuwe corrector.
- integratievoorstel.md: voorwaardelijk technisch ontwerp met verplichte
  bewijsstructuren, versie-/sessiecompatibiliteit, mobiele invoer, beloningen,
  fixtures, Chromium/WebKit en een kleinere eerste activatieset.

Meetlab-overlap is expliciet aan de werkelijke productcode getoetst en is tussen
apps toegestaan. Geen bewijsimport; binnen Rekenlab één primair vaardigheids-ID
per antwoord en geen tweede credit voor deelstappen of dezelfde inhoud in een
andere variant. De huidige ontwerp-contentKey bevat variant; de latere adapter
moet die ontdubbelen. Dit is een verplichte integratiepoort, geen huidige
productieregressie: geen enkele 4E-maker is in productie geregistreerd.

## Werkelijk uitgevoerde controles

Ruwe uitvoer in acceptatie-resultaten/. Aantallen zijn controles, geen aantallen
unieke opgaven en geen leerling- of externe docentvalidatie.

| Controle | Uitslag |
|---|---|
| Volledige 4E-matrix, geen verkorte seedinstelling | 7/7 tests; 375 cellen × 625 = 234.375; 0 skips |
| Bestaande Rekenlab-modelingang + alle Rekenhuis-modeltestmodules | 371/371; 0 skips |
| Zelfstandige 4A/4B/4C/4D-bronregressies | 397/397; 0 skips |
| tools/controleer.py | 114 HTML-bestanden, alles in orde |
| Rekenlab bronbouw / browserbouw; Rekenhuis browserbouw | 47 bestanden / 65 modules / 39 modules gelijk |
| Algemene Rekenlab-browserproef | 407 + 60 combinaties, geslaagd |
| Mobiele Rekenlab-ingang | ROOD bij samengestelde ingang: navigatiechild vond geen standaard-Chromium; de antwoordtoestanden en volledige 4B/4C/4D-matrices slagen. Navigatie daarna afzonderlijk gestart met REKENHUIS_BROWSER. |
| Rekenlab taal/antwoordvormen + 4A | 80 + 320 browsergevallen, Chromium en WebKit; geslaagd |
| Rekenhuis 5A / 5B / 5C / permanente bonus / 5G | alle vijf ingangen exit 0 |
| Rekenlab decimalen | 704 browsergevallen en 16 echte reeksen van tien; beide engines, exit 0 |
| Afzonderlijke spelnavigatie na browserpadherstel | Chromium en WebKit, negen breedtes, routes, opslag/vertrek; exit 0 |
| Algemene Rekenhuis-browserproef | **ROOD**, networkidle-timeout in laatste geblokkeerde-opslagproef |
| Afzonderlijke reproductie van die Rekenhuis-stap | **ROOD**, tweemaal dezelfde timeout; tweede keer 50 aanvragen, geen open requests of JS-fouten, 8 beelden en opslagmelding aanwezig |

De orakels reconstrueren rekenantwoorden onafhankelijk uit zichtbare tekst met
eigen BigInt-breuken en eenheidsrelaties. Semantische ankertabellen bij .001/.002
zijn inhoudelijke keuzes, geen onafhankelijke bevestiging dat iedere afleider
onmiskenbaar fout is. Daarom kan .001 technisch groen en didactisch NO-GO zijn.

Model-/bronopdrachten:

```sh
node --test --test-isolation=none bronnen/rekenlab/bouwronde4e/tests/generatoren.test.mjs
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs bronnen/rekenhuis/tests/*.test.mjs
node --test --test-isolation=none bronnen/rekenlab/bouwronde4{a,b,c,d}/tests/*.test.mjs
python3 tools/controleer.py
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
git diff --check
```

Browseropdrachten: de bestaande browser.cjs, browser-mobile.cjs,
browser-language.cjs en browser-decimals.cjs van Rekenlab en de zes bestaande
Rekenhuis-ingangen browser.cjs, browser-phase5a.cjs, browser-phase5b.cjs,
browser-phase5c.cjs, browser-permanent-bonus.cjs en browser-phase5g.cjs.
Mobiel start zelf navigatie, antwoordtoestanden en de volledige 4B/4C/4D-matrices;
taal start ook 4A. De einduitslagen van deze langere suites staan onderaan. De mobiele ingang zelf
blijft als exit 1 geregistreerd; een afzonderlijk herstelde navigatieproef maakt
die oorspronkelijke ingang niet achteraf groen.
Geen gewijzigde tests of verlaagde asserties om de blokkade te omzeilen.

## Browseromgeving en mislukte pogingen

Playwright 1.62.1; systeem-Chromium en werkelijk gestart WebKit 26.5/v2336.
WebKit-bibliotheken ontbraken aanvankelijk. De *-omgeving.txt-logs bewaren die
startfouten; ze zijn geen geslaagde tests. Debian-bibliotheken zijn uitsluitend
lokaal gedownload/uitgepakt in /tmp en de browsercache onder /workspace.
Geen systeempakketten, repositoryconfiguratie of workflows aangepast.

De uiteindelijke WebKit-aanroepen gebruiken PLAYWRIGHT_BROWSERS_PATH en
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 omdat de systeemindex de lokaal
uitgepakte bibliotheken niet kent. Alleen die indexcontrole is overgeslagen;
de browser start werkelijk en de assertions/engines blijven verplicht.
REKENLAB_BROWSER/REKENHUIS_BROWSER wijzen naar /usr/bin/chromium; PYTHON=python3.
Dit is geen fysieke Safari-, apparaat- of schermlezerproef.

## Concrete blokkade en vervolg

De volledige Rekenhuis-suite eindigt bij
bronnen/rekenhuis/tests/browser-garden-quality.cjs:62: de bestaande test wacht
op networkidle bij ?tuinproef=1 met geblokkeerde localStorage. Dezelfde stap is
afzonderlijk gereproduceerd, inclusief diagnose zonder open netwerkverzoeken.
De pagina toont wel beelden en de juiste opslagmelding, maar dat maakt een rode
vereiste regressie niet groen. Oorzaak van de synchronisatie is nog niet vastgesteld.

diagnose-rekenhuis-opslag.cjs reproduceert deze stap zonder productiewijziging:

```sh
node bronnen/rekenlab/bouwronde4e/diagnose-rekenhuis-opslag.cjs
```

Onderzoek/herstel van deze Rekenhuis-test of app valt buiten deze beperkte
bronwijziging. Hier is geen test aangepast, geen stap overgeslagen en geen
Rekenhuis-branch aangeraakt. Pas na herstel moet de volledige relevante suite
opnieuw groen worden gedraaid; vervolgens actuele main/diff en GitHub Actions.

Bij aanvang waren beide Actions-runs op 46e96e4 overgeslagen omdat #276 concept
is: 40700714018 (Rekenlab proefversie) en 40700714014 (Controle en zip).
Dat is geen CI-GO. #276 blijft concept wegens de rode lokale regressie. De definitieve actuele head/status
wordt in de PR-beschrijving vermeld. Geen GitHub Actions-success geclaimd.

Daarom geen bronmerge. Volgens de verplichte volgorde uit de opdracht is ook
nog geen nieuwe integratiebranch of integratievoorbereidings-PR aangemaakt.
Het concrete ontwerp is wel geleverd, zodat dit na veilige bronmerge naar een
aparte branch/PR kan. Dit uitgestelde onderdeel is expliciet niet als voltooid
geclaimd. Geen ongeteste activatie of handmatige publicatie.

## Behoud

Productie: 52 actieve vaardigheden, generator 2.7.0; .v.008 inactief. Geen verschil
met main in site/, Rekenhuis-bronnen, tools/, workflows of AGENTS.md. Makers en
orakels uit #276 zijn ongewijzigd gebleven. De acht historische fixturebestanden
zijn bytegelijk; hashes in fixture-hashes.txt. G1/G2/G3, eerste antwoord, sessies,
resultaatcontract 1.0 en bestaande beloningen lopen via de bestaande ongewijzigde
code. Een 2.7.0-cohortfixture moet vóór een toekomstige nieuwe versie op de dan
actuele main worden bevroren; hier is geen fixture opnieuw vastgesteld.

## Lokale browseropdracht voor een volledige herhaling

Naast de hierboven beschreven lokale WebKit-cache/-bibliotheken moeten beide
systeembrowserpaden aanwezig zijn, ook voor de navigatiechild:

```sh
PYTHON=python3 REKENLAB_BROWSER=/usr/bin/chromium REKENHUIS_BROWSER=/usr/bin/chromium \
  node bronnen/rekenlab/tests/browser-mobile.cjs
```

De uitgevoerde mobiele ingang miste REKENHUIS_BROWSER; daarom kon de
navigatiechild niet starten. De andere childtaken zijn door de runner wel
volledig afgemaakt: 4B 160, 4C 400 en 4D 500 browsergevallen; beide engines.
Die deelresultaten zijn groen, de samengestelde ingang blijft rood. Dit komt
bovenop de onafhankelijk gereproduceerde networkidle-blokkade in Rekenhuis.
Een nieuwe volledige samengestelde run blijft vereist voor een latere GO.

## Afgeronde browseruitslagen

Alle gestarte suites zijn beëindigd. browser.cjs (Rekenlab), browser-language.cjs
(inclusief 4A) en browser-decimals.cjs zijn exit 0. De losse spelnavigatie is na
herstel van het lokale browserpad exit 0 met beide engines. Alle 4B/4C/4D-
matrices binnen de mobiele proef en de 30 antwoordtoestandscenario's slagen.
De mobiele samengestelde ingang blijft exit 1 door de eerder mislukte start
van zijn navigatiechild; geen nieuwe volledige samengestelde run geclaimd.

Rekenhuis: 5A, 5B, 5C, permanente bonus en 5G exit 0; algemene browseringang
exit 1 op de tweemaal apart gereproduceerde networkidle-timeout. De definitieve
vrijgave blijft daarom NO-GO. Er zijn geen testprocessen achtergelaten.
