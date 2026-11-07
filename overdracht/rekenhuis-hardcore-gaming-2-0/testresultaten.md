> Historie: dit document beschrijft de eerste ronde. Zie de [verdiepingsvergelijking](verdieping-vergelijking.html), [nieuwe beoordeling](visuele-beoordeling-verdieping.md) en [vervolgronde](vervolgronde.md) voor de actuele status.

# Testresultaten en oplevering

Productiecode: commit `37e535b` (latere commits voegen alleen bewijs/documentatie toe). Basis main `d9d398b`. Geen productiepublicatie. PR #390 blijft open als niet visueel goedgekeurde proef; de GitHub-CI wordt na afronding gecontroleerd.

| Controle | Uitkomst |
|---|---|
| Rekenhuis-modelsuite, definitieve code | 105 geslaagd, 0 mislukt; 151,9 s op de definitieve code. Inclusief vier nieuwe Gaming-tests en bestaande Cozy/Urban/migratie-/economieproeven. |
| Rekenlab snelle modelsuite | 185 geslaagd, 0 mislukt; 38,8 s. De historische volledige volumematrix is niet apart gedraaid. |
| Browserbouw | Rekenhuis 45 en Rekenlab 75 modules; beide `--check` geslaagd. |
| Websitecontrole | 121 HTML-bestanden, geen fouten; bestaande Meetlab-leerhulpwaarschuwing buiten scope. |
| Generator | 48 SVG's en manifest exact reproduceerbaar met `generate-gaming.mjs --check`. |
| Assetgrenzen | Alle 48 echte SVG-`getBBox()`-contouren binnen het bestaande 320×320-kader; zie assetgrenzen.json. |
| Gaming-browserproef | Chromium en Firefox: alle drie breedtes geslaagd; geen console- of HTTP-fouten. |
| Volledige Rekenhuis-browsersuite | Definitieve code onafgebroken geslaagd, exit 0. Opslag 1–6, munten/boosters, muis/touch/toetsenbord, export/import, bouwen/verdiepingen, tuin/sport, 4B/4C/4D, geblokkeerde opslag. Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken. |
| Koppeling 5A | Definitieve ronde volledig geslaagd: echte antwoorden op drie breedtes, hervatten, JSON-import, timeout/herstel, dubbele ontvangers, quota/locks/corruptie. |
| Koppeling 5B | Definitieve ronde volledig geslaagd: twintig echte sommen per breedte, ontvangen/kopen/plaatsen/herladen; blocked/silent/readback en retry met exact één betaling. Geen console-/netwerkfouten. |
| WebKit | Werkelijk geprobeerd; start geblokkeerd door ontbrekende libgtk-4, libgraphene, libharfbuzz-icu, libmanette, libhyphen en libGLESv2. Geen geslaagde WebKit-test geclaimd. |

De Gaming-browserproef gebruikt echte bedieningsknoppen: kopen met munten, een nieuw vloerkleed via rij/kolom plaatsen, selecteren met toetsenbord, headset draaien en opbergen, licht uit/aan, pauze, reduced motion, herladen, huisoverzicht en echte bestandsdownload/import. De gewone save is vóór/na bytegelijk. De modelproef test alle toegestane rotaties van alle twaalf artikelen, vloer-overlap en beschadigde/geblokkeerde proefopslag. Muisslepen, echt touchslepen, bouwen, deuren/ramen en oude saves worden ook in de volledige bestaande browsersuite afgedekt. Geen fysieke telefoon getest.

Eerdere mislukte pogingen: de eerste modelsuite vond dat de twee proefartikelen in oorspronkelijke voorbeeldinventarissen terechtkwamen. Dat is hersteld met uitsluiting van proefartikelen; de vaste collectiecontrole telt nu expliciet de bestaande artikelen. De definitieve 105 tests slagen. De ontbrekende afwerkingskeuze van het oorspronkelijke voorbeeld is uitsluitend in de Gaming-presentatie aangevuld; ook daarna is de volledige modelsuite opnieuw geslaagd. Een eerste screenshot selecteerde vóór initialisatie en een eerste nieuw browserscript gebruikte een verkeerde pauzeknop-ID; beide testscripts zijn gecorrigeerd en volledig herhaald. De vroegere parallelle algemene browserrun is afgebroken toen de definitieve ronde liep; alleen de laatste onafgebroken run telt als eindbewijs.

