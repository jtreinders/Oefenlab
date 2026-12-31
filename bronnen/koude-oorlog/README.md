# Koude Oorlog

Bron van de kaart in `site/geschiedenis/koude-oorlog/landen.js`. De rest van het lab staat direct in `site/geschiedenis/koude-oorlog/`:
`kern.js` (jaren, blokken, rekenregels), `beelden.js` (tekenen), `oefenen.js` (uitleg en vragen), `uitleghulp.js` en `app.js`. De motor is `site/geschiedenis/lab.js`.

**Niveaus.** basis, kader en gl/tl. `min: 'kader'` of `min: 'gt'` bij een stap, onderdeel of vraag bepaalt vanaf welk niveau die meedoet. Havo/vwo kan er later bij in `NIVEAUS`.

**Kaart opnieuw bouwen.** Nodig: `pip install shapely` en in één map het npm-pakket world-atlas 2.0.2 en `ne_10m_admin_1_states_provinces.geojson` van Natural Earth
(downloaden zoals in `bronnen/geschiedenis-ontwikkelronde/kaartdata/README.md`). Daarna:
`python3 bronnen/koude-oorlog/bouw_kaart.py --data <map>`

**Test.** `node --test bronnen/koude-oorlog/tests/model.test.mjs`
