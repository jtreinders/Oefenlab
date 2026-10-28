# Weerlab A3 — interactieve waterkringloop

28 oktober 2026. Zelfstandige branch `codex/weerlab-a3-waterkringloop`, gebaseerd op actuele main `c280fa2f911a851e1d9ecf6257afc8ade0d75ec0`, inclusief gemergede PR #281. Geen merge of publicatie uitgevoerd.

## Bekijken en beoordelen

Start `python3 -m http.server 8000 --directory site`.

- Proef: `http://localhost:8000/aardrijkskunde/weerlab/?proef=landschap`
- Normale route: `http://localhost:8000/aardrijkskunde/weerlab/`

De geschilderde A2.1-scène, assets, modeladapter en rekenkern zijn hergebruikt. Alleen de proef krijgt de nieuwe waterkringloop, opdrachten en instellingen. De normale route laadt de nieuwe modules niet. Gewone browseropslag `weerlab_v1` blijft behouden; proefkeuzes worden daarin niet opgeslagen. Binnen de proef blijven alle invoer, gekozen pijlen/labels, antwoorden en het informatieniveau behouden bij tabwisselingen. Herladen start, zoals in A2, opnieuw met laag/droog.

## Bediening en didactiek

**Uitleg · Oefenen · Vrij proberen** gebruiken één modeluitkomst. Een tabwissel verandert geen invoer. Voorbeeldknoppen, scenarioknoppen en **Stel de situatie in** veranderen de invoer uitdrukkelijk op verzoek van de leerling.

- Begintemperatuur −10 tot 35 °C; berghoogte 0–3000 m; wind van zee of land; relatieve vochtigheid 1–100%; neerslagefficiëntie 0–1.
- Windrichting bepaalt de oorsprong van de lucht. Alleen de bijbehorende vochtinvoer is actief. Bij gelijke relatieve vochtigheid betekent een hogere temperatuur méér aanvankelijke waterdamp; dit is geen proef bij constante waterdampmassa.
- Neerslagefficiëntie is een bestaande modelkeuze: het deel van nieuw condensaat dat uitregent. Geen verdampingsinvoer. Modelstappen `stapKm`, `maxDz` en `uitvoerKm` blijven technische constanten, geen leerlinginstellingen.
- Vier voorspelopdrachten: opstijgende vochtige lucht, lijzijde, temperatuur bij gelijke RV en afvoer naar zee. Per opdracht inhoudelijke goed/foutfeedback, hint, opnieuw, volgende en een bewuste knop om het voorbeeld in te stellen. Een antwoord, feedback en opdrachtpositie overleven tabwisselingen.
- Vier informatieniveaus: **Kort en eenvoudig · Basis · Verbanden · Verdieping**. Dit schaalt van een herkenbare eenvoudige kringloop naar thermodynamische uitleg; geen leerjaarlabels of aparte apps. Het is een eerste differentiatie van uitleg, geen vier complete oefenleerlijnen.
- Opvraagbare **Hoe leer ik dit?**: voorspellen, instellen, waarnemen, verklaren, controleren. Uitgebreide procesinformatie en modelwaarden zijn inklapbaar.
- Zeven afzonderlijke schakelaars voor procespijlen én zeven voor labels. Aanvankelijk alleen verdamping aan; labels uit. Een label kan aan blijven terwijl de pijl uit staat. Labels blijven ook in mobiele focus binnen beeld en worden tegen overlap geplaatst. De bestaande illustratielagen en modellagen blijven apart beschikbaar.
- Een tekstbeschrijving van het beeld noemt de geselecteerde procespijlen voor hulptechnologie. Rustige richtinganimatie, eigen pauze voor procespijlen, ondersteuning voor de gedeelde pauze en verminderde beweging. Blauw: water; groen: planten; procesnamen voorkomen afhankelijkheid van kleur. De grootte/snelheid van een pijl is geen berekende stroomsterkte.
- Bij 500 en 3000 m staan pijlen in het geschilderde landschap. Andere hoogtes behouden de correcte modeldoorsnede én krijgen een afzonderlijk, expliciet schematisch procesbeeld. Er wordt geen verkeerde bergvariant uitgerekt. De oude interactieve onderdeelknoppen, modellagen, pauze en windbediening blijven werken.

## Berekening en schematiek

