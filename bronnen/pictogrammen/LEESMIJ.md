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
| ISO_7010_M004.svg | Oogbescherming verplicht (kopie uit bronnen/gereedschap/borden) | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_M004.svg |
| ISO_7010_M011.svg | Handen wassen verplicht | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_M011.svg |
| ISO_7010_P002.svg | Roken verboden | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_P002.svg |
| ISO_7010_P003.svg | Vuur, open vlam en roken verboden | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_P003.svg |
| ISO_7010_P011.svg | Niet met water blussen | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_P011.svg |
| ISO_7010_E011.svg | Oogspoelfles | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_E011.svg |
| ISO_7010_F001.svg | Brandblusser | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_F001.svg |
| ISO_7010_E002.svg | Nooduitgang (rechts), ISO 7010 E002; tekening MaxxL | 2026-04-03 | https://commons.wikimedia.org/wiki/File:ISO_7010_E002.svg |
| ISO_7010_E003.svg | Eerste hulp; tekening MaxxL, bewerkt door AnonMoos | 2026-12-27 | https://commons.wikimedia.org/wiki/File:ISO_7010_E003_-_First_aid_sign.svg |

| Bestand in `png/` (360 × 360) | Betekenis | Opgehaald | Licentie op de bronpagina | Bron |
|---|---|---|---|---|
| ISO_7010_M013.png | Gelaatsbescherming verplicht | 2026-12-27 | publiek domein | https://commons.wikimedia.org/wiki/File:ISO_7010_M013.svg |
| ISO_7010_E012.png | Veiligheidsdouche; tekening MaxxL | 2026-12-27 | publiek domein (officieel werk, § 5 UrhG) | https://commons.wikimedia.org/wiki/File:ISO_7010_E012.svg |
| ISO_7010_F016.png | Blusdeken; tekening Clemenspool | 2026-12-27 | CC0 1.0 | https://commons.wikimedia.org/wiki/File:ISO_7010_F016.svg |

## Waar ze staan

| Onderdeel | Bestand |
|---|---|
| Oefentoetsen (`fig:'ghs:…'`) | `bronnen/toetslab/src/banken/_beelden.js`, daarna het Toetslab bouwen |
| Presentatie Stoffen en mengsels | `site/presentatielab/dias/stoffen-en-mengsels.dias.js` |
| Zuren en basen | `site/scheikunde/zuren-basen/index.html` |
| Veilig werken (nooduitgang) | `site/natuurkunde/veilig-werken/borden.js` |
| Stoffenonderzoekslab (gearchiveerd) | `site/natuurkunde/stoffenonderzoekslab/ghs.js` en `ghs.mjs` |

De borden van Gereedschap en machines hebben hun eigen map: `bronnen/gereedschap/borden/`.

| Stoffen (alle negen GHS-symbolen en de borden) | `bronnen/stoffenlab/src/ghs.js`, daarna `python3 bronnen/stoffenlab/build.py` |

**Borden in Stoffen.** Alle twaalf borden komen van ISO 7010-tekeningen op Wikimedia Commons. Van M013, E012 en F016 weigerde Wikimedia de svg (HTTP 429). Daarvoor staat in `png/` een verkleinde versie van de png die Commons van hetzelfde bestand maakt. Zet je later de svg in `svg/`, dan gaat die voor. De licentie is op 28-12-2026 op de bronpagina gecontroleerd voor M013, P003, P011, E003, E011, E012, F001 en F016. M004 is op 19-12-2026 gecontroleerd bij Gereedschap. Nog niet te openen (HTTP 429): M011 en P002, uit dezelfde reeks.

## Bouwen

```sh
python3 bronnen/pictogrammen/bouw.py          # invullen
python3 bronnen/toetslab/build.py             # oefentoetsen opnieuw bouwen
python3 bronnen/pictogrammen/bouw.py --check  # alleen controleren
```
