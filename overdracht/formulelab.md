# Overdracht: Formulelab

## Wat het is en voor wie
Oefenapp scheikunde: van naam naar formule en van formule naar naam, voor **zouten** en **moleculaire stoffen**. De kern is het onderscheid: metaal (of ammonium) + niet-metaal → ionen → zout, géén voorvoegsels; alleen niet-metalen → moleculen → voorvoegsels mono t/m penta. Ook Romeinse cijfers (lading van het metaalion uitrekenen).

- Vak: scheikunde (NaSk2), vmbo-T/GL klas 3–4 (exameneenheid NASK2/K/11, punten 3, 4, 5, 7, 8, 9). Ook bruikbaar in de onderbouw havo/vwo.
- Bestand: `site/scheikunde/formulelab.html` (één zelfstandig html-bestand).

## Versie
Versie 3, 12 oktober 2026. (v1 en v2: 11 oktober 2026.)
Er is geen build: het html-bestand ís de bron. Bewerk het direct.

## Opbouw
- Tabbladen **Oefenen · Vrij proberen · Uitleg**.
- **Oefenen** = leerpad in 5 stappen, rondes van 10, gehaald bij 8 foutloos:
  1. Moleculaire stoffen
  2. Zouten met enkelvoudige ionen
  3. Zouten met samengestelde ionen
  4. De onbekende lading vinden (Romeinse cijfers; ca. 70% formule → naam, ca. 6 van 10 met ijzer)
  5. Alles door elkaar (alleen hier de stap "zout of moleculaire stof?")
  Plus een inklapbare **Eigen mix** voor de docent (soorten, richting, werkwijze, Romeinse-cijferinstellingen, 10/20/30 vragen).
- Hulp past zich aan per ronde: *Met hulp* → *Minder hulp* (na 2 foutloos op rij) → *Zelfstandig* (na nog 3); één fout = een niveau terug. Met hulp: bouwen met deeltjes in 3D, rekenstap lading, hints zichtbaar. Minder hulp: hints achter een knop. Zelfstandig: alleen het antwoord typen.
- Per vraag: (zout of moleculair?) → (lading uitrekenen) → deeltjes bouwen → naam/formule typen, met gerichte feedback (voorvoegsels bij zout, mono vooraan, -ide, haakjes, hoofdletters Co/CO, Romeins cijfer ontbreekt/fout/onnodig, arabisch cijfer, niet kleinste verhouding, lading in formule, "ion" in naam).
- **Vrij proberen**: een stof kiezen en bekijken (één deeltje of "stof": losse moleculen / schematisch rooster) en **Bouw zelf een stof**: ionen of atomen kiezen; de app zegt welke stof je bouwde (lading 0, kleinste verhouding, bestaat het volgens Binas tabel 35).
- **Uitleg**: bovenaan **Stap voor stap** (geanimeerd in 3D, Vorige/Volgende/Speel alles af): aluminiumsulfaat (ionen, lading 0, haakjes, rooster), N₂O₄ (tellen, voorvoegsels, -ide), Fe₂O₃ (lading uitrekenen → ijzer(III)oxide). Daaronder: zout of moleculair, voorvoegsels-tabel, ionentabel, stappenplan zout, Romeinse cijfers, periodiek systeem in Binas-kleuren met de symbolen uit de exameneenheid vet.