| Proces | Wat wordt berekend? | Wat is schematisch of ontbreekt? |
| --- | --- | --- |
| Verdamping | Geen flux vanaf zee/rivier | Twee bronpijlen; waterdamp is onzichtbaar, geen witte rook. Geen koppeling als extra vochtbron in de kern. |
| Condensatie | Thermodynamica en locatie uit dezelfde pakketpunten als de bestaande wolken | Wolkomvang, grafische pijl en offsets. Geen pijl/label zonder condensaat of neerslag op modelpunten. De condensatiepijl blijft lokaal in de wolk en stelt geen opstijgende lucht voor. |
| Neerslag | Locaties en massa in g/kg lucht | Pijlgrootte/animatie. Regen of sneeuw naar pakkettemperatuur; sneeuw alleen een indicatie ≤ 0 °C, geen ijsfase, sneeuwvoorraad, smelten of herverdamping onderweg. Geen mm/uur. |
| Afstroming | Geen dynamische hydrologie | Dalende route over de loefhelling, rivier en zee; geen debiet of hoeveelheid. Bij nulberg geen hellingroute. |
| Infiltratie | Geen bodemwaterbalans | Neerwaartse pijlen in de bodemdoorsnede, zonder infiltratiecapaciteit. |
| Grondwater | Geen stijghoogte, voorraad of stromingsberekening | Mogelijke route door de ondergrond naar zee, geen claim over werkelijke stroomrichting in een aquifer. |
| Transpiratie | Geen vegetatiemodel | Groene pijl vanaf planten, geen berekend waterverbruik. |

De kern kent geen windsnelheid, tijdmodel, energie-/stralingsbalans aan het wateroppervlak, vegetatiemodel, bodemdoorlatendheid of grondwaterbalans. Daarom zijn hiervoor geen werkloze schuiven of nieuwe vuistregelformules toegevoegd. Een verantwoorde uitbreiding vraagt eerst een onderbouwde massabalans, energieaanvoer, tijdschaal en meetbare validatie. Verder werken kan zonder die modellen via de expliciet schematische proceslaag.

De lucht volgt één doorsnede over de berg, zonder menging of omstroming. De begintemperatuur is de pakkettemperatuur aan de windzijde, geen berekende omgevingsluchttemperatuur. De keuze van neerslagefficiëntie blijft een idealisatie. Labels **berekend** slaan op de modeluitkomst, niet op de lengte of dikte van een pijl.

## Bestanden

- `bronnen/weerlab/app.mjs`: koppelt de bestaande toestand aan de proef; normale route houdt bestaande gedrag en opslag.
- `bronnen/weerlab/waterkringloop.mjs`: proefbediening, tab Oefenen, informatieniveau, feedback en koppeling van één berekening aan alle tabs.
- `bronnen/weerlab/didactiek/waterkringloop.mjs`: leerlingteksten, procesafbakening, opdrachten, hints en feedback.
- `bronnen/weerlab/beeld/waterkringloop.mjs`: uitsluitend weergave; leest modelpunten en tekent onafhankelijke SVG-pijlen/labels. Verandert de kernuitkomst niet.
- `bronnen/weerlab/style.css`: proefstijlen volgens bestaande fonts, kleuren, focus en bediening; geen gedeelde bestanden aangepast.
- `site/aardrijkskunde/weerlab/`: opnieuw gebouwd met `build.py`; geen handmatige sitewijzigingen.
- `tests/waterkringloop.mjs`, `tests/waterkringloop-browser.py`: nieuwe controles. Bestaande `proef-browser.py` bijgewerkt voor de nieuwe proefuitleg; de zeven originele uitlegstappen blijven op de normale route en worden door de ongewijzigde `browser.py` getest.

## Validatie

- Bestaande kern: **1241 controles / 216 rastergevallen geslaagd** — [model](model.txt).
- Bestaande productie-adapter: **8 tests geslaagd** — [adapter](adapter.txt).
- Nieuwe A3-controles: **8 tests**, inclusief vier scenario's, 32 grenscombinaties, aflandige vochtinvoer, temperatuur/RV-verband, model-onafhankelijke weergave en inhoudelijke feedback — [resultaat](waterkringloop.txt).
- Structuur, modulesyntax, bron/site-pariteit en repositorycontrole geslaagd — [structuur](structuur.txt), [repository](repository.txt).
- Ongewijzigde normale browserregressie: uitleg, onderdelen, lagen, wind, hoogte, pauze, opslag, geblokkeerde opslag, toetsenbord, reduced motion — [log](regressie.txt), [resultaat](regressie.json).
- Proefmatrix op **1280, 768 en 390 px**: alle vier weerscenario's, exacte wolk-/neerslagankers tegen de bestaande kern, illustratievarianten, lagen, terugval, wind, gewone opslag, ontbrekende sneeuwasset — [log](browser.txt), [resultaat](browser-resultaten.json).
- Nieuwe A3-matrix op **1280 en 390 px**: invoer/uitkomst en neerslag vergeleken met dezelfde kern; alle zeven pijlen en labels onafhankelijk; geen reset bij tabs/informatieniveau; alle vier opdrachten met hints/fout/goedfeedback en antwoordbehoud; bewust instellen; toetsenbord, touch, pauze, grensgevallen, geen horizontale overloop, labelbegrenzing en overlapcontrole, geblokkeerde opslag en reduced motion — [log](waterkringloop-browser.txt), [resultaat](waterkringloop-browser.json).
- Normale route **pixelgelijk aan main inclusief #281** op 1280 en 390 px bij hoogte 2200 m en stilgezette animaties — [resultaat](normale-route.json), [reproduceerbare vergelijking](controle-normale-route.py). De vergelijking wacht op het geladen model, fonts en de bestaande resizevertraging.
- Ook de bestaande A1.3-adapter/illustratiecontroles, modelbeeldtest en zelfstandige browserregressies van A1.3, bouwstenen en stijlproeven zijn uitgevoerd en geslaagd — `a1-*.txt`, `bouwstenen-model.txt`, [A1-browser](archief-a1-browser.txt), [bouwstenen/stijlproeven](archief-browser.txt). De nieuw gegenereerde kopieën van historische screenshots worden niet nogmaals opgenomen; hun bestaande referenties blijven behouden.
- Browsertests gebruiken uitsluitend een testserver-fixture die `/favicon.ico` met 204 beantwoordt. Deze al bekende ontbrekende site-favicon is geen appwijziging. Geen onverwachte 404, externe verzoeken of console-/scriptfouten in de normale matrices. Opzettelijk ontbrekende assets zijn afzonderlijke foutpadtests.

