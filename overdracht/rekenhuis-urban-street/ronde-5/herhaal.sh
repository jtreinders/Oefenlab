#!/bin/sh
# Vanuit repositoryroot, met site/ op http://localhost:8099/.
# Vereist Node, Python-Playwright en Chromium; Firefox is optioneel.
set -e
export REKENHUIS_BROWSER="${REKENHUIS_BROWSER:-/usr/bin/chromium}"
node --test bronnen/rekenhuis/tests/model.test.mjs
sh bronnen/rekenlab/tests/snel.sh
node --test bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenhuis/assets/generate-urban.mjs --check
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 tools/controleer.py
node bronnen/rekenhuis/tests/browser.cjs
node bronnen/rekenhuis/tests/browser-phase5a.cjs
node bronnen/rekenhuis/tests/browser-phase5b.cjs
python3 overdracht/rekenhuis-urban-street/ronde-5/regressie.py objects
python3 overdracht/rekenhuis-urban-street/ronde-5/regressie.py rooms
python3 overdracht/rekenhuis-urban-street/ronde-5/regressie.py rooms firefox
python3 overdracht/rekenhuis-urban-street/ronde-5/capture.py na
# performance.py vraagt daarnaast archiefservers voor b0d3a36 op :8103 en 3b9049f op :8104.
# Na het starten van die archiefservers:
# python3 overdracht/rekenhuis-urban-street/ronde-5/performance.py
# python3 overdracht/rekenhuis-urban-street/ronde-5/details.py
