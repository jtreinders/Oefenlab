# Proeven reproduceren

Werk vanaf de repositoryroot. De gebruikte browseromgeving staat in `omgeving.txt`. Voor ieder browsercommando waren `PYTHON=python3`, `REKENLAB_BROWSER=/usr/bin/chromium`, `REKENHUIS_BROWSER=/usr/bin/chromium`, `PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers` en `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` ingesteld. Installeer de echte WebKit-bibliotheken; de laatste variabele vervangt geen werkende browser.

Reken- en broncontroles:

```sh
node --test bronnen/rekenlab/tests/model.test.mjs bronnen/rekenhuis/tests/model.test.mjs
node --test bronnen/rekenlab/bouwronde4e/tests/*.test.mjs
node --test bronnen/rekenlab/bouwronde4a/tests/generatoren.test.mjs bronnen/rekenlab/bouwronde4b/tests/generatoren.test.mjs bronnen/rekenlab/bouwronde4c/tests/generatoren.test.mjs bronnen/rekenlab/bouwronde4d/tests/generatoren.test.mjs
node bronnen/rekenlab/bouwronde4d-integratie/controleer-historie.mjs
node bronnen/rekenlab/bouwronde4e/controleer-270.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 tools/controleer.py
```

Nieuwe browserproeven (iedere ingang moet zelf met exit 0 eindigen):

```sh
node bronnen/rekenlab/bouwronde4e-integratie/browser-meten.cjs
node bronnen/rekenlab/bouwronde4e-integratie/browser-opslag-toetsenbord.cjs
node bronnen/rekenlab/bouwronde4e-integratie/browser-eenheden-notatie.cjs
node bronnen/rekenlab/bouwronde4e/browser-historie.cjs
```

Bestaande Rekenlab-ingangen:

```sh
node bronnen/rekenlab/tests/browser.cjs
node bronnen/rekenlab/tests/browser-language.cjs
node bronnen/rekenlab/tests/browser-decimals.cjs
node bronnen/rekenlab/tests/browser-mobile.cjs
```

`browser-language.cjs` voert na zijn eigen 80 gevallen ook de volledige 4A-ingang uit. `browser-mobile.cjs` omvat antwoordtoestanden, gedeelde Rekenhuis-navigatie en de volledige 4B/4C/4D-ingangen. De mobiele tijdmeting hoort bij de complete ingang, inclusief alle kinderen, op een verder rustige testmachine. Niet één los groen kindrapport als een groen totaal opvoeren.

Bestaande Rekenhuis-ingangen:

```sh
node bronnen/rekenhuis/tests/browser.cjs
node bronnen/rekenhuis/tests/browser-phase5a.cjs
node bronnen/rekenhuis/tests/browser-phase5b.cjs
node bronnen/rekenhuis/tests/browser-phase5c.cjs
node bronnen/rekenhuis/tests/browser-permanent-bonus.cjs
node bronnen/rekenhuis/tests/browser-phase5g.cjs
```

Volledige uitvoer, exitcodes en gemeten looptijden staan in `resultaten/`. Mislukte eerdere diagnoses blijven bewaard; gecomprimeerde `.txt.gz`-bestanden zijn bytegelijk terug te lezen met gzip. Een log zonder bijbehorende `.exit` is onvoltooid en telt niet als groen.
