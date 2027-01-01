#!/bin/sh
# Bouwt spijsverteringslab.html uit de bronbestanden in src/.
# Gebruik (vanuit deze map):  sh build.sh [uitvoermap]     standaard: ./uit
set -e
cd "$(dirname "$0")"
OUT=${1:-uit}
mkdir -p "$OUT"
HULP=src/a_hulp.html   # hulpknoppen bij Uitleg: gewone scripts naast de pagina (uitleghulp.js en hulpbeelden.js)
BODY="src/b_body.html src/c_core.js src/d_head.js src/d_det.js src/d_trip.js src/d_svs.js src/e_enzym_quiz.js src/f_3d.js"
{ printf '<!doctype html>\n<html lang="nl">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="description" content="Oefen met het spijsverteringsstelsel: uitleg stap voor stap, vrij proberen in 2D en 3D, en oefenvragen.">\n'
  cat src/a_head.html; printf '</head>\n<body>\n'; cat $HULP; cat $BODY; printf '%s\n' '<script>/* Begin op Vrij proberen (afspraak JT, 31-10-2026), tenzij de link zelf een tabblad of onderdeel kiest. Niet bij geautomatiseerde tests (navigator.webdriver): die gaan uit van de oude beginstand. */(function(){var zelf=false,n=0;function stop(){zelf=true}addEventListener("pointerdown",stop,true);addEventListener("keydown",stop,true);function k(){if(zelf||navigator.webdriver)return;try{var u=new URLSearchParams(location.search);if(u.has("tab")||u.has("onderdeel")||u.has("modus")||location.hash.length>1)return;var b=[].slice.call(document.querySelectorAll("[role=tab],nav button,.tabs button")).filter(function(x){return x.textContent.trim()==="Vrij proberen"})[0];if(b&&b.getAttribute("aria-selected")!=="true"&&b.getAttribute("aria-pressed")!=="true")b.click();if(++n<15)setTimeout(k,150)}catch(e){}}if(document.readyState==="complete")k();else addEventListener("load",k)})();</script>'; printf '<script src="../../gedeeld/meer-oefenen.js" data-na="#p-oefen" defer></script>\n<script src="../../terug.js" defer></script>\n</body>\n</html>\n'; } > "$OUT/spijsverteringslab.html"
echo "Gebouwd: $OUT/spijsverteringslab.html"
