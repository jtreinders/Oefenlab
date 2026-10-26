# Integratierapport Kwadratische vergelijkingenlab — fase 1 t/m 4

Datum: 24 oktober 2026. Uitgevoerd door Claude (in plaats van Codex).
Branch: `integratie/kwadratische-fase1-4` = actuele `main` (`6ff5bf2`) + `feat/kwadratische-fase4-grafieken` (`3837c18`)
+ correcties voor publicatie (deze ronde). Draft-PR #161. Niets gemerged in `main`, niets gepubliceerd.

## Conclusie in het kort

- **Geen blokkerende fouten meer.** Het enige blokkerende punt (B1, ruwe formulenotatie) is opgelost.
- Alle formules die een leerling ziet, lopen nu via één module (`formules.js`). Rekenen en antwoordcontrole zijn
  niet veranderd, op één verbetering na: bij afgeronde antwoorden telt een echt minteken (−) nu ook als min.
- Nieuwe tests zoeken onwenselijke notatie in alle generatoren én in de echte leerlinginterface (alle onderwerpen,
  niveaus en routes, op 1280 en 390 px). Ze falen op de oude code en slagen op de nieuwe.
- Alle automatische tests slagen: Node, de gerichte Chromium-test, `controleer.py` en de volledige sitetest.
- De verbeterpunten in §7 blokkeren publicatie niet. Handmatige controles (Safari, schermlezer, lesproef) staan in §9.

## 1. Status van de pull requests

| PR | Titel | Basis | Status | CI |
|---|---|---|---|---|
| #154 | Fase 1: onderwerpgerichte uitleg en oefeningen | `main` | Draft, conflictvrij | overgeslagen |
| #157 | Fase 2A: tussenstappen | branch van #154 | Draft, conflictvrij | overgeslagen |
| #158 | Fase 2B: generatoren en drie niveaus | branch van #157 | Draft, conflictvrij | overgeslagen |
| #159 | Fase 3: toepassen, contexten, exact/afgerond | branch van #158 | Draft, conflictvrij | overgeslagen |
| #160 | Fase 4: interactieve parabolen | branch van #159 | Draft, conflictvrij | overgeslagen |
| #161 | Integratie fase 1–4 + correcties | `main` | Draft | overgeslagen (concept) |

- De keten is lineair: elke branch bevat de vorige volledig. Fase 4 bevat dus alles.
- De GitHub-controles draaien niet bij concepten. Ik heb dezelfde controles lokaal gedraaid (§4). De lichte
  GitHub-controle draait pas als #161 op "Ready for review" staat; de volledige browsertests draaien in de nachtcontrole.

## 2. De twee commits waarmee `main` voorloopt

