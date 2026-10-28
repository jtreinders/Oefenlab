# Verificatie 6A-5D

Onderzoek gestart 26 oktober, afgerond 27 oktober 2026. Git-basis
`b13870e8aaf70ce49d56935455955116973d41ac`; main bij hervatten opnieuw opgehaald,
zelfde SHA. Eigen branch `ontwerp/reken-bouw-6a-5d-huisomgeving`.

## Uitgevoerd onderzoek

- AGENTS volledig gelezen, actuele werkafspraken en relevante Rekenhuis-/6A-5B-
  overdrachten, visuele standaard en goedgekeurde conceptafbeelding onderzocht.
- Broninspectie van de huis-/landgoedrenderers, assetgeneratoren, resolver,
  afbeeldingmetadata, camera/input, UI, catalogus en opslag-/transactieroute.
- Nieuwe geïsoleerde Chromium-nulmeting: 1280 × 900, 768 × 1024 en 390 × 844,
  DPR1, `/usr/bin/chromium`, Playwright via bestaande ontwikkelomgeving.
  De fixture is de bestaande `houseExample()` uit
  `bronnen/rekenhuis/tests/house-example.mjs`. Dezelfde gegenereerde JSON is per
  viewport in een nieuwe context onder `rekenhuis_v1` geladen. Deze bewoonde
  fixture is geen doorsnee leerlingvoortgang of representatieve prestatiemeting.
- `#world`-rechthoek via `bounding_box()` gemeten direct na zichtbare
  `[data-house-room]`; full-page screenshots staan in `beelden/huidig-*.png`.
  [nulmeting.json](nulmeting.json) bevat maten, overflow en paginafouten. Op alle
  drie breedtes geen horizontale overflow/JS-paginafout; huis onder de eerste fold.
- Vijf schermschetsen via echte Chromium geopend en naar PNG gerenderd.
  [schetscontrole.json](schetscontrole.json): geen HTTP ≥400 of paginafouten.
  PNG's visueel bekeken voor desktop en mobiel; de schetsen zijn niet interactief.
  Bestaande kamerlabels zijn in de schetsen weggelaten om de rustigere compositie
  te tonen; dezelfde labels zijn via de voorgestelde keuze/focus/lijst bereikbaar.

De schetsen zijn gemaakt uit één statische `floorContent(houseExample())`-
export, met nieuwe navigatie-/paneelvlakken eromheen. Bestaande assets laden
relatief uit de app. Het zijn geen nieuwe illustraties of beelden van werkende
5D-software. PNG-exports zijn zelfstandig in GitHub te bekijken; de SVG's zijn
bewerkbaar en gebruiken bij lokaal openen via HTTP de bestaande app-assets.

## Reproduceren

Vanuit repositoryroot:

```sh
python3 -m http.server 8065 --bind 127.0.0.1 --directory .
```

Met een Python-omgeving met Playwright en Chromium:

```sh
python3 overdracht/reken-bouw-6a-5d/controleer-schetsen.py
```

Het script schrijft alleen de vijf PNG-exports en `schetscontrole.json` in deze
ontwerpmap. Het opent geen spel of persoonlijke browsercontext. Standaard
Chromium-pad `/usr/bin/chromium`, lokale server poort 8065. De bron-SVG's bevatten
geen scripts of verwijzingen naar externe domeinen.

De nulmeting kan opnieuw worden opgebouwd door `houseExample()` als JSON te
exporteren, per viewport met `context.add_init_script` uitsluitend die fixture
in een nieuwe browsercontext te laden en
`/site/wiskunde/rekenhuis/index.html` op bovengenoemde server te openen.
Geen bestaande screenshots, fixtures of app-bestanden vernieuwen.

## Controles en begrenzing

- `python3 tools/controleer.py`: 113 HTML-bestanden, 44 onderdelen, **Alles in orde**.
- `python3 bronnen/rekenhuis/bouw-browser.py --check`: **39 browsermodules in orde**.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: **82 geslaagd, 0 fouten, 0 overgeslagen**, circa 54 seconden. Ruwe uitvoer: [model-resultaat.txt](model-resultaat.txt).
- Scope-/link-/SVG- en whitespacecontrole uitgevoerd vóór commit; alleen nieuwe
  bestanden binnen deze overdrachtsmap toegestaan.

Geen appwijziging, dus geen nieuwe functionele 5D-browserregressie of volledige
sitebrede `tools/browsertest.py` uitgevoerd. De screenshots van huidige app en
statische schetsen zijn geen bewijs van werkende nieuwe standen of panelen.
Geen WebKit-, axe-, fysieke tablet-, schermlezer- of leerlingproef in deze ronde.
Geen nieuwe benchmark van SVG versus WebP/3D; bestaande 4C-metingen blijven
historisch bewijs. Nieuwe vergelijkbare metingen horen bij de uitgewerkte proef.

De eerste Git-fetch kon de sandboxproxy niet bereiken; via ondersteunde extra
toegang kon main normaal worden opgehaald. Ook localhost-browserproeven hebben
extra toegang gebruikt. Een modelsuitepoging binnen de beperkte sandbox leverde
geen resultaat op; de gecontroleerde herhaling wordt afzonderlijk gerapporteerd.
Geen rechten, systeeminstellingen, workflows of dependencies in repository aangepast.

## Samenloop en navigatie

5B-merge #235 is op main teruggedraaid door `9e93c7a`; #238 is nog concept en bij
onderzoek niet mergeable. De geplande 5D-hoofdnavigatie volgt de ontwikkelde
5B-versie, maar implementeert of herstelt haar niet. Eerst definitieve
vertrek-/routecontrole vrijgeven vóór 5D-uitvoering. Andere open PR's staan in
het ontwerp. Deze documentatie verandert geen gedeelde bestanden en vereist
geen merge van die PR's.
