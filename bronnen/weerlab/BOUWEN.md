# Weerlab — bron, bouwen en controleren

## Eén lab (blok 3, december 2026)

`index.html` is de enige pagina met een interface. De kop (`lab.mjs`) heeft één set tabs **Oefenen · Vrij proberen · Uitleg**
en de rij *Kies een onderzoek*: Berg en regen (`index.html`), Waterkringloop (`?proef=landschap`), Klimaten van de wereld
(`?deel=wereld`) en Een regio onderzoeken (`?onderzoek=regio#regio=<id>`). `werkvorm.mjs` bewaart de werkvorm
(`weerlab_werkvorm`; volgorde: `?tab=`/`#oefen` in de URL, dan hervatten, anders Vrij proberen); `app.mjs` en `wereld.mjs`
luisteren daarnaar en hebben geen eigen tabs meer. `wereld.html` stuurt door naar `index.html?deel=wereld` en neemt
zoekdeel en `#regio=` mee, dus alle oude adressen werken. Oefenen is een leerpad met de gedeelde motor
`site/aardrijkskunde/oefenmotor.js`; de vragen staan in `didactiek/oefenen.mjs`. Onder het leerpad staat het oefendeel van
het gekozen onderzoek (kringloop-opdrachten, atlasvragen, regio-opdrachten). Snelle test: `node --test bronnen/weerlab/tests/oefenen.mjs`.

## A6 — Plat (2D) of Bol (3D), en regionaal onderzoek voor iedereen (besluiten JT 12-11-2026)

- `wereld.html` heeft een schakelaar **Plat (2D) · Bol (3D)**. De bol staat in `beeld/wereldbol.mjs`: zelfde kaartlagen,
  zelfde vijf locaties, three.js uit `gedeeld/three/` (pas geladen bij de eerste keuze). Zonder WebGL blijft de platte kaart staan,
  met een melding. De keuze wordt bewaard in `weerlab_v1.atlas.beeld`. Het beeldvak van de bol is donker (zoals bij Gravitatie en
  Schaal van het universum); de rest blijft licht. Geen doorlopende animatie: er wordt alleen getekend na een handeling.
- Het regionale onderzoek met variabelen is de gewone route geworden: `wereld.html?onderzoek=regio#regio=<id>`, met een
  knop op elke regiopagina. `?proef=waterbalans` blijft werken en doet hetzelfde. De grenzen uit A4e/A4f blijven in beeld
  (*Berekend onderwijsmodel*); de inhoudelijke NO-GO van Codex is door JT bewust overruled.

## A5 — moleculair beeld (eerste stap)

Op de regiopagina (`wereld.html#regio=<id>`) staat *Zoom in: wat doen de watermoleculen?*: zes overgangen
(verdamping, condensatie, smelten, bevriezen, sublimatie, rijpen) als deeltjesmodel met een temperatuurschuif.
`kern/moleculen.mjs` rekent (zonder document), `beeld/moleculen.mjs` tekent, `didactiek/moleculen.mjs` bevat de
teksten en per regio waar het proces voorkomt, `moleculair.mjs` verbindt. Schematisch: geen echte aantallen of tijdschaal.
`node --test bronnen/weerlab/tests/moleculen.mjs` controleert richting, tempo, grenzen en teksten.

## A4f — regionale validatie en gevoeligheid

`node --test bronnen/weerlab/tests/a4f-gevoeligheid.mjs` controleert de acht
profielen met afzonderlijke variabelen, combinaties, fasegrenzen en doorlopende dooi.
Deze regressies draaien ook via de bestaande ingang `tests/regionaal-water.mjs`.
`node bronnen/weerlab/tests/a4f-gevoeligheid.mjs --write` vernieuwt uitsluitend
`overdracht/weerlab/fase-a4f/resultaten.json`; `--check` controleert reproduceerbaarheid.
Geen netwerk nodig: de maandvergelijking gebruikt de vastgelegde A4e-bronrespons.
Methode, bronregister, onzekerheden en regionale besluiten staan in
`overdracht/weerlab/fase-a4f/EINDRAPPORT.md`. Geen wijziging van profielen,
rekenkern, gewone route of publicatie.