Reproduceer vanuit repositoryroot (Python met Playwright en systeem-Chromium; Sharp nodig voor de historische illustratietest en pixelvergelijking; eventueel `SHARP_MODULE` naar de geïnstalleerde module zetten):

```sh
python3 bronnen/weerlab/build.py
node bronnen/weerlab/tests/model.mjs
node bronnen/weerlab/tests/illustratie.mjs
node bronnen/weerlab/tests/waterkringloop.mjs
python3 bronnen/weerlab/tests/structure.py
python3 tools/controleer.py
python3 overdracht/weerlab/fase-a1/test-regressie.py
python3 bronnen/weerlab/tests/proef-browser.py
python3 bronnen/weerlab/tests/waterkringloop-browser.py
python3 overdracht/weerlab/fase-a3/controle-normale-route.py
python3 overdracht/weerlab/fase-a3/controle-archief-a1.py
python3 overdracht/weerlab/fase-a3/controle-archief-overig.py
```

Draai A1.3/stijlproeven/bouwstenen niet tegelijk met de proefmatrix: ze gebruiken alle poort 8773. De normale regressie schrijft historische fase-2-resultaten; de A3-kopie staat hier in `regressie.json`.

## Screenshots en visuele beoordeling

| Situatie | Desktop | Mobiel |
| --- | --- | --- |
| Laag/droog | [1280](laag-droog-1280.png) | [390](laag-droog-390.png) |
| Hoog/droog | [1280](hoog-droog-1280.png) | [390](hoog-droog-390.png) |
| Laag/vochtig | [1280](laag-vochtig-1280.png) | [390](laag-vochtig-390.png) |
| Hoog/vochtig | [1280](hoog-vochtig-1280.png) | [390](hoog-vochtig-390.png) |
| Uitleg | [1280](uitleg-1280.png) | [390](uitleg-390.png) |
| Procespijlen en bodemlabels | [pagina](vrij-processen-1280.png) · [scène](processen-1280.png) | [pagina](vrij-processen-390.png) · [bodemfocus](processen-390.png) |
| Opdracht met feedback | [1280](opdracht-1-1280.png) | [390](opdracht-1-390.png) |

De overige opdrachten hebben eveneens screenshots `opdracht-2/3/4-{1280,390}.png`. Losse scènes en mobiele focusbeelden staan in dezelfde map.

De [opgeslagen primaire referentie](../referenties/wide_high_resolution_illustrated_landscape_scene.png) en A2.1-scène zijn bekeken vóór de bouw. Het schilderwerk blijft behouden; water- en plantpijlen zijn een rustige aparte laag. De nieuwe pijlen volgen verdamping omhoog, neerslag/infiltratie omlaag en afvoer naar zee. De bodemdoorsnede en ingezoomde labels maken ondergrondse processen zichtbaar. De panoramische diepte en het brede rivierdal van de referentie zijn hiermee nog niet bereikt. Op een mobiel totaalbeeld blijven weerillustraties kleiner; de bestaande focus **Berg en weer** blijft nodig voor detail. Veel tegelijkertijd ingeschakelde labels bedekken delen van de illustratie, daarom starten ze uit.

Niet getest: fysieke apparaten, Safari, een echte schermlezer en de browserronde van alle andere Oefenlab-apps. De nieuwe differentiatieteksten en oefeningen vragen nog docent- en leerlingbeoordeling; geautomatiseerde tests vervangen die niet.

**GO voor inhoudelijke en visuele beoordeling van A3 in proefmodus. NO-GO voor vervanging van de normale route, merge of publicatie vóór die beoordeling.** Verdere integratie pas na akkoord op didactiek, fysieke mobiele leesbaarheid en de procesafbakening. Voor volledige hydrologie eerst een afzonderlijk onderbouwd modelontwerp; daarvoor bevat deze PR geen verzonnen formules.
