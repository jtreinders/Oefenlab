# Oorspronkelijke bronnen Druk

Alle bestanden onder `druk-work/` zijn ongewijzigde kopieën van de laatste werkbestanden. De opdrachten en uitleg staan in app.js, de opmaak in style.css, het HTML-raamwerk in shell.html. De definitieve HTML in ../../site/natuurkunde/druk.html is leidend en hoeft voor integratie niet opnieuw gebouwd te worden.

## Opnieuw bouwen

Python 3, geen extra Python-pakketten nodig. Vanuit deze map (`bronnen/druk/`):

```sh
mkdir -p druk-deliverables/natuurkunde
python3 druk-work/build.py
```

Het oorspronkelijke build-script schrijft naar `druk-deliverables/natuurkunde/druk.html` ten opzichte van deze map. Vergelijk dat bestand eerst met `../../site/natuurkunde/druk.html`. Kopieer het pas bij een bewuste volgende wijziging naar de site. Bij de overdracht is gecontroleerd dat de bronnen exact de meegeleverde HTML opleveren. Geen vervanging of herbouwen is tijdens deze overdracht op de opgeleverde app toegepast.

## Oorspronkelijke tests

De scripts behouden hun oorspronkelijke relatieve paden. Gebruik Node.js (oorspronkelijke omgeving: 24.19.0) en jsdom 30.1.2. Vanuit deze map, na de build:

```sh
npm install --prefix ecology-test-deps jsdom@30.1.2
node druk-work/test.cjs
```

De tests gebruiken jsdom en een nagebootste animatieklok; dit is geen echte browser/layouttest. Het pakket bevat geen node_modules.

Optioneel: `render.cjs` maakt een montage van SVG-tekeningen. Dit vereist daarnaast het pakket sharp, bereikbaar voor Node via lokale installatie of NODE_PATH. Voer dan `node druk-work/render.cjs` uit vanuit deze map. Dit script voert ook de tests uit en schrijft `druk-work/diagrams.png`. De montage is een hulpmiddel en geen app-asset.

De gedeelde CSS en terug.js worden uit de bestaande site geladen. Deze zijn geen eigen bronbestand van Druk en worden niet meegeleverd om bestaande repositorybestanden niet met oude kopieën te overschrijven.
