# Tests — Kwadratische vergelijkingenlab

## Uitvoeren
Vanuit de repository:

```
node bronnen/kwadratische-vergelijkingen/rekenen.test.cjs
python3 bronnen/kwadratische-vergelijkingen/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Voor de browsertests: Python Playwright met Chromium. De gerichte test start zelf een lokale HTTP-server. Geen npm- of bouwstap voor de app.

## Resultaten op 24 oktober 2026
- **Rekencontroles: 4/4 geslaagd.** 7.000 reproduceerbare opgaven over zeven onderwerpen. De getoonde vergelijking wordt onafhankelijk geëvalueerd op vijf waarden en vergeleken met de gegenereerde coëfficiënten; alle oplossingen worden terug ingevuld. Variatie en aanwezigheid van stappen worden gecontroleerd.
- **Discriminant:** D<0, D=0, D>0, negatieve a, nulwortel, halve oplossing, a=0 en ongeldige coëfficiënten geslaagd.
- **Antwoordcontrole:** omgekeerde volgorde, één oplossing met leeg vak, lege/ongeldige/oneindige invoer, dubbele en verkeerde antwoorden geslaagd.
- **Score:** zelfstandig goed, goed na hint, goed na fout, herhaalde controle en hint na afronden geslaagd.
- **Gerichte Chromium-browsertest:** geslaagd op 390, 1280 en 1920 px. Alle zeven onderwerpen correct beantwoord; hints, Enter-bediening, dubbele score voorkomen, tabwissel met behoud van invoer, totalen na herladen, geblokkeerde localStorage en discriminantgevallen in de verkenner gecontroleerd. Geen JS-fouten, externe verzoeken, 404 of horizontale overloop. Terug-link aanwezig.
- **Repositorycontrole:** 97 HTML-bestanden; alles in orde.
- **Volledige repository-browsertest:** exitcode 0; 81 pagina’s in orde. Twee bestaande waarschuwingen voor horizontale overloop op 390px in Schakelingenlab en het bijbehorende practicum (bekende uitzonderingen in AGENTS.md). Geen fouten.

## Handmatig nog nodig vóór release
Echte iPhone/Safari, schermlezer, volledige focusvolgorde en contrastaudit. De browsertests vormen geen bewijs voor volledige toegankelijkheid. Exacte wortelinvoer en nul oplossingen zijn aanvullend gecontroleerd; zie de integratiecontrole hieronder. Niet mergen of publiceren.

## Integratiecontrole vanaf f20dc23 (24 oktober 2026)

Aanvullend uitvoeren:

```
node bronnen/kwadratische-vergelijkingen/exact-integratie.test.cjs
CHROMIUM_EXECUTABLE=/usr/bin/chromium python3 bronnen/kwadratische-vergelijkingen/browser.py
```

`CHROMIUM_EXECUTABLE` is optioneel; zonder deze variabele gebruikt Playwright zijn
eigen Chromium. In deze omgeving gebruikt Python de venv
`/workspace/.oefenlab-venv/bin/python`. De volledige sitetest is ongewijzigd
uitgevoerd met dezelfde browser via een tijdelijke runtime-wrapper om
`BrowserType.launch(executable_path='/usr/bin/chromium')` te gebruiken.

- Bestaande Node-tests: 4/4 geslaagd, 7.000 vergelijkingen onafhankelijk op
  coëfficiënten gecontroleerd; substitutie en scorelogica geslaagd.
- Nieuwe Node-tests: 3/3 geslaagd, 1.000 opgaven per categorie (7.000 totaal)
  via de exacte controle, met omgekeerde antwoordvolgorde en foute antwoorden.
- Aanvullende vaste gevallen: negatieve a, gehele en negatieve antwoorden,
  breuken, vereenvoudigbare en irrationale wortels, nul/één/twee reële oplossingen,
  dubbele antwoorden en parsergrenzen geslaagd.
- Gerichte browser: vier breedtes (390, 768, 1280, 1920), zeven categorieën,
  echte parseraanroep, breuken/wortels en nul-oplossingenkeuze, invoermeldingen,
  hint/fout/Opnieuw/Volgende, geen dubbele telling, Enter/Tab/spatie/pijltjestoetsen,
  werkvormwissels en behoud van grafiekinvoer, score na herladen, geblokkeerde
  localStorage, teruglink, console en netwerk gecontroleerd.
- Geen horizontale overloop in alle drie werkvormen op de vier breedtes.
- `python3 tools/controleer.py`: 97 HTML-bestanden, alles in orde.

Deze aanvulling vervangt de eerdere vermelding dat exacte invoer en nul oplossingen
buiten scope zijn. Zie de testoverdracht voor de precieze parsergrenzen.
Handmatige didactische beoordeling is een tekst- en algebrareview, geen leerlingonderzoek.
Safari, echte mobiele apparaten, schermlezer en volledige WCAG-audit blijven ongetest.

Voor dezelfde volledige browserrun met een systeeminstallatie (geen wijziging aan `tools/`):

```python
# Tijdelijk bestand buiten de repository; uitvoeren vanuit de repositoryroot.
import runpy
from playwright.async_api import BrowserType
original = BrowserType.launch
async def launch(self, *args, **kwargs):
    kwargs['executable_path'] = '/usr/bin/chromium'
    return await original(self, *args, **kwargs)
