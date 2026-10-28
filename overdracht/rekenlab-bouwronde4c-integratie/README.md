# Eindcontrole integratie Rekenlab 4C — PR #246

Dit pakket hoort bij de bestaande integratiebranch `codex/issue-230-procentintegratie`.
Nieuwe sessies gebruiken generatorversie 2.6.0 met 47 actieve vaardigheden.
`rk.v.008` blijft inactief. Het lokale advies is **technisch GO**. Het definitieve vrijgaveadvies is **NO-GO**: GitHub start de vereiste CI-jobs niet wegens een betalings-/bestedingsblokkade. PR #246 blijft concept. Alle lokale eindcontroles zijn geslaagd. Zie [testverslag.md](testverslag.md) voor uitslagen, exacte foutmelding en runlinks.

- `dekking-en-overlap.md`: bewijs per doel, afbakening en de gerepareerde .010-dekkingsfout.
- `samenloop.md`: review van actuele main en andere open PR's.
- `resultaten/`: volledige uitvoer van de uitgevoerde controles.
- `beelden/`: synthetische browserbeelden op 375, 390, 430 en 1280 px.

## Reproduceren

Voer deze opdrachten vanaf de repositoryroot uit. Gebruik een Node-versie die `--test-isolation=none` ondersteunt en een werkende Playwright-installatie met Chromium en WebKit. In GitHub gebruikt de bestaande workflow haar eigen Node-/Playwright-versies en standaard testisolatie.

```sh
node bronnen/rekenlab/bouwronde4c-integratie/controleer-baseline.mjs
node --test --test-isolation=none bronnen/rekenlab/tests/model.test.mjs
node --test --test-isolation=none bronnen/rekenlab/bouwronde4c/tests/generatoren.test.mjs
node --test --test-isolation=none bronnen/rekenlab/bouwronde4b/tests/generatoren.test.mjs
node --test --test-isolation=none bronnen/rekenhuis/tests/model.test.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 tools/controleer.py
python3 tools/browsertest.py
node bronnen/rekenlab/tests/browser.cjs
bash bronnen/rekenlab/bouwronde4c-integratie/controleer-browsers.sh
bash bronnen/rekenlab/bouwronde4c-integratie/controleer-rekenhuis.sh
```

De mobiele browseringang controleert zowel 4B als 4C. De zelfstandige procentenmatrix is ook afzonderlijk te draaien:

```sh
REKENLAB_SCREENSHOTS="$PWD/overdracht/rekenlab-bouwronde4c-integratie/beelden" node bronnen/rekenlab/tests/browser-percent.cjs
```

Op deze beheerde Debian-testomgeving zijn ontbrekende bibliotheken alleen lokaal uitgepakt en in de Playwright-browsercache geplaatst. WebKit start daadwerkelijk en voert de tests uit. De Playwright-systeemindex kent de lokale GLES-bibliotheek niet; daarom gebruikt deze lokale run `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1`. Dit slaat alleen die indexcontrole over; geen browsertest of resultaatassertie is overgeslagen. Chromium gebruikt lokaal `/usr/bin/chromium` via `REKENLAB_BROWSER`. Geen wijziging aan systeempakketten, repositoryworkflows, hosting of secrets.