Stand: normale route fase 2; **A3-waterkringloop met A3.1-landschap in proefmodus** via `?proef=landschap`. Zie `overdracht/weerlab/fase-a3/LEESMIJ.md` en `overdracht/weerlab/fase-a3-1/implementatie/LEESMIJ.md` voor afbakening en resultaten. Publicatiekopie: `site/aardrijkskunde/weerlab/`. Ontwerp: `overdracht/weerlab/`.

Geen npm, geen framework, geen bouwstap op de hosting. Node is alleen nodig om de tests te draaien.

```sh
node bronnen/weerlab/tests/model.mjs          # wetenschappelijke tests van de rekenkern
node bronnen/weerlab/tests/illustratie.mjs    # bestaande adapterregressies
node bronnen/weerlab/tests/waterkringloop.mjs # A3-processen, grensgevallen en feedback
node bronnen/weerlab/tests/landschap.mjs     # A3.1-hoogtes, rivier, vegetatie en projectie
node bronnen/weerlab/tests/scene.mjs         # A4b-profielcontract en scènegenerator
node bronnen/weerlab/tests/regio.mjs         # A4b-regio's: contract, plausibiliteit, hoogteveld
node bronnen/weerlab/tests/sneeuw.mjs        # sneeuwmodel Canada, getoetst aan stationsnormalen
node bronnen/weerlab/tests/fase.mjs          # A4c-faseovergangsenergie (nog niet in beeld)
python3 bronnen/weerlab/build.py              # kopieert naar site/aardrijkskunde/weerlab/ (.mjs → .js)
python3 bronnen/weerlab/build.py --check      # alleen controleren: bytegewijs bron-output tegen site/, schrijft niets
python3 bronnen/weerlab/tests/build-check.py  # tests van die controle
python3 bronnen/weerlab/tests/structure.py    # bron = site, niets van buiten, tegel en kaartplaatje aanwezig
python3 bronnen/weerlab/tests/run-browser.py  # echte browser op 1280 en 390 px; schermafbeeldingen in overdracht/weerlab/fase2/
python3 bronnen/weerlab/tests/proef-browser.py # proefmatrix 1280/768/390, vier scenario’s
python3 bronnen/weerlab/tests/waterkringloop-browser.py # A3-invoer, tabs, feedback, pijlen/labels
python3 bronnen/weerlab/tests/landschap-browser.py # A3.1, 1280/768/390 en landschapsfoutpad
python3 bronnen/weerlab/tests/card.py         # maakt opnieuw site/img/weerlab.jpg (480 × 240) uit het landschap
node bronnen/weerlab/tests/rapport.mjs        # tabellen en grafiek in overdracht/weerlab/fase1/
python3 tools/controleer.py && python3 tools/browsertest.py
```

Pas altijd de bron aan, nooit de kopie in `site/`. Daarna `build.py` draaien.

`build.py --check` bouwt in een tijdelijke map en vergelijkt alle gegenereerde bestanden (html, css en `.mjs`→`.js` uit de hoofdmap, `kern/`, `beeld/` en `didactiek/`, plus `beeld/assets/`) bytegewijs met `site/aardrijkskunde/weerlab/`. Ontbrekende (`ONTBREEKT`) en afwijkende (`AFWIJKEND`) bestanden geven foutstatus 1. Bestanden in `site/` die de bouw niet genereert vallen buiten de controle. Bij een afwijking: onderzoek eerst of bron of site is gewijzigd; pas de gepubliceerde bestanden niet aan om de controle groen te krijgen. Let op: de gewone build wist de doelmap eerst.

## Rekenkern (`kern/`)

