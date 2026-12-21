# Scheidingsfabriek — losse onderdelen uit de goedgekeurde beeldronde

De drie platen in `platen/` zijn de goedgekeurde ontwerpbeelden (beeldronde #1901, overdracht van 19-12-2026).
Het zijn **referenties**, geen gamebeeld: `maak.py` knipt er losse, transparante onderdelen uit.

    python3 maak.py platen ../../../site/speelhal/scheidingsfabriek/beelden [--voorbeeld /tmp/vb]
    mv ../../../site/speelhal/scheidingsfabriek/beelden/beelden.js ../../../site/speelhal/scheidingsfabriek/beelden.js

- `stations.py`: per station de uitsnede (in plaatpixels), wat weg moet (tekst, druppel, vlam) en de **vaten**.
- Een vat is de binnenkant van glas. Die wordt in het onderdeel doorzichtig en komt als apart masker mee
  (`<onderdeel>-<vat>.webp`, alleen alpha). Het spel tekent vloeistof, lagen, korrels en effecten in dat masker
  en legt het glas eroverheen.
- Niet in de beelden: vloeistof, vlam, damp, druppels, rotor tijdens draaien, gesloten centrifugedeksel,
  ijzervijlsel, papier en vlekken van de chromatografie, kristallen, tekst, nummers en score. Die tekent `spel.js`.
- `beelden.js` (in de map van het spel) bevat per station het vak, de onderdelen, de vaten en ankerpunten, allemaal in plaatpixels.
- Ontbreekt een beeld, of staat Retro aan, dan tekent `spel.js` het station op de oude manier.

Nodig: Python 3 met numpy, scipy, Pillow en opencv-python.
