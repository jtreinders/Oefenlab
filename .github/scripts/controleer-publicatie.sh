#!/usr/bin/env bash
# De bestaande snelle controle-, bouw- en modelopdrachten; geen browserinstallatie.
set -euo pipefail
python3 tools/controleer.py
python3 bronnen/tests/audit-controles.py
python3 bronnen/tests/seo-controles.py
python3 bronnen/tests/indexerings-controles.py
python3 bronnen/tests/crawler-diagnose.py
python3 bronnen/nask-startlab/build.py --check
python3 controles/afbeeldingen/controleer.py
node controles/afbeeldingen/selectie.test.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
timeout 240s sh bronnen/rekenlab/tests/snel.sh
timeout 360s node --test bronnen/rekenhuis/tests/model.test.mjs
