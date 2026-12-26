# Audit Vakinhoud, uitleg en nakijken, 26-12-2026 (tweede vervolg: labs met een eigen getalfunctie)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 25 december 2026, regels V1 tot en met V14.
- **Commit van main bij de start:** `efadf8d1`
- **Bekeken:** van de tegels met *deels* uit de [nulmeting](2026-12-24-vakinhoud.md) en het [eerste vervolg](2026-12-25-vakinhoud-vervolg.md):
  - *Lezen en nakijken van getallen (V2, V3):* Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid, Remweg en veiligheid, Bewegingsdiagrammen, Quantummechanica, Water, Titreren, Massa en massapercentage, Buffers, Amfolyten en Elektrochemie.
  - *Oefenvragen gelezen en nagerekend (V1, V4, V5):* Buffers (rekenleerpad, verdieping, examenopgaven, gecombineerde casus, titratie-oefenronde, redeneervragen, de eerste examenvraag), Amfolyten (de vijf casussen), Elektrochemie (Daniellcel en de examencasus brandstofcel), Quantummechanica (alle rekenvragen), Stroomnet en transformator (de begripsvragen), Remweg en veiligheid (de zeven onderzoeken).
  - *Binas:* de waarden uit de broncontrole van 25-12 in #2269 en #2270 (uitgevoerd door een andere sessie, Binas havo/vwo 7e editie).
- **Niet bekeken of niet te testen:**
  - **De audit is nog niet af.** Niet nagerekend zijn de oefenvragen van: Water, Schakelingen bouwen, Practicum elektriciteit, Bewegingsdiagrammen, Kracht beweging en energie, Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid, Hefbomen en katrollen, Schaal van het universum, Zon maan en sterren (natuurkunde) en Stoffen (onderbouw), Materialen, Periodiek systeem, Formules en namen, Reactievergelijkingen, Verbranden en blussen, Massa en massapercentage, Titreren, Reactiemechanismen, Polymeren, Chemie van het leven en Enzymen (scheikunde). Van Stroomnet zijn de rekenopgaven niet nagerekend, van Buffers de examenvragen 2 tot en met 4 niet, van Elektrochemie de energieopgaven niet.
  - Ik heb Binas zelf niet gezien. De Binas-waarden komen uit de broncontrole van de andere sessie.
  - In deze ronde is geen antwoord in een echt invoerveld getypt (V7, V8). De nieuwe regels zijn op de functies zelf getest.
  - De uitgebreide browsersuites van de labs zijn niet gedraaid.
  - De hulpteksten van Relativiteit vanaf *Tijdrek en lengtekrimp, stap 3* zijn nog niet gelezen.

## Uitkomst in het kort

In elk lab met een eigen functie om getallen na te kijken zat dezelfde fout als in Druk en Hefbomen: een marge van 0,5 tot 2,5 procent, of een vaste marge. Een goed afgerond antwoord telde daardoor fout. Dat zijn tien nieuwe A-punten; ze zijn dezelfde dag hersteld. In de gelezen oefenvragen staat geen fout antwoord.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Natuurkunde | getallen in 8 labs, oefenvragen van 3 | 5 (hersteld) | 2 (hersteld) | 0 | #2270 |
| Scheikunde | getallen in 5 labs, oefenvragen van 3 | 5 (hersteld) | 0 | 2 | #2269 |

## Punten

### Hersteld (A, regel V2: een goed afgerond antwoord telde fout)