BrowserType.launch = launch
runpy.run_path('tools/browsertest.py', run_name='__main__')
```

Definitieve volledige repository-browsertest: exitcode 0, 81 pagina’s in orde.
Alleen twee bekende waarschuwingen buiten dit lab: Schakelingenlab op 390 px
(615 px documentbreedte) en het practicum (567 px). Deze bestanden zijn niet aangepast.
Ruwe resultaten staan in `overdracht/kwadratische-integratie-testresultaten.txt`.

## Definitieve PR #150-controle — 24 oktober 2026

De eerdere resultaten hierboven zijn historie. De eindcontrole betreft reparatiecommit
`d367eb6` (na `ceddc5e`) op de bestaande branch `integratie/kwadratische-149-148`.
Zie [eindrapport](../../overdracht/kwadratische-eindcontrole-pr150.md) en
[ruwe resultaten](../../overdracht/kwadratische-eindcontrole-pr150-resultaten.txt).

Voer vanuit de repository uit:

```sh
node bronnen/kwadratische-vergelijkingen/rekenen.test.cjs
node bronnen/kwadratische-vergelijkingen/exact-integratie.test.cjs
node bronnen/kwadratische-vergelijkingen/eindcontrole.test.cjs
python3 bronnen/kwadratische-vergelijkingen/browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Gebruik Python met Playwright. In de controleomgeving is dat
`/workspace/.oefenlab-venv/bin/python`; de gerichte browser gebruikt
`CHROMIUM_EXECUTABLE=/usr/bin/chromium`. Voor de ongewijzigde volledige sitetest
is uitsluitend de hierboven beschreven tijdelijke runtime-wrapper gebruikt.
Geen wijzigingen aan tools of workflows.

`browser.py` voert nu zowel `werkvormen-browser.js` op alle vier breedtes als
`integratie-browser.js` in een verse pagina met zichtbare Oefenen-werkvorm uit.
De run moet expliciet `generated: 7000` en `parserCalls: 14018` afdrukken;
alleen de aanwezigheid van het JS-bestand is geen geslaagde test.
De massatest controleert ook dat de oude numerieke antwoordcontrole niet wordt gebruikt.

Regressies: ontbinden met irrationale wortels geldig maar omslachtig; abc/kwadraat
afsplitsen altijd geldig voor de gegenereerde kwadratische vergelijkingen;
worteltrekken bij een volledig kwadraat geldig, anders met x-term eerst kwadraat afsplitsen; grafiek slider wist geen
hulphistorie en levert na afronding geen dubbele punten op; Opnieuw wist
foutmarkeringen en herstelt focus. Lege/ongeldige syntaxis telt conform #149 niet
als wiskundige beoordeling. Alle bestaande parsergrenzen blijven getest.

