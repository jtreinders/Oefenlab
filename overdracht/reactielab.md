# Overdracht: Reactielab

## Oefentoets voor vmbo-TL 3–4

Toetslab biedt **Reacties en reactievergelijkingen** met 100 vaste
vraagfamilies. De resultaatlinks openen Oefenen of Uitleg in het
Reactielab. Zie [dekking en beoordeling](toetslab-reactielab.md).

## Wat het is en voor wie
Oefenapp scheikunde: reactievergelijkingen **kloppend maken**. Leerlingen pakken moleculen uit een voorraad (of gebruiken +/−) tot er van elke atoomsoort vóór en na de pijl evenveel zijn; de reactie speelt daarna af op deeltjesniveau (atomen hergroeperen).

- Vak: scheikunde (NaSk2), vmbo-T/GL klas 3–4 (NASK2/K/11, o.a. punt 6: atomen worden hergroepeerd). Het werkblad H4 is havo/vwo-niveau (3 havo/vwo).
- Bestand: `site/scheikunde/reactielab.html` (één zelfstandig html-bestand).

## Versie
Versie 4, 12 oktober 2026. (v1 en v2 werkblad: 11 okt; v3 2D-animatie hersteld: 11 okt.)
Er is geen build meer: het html-bestand ís de bron. Let op: Massalab bevat een **kopie** van de kern van deze app (stoffen, molecuultekeningen, reactiebank, 2D-weergave). Wijzig je die kern, doe het dan in beide apps.

## Opbouw
- Tabbladen **Oefenen · Vrij proberen · Uitleg**. Weergave rechts in **2D (standaard, werkt offline)** of **3D** (three.js, pas geladen bij kiezen); keuze wordt onthouden.
- **Oefenen** = leerpad, rondes van 10, gehaald bij 8 foutloos:
  1. Atomen tellen (tabel vóór/na invullen, dan "klopt hij?")
  2. Eenvoudige reacties (19)
  3. Meer getallen (14)
  4. Verbrandingen en grotere moleculen (13)
  5. Van woorden naar kloppende vergelijking (eerst formules kiezen, met afleiders zoals H vs H₂, O₃ = ozon, H₂O₂, Fe₂)
  6. Door elkaar (2 tellen, 5 kloppend maken, 3 woorden)
  Plus **Werkblad** (H4, blad 1: 40 en blad 2: 20 opgaven met de nummers van het blad, voortgang per opgave) en **Eigen mix** voor de docent.
- Hulp past zich aan: Met hulp (telltabel met ✓/✗ + tip volgens het stappenplan) → Minder hulp (tabel zonder ✓/✗, hint achter knop) → Zelfstandig (geen tabel). "Toon de oplossing" na 3 foute pogingen. Te grote getallen worden gemeld maar niet als fout geteld.
- Interactie: moleculen pakken uit de voorraad (klik of slepen naar de afbeelding), klik op een molecuul = terugleggen, +/− in de vergelijking. ▶ "Speel de reactie af" werkt alleen als de vergelijking klopt; na een goed antwoord speelt hij automatisch.
- **Vrij proberen**: elke reactie (ook de werkbladen) zelf kloppend maken met +/− en klikken, tabel live, "Laat de oplossing zien" en "Maak de reactie kloppend" (vult de kleinste gehele coëfficiënten in en actualiseert tabel en weergave). Vóór het afspelen eerst **voorspellen** ("Hoeveel zuurstofatomen zie je na de reactie?"), met overslaan-knop.
- **Uitleg**: bovenaan **Stap voor stap** (geanimeerd): methaan verbranden (C eerst, dan H, O als laatste, afspelen) en 4 Al + 3 O₂ → 2 Al₂O₃ (kleinste gemene veelvoud, opnieuw tellen). Daaronder: stappenplan, getal vóór vs. in de formule, twee-atomige elementen, waarom het moet kloppen.
- Toestandsaanduidingen (s), (l), (g), (aq) aan/uit.