| Lab | Marge was | Nu | PR |
|---|---|---|---|
| Veren en krachtmeters | 0,5 tot 1 % bij veerconstante, veerkracht en zwaartekracht | vmbo 5 %, vwo afronden op getypte cijfers | #2398 |
| Krachten samenstellen (vwo-rekenvragen) | vast 0,06 tot 0,5 N: bij 650 kg telde alleen 6370 N | ook 6400 N en 6,4·10³ N | #2398 |
| Geluid | 2,5 %: 1,3 ms bij 1,25 ms telde fout | vmbo 5 %, niet bij tellen, aflezen en decibel | #2398 |
| Titreren | 1,5 % bij mmol en concentratie | vmbo 5 %; aflezen, verbruik en verdunningsfactor blijven streng | #2400 |
| Massa en massapercentage | 2 % bij massaverhouding en overmaat | vmbo 5 %; atoommassa's optellen blijft streng | #2400 |
| Buffers | 1,5 % | afronden op getypte cijfers; pH en molbalans blijven streng | #2404 |
| Amfolyten | 2,5 % | afronden op getypte cijfers; pH blijft streng | #2404 |
| Elektrochemie | 0,5 en 1 % | afronden op getypte cijfers | #2404 |
| Remweg en veiligheid | vast 0,01 tot 0,1: 13,9 m/s bij 13,89 telde fout; bij de trein alleen 312,5 m | minstens 5 % | #2408 |
| Bewegingsdiagrammen | 1 % of vast | minstens 5 % | #2408 |

In alle tien telt een 0 of het verkeerde teken nooit goed bij een berekende uitkomst, en een herkende denkfout gaat voor de ruimere marge. Veren, Krachten samenstellen en Geluid lezen nu ook 6,4·10³, 6,4e3 en het minteken −.

### Hersteld (regel V4: getallen gelijk aan Binas 7e, PR #2399)
- Energie bij reacties: vormingswarmte NH₃(g) −0,459 · 10⁵ en NO₂(g) +0,332 · 10⁵ J/mol.
- Energiebanden: band-gap GaAs 1,40 eV en diamant 5,3 eV, ook in de hulpknoppen en in de Toetslab-bank.

### Hersteld (overig)
- **B, regel V4, Materiaaleigenschappen:** de E-moduli zijn gelijk aan Binas tabel 8 (aluminium 71, koper 124, ijzer 220, lood 15, wolfraam 360 GPa). Hersteld door een andere sessie in #2411, na akkoord van JT op het opnieuw vastleggen van het vangnet. In dezelfde PR zijn de kleine tekstpunten uit het eerste vervolg hersteld.
- **B, regel V3, Veren en krachtmeters, Krachten samenstellen, Krachten tekenen en Geluid:** een antwoord met een eenheid erachter (`780 N`) gaf "Vul eerst een getal in." Hersteld in #2414. _Gevonden door de chat van de nulmeting, zie #2270._

### Open
- **C, regel V5, Chemisch evenwicht en Energie bij reacties** (klein): Chemisch evenwicht noemt voor 2 NO₂ ⇌ N₂O₄ ΔH = −57,2 kJ. Energie bij reacties komt met de Binas-waarden op −55,3 kJ. → Eén waarde kiezen. _Bewijs: `scheikunde/evenwicht/model.js` regel 5; `scheikunde/energie/model.js`._
- **C, Buffers** (klein): de verdiepingscasussen hebben een veld `source: '§17.2 …'` en een commentaarregel met een paragraafnummer. Het veld wordt niet getoond, maar staat wel in de bestanden op de site. Hoort bij #2153. _Bewijs: `bronnen/buffers/verdieping.mjs`, `examenopgaven.mjs` regel 1._
- **Keuze voor JT, Energiebanden:** Binas zet diamant bij de halfgeleiders; het lab gebruikt het als voorbeeld van een isolator. Niet veranderd.

