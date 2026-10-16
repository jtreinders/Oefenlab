# verkeerslab — originele bronnen

De volledige laatste leerlingpagina staat in ../../site/natuurkunde/verkeerslab.html. Python 3, geen extra Python-pakketten nodig. Vanuit deze map:

```sh
mkdir -p verkeerslab-deliverables/natuurkunde
python3 verkeerslab-work/build.py
```

Uitvoer: verkeerslab-deliverables/natuurkunde/verkeerslab.html binnen deze bronnenmap. Bouwbron: shell.html + style.css + app.js. Deze samenvoeging is bij overdracht byte-identiek gecontroleerd aan de geleverde pagina. Het originele build-script is niet aangepast aan de nieuwe repositorystructuur.

De overige scripts in verkeerslab-work zijn oorspronkelijke ontwikkel-/testhulpmiddelen; voer patch-/uitbreidingsscripts niet opnieuw blind op de al bijgewerkte bronnen uit. Tests gebruiken jsdom (in de oude omgeving 30.1.2), SVG-renderhulpmiddelen tevens sharp. Testpaden verwachten de oude werkmapstructuur. Vanuit deze map is die voor de hoofdtest na bouwen als volgt te maken:

```sh
npm install --prefix ecology-test-deps jsdom@30.1.2
node verkeerslab-work/test.cjs
```

Geen node_modules of browserinstallaties meegeleverd. Testresultaten en browserbeperkingen staan in ../../overdracht/verkeerslab.md en de oorspronkelijke wijzigingenlijst.
