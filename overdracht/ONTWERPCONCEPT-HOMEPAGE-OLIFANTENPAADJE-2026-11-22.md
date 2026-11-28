# Ontwerpconcept Oefenlab – olifantenpaadje (22 november 2026)

**Status: goedgekeurde visuele richting, nog NIET geïmplementeerd of gepubliceerd.**
**Branch:** `concept/homepage-olifantenpaadje-2026`

## Visuele referentie en ontwerpbesluit
De in de ChatGPT-conversatie van 22 november 2026 goedgekeurde **laatste desktopmock-up met olifant** en **laatste mobiele mock-up met olifant** zijn de primaire visuele referenties. De eerder gemaakte homepage met geit/erlenmeyer is alleen een referentie voor de oorspronkelijke compositie, niet voor de definitieve illustratie. De gebruikersvoorkeur is expliciet: **behoud deze stijl; genereer niet opnieuw een generieke, kale interface**.

### Huisstijl
- Licht warme/off-white achtergrond, subtiele stippen en golven alleen rond de hero.
- Donkerblauwe koppen, turquoise accenten, oranje pad; afgeronde witte zoekkaart met subtiele schaduw; pastelkleurige vaktegels met consistente lijniconen.
- Slogan: **Oefenen. Begrijpen. Onthouden.**
- Introductie: **Maak een olifantenpaadje in je hersenen: oefen, herhaal en leg de juiste verbindingen.**
- Bestaande Atkinson Hyperlegible en Bricolage Grotesque als uitgangspunt; niet ongemotiveerd vervangen.
- Geen categoriekoppen 'Exacte vakken', 'Levensvakken', 'Talen' of 'Overig'. Biologie is ook exact; aardrijkskunde laat zich niet eenduidig indelen.
- De vakken op afbeeldingen zijn conceptueel; gebruik voor de echte site uitsluitend het actuele aanbod uit `site/onderdelen.js`. Geen niet-bestaande vakken of links toevoegen. Controleer expliciet Rekenen en NaSk.
- Zoekfunctie en bestaande filters functioneel behouden; standaard alle opties. Desktopfilterlayout kan zichtbaar zijn, mobiel responsief zonder horizontaal scrollen.
- Toolkaarten Toetslab en Presentaties/Presentatielab alleen volgens bestaande routes en nomenclatuur.
- Reclameachtige USP's ('Snel aan de slag', 'Prikkelarm' etc.) zijn optioneel en mogen de primaire leerlingennavigatie niet verdringen.

## Logo en illustratie: vastgelegde beeldrichting
**Nieuw logo:** donkerblauw getekend, vriendelijk, eenvoudig olifantje met turquoise oor naast woordmerk **Oefen** (donkerblauw) + **lab** (turquoise). Vervangt in het concept het erlenmeyer-beeldmerk. Maak daarnaast een vereenvoudigde faviconvariant; details van een hersenpad zijn op 32 px mogelijk niet leesbaar.

**Hero:** hetzelfde olifantje op een lage heuvel links van een turquoise omtrek van hersenen. Een warmoranje, kronkelend olifantenpaadje loopt **in de hersenen** en wordt over zijn hele lengte **geleidelijk** duidelijker: links uiterst dun, licht en onderbroken met kleine stippen; geleidelijk langere en dichter op elkaar liggende segmenten; dan een dunne doorlopende lijn; richting rechts een steeds dikkere, verzadigd oranje doorlopende lijn. Vermijd een abrupte sprong van stippellijn naar dikke lijn. Geen vlag of letterlijke eindbestemming; eventuele eindmarkering sober. Dit is een metafoor, geen letterlijke afbeelding van myelinisatie.

**Belangrijk:** De goedgekeurde afbeeldingen zijn op dit moment alleen als chatbijlagen beschikbaar; **de originele binaire logo-/hero-bestanden zijn nog niet in GitHub opgenomen**. Reconstrueer de uiteindelijke assets zorgvuldig als geoptimaliseerde SVG (of waar nodig hoogwaardige WebP), met vergelijking tegen de goedgekeurde beelden. Niet doen alsof een nieuw getekende SVG exact gelijk is aan het gekozen beeld. Vraag om visuele goedkeuring voordat de assets live gaan.

## Responsiviteit
- Desktop: ruime hero met tekst links, olifant/hersenen rechts; zoekkaart en vakken zoveel mogelijk boven de vouw.
- Mobiel: **dezelfde visuele stijl**, compacte header met olifantlogo, zoek- en menupictogram, hero, zoekkaart, daarna responsief vakkenraster en tools. Mobiele mock-up is een compositiereferentie; op echte telefoonbreedtes moeten tekst, filters en tegels leesbaar blijven. Niet klakkeloos vier filtervelden op één rij persen.
- CSS Grid voor vakken, bewust passende breakpoints, `clamp()` voor typografie, gereserveerde afbeeldingsverhouding tegen layout shift.
- Volledig klikbare semantische links, zichtbare `:focus-visible`, WCAG AA contrast, toetsenbordnavigatie.
- Geen regressies in zoekfilters, bestaande tegels, mobiele weergave of laadsnelheid. Test minimaal 375/768/1366/1920 px, Chromebook en digibord.

## Werkvolgorde
1. Lees `AGENTS.md`, `LABSTIJL.md`, actuele homepage/CSS/`site/onderdelen.js` en relevante overdracht; vergelijk met main.
2. Leg beeldassets als afzonderlijke, herbruikbare bronbestanden vast; toon screenshots van logo op normaal en faviconformaat, plus hero op mobiel en desktop.
3. Implementeer header, hero, zoekkaart en vakkenraster op aparte ontwikkelbranch; behoud alle bestaande functionaliteit.
4. Voer visuele, functionele, toegankelijkheids- en prestatiecontroles uit; pas na goedkeuring mergen. Geen sitebrede labrestyling zonder apart besluit.

## Afbakening
Dit document is een ontwerpbesluit en opdrachtbasis, **geen claim dat de huidige site is aangepast**.

## Implementatie op de ontwikkelbranch (27 november 2026)
De afzonderlijke SVG’s staan in site/img/homepage. De vier originele referenties staan in bronnen/homepage-olifantenpaadje/referentie. De vergelijkingsbeelden staan in controles/homepage-olifantenpaadje. De homepage toont dertien catalogusingangen en twee toolkaarten. NaSk vindt het bestaande NaSk Startlab. De mobiele filters staan in twee kolommen. De vormgeving wacht op visuele goedkeuring van JT.
