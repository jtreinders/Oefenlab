# Audit Vakinhoud, uitleg en nakijken, 25-12-2026 (vervolg op de nulmeting: oefenvragen van de tegels met *deels*)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 25 december 2026, regels V1 tot en met V14.
- **Commit van main:** `6290bc8b`
- **Bekeken:** de oefenvragen van 7 van de 37 tegels met *deels* uit de [nulmeting](2026-12-24-vakinhoud.md): Stoffen, Stoffen (onderbouw, alleen wat dezelfde vragen gebruikt), Scheidingsmethoden, Atomen en ionen, Meten en eenheden, Gassen en druk, Materiaaleigenschappen en Druk. Bij Hefbomen en katrollen alleen het lezen en nakijken van getallen. Daarnaast: in 11 labs antwoorden echt in het invoerveld getypt, en de hulpknoppen (V12 tot en met V14) van Chemisch evenwicht (alles) en Relativiteit (ongeveer 40%).
- **Niet bekeken of niet te testen:**
  - **30 van de 37 tegels met *deels* zijn niet gedaan.** Dat zijn bij natuurkunde: Stroomnet en transformator, Quantummechanica, Geluid, Water, Schakelingen bouwen, Practicum elektriciteit, Bewegingsdiagrammen, Remweg en veiligheid, Kracht beweging en energie, Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Schaal van het universum, Zon maan en sterren. Bij scheikunde: Materialen, Periodiek systeem, Formules en namen, Reactievergelijkingen, Verbranden en blussen, Massa en massapercentage, Reactiemechanismen, Polymeren, Chemie van het leven, Titreren, Buffers, Amfolyten, Elektrochemie, Enzymen. Hefbomen en katrollen: de opgaven zelf zijn niet nagerekend (wel 10 020 bankopgaven door de eigen modelcontrole in `bronnen/hefbomen/tests/audit.cjs`).
  - Bij de labs uit `bronnen/stoffenlab` zijn de vastgelegde vragen van het vangnet gebruikt (`bronnen/stoffenlab/tests/vangnet/`): 1028 verschillende vragen, 807 als je vragen met alleen andere getallen samenneemt. Die zijn allemaal gelezen en de sommen zijn nagerekend. Het niveau *onderbouw* zit niet in het vangnet en is niet bekeken. Bij vragen met een tekening of een rij keuzes zonder tekst (aflezen van een maatcilinder, onderdelen benoemen) is het antwoord niet te controleren zonder het beeld.
  - De E-moduli in Materiaaleigenschappen (aluminium 7,0 × 10¹⁰, koper 1,2 × 10¹¹, ijzer 2,1 × 10¹¹, lood 1,6 × 10¹⁰, wolfraam 4,1 × 10¹¹ Pa) zijn niet naast Binas gelegd; ik had Binas niet bij de hand.
  - V8 (de hulp neemt af als het goed gaat) is niet beoordeeld. V7 alleen aan de hand van de feedback op vijf getypte antwoorden per lab.
  - De hulpteksten van Relativiteit vanaf *Tijdrek en lengtekrimp, stap 3* zijn niet gelezen.
  - Echte telefoon en schermlezer zijn niet gebruikt. De tests van Druk en Hefbomen die `jsdom` nodig hebben, konden hier niet draaien.

## Uitkomst in het kort

In de ruim duizend nagekeken oefenvragen van de zes labs uit `bronnen/stoffenlab` staat geen enkele fout in een antwoord. Wel vond ik in Druk en in Hefbomen en katrollen hetzelfde soort fout als in de nulmeting: het lab schreef grote getallen zelf met een punt (20.000 Pa), maar las een getypte punt als komma, en keek na met een heel krappe marge. Dat zijn twee nieuwe A-punten; ze zijn dezelfde dag hersteld. Verder zijn er alleen kleine punten (C). De hulpknoppen van Chemisch evenwicht en het gelezen deel van Relativiteit kloppen vakinhoudelijk, verklappen geen antwoord en leggen de stof echt anders uit.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Scheikunde | oefenvragen van 4 tegels (Stoffen, Scheidingsmethoden, Atomen en ionen, Meten en eenheden); hulpknoppen Chemisch evenwicht | 0 | 1 | 4 | #2269 |

De B bij scheikunde is de feedback in Zuren en basen (vmbo). Een eerder genoemd B-punt over duizendtallen in de labs uit `bronnen/stoffenlab` is ingetrokken; zie hieronder.
| Natuurkunde | oefenvragen van 3 tegels (Gassen en druk, Materiaaleigenschappen, Druk); getallen in Hefbomen; hulpknoppen Relativiteit (deel) | 2 (hersteld) | 0 | 1 | #2270 |

## Punten

