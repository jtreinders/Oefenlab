#!/bin/sh
# Bouwt spijsverteringslab.html uit de bronbestanden in src/.
# Gebruik (vanuit deze map):  sh build.sh [uitvoermap]     standaard: ./uit
set -e
cd "$(dirname "$0")"
OUT=${1:-uit}
mkdir -p "$OUT"
BODY="src/b_body.html src/c_core.js src/d_head.js src/d_det.js src/d_trip.js src/d_svs.js src/e_enzym_quiz.js src/f_3d.js"
{ printf '<!doctype html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="description" content="Oefen met het spijsverteringsstelsel: uitleg stap voor stap, vrij proberen in 2D en 3D, en oefenvragen.">\n'
  cat src/a_head.html; printf '</head>\n<body>\n'; cat $BODY; printf '</body>\n</html>\n'; } > "$OUT/spijsverteringslab.html"
echo "Gebouwd: $OUT/spijsverteringslab.html"
