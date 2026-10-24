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

## PR #150 — aanvullende integratietest (nog uitvoeren)

`browser.py` is uitgebreid met controles op grafiekhints en herkansing, eenmaal tellen na correct antwoord, methodekeuze en dubbele controles, navigatie en horizontale overloop op 390, 768, 1280 en 1920 px. Deze toevoegingen zijn **nog niet uitgevoerd** in Chromium. De GitHub Actions-run voor de concept-PR was overgeslagen. De eerdere testresultaten van PR #149 mogen niet als resultaat van de volledige PR #150 worden beschouwd.

Uitvoeren vóór merge: `node bronnen/kwadratische-vergelijkingen/rekenen.test.cjs`, `node bronnen/kwadratische-vergelijkingen/exact-integratie.test.cjs`, `python3 bronnen/kwadratische-vergelijkingen/browser.py`, `python3 tools/controleer.py`, `python3 tools/browsertest.py`. Vervolgens handmatige Safari-/schermlezercontrole plannen.
