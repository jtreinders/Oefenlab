# Overdracht: Titreerlab

## Wat het is en voor wie
Scheikundeapp over **zuur-base-indicatoren** (kleur opzoeken zoals in Binas tabel 36) en **titreren** met een buret: eerst zoutzuur met natronloog in vaste hoeveelheden, daarna een onbekend zuur met zelfgekozen verdunning. Met een deeltjesmodel (H⁺/H₃O⁺, OH⁻, neutralisatie) in de stijl van JT's eigen uitleg.

- Vak: scheikunde (NaSk2). Indicatoren en deeltjesuitleg: vmbo-T/GL klas 3–4. Titratie 2 (mmol, verdunningsfactor) is havo/vwo-niveau.
- Bestand: `site/scheikunde/titreerlab.html` (één zelfstandig html-bestand, geen externe scripts).

## Versie
Versie 4, 12 oktober 2026. (v1, v2 deeltjes/hints en v3 H⁺|H₃O⁺-knop: 11 okt.)
Er is geen build: het html-bestand ís de bron.

## Opbouw
- Tabbladen **Oefenen · Vrij proberen · Uitleg**.
- **Oefenen** = overzicht met drie onderdelen (voortgang lokaal):
  1. Kleur van een indicator aflezen: 10 vragen (kleur bij een pH buiten het omslagtraject, en elke derde vraag het omslagtraject zelf), Binas tabel 36 staat rechts, hintknop.
  2. Titratie 1: 10,00 mL zoutzuur 0,100 mol/L + 20 mL water, natronloog 0,100 mol/L. Indicator kiezen (met advies) → beginstand aflezen in de vergroting → titreren (1 druppel 0,05 mL / scheutje 0,5 mL / kraan open ingedrukt, 2 mL/s) → eindpunt melden → eindstand → verbruik → mmol OH⁻ → mmol H⁺ → c(HCl). Titratiecurve achteraf.
  3. Onbekend zuur: c tussen 0,40 en 2,00 mol/L. Zelf kiezen: pipet (1/2/5/10/25 mL) + maatkolf (50/100/250/500 mL), te titreren volume (5/10/20/25 mL), indicator. Meerdere titraties (tabel), buret kan leeg raken. Berekening a–f met hint per regel; daarna de echte waarde en afwijking + advies.
- **Hint-knop** per stap met oplopende hints; bij het aflezen van de buret geeft de laatste hint de stand, met een knop "Vul dit in".
- **Vrij proberen**: (a) indicatoren opzoeken met pH-schuif, tabel als Binas 36 en reageerbuizen; (b) vrij titreren: zoutzuur 0,050/0,100/0,200 mol/L, 5/10/20 mL, elke indicator, pH-meter, grafiek van de eigen metingen.
- **Uitleg**: bovenaan **Stap voor stap: zo titreer je** (geanimeerd met de opstelling rechts: pipetteren, indicator, beginstand, vlot titreren, druppel voor druppel, eindpunt, rekenen). Daarna JT's deeltjesuitleg als bewegende bakjes: sterk zuur (alle H⁺ los), zwak zuur azijnzuur (deel los), natronloog, neutralisatie met pH-balk; schakelaar **H⁺ | H₃O⁺** (geldt voor alle bakjes, ook het venster "In de erlenmeyer"). Dan stappenplan, rekenen, indicator kiezen, waarom een sprong.
- Opstelling: buret met vergroting van de meniscus, kraan die opendraait, druppels die aan de punt groeien en vallen, kringetje op het oppervlak, stromende straal; bij elke druppel een gekleurde wolk die langer blijft hoe dichter bij het eindpunt. Venster "In de erlenmeyer (deeltjes)" loopt mee met de titratie.

