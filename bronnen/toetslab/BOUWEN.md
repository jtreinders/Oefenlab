# Zo bouw je het Toetslab opnieuw

## Vraagselectie per leerdoel (#645)

De motor filtert eerst op niveau, leerjaar, moeilijkheid, vraagtype en gekozen
leerdoelen. Gericht oefenen past ook het filter uit het advies toe. De motor
kiest steeds een leerdoel met zo weinig mogelijk gekozen vragen en wisselt bij
gelijke aantallen de volgorde willekeurig per poging. De ingestelde rekenreserve
kan die verdeling begrenzen. Gekozen vragen staan in leerdoelvolgorde en vragen
bij één informatieblok blijven bij elkaar in de volgorde van de bank.

Per poging komt één vraag per familie in de toets, ook bij ‘alle’. Zijn er
minder geschikte families dan gevraagd, dan toont het keuzescherm vooraf de
kortere toetslengte. Bij een lege keuze is starten uitgeschakeld. Bij een
volgende poging kan opnieuw een vraag uit dezelfde familie voorkomen.

Het bankformaat is uitgebreid met de optionele velden `familie` en
`rekenminimum`. Alle bestaande vraag-id's en opslag blijven bruikbaar. De
rekenreserve is ingesteld op de bestaande rekenleerdoelen en voor de banken
Vergelijkingen en Krachten. De drie taalbanken gebruiken de standaard zonder
reserve. Geef nieuwe, uitwisselbare varianten expliciet dezelfde familie.
Los geschreven vragen behouden hun eigen id als familie.
Zie [het bankformaat](src/banken/LEESMIJ.txt).

```sh
node --test bronnen/toetslab/tests/selectie.cjs
```

## Taalbanken klas 1–2 (12 november 2026)

Drie vaste banken: Nederlands, Duits en Frans, elk 40 vragen. De optionele
woordinstelling `exact:'taal'` beoordeelt spelling/accents strikt; bestaande
woordvragen houden hun eerdere gedrag. `jaarKeuze:true` geeft vaste banken
leerjaarfilters zonder generatorcontract.

```sh
node bronnen/toetslab/tests/talen.cjs
python3 bronnen/toetslab/tests/talen-browser.py --browser /usr/bin/chromium
```

`talen-antwoorden.cjs` is de apart geredigeerde referentielijst. Voor een
scorevergelijking met de motor vóór deze uitbreiding: schrijf die motor uit
Git naar een tijdelijk bestand en geef `TOETSLAB_TALEN_BASIS_ENGINE=/tmp/...`
mee aan `talen.cjs`. De browsercontrole gebruikt de referentielijst, vier
breedtes, echte invoer/keuzeknoppen, accentknoppen en geblokkeerde opslag.
Touch is emulatie. Zie [inhoud, rubrics en testresultaten](../../overdracht/toetslab-talen-onderbouw.md).

## Acceptatie vergelijkingen en krachten (11 november 2026)

Hergebruik eerst de onderstaande onafhankelijke modeltests voor beide banken.
De lichte aanvullingen controleren 96 families zonder de grote seedtests of
vierbreedtesuites opnieuw vanuit een andere test te starten:

```sh
node bronnen/toetslab/tests/acceptatie.cjs
python3 bronnen/toetslab/tests/acceptatie-browser.py
```

