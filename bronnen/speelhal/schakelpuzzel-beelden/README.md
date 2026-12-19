# Schakelpuzzel — losse onderdelen uit de goedgekeurde beeldronde

`platen/Schakelpuzzel-stijlproef.webp` is het goedgekeurde ontwerpbeeld (beeldronde #1901). Het is een **referentie**,
geen gamebeeld: het raster van de plaat wordt niet gebruikt. `maak_sp.py` knipt losse onderdelen:

    python3 maak_sp.py platen/Schakelpuzzel-stijlproef.webp ../../../site/speelhal/schakelpuzzel/beelden
    mv ../../../site/speelhal/schakelpuzzel/beelden/beelden.js ../../../site/speelhal/schakelpuzzel/beelden.js

- Uit de plaat: vloertegel, batterij, lamp met fitting (zonder de draad door de bol), schroefblokje, monteur (achteraanzicht), rolluik (recht getrokken).
- Afgeleid in dezelfde stijl: muurtegel (de vloertegel, donkerder, met een rand).
- Het spel tekent zelf: koperen draden, stroom en stipjes, open uiteinden met gele haken, duwbare tegel (gele stippelrand),
  aansluitingen op de fitting, lamp aan/uit/kapot, schakelaarstand, deur open/dicht, kijkrichting van de monteur en alle tekst.
- Ontbreekt een beeld of staat Retro aan, dan tekent het spel alles zoals eerder.

Nodig: Python 3 met numpy, scipy, Pillow en opencv-python. `knip.py` is dezelfde als bij Scheidingsfabriek.