## Belangrijke keuzes (niet terugdraaien)
- Het **stappenplan** is door Claude opgesteld (JT heeft zijn eigen versie nooit aangeleverd): 1 formules, 2 tellen per atoomsoort, 3 getallen vóór de formules (begin met een atoomsoort die in één stof per kant zit; H, O en losse elementen als laatst), 4 formules nooit veranderen, 5 controleren, kleinste getallen, 1 niet schrijven. Aanpassen aan de methode van JT mag.
- De kleine getallen in formules zijn bewust niet te veranderen.
- Atoomkleuren per element gelijk links en rechts (behoud van atomen zichtbaar). Geen bindingsorde getekend (zelfde keuze als Formulelab).
- Zouten worden getekend als één groepje ionen (verhoudingsformule), metalen, C, S en P als los atoom; zouten met samengestelde ionen als ionen-groepjes. Dit staat ook bij Uitleg.
- Molecuulvormen worden automatisch berekend uit SMILES met vrije elektronenparen als afstoting (water ~113°, CO₂ recht, NH₃/CH₄ ~109°).
- **Correcties op het antwoordblad van het werkblad** (sk-extra-3hv-H4): blad 1 nr. 28 klopt daar niet (2 C₆H₆ + 9 O₂ → 6 CO₂ + 6 H₂O); in de app **2 C₆H₆ + 15 O₂ → 12 CO₂ + 6 H₂O**. Nr. 34 CaO₂H₂ → Ca(OH)₂. Toestanden aangepast: 5 PCl₃ (l), 11 C₂H₄ (g), 12 CS₂ (l), 16 Fe₂O₃ (s), 27 O₂ (g), 35 TiCl₄ (l); ontbrekende aangevuld bij 10, 20, 22, 24, 35, 40.
- Alle 60 werkbladreacties en de reactiebank worden bij het laden gecontroleerd op kloppend en kleinste getallen.
- Vormgeving (audit 12 okt 2026): groen #17703f, Kalam alleen in de titel, tekst 17 px / 1,5, knoppen ≥ 44 px, focusring, ✓/✗ in feedback, knopnamen beginnen met de zichtbare tekst.

## Getest (12 oktober 2026)
Playwright in Chromium (headless, SwiftShader) op 1280×900 en 390×844, licht en donker:
- Alle 60 werkbladopgaven kloppend gemaakt; alle stoffen getekend met het juiste aantal atomen.
- Leerpad stap 6 (10 vragen, alle drie soorten) helemaal doorgespeeld; eerder stap 1–5 steekproefsgewijs.
- 2D-animatie: per frame geteld, geen extra of verdwenen atomen (fout van 11 okt opgelost). 3D afspelen gecontroleerd met screenshots.
- Stap voor stap (beide voorbeelden), Vrij proberen met voorspelling.
- Automatische meting: knoppen ≥ 44 px, tekst ≥ 15 px, geen handschrift, knopnamen kloppen, geen zijwaarts scrollen, geen consolefouten.
Niet getest: echt digibord, Chromebook, iPad, schermlezer.

## Bekende fouten en zwakke plekken
- **Voldoet nog niet aan de nieuwe site-afspraken:** Google Fonts en three.js via cdn.jsdelivr.net (3D werkt niet offline; 2D wel); geen oefenlab.css, geen terug.js, geen data-vak; volgt donkere modus; accent groen i.p.v. scheikunde-paars.
- Het werkblad bevat moeilijke stoffen (Sb₂O₅, melamine, sacharose) en coëfficiënten tot 25: voor vmbo eerst het leerpad.
- Grote reacties (bijv. 2 C₈H₁₈ + 25 O₂) zijn klein in beeld.
- De voorspelvraag in Vrij proberen vraagt alleen naar het aantal atomen van één soort.
- Voortgang alleen lokaal (`reactielab-voortgang`, `-mix`, `-mixopen`, `-werkblad`, `-modus`, `-toestand`).
- Slepen uit de voorraad werkt alleen met een muis (op touch: klikken).

## Nog op de lijst / "later"
- Aanpassen aan de site-afspraken (oefenlab.css, terug.js, three uit `../gedeeld/three/`, lokale lettertypen, altijd licht, vakkleur).
- Onderste navigatie en een kleine play/pauze-knop bij elke animatie (site-wensen).
- Stappenplan aanpassen aan JT's eigen versie zodra hij die aanlevert.
- Voorgesteld: onderdeel toestandsaanduidingen (s)(l)(g)(aq) oefenen; een docentcode om resultaten te laten zien; de naam→formule-stap uit Formulelab koppelen aan stap 5.

## Bronnen en licenties
- Alle afbeeldingen en modellen in code getekend (SVG, three.js). Geen externe afbeeldingen.
- three.js 0.160.0 (MIT), nu via jsDelivr. Lettertypen Atkinson Hyperlegible en Kalam (SIL OFL), nu via Google Fonts.
- Werkblad "Extra opgaven Hoofdstuk 4 – opstellen en kloppend maken reactievergelijkingen, uitwerkingen" (sk-extra-3hv-H4-07081), aangeleverd door JT als pdf; herkomst/rechten onbekend (waarschijnlijk methode- of sectiemateriaal). Alleen de vergelijkingen zijn gebruikt.
- Overige reacties en teksten door Claude geschreven.

## Tegel voor de startpagina
- Vak: scheikunde
- Onderwerp: Reactievergelijkingen
- Titel: Reactielab
- Soort: Leerpad
- Voor de leerling: "Maak reactievergelijkingen kloppend door moleculen te pakken. Kijk daarna hoe de atomen zich hergroeperen, in 2D of 3D."
