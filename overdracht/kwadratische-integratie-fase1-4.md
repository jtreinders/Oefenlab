# Integratierapport Kwadratische vergelijkingenlab — fase 1 t/m 4

Datum: 24 oktober 2026. Uitgevoerd door Claude (in plaats van Codex).
Branch: `integratie/kwadratische-fase1-4` = actuele `main` (`6ff5bf2`) + `feat/kwadratische-fase4-grafieken` (`3837c18`).
Niets gemerged in `main`, niets gepubliceerd.

## Conclusie in het kort

- De vijf pull requests vormen één nette keten en passen zonder conflict op de actuele `main`.
- Alle automatische tests slagen: Node, de gerichte Chromium-test, `controleer.py` en de volledige sitetest.
- Scoretelling, opslag, bediening met toetsenbord en mobiel (390 px) werken.
- **Eén blokkerend punt voor publicatie:** in de nieuwe routes Stap voor stap en Discriminant staan vergelijkingen
  in ruwe computernotatie, bijvoorbeeld `1x² + (−3)x + (0) = 0`. Dit is nieuw in deze reeks.
- Daarnaast een lijst verbeterpunten voor later. Die blokkeren publicatie niet.

## 1. Status van de pull requests

| PR | Titel | Basis | Status | CI |
|---|---|---|---|---|
| #154 | Fase 1: onderwerpgerichte uitleg en oefeningen | `main` | Draft, conflictvrij | overgeslagen |
| #157 | Fase 2A: tussenstappen | branch van #154 | Draft, conflictvrij | overgeslagen |
| #158 | Fase 2B: generatoren en drie niveaus | branch van #157 | Draft, conflictvrij | overgeslagen |
| #159 | Fase 3: toepassen, contexten, exact/afgerond | branch van #158 | Draft, conflictvrij | overgeslagen |
| #160 | Fase 4: interactieve parabolen | branch van #159 | Draft, conflictvrij | overgeslagen |

- De keten is lineair: elke branch bevat de vorige volledig. Fase 4 bevat dus alles.
- **De GitHub-controles zijn bij geen van de vijf gedraaid.** De workflow slaat draft-PR's over
  (`if: … !github.event.pull_request.draft`). "Overgeslagen" is dus geen groen vinkje. Ik heb dezelfde controles
  lokaal gedraaid (zie §4). De integratie-PR is ook een concept; de lichte GitHub-controle draait pas als jij hem op
  "Ready for review" zet. De volledige browsertests draaien daarna in de nachtcontrole.

## 2. De twee commits waarmee `main` voorloopt