### Druk (natuurkunde, `natuurkunde/druk.html`)
- **A, regel V2 en V5** (klein, **hersteld**): het lab schreef duizendtallen met een punt (130 keer, bijvoorbeeld "p = 600 / 0,03 = 20.000 Pa" en "F = 1.200 N"), maar las een getypte punt als komma. Wie 20.000 typte, kreeg fout. → Duizendtallen met een spatie (20 000), een spatie lezen als duizendtal, en een aanwijzing als de leerling 20.000 typt. _Bewijs: `parse('20.000')` gaf 20; in de browser getypt bij de opgave 600 N op 0,03 m²._
- **A, regel V2** (klein, **hersteld**): de marge was 0,1%. Een afgerond antwoord (2,8 bij 2,78 N/cm²) telde fout. → Vmbo-marge van 5% bij rekenopgaven; omrekenen van eenheden blijft exact; 0 telt nooit goed. _Bewijs: knop Controleer, `Math.abs(val-task.answer)>…*.001`._
- Geen andere punten: alle 42 rekenopgaven en 24 keuzevragen nagerekend en gelezen.

### Hefbomen en katrollen (natuurkunde, `natuurkunde/hefbomen-katrollen.html`)
- **A, regel V2 en V5** (klein, **hersteld**): zelfde fout als bij Druk. Het lab schreef "4.000 kg" (41 keer), maar las 4.000 als 4. De marge was vast 0,005, dus elk afgerond antwoord telde fout. → Spaties, vmbo-marge van 5% bij berekende antwoorden; een gemeten arm (0,035 m) en het aantal touwdelen blijven streng. _Bewijs: `model.answer('4.000 kg', …)` gaf fout; `bronnen/hefbomen/hefbomen-work/model.js` en `app.js`._

