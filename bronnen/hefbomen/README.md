# hefbomen — originele bronnen

De volledige laatste leerlingpagina staat in ../../site/natuurkunde/hefbomen-katrollen.html. Python 3, geen extra Python-pakketten nodig. Vanuit deze map:

```sh
mkdir -p hefbomen-deliverables/natuurkunde
python3 hefbomen-work/build.py
```

Uitvoer: hefbomen-deliverables/natuurkunde/hefbomen-katrollen.html binnen deze bronnenmap. Bouwbron: shell.html + style.css + app.js. Deze samenvoeging is bij overdracht byte-identiek gecontroleerd aan de geleverde pagina. Het originele build-script is niet aangepast aan de nieuwe repositorystructuur.

De overige scripts in hefbomen-work zijn oorspronkelijke ontwikkel-/testhulpmiddelen; voer patch-/uitbreidingsscripts niet opnieuw blind op de al bijgewerkte bronnen uit. Tests gebruiken jsdom (in de oude omgeving 30.1.2), SVG-renderhulpmiddelen tevens sharp. Testpaden verwachten de oude werkmapstructuur. Vanuit deze map is die voor de hoofdtest na bouwen als volgt te maken:

```sh
npm install --prefix ecology-test-deps jsdom@30.1.2
node hefbomen-work/test.cjs
```

Geen node_modules of browserinstallaties meegeleverd. Testresultaten en browserbeperkingen staan in ../../overdracht/hefbomen.md en de oorspronkelijke wijzigingenlijst.

De twee oudere krachtenapps zijn eveneens volledig geleverd onder site/. Hun oorspronkelijke HTML-input staat onder krachten-review/krachten/. update-old.py bevat de gerichte omzetting. Wie die opnieuw wil uitvoeren moet eerst hefbomen-deliverables/natuurkunde/krachten aanmaken en vanuit deze bronnenmap `python3 hefbomen-work/update-old.py` uitvoeren. Voor integratie gebruik je rechtstreeks de reeds opgeleverde pagina's; geen noodzaak om historische patches opnieuw toe te passen.
