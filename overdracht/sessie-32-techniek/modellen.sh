#!/bin/bash
# Vanuit de projectmap. De twee vakvreemde suites van #2650 staan apart in README.md.
set -eu
mapfile -t techniek < <(grep -il 'techniek/' bronnen/tests/*.test.mjs)
mapfile -t labs < <(find bronnen/{sessie-*-techniek,*techniek*lab,fiets-spoorwegtechniek,industriele-meettechniek,scheepvaart-luchtvaarttechniek,techniek-onderbouw,elektrische-voertuigenlab,gebouwinstallatielab,elektriciteitsnetlab,elektromotorlab,procesindustrielab,duurzame-energielab,vermogenselektronicalab,constructielab,schakelingenlab} -name '*.test.mjs' | sort -u)
node --test --test-concurrency=2 "${techniek[@]}" "${labs[@]}" \
  bronnen/tests/{veilig-werken,schakelhulp,schakelingen-elektronen,schakelingen-berekenen,krachtenschaal-3d,krachtenschaal-natuurkunde}.test.mjs
