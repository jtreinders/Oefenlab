# Beeldvernieuwing van het landgoed

Het goedgekeurde heldere landgoedpalet is de standaard. De gevel is een
buitenweergave van de begane grond; bestaande kamers en verdiepingen blijven
bereikbaar onder **Huis**. Schakel de gevel uit om de plattegrond te zien.
De natuurstenen tegels zijn het bestaande tuinpad, geen nieuw artikel.
Op eigen kavels bepaalt de speler zelf waar het pad ligt en welke projecten
gebouwd zijn. Er worden geen tegels, projecten of betaalfases toegevoegd aan
bestaande opgeslagen landgoederen. Het afzonderlijke **Voorbeeldlandgoed**
toont de goedgekeurde opstelling zonder echte opslag of aankopen.

De bestaande fases van zwembad (4), voetbalveld (3) en kleine tribune (3)
hebben nieuwe WebP's voor alle vier de draaiingen. De atlas gebruikt het
bestaande formaat 1024×768 en anker (512,240); de passendheidscontrole en de
bouwprijzen zijn ongewijzigd. De vier open tribune-afbeeldingen worden alleen
gebruikt bij de weergaveknop **Kijk onder het tribunedak**. Onderzoeksprofielen
en de 2:1-illustratie van de tegel zijn ongewijzigd.

## Beelden opnieuw maken

Vanuit de repo-root, met Python, Node, Playwright Chromium en ImageMagick:

```sh
python3 bronnen/rekenhuis/landgoed-kwaliteit/maak-zwembad.py /tmp/landgoed-vectors
node bronnen/rekenhuis/landgoed-kwaliteit/maak-sport.mjs /tmp/landgoed-vectors
node bronnen/rekenhuis/landgoed-kwaliteit/maak-webp.cjs /tmp/landgoed-vectors site/wiskunde/rekenhuis/assets/landgoed
python3 bronnen/rekenhuis/bouw-browser.py
```

De site heeft geen bouwstap op de server nodig. De WebP’s liggen in de repo.