| Bestand | Wat |
|---|---|
| `eenheden.mjs` | Constanten met eenheid en bron; schoolvuistregels (besluit B4: 1,0 en 0,5 °C per 100 m) voor teksten |
| `thermo.mjs` | Verzadigingsdampdruk (Bolton 1980), luchtdruk, mengverhouding, RV, dauwpunt, droog- en natadiabatische gradiënt |
| `landschap.mjs` | Vaste doorsnede van 50 km: zee tot 12 km, bergkam op 26 km, berghoogte 0–3000 m; zones zee/loef/lij |
| `pakketje.mjs` | Het luchtpakketje over de doorsnede: `simuleer(invoer)` → punten langs de doorsnede + samenvatting; `regenWoord()` |

Regels:
- De kern kent geen `document` of `window`. Pure functies; zelfde invoer geeft altijd dezelfde uitkomst.
- Het beeld (vanaf fase 2) leest de uitkomst en verandert niets aan de kern.
- Elke wijziging aan de kern: eerst `tests/model.mjs` laten slagen. De referentiewaarden komen uit `overdracht/weerlab/referentie-regenschaduw.md`; pas die alleen aan met een uitleg in de overdracht.

## Invoer van `simuleer`

| Veld | Standaard | Bereik |
|---|---|---|
| `temperatuur` | 15 °C | −10 – 35 |
| `rv` | 80 % | 1 – 100 (lucht boven zee) |
| `rvLand` | 50 % | 1 – 100 (landlucht bij aflandige wind; schematisch) |
| `berghoogte` | 1500 m | 0 – 3000 |
| `wind` | `aanlandig` | `aanlandig` / `aflandig` |
| `efficientie` | 1 | 0 – 1 (neerslagefficiëntie) |
| `stapKm`, `maxDz`, `uitvoerKm` | 0,01 km, 1 m, 0,25 km | rekenstap, hoogtestap, afstand tussen bewaarde punten |

## Scherm (fase 2)

| Bestand | Wat |
|---|---|
| `index.html` | Pagina volgens AGENTS.md §5; laadt `oefenlab.css`, `animatie-bediening.js` en `terug.js` |
| `style.css` | Alleen wat `oefenlab.css` niet regelt: indeling, werkvormkleuren, klikbare onderdelen |
| `start.mjs` | Laadt de app en toont een melding als dat mislukt |
| `app.mjs` | Toestand, tabbladen, bediening, opslag (`weerlab_v1` in `localStorage`, altijd in `try`) |
| `beeld/landschap.mjs` | Tekent de doorsnede als SVG uit de modeluitkomst, in vier lagen. Verandert niets aan het model |
| `didactiek/basis.mjs` | Teksten op niveau Basis: uitlegstappen, onderdelen, ideeën, woorden voor vocht en warmte |

Afspraken:
- In Uitleg rekent de app altijd met de standaardsituatie (berg 1500 m, wind van zee). In Vrij proberen met de keuzes van de leerling.
- Sneeuw wordt getekend waar het pakketje 0 °C of kouder is. De kern rekent zonder ijsfase.
- Pauzeren gaat via de gedeelde animatiebediening. Een lege taak (`OefenlabAnimatie.interval`) houdt die bediening zichtbaar; zonder die taak verdwijnt Afspelen na Pauzeren (zie overdracht fase 2).

## A2-proefmodus

`index.html?proef=landschap` integreert de A1.3-lagen zonder de gewone route te vervangen. Zie `overdracht/weerlab/fase-a2/LEESMIJ.md`. De lokale WebP-assets worden door `build.py` meegenomen.

```sh
node bronnen/weerlab/tests/illustratie.mjs
python3 bronnen/weerlab/tests/regressie-fixture.py  # bestaande regressie met alleen favicon-204
python3 bronnen/weerlab/tests/proef-browser.py  # alleen op expliciet verzoek; drie breedtes + screenshots
```

## A3-proef