### Stoffen, Scheidingsmethoden, Atomen en ionen, Meten en eenheden, Gassen en druk, Materiaaleigenschappen (bron: `bronnen/stoffenlab`)
- ~~B, regel V5: duizendtallen met een punt op 13 plaatsen.~~ **Ingetrokken op 25-12-2026.** Bij het herstel bleek dat de 13 treffers geen leerlingtekst zijn maar getallen in de code (atoommassa's zoals 12.011 en 1.013e5). De labs tonen duizendtallen al met een spatie (`factorTxt` in `src/items2.js`). Er is hier niets te herstellen en het vangnet blijft zoals het is. Ik had de treffers geteld zonder ze te lezen.
- **C, regel V10** (klein): "Van welke stof is dit sleutel gemaakt?" → "deze sleutel". _Bewijs: `src/items2.js` regel 113–114._
- **C, regel V5** (klein): bij dezelfde vraag is een sleutel van kurk of een steentje van ijs geen geloofwaardig voorwerp. → Het voorwerp laten passen bij de stof. _Bewijs: vastgelegde vragen "sleutel … 1,9 g, 8 cm³ → kurk"._
- **C, regel V10** (klein): "Een atoom heeft 1 protonen en 0 neutronen." → enkelvoud bij 1. _Bewijs: `src/isotopen.js` regel 84._
- **C, regel V1** (klein): "Een atoom zilver heeft massagetal 108." Zilver-108 is geen stabiele isotoop; in de natuur komen zilver-107 en zilver-109 voor. Het getal is de afgeronde gemiddelde atoommassa. → 107 of 109 gebruiken. _Bewijs: vastgelegde vraag in `deeltjeslab.json`; `src/isotopen.js` regel 23._
- **C, regel V5** (klein, Gassen en druk): "Een ballon … staat onder een stolp. De druk gaat van 1 atm naar 2,5 atm." Onder een stolp verlaag je de druk meestal. De som klopt. → Bij een hogere druk een andere context (bijvoorbeeld een drukvat). _Bewijs: vastgelegde vragen in `gaslab.json`._
- Nagerekend en goed: de gaswetten (met R = 8,31 en 1 atm = 1,013 × 10⁵ Pa), spanning, rek en elasticiteitsmodulus, concentratie, massa- en volumepercentage, omrekenen van eenheden, machten van tien, significante cijfers, dichtheid, gemiddelde atoommassa uit isotopen, protonen, neutronen en elektronen, ionladingen, plaats in het periodiek systeem en de destillatietemperaturen.

### Zuren en basen, vmbo (scheikunde, `scheikunde/zuren-basen/`)
- **B, regel V7** (klein): bij een fout getal zonder herkende denkfout zegt de feedback "Niet goed. Dat klopt niet. Kijk nog eens naar de hint." Dat zegt twee keer hetzelfde en niet wat de leerling moet doen. → De hint zelf tonen, zoals Warmte en Dichtheid doen. _Bewijs: in de browser getypt bij "Bereken het verbruik"._

### Chemisch evenwicht, hulpknoppen (scheikunde, `scheikunde/evenwicht/uitleghulp.js`)
- **C, regel V12** (klein): *Ik snap het nog niet* bij stap Evenwicht zegt "In dit vat is er bij evenwicht veel meer N₂O₄ dan NO₂". Met de getallen uit de hulp bij *Ligging* (0,017 tegen 0,010 mol/L) is dat 1,7 keer zo veel. → "meer N₂O₄ dan NO₂". _Bewijs: `uitleghulp.js`, 'ev-evenwicht' en 'ev-ligging'._
- V12 tot en met V14: alle rekenvoorbeelden nagerekend (Q = 42,5, Q = 85, K = 170); geen fouten, geen verklapte antwoorden, en *Leg me meer uit* is steeds echte verdieping.

### Relativiteit, hulpknoppen (natuurkunde, `natuurkunde/relativiteit/uitleghulp.js`)
- Geen punten in het gelezen deel (reeksen Klassiek, De lichtsnelheid en het begin van Tijdrek). Nagerekend: galileitransformatie, γ = 1,25 bij 0,6·c, de klok bij 100 km/h en de gps-satelliet (7 microseconde per dag).

## Echt getypt in het invoerveld (regels V2, V3 en V7)

In Warmte, Drijven en zinken, Energie en vermogen, Bruggen en constructies, Kracht beweging en energie, Magnetisme, Dichtheid, Lenzen, Zuren en basen (vmbo), Gravitatie en Druk zijn in de browser vijf antwoorden getypt: `abc`, `12,5 N`, `150.000`, `1,25·10³` en `0`. In alle elf labs geeft `abc` de melding dat er een getal moet komen, worden de andere vier als getal gelezen en telt `0` fout. In Zeep en schoonmaken en Rekenen met formules vond het script geen getalveld op het eerste scherm; die twee zijn niet getypt.

## Wat vaker voorkomt

1. **Het lab schrijft zelf duizendtallen met een punt (A en B, regel V5).** Sinds het besluit van 24-12 is één punt altijd een decimaalteken. Een lab dat zelf "20.000 Pa" schrijft, leert de leerling iets wat het invoerveld daarna fout rekent. Hersteld in Druk en Hefbomen. De labs uit `bronnen/stoffenlab` deden het al goed. → Bij de volgende audit in alle labs zoeken naar getallen van de vorm 1.000 in leerlingtekst, en elke treffer lezen: atoommassa's en getallen in de code tellen niet.
2. **Labs van één groot bestand hebben een eigen, krappe marge (A, regel V2).** Druk (0,1%) en Hefbomen (0,005 vast). De labs Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid, Titreren en Massa hebben ook een eigen functie om getallen te lezen en na te kijken; die zijn niet beoordeeld.

## Voorstel voor de standaard (akkoord JT 25-12-2026, verwerkt)

1. Bij V5 toevoegen: "Een lab schrijft getallen zoals het ze leest: een komma als decimaalteken en een spatie als duizendtal (20 000), geen punt."
2. Bij *Zo controleer je* toevoegen: "Zoek in de leerlingtekst naar getallen van de vorm 1.000."

## Zo ga je verder

- De 30 tegels hierboven staan nog op *deels*. Begin bij de labs met een eigen getalfunctie (Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid, Titreren, Massa), want daar zat tot nu toe de fout. Daarna Buffers, Amfolyten en Elektrochemie.
- Voor de labs uit `bronnen/stoffenlab`: het niveau onderbouw zit niet in het vangnet. Voeg het toe of loop de vragen in de browser na.
- Hulpscripts: `controles/audits/vakinhoud/`. Voor labs die hun vragen in `app.js` maken (Materialen, Polymeren, Chemie van het leven, Reactiemechanismen) passen de scripts niet; die moet je in de browser doen.

## Voortgang (bijgewerkt ten opzichte van de nulmeting)

| Vak | Onderdeel | Stand was | Stand nu | Opmerking |
|---|---|---|---|---|
| scheikunde | Stoffen | deels | volledig | 273 vastgelegde vragen (vmbo en havo) gelezen, dichtheidssommen nagerekend; onderbouw niet |
| scheikunde | Stoffen (onderbouw) | deels | deels | het niveau onderbouw zit niet in het vangnet |
| scheikunde | Scheidingsmethoden | deels | volledig | 44 vragen gelezen, destillatietemperaturen nagerekend |
| scheikunde | Atomen en ionen | deels | volledig | 252 vragen gelezen, isotopensommen nagerekend |
| scheikunde | Meten en eenheden | deels | volledig | 326 vragen gelezen en nagerekend |
| natuurkunde | Gassen en druk | deels | volledig | 52 vragen nagerekend |
| natuurkunde | Materiaaleigenschappen | deels | volledig | 81 vragen nagerekend; E-moduli niet naast Binas gelegd |
| natuurkunde | Druk | deels | volledig | 66 opgaven nagerekend; 2 A-punten hersteld |
| natuurkunde | Hefbomen en katrollen | deels | deels | lezen en nakijken van getallen beoordeeld en hersteld; opgaven niet nagerekend |