## Belangrijke keuzes (niet terugdraaien)
- Metaal/niet-metaal volgens **Binas tabel 34** (GKT-editie van JT): B, Si, Ge, As, Sb, Te tellen als niet-metaal.
- Ionen = lijst uit de exameneenheid punt 9 (zonder H⁺). Combinaties die in Binas tabel 35 een "–" hebben, zijn weggelaten (o.a. AgOH, Al₂S₃, Fe₂(CO₃)₃, FeI₃, CuI₂, NH₄OH, Sn(NO₃)₂).
- 28 moleculaire stoffen, alleen mono t/m penta, géén stoffen met een triviale naam (water, ammoniak, methaan).
- Spelling zoals Binas: **koolstofmono-oxide**, distikstoftetraoxide; "monoxide"/"tetroxide" wordt ook goed gerekend. "zilver(I)…" ook goed.
- Romeins cijfer: altijd bij ijzer; standaard óók verplicht bij koper, lood en tin (instelling in Eigen mix). Extra ionen Cu⁺, Sn⁴⁺, Pb⁴⁺ alleen via instelling (niet in de exameneenheid).
- De regel is "metaal **of ammonium** + niet-metaal = zout" (JT's infographic miste ammoniumzouten).
- 3D-modellen tonen **geen bindingsorde** (geen dubbele/drievoudige streepjes): voorkomt fouten en zit niet in de syllabus.
- In Oefenen verschijnt de naam/formule pas in het bijschrift als de vraag af is (anders verklapt de afbeelding het antwoord).
- Fouten in JT's aangeleverde infographics zijn bewust niet overgenomen: H₂O met dubbele bindingen, O₂/CO₂ met drievoudige bindingen, OH⁻ met dubbele binding, los O-atoom met 8 buitenelektronen, "alleen" vs "vaak alleen niet-metalen", haakjes bij "2 of 3 keer" (moet: meer dan één keer), moleculen alleen onder "verbinding" in het stoffenschema, krom CO₂-icoon.
- Vormgeving (audit 12 okt 2026): groen #17703f, Kalam alleen in de titel, tekst 17 px / 1,5, knoppen ≥ 44 px, focusring 3 px, feedback met ✓/✗, knopnamen beginnen met de zichtbare tekst.

## Getest (12 oktober 2026)
Met Playwright in Chromium (headless, WebGL via SwiftShader), op 1280×900 en 390×844, licht en donker:
- Alle 169 stoffen: juiste naam en formule worden goed gerekend; ca. 30 typische fouten geven de juiste feedback.
- Leerpad stap 2 (3 vragen) en eerder alle stappen doorgespeeld, inclusief bouwen en rekenstap.
- Alle drie stap-voor-stap-voorbeelden doorgeklikt; Bouw zelf (Al₂(SO₄)₃ en CO₂).
- Automatische meting: geen knoppen < 44 px, geen tekst < 15 px, geen handschriftletter in tekst, knopnamen = zichtbare tekst, geen zijwaarts scrollen op de telefoon, geen fouten in de console.
Niet getest: echt digibord, Chromebook, iPad, schermlezer, trage schoolwifi.

## Bekende fouten en zwakke plekken
- **Voldoet nog niet aan de nieuwe site-afspraken (AFSPRAKEN-oefenlab, 13 okt):** laadt Google Fonts en three.js van cdn.jsdelivr.net (importmap) in plaats van `../gedeeld/`; gebruikt geen `../gedeeld/oefenlab.css`, geen `terug.js`, geen `data-vak="scheikunde"`; volgt de donkere modus van het apparaat; accentkleur is groen in plaats van scheikunde-paars #6d28d9. De 3D werkt niet zonder internet (oefenen wel, met een melding).
- Tijdens het bouwen overlappen grote samengestelde ionen (SO₄²⁻, PO₄³⁻) soms even; na "goed" schuiven ze netjes op hun plek.
- Het rooster bij "Stof (veel deeltjes)" is schematisch, behalve bij 1 : 1-zouten.
- Bouw zelf (molecuul) herkent alleen de 28 stoffen uit de lijst.
- Bij koper, lood en tin heeft de exameneenheid maar één lading; in stap 4 is het rekenwerk daar dus altijd 2+.
- Voortgang alleen in localStorage (sleutels `formulelab-voortgang`, `formulelab-instellingen`, `formulelab-mixopen`).
- Drempels (2 en 3 foutloos op rij, 8 van 10) zijn een keuze van Claude, niet van JT.

## Nog op de lijst / "later"
- Aanpassen aan de site-afspraken (oefenlab.css, terug.js, three uit `../gedeeld/three/`, lettertypen lokaal, altijd licht, vakkleur).
- Onderste navigatie (Alle onderdelen / vorige / volgende) en een kleine play/pauze-knop (replay als het klaar is) in elk blok met animatie (site-wensen van JT).
- Voorgesteld, niet besloten: oefenmodus alleen voor de ionen uit punt 9 (naam ↔ symbool met lading).
- Eventueel strengere of soepelere drempels.

## Bronnen en licenties
- Alle afbeeldingen en 3D-modellen worden in code getekend (three.js, SVG). Geen externe afbeeldingen.
- three.js 0.160.0 (MIT), nu via jsDelivr.
- Lettertypen Atkinson Hyperlegible en Kalam (SIL Open Font License), nu via Google Fonts.
- Inhoud: Binas (GKT-editie van JT) tabel 34 en 35 als naslag (feiten, geen overgenomen tekst); exameneenheid NASK2/K/11. JT's eigen infographics alleen als stijlvoorbeeld (zitten niet in de app).
- Teksten: door Claude geschreven.

## Tegel voor de startpagina
- Vak: scheikunde
- Onderwerp: Formules en namen
- Titel: Formulelab
- Soort: Leerpad
- Voor de leerling: "Is het een zout of een moleculaire stof? Oefen stap voor stap de formule en de naam, met deeltjes in 3D."
