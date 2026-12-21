# Speelhal: beelden op de kastschermen

**Bij een visuele update van een kast hoort een nieuw schermbeeld in dezelfde PR.**
Leg een herkenbare scène vast vanuit het echte Modern-spel, voorbij het menu of de
intro. Bewaar geen naam of lokale highscore. Geen externe illustratie of
geladen iframe: de hal gebruikt een kleine WebP per kast. Retro en laadfouten
vallen terug op de bestaande canvasdemo.

Vastleggen en comprimeren vanaf de projectroot (Node met Playwright en Chromium,
Python met Pillow). Gebruik een lege framemap voor deze opname:

```sh
CHROMIUM=/pad/naar/chromium node bronnen/speelhal/halbeelden/vang.cjs \
  site /tmp/halbeelden-nieuw lichtpong
python3 bronnen/speelhal/halbeelden/maak-webp.py /tmp/halbeelden-nieuw \
  site/speelhal/spelbeelden site/speelhal/index.html
```

Vervang `lichtpong` door de kast-id voor een andere kast. Laat die parameter
weg voor alle kasten. Controleer het resultaat visueel. De tweede opdracht
ververst ook de inhoudsversie in de afbeeldings-URL, zodat een bestaande
browsercache niet het vorige beeld laat zien. Streef naar maximaal 480 pixels
breed en 24 kB per bestand. Liggende en staande scènes behouden hun verhouding;
bij de drie staande spellen wordt een uitsnede uit het echte canvas gebruikt.