De normale route behoudt bovenstaande fase-2-afspraken. Alleen de proef gebruikt één blijvende invoer in alle tabs, temperatuur/RV/efficiëntie, vier informatieniveaus en oefeningen. De bronmodules `waterkringloop.mjs`, `didactiek/waterkringloop.mjs` en `beeld/waterkringloop.mjs` voegen geen rekenmodel toe. `kern/` en de bestaande weeradapter blijven ongewijzigd. Browsertests alleen uitvoeren wanneer uitdrukkelijk gevraagd, zoals in de A3-opdracht. `proef-browser.py` en historische demo-browserproeven delen poort 8773 en moeten na elkaar draaien.

## A3.1-landschap

`beeld/panorama.mjs` maakt onafhankelijke statische Canvas-lagen. `relief.mjs` en `relief-data.mjs` registreren een schematisch perspectief met invoergestuurde tophoogte en een apart dieptevlak. `klimaatprofielen.mjs` bevat het configureerbare gematigde vegetatievoorbeeld. Geen ijsfase, sneeuwvoorraad of hydrologisch model toegevoegd. Het exacte Gaussprofiel blijft in de bestaande modeldoorsnede staan; de panoramische dalvormen zijn geen nieuw modelterrein.

De ongewijzigde A1/A2-assets blijven als historisch contract bewaard. De actieve proef gebruikt de nieuwe losse reliëf- en vegetatieassets, de bestaande bodemtextuur en modelgeplaatste weerassets. Alleen hoogteverandering bouwt de statische lagen opnieuw. Temperatuur, RV, wind, tab- en labelkeuzes behouden die lagen. Aanwezige weerbeelden en pijlpaden behouden hun DOM-identiteit. Nieuwe weer-/vegetatiebeelden verschijnen in 220 ms; verdwijnende neerslag verdwijnt direct. Pauze en reduced motion schakelen het verschijnen uit. Geen interpolatie van fysieke uitkomsten.

De proef- en A3-browsertests bewaren hun resultaten voortaan in `overdracht/weerlab/fase-a3-1/implementatie/browser/`; zij overschrijven de A3-archiefbeelden niet. A3-browser gebruikt poort 8776, A3.1 poort 8779. De oorspronkelijke gewone browserregressie en pixelvergelijking kunnen via de helpers in `implementatie/` draaien zonder archieven te overschrijven. Alleen de bestaande favicon wordt in testfixtures met 204 beantwoord.

## A4a-klimaatatlas

`wereld.html` is een afzonderlijke atlaspagina binnen Weerlab. De normale pagina linkt ernaar. De drie datalagen en vijf profielroutes gebruiken uitsluitend lokale bestanden. `klimaatlocaties.mjs` is het centrale profielregister; `beeld/wereldkaart.mjs` is de herbruikbare kaartcomponent. Geen nieuwe regionale fysica. Zie `overdracht/weerlab/fase-a4a/LEESMIJ.md` en `BRONNEN.md` voor bronnen/licenties en het A4b-contract.

Aanvullende snelle controle: `node bronnen/weerlab/tests/wereld.mjs`. Browsercontrole op expliciet verzoek: `python3 bronnen/weerlab/tests/wereld-browser.py`; de helper `regressie-a4a.py` draait bestaande browsertests met afzonderlijke uitvoerpaden. Bronassets worden uitsluitend met `tests/maak-werelddata.py` vernieuwd na beoordeling van bronversie en periode. Hosting heeft geen nieuwe afhankelijkheden.

## A4b-scènegenerator

`beeld/scene-contract.mjs` legt vast wat een scène is: vijf gescheiden delen `geo`, `illustratie`, `model`, `animatie`, `didactiek`. `valideerScene()` weigert natuurkundige namen in tekenparameters, tekentermen in het model, invoer die de kern niet kent en koppelingen zonder registratie. `modelInvoer()` is de enige brug naar `simuleer()`.

