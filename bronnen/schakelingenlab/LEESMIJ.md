# Schakelingenlab – bronbestanden

Uit deze bronnen worden drie bestanden gebouwd:
- `schakelingenlab.html` (Vrij proberen),
- `practicum.html` (Oefenen),
- `practicum-levels.js` (de opdrachten van het practicum, een kopie van `i_levels.js`).

## Opnieuw bouwen

```
sh build.sh
```

Je hebt alleen python3 nodig. De drie bestanden verschijnen in deze map. De huidige repository gebruikt `site/natuurkunde/schakelingenlab/`.
De drie bestanden zijn daar al aanwezig. De twee HTML-pagina’s hebben bovendien
een gedeelde teruglink (`../../terug.js`), die de oorspronkelijke build nog niet
toevoegt. Behoud die bij een volgende bewuste wijziging. De vlakke oude paden uit
de overdracht mogen de bestaande doorverwijspagina niet vervangen.
Voer de build bij voorkeur op een tijdelijke kopie van de bronmap uit.

## Welk bestand doet wat

| Bestand | Inhoud |
|---|---|
| `a_head.html` | `<head>`, alle CSS en de HTML van het lab (panelen, knoppen). Op de plek van `/*FONTS*/` komt `fonts.css`. |
| `fonts.css` | Lettertype Inter (400/500/600/700), als base64 ingebakken (SIL OFL 1.1). |
| `b_core.js` | `CFG` (instellingen en constanten), hulpfuncties en het rekenhart (MNA-solver met Newton-iteratie, `solveCircuit`). |
| `c_parts.js` | Tekenhulpjes, basisklasse `El`, draad, batterij, voeding, schuifweerstand, weerstandsdraad en de analoge meters. |
| `e_modules.js` | Omgeving (`ENV`), pn-overgang, kastje-basis `Mod`, gloeilamp, weerstand, schakelaars, zekering, condensator, diode, LED, NTC, PTC, LDR en zonnecel. |
| `f_step3.js` | Geluid, transistor, relais, zoemer, magneet, reedcontact, motor, digitale meters, voorwerpen testen (`VOORWERPEN`: munt, paperclip, aluminiumfolie, potloodstift, gum, liniaal), spanningsmeter met meetpennen (`ProbeMeter`), en de gereedschapskist (`GROUPS`, `GROUPS_BASIS` voor de knop Basis/Alle, `TYPES`). |
| `d_ui.js` | Tekenen, bediening, bewerkpaneel, meettabel, opslaan/openen, voorbeeldschakeling en de hoofdlus. |
| `g_tidy.js` | De knop "Netjes ordenen". |
| `p_body.html` | De CSS en HTML die alleen het practicum gebruikt. Komt in de plaats van de body uit `a_head.html`. |
| `h_practicum.js` | Practicum: overzicht, opdrachtpaneel, nakijken (schema, eisen, meten), hints en voortgang. |
| `i_levels.js` | Alle opdrachten. Uitleg van de velden staat bovenaan het bestand. |

**Canonical-link.** `build.sh` zet de canonical-link van de site direct na de `<title>`. Een build levert dus dezelfde bestanden als op de site.

**Kist Basis/Alle.** In het vrije lab kiest de leerling rechtsboven *Basis* (onderbouw: draad, batterij, lampje, weerstand, schakelaar, voorwerpen en digitale meters) of *Alle*. De keuze blijft bewaard (`localStorage`, sleutel `schakelingenlab_kist`). Een docent kan ook linken met `?kist=basis`.

**Volgorde.** De volgorde van de scripts is belangrijk: `b_core`, `c_parts`, `e_modules`, `f_step3`, `d_ui`, `g_tidy`, en voor het practicum daarna `h_practicum`.

**Alleen een opdracht wijzigen.** Dan hoef je niets te bouwen. Pas `practicum-levels.js` op de site direct aan, en houd `i_levels.js` hier gelijk.

## Tests (`tests/`)

Dit zijn Playwright-scripts uit de bouwfase. Ze draaien met Node en Chromium:

```
NODE_PATH=$(npm root -g) node tests/test-phys.js
```

De paden in de scripts wijzen nog naar `/home/claude/lab/...`. Pas die aan naar de plek van de gebouwde html.

| Script | Wat het test |
|---|---|
| `test-phys.js` | Natuurkunde: serie, parallel, meters, zekering, voeding, lamp, spanningsdeler, ρ·ℓ/A. |
| `test-s2t.js` | Diode, LED, LDR, NTC, PTC en zonnecel. |
| `test-s3t.js` | Transistor, relais, motor, zoemer en reedcontact. |
| `test-cap.js` | RC-tijd van de condensator. |
| `test-dig.js` | Digitale meters. |
| `test-tidy.js` | Netjes ordenen. |
| `test-meas.js` | Meettabel en de aan/uit-knop van de voeding. |
| `test-pr2.js` | Lost elke practicumopdracht op (goed en fout). |
| `test-pr3.js` | Expert 1 en hints, met screenshots. |
| `test-shot.js` | Screenshot van het lab. |

## extra/

`circuit-constructiedoos-gelijkstroom-virtueel-lab.html` is de oorspronkelijke PhET-simulatie, die ik eerst als één los bestand heb gemaakt. De simulatie staat in het Nederlands, de Google Analytics-verwijzingen zijn eruit. Licentie: CC BY-NC 4.0, © PhET Interactive Simulations, University of Colorado Boulder. Het bestand is geen onderdeel van de site en dient alleen als referentie.
