#!/bin/bash
set -u
export PYTHON=python3
result=0
for file in bronnen/rekenhuis/tests/browser.cjs bronnen/rekenhuis/tests/browser-phase5a.cjs bronnen/rekenhuis/tests/browser-phase5b.cjs bronnen/rekenhuis/tests/browser-phase5c.cjs bronnen/rekenhuis/tests/browser-permanent-bonus.cjs bronnen/rekenhuis/tests/browser-phase5g.cjs; do
 log="overdracht/rekenlab-bouwronde4c-integratie/resultaten/rekenhuis-$(basename "$file").txt"
 node "$file" > "$log" 2>&1
 code=$?
 echo "$file: exit $code"
 if [ "$code" -ne 0 ]; then result=1; fi
done
exit "$result"