De eerste test controleert aanvullende fout-/deelantwoorden en toleranties;
de tweede bewaart oudere geschiedenis, controleert toetsmodus en herhaald
inleveren en voert de tijdseenhedenregressie via de interface uit. De bestaande
vierbreedtesuites blijven nodig voor bediening en mobiele weergave.
Zie [acceptatiematrix, foutenrapport en testverslag](../../overdracht/toetslab-acceptatie/README.md).
Er zijn geen extra Actions-jobs toegevoegd. Controleer de overeenkomst met
`site/toetslab/` met `python3 bronnen/toetslab/build.py --check` (zie
[Controleren](#controleren-met---check)).

## Onderbouw: Stoffen en Water (8 november 2026)

`stoffen-onderbouw.vragen.js` (36 vragen) en `water.vragen.js` (42 vragen) horen bij het Stoffenlab
(niveau onderbouw) en het Waterlab, leerjaar 1–2, vmbo basis en kader/TL. Eigen vragen, naar de leerdoelen
van de methode; geen tekst uit het boek. `build.py` zet nu ook de canonical-link in de siteversie, zodat een
herbouw precies gelijk is aan `site/toetslab/toetslab.html`.

Nodig: Python 3 en Node. De browsertests gebruiken Python Playwright en Chromium.

## Krachten — fase 4 (20 oktober 2026)

`krachten.vragen.js` bevat 56 TL-families. Helpers `07`–`10` in `src/modellen/`
verzorgen fysica, SVG, generatie, onafhankelijke modelcontrole en vijf
invoertypen. De losse en de sitebuild nemen ze automatisch mee, na de
bestaande algebrahelpers. Geen nieuwe runtime-afhankelijkheden.

```sh
python3 bronnen/toetslab/build.py
node bronnen/toetslab/tests/krachten.cjs
python3 bronnen/toetslab/tests/krachten-browser.py --browser /usr/bin/chromium
```

Kopieer de gewijzigde bouwuitvoer naar `site/toetslab/` vóór de browsertest.
De Node-test gebruikt een eigen tekst-/SVG-orakel; bij takels wordt de
verandering van touwlengte uit het getekende pad gebruikt voor virtuele arbeid.
De browsercontrole start zelf HTTP en test alle 56 families op vier breedtes,
plus echte muis-, touch- en pen-events, capture/cancel, toetsenbord, zoom,
terugnavigatie, toetsmodus en geblokkeerde opslag. Screenshot- en JSON-uitvoer:
`/tmp/toetslab-krachten/` (aanpasbaar met `--artifacts`). Touch en pen zijn
Chromium-emulatie, geen fysieke-apparaattest.

Draai ook beide eerdere Node-/browserregressies hieronder en de algemene
repository- en sitebrowsercontrole. De bestaande tests hoeven niet te worden
aangepast. Details en interpretatie van model-cm: zie
`overdracht/toetslab-krachten-fase4.md`.

## Vergelijkingen — fase 3 (20 oktober 2026)

De bank `vergelijkingen.vragen.js` bevat 40 TL-families. Helpers `03`–`06`
in `src/modellen/` verzorgen exacte breuken, generatie, onafhankelijke
modelcontrole en zes nieuwe invoertypen. De bestaande app hoeft geen npm,
server of externe scripts te installeren.

```sh
python3 bronnen/toetslab/build.py
node bronnen/toetslab/tests/vergelijkingen.cjs
python3 bronnen/toetslab/tests/vergelijkingen-browser.py --browser /usr/bin/chromium
```

Kopieer ook hier de gewijzigde bouwuitvoer naar `site/toetslab/` vóór de
browsertest. Draai daarnaast de regressiecommando's voor vlakke figuren
hieronder, `python3 tools/controleer.py` en `python3 tools/browsertest.py`.
De nieuwe Node-test heeft een eigen breuken- en tekstorakel dat geen
productierekenfuncties gebruikt voor de juistheid van gegenereerde antwoorden.
De nieuwe browsertest controleert alle 40 families op vier breedtes en echte
invoer, inclusief grafiekpunten via touch/muis/toetsenbord en uitgestelde
feedback. Schermafbeeldingen en JSON komen in `/tmp/toetslab-vergelijkingen/`.
Zie `overdracht/toetslab-vergelijkingen-fase3.md` voor de beoordelingsrubrics
en beperkingen.

## Vlakke figuren — fase 2 (20 oktober 2026)

De siteversie bevat nu ook `vlakke-figuren.vragen.js`. Deze bank heeft 36
parametrische families. Het bouwscript neemt de afgeschermde helpers uit
`src/modellen/` op vóór de banken, zowel in de siteversie als de losse versie.
Er worden geen scripts vanaf internet geladen door de siteversie.

Vanaf de repositoryroot:

```sh
python3 bronnen/toetslab/build.py
node bronnen/toetslab/tests/vlakke-figuren.cjs
python3 bronnen/toetslab/tests/vlakke-figuren-browser.py --browser /usr/bin/chromium
python3 tools/controleer.py
```

Kopieer de gewijzigde uitvoer uit `bronnen/toetslab/out/site/toetslab/` naar
`site/toetslab/`. Controleer bytegelijkheid; commit de `out/`-werkmap niet.
De browsertest start zelf een tijdelijke HTTP-server voor de echte siteversie.
Met `--url http://127.0.0.1:8000` gebruikt hij een bestaande server. Schermafbeeldingen
en een JSON-testverslag staan standaard buiten de repo, in
`/tmp/toetslab-vlakke-figuren/`; `--artifacts` kiest een andere map.

De Node-test heeft geen npm-afhankelijkheden. Voor de vergelijking van oude
scorefuncties gebruikt hij de motor uit basiscommit `b4b9ed6`. Die commit moet in
de lokale Git-geschiedenis aanwezig zijn. Als Node geen subprocessen mag starten:

```sh
git show b4b9ed6:bronnen/toetslab/src/engine.js > /tmp/toetslab-basis-engine.js
TOETSLAB_BASIS_ENGINE=/tmp/toetslab-basis-engine.js node bronnen/toetslab/tests/vlakke-figuren.cjs
```

De oorspronkelijke `tl*.js`-scripts hieronder behouden hun historische paden.
De nieuwe browsercontrole doorloopt ook alle oude banken op ieder niveau,
naast de nieuwe filters, antwoordbewaring, figuren en eenheden.

Zie `overdracht/toetslab-vlakke-figuren-fase2.md` voor inhoud, meetmarges,
uitkomsten en beperkingen. De losse build behoudt zijn bestaande
Google-Fonts-link; gebruik voor de externe-verzoekencontrole de siteversie.

## Wat er in de map staat

| Bestand of map | Inhoud |
|---|---|
| `src/engine.js` | De motor: vraagsoorten, nakijken, berekenvragen, analyse en adviezen. |
| `src/shell.html` | Het HTML-geraamte. |
| `src/style.css` | De stijl van het Toetslab. |
| `src/banken/*.vragen.js` | Eén bestand per onderwerp. Het formaat staat in `src/banken/LEESMIJ.txt`. |
| `src/banken/_beelden.js` | Gedeelde afbeeldingen, zoals de gevarensymbolen. |
| `oefenlab-full.css` | Kopie van de site-stijl, alleen voor de losse versie. |
| `media/spijsvertering-plaat.jpg` | Wordt alleen in de losse versie ingebouwd. Op de site staat het bestand al bij het Spijsverteringslab. |

## Bouwen

```bash
python3 build.py
```

`build.py` werkt met relatieve paden. Je start het vanuit deze map.

Het resultaat:
- `out/site/toetslab/toetslab.html` en `out/site/toetslab/banken/*`: dit gaat naar `site/toetslab/`.
- `out/toetslab.html`: de losse versie, met alles in één bestand. Die laadt Google Fonts.

Je kunt het ook vanuit de repositoryroot starten (`python3 bronnen/toetslab/build.py`);
de paden hangen af van de plaats van het script, niet van de huidige map.

Bij het bouwen toont het script per bank:
- het aantal vragen;
- de RTTI-verdeling;
- hoeveel meerkeuzevragen een foutsoort hebben.

## Controleren met --check

```bash
python3 bronnen/toetslab/build.py --check
python3 bronnen/toetslab/tests/build-check.py   # regressietests van de controle
```

`--check` bouwt in een tijdelijke map (die daarna verdwijnt) en vergelijkt de
siteversie bytegewijs met `site/toetslab/`. Er wordt niets geschreven in
`site/`, `out/` of `src/`. Exitcode 0 = volledige overeenkomst; 1 = afwijking.
Per afwijking staat de naam relatief aan `site/toetslab/` in de melding:
`ONTBREEKT` (gegenereerd, maar niet op de site), `AFWIJKEND` (andere bytes) of
`ONVERWACHT` (staat in de gegenereerde set op de site, maar de bron maakt het niet meer).

De gegenereerde set is:
- `toetslab.html`;
- `oefenblad.html` (motor zonder scherm voor het oefenblad in de labs);
- alles in `banken/`: `_beelden.js`, elke `src/banken/*.vragen.js` en `LEESMIJ.txt`.

Handmatig beheerd en dus uitgesloten: `index.html`. Andere bestanden direct in
`site/toetslab/` worden niet beoordeeld. `out/toetslab.html` (de losse versie)
hoort niet bij de site en wordt niet vergeleken. Bestanden worden als UTF-8 met
`\n` geschreven, zodat de uitkomst op Linux en in GitHub Actions gelijk is.
Bij een afwijking: bouw gewoon, neem `out/site/toetslab/` over (behoud `index.html`)
en draai `--check` opnieuw.

## Een nieuwe bank toevoegen

1. Maak `src/banken/<onderwerp>.vragen.js` volgens `LEESMIJ.txt`. Je kunt een bestaande bank als voorbeeld nemen.
2. Bouw opnieuw. `build.py` neemt alle `*.vragen.js` vanzelf mee, ook in `toetslab.html`.
3. Neem de uitvoer over en draai `build.py --check`.
4. Draai de tests.

## Testen

Pas in de scripts het pad aan: ze verwijzen nu naar `/home/claude/toetslab/out/toetslab.html`.

```bash
NODE_PATH=$(npm root -g) node tests/tl1.js   # alle vragen goed beantwoorden: maximale score
NODE_PATH=$(npm root -g) node tests/tl4.js   # berekenvragen per toets, deelpunten, telefoonbreedte
NODE_PATH=$(npm root -g) node tests/tl5.js   # formulecontrole en gericht oefenen
NODE_PATH=$(npm root -g) node tests/tl6.js   # adviezen na de toets
NODE_PATH=$(npm root -g) node tests/tl8.js   # exact nakijken en figuurvragen
```

## Oefentoets in Word (23 december 2026)

`site/toetslab/word.js` is met de hand geschreven en valt buiten `build.py`. De knop en `maakWord()` staan in `src/engine.js`.
De module zet de HTML van elke vraag om naar Word en maakt van figuren een PNG. Ze gebruikt de docx-bibliotheek van de Examentrainer.
Een nieuw vraagtype krijgt daar schrijfruimte in `schrijfruimte()`; zonder regel komen er schrijflijnen.
Controle van alle banken in een browser, ongeveer een halve minuut: `python3 bronnen/toetslab/tests/word-browser.py`.

## Oefenblad in Word bij een lab (1 januari 2027)

`site/gedeeld/meer-oefenen.js` laadt `toetslab/oefenblad.html` onzichtbaar in het lab. Die pagina wordt gebouwd uit
`src/oefenblad.html`, `src/oefenblad.js` en dezelfde motor als `toetslab.html`, en laadt alleen de banken van dat lab.
Een link naar de toets met gekozen leerdoelen: `toetslab.html?toets=<bank>&ld=<leerdoel>,<leerdoel>&niveau=<niveau>`.
Controle: `node --test bronnen/toetslab/tests/oefenblad.cjs`. Zie ook `LABSTIJL.md` §5a.
