# NaSk Startlab bouwen

Gewone HTML, CSS en JavaScriptmodules. Geen npm-installatie, bundler of externe runtimebestanden. Python 3 en Node.js zijn nodig voor de build en dekkingstest.

Vanuit de repository:

```sh
python3 bronnen/nask-startlab/build.py
node bronnen/nask-startlab/tests/dekking.mjs
python3 bronnen/nask-startlab/build.py --check
python3 tools/controleer.py
```

`build.py` controleert eerst alle leerdoelen en kopieert vervolgens `src/` naar `site/natuurkunde/nask-startlab/`. De build verandert geen andere apps, gedeelde bestanden, tegelregistratie of afbeeldingen. Bij een verwijdering in `src/` moet het overeenkomstige oude uitvoerbestand bewust worden verwijderd. Een identieke tweede build levert dezelfde bestanden op.

## Lokaal openen en testen

Start vanuit de repository een server:

```sh
python3 -m http.server 8770 --bind 127.0.0.1 --directory site
```

Open lokaal `natuurkunde/nask-startlab/index.html` via die server; ES-modules werken niet via `file://`.

De browsertest gebruikt Playwright 1.47.0 (zoals de repository-CI) met de aanwezige `chromium`, of anders de bij Playwright geïnstalleerde browser:

```sh
python3 -m venv /tmp/nask-test-venv
/tmp/nask-test-venv/bin/python -m pip install playwright==1.47.0
/tmp/nask-test-venv/bin/python bronnen/nask-startlab/tests/browser.py
```

Een andere geïnstalleerde Chromium kiezen: `--browser /pad/naar/chromium`. Andere lokale server: `--url http://127.0.0.1:POORT`. Testuitvoer en screenshots komen in `/tmp/nask-startlab-tests/`, buiten de checkout.

De algemene repositorytest gebruikt de standaard Playwright-browser. Installeer die normaal met `python -m playwright install chromium`. De ingerichte cloudomgeving gebruikt in plaats daarvan de aanwezige Chromium 154 via de bewaarde `PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers`; de netwerkomgeving blokkeerde de oude CI-browserdownload. Dit is dus geen exacte reproductie van de browser uit CI.

```sh
python3 tools/browsertest.py
```

## Wijzigingen

Pas `src/` aan en bouw daarna opnieuw. Bewerk de kopieën in `site/natuurkunde/nask-startlab/` niet los van de bron. Leerdoelen, uitleg en activiteiten staan centraal in `learning-goals.js`; vraagvarianten in `questions.js`. De dekkingstest blokkeert de build bij ontbrekende dekking.

De eigen workflow `.github/workflows/nask-startlab.yml` voert de dekking-, bron/site- en browsertests uit voor wijzigingen aan deze app. De algemene siteworkflow blijft ongewijzigd.

**17-12-2026:** practicum, veiligheid, de gasbrander, ruiken en proeven zijn verhuisd naar `site/natuurkunde/veilig-werken/`. Meten is verhuisd naar `site/natuurkunde/meetinstrumenten/`. De modules C en D bestaan hier niet meer. De tekenfuncties voor materiaal, brander en meetinstrumenten in `view2d.js` en `view3d.js` zijn blijven staan; ze vervallen als Onderzoeken ook een eigen lab heeft.