### Nagekeken zonder punten
- **Krachten tekenen:** alle getallen zijn meet- en tekenvragen met een marge die bij de krachtenschaal hoort. Niets veranderd.
- **Water:** de getalvragen zijn aflezen en hele getallen; de marge 0 is daar goed.
- **Quantummechanica:** alle rekenvragen nagerekend (Δy = λL/d, Δp = h/(4πΔx) voor 0,10, 0,20, 0,25 en 0,50 nm, R = 1 − T, Eₙ/E₁ = n², knopen, 2(2l + 1)). De marge van 0,05 bij Δp laat twee cijfers toe.
- **Stroomnet, begripsvragen:** THD = 50 %, totale stroom 11,18 A, I²R daalt met 36 %, S = 5 kVA en de spoelstroom op 10 ms kloppen.
- **Buffers:** alle sommen in het rekenleerpad, de vier verdiepingscasussen, de examenopgaven, de gecombineerde casus, de titratie-oefenronde en de examenvraag IJzerstapeling (pH 7,30) kloppen.
- **Amfolyten:** Kb = 1,62 · 10⁻⁷, Kz = 4,79 · 10⁻¹³, verhouding 35,5, 2,74 % en het iso-elektrisch punt 5,97 kloppen.
- **Elektrochemie:** E°cel = 1,10 V en de examencasus (9600 C, 6,72 kJ) kloppen.

## Wat vaker voorkomt

1. **Elk lab met een eigen nakijkfunctie had een te krappe marge (A, regel V2).** Tien labs in deze ronde, twee in de vorige. → Een nieuw lab gebruikt `site/gedeeld/nakijken.js`. Een lab dat dat niet kan (één groot bestand, of een bron die buiten `site/` getest wordt), neemt de regel over en zegt dat in een commentaarregel.
2. **De afrondregel past niet op optellen en aftrekken van gegeven getallen.** Bij een molbalans is 100 bij 101 mmol geen afronding maar een vergeten stap; bij een molecuulmassa is 17 bij 18,0 u een rekenfout. Daar blijft de marge streng. → Voorstel voor de standaard: bij V2 toevoegen dat optellen en aftrekken van gegeven getallen onder de uitzonderingen valt, net als aflezen.

## Zo ga je verder

- Reken de oefenvragen na van de labs onder *Niet bekeken*. Begin bij Hefbomen en katrollen, Kracht beweging en energie, Formules en namen en Reactievergelijkingen: daar zijn de meeste vragen.
- Zoek met `grep -rn "Math.abs(.*<=\|tol" site/<vak>/<lab>` naar een eigen marge voordat je de vragen leest; dat was in alle twaalf gevallen de snelste weg naar het A-punt.
- Typ bij een steekproef van tien labs een afgerond antwoord in het invoerveld (V7, V8); dat is in deze ronde niet gedaan.

## Voortgang (bijgewerkt)

| Vak | Onderdeel | Stand was | Stand nu | Opmerking |
|---|---|---|---|---|
| natuurkunde | Quantummechanica | deels | volledig | alle rekenvragen nagerekend |
| natuurkunde | Stroomnet en transformator | deels | deels | begripsvragen nagerekend; rekenopgaven niet |
| natuurkunde | Remweg en veiligheid | deels | deels | marge hersteld; de zeven onderzoeken nagerekend, het leerpad niet |
| natuurkunde | Bewegingsdiagrammen | deels | deels | marge hersteld; vragen niet nagerekend |
| natuurkunde | Geluid | deels | deels | marge hersteld; vragen niet nagerekend |
| natuurkunde | Veren en krachtmeters | deels | deels | marge hersteld; vragen niet nagerekend |
| natuurkunde | Krachten samenstellen | deels | deels | marge hersteld; vragen niet nagerekend |
| natuurkunde | Krachten tekenen | deels | deels | getallen beoordeeld, geen punten; vragen niet nagerekend |
| natuurkunde | Water | deels | deels | getallen beoordeeld, geen punten; vragen niet nagerekend |
| scheikunde | Buffers | deels | deels | bijna alles nagerekend; examenvragen 2 tot en met 4 niet |
| scheikunde | Amfolyten | deels | volledig | vijf casussen nagerekend; marge hersteld |
| scheikunde | Elektrochemie | deels | deels | Daniellcel en examencasus nagerekend; energieopgaven niet |
| scheikunde | Titreren | deels | deels | marge hersteld; vragen niet nagerekend |
| scheikunde | Massa en massapercentage | deels | deels | marge hersteld; vragen niet nagerekend |