Chromium slaagt op 390, 768, 1280 en 1920 px in alle vijf werkvormen.
Alle drie scoretotalen blijven na herladen behouden; onafgemaakte opgaven worden
niet hersteld. Safari, schermlezer, echte mobiele apparaten, volledige WCAG-audit
en een lesproef blijven handmatige vervolgcontroles.

## Fase 1 onderwerpgerichte omgeving — PR #154

De zes opdrachten uit de definitieve PR #150-controle blijven gelden.
De gerichte browser voert aanvullend `onderwerpen-browser.js` op iedere breedte uit:
acht onderwerpen met minstens twee uitgewerkte voorbeelden, directe Oefenen-route,
gezamenlijk Vrij proberen, behoud van opgave/antwoorden/hints/foutmarkering en
nuloplossingenkeuze, afzonderlijke oefenvarianten, geen dubbele score na onderwerpwissel,
discriminant met 0/1/2 oplossingen en score met hulp. De oorspronkelijke algebra-,
parser-, grafiek-, methode-, netwerk-, opslag- en toetsenbordassertions blijven aanwezig.
Alle acht onderwerpen × drie werkvormen worden op 390, 768, 1280 en 1920 px op
horizontale overloop gecontroleerd. Enter activeert onderwerpknoppen met zichtbare focus.

De run schrijft zes reviewbeelden (uitleg, oefenen en vierkantmodel op 390/1280 px)
naar `overdracht/screenshots/kwadratische-fase1/` en twintig extra werkvormbeelden
naar `/tmp/fase1-*.png`. Dit zijn screenshots van een lokale server, geen publicatie.

Actuele resultaten en grenzen:
[overdracht](../../overdracht/kwadratische-fase1-resultaat.md) en
[ruwe uitvoer](../../overdracht/kwadratische-fase1-testresultaten.txt).

## Correctieronde fase 1 — PR #154

`browser.py` controleert nu met Playwright `to_be_visible` dat de
Discriminant-vergelijking werkelijk wordt weergegeven. Na scrollen moeten de
zichtbare afmetingen binnen het venster liggen. Openen, Volgende, werkvormwissel
en onderwerpwissel worden op alle vier breedtes gecontroleerd. D wordt berekend
uit de zichtbare vergelijkingstekst en via het formulier beantwoord. De test
faalde op de oude DOM-indeling en slaagt na het verplaatsen van `#opgave`.

`behoud-browser.js` controleert aanvullend negen oefensituaties en 72
onderwerp-terugkeerbezoeken per breedte, variantwissels in beide richtingen,
werkvormwissels, gedeeltelijke antwoorden, twee hints en exacte scoretotalen.
Grafiekselectie, slider, hint en methodekeuze worden eveneens vergeleken.
De bestaande controles blijven actief. Screenshots van de herstelde discriminant
staan bij de overige reviewbeelden (390/1280 px).

Actueel correctiebewijs staat in
`overdracht/kwadratische-fase1-correctie-testresultaten.txt`; de eerdere ruwe
resultaten blijven als historisch bewijs staan.

## Fase 2A — gecontroleerde tussenstappen

Aanvullend uitvoeren:

```sh
node bronnen/kwadratische-vergelijkingen/tussenstappen.test.cjs
node bronnen/kwadratische-methodekeuze/exact.test.js
node bronnen/kwadratische-methodekeuze/generator.test.js
node bronnen/kwadratische-grafieken/grafieken.test.js
```

