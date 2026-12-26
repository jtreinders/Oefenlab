# Audit Vakinhoud, uitleg en nakijken, 26-12-2026 (derde vervolg: oefenvragen narekenen en duizendtallen)

- **Standaard:** [vakinhoud.md](standaarden/vakinhoud.md), versie 25 december 2026, regels V1 tot en met V14.
- **Commit van main bij de start:** `519dd4ff`
- **Bekeken:** van de tegels met *deels* uit de [nulmeting](2026-12-24-vakinhoud.md) en de vervolgen van [25-12](2026-12-25-vakinhoud-vervolg.md) en [26-12](2026-12-26-vakinhoud-vervolg-2.md):
  - *Oefenvragen nagerekend (V1, V4, V5):* Hefbomen en katrollen (alle 68 verschillende opgaven gelezen), Kracht, beweging en energie (3250 gemaakte vragen, elke getalstap opnieuw uitgerekend uit de vraagtekst), Formules en namen (alle 169 stoffen: formule en naam opnieuw opgebouwd uit een eigen ionentabel), Reactievergelijkingen (de 106 vergelijkingen en de 123 stofnamen).
  - *Getallen schrijven (V5):* alle labs van natuurkunde en scheikunde doorzocht op duizendtallen met een punt.
  - *Getallen lezen en nakijken (V2, V3):* Krachten tekenen, Veren en krachtmeters, Krachten samenstellen en Geluid, in het echte invoerveld, na het herstel in #2398.
  - *Binas 7e, zelf gelezen in de scan:* tabel 8 (elasticiteitsmodulus), tabel 16C (bandafstand) en tabel 57A (NH₃ en NO₂).
- **Niet bekeken of niet te testen:**
  - **De audit is nog niet af.** Niet nagerekend zijn de oefenvragen van: Water, Schakelingen bouwen, Practicum elektriciteit, Bewegingsdiagrammen, Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid, Schaal van het universum, Zon maan en sterren, de rekenopgaven van Stroomnet en het leerpad van Remweg (natuurkunde); Stoffen (onderbouw), Materialen, Periodiek systeem, Verbranden en blussen, Massa en massapercentage, Titreren, Reactiemechanismen, Polymeren, Chemie van het leven, Enzymen, de examenvragen 2 tot en met 4 van Buffers en de energieopgaven van Elektrochemie (scheikunde).
  - Van Reactievergelijkingen zijn de telvragen (*Atomen tellen*) en het kiezen van formules niet vraag voor vraag nagelopen.
  - Van Kracht, beweging en energie zijn de keuzevragen gelezen in een steekproef (één per soort), niet allemaal.
  - De lange browsersuites van de labs zijn niet gedraaid. Geen echte telefoon, geen schermlezer.
  - Duizendtallen zijn alleen gezocht in natuurkunde en scheikunde, niet in de andere vakken.

## Uitkomst in het kort

In de nagerekende vragen staat geen fout antwoord. Wel schreven veertien natuurkundelabs getallen vanaf 1000 nog met een punt (3.750 N), terwijl het invoerveld een punt als komma leest. Dat is hetzelfde A-punt als eerder in Druk en Hefbomen; het is nu in beide vakken hersteld. In Kracht, beweging en energie stond een tabel met afgeronde waarden waar het lab met de onafgeronde waarden rekende.

| Vak | Bekeken | A | B | C | Issue |
|---|---|---|---|---|---|
| Natuurkunde | oefenvragen van 2 labs, duizendtallen in alle labs, getallen getypt in 4 labs | 1 (hersteld) | 3 (hersteld) | 2 (hersteld) | #2270 |
| Scheikunde | oefenvragen van 2 labs, duizendtallen in alle labs | 0 | 0 | 1 (open) | #2269 |

Geen A-punten open. De E-moduli (B, V4) en zes kleine tekstpunten uit de eerdere rondes zijn op 26-12 hersteld in #2411.

## Punten

### Hersteld

**Natuurkunde, veertien labs: duizendtallen met een punt**
- **A, regel V5** (klein per lab, **hersteld**): het lab schreef getallen vanaf 1000 met een punt. In Kracht, beweging en energie stond bijvoorbeeld "F = 1500 × 2,5 = 3.750 N". Wie 3.750 typt, krijgt 3,75 en dus fout (wel met een aanwijzing). → Een spatie als duizendtal. Het gaat om Kracht, beweging en energie, Bewegingsdiagrammen, Sportbewegingen (figuur), Remweg en veiligheid, Bruggen en constructies (materiaaltabel), Krachten tekenen (krachten optellen), Magnetisme (schuifwaarden), Schakelingen bouwen en Practicum elektriciteit (lux, en het onderdeel Thévenin), Schaal van het universum, Machten van 10, Van atoom tot heelal, Zon, maan en sterren (afstanden) en Het warme huis. In Van atoom tot heelal en Machten van 10 stonden daarnaast negen vaste teksten ("70.000 jaar", "384.400 km"). In scheikunde alleen de getalfunctie van de verdieping van Buffers. _Bewijs: `getal(18750, 0)` gaf "18.750" en geeft nu "18 750"; in 3250 gemaakte vragen 0 keer een punt als duizendtal en 1368 keer een spatie._

