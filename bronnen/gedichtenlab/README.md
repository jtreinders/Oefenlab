# Gedichtenlab: Stijlfiguren in gedichten

Bron van `site/nederlands/stijlfiguren-in-gedichten/data.js` en
`site/nederlands/tekstenbank/data/gedichten-spelling.json`.

- `fragmenten.py`: de gekozen strofen (gedicht-ID uit de Tekstenbank + strofenummer),
  de moderne spelling per regel, moeilijke woorden en de vragen.
- `bouw.py`: haalt het origineel uit `site/nederlands/tekstenbank/data/gedichten-*.json`,
  controleert de selectie en schrijft beide bestanden. `--check` controleert alleen.

Moderne spelling: alleen de spelling verandert (zoo > zo, oogen > ogen, tusschen > tussen,
den/der/uwe blijven staan). Het aantal woorden en lettergrepen blijft gelijk; waar de moderne
vorm een lettergreep toevoegt (vreeslijk, leeuwrik, knabblend), blijft de oude vorm staan.
`bouw.py` weigert een regel die meer dan de spelling lijkt te veranderen.

Begrippen volgen de methode: een vergelijking heeft object en beeld (met of zonder *als*),
een metafoor alleen het beeld.

    python3 bronnen/gedichtenlab/bouw.py
    python3 bronnen/gedichtenlab/bouw.py --check