De bestaande opdrachten blijven gelden. `browser.py` voert nu ook
`tussenstappen-browser.js` uit. Dat bestand controleert per breedte drie methoden,
24 correcte/foutieve stapcontroles (zelfstandig en met hulp), vier hints,
syntaxfouten, equivalente invoer, volledige scoretelling en toestandbehoud bij
onderwerp-, werkvorm- en aanpakwissels. Herhalen van afgeronde reeksen geeft geen
extra punten. De Pythoncontrole test daarnaast echte Enter-/spatiebediening,
focus en zichtbaarheid. Alle vier breedtes blijven actief.

De oude eindantwoordtests selecteren expliciet Eindantwoord oefenen. Hun
relevante assertions en massatest blijven behouden. Historische fase-1-screenshots
worden niet overschreven; nieuwe reviewbeelden van de drie stapreeksen komen in
`overdracht/screenshots/kwadratische-fase2a/`. Overige regressiebeelden gaan naar
`/tmp/fase2a-regressiebeelden/` en `/tmp/fase1-*.png`.

Zie [resultaat en grenzen](../../overdracht/kwadratische-fase2a-resultaat.md) en
[ruwe uitvoer](../../overdracht/kwadratische-fase2a-testresultaten.txt).

## Fase 2B — generatoren en niveaus

Aanvullend: `node bronnen/kwadratische-vergelijkingen/niveaus.test.cjs`.
Deze suite test 21 categorieën (zeven onderwerpen × drie niveaus), elk met 1.000
opgaven: 21.000 totaal, plus irrationale wortelvergelijkingen. Onafhankelijke
controle van de zichtbare vergelijking, exacte substitutie met BigInt-breuken,
discriminantteken, aantal verschillende oplossingen en alle tussenstappen.

`browser.py` voert ook `niveaus-browser.js` uit op 390, 768, 1280 en 1920 px:
per breedte 140 nieuwe eindantwoordopgaven en 60 volledige tussenstapreeksen,
0/1/2 oplossingen, exacte invoer, hints, score en behoud bij niveauwissels.
Alle bestaande regressies blijven actief. Fase-2A-reviewbeelden worden niet
overschreven; reproductiebeelden gaan naar `/tmp/fase2b-regressiebeelden/`.
Nieuwe screenshots worden gemaakt in `overdracht/screenshots/kwadratische-fase2b/`.

Zie [resultaat](../../overdracht/kwadratische-fase2b-resultaat.md) en
[ruwe uitvoer](../../overdracht/kwadratische-fase2b-testresultaten.txt).

## Fase 3 — toepassen, context en afronding

Aanvullend: `node bronnen/kwadratische-vergelijkingen/toepassen.test.cjs`.
Deze suite controleert 9.000 contexten onafhankelijk, 3.000 methode-opgaven met
alternatieven en 3.000 gemengde reeksen. Exacte wortelsubstitutie met BigInt-breuken,
modelcoëfficiënten uit de verhaalparameters, domeinrestricties en afronding worden
apart getoetst. Foutieve modellen, eenheden, selecties, onderbouwingen en scores
zijn regressiegevallen.

`browser.py` voert aanvullend `toepassen-browser.js` uit op alle vier breedtes:
72 contexten, 36 methode-opgaven en 126 gemengde antwoorden per breedte. Dezelfde
nieuwe werkvormen worden ook met geblokkeerde opslag uitgevoerd. Eerdere tests
blijven actief; de oude methodekeuze kiest expliciet Alleen kiezen oefenen.
De navigatie omvat nu ook het negende onderwerp Contextopgaven.

Nieuwe screenshots: `overdracht/screenshots/kwadratische-fase3/`. Historische
fase-2B-reviewbeelden gaan bij reproductie naar `/tmp/fase3-regressiebeelden/`.
Zie [overdracht](../../overdracht/kwadratische-fase3-resultaat.md) en
[ruwe resultaten](../../overdracht/kwadratische-fase3-testresultaten.txt).

## Fase 4 — interactieve grafieken

Aanvullend uitvoeren:

```
node bronnen/kwadratische-vergelijkingen/grafiek-lab.test.cjs
CHROMIUM_EXECUTABLE=/usr/bin/chromium python3 bronnen/kwadratische-vergelijkingen/browser.py
```

