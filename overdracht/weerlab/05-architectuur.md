# 5. Technische architectuur

Binnen de vaste grenzen van de site: gewone html/css/js, geen framework, geen bouwstap op de server, niets van buiten, alles relatief. De aanpak volgt het **Waterlab**, dat op 23 oktober al zo is gebouwd en getest.

## 5.1 Mappen

```
bronnen/weerlab/              bron (komt niet online)
  kern/                       rekenkern, zonder enige kennis van het scherm
    pakketje.mjs              luchtpakketje over de doorsnede (§3.2)
    landschap.mjs             doorsnede: terreinhoogte langs x, voorraden
    waterbalans.mjs           schematische verdeling over voorraden, sluitende balans
    verdamping.mjs            Dalton-richting (fase 3)
    eenheden.mjs              constanten met eenheid en bron
  zoom/                       moleculaire en druppel-deelmodellen
    h2o.mjs                   kopie van Waterlab-definitie (test bewaakt gelijkheid)
    verdamping.mjs  condensatie.mjs  druppels.mjs
  beeld/                      tekenen; leest toestand, verandert niets
    landschap-svg.mjs  zoom-2d.mjs  zoom-3d.mjs  meetpaneel.mjs
  didactiek/                  teksten, opdrachten, hints, feedback per niveau (data)
    basis.mjs  gevorderd.mjs  verdieping.mjs
  app.mjs                     centrale toestand, tabbladen, opslag
  index.html  style.css
  build.py                    kopieert naar site/, .mjs → .js (zoals Waterlab)
  tests/                      model-, structuur- en browsertests
  BOUWEN.md
site/aardrijkskunde/weerlab/  gebouwde publicatiekopie
```

Later erbij, zonder de kern om te bouwen: `kern/scenario.mjs` + `data/klimaat.json` (wereldkaart), `beeld/landschap-3d.mjs`, `kern/circulatie.mjs` (weersystemen).

## 5.2 Eén toestand, één richting

```
invoer (schuiven, klikken) → app.mjs → kern rekent → toestand
                                                    ↓
                       beeld/landschap, meetpaneel, zoom tekenen alleen
```

- De **kern** is pure functies: invoer erin, uitkomst eruit. Geen `document`, geen `window`. Daardoor met Node te testen zonder browser.
- Het **beeld** wijzigt nooit modelgegevens (zelfde regel als Waterlab).
- De **didactiek** is data: teksten en opdrachten staan los van de code. JT kan teksten laten nakijken zonder code te lezen.
- Tabbladen en niveaus lezen dezelfde toestand. Wisselen bewaart alles.

## 5.3 Techniek per onderdeel

| Onderdeel | Keuze | Waarom |
|---|---|---|
| Landschap | **SVG** | Schaalt scherp op digibord en telefoon; elk onderdeel is een element met naam, focus en klik; geen renderlus nodig. |
| Waterstroompijlen | SVG + CSS-animatie (`stroke-dashoffset`) | Licht, pauzeerbaar via `animatie-bediening.js` (die pauzeert CSS-animaties al). Bij verminderde beweging stil. |
| Meetpaneel | SVG-grafiek | Zelfde reden; geen grafiekbibliotheek nodig. |
| Moleculaire zoom 2D | **SVG** bij ≤ 60 moleculen | Waterlab doet dit al met 24 moleculen; scherp en toegankelijk. Canvas alleen als metingen op een telefoon te traag blijken. |
| Moleculaire zoom 3D | three.js 0.160 via `gedeeld/ruimte-viewer.js` | Bestaande, geteste viewer met camerabediening en WebGL-uitval naar 2D. |
| 3D-landschap (later) | three.js, eigen hoogteveld | Pas als de kern ook in de breedte rekent. |
| Wereldkaart (later) | SVG met eigen of publiek-domeinkaart | Geen tegels of kaartdienst van buiten. |
| Animatieklok | `gedeeld/animatie-bediening.js` | Eén pauzeerbare klok voor 2D en 3D; verplicht volgens de 3D-standaard. |

## 5.4 Prestaties op telefoons
- Rekenkern: één pakketje over 50 km met stap 10 m is ± 5000 stappen; dat duurt minder dan een milliseconde. Opnieuw rekenen bij elke schuifbeweging kan.
- Geen continue renderlus in het landschap. Alleen de pijlen bewegen (CSS).
- Zoom: animatie alleen als het paneel open en zichtbaar is; pauze bij verborgen tabblad (zoals Waterlab).
- 3D pas laden als de leerling op 3D klikt (dynamische `import`), zodat de eerste lading klein blijft.
- Richtwaarde: hele app zonder three.js kleiner dan 300 kB.

## 5.5 Opslag
- `localStorage`, sleutel `weerlab_v1`, één JSON-object: niveau, lagen, schuiven, voorspellingen, opdrachtbewijs.
- Altijd in `try { } catch`; ongeldige JSON wordt genegeerd. De app werkt zonder opslag.

## 5.6 Klimaatparameters (later)
- `data/klimaat.json`: per gebied naam, coördinaten, station, periode, bron (URL en datum geraadpleegd), waarden met eenheid, en welke modelschuiven ze zetten.
- Waarden alleen uit gemeten normalen. Een test weigert een gebied zonder bron.

## 5.7 Tests
Zelfde opzet als Waterlab (`bronnen/waterlab/tests/`).

**Wetenschappelijk (Node, `tests/model.mjs`)**
- Referentiewaarden uit [referentie-regenschaduw.md](referentie-regenschaduw.md) binnen 0,2 °C en 0,05 g/kg.
- Behoud van water in pakketje en waterbalans.
- RV ≤ 100 % overal; monotonie (hogere berg → meer regen loefzijde, warmer lijzijde).
- Natadiabatische waarden bij 0, 10, 20 °C tegen tabelwaarden uit de literatuur.
- Gevoeligheid stapgrootte < 0,1 °C.
- Moleculaire zoom: warmer water → statistisch meer ontsnappingen (vaste toevalsgenerator, dus herhaalbaar); H₂O-definitie gelijk aan Waterlab.

**Structuur (Python)**: bron en site gelijk na bouwen; geen externe verwijzingen; alle teksten per niveau aanwezig; elk getal in de didactiek heeft een soort (berekend/klimaat/schematisch).

**Browser (Playwright, zoals Waterlab)**: op 1280 en 390 px alle tabbladen, niveaus, lagen, schuiven, zoom 2D/3D, toetsenbord, verminderde beweging, geblokkeerde opslag, WebGL-uitval; geen consolefouten, geen externe verzoeken, geen horizontaal scrollen. Daarnaast `tools/controleer.py` en `tools/browsertest.py`.

Geen nieuwe GitHub-workflow (AGENTS.md §3). Tests draaien lokaal en via de bestaande controles.

## 5.8 Hergebruik zonder wijzigen
- `gedeeld/oefenlab.css`, `lettertypen.css`, `terug.js`, `animatie-bediening.js`, `ruimte-viewer.js`, `ruimte.css`, three.js 0.160.
- Uit Waterlab: H₂O-definitie en kleuren, bouwscript en testopzet (gekopieerd, Waterlab blijft ongewijzigd).
- Niets in `site/gedeeld/` aanpassen. Mist er iets gedeelds, dan als voorstel in de pull request.