## Belangrijke keuzes (niet terugdraaien)
- **Omslagtrajecten afgelezen uit de afbeelding van Binas tabel 36** (GKT-editie van JT; daar staan geen getallen bij): thymolblauw 1,2–2,8 en 8,0–9,6; dimethylgeel 2,9–4,0; methyloranje 3,2–4,4 (rood → oranje); methylrood 4,8–6,0; broomfenolrood 5,2–6,8; lakmoes 5,6–8,0; broomthymolblauw 6,0–7,6; fenolrood 6,8–8,0; fenolftaleïne 8,2–10,0 (kleurloos → paars); rodekoolsap 2,5–3,5 / 6,3–7,2 / 10,5–11,0 / 12,4–13,0.
- pH wordt exact berekend (sterk zuur + sterke base, inclusief Kw). Het eindpunt telt als goed als de indicator zichtbaar is omgeslagen (pH ≥ begin omslag + 25% van het traject) en niet meer dan 0,10 mL (2 druppels) voorbij het equivalentiepunt. Bij thymolblauw: de eerste omslag is níet het eindpunt; rodekoolsap wordt afgeraden.
- Deeltjesstijl van JT: water rood met twee witte H'tjes, H⁺ klein wit bolletje, Cl⁻ paars, Na⁺ groen, OH⁻ rood met één H, azijnzuur blauw duo; nieuw water / losse H⁺ met geel kringetje. In H₃O⁺-stand hangt elk H⁺ aan het dichtstbijzijnde watermolecuul (drie H'tjes + plusje).
- Azijnzuur staat als **CH₃COOH** (in JT's uitleg stond C₂H₃COOH). Tekst bij natronloog: "Op het vmbo maken we geen onderscheid tussen sterke en zwakke basen."
- pH-meter bij de buret alleen via het vinkje "voor de docent" (en standaard aan in Vrij titreren).
- Indicatortekst volgens het B1-voorstel uit de audit.
- Vormgeving (audit 12 okt 2026): groen #17703f, Kalam alleen in de titel, tekst 17 px / 1,5 (was 14 px), knoppen ≥ 44 px, focusring, ✓/✗ in feedback.

## Getest (12 oktober 2026)
Playwright in Chromium (headless) op 1280×900 en 390×844:
- Titratie 1 helemaal doorlopen (hints, "Vul dit in", eindpunt, rekenen), te vroeg/te laat stoppen.
- Titratie 2 doorlopen (verdunning 10 in 100, 20 mL, broomthymolblauw): berekende concentratie binnen 0,1% van de echte.
- Kleur aflezen 10 vragen, overzicht met voortgang, Vrij titreren met grafiek, stap voor stap alle 7 stappen.
- Automatische meting: knoppen ≥ 44 px, tekst ≥ 15 px, geen handschrift, geen zijwaarts scrollen, geen consolefouten.
Niet getest: echt digibord, Chromebook, schermlezer.

## Bekende fouten en zwakke plekken
- **Voldoet nog niet aan de nieuwe site-afspraken:** Google Fonts; geen oefenlab.css, geen terug.js, geen data-vak; volgt donkere modus; accent groen i.p.v. scheikunde-paars.
- Omslagtrajecten van **lakmoes** en **rodekoolsap** zijn het minst nauwkeurig afgelezen; JT is gevraagd of zijn lesmateriaal andere waarden gebruikt (bijv. lakmoes 5,0–8,0) — nog geen antwoord.
- "Zwenken" wordt niet echt gesimuleerd; de wolk verdwijnt vanzelf.
- In het zwakzuurbakje komen 2 van de 6 H⁺ los; in het echt veel minder (bewust overdreven om het te zien).
- Vrij titreren toont het verwachte eindpunt (bewust: geen score).
- Voortgang alleen lokaal (`titreerlab-voortgang`, `titreerlab-hmode`).

## Nog op de lijst / "later"
- Aanpassen aan de site-afspraken (oefenlab.css, terug.js, lokale lettertypen, altijd licht, vakkleur).
- Onderste navigatie en kleine play/pauze-knop bij animaties (site-wensen).
- Omslagtrajecten lakmoes/rodekoolsap controleren met JT's lesmateriaal.
- Aangeboden: een vmbo-versie van titratie 2 (eenvoudiger rekenen).

## Bronnen en licenties
- Alles in code getekend (SVG en canvas). Geen externe afbeeldingen of scripts.
- Lettertypen Atkinson Hyperlegible en Kalam (SIL OFL), nu via Google Fonts.
- Binas (GKT-editie) tabel 36 als naslag voor de kleuren en omslagtrajecten (feiten, afgelezen; geen afbeelding overgenomen).
- Deeltjesuitleg naar JT's eigen schetsen (sterk/zwak zuur, natronloog, neutralisatie, foto's van de opstelling); zijn schetsen en foto's zitten niet in de app.
- Teksten door Claude geschreven, deels naar JT's uitleg.

## Tegel voor de startpagina
- Vak: scheikunde
- Onderwerp: Zuren en basen
- Titel: Titreerlab
- Soort: Leerpad
- Voor de leerling: "Zoek op welke kleur een indicator heeft en titreer zelf met een buret. Ontdek hoeveel zuur er in een onbekende oplossing zit."
