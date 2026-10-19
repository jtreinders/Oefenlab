# Natuurkundige controle — 19 oktober 2026

Uitgangspunt: GitHub main `9a8ac6657ba92052997606ef1802caa6121d72e9`.
Alle verplichte bestanden zijn via de GitHub-koppeling opgehaald; hun blobhashes
komen overeen met de lokale bestanden. De lokale checkout mist alleen PR #27,
met wijzigingen aan NaSk Startlab. De eerste Git-ophaalpoging was geblokkeerd door de netwerksandbox. Met netwerktoegang voor het commando werkt Git inmiddels wel.
De werkbranch op GitHub is rechtstreeks vanaf de actuele main gemaakt.

## Correct bevonden en behouden

- De arm is de loodrechte projectie van D op de werklijn. De tekens van
  (x − D) × Fy geven linksom en rechtsom correct weer. Werklijn door D: M = 0.
- Momentenwet en evenwicht inclusief het eigen gewicht van de gelijkmatige
  balk van 3 m: Z = 1,5 m. g = 10 N/kg.
- Vaste katrol n = 1, losse n = 2, één vaste + één losse n = 2,
  twee vaste + twee losse n = 4. Ftrek = mg/n en h = s/n.
- Ook de bestaande losse katrol behoudt de touwlengte: 2y − yvrij is constant.
  De eerste voorlopige verdenking hiervan bleek onjuist; geen foutreparatie.
- Bestaande 28 oefenvarianten, hints, uitwerkingen, scorevoorwaarden en
  lokale opslag zijn met de bijgewerkte testharnas gecontroleerd.

## Verbeterpunten, geen bewezen fouten in het rekenmodel

- De oorspronkelijke browserbron en 3D-module bevatten afzonderlijke lijsten
  touwcoördinaten. Nieuwe opstellingen vragen één geometriebron.
- Vrij proberen mist verplaatsbare gewichten en een geldige takelbouwmodus.
- De bouwuitvoer verwees naar een historische exportmap; de build schrijft
  voortaan direct de bestaande leerlingpagina en kan bytegelijkheid controleren.
- Oude tests verwachtten historische lokale afhankelijkheden en exportpaden.
  Het testharnas gebruikt nu normale module-resolutie en de echte gedeelde klok.

## Nieuwe regressiebasis

`node bronnen/hefbomen/tests/model.cjs` controleert naast armen en momenten
voor iedere toegestane touwvoering het aantal verticale dragende delen,
constante totale touwlengte tijdens hijsen, beweging van het vrije uiteinde,
F × s = mg × h en afwijzen van ongeldige bouwcombinaties.

Kantelen blijft een indicatie van de begindraairichting, geen berekende
rotatiedynamica. Katrollen blijven ideaal, massaloos en wrijvingsloos;
de kracht geldt bij langzaam hijsen met constante snelheid.

## Controle tegen recentere main

Tijdens het werk verscheen main `ae17f1c` (PR #28, Stoffenonderzoekslab).
De verplichte hefboombestanden, ontwikkelafspraken, catalogus en gedeelde
ondersteuningsbestanden zijn daarin ongewijzigd. De werkbranch wordt vóór
oplevering op deze main gebaseerd; de wijzigingen aan de andere labs blijven behouden.