| Commit | Wat | Invloed op het lab |
|---|---|---|
| `a1ce987` (#155) | `overdracht/FASE1-NULMETING-20261024.md` toegevoegd | Geen. Alleen een document buiten `site/`. |
| `6ff5bf2` (#156) | Knop "Over dit vak" op de startpagina (`homepage.js`, `homepage.css`) | Geen. Raakt geen bestand van het lab. |

Samenvoegen gaf geen conflict. Het verschil tussen de integratiebranch en fase 4 is precies deze drie bestanden.

## 3. Integratiebranch

`integratie/kwadratische-fase1-4` is gemaakt vanaf de actuele `main` met één merge-commit van fase 4.
De vijf losse PR's zijn niet aangepast.

**Advies voor mergen:** merge alleen de integratie-PR (na B1) en sluit daarna #154, #157, #158, #159 en #160.
Mergen in vijf stappen kan ook, maar dan moet bij elke stap de basis van de volgende PR naar `main` wijzen.
Dat is foutgevoelig (vergelijk PR #127 bij het Weerlab).

## 4. Tests opnieuw uitgevoerd

| Test | Resultaat |
|---|---|
| 7 Node-suites `bronnen/kwadratische-vergelijkingen/*.test.cjs` | 75 van 75 geslaagd |
| `kwadratische-methodekeuze/exact.test.js`, `generator.test.js`, `kwadratische-grafieken/grafieken.test.js` | geslaagd |
| Gerichte Chromium-test `browser.py` (390, 768, 1280, 1920 px en geblokkeerde opslag) | 48 van 48 PASS, exitcode 0; `generated: 7000`, `parserCalls: 14018` |
| `tools/controleer.py` | 97 html-bestanden, alles in orde |
| `tools/browsertest.py` (hele site) | 81 pagina's in orde; alleen de twee bekende waarschuwingen (Schakelingenlab en practicum op 390 px) |

`browser.py` overschrijft bij elke run de zes reviewbeelden in `overdracht/screenshots/kwadratische-fase4/`.
Die heb ik teruggezet; ze zijn niet opnieuw gecommit.

### Eigen controles (los van de tests van de bouwer)

- **Alle 9 onderwerpen × 3 werkvormen** op 390 en 1280 px: geen horizontale scroll, steeds precies één paneel zichtbaar.
- **Geen** JS-fouten, **geen** verzoeken naar andere domeinen, geen dubbele id's, elk invoerveld heeft een label.
- Focus zichtbaar (3 px). Tekstcontrast van de eigen kleuren 5,8:1 of hoger (eis 4,5:1).
- Tikdoelen: alles minstens 44 px, behalve de site-brede link "Alle onderdelen" (22 px hoog, komt uit `terug.js`).
- **Scoretelling** (Discriminant): goed → zelfstandig +1; nog eens Controleer → geen extra punt; hint na afronden → geen
  wijziging; fout-dan-goed → met hulp +1; hint-dan-goed → met hulp +1; Opnieuw na goed → geen dubbele telling;
  na herladen alles behouden. Alles correct.
- Opslag gebruikt dezelfde drie sleutels als de huidige live versie (`kwadratische_voortgang`, `…_grafiek_…`, `…_methode_…`).
  Bestaande voortgang van leerlingen blijft dus staan. Met geblokkeerde opslag werkt de app zonder fouten.
- Geen andere pagina linkt naar onderdelen van het lab (geen `#`-links die kapot kunnen gaan).

## 5. Leerlingroute

| Onderdeel | Bevinding |
|---|---|
| Uitleg | Per onderwerp twee uitgewerkte voorbeelden met controle en een "veelgemaakte fout". Helder. |
| Oefenen, eindantwoord | Werkt; exacte invoer (breuken, `sqrt`) en afronding (komma/punt) worden goed beoordeeld. |
| Tussenstappen | Werkt; elke stap wordt gecontroleerd, vier hints per stap. **Zie B1 (notatie).** |
| Niveaus | Basis/Gevorderd/Uitdaging verschillen echt (breuken, herleiden, meer oplossingsgevallen). |
| Methodekeuze | Kiezen en toepassen werkt; ook een minder handige maar geldige methode wordt goedgekeurd. |
| Contexten | Oppervlakte, beweging, opbrengst; eenheid en domein worden gecontroleerd. |
| Grafieken | Verkenner en grafisch oefenen werken; voorspellen vóór onthullen. **Zie V5 (mobiel).** |
| Vrij proberen | Zelfde paraboolverkenner voor elk onderwerp. |

## 6. Blokkerend vóór publicatie

### B1. Ruwe notatie in Stap voor stap en Discriminant (nieuw in #154/#157)

Leerlingen zien vergelijkingen zoals:

```
1x² + (1)x + (0) = 0
-1x² + (0)x + (4) = 0
-2x² + (14)x + (-20) = 0
```

Gemeten in de browser, 25 opgaven per combinatie:

| Route | Basis | Gevorderd | Uitdaging |
|---|---|---|---|
| Ontbinden — Stap voor stap | 25/25 | 14/25 | 18/25 |
| Kwadraat afsplitsen — Stap voor stap | 25/25 | 16/25 | 16/25 |
| Abc-formule — Stap voor stap | 21/25 | 14/25 | 15/25 |
| Discriminant | 21/25 | 21/25 | 21/25 |

(Op gevorderd/uitdaging zijn dat deels breuken tussen haakjes, zoals `+ (1/2)`; dat is minder erg.)

Waarom blokkerend: in een wiskundelab is de notatie de leerstof. `1x²`, `(0)x` en `+ (−3)x` schrijft geen docent op.
Het is ook inconsistent: in Uitleg staat het wél netjes, en de hints mengen `-` en `−`.

Oorzaak: `polyText` en `linearText` in `tussenstappen.js` (regel 48–49) en dezelfde opbouw in `niveaus.js`.
Voorstel: één opmaakfunctie voor alle getoonde formules, plus een test die faalt op `1x`, `(0)`, `+ (−` en `0x`.
Ik heb dit **niet** aangepast: het raakt alle generatoren en de tests vergelijken de getoonde tekst. Eerst jouw akkoord.

## 7. Verbeterpunten voor later (niet blokkerend)

| # | Punt | Sinds |
|---|---|---|
| V1 | Ook in Eindantwoord, Voorkennis en Gemengd (basis) staat `1x²`, `1(x − 3)²`, `-2(x)²`, `(x)(x + 2)`. Zelfde oplossing als B1. | al live op `main` |
| V2 | Feedback bij een fout eindantwoord is algemeen (drie vaste tips), niet gericht op de fout. Bij Discriminant en tussenstappen is het wel gericht. | al live |
| V3 | ✓/✗/! niet overal: de oude grafiekoefening zegt "Nog niet goed" zonder ✗. Tekst is er wel, dus geen kleur-alleen-probleem. | al live |
| V4 | Bij Contextopgaven staat de score "Vergelijkingen …"; contexten tellen daarin mee. "Totaal inclusief grafieken en methodekeuze" noemt contexten niet. Telling klopt, het label verwart. | #159 |
| V5 | Telefoon: de negen onderwerpknoppen vullen het hele eerste scherm. In de verkenner staat de grafiek pas na ongeveer drie schermen bedieningselementen, en de statustekst staat er twee keer. Schuif en grafiek zijn niet tegelijk te zien. | #160 |
| V6 | Vormgeving wijkt af van `oefenlab.css`: eigen ruitjesachtergrond, tabbladen in drie eigen kleuren in plaats van de vakkleur, Bricolage voor alle koppen (hoort alleen bij de titel). | al live |
| V7 | Code is grotendeels op één regel geschreven (bijv. `uitleg.js`: 15 kB op 12 regels). Lastig te reviewen voor de volgende agent. | hele reeks |
| V8 | Leerdoelenmatrix: de eerste tabel ("na #144") is verouderd en zegt nog "Ontbreekt" bij methodekeuze, context en exact/afgerond. Vervangen door één actuele tabel. `TESTPLAN.md` stapelt historie; een korte actuele versie bovenaan helpt. | documentatie |
| V9 | ±5,6 MB reviewbeelden in `overdracht/screenshots/`, en `browser.py` overschrijft ze bij elke run. Beter: alleen naar `/tmp` schrijven. | hele reeks |
| V10 | Lab staat niet in `sitemap.xml` (net als het Weerlab, issue #140). | al live |
| V11 | "Alle onderdelen"-link is 22 px hoog (`terug.js`, site-breed). Voorstel, geen wijziging. | site-breed |

## 8. Leerdoelen: resterende didactische hiaten

Getoetst tegen de zeven acceptatiecriteria in `kwadratische-vergelijkingen-leerdoelen.md`.

| Criterium | Stand |
|---|---|
| 1. Uitleg, twee oefenvormen, feedback en toetsing per vaardigheid | Grotendeels. Merkwaardige producten heeft geen eigen onderwerp; het zit als variant onder Voorkennis. Er is geen toets/zelftest: geen vragenbank in het Toetslab. |
| 2. D<0, D=0, D>0; herhaalde en niet-gehele oplossingen | Ja. |
| 3. Herleiden, negatieve en gebroken coëfficiënten | Ja, vanaf Gevorderd. |
| 4. Methodekeuze zonder voorzeggen | Ja. |
| 5. Exacte vormen en afronding | Ja, maar afronden alleen in Gemengd en Contexten. |
| 6. Contexten met eenheden en domein | Ja, drie families. De in de matrix genoemde "brug"-context ontbreekt. |
| 7. Wiskundige, functionele, mobiele en toegankelijkheidstests | Automatisch ja. Handmatig nee (zie §9). |

Verder bekend en door de bouwer zelf genoemd: geen diagnose of beheersing per deelvaardigheid, en de vergelijking
met de opgaven uit het boek is nog niet gedaan.

## 9. Niet getest

- Safari en een echte iPhone of Android-telefoon (alleen Chromium met nagebootst aanraakscherm).
- Een schermlezer (VoiceOver, NVDA) en de volledige focusvolgorde met de hand.
- Een volledige WCAG-audit.
- Gebruik door leerlingen in een les.

## 10. Let op bij mergen

Na een merge in `main` publiceert de nachtcontrole om 23:00 automatisch, als alle tests slagen.
Wat je merget, staat dus de volgende ochtend online. Merge daarom pas na B1.
