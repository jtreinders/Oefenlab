# Zelf tekenen — fase 2

Gebruik Node.js, Python met Playwright, systeem-Chromium en jsdom 30.1.2. De website zelf blijft installatievrij; jsdom hoort uitsluitend bij de lokale tests. In deze omgeving staat het buiten de checkout in `/workspace/oefenlab-test-deps/node_modules`.

Vanuit de repository:

```sh
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/fase2.cjs
RESULT_FILE=fase2-regressie-resultaten.json timeout 240 node bronnen/vergelijkingen/tests/fase1-generatoren.cjs
node bronnen/vergelijkingen/tests/fase1-regressie.cjs
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/zonder-browser.cjs
python3 bronnen/vergelijkingen/tests/fase2-browser.py
python3 tools/controleer.py
```

`fase2.cjs` genereert 10.000 gevallen per nieuw type, met seed `0x20261019`. Hij controleert de lijngeometrie met onafhankelijk berekende helling en begingetal, goede en foute lijnen, omgekeerde tekenrichting, horizontale/dalende/steile lijnen, foutieve coördinaten en tolerantiegrenzen. De DOM-controles bedienen eigen tabellen en tekenstappen met ongeldige, gelijke, negatieve, decimale en breukwaarden; ze controleren terugnemen, opnieuw proberen, twee lijnen, uitgestelde beoordeling, voorbeeldantwoorden en eenmalige afronding. Een aparte randtest voorkomt dat een tik door schermafronding onterecht buiten de grafiek valt.

De bestaande grote generatortest omvat nu 49 rijen van 10.000 gevallen (490.000). Met `RESULT_FILE` blijft het historische fase-1-resultaatbestand behouden. De fase-1-regressies blijven ongewijzigd; alleen de verwachte onderdelenlijst van de algemene DOM-test bevat nu ook `zelf`.

`fase2-browser.py` start zelf een HTTP-server op een vrije lokale poort. `CHROMIUM` kan het standaardpad `/usr/bin/chromium` vervangen. De test doorloopt de nieuwe onderdelen met muis, toetsenbord en Chromium-touch-emulatie, op K/T bij grafieken en T/H bij lijnen: twaalf combinaties. Tabeluitkomsten en schermcoördinaten worden in de test zelfstandig berekend. De test vult geen juiste lijn in via de bestaande solve-helper: hij plaatst punten en lijnankers met echte muisklikken/touch-events of via de invoervelden. Alleen de aansluitende bestaande snijpuntvragen en de vervolgstappen na een getoond antwoord gebruiken `__solve` als aanvullende regressiecontrole.

De browser controleert foute punten/lijnen, lege tabelinvoer, breuk- en kommanotatie, geen vooraf getekende juiste lijn, invoerveldhoogte, herstel, herhaald klikken, behoud van oude resultaten, herladen, geen horizontale overflow en geblokkeerde opslag. Elke combinatie bevat een normale afronding en een poging met getoond antwoord die niet mag meetellen. Browseropgaven zijn willekeurig; de vaste wiskundige en DOM-grensgevallen zijn reproduceerbaar.

Resultaten: `fase2-resultaten.json`, `fase2-regressie-resultaten.json`, `fase2-browser-resultaten.json`. De scripts overschrijven hun eigen resultaten bij opnieuw uitvoeren. Prestatiegetallen verschillen per machinebelasting.

Dit zijn geen proeven op echte mobiele hardware. Safari, Firefox, praktijkgebruik door leerlingen en de nauwkeurigheid van verschillende fysieke touchscreens zijn niet getest. Het rapport `overdracht/vergelijkingen-fase2.md` beschrijft de gekozen tolerantie en overige beperkingen.
