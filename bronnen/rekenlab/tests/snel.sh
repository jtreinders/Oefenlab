#!/bin/sh
# Snelle Rekenlab-controle: bij elke pull request en voor agents tijdens het werk.
# Doel: binnen 2 minuten klaar (harde grens in de workflow: 4 minuten).
#
# Slaat alleen de zware volumetests over: grote orakelmatrices (tienduizenden opgaven),
# de bevroren historische versies en tests met veel seeds. Die draaien elke nacht
# volledig via model.test.mjs (workflow "Rekenlab proefversie", aangeroepen door de nachtcontrole).
#
# Afspraak voor nieuwe tests: zet "(volledig)" in de naam van een test die langer dan
# ongeveer 3 seconden duurt. Dan draait hij alleen 's nachts.
#
# Vereist Node 22 of hoger (--test-skip-pattern).
set -e
cd "$(dirname "$0")/../../.."
exec node --test \
  --test-skip-pattern='\(volledig\)' \
  --test-skip-pattern='[0-9]{1,3}\.[0-9]{3}' \
  --test-skip-pattern='[0-9]{5,}' \
  --test-skip-pattern='seeds' \
  --test-skip-pattern='werkelijk uitgevoerde aantallen' \
  bronnen/rekenlab/tests/model.test.mjs
