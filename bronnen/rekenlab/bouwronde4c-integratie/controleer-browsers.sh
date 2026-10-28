#!/bin/bash
# Lokale regressies: mobiel roept 4B/4C aan, taal roept 4A aan.
# browser-reading.cjs is een helper en draait via browser.cjs.
set -u
export PYTHON=python3
result=0
for file in bronnen/rekenlab/tests/browser-mobile.cjs bronnen/rekenlab/tests/browser-language.cjs bronnen/rekenlab/tests/browser-decimals.cjs; do
 log="overdracht/rekenlab-bouwronde4c-integratie/resultaten/$(basename "$file").txt"
 node "$file" > "$log" 2>&1
 code=$?
 echo "$file: exit $code"
 if [ "$code" -ne 0 ]; then result=1; fi
done
exit "$result"
