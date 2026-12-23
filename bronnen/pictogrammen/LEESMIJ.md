# Officiële GHS- en ISO 7010-pictogrammen

Alle bestanden komen van Wikimedia Commons en staan daar als **publiek domein** (licentie gecontroleerd en
bestanden opgehaald op 23-12-2026). De GHS-pictogrammen zijn daar gemaakt uit de EPS-bestanden op de website van de
UNECE, de VN-organisatie achter GHS. De ISO-norm zelf is niet vrij; we gebruiken alleen de vectortekening.

| Bestand in `svg/` | Betekenis | Versie op Commons | Bron |
|---|---|---|---|
| GHS-pictogram-acid.svg | GHS05 corrosief (bijtend) | 2016-01-22 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-acid.svg |
| GHS-pictogram-bottle.svg | GHS04 gassen onder druk | 2010-07-08 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-bottle.svg |
| GHS-pictogram-exclam.svg | GHS07 schadelijk / irriterend | 2022-06-16 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-exclam.svg |
| GHS-pictogram-explos.svg | GHS01 explosief | 2010-07-08 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-explos.svg |
| GHS-pictogram-flamme.svg | GHS02 ontvlambaar | 2022-01-07 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-flamme.svg |
| GHS-pictogram-pollu.svg | GHS09 gevaarlijk voor het waterrijk milieu | 2016-01-22 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-pollu.svg |
| GHS-pictogram-rondflam.svg | GHS03 oxiderend | 2010-07-08 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-rondflam.svg |
| GHS-pictogram-silhouette.svg | GHS08 op lange termijn gezondheidsgevaarlijk | 2016-01-22 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-silhouette.svg |
| GHS-pictogram-skull.svg | GHS06 giftig | 2016-01-22 | https://commons.wikimedia.org/wiki/File:GHS-pictogram-skull.svg |
| ISO_7010_E002.svg | Nooduitgang (rechts), ISO 7010 E002; tekening MaxxL | 2026-04-03 | https://commons.wikimedia.org/wiki/File:ISO_7010_E002.svg |

## Waar ze staan

| Onderdeel | Bestand |
|---|---|
| Oefentoetsen (`fig:'ghs:…'`) | `bronnen/toetslab/src/banken/_beelden.js`, daarna het Toetslab bouwen |
| Presentatie Stoffen en mengsels | `site/presentatielab/dias/stoffen-en-mengsels.dias.js` |
| Zuren en basen | `site/scheikunde/zuren-basen/index.html` |
| Veilig werken (nooduitgang) | `site/natuurkunde/veilig-werken/borden.js` |
| Stoffenonderzoekslab (gearchiveerd) | `site/natuurkunde/stoffenonderzoekslab/ghs.js` en `ghs.mjs` |

De borden van Gereedschap en machines hebben hun eigen map: `bronnen/gereedschap/borden/`.

**Stoffen doet nog niet mee.** Dat is een referentielab; `bronnen/stoffenlab/src/ghs.js` verandert pas na apart
akkoord van JT (#1864).

## Bouwen

```sh
python3 bronnen/pictogrammen/bouw.py          # invullen
python3 bronnen/toetslab/build.py             # oefentoetsen opnieuw bouwen
python3 bronnen/pictogrammen/bouw.py --check  # alleen controleren
```
