# Betrouwbaarheidscontrole fase 1

Benodigd: Node.js (getest met 24.19.0), Python 3 (getest met 3.12.14) met Playwright en Chromium (getest met 154.0.8037.57). Alleen de historische DOM-test vraagt jsdom 30.1.2. Geen afhankelijkheden of testhaken toegevoegd aan de website.

Vanuit de repository:

```sh
node bronnen/vergelijkingen/tests/fase1-regressie.cjs
timeout 240 node bronnen/vergelijkingen/tests/fase1-generatoren.cjs
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/zonder-browser.cjs
python3 bronnen/vergelijkingen/tests/fase1-browser.py
python3 tools/controleer.py
```

`CHROMIUM` kan het browserpad vervangen (standaard `/usr/bin/chromium`). De browsertest start zelf een HTTP-server op een vrije lokale poort. `CASES` kan het aantal generatorgevallen vervangen; standaard **10.000 per rij**. De opgeslagen JSON-resultaten horen bij de werkelijk gedraaide volledige run. Gebruik een externe timeout: een synchrone JavaScript-lus kan een interne timer blokkeren.

Seed: `0x19761983`, LCG met unsigned 32-bit toestand. Elke volledige run begint met dezelfde seed en dezelfde generatorvolgorde. De browser- en historische DOM-tests zijn aanvullende interactietests met willekeurige oefeningen; de gerichte grensgevallen hebben vaste invoer.

De generatortest voert de productiefuncties uit in een VM. Hij gebruikt onafhankelijke getalevaluatie van gegenereerde vergelijkingen, deling/substitutie en `a*x+b` voor grafieken; hij gebruikt niet uitsluitend de productiesolver als referentie. De echte `mountStep`-antwoordbeoordelaar wordt voor iedere numerieke, uitdrukkings-, vergelijkings- en meerkeuzestap uitgevoerd met minimale invoerelementen: juist antwoord moet slagen, een gewijzigd antwoord moet falen. Bij custom-stappen worden parameters gecontroleerd; de volledige DOM-/browserbediening wordt steekproefsgewijs gecontroleerd. Dat onderscheid blijft essentieel: 10.000 gegenereerde opgaven betekent geen 10.000 touchsessies of onafhankelijke controle van elke verhaalzin.

Zie `overdracht/vergelijkingen-fase1.md` voor inventaris, oorzaken, dekking en resterende risico's. Resultaatbestanden worden door de tests opnieuw geschreven; prestatietijden hangen van de machinebelasting af.

Voor alleen de vaste browsergrensgevallen: `BOUNDARIES_ONLY=1 python3 bronnen/vergelijkingen/tests/fase1-browser.py`. Die run schrijft `fase1-browser-grenzen.json` en vervangt de volledige resultaatmeting niet. De balansfuncties zijn privé; uitsluitend de testrespons stelt ze beschikbaar aan de test. De productie-HTML krijgt geen extra testinterface.
