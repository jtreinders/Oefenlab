# Zo bouw je de zes labs opnieuw

Nodig: Python 3. Voor de tests ook Node met Playwright en Chromium.

## Wat er in de map staat

| Bestand of map | Inhoud |
|---|---|
| `src/shell.html` | Het HTML-geraamte. `/*CSS*/` en `/*JS*/` worden ingevuld. |
| `src/*.js` | De broncode. Volgorde (zie `jsfiles` in `build.py`): viz, zoom, apps, items1–3, core, verken, uitleg, stap, walks, items4, onderdeel, rekenen, deeltjes, deel3d. |
| `src/ghs.js`, `src/fotos.js` | Pictogrammen en foto's als data-URI. Alleen het Stoffenlab krijgt ze; de andere labs krijgen lege objecten. |
| `src/extra.css`, `audit.css`, `theme.css` | Stijl bovenop de site-stijl. |
| `oefenlab.css` | Kopie van de site-stijl (alleen voor de losse versie). |
| `ref/massa.css` | Basisstijl van het Massalab (andere app), gebruikt als onderlaag. |
| `tests/` | Testscripts (Playwright). |

## Waar je wat aanpast

- **Welke onderdelen een lab heeft, in welke groep, en de links tussen de labs**: `src/apps.js` (`APPS`, `MORE`).
- **Titel, beschrijving en voorbeeld van elk onderdeel**: `ALL_LEVELS` in `src/core.js`.
- **Opgaven**: `GEN.<id>`. Een functie geeft `{key,label,prompt,steps,view}` terug. De stappen zijn `ch(...)` (kiezen), `nf(...)` (getal invullen) of `rw(...)` (rijen kiezen).
- **Uitleg-stappen**: `buildWalks()`. Die wordt per bestand uitgebreid, onder meer in `rekenen.js` en `deel3d.js`.
- **Samenvattingen**: `SAMV`.
- **Vrij proberen**: `LABFN[id]`.
- **Afbeeldingenbibliotheek** (`site/afbeeldingen/`): welke labs de stijl en `koppelingen.js` laden staat in `AFB_CSS` en `AFB_JS` in `build.py`; de lege plekken onder het beeld maakt `toonAfbeeldingen()` in `src/core.js`. Het blok met atoomvoorbeelden van het Deeltjeslab staat in `ATOOMVOORBEELDEN` in `build.py`.
- **Let op:** pas nooit alleen de html in `site/` aan. Verander de bron en bouw opnieuw; anders gaat je wijziging bij de volgende bouw verloren.

## Bouwen

De twee oorspronkelijke vaste paden zijn al vervangen door paden naast het
bouwscript. Er hoeft niets meer in de bron te worden aangepast. Voer bij voorkeur
een kopie van deze bronmap in een tijdelijke werkmap uit:

```sh
python3 build.py
```

Resultaat:
   - `out/site/scheikunde/*.html` en `out/site/natuurkunde/*.html`: dit gaat naar `site/`.
   - `out/los/*.html`: losse versies met alles ingebouwd. Ze laden Google Fonts en three.js van jsDelivr, dus ze zijn niet voor de site bedoeld.
5. Het kaartplaatje maak je met `tests/card.js`. Het staat al in `site/img/deeltjeslab.jpg`.

## Testen

Pas in de scripts de paden aan: ze verwijzen nu naar `/home/claude/stoffenlab/out/los/`.

```bash
NODE_PATH=$(npm root -g) node tests/t11.js meetlab        # alle opgaven, uitleg en labs, foutteller
NODE_PATH=$(npm root -g) node tests/t2_meetlab.js         # animaties afspelen
NODE_PATH=$(npm root -g) node tests/t13.js meetlab        # telefoonbreedte, horizontaal scrollen
```

- **3D testen**: start een webserver in een map met `gedeeld/three/`, `terug.js` en `scheikunde/*.html`. Bijvoorbeeld:
  ```bash
  python3 -m http.server 8765
  ```
  Draai daarna `tests/shot3d.js`. Chromium heeft software-WebGL nodig (`--use-gl=swiftshader`).

## Vangnet: bestaande vragen blijven gelijk

`tests/vangnet.cjs` legt van elk onderdeel (vmbo en havo/vwo, alle drie de hulpstanden) een vaste reeks
vragen vast in `tests/vangnet/`. Draai het na elke wijziging aan de bron en de herbouw:

```sh
node bronnen/stoffenlab/tests/vangnet.cjs
```

Faalt het, dan is een bestaande vraag veranderd. Dat mag alleen met akkoord van JT; leg daarna opnieuw
vast met `--bijwerken`. Nieuwe niveaus en nieuwe onderdelen tellen niet mee. Duur: een paar seconden.