`beeld/scenes.mjs` is het register van scèneprofielen (nu alleen `gematigd`). `beeld/panorama.mjs` kiest per laag een tekenaar uit `TEKENAARS` op basis van het profiel; een regio voegt een profiel en zo nodig een nieuwe tekenaar toe, nooit een kopie van de scène. `tekenIllustratie(res, lagen, scene)` neemt de scène optioneel mee; zonder scène het gematigde voorbeeld.

Wijzig je een tekenaar die het gematigde voorbeeld gebruikt, controleer dan dat dat beeld pixelgelijk blijft (zie `overdracht/weerlab/fase-a4b/ARCHITECTUUR.md` §3). Snelle controle: `node bronnen/weerlab/tests/scene.mjs`.

Regio's: `beeld/regioscenes.mjs` (profielen), `beeld/procedureel.mjs` (hoogteveld, water, planten, bodem), `beeld/regiobeeld.mjs` (weergave in de atlas), `didactiek/regio.mjs` (teksten). De regiopagina is `wereld.html#regio=<id>`. Snelle controle: `node bronnen/weerlab/tests/regio.mjs`.


## Publicatieregressie regio’s (5 november 2026)

`python3 bronnen/weerlab/tests/regio-browser.py` start zelf een lokale server op
poort 8783. De proef controleert alle vijf regio’s, zomer/winter in Griekenland en
Canada, afzonderlijke landschapslagen, vergelijken zonder horizontale overflow,
terugnavigatie, Canadese jaarbediening en het oorspronkelijke A3.1-landschap op
390, 768 en 1280 px. Canada gebruikt juli (zomer) en februari (winter) uit het
bestaande sneeuwmodel. Screenshots en `results.json` staan standaard in
`/tmp/weerlab-regiomatrix`; kies een andere map met `WEERLAB_BROWSER_OUT`.
Chromium gebruikt waar beschikbaar de systeembrowser. Firefox en WebKit worden
alleen uitgevoerd als hun Playwright-binaries aanwezig zijn; ontbrekende browsers
worden expliciet als overgeslagen gerapporteerd. De meting `render_ms` omvat
navigatie, landschap, lettertypen en beelddecodering; heap is uitsluitend de
JavaScript-heap, geen volledig proces- of GPU-geheugen. Dit is geen meting op een
fysieke telefoon.

De oude browserproeven blijven nodig voor de volledige regressie. Gebruik
`regressie-a4a.py normaal`, `proef`, `a3` en `a31` om de historische A2/A3-archieven
te behouden. Ook die helper schrijft naar bestaande A4a-uitvoermappen: commit
gegenereerde historische screenshots niet opnieuw. `card.py`, `rapport.mjs` en
`maak-werelddata.py` zijn uitvoergeneratoren, geen aanvullende acceptatietests;
vernieuw kaartplaatje of brondata alleen wanneer dat inhoudelijk nodig is.

Reproduceerbare Amazone-prestatiemeting (Chromium):
`python3 bronnen/weerlab/tests/prestaties-browser.py` (eigen server, poort 8784).
Deze meet driemaal de koude generator en cacheherhaling op een 390px-viewport.
Uitvoer: `/tmp/weerlab-prestaties.json`; overschrijf met `WEERLAB_PERF_OUT`.
Vergelijk desgewenst met vóór #313 via `WEERLAB_PERF_BASELINE=ab14886^`:
alleen de twee historische tekenmodules worden in de testbrowser onderschept.
Geen bronbestanden worden teruggezet. RSS is de som van de door die Chromium-
instantie gemelde processen op Linux, inclusief browseroverhead; GPU-geheugen is
niet apart gemeten. Voer voor vergelijkbare absolute tijden zonder gelijktijdige
browserproeven uit. De meting stelt geen mobiele hardwareprestatie vast.

## A4c-prestaties

