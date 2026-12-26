# Audit Vakinhoud, uitleg en nakijken, 26-12-2026 (vierde vervolg: oefenvragen narekenen)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 25 december 2026, regels V1 tot en met V14.
- **Commit van main bij de start:** `98cd8d9b`
- **Bekeken:** van de tegels met *deels* uit de [nulmeting](2026-12-24-vakinhoud.md) en de vervolgen van [25-12](2026-12-25-vakinhoud-vervolg.md) en 26-12 ([tweede](2026-12-26-vakinhoud-vervolg-2.md), [derde](2026-12-26-vakinhoud-vervolg-3.md)), de oefenvragen (V1, V4, V5) van:
  - **Massa en massapercentage:** 2000 gemaakte vragen (verhoudingstabel, overmaat, zout uit meetresultaten, zout uit massapercentages, massa's bij een reactie), alle 28 molecuulmassa's, alle 24 massapercentages en alle 26 verbrandingsreacties. Elk antwoord opnieuw uitgerekend met een eigen tabel van atoommassa's; elke reactie op balans gecontroleerd.
  - **Titreren:** de rekenregels van de oefenopgaven gelezen (mmol OH⁻ = c × V, mmol H⁺, concentratie, verdunningsfactor).
  - **Bewegingsdiagrammen:** alle generatoren van de tien niveaus gelezen en nagerekend.
  - **Remweg en veiligheid:** alle generatoren van het leerpad gelezen en nagerekend, vmbo en vwo. De APK-eis voor de remvertraging nagezocht in de Regeling voertuigen.
  - **Geluid:** alle rekenvragen gelezen (trillingstijd en frequentie, afstand en tijd, echo, echolood, golflengte, amplitude, decibel).
  - **Veren en krachtmeters:** de vragen van niveau 5 (zwaartekracht elders) en de vwo-vragen over de veerconstante gelezen.
- **Niet bekeken of niet te testen:**
  - **De audit is nog niet af.** Niet nagerekend: Water, Schakelingen bouwen, Practicum elektriciteit, Krachten tekenen, Krachten samenstellen, Schaal van het universum, Zon maan en sterren, de niveaus 1 tot en met 4 van Veren en krachtmeters, de rekenopgaven van Stroomnet (natuurkunde); Stoffen (onderbouw), Materialen, Periodiek systeem, Verbranden en blussen, Reactiemechanismen, Polymeren, Chemie van het leven, Enzymen, de telvragen van Reactievergelijkingen, de examenvragen 2 tot en met 4 van Buffers en de energieopgaven van Elektrochemie (scheikunde).
  - In deze ronde is niets in een echt invoerveld getypt (V7, V8).
  - De keuzevragen van Massa en massapercentage (naam van het zout) zijn niet nagelopen.

## Uitkomst in het kort

In ruim 2000 nagerekende antwoorden van Massa en massapercentage staat geen fout. In Bewegingsdiagrammen kon één vraag een negatieve snelheid als antwoord geven; dat is hersteld. De andere gelezen vragen kloppen.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Natuurkunde | oefenvragen van 3 labs, deel van 1 lab | 1 (hersteld) | 0 | 0 | #2270 |
| Scheikunde | oefenvragen van 2 labs | 0 | 0 | 1 | #2269 |

## Punten

### Hersteld
- **A, regel V1, Bewegingsdiagrammen** (klein): bij *Vertragen* kon de vraag "Hoe snel rijdt de auto daarna nog?" uitkomen op −2 m/s (8 m/s, vertraging 5 m/s², 2 s) of op 0 m/s. Dat was 3 van de 40 combinaties. Nu remt de auto in die gevallen 1 s en blijft de snelheid boven 0. _Bewijs: `natuurkunde/bewegingslab/app.js`, `MAAK[8]`, vorm `ve`._

### Open
- **C, Massa en massapercentage** (klein): een commentaarregel in het bestand noemt een lesmethode en een paragraafnummer. Niet zichtbaar voor leerlingen. Hoort bij #2153. _Bewijs: `scheikunde/massalab.html`, de regel boven `const VB=`._

### Nagekeken zonder punten
- **Massa en massapercentage:** alle atoommassa's zijn die van Binas (één decimaal). Bij de zouten ligt het gemeten massapercentage altijd minstens 2 procentpunt dichter bij het goede zout dan bij een ander.
- **Titreren:** de rekenregels kloppen; de uitwerking gebruikt dezelfde getallen als het nakijken.
- **Remweg en veiligheid:** reactieafstand, remweg, stopafstand, tweesecondenregel, F = m · Δv / Δt, p = F / A en remweg = v² / (2a) kloppen. De eis van 5,8 m/s² geldt voor personenauto's die na 31 december 2011 in gebruik zijn genomen; voor oudere auto's is het 5,2 m/s². De vraag (4,9 m/s² is te weinig) klopt in beide gevallen.
- **Geluid:** 340 m/s in lucht, 1510 m/s in zeewater, 3 dB per verdubbeling van het aantal bronnen en 6 dB per verdubbeling van de afstand.
- **Bewegingsdiagrammen:** de overige vragen kloppen.

## Zo ga je verder

- `controles/audits/vakinhoud/massa.py` maakt de vragen van Massa en massapercentage in de browser (`/tmp/massa.json`); `massa-narekenen.py` rekent ze na. Dezelfde aanpak past op de andere labs van één groot html-bestand met `<script type="module">`.
- Reken daarna de labs onder *Niet bekeken* na. Krachten samenstellen en Krachten tekenen zijn teken- en meetvragen: maak daar de vragen in de browser en controleer de constructie met een eigen berekening.

## Voortgang (bijgewerkt)

| Vak | Onderdeel | Stand was | Stand nu | Opmerking |
|---|---|---|---|---|
| natuurkunde | Bewegingsdiagrammen | deels | volledig | alle generatoren nagerekend; negatieve snelheid hersteld |
| natuurkunde | Remweg en veiligheid | deels | volledig | leerpad en onderzoeken nagerekend |
| natuurkunde | Geluid | deels | volledig | alle rekenvragen gelezen |
| natuurkunde | Veren en krachtmeters | deels | deels | niveau 5 en de vwo-vragen gelezen; niveau 1 tot en met 4 niet |
| scheikunde | Massa en massapercentage | deels | volledig | 2000 vragen en alle tabellen nagerekend; keuzevragen niet |
| scheikunde | Titreren | deels | volledig | rekenregels gelezen |
