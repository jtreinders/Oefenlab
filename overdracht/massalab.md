# Overdracht: Massalab

## Wat het is en voor wie
Oefenapp scheikunde: **massa in u**, **massapercentage**, massa bij een reactie (wet van behoud van massa) en gevorderd: **welk zout** is er ontstaan op basis van een massapercentage of meetresultaten (bijv. FeO, Fe₂O₃ of Fe₃O₄).

- Vak: scheikunde (NaSk2), vmbo-T/GL klas 3–4; stap 4–5 en de verhoudingsmethode zijn ook havo/vwo-niveau.
- Bestand: `site/scheikunde/massalab.html` (één zelfstandig html-bestand).

## Versie
Versie 3, 12 oktober 2026. (v1: 11 okt; v2 met herstelde 2D-animatie: 11 okt.)
Er is geen build. Het html-bestand bevat de oefenlogica en weergave. Atoommassa’s, atoomnummers, stofnamen en reactievergelijkingen komen uit de gedeelde chemiebron. Zie [Overdracht Chemisch Rekenlab](chemisch-rekenlab.md).

## Opbouw
- Tabbladen **Oefenen · Vrij proberen · Uitleg**.
- **Oefenen** = leerpad, rondes van 6 opgaven, gehaald bij 5 foutloos:
  1. Massa van een deeltje (tabel: aantal × atoommassa = massa, totaal; ook haakjesformules)
  2. Massapercentage van een atoomsoort (24 opgaven met context: kunstmest, ijzererts, keukenzout…)
  3. Massa's bij een reactie (massa per stof, totalen vóór/na, "wat valt op?", massapercentage van één stof)
  4. Welk zout? Vergelijk massapercentages (FeO/Fe₂O₃/Fe₃O₄, Cu₂O/CuO, FeCl₂/FeCl₃, CuCl/CuCl₂, SnO/SnO₂, PbO/PbO₂, Cu₂S/CuS) + naam met Romeins cijfer
  5. Welk zout? Uit meetresultaten (massa metaal vóór, zout na; verschil = niet-metaal; % metaal)
  6. Door elkaar (één van elk type + één extra)
  Plus **Eigen mix** voor de docent.
- Hulp past zich aan: Met hulp (atoommassa's ingevuld, formule met getallen) → Minder hulp (zelf opzoeken via knop "Binas: atoommassa's", hint achter knop) → Zelfstandig (alleen eindantwoorden). Gerichte feedback op: vergeten × aantal of × coëfficiënt, haakjes, atoomnummer i.p.v. atoommassa, × 100% vergeten, andersom gedeeld, % zuurstof i.p.v. % metaal.
- Rechts: molecuultekening + **massastaaf** (elk atoom een stukje, zo breed als zijn massa); bij reacties twee even lange staven en de hergroepering als animatie; bij "welk zout" balken 0–100% met een rode lijn bij de meting.
- **Vrij proberen**: stof kiezen of **zelf een formule typen** (ook met haakjes), atoomsoort kiezen, volledige uitgewerkte berekening.
- **Uitleg**: bovenaan **Stap voor stap** (geanimeerd): massa% ijzer in Fe₂O₃ (groeiende staaf), welk zout bij 72,3% ijzer (bewegende balken), behoud van massa bij CH₄-verbranding (met afspelen). Daaronder uitleg over u, massapercentage, behoud van massa (+ atoomeconomie voor havo/vwo), welk zout (vergelijken én verhoudingsmethode).

## Belangrijke keuzes (niet terugdraaien)
- Atoommassa's zoals in Binas, **één decimaal**, met decimale komma. Antwoorden worden met een kleine marge goed gerekend (±0,1–0,25).
- Proeven in stap 5 geven alleen uitkomsten die in het echt ontstaan: ijzerwol verbranden → Fe₃O₄, koper verhitten → CuO, Fe + Cl₂ → FeCl₃, Cu + Cl₂ → CuCl₂, tin → SnO₂, lood → PbO, Cu + S → Cu₂S.
- Fe₃O₄ heet **ijzer(II,III)oxide** (Fe²⁺ en Fe³⁺ in verhouding 1 : 2).
- De **verhoudingsmethode** (100 g nemen, delen door atoommassa) staat alleen bij Uitleg als verdieping, niet als oefenonderdeel.
- Een ronde heeft 6 opgaven (meer stappen per opgave dan in de andere labs).
- Zelf getypte formules die niet in de lijst staan, worden getekend als losse atomen (met melding dat dit niet de echte bouw is).
- Vormgeving (audit 12 okt 2026): groen #17703f, Kalam alleen in de titel, tekst 17 px / 1,5, knoppen ≥ 44 px, focusring ook op invoervelden (gemeten ok), ✓/✗ in feedback.

## Getest (12 oktober 2026)
Playwright in Chromium (headless) op 1280×900 en 390×844:
- Alle vijf leerpadstappen een volle ronde doorgespeeld (11 okt), stap 1 en 6 opnieuw op 12 okt, inclusief foutmeldingen.
- Alle drie stap-voor-stap-voorbeelden; Vrij proberen met Ca(OH)₂, C₈H₁₈ en een foute invoer.
- Focus met Tab zichtbaar (3 px). Automatische meting: knoppen ≥ 44 px, tekst ≥ 15 px, geen handschrift, geen zijwaarts scrollen, geen consolefouten.
Niet getest: echt digibord, Chromebook, schermlezer.

## Bekende fouten en zwakke plekken
- **Voldoet nog niet aan de nieuwe site-afspraken:** Google Fonts; geen oefenlab.css, geen terug.js, geen data-vak; volgt donkere modus; accent groen i.p.v. scheikunde-paars. (Geen three.js nodig: werkt verder offline.)
- Een deel van de molecuultekeningen en 2D-weergave komt ook voor in Reactielab.
- Zouten als klein groepje ionen getekend; bij Fe₂O₃ valt één O-bol soms deels achter een andere.
- Voortgang alleen lokaal (`massalab-voortgang`, `-mix`, `-mixopen`); leest ook `reactielab-toestand`.

## Nog op de lijst / "later"
- Aanpassen aan de site-afspraken (oefenlab.css, terug.js, lokale lettertypen, altijd licht, vakkleur).
- Onderste navigatie en kleine play/pauze-knop bij animaties (site-wensen).
- Aangeboden, niet besloten: verhoudingsmethode als eigen oefenonderdeel.

## Bronnen en licenties
- Alles in code getekend (SVG/HTML). Geen externe afbeeldingen.
- Lettertypen Atkinson Hyperlegible en Kalam (SIL OFL), nu via Google Fonts.
- Atoommassa's: Binas (feitelijke waarden). Teksten en opgaven door Claude geschreven; reacties uit Reactielab.

## Tegel voor de startpagina
- Vak: scheikunde
- Onderwerp: Massa en massapercentage
- Titel: Massalab
- Soort: Leerpad
- Voor de leerling: "Reken stap voor stap de massa van een deeltje en het massapercentage uit. Ontdek met een massapercentage welk zout er is ontstaan."