| Commit | Wat | Invloed op het lab |
|---|---|---|
| `a1ce987` (#155) | `overdracht/FASE1-NULMETING-20261024.md` toegevoegd | Geen. Alleen een document buiten `site/`. |
| `6ff5bf2` (#156) | Knop "Over dit vak" op de startpagina (`homepage.js`, `homepage.css`) | Geen. Raakt geen bestand van het lab. |

## 3. Integratiebranch en advies voor mergen

De branch is gemaakt vanaf de actuele `main` met één merge-commit van fase 4, plus de correcties van §6.
De vijf losse PR's zijn niet aangepast.

**Advies:** merge alleen #161 en sluit daarna #154, #157, #158, #159 en #160. Mergen in vijf stappen kan ook,
maar dan moet bij elke stap de basis van de volgende PR naar `main` wijzen. Dat is foutgevoelig (vergelijk PR #127).

## 4. Tests (eindversie)

| Test | Resultaat |
|---|---|
| 8 Node-suites `bronnen/kwadratische-vergelijkingen/*.test.cjs` (waarvan 1 nieuw: `notatie.test.cjs`) | 84 van 84 geslaagd |
| `kwadratische-methodekeuze/exact.test.js`, `generator.test.js`, `kwadratische-grafieken/grafieken.test.js` | geslaagd |
| Gerichte Chromium-test `browser.py` (390, 768, 1280, 1920 px en geblokkeerde opslag), nu inclusief de notatietest | 50 van 50 PASS, exitcode 0; `generated: 7000`, `parserCalls: 14018` |
| Notatie in de interface (`notatie-browser.py`, 1280 en 390 px) | per breedte 1.779 tekstscans, 209 stapantwoorden en 72 eindantwoorden ingevuld zoals getoond en goedgekeurd; 0 bevindingen |
| `tools/controleer.py` | 97 html-bestanden, alles in orde |
| `tools/browsertest.py` (hele site) | 81 pagina's in orde; alleen de twee bekende waarschuwingen (Schakelingenlab en practicum op 390 px) |

`browser.py` overschrijft bij elke run de reviewbeelden in `overdracht/screenshots/kwadratische-fase4/`.
Die zijn teruggezet en niet opnieuw gecommit.

### Bewijs dat de nieuwe tests werken

Dezelfde tests op de code van vóór deze ronde:

- `notatie.test.cjs`: 5 van 9 onderdelen falen, met precies de bekende fouten, zoals `(x)(x − 2) = 0`,
  `1x² + (3)x + (0) = 0`, `(x + 0)(x + 2) = 35` en `horizontale lijn y = -2`.
- De interfacescan vindt in drie onderwerpen al 12 bevindingen, waaronder `1(x + (3))` in een hint en
  `(-1-sqrt(25))/(2)` als getoond antwoord voor −3.

### Eigen controles (uit de eerste ronde, nog geldig)

- Alle 9 onderwerpen × 3 werkvormen op 390 en 1280 px: geen horizontale scroll, steeds één paneel zichtbaar.
- Geen JS-fouten, geen verzoeken naar andere domeinen, geen dubbele id's, elk invoerveld heeft een label.
- Focus zichtbaar (3 px); tekstcontrast van de eigen kleuren 5,8:1 of hoger.
- Scoretelling correct, ook bij dubbel controleren, hint na afronden, Opnieuw en herladen.
- Opslag gebruikt dezelfde drie sleutels als de live versie; bestaande voortgang van leerlingen blijft staan.

## 5. Leerlingroute

| Onderdeel | Bevinding |
|---|---|
| Uitleg | Per onderwerp twee uitgewerkte voorbeelden met controle en een "veelgemaakte fout". |
| Oefenen, eindantwoord | Werkt; de oplossingen in de laatste hint zijn vereenvoudigd en worden goedgekeurd als je ze overneemt. |
| Tussenstappen | Werkt; nette vergelijkingen, invulvoorbeelden als `(−3)² − 4 · 2 · (−5)`, en het antwoord in hint 4 is direct invoerbaar. |
| Niveaus | Basis/Gevorderd/Uitdaging verschillen echt (breuken, herleiden, meer oplossingsgevallen). |
| Methodekeuze | Kiezen en toepassen werkt; een minder handige maar geldige methode wordt goedgekeurd. |
| Contexten | Modellen zoals `x(x + 3) = 40` en `(x + 3)(24 − 2x) = 109`; eenheid en domein worden gecontroleerd. |
| Grafieken | Verkenner en grafisch oefenen werken; minteken en decimale komma op assen en in de teksten. |

## 6. Wat er in deze ronde is veranderd

### B1 opgelost: één centrale formuleweergave

Nieuw bestand `site/wiskunde/kwadratische-vergelijkingen/formules.js` (`KwadratischeFormule`):

- `veelterm`, `termen`, `factor`, `product`, `metConstante`, `vergelijking`: nette vergelijkingen.
  `1x²` → `x²`, `−1x²` → `−x²`, `+ (−3)x` → `− 3x`, `+ (0)` weg, `1(x − 3)²` → `(x − 3)²`,
  `x² + 0x + 0 = 0` → `x² = 0`, `(x)(x + 2)` → `x(x + 2)`, losse factor `x − 3` zonder haakjes.
- `getal` en `invul`: echt minteken; negatieve getallen en breuken alleen tussen haakjes bij invullen.
- `antwoord` en `exact`: getoonde antwoorden vereenvoudigd en weer invoerbaar, bijvoorbeeld `(0-sqrt(128))/(4)` → `−2√2`,
  `(1+sqrt(5))/(2)` → `(1 + √5)/2`, `-4/8` → `−1/2`, `2.41` → `2,41`.
- `controleer`: de controleregels voor onwenselijke notatie (gebruikt door de tests).

Aangesloten in: `rekenen.js` (basisopgaven, ook al live), `niveaus.js`, `tussenstappen.js`, `toepassen.js`,
`grafiek-rekenen.js` (formule en getallen op de assen), `grafiek-taken.js`, `grafiek-verkenner.js`,
`tussenstappen-ui.js` (antwoord in hint 4), `oefening.js` en `grafieken.js` (oude grafiekoefening) en `index.html`
(Discriminant, oude methode-opgave, oplossingen in de laatste hint, afrondstap). `index.html` laadt nu
`exact.js` en `formules.js` vóór `rekenen.js`.

Uitlegteksten in `uitleg.js` waren al netjes en zijn niet veranderd.

### Andere correcties

| Wat | Waarom |
|---|---|
| Afgeronde antwoorden: `−` telt als min (`exact.js`, `toepassen.js`, `index.html`) | Gevonden door de nieuwe interfacetest: de hint toonde `−2,0`, maar dat werd geweigerd. Exacte antwoorden accepteerden `−` al. |
| Verkenner: `y = -0.41` naast de schuif → `y = −0,41`; getypte hoogte zoals `1/2` of `0,5` netjes in de teksten | Gevonden door de interfacetest. |
| Scorelabels: "Vergelijkingen en contextopgaven — …" en bij Contextopgaven "Score vergelijkingen en contextopgaven samen — …" | Contexten tellen al mee in de vergelijkingenscore. Alleen de labels zeggen dat nu. Opslagsleutels en totalen zijn ongewijzigd. |
| Leerdoelenmatrix: verouderde tabel vervangen door één actuele tabel, met de stand van de zeven acceptatiecriteria | De oude tabel zei nog "Ontbreekt" bij onderdelen die er nu zijn. Die staat nu als historie. |

### Tests aangepast of toegevoegd

- Nieuw: `notatie.test.cjs` en `notatie-browser.py` (zie `TESTPLAN.md`). `browser.py` roept de interfacetest aan.
- `browser.py` las a, b en c uit de oude notatie (`(-3)x + (5)`); nu uit de nette vergelijking, en het weigert de oude.
- De evaluatoren in `rekenen.test.cjs` en `niveaus.test.cjs` begrepen `−(x − 3)²` en `x(x + 2)` niet; nu wel.
  De controle dat de getoonde vergelijking gelijk is aan de bedoelde blijft even streng.

## 7. Verbeterpunten voor later (niet blokkerend)

| # | Punt | Stand |
|---|---|---|
| V1 | Ruwe notatie in Eindantwoord, Voorkennis en Gemengd (al live op `main`) | **Opgelost** in deze ronde. |
| V2 | Feedback bij een fout eindantwoord is algemeen (drie vaste tips), niet gericht op de fout. | open |
| V3 | De oude grafiekoefening zegt "Nog niet goed" zonder ✗. Tekst is er wel. | open |
| V4 | Verwarrend scorelabel bij Contextopgaven | **Opgelost.** |
| V5 | Telefoon: negen onderwerpknoppen vullen het eerste scherm; in de verkenner staat de grafiek pas na ongeveer drie schermen; de statustekst staat er twee keer. | open |
| V6 | Vormgeving wijkt af van `oefenlab.css` (ruitjesachtergrond, eigen tabkleuren, Bricolage voor alle koppen). Al live. | open |
| V7 | Veel code op één regel; lastig te reviewen. | open |
| V8 | Verouderde tabel in de leerdoelenmatrix | **Opgelost.** `TESTPLAN.md` stapelt nog historie. |
| V9 | ±5,6 MB reviewbeelden in `overdracht/screenshots/`; `browser.py` overschrijft ze bij elke run. | open |
| V10 | Lab staat niet in `sitemap.xml` (net als het Weerlab, issue #140). | open |
| V11 | "Alle onderdelen"-link is 22 px hoog (`terug.js`, site-breed). Voorstel. | open |
| V12 | Breukcoëfficiënten staan tussen haakjes, zoals `(1/2)x²`. Dat is correct en invoerbaar, maar `½x²` leest rustiger. Bewuste keuze nu: zo typt de leerling het ook. | open |
| V13 | De kopieën in `bronnen/kwadratische-grafieken/` en `bronnen/kwadratische-methodekeuze/` zijn oude prototypes die al afwijken van `site/`. Niet aangepast. | open |

## 8. Leerdoelen: resterende didactische hiaten

Zie de nieuwe tabel in `kwadratische-vergelijkingen-leerdoelen.md`. Kort:

- Geen toetsing: er is geen vragenbank in het Toetslab en geen zelftest.
- Merkwaardige producten heeft geen eigen onderwerp en geen aparte stapcontrole van de herkenning.
- De eigen discriminantoefening heeft nog geen niveaus.
- Drie contextfamilies; andere typen ontbreken.
- Geen diagnose of beheersing per deelvaardigheid; de vergelijking met de opgaven uit het boek is nog niet gedaan.

## 9. Niet getest

- Safari en een echte iPhone of Android-telefoon (alleen Chromium met nagebootst aanraakscherm).
- Een schermlezer (VoiceOver, NVDA) en de volledige focusvolgorde met de hand.
- Een volledige WCAG-audit.
- Gebruik door leerlingen in een les.

## 10. Let op bij mergen

Na een merge in `main` publiceert de nachtcontrole om 23:00 automatisch, als alle tests slagen.
Wat je merget, staat dus de volgende ochtend online.
