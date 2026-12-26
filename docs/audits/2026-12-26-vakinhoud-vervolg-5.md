# Audit Vakinhoud, uitleg en nakijken, 26-12-2026 (vijfde vervolg: oefenvragen narekenen)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 25 december 2026, regels V1 tot en met V14.
- **Commit van main bij de start:** `33177283`
- **Bekeken:** oefenvragen (V1, V2, V4, V5) van de tegels met *deels* uit de [nulmeting](2026-12-24-vakinhoud.md) en de eerdere vervolgen:
  - Natuurkunde: Veren en krachtmeters niveau 1 tot en met 4 (1200 opgaven; de wijzer en de grafieklijn in de tekening naast het antwoord gelegd), Krachten samenstellen (1500 opgaven en alle 20 redeneervragen), Krachten tekenen (1600 tekenopgaven), de rekenvragen van Stroomnet en transformator (2200 vragen, tien soorten), Water (2100 vragen, alle 80 soorten gelezen).
  - Scheikunde: de telvragen van Reactievergelijkingen (1320 vragen), de vijf energieopgaven van Elektrochemie, de examenvragen 2 tot en met 4 van Buffers (met getypte antwoorden).
- **Niet bekeken of niet te testen:**
  - **De audit is nog niet af.** Niet nagerekend: Schakelingen bouwen, Practicum elektriciteit, Schaal van het universum, Zon, maan en sterren (natuurkunde); Stoffen (onderbouw), Materialen, Periodiek systeem, Verbranden en blussen, Reactiemechanismen, Polymeren, Chemie van het leven en Enzymen (scheikunde).
  - Water: het aflezen van de thermometer is niet naast de tekening gelegd; het diagram bij *Lees het diagram af* ook niet.
  - Krachten tekenen: de onderdelen *krachten herkennen* en *krachten optellen* zijn niet zelf nagerekend (het lab heeft daar eigen tests voor).
  - Stroomnet en transformator: de vragen *voorspel* en *stel in* komen rechtstreeks uit het model en zijn niet apart nagerekend.
  - De lange browsersuites zijn niet gedraaid. Geen echte telefoon, geen schermlezer.

## Uitkomst in het kort

Twee fouten die een goed antwoord fout rekenden: in Water was bij de vraag naar het honderdpunt "in smeltend ijs" het goede antwoord, en in Veren en krachtmeters klopte bij een deel van de voorspelvragen het antwoord niet met de gegeven getallen. Beide zijn hersteld. De andere nagerekende vragen kloppen.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Natuurkunde | oefenvragen van 5 labs | 2 (hersteld) | 1 (hersteld) | 2 (hersteld), 2 (open) | #2270 |
| Scheikunde | oefenvragen van 3 labs | 0 | 1 (hersteld) | 0 | #2269 |

Geen A-punten open.

## Punten

### Hersteld

**Water**
- **A, regel V1** (klein, **hersteld**): bij "Waar zet je de thermometer voor het honderdpunt (100 °C)?" rekende het lab "in smeltend ijs" goed en "in kokend water" fout. Oorzaak: de code zocht naar "0 °C)" en dat staat ook in "100 °C)". _Bewijs: 26 van de 26 gemaakte vragen over het honderdpunt; na herstel 24 van de 24 goed. In de browser geklikt op 1280 en 390 px._
- **B, regel V2** (klein, **hersteld**): een antwoord met eenheid, zoals "100 °C", gaf "Niet goed. Dat is geen getal." en telde als fout. → Het lab leest getallen nu met `gedeeld/nakijken.js`. _Bewijs: getypt in het invoerveld: "100 °C" goed, "0" fout._
- **C, regel V10** (klein, **hersteld**): "Welke thermometer gebruik je voor de temperatuur in een oven meten?" → "Waarmee meet je de temperatuur in een oven?"

**Veren en krachtmeters**
- **A, regel V1** (klein, **hersteld**): niveau 2, "Bereken de uitrekking bij … N". De gegeven uitrekking was afgerond (0,8 cm), het lab rekende met de onafgeronde waarde (0,75 cm). De uitwerking gaf "4 × 0,8 cm = 3,0 cm". Wie 3,2 cm antwoordde, kreeg fout. → De gegeven uitrekking is nu precies; het antwoord is de factor maal de gegeven waarde. _Bewijs: 6 van de 42 gemaakte vragen (14%); na herstel 0 van de 49._
- **C, regel V10** (klein, **hersteld**): "Aan een veer hangt een kracht van 1,5 N" → "hangt een gewicht van 1,5 N".

**Buffers**
- **B, regel V2** (klein, **hersteld**): het lab schrijft zelf "1,0·10⁻⁷", maar rekende dat als antwoord fout; alleen 1e-7 en 1,0 × 10^-7 telden. → De invoer leest nu ook hoge cijfertjes. _Bewijs: examenvragen Glyfosaat, Voedsellijm en IJzerstapeling; test toegevoegd in `rekenleerpad.test.mjs`._

