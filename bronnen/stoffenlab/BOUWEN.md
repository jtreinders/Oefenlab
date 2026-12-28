# Zo bouw je de zes labs opnieuw

Nodig: Python 3. Voor de tests ook Node met Playwright en Chromium.

## Wat er in de map staat

| Bestand of map | Inhoud |
|---|---|
| `src/shell.html` | Het HTML-geraamte. `/*CSS*/` en `/*JS*/` worden ingevuld. |
| `src/*.js` | De broncode. Volgorde (zie `jsfiles` in `build.py`): viz, zoom, apps, items1–3, core, verken, uitleg, stap, walks, items4, onderdeel, rekenen, concentratie, deeltjes, deel3d, onderbouw. |
| `src/ghs.js`, `src/fotos.js` | Pictogrammen en foto's als data-URI. Alleen het Stoffenlab krijgt ze; de andere labs krijgen lege objecten. |
| `src/lab-extra.css` | Alleen de opmaak die bij deze labs hoort. De rest komt uit `site/gedeeld/oefenlab.css` en `lab.css`. |
| `oefenlab.css` | Kopie van de site-stijl (alleen voor de losse versie). |
| `tests/` | Testscripts (Playwright). |

## Waar je wat aanpast

- **Welke onderdelen een lab heeft, in welke groep, en de links tussen de labs**: `src/apps.js` (`APPS`, `MORE`).
- **Titel, beschrijving en voorbeeld van elk onderdeel**: `ALL_LEVELS` in `src/core.js`.
- **Opgaven**: `GEN.<id>`. Een functie geeft `{key,label,prompt,steps,view}` terug. De stappen zijn `ch(...)` (kiezen), `nf(...)` (getal invullen) of `rw(...)` (rijen kiezen).
- **Uitleg-stappen**: `buildWalks()`. Die wordt per bestand uitgebreid, onder meer in `rekenen.js` en `deel3d.js`.
- **Hulpknoppen onder een uitlegstap**: `src/uitleghulp.js`, met de `uid` van de stap als sleutel. Een nieuwe stap krijgt een vaste `uid` en hulp of een reden (`geen`). Alleen de labs in `HULP` in `build.py` krijgen de knoppen. Controle: `node bronnen/uitleghulp/controle.mjs`. De animaties van Atomen en ionen en Materiaaleigenschappen staan bovenin dat bestand en gebruiken `site/scheikunde/uitlegbeeld.js` (`HULP_BEELD` in `build.py`). De animaties van Stoffen en Volume bepalen staan in `site/scheikunde/stoffen-hulpbeelden.js`; verander je alleen een tekening, dan hoef je niet te bouwen.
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

## Controle: komt `site/` overeen met de bron?

```sh
python3 bronnen/stoffenlab/build.py --check
```

Bouwt in een tijdelijke map en vergelijkt de zes gegenereerde bestanden (`scheikunde/stoffenlab|scheidingslab|meetlab|deeltjeslab.html`, `natuurkunde/gaslab|materialenlab.html`) bytegewijs met `site/`. Er wordt niets geschreven (ook niet in `out/`). Bij een ontbrekend of afwijkend bestand volgt een foutstatus (1) met de bestandsnaam. `out/los/` en andere bestanden in `site/` vallen buiten de controle. Tests van de controle zelf: `python3 bronnen/stoffenlab/tests/build-check.py`.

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

## Niveau onderbouw (Stoffenlab)

Het Stoffenlab heeft drie niveaus: **onderbouw | vmbo | havo/vwo**. De onderbouw volgt Nova NaSk 1-2 vmbo-KGT
hoofdstuk 2 *Stoffen*. Een onderdeel met de tag `:o` in `apps.js` hoort alleen bij de onderbouw.

- Onderbouw-onderdelen die een vmbo-onderdeel hergebruiken staan in `ONDER_ALIAS` (core.js), bijvoorbeeld
  `orho → rho`. Ze krijgen dezelfde opgaven (altijd met niveau `vmbo`), hetzelfde Vrij proberen en dezelfde Uitleg.
  Eigen titels of beschrijvingen zet je in `ONDER_TEKST`.
- Nieuwe onderdelen die alleen bij de onderbouw horen, staan in `src/onderbouw.js` (opgaven in `GEN`, Vrij proberen
  in `LABFN`, Uitleg in `EXTRA_WALKS`).
- De niveauknop *onderbouw* verschijnt alleen in een lab met `:o`-onderdelen. Voortgang staat apart (`PROG.onder`).
- Het vangnet (`tests/vangnet.cjs`) bewaakt dat vmbo en havo/vwo gelijk blijven.

### Niveau uit de link

`?niveau=onder|vmbo|havo` kiest het niveau bij openen (en bewaart het). Zo linken *Zo leer je dit*
(`lab=stoffenlab-onderbouw`) en de oude Stoffenonderzoekslab-link naar de onderbouw. De knop
*Zo leer je dit* wijst bij onderbouw naar `leren/index.html?lab=stoffenlab-onderbouw`, anders naar `lab=stoffenlab`
(zie `paintNiv()` in `src/core.js`).

## Onderdeel Concentratie (Meetlab)

`src/concentratie.js`: opgaven (`GEN.cn`), uitleg met foto's uit `site/img/meten/concentratie/`, samenvatting en Vrij proberen.
Titel en beschrijving staan in `ALL_LEVELS.cn` (`src/core.js`), de plek in het leerpad in `src/apps.js`.
Snelle controle (zonder vaste aantallen): `node bronnen/stoffenlab/tests/concentratie.cjs`.

## Kernbeeld (Atomen en ionen)

`src/kernbeeld.js` en `src/kernbeeld.css` gaan alleen naar `deeltjeslab.html`. Ze voegen bij *Atoommodel* in Vrij proberen
de keuze *van stof naar kern* toe, met het gedeelde `site/gedeeld/kernbeeld.js`. In de losse versie laadt dat beeld niet; daar verschijnt een melding.
Snelle controle: `node --test bronnen/stoffenlab/tests/kernbeeld.test.mjs`.
