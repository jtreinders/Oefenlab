# Testresultaten en oplevering

Productiecode: commit `37e535b` (latere commits voegen alleen bewijs/documentatie toe). Basis main `d9d398b`. Geen productiepublicatie. PR en CI-status worden in deze overdracht aangevuld na de daadwerkelijke GitHub-controle.

| Controle | Uitkomst |
|---|---|
| Rekenhuis-modelsuite, definitieve code | Vorige ronde: 105 geslaagd, 0 mislukt; 203,2 s. Eindherhaling na correctie van ontbrekende voorbeeldafwerking loopt. Inclusief vier nieuwe Gaming-tests en bestaande Cozy/Urban/migratie-/economieproeven. |
| Rekenlab snelle modelsuite | 185 geslaagd, 0 mislukt; 38,8 s. De historische volledige volumematrix is niet apart gedraaid. |
| Browserbouw | Rekenhuis 45 en Rekenlab 75 modules; beide `--check` geslaagd. |
| Websitecontrole | 121 HTML-bestanden, geen fouten; bestaande Meetlab-leerhulpwaarschuwing buiten scope. |
| Generator | 48 SVG's en manifest exact reproduceerbaar met `generate-gaming.mjs --check`. |
| Assetgrenzen | Alle 48 echte SVG-`getBBox()`-contouren binnen het bestaande 320×320-kader; zie assetgrenzen.json. |
| Gaming-browserproef | Chromium en Firefox: alle drie breedtes geslaagd; geen console- of HTTP-fouten. |
| Koppeling 5A | Vorige ronde geslaagd, eindherhaling loopt: echte antwoorden op drie breedtes, hervatten, JSON-import, timeout/herstel, dubbele ontvangers, quota/locks/corruptie. |
| Koppeling 5B | Vorige ronde geslaagd, eindherhaling loopt: twintig echte sommen per breedte, ontvangen/kopen/plaatsen/herladen; blocked/silent/readback en retry met exact één betaling. Geen console-/netwerkfouten. |
| WebKit | Werkelijk geprobeerd; start geblokkeerd door ontbrekende libgtk-4, libgraphene, libharfbuzz-icu, libmanette, libhyphen en libGLESv2. Geen geslaagde WebKit-test geclaimd. |

De Gaming-browserproef gebruikt echte bedieningsknoppen: kopen met munten, een nieuw vloerkleed via rij/kolom plaatsen, selecteren met toetsenbord, headset draaien en opbergen, licht uit/aan, pauze, reduced motion, herladen, huisoverzicht en echte bestandsdownload/import. De gewone save is vóór/na bytegelijk. De modelproef test alle toegestane rotaties van alle twaalf artikelen, vloer-overlap en beschadigde/geblokkeerde proefopslag. Muisslepen, echt touchslepen, bouwen, deuren/ramen en oude saves worden ook in de volledige bestaande browsersuite afgedekt. Geen fysieke telefoon getest.

Eerdere mislukte pogingen: de eerste modelsuite vond dat de twee proefartikelen in oorspronkelijke voorbeeldinventarissen terechtkwamen. Dat is hersteld met uitsluiting van proefartikelen; de vaste collectiecontrole telt nu expliciet de bestaande artikelen. De definitieve 105 tests slagen. Een eerste screenshot selecteerde vóór initialisatie en een eerste nieuw browserscript gebruikte een verkeerde pauzeknop-ID; beide testscripts zijn gecorrigeerd en volledig herhaald. De vroegere parallelle algemene browserrun is afgebroken toen de definitieve ronde liep; alleen de laatste onafgebroken run telt als eindbewijs.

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
