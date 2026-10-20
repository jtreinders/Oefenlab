# Stap voor stap inklemmen — fase 3

Benodigd: Node.js met BigInt, Python 3 met Playwright, Chromium en jsdom 30.1.2. Testafhankelijkheden staan buiten de website en checkout; de site blijft installatievrij.

Voer vanuit de repository uit:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 bronnen/vergelijkingen/build2.py /tmp/vergelijkingen-fase3-build
cp /tmp/vergelijkingen-fase3-build/*.html site/wiskunde/vergelijkingen/
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/fase3.cjs
RESULT_FILE=fase3-regressie-resultaten.json timeout 240 node bronnen/vergelijkingen/tests/fase1-generatoren.cjs
node bronnen/vergelijkingen/tests/fase1-regressie.cjs
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/fase2.cjs
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/zonder-browser.cjs
python3 bronnen/vergelijkingen/tests/fase3-browser.py
python3 tools/controleer.py
python3 tools/browsertest.py
```

Vervang `NODE_PATH` door de eigen externe jsdom-installatie. `CHROMIUM` kan voor de gerichte browserproef het standaardpad `/usr/bin/chromium` vervangen. De algemene sitebrowserproef zoekt standaard de Playwright-browser; in deze omgeving is daarvoor een tijdelijke wrapper gebruikt die uitsluitend `BrowserType.launch` op systeem-Chromium richt. `tools/` is ongewijzigd.

`fase3.cjs` gebruikt seed `0x20261020`. Het voert 10.000 echte `G.klemProces`-opgaven uit en daarnaast 10.000 exacte reken-/procesgevallen met positieve/negatieve coëfficiënten, gehele, negatieve, nul-, decimale en breukoplossingen. De onafhankelijke referentie vergelijkt kruisproducten rechtstreeks; ze gebruikt geen productie-evaluatie of productie-vergelijking. Per proces controleert de test de uitkomst, richting, verkeerde beoordeling, juiste vroege gok, grensvorming, herhaling, buitengrenzen, twee vernauwingen, undo en definitieve afronding. Vaste grensgevallen controleren eenzijdige grenzen, ongeldige invoer, nulcoëfficiënten, onveilig grote/te precieze getallen, bijna-gelijkheid en equivalente getalnotaties. DOM-proeven bedienen de echte nieuwe invoer en knoppen.

`fase1-generatoren.cjs` omvat na toevoeging van het nieuwe type 50 rijen van 10.000 gevallen: 500.000 gegenereerde opgaven. Deze brede proef beoordeelt de bestaande reguliere antwoordstappen en gegevens; de nieuwe custom processtap wordt aanvullend door `fase3.cjs` en de browserproef beoordeeld. Het resultaat staat apart in `fase3-regressie-resultaten.json`. Historische fase-1/2-resultaten blijven behouden. De fase-2-controle schrijft zelf naar zijn oude resultaatpad; de actuele herhaling is apart bewaard als `fase3-zelf-tekenen-resultaten.json`.

`fase3-browser.py` start een lokale HTTP-server en bedient de nieuwe oefening met echte invoer en knoppen: muis/toetsenbord/Chromium-touch-emulatie × K/T/H × stijgend/dalend, dus achttien combinaties. Alleen de voorafgaande bestaande verhaal-naar-vergelijkingstap gebruikt `__solve`; het nieuwe intervalproces in die combinaties gebruikt die helper niet. De browser kiest rechtstreeks gegenereerde opgaven met de gewenste richting. De browserreferentie rekent met Python `Fraction`. De browserproef controleert vroeg raden, foute beoordeling, herhaling/buiten interval, undo, annuleren, reset, komma/breukinvoer, eenmalige voortgang, oude resultaten, herladen, getoond antwoord, invoerhoogte en overflow op 390 px. Een aparte proef gebruikt geblokkeerde opslag en `__solve` voor voltooiing: oefenen werkt, opslag blijft dan uiteraard leeg. Het script bewaart alleen bij volledige afronding `fase3-browser-resultaten.json`; screenshots staan in `/tmp/vergelijkingen-fase3-*.png`.

Browsergevallen zijn willekeurig en worden niet als vaste-seed wiskundige test geclaimd. Touch is emulatie; fysieke apparaten, Safari, Firefox en leerlingproeven zijn niet uitgevoerd. Details, beperkingen en gewijzigde bestanden staan in `overdracht/vergelijkingen-fase3.md`.