De bestaande browserrunner voert `grafiek-lab-browser.js` automatisch uit op
390/768/1280/1920 px en met geblokkeerde opslag. Per run: 90 volledige nieuwe
opgaven, inclusief fouten/hints, equivalenten, score en behoud. Bovendien echte
Tab/Enter/spatie/pijltjes, SVG-tekstalternatieven, focus en schaaltekstgrootte.
Screenshots worden op 390/1280 px opgeslagen in
`overdracht/screenshots/kwadratische-fase4/`. Historische screenshots blijven staan.

Nieuwe Node-suite: 12.000 onafhankelijke grafiekcontroles en 9.000 grafiekopgaven,
formuleparser, alle D-tekens, negatieve a, kleine/grote coëfficiënten,
lineair/constant, exacte decimale raakpunten, automatisch inpassen, numerieke
zoomgrenzen, SVG-Béziergeometrie en contrast. Alle bestaande suites hierboven
blijven verplicht. De oude grafiekregressies kiezen expliciet de behouden route
Alleen snijpunten oefenen; de vrije verkenner vraagt eerst een voorspelling voor
het onthullen. De bovengrens is nu 1.000.000; de invaliditeitstest gebruikt daarom
1.000.001 in plaats van de voormalige grens 101.

In deze omgeving gebruikt de volledige ongewijzigde site-browsertest tijdelijk
een wrapper buiten de repository om `/usr/bin/chromium` te starten. Geen wijziging
van `tools/`, workflows of gedeelde sitebestanden.

Resultaat en resterende menselijke controles:
[overdracht fase 4](../../overdracht/kwadratische-fase4-resultaat.md).

## Integratie fase 1–4 en formuleweergave — PR #161

Alle formules die een leerling ziet, lopen nu via één module: `site/wiskunde/kwadratische-vergelijkingen/formules.js`
(`KwadratischeFormule`). Rekenen en antwoordcontrole blijven in `exact.js` en `tussenstappen.js`.
In die module staan ook de controleregels (`controleer`) voor onwenselijke notatie, zoals `1x²`, `(0)`,
`+ (−3)x`, `(x)`, een koppelteken als minteken, `sqrt(` en een decimale punt.

Aanvullend uitvoeren:

```sh
node bronnen/kwadratische-vergelijkingen/notatie.test.cjs
python3 bronnen/kwadratische-vergelijkingen/notatie-browser.py
```

- `notatie.test.cjs`: de opmaakregels zelf; de controleregels herkennen foute voorbeelden en laten nette door;
  alle generatoren (basis, drie niveaus, tussenstappen, contexten, methode kiezen, gemengd, grafieken) zijn schoon;
  elk antwoord zoals hint 4 het toont, wordt teruggevoerd en goedgekeurd. Deze test faalt op de code van vóór PR #161.
- `notatie-browser.py`: doorloopt in Chromium alle 9 onderwerpen × 3 niveaus × routes en keuzelijsten met echte klikken,
  op 1280 en 390 px. Bij elke opgave alle vier hints, elke stap met het antwoord uit hint 4, een fout en een goed eindantwoord.
  Alle zichtbare tekst wordt gescand. Niet gescand: de uitklapblokken over invoeren (die leren bewust `sqrt(2)` typen)
  en wat de leerling zelf invult. Ook `onbepaald`, `NaN` en `undefined` laten de test falen. `browser.py` roept deze test aan.
- `browser.py` leest a, b en c nu uit de nette vergelijking (`coefficienten`) en weigert de oude notatie.
- De evaluatoren in `rekenen.test.cjs` en `niveaus.test.cjs` begrijpen nu nette notatie (`−(x − 3)²`, `x(x + 2)`);
  de controle dat de getoonde vergelijking gelijk is aan de bedoelde blijft even streng.

Resultaten en grenzen: `overdracht/kwadratische-integratie-fase1-4.md`.
