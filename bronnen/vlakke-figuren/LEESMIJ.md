# Bronnen: Vlakke figuren

De pagina's in `site/wiskunde/vlakke-figuren/` worden gebouwd uit deze bestanden. Pas de bronnen aan, niet de html, en bouw opnieuw.

## Wat is wat

| Bestand | Inhoud |
|---|---|
| lib.js | Oefenmotor (kopie van die van Vergelijkingen, met eigen localStorage-sleutels en niveaus k/t) |
| fig.js | Meetkunde (punten, hoeken, `analyse()`: naam en eigenschappen van een veelhoek, symmetrieassen) en de SVG-tekenaar `Fig` |
| tools.js | Tekenbord (Bord) met liniaal, koershoekmeter, passer en vergrootglas; de tekenstappen (stepLijn, stepHoek, stepAfzet, stepPasser, stepSnij); roosterstap (gridStep); Speelveld (Vrij proberen) |
| shapes.js | Willekeurige figuren per naam maken en tekenen |
| vf1.js | Onderdelen 1 en 2: opgaven en uitlegscripts |
| vf2.js | Onderdeel 3: tekenopdrachten, geanimeerde constructie (consScript) en Vrij proberen |
| vf3.js | Onderdelen 4 en 5 |
| vf4.js | Onderdelen 6 en 7, plus `PDEF` (welke tabjes per pagina) en de start |
| base.css, extra.css, fig.css | Opmaak (altijd licht). Laadt naast `../../gedeeld/oefenlab.css` |
| index_vf.tpl | Overzichtspagina |
| build_vf.py | Build. Hier staan ook de uitlegteksten per pagina, de tabel met vierhoek-eigenschappen en de lijst `SITE` (titels, bestandsnamen, doelen per tabje) |
| tests/ | Playwright-scripts die zijn gebruikt. De paden erin wijzen naar de oude werkmap |

De tests in `tests/`:
- **vt1.js:** alle opgaven automatisch oplossen.
- **vt2.js / vt4.js:** tekenbord en koershoekmeter.
- **vt3.js:** axe-toegankelijkheid. Heeft `axe-core` nodig.
- **vs1.js:** schermafbeeldingen.

## Opnieuw bouwen
Python 3, geen extra pakketten nodig. Het vaste pad uit de oude werkomgeving is
vervangen door een uitvoerargument:

```sh
python3 bronnen/vlakke-figuren/build_vf.py /tmp/vlakke-figuren-bouw
```

De uitvoer komt onder `wiskunde/vlakke-figuren/` in de opgegeven map. Zonder
argument is de uitvoermap `out/site/` naast de bronnen. Het script maakt daar ook
een lege `gedeeld/`-map aan, maar schrijft geen gedeelde sitebestanden.

**Controle (16-10-2026):** alle acht gebouwde HTML-bestanden zijn byte voor byte
gelijk aan de bestaande site. De leerlingpagina’s zijn daarom niet vervangen.

**Testen:** de pagina's gebruiken `../../gedeeld/oefenlab.css` en `../../terug.js`. Test ze daarom binnen de sitemap.