## Reproduceren

Start vanuit de repository:

```sh
python3 -m http.server 8099 --directory site
# in een tweede terminal:
node bronnen/rekenhuis/assets/generate-gaming.mjs --check
node --test bronnen/rekenhuis/tests/model.test.mjs
sh bronnen/rekenlab/tests/snel.sh
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 tools/controleer.py
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5a.cjs
REKENHUIS_BROWSER=/usr/bin/chromium node bronnen/rekenhuis/tests/browser-phase5b.cjs
python3 bronnen/rekenhuis/tests/browser-gaming.py
REKENHUIS_ENGINE=firefox python3 bronnen/rekenhuis/tests/browser-gaming.py
python3 bronnen/rekenhuis/tests/capture-gaming.py voor
python3 bronnen/rekenhuis/tests/capture-gaming.py na
```

De Python-proeven gebruiken Playwright; de site zelf krijgt geen nieuwe afhankelijkheid. Pas het browserpad aan de eigen installatie aan. WebKit vereist de bijbehorende systeembibliotheken. `capture-gaming.py voor` gebruikt de behouden standaardassets/indeling; voor volledige reproductie van de oorspronkelijke code staat de officiële basiscommit hierboven.

Voor de rendermeting: maak met `git archive d9d398b site/wiskunde/rekenhuis` een tijdelijke baseline en serveer haar `site/` op :8100. Start `performance-gaming.py` terwijl geen andere zware tests draaien. Beide versies gebruiken dezelfde tien originele objecten en dezelfde meetcode; de twaalfobjectenproef staat afzonderlijk in het resultaat.

## Prestaties op de definitieve code

Na de visuele beoordeling zijn ongebruikte SVG-verloop-/patroondefinities verwijderd. De ongeoptimaliseerde tussenversie telde 529.438 bytes en 4.680 elementen voor 48 aanzichten; definitief 482.868 bytes en 3.676 elementen. Er zijn geen zichtbare meubels vereenvoudigd om alleen een lager aantal elementen te krijgen.

De laatste meting draaide **zonder andere zware tests**. Chromium, dezelfde machine en dezelfde tien oorspronkelijke objecten in beide versies; vijf opwarmrenders, negen series van dertig renders, mediaan per render. Laden = eerste scèneopbouw plus laden/decoderen van de tien afbeeldingen, geen volledige app-opstart of fysieke telefoontest. Draai/verplaats = reguliere `place` plus een volledige scèneopbouw. Eén laadmonster per breedte: de verschillen zijn gevoelig voor lokale cache-/planningseffecten. Ruwe resultaten: [prestaties.json](prestaties.json).

| Breedte | Render oud → nieuw (ms) | Draai/verplaats oud → nieuw (ms) | Eerste beeld/assetload oud → nieuw (ms) | 12-objectenproef render (ms) |
|---|---|---|---|---|
| 390 | 1.06 → 1.17 | 0.78 → 1.03 | 117.0 → 150.3 | 1.21 |
| 768 | 0.71 → 0.91 | 0.85 → 1.02 | 95.6 → 168.3 | 1.34 |
| 1280 | 0.94 → 1.01 | 0.88 → 0.91 | 177.2 → 106.1 | 1.21 |

Dezelfde 40 SVG-aanzichten: 361.884 → 430.965 bytes (**+19,1%**), 2.264 → 3.252 elementen (**+43,6%**). Met bed/kleed: 48 aanzichten, 482.868 bytes. De proef laat de oorspronkelijke assets beschikbaar: beide SVG-sets samen zijn 844.752 bytes in de site; het manifest komt daar nog bij. Alleen de gekozen profielassets worden geladen. Scène-DOM: 207 → 266 elementen, of 353 in de grotere twaalfobjectenkamer. SVG-interne elementen zijn afzonderlijk geteld, niet als DOM van de hoofdscène.

De nieuwe scène kost in deze proef iets meer opbouwtijd; er is geen aanwijzing voor onacceptabele vertraging. De wisselende laadtijd bewijst geen versnelling. Geheugen is niet betrouwbaar over browser-/SVG-processen gemeten en wordt daarom niet gekwantificeerd. Er is geen WebP/PNG-benchmark uitgevoerd omdat de proef volledig vector blijft; die vergelijking hoort bij het afzonderlijke hybride voorstel.
