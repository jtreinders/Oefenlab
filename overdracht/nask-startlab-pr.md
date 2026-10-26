# NaSk Startlab – onderzoeken, practicum en meten

Nieuw zelfstandig leerpad voor vmbo-KGT leerjaar 1/2. Leerlingen ontdekken wat NaSk is, voeren twee virtuele onderzoeken uit, herkennen practicummateriaal, oefenen veilig werken en leren meten en omrekenen.

- Vier modules met Oefenen, Vrij proberen en Uitleg, plus Alles door elkaar. De bank bevat 143 vragen; hulp telt niet als zelfstandig goed. Voortgang blijft alleen lokaal op het apparaat.
- De opdracht telt feitelijk zestien unieke leerdoelen. Alle zestien hebben uitleg, een activiteit en minstens drie vraagvarianten. De automatische controle bewaakt dit.
- Nieuwe bronbestanden en bouw-/testhulpmiddelen in `bronnen/nask-startlab/`; gebouwde app in `site/natuurkunde/nask-startlab/`. De overdracht beschrijft elk bestand en de leerdoeldekking.
- In `site/onderdelen.js` zijn uitsluitend onderwerp **NaSk basis** en de nieuwe tegel binnen Natuurkunde toegevoegd. Het kaartbeeld is een screenshot van de eigen werkbank.
- De aanvullende 3D-aanbevelingen zijn toegepast binnen Startlab: één vast beeldkader, gedeelde instellingen, echte ruimtelijke modellen en een volledige 2D-versie. 3D is beschikbaar voor materialen, brander, waterdeeltjes en de maatcilinder. Gewone afleesschalen, digitale displays, roesten en verbranden blijven bewust in 2D. De opdracht voor herstel van andere apps is niet uitgevoerd.
- Een eigen GitHub-controle bewaakt de leerdoelen, overeenstemming tussen bron en site en het browsergedrag. De bestaande siteworkflow blijft intact.

**Getest:** dekking van alle zestien doelen, 143 varianten, 500 rondeverdelingen, alle modules/activiteiten, volledige oefenrondes, hints en scores, opslag, toetsenbord, 2D/3D, WebGL-terugval, verminderde beweging en animatiebediening. Geen JavaScript-fouten, 404’s of externe verzoeken. Getest op 1280 × 900 en 390 × 800 met Chromium 154/SwiftShader en Playwright 1.47.0.

De algemene controle en bestaande auditregressies slagen. De volledige browsertest meldt **55 pagina’s in orde**, met alleen de twee bekende scrollwaarschuwingen in Schakelingenlab en het bijbehorende practicum. Echte telefoons/Chromebooks, een schermlezer en een externe GitHub Actions-run zijn niet gecontroleerd. Er is niets gepubliceerd of automatisch gemerged.

Zie [de overdracht](nask-startlab.md) voor het volledige controleoverzicht en de keuzes die behouden moeten blijven.

## Beelden

![Hoofdscherm](https://github.com/jtreinders/Oefenlab/blob/feature/nask-startlab/overdracht/nask-startlab-beelden/hoofdscherm.png?raw=true)
![Practicumbank in 2D](https://github.com/jtreinders/Oefenlab/blob/feature/nask-startlab/overdracht/nask-startlab-beelden/practicumbank-2d.png?raw=true)
![Brandersimulator in 3D](https://github.com/jtreinders/Oefenlab/blob/feature/nask-startlab/overdracht/nask-startlab-beelden/brander-3d.png?raw=true)
![Meetlab](https://github.com/jtreinders/Oefenlab/blob/feature/nask-startlab/overdracht/nask-startlab-beelden/meetlab.png?raw=true)
![Mobiel](https://github.com/jtreinders/Oefenlab/blob/feature/nask-startlab/overdracht/nask-startlab-beelden/mobiel.png?raw=true)