De optionele `beeld/assets/amazone-sprites.png` bevat verliesvrije basisplanten
uit de bestaande tekenaars, geen vereenvoudigde bosweergave. Bij laadfalen blijft
de procedurele fallback actief. Vernieuwen na bewuste wijziging van de vormen:
`python3 bronnen/weerlab/tests/maak-sprite-atlas.py`, daarna opnieuw bouwen.
De prestatieproef meet nu ook lagen, PNG-export, decodering en zeven PNG-hashes.
`WEERLAB_PERF_BASELINE=31f3ae3` vergelijkt met de A4c-uitgangsversie.

## Afzonderlijke regionale waterbalans (A4c)

`node bronnen/weerlab/tests/regionaal-water.mjs` bewaakt de dag- en reeksbalans,
voorraden, grenzen, ongeldige invoer en reproduceerbaarheid. Deze kern gebruikt
uitsluitend expliciete onderwijsparameters uit `regionale-profielen.mjs`.
Geen lokale klimaatvoorspelling en geen vervanging van de regenschaduwkern.
Ontwerp en uitgesloten processen: `overdracht/weerlab/fase-a4c/ONTWERP.md`.

A4c-proef: `wereld.html?proef=waterbalans#regio=amazone` (ook Sahara).
Snelle controles: `node bronnen/weerlab/tests/onderzoek.mjs` en
`node bronnen/weerlab/tests/onderzoeksopdrachten.mjs`.
Browser op expliciet verzoek: `onderzoek-browser.py` en `opdrachten-browser.py`
in dezelfde testmap. Uitvoer naar `/tmp/weerlab-onderzoek`, instelbaar via
`WEERLAB_ONDERZOEK_OUT`. De proef bewaart instellingen in de bestaande atlasopslag.

De A4c-proef ondersteunt nu alle vijf regio's; Griekenland, Canada en Groenland
hebben afzonderlijke zomer-/winteronderwijsvoorbeelden. `seizoenen-browser.py`
controleert hun processen, dooi en behoud van de gewone Canadese maandroute.
Canada/Groenland gebruiken sneeuwopdrachten; Groenland biedt geen bodemschuiven.

## A4c-vergelijking en eindcontrole

`node bronnen/weerlab/tests/vergelijken.mjs` controleert alle 25 modelparen.
Op expliciet browserverzoek: `vergelijken-browser.py` (30 combinaties) en
`bewijs-browser.py` (feedbackbehoud, opnieuw beoordelen, screenshots).
`eindregressie.py` draait de vijf historische browserroutes achtereenvolgens en
schrijft naar `/tmp/weerlab-eindregressie`, zonder hun archiefbeelden te overschrijven.
`panorama-browser.py` vergelijkt alle 70 lagen met `31f3ae3`, plus atlasfallback,
vierplaats-LRU, gedeelde opbouw en foutherstel. De prestatieproef gebruikt bij
voor/na drie afwisselende runs en meet nu ook heap na expliciete GC.
Volledige resultaten en beperkingen: `overdracht/weerlab/fase-a4c/EINDRAPPORT.md`.

## A4d — wetenschappelijke audit en onderzoekskwaliteit

Alle uitbreidingen blijven in `wereld.html?proef=waterbalans#regio=amazone`
(ook Sahara, Griekenland, Canada en Groenland). Nieuw bezoek start in Vrij
proberen; werkvormen behouden de regionale proef en vrije/oefeninvoer.
Onderbouwing, beperkingen, PR's en resultaten:
`overdracht/weerlab/fase-a4d/EINDRAPPORT.md` en `AUDIT.md`.

Aanvullende snelle regressies:

```sh
node --test bronnen/weerlab/tests/regionaal-water.mjs bronnen/weerlab/tests/onderzoek.mjs bronnen/weerlab/tests/onderzoeksopdrachten.mjs bronnen/weerlab/tests/vergelijken.mjs bronnen/weerlab/tests/watergrafiek.mjs bronnen/weerlab/tests/dooi.mjs bronnen/weerlab/tests/sneeuw.mjs
```

