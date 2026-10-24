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
Echte iPhone/Safari, schermlezer, volledige focusvolgorde en contrastaudit. De browsertests vormen geen bewijs voor volledige toegankelijkheid. Exacte wortelinvoer en nul oplossingen in oefeningen zijn nog buiten scope; zie leerdoelenmatrix. Niet mergen of publiceren.