### Open

- **C, regel V8** (klein) Krachten samenstellen: bij de drie vragen over de kraan en de kist begint de uitleg steeds met dezelfde zin over zwaartekracht, normaalkracht en spankracht, ook als de kist al hangt en er geen normaalkracht meer is.
- **C, regel V7** (klein) Stroomnet en transformator: bij *Kies de formule* is de hint steeds "Kijk naar de eenheid van het antwoord … Welke formule geeft die eenheid?" De drie formules geven dezelfde eenheid, dus de hint helpt niet. De hint komt uit de gedeelde oefenmotor van techniek (`site/techniek/oefenen/motor.js`).
- **Opruimen, niet zichtbaar:** `site/natuurkunde/elektriciteitsnetlab/questions.js` bevat de oude functie `makeQuestion`. De pagina gebruikt die niet meer. Bij vraagnummer 7 en hoger geeft hij "De periode duurt undefined ms".

### Nagekeken zonder punten

- **Veren en krachtmeters, niveau 1, 3 en 4:** de afgelezen lengte en kracht kloppen met de wijzer in de tekening; uitrekking, kracht, massa en opwaartse kracht kloppen; de keuze van de krachtmeter klopt en valt nooit precies op het bereik.
- **Krachten samenstellen:** nettokracht op één lijn, resultante (kop-staart en parallellogram), ontbinden, de kabelkrachten, de schaalvragen en de vwo-sommen over gewicht en wrijving kloppen. De 20 redeneervragen zijn gelezen en kloppen.
- **Krachten tekenen:** kracht, schaal, pijllengte en richting kloppen met de tekst in alle 1600 opgaven; de pijl past altijd binnen het tekenvlak.
- **Stroomnet en transformator:** alle tien soorten rekenvragen kloppen met de getoonde gegevens (ook als de leerling √3 ≈ 1,73 gebruikt) en met het model.
- **Water:** fase bij een temperatuur, verschil tussen smelt- en kookpunt, onbekende stof en de schaalsommen kloppen. De smelt- en kookpunten van de tien stoffen heb ik nagelopen uit het hoofd en niet naast de Binas-scan gelegd; ik zag geen afwijking.
- **Reactievergelijkingen:** de telling per atoomsoort en het oordeel "klopt of klopt niet" kloppen in alle 1320 telvragen.
- **Elektrochemie:** de vijf energieopgaven kloppen (0,50 MJ/kg, 3,0 MJ/L, 65%, 29,25%, 7,2 MJ).
- **Buffers:** de examenvragen Gerolsteiner, Glyfosaat en Voedsellijm kloppen (factor 100, 3,8% en 0,16%).

## Wat vaker voorkomt

1. **Een gegeven is afgerond, het antwoord niet (A of B, regel V1 en V5).** Nu twee keer gezien: Kracht, beweging en energie (tabel, derde vervolg) en Veren en krachtmeters (voorspelvraag). → Bij elk lab dat getallen afrondt voor de tekst: het antwoord uitrekenen met de getoonde waarden.
2. **Een eigen functie om getallen te lezen (B, regel V2).** Water en Buffers lazen nog met een eigen regel. → Lezen met `gedeeld/nakijken.js`, of de eigen regel dezelfde schrijfwijzen laten lezen.

## Voorstel voor de standaard

Geen.

## Zo ga je verder

- Nog na te rekenen: de labs onder *Niet bekeken*. Periodiek systeem en Verbranden en blussen hebben de meeste vragen.
- De nieuwe scripts staan in `controles/audits/vakinhoud/` (zie de README daar).

## Voortgang (bijgewerkt)

| Vak | Onderdeel | Stand was | Stand nu | Opmerking |
|---|---|---|---|---|
| natuurkunde | Veren en krachtmeters | deels | volledig | niveau 1 tot en met 4 nagerekend; voorspelvraag hersteld |
| natuurkunde | Krachten samenstellen | deels | volledig | 1500 opgaven en 20 redeneervragen |
| natuurkunde | Krachten tekenen | deels | deels | tekenopgaven nagerekend; herkennen en optellen niet |
| natuurkunde | Stroomnet en transformator | deels | volledig | rekenvragen nagerekend; voorspel- en instelvragen komen uit het model |
| natuurkunde | Water | deels | volledig | 2100 vragen; honderdpunt hersteld; thermometer aflezen niet naast de tekening gelegd |
| scheikunde | Reactievergelijkingen | deels | volledig | telvragen nagerekend |
| scheikunde | Elektrochemie | deels | volledig | energieopgaven nagerekend |
| scheikunde | Buffers | deels | volledig | examenvragen 2 tot en met 4 nagerekend |