`waterTraject` ontvangt 1–366 expliciete dagparameterobjecten en geeft alle
voorraden door. `waterReeks` blijft de constante-invoervariant. De winter-dooiproef
is een afzonderlijk onderzoek; ze verandert het hoofdlandschap niet. De gewone
Canadese maandroute heeft nu strikte invoercontrole en een expliciete jaarbalans.
Een aanloopjaar is geen garantie van sneeuw-evenwicht bij blijvende kou.

Browserproeven uitsluitend op expliciet verzoek (zoals in A4d):
`a4d-browser.py` (daggrafieken, beginbodem, regiografieken), `dooi-browser.py`,
`regionale-opdrachten-browser.py` en `gebruik-browser.py`.
`onderzoek-prestaties-browser.py` vergelijkt A4c `2554c5c` en de werkboom met
identieke onderschepping van lokale tekstbestanden: drie afwisselende koude
contexten per versie op 390 px. Het meet eerste inhoud, gereed landschap,
invoerhandler, tweede beeldframe, dagberekeningen, heap na GC en Chromium-RSS.
Uitvoer `/tmp/weerlab-a4d-onderzoek-prestaties.json`; kies een andere plek via
`WEERLAB_A4D_PERF_OUT`. Voer zonder andere eigen browserproeven uit.
Voor de losse landschapmeting: `WEERLAB_PERF_BASELINE=2554c5c`.

De onderzoekscache bevat maximaal zestien onveranderlijke resultaatparen en
de acht vaste regio-/seizoensreferenties. Nieuwe waarden berekenen alleen de
gewijzigde reeks; dag/pauze/filterkeuzes en herhaalde waarden rekenen niet opnieuw.
Geen productiestart of hostingwijziging door deze bouw-/testcommando's.

## A4e — validatie en productievoorbereiding

De regionale onderzoeksomgeving blijft in `?proef=waterbalans`. Er is geen
promotie naar een gewone route of productiepublicatie. Centrale overdracht:
`overdracht/weerlab/fase-a4e/EINDRAPPORT.md`, met broncontrole, acceptatiepoorten,
integratievoorstel en afdrukbare leerlingvalidatie.

```sh
node --test bronnen/weerlab/tests/a4e-eigenschappen.mjs
python3 bronnen/weerlab/tests/a4e-live.py       # HTTPS-bestanden vergelijken, geen hostingwijziging
python3 bronnen/weerlab/tests/a4e-bronnen.py    # NASA-responsen uitsluitend naar /tmp
python3 bronnen/weerlab/tests/a4e-browser.py   # expliciet browserverzoek vereist
python3 bronnen/weerlab/tests/a4e-opslag-browser.py # opslagweigering en herstel
python3 bronnen/weerlab/tests/a4e-route.py     # homepage tot voltooide opdracht + screenshots
python3 bronnen/weerlab/tests/a4e-toegankelijkheid.py --axe /pad/naar/axe.min.js
python3 bronnen/weerlab/tests/a4e-prestaties-browser.py
```

Voer browserproeven en prestatiemetingen afzonderlijk uit. De brede browserhelper
schrijft checkpoints met `complete:false`; alleen een voltooide reeks krijgt true.
Een ontbrekend dagobject in `waterTraject` wordt nu geweigerd, in plaats van
stilzwijgend een standaarddag van +20 °C te maken. Expliciete `{}`-defaults en
geldige profieluitkomsten blijven behouden. De aangescherpte opdrachtversie
bewaart antwoorden maar vraagt herbeoordeling van oude goedmeldingen.

Firefox/WebKit-installatie, tijdelijke CA-profielen voor live HTTPS, uitgevoerde
hercontroles en beperkingen staan in `fase-a4e/BROWSERS.md`. De live helpers
gebruiken de bestaande netwerkproxy waar geconfigureerd en schakelen TLS-validatie
niet uit. `a4e-prestaties-browser.py` vergelijkt standaard met A4d `ff368128`
in zes afwisselende contexten; zorg dat deze git-ref aanwezig is.
