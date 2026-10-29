# Weerlab A4a — interactieve klimaatatlas

29 oktober 2026. Gebaseerd op actuele main `f0ba571`, inclusief A3 (#283) en A3.1 (#287, `54fc05b`). Eigen branch `codex/weerlab-a4a-wereldkaart`. Geen merge, hostingwijziging of publicatie.

## Bekijken en beoordelen

```sh
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000/aardrijkskunde/weerlab/wereld.html . De normale Weerlab-pagina heeft een link naar de atlas. De bestaande normale route en `?proef=landschap` blijven werken. Geen nieuwe homepage-tegel of wijziging aan gedeelde sitebestanden.

| Beeld | Desktop 1280 | Tablet 768 | Telefoon 390 |
| --- | --- | --- | --- |
| Klimaatatlas | [desktop](screenshots/wereld-1280.png) | [tablet](screenshots/wereld-768.png) | [telefoon](screenshots/wereld-390.png) |
| Winddiagram | [desktop](screenshots/lagen-2-1280.png) | [tablet](screenshots/lagen-2-768.png) | [telefoon](screenshots/lagen-2-390.png) |
| Neerslagdata | [desktop](screenshots/lagen-4-1280.png) | [tablet](screenshots/lagen-4-768.png) | [telefoon](screenshots/lagen-4-390.png) |
| Alle lagen | [desktop](screenshots/lagen-7-1280.png) | [tablet](screenshots/lagen-7-768.png) | [telefoon](screenshots/lagen-7-390.png) |
| Oefenen | [desktop](screenshots/oefenen-1280.png) | [tablet](screenshots/oefenen-768.png) | [telefoon](screenshots/oefenen-390.png) |
| Regionaal profiel | [desktop](screenshots/regio-1280.png) | [tablet](screenshots/regio-768.png) | [telefoon](screenshots/regio-390.png) |

De klimaat-, tablet-, telefoon-, wind-, neerslag- en regionale profielbeelden zijn visueel bekeken. De kaart is een rustige geografische atlas met echte kustlijnen en rastergrenzen, geen geschilderd regionaal landschap. Visuele en geografische acceptatie blijft aan JT. Op een telefoon is het volledige wereldbeeld een overzicht: zoom in voor kustdetails en gebruik de tekstuele locatieknoppen als alternatief.

## Wat werkt

- Herbruikbare SVG-wereldkaart, geografische kustlijnen, breedte-/lengtelijnen, maximaal 8× zoom, navigatieknoppen, slepen en pinch-zoom. Geen kaartbibliotheek toegevoegd.
- Alle drie lagen onafhankelijk: Köppen A–E (met behoud van alle 30 oorspronkelijke codes), gemiddelde neerslag uit GPCP, en afzonderlijk schematische mondiale winden met ITCZ-referentie.
- Bron, periode en eenheid staan bij de actieve datalaag. De windlaag vermeldt de seizoenafhankelijkheid. Bij gecombineerde klimaat-/regenlagen waarschuwt de interface voor gemengde kleuren.
- Vijf geografisch getoetste voorbeelden: Af, BWh, Csa, Dfc en EF. De groepen worden niet gereduceerd tot deze voorbeelden. De punten zijn gebiedsvoorbeelden, niet het klimaat van een heel land.
- Kaartletters hebben een schermvaste klikzone van 44 × 44 px, focus en `aria-pressed`. Overlappende letters wijken uit; stip en verbindingslijn houden de exacte plaats zichtbaar. Dezelfde locaties zijn als gewone HTML-knoppen beschikbaar.
- Bij selectie verschijnt een compact profiel met kenmerken, neerslagcelgemiddelde, thema en extra water-/winduitleg. De knop **Onderzoek deze regio** opent de regionale profielroute. De kaarttoestand blijft bij terugkeer op dezelfde pagina behouden.
- Regionale profielroute via `#regio=<id>` werkt ook na herladen. Ongeldige ids worden veilig teruggeleid naar de wereldkaart.
- De profielroute zegt zichtbaar dat de regionale simulatie nog niet bestaat. Wie het bestaande gematigde voorbeeldlandschap opent, krijgt opnieuw de afbakening en een teruglink naar het gekozen profiel/wereldkaart. Er wordt geen gematigd model als Sahara- of Groenlandmodel getoond.
- Uitleg, Oefenen en Vrij proberen gebruiken dezelfde kaart. Eerste oefenset: twee vragen per niveau **Basis, Gevorderd, Verdieping**, met hint, fout-/goedfeedback, opnieuw en volgende. Geen leerjaarlabels of claim van een volledig beheersingsleerpad.
- Hoe leer ik dit?: voorspellen, één laag kiezen, vergelijken, verklaren en controleren. Vrij proberen heeft geen opgaven of score.
- Atlaswerkvorm, laagkeuzes, locatie en gegeven antwoorden worden opgeslagen binnen `weerlab_v1.atlas`; bestaande lokale invoer wordt behouden. De gewone route bewaart het atlasveld voortaan mee. Geen tweede opslagsleutel en geen leerlingdata naar buiten. Ook zonder opslag werkt alles. Een herladen pagina bewaart antwoorden, geen scoreclaim of automatisch beheersingsoordeel.
- Statische kaart zonder decoratieve animatie. Reduced motion heeft geen overgangen nodig; de bestaande landschapsbediening blijft behouden.

## Architectuur voor A4b

| Bestand | Verantwoordelijkheid |
| --- | --- |
| `wereld.html`, `wereld.css`, `wereld.mjs` | Atlaspagina, bediening, oefenweergave en routecoördinatie |
| `beeld/wereldkaart.mjs` | Herbruikbare weergave: `maakWereldkaart(host, {onSelect})`, `actie`, `laag`, `select`, `destroy`; geen fysica of oefeningen |
| `beeld/werelddata.mjs` | Gegenereerde landgeometrie, verliesvrije Köppencodes, jaarlijkse GPCP-celwaarden, paletten en bronchecksums |
| `beeld/assets/wereld-*.png` | Twee lokale rasterweergaven uit dezelfde data |
| `klimaatdata.mjs` | Eén rasterdecoder en geografische steekproeven; geen fysisch model |
| `klimaatlocaties.mjs` | Eén register van coördinaten, hoofdgroep/subtype, leerlingkenmerken, onderzoeksthema, landschapintentie en ontbrekende modellen |
| `didactiek/wereld.mjs` | Zes inhoudelijke vragen, hints, verklaringen en niveaus |
| `index.html`, `start.mjs`, `app.mjs` | Alleen atlaslink, gemarkeerde terugroute en behoud van het atlas-opslagveld; geen gewijzigde rekenkern |
| `tests/maak-werelddata.py` | Reproduceerbare voorbereiding van kaartassets; niet op de hosting |

De `landschap`- en `model`-velden in de vijf profielen zijn **intenties met expliciete status**, geen werkende rendererconfiguraties en geen fysische parameters. Ze bevatten daarom geen verzonnen temperaturen, bodemconstanten of sneeuwvoorraden. A4b moet dit contract verbinden met A3.1's losse reliëf-, vegetatie-, kust-, water-, bodem- en atmosfeerlagen. `beeld/klimaatprofielen.mjs::GEMATIGD` blijft de bestaande illustratieve vegetatieconfiguratie, niet een dubbele verzameling wereldklimaten. Geen vijf gekopieerde scènes.

Voor een regio moeten geometrie, registratieankers, talweg, eventuele kust en vegetatie samen worden gevalideerd. De bestaande Gaussdoorsnede en berekende pakketpunten mogen niet stilzwijgend een nieuwe regionale ondergrond voorstellen. GPCP-jaargemiddelden zijn geen invoer voor de lokale neerslagefficiëntie. Mondiale winden zijn geen opschaling van de lokale stuwingsregenkern.

Zie [bronnen, rechten, bewerkingen en reproduceerbaarheid](BRONNEN.md) en [bronchecksums](bronmanifest.json).

## Controles

| Controle | Uitkomst |
| --- | --- |
| Bestaande rekenkern | 1241 controles, 216 rastergevallen geslaagd |
| Adapter, A3, A3.1 | 8 + 8 + 4 tests geslaagd |
| A4a-data/architectuur | 5 tests: echte rastertypen, geografische vakken en landpolygonen, neerslagoriëntatie/contrasten, projectie, alle broncodes, vraagcontract en PNG-pariteit |
| Bron/site en modulesyntax | Geslaagd; bestaande build kopieert alle nieuwe appbestanden |
| Repositorycontrole | Geen fouten; twee bestaande waarschuwingen buiten Weerlab (Massalab/Meetlab) |
| Atlasbrowser | 1280/768/390, alle acht laagcombinaties, vijf locaties, zes opdrachten, tabbehoud, lege/foute/juiste antwoorden, hints/opnieuw, navigatie en herladen |
| Toegankelijkheidsbediening | Focus en echte Enter-selectie, pijltjes/Home/zoom, 44px kaartknoppen, geen horizontale overloop, blocked storage en reduced motion |
| Aanraakbediening | Echte Playwright-taps, slepen en Chromium-touchprotocol met twee vingers voor pinch; geen claim van fysieke apparaattest |
| Opslag | Atlasantwoorden en keuzes overleven herladen; bestaande lokale 2200m-invoer en atlasveld blijven behouden bij bezoek aan gewone route |
| Bestaande normale browser | Uitleg, onderdelen, 0/1500/3000m, wind, lagen, toetsenbord, pauze, opslag en reduced motion geslaagd |
| Bestaande A2/A3/A3.1-browser | Proefmatrix op drie breedtes, A3-invoer/pijlen/feedback en A3.1-laaghergebruik/hoogte/wind/foutpad geslaagd |
| Netwerk en console | Geen onverwachte HTTP-fouten, externe verzoeken of console-/scriptfouten in atlasmatrix |

Logs staan in `controles/`, machineleesbare browserresultaten in `browser-resultaten.json` en `regressie/`. De regressiehelper wijzigt uitsluitend uitvoerpaden in het geheugen; historische tests en referentiebeelden blijven ongewijzigd. Nieuwe regressiebeelden zijn niet nogmaals toegevoegd; de A4a-screenshots staan hierboven. De testserver beantwoordt alleen de bestaande ontbrekende `/favicon.ico` met 204, zoals in eerdere fasen.

Snelle controles:

```sh
python3 bronnen/weerlab/build.py
node bronnen/weerlab/tests/model.mjs
node bronnen/weerlab/tests/illustratie.mjs
node bronnen/weerlab/tests/waterkringloop.mjs
node bronnen/weerlab/tests/landschap.mjs
node bronnen/weerlab/tests/wereld.mjs
python3 bronnen/weerlab/tests/structure.py
python3 tools/controleer.py
```

Op expliciet verzoek browsercontrole:

```sh
python3 bronnen/weerlab/tests/wereld-browser.py
python3 bronnen/weerlab/tests/regressie-a4a.py normaal
python3 bronnen/weerlab/tests/regressie-a4a.py proef
python3 bronnen/weerlab/tests/regressie-a4a.py a3
python3 bronnen/weerlab/tests/regressie-a4a.py a31
```

Niet getest: fysieke telefoon/tablet/digibord, Safari, echte schermlezer, leerlingproef, formele WCAG-audit en alle browsers van andere apps. Er is geen pixelgelijkheid van de volledige oude pagina geclaimd: deze heeft bewust een atlaslink erbij gekregen. De rekenkern, panorama, assets, modeladapter en A3-didactiek zijn ongewijzigd.

## Parallel werk en GO/NO-GO

Bij voorbereiding gecontroleerd: actuele main met A3/A3.1; open PR's #291 en #292 betreffen uitsluitend Rekenlab. Ook de remote Codex-/Claude-branches geïnventariseerd. Geen open Weerlab-PR of nieuwe overlappende implementatie aangetroffen. Historische Weerlab-branches zijn niet gecherry-pickt. Geen andere app aangepast.

**GO voor visuele en geografische beoordeling van A4a door JT. Voorwaardelijk GO voor A4b na die beoordeling:** de atlas, vijf profielen, terugroute en gedeelde A3.1-architectuur bieden de ingang voor één parametriseerbare regionale scène.

**NO-GO voor volledige regionale fysica, vervanging van de normale route, merge of publicatie op basis van deze oplevering.** Voor A4b eerst per regio de scène/registratie en het profielcontract valideren. Voor A4c afzonderlijke onderbouwing en tests voor waterbalans, energiebalans, sneeuw-/ijsvoorraad, dooi en seizoensdynamiek. JT beoordeelt eerst kust-/klimaatweergave, de vijf voorbeeldposities, mobiele leesbaarheid en de regionale afbakening. Geen automatische merge of publicatie ingesteld.