**Kracht, beweging en energie**
- **B, regel V5** (klein, **hersteld**): de tabel met luchtwrijving van de wielrenner toonde 3, 7, 13 en 20 N, maar het lab rekende met 3,2, 7,2, 12,8 en 20 N. De uitwerking was daardoor niet uit de tabel te halen: "20 − 13 − 4 = 3 N" en daarna "a = 3 / 75 = 0,043 m/s²". Het antwoord van de leerling telde door de marge wel goed. → Alleen tabellen met hele getallen (4, 9, 16, 25 en 8, 18, 32, 50). _Bewijs: 46 van de 250 vragen van niveau 11 hadden deze tabel._
- **B, regel V1** (klein, **hersteld**): bij de hoogste snelheid kon de nettokracht −1 N zijn, met de vraag "Bereken de versnelling" en het antwoord −0,01 m/s². → De aandrijfkracht wordt naar boven afgerond, dus de nettokracht is nooit negatief. _Bewijs: 6 van de 3250 vragen; nu 0._
- **C, regel V10** (klein, **hersteld**): getallen van vier cijfers stonden de ene keer met en de andere keer zonder scheiding ("1500 × 2,5 = 3.750"). → Overal dezelfde schrijfwijze.

**Hefbomen en katrollen**
- **B, regel V8** (klein, **hersteld**): bij drie soorten opgaven stond in de uitwerking alleen de formule, zonder getallen ("M = F × loodrechte arm." en "Arbeid = Flast × h = 150 × 0.15 J."). → De berekening en de uitkomst staan er nu bij.
- **C, regel V10** (klein, **hersteld**): in dezelfde opgaven stond een decimale punt ("Loodrechte arm = 0.25 m", "0.15"). → Komma.

### Open

- **C, regel V5** (klein): Reactievergelijkingen schrijft *koolstofmonoxide* en *stikstofmonoxide*; Formules en namen schrijft, zoals Binas, *koolstofmono-oxide* en *stikstofmono-oxide* (en rekent beide goed). De namen staan in `site/gedeeld/chemiegegevens.js`; dat bestand verander ik alleen op verzoek van JT. → Eén schrijfwijze kiezen.
- **Klein, regel V2:** een antwoord met eenheid ("780 N") geeft in Veren en krachtmeters, Krachten samenstellen, Geluid en Krachten tekenen "Vul eerst een getal in." De andere labs lezen dit wel. → Lezen met `leesGetal` uit `gedeeld/nakijken.js`. Getest op een branch; zie de reactie van 26-12 in #2270.
- **Duizendtallen in de andere vakken** zijn niet gezocht. Voorstel: meenemen bij de volgende audit van die vakken.

### Nagekeken zonder punten

- **Hefbomen en katrollen:** alle 68 opgaven gelezen; antwoorden, eenheden en marges kloppen. De eigen tests van het lab (zes scripts) slagen.
- **Kracht, beweging en energie:** in 3250 vragen wijkt geen eindantwoord af van de eigen berekening. Getypt: "3 750", "3750" en "3750 N" tellen goed bij 3750; "3.750" geeft de aanwijzing over de punt.
- **Formules en namen:** de 141 zouten en 28 moleculaire stoffen hebben de goede formule en naam. De ladingen van de ionen kloppen. Zilver telt ook goed met (I).
- **Reactievergelijkingen:** de 106 vergelijkingen kloppen en hebben de kleinste gehele getallen (`bal.mjs`).
- **Getallen in vier labs, na #2398, in het invoerveld:** Veren, vwo: 784 N → "780" goed, "0" en "1568" fout. Vmbo: 2225 N → "2200" goed. Krachten samenstellen: 1960 N → "2000" fout met de melding over 10 N/kg (terecht).
- **Binas:** de waarden in #2399 (NH₃ −0,459, NO₂ +0,332, diamant 5,3 eV, GaAs 1,40 eV) kloppen met de scan.

## Wat vaker voorkomt

1. **Een lab schrijft duizendtallen met een punt (A, regel V5).** De oorzaak is steeds dezelfde regel code: `toLocaleString('nl-NL')` zet een punt. In natuurkunde en scheikunde is dit nu overal hersteld. De andere vakken zijn niet doorzocht.
2. **De uitwerking toont afgeronde tussenstappen die samen niet kloppen (B, regel V5 en V8).** Gezien in Kracht, beweging en energie. → Bij het narekenen van de overige labs op letten.

## Voorstel voor de standaard

Geen.

## Zo ga je verder

- Reken de oefenvragen na van de labs onder *Niet bekeken*. De labs met de meeste rekenvragen zijn Massa en massapercentage, Titreren, Bewegingsdiagrammen en het leerpad van Remweg.
- Gebruik de nieuwe scripts in `controles/audits/vakinhoud/` (zie de README daar) als voorbeeld: vragen laten maken in de browser, opslaan en daarna opnieuw uitrekenen uit de vraagtekst.

## Voortgang (bijgewerkt)

| Vak | Onderdeel | Stand was | Stand nu | Opmerking |
|---|---|---|---|---|
| natuurkunde | Hefbomen en katrollen | deels | volledig | alle 68 opgaven gelezen; uitwerkingen aangevuld |
| natuurkunde | Kracht, beweging en energie | deels | volledig | 3250 vragen nagerekend; tabelvraag en duizendtallen hersteld; keuzevragen in steekproef |
| natuurkunde | Krachten tekenen, Veren en krachtmeters, Krachten samenstellen, Geluid | deels | deels | getallen getypt in het invoerveld; vragen niet nagerekend; eenheid achter het getal nog open |
| scheikunde | Formules en namen | deels | volledig | alle 169 stoffen nagekeken |
| scheikunde | Reactievergelijkingen | deels | deels | vergelijkingen en stofnamen nagekeken; telvragen niet |
