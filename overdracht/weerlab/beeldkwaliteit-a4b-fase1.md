# Weerlab A4b — beeldkwaliteit fase 1: implementatie- en acceptatiecontract

Status: **voorbereiding**, geen productiebeeld goedgekeurd. Werk vanaf de actuele `main`; de bestaande regionale generator is het uitgangspunt.

## Feitelijke uitgangssituatie
- `bronnen/weerlab/beeld/regioscenes.mjs` bevat Amazone (Solimões, laagland) en Sahara (Fezzan), met `hoogteveld`, afzonderlijke water- en vegetatietekenaars en een eigen bodemprofiel.
- `bronnen/weerlab/beeld/scenes.mjs` registreert de regionale scènes naast het gematigde A3.1-landschap.
- De huidige regionale modelkoppeling is expliciet `geen`. Voeg **geen** werkende temperatuur-/RV-/neerslagschuif toe zonder gevalideerde rekenkern. Atmosfeer en procespijlen mogen niet als berekende uitkomsten worden voorgesteld.
- De laatst gegenereerde interfaceillustratie is alleen een visuele schets. Zij bevat bergen en ingebakken regen en is daarom **niet** geschikt als Amazone-achtergrond.

## Bouwvolgorde
1. **Amazone, eerst**: behoud laagland en Solimões-rivier; verbeter bosstructuur op 3 schalen (kronendak, emergente bomen, oevergroei), organische rivieroevers, zandbanken en voorgrond. Controleer dat het kronendak niet door herhalende sprites een regelmatig raster vormt. Verander `amHoogte` niet om kunstmatig bergen te maken.
2. **Sahara, daarna**: verfijn zandsteenlagen, schaduw, puinhelling, grindvlakte, duinkammen en droge wadi. Voorkom een overal even groot duinveld en dominante oase. Geen permanent oppervlaktewater.
3. **Scheiden**: statische reliëf- en vegetatiebeelden blijven apart van weer, labels en procespijlen. Nieuwe assets alleen in een gedocumenteerd, per laag toetsbaar contract; geen infographic met ingetekende tekst of neerslag als bronasset.
4. **Interactie**: laat regionale uitleg alleen processen tonen die door het bestaande model ondersteund worden; anders markeer als schematisch. Laagschakelaars en focus moeten bestaande toegankelijkheid en reduced-motion respecteren.
5. **Geen scope-uitbreiding**: behoud Canada, Groenland, Griekenland, A3.1, wereldkaart, tabs en publicatiepipeline.

## Kwaliteitspoorten
- Geen foutieve geografische claims (Amazone geen gebergte in middenlaagland; Sahara-wadi droog in normale toestand).
- Vergelijk screenshot en details op 390, 768 en 1280 px met de A3.1-stijlnorm.
- Controleer visueel op randhalo's, doorschijnende schaakbordpatronen, opvallende spriteherhaling en onbedoeld ingebakken weer.
- Draai de snelle tests: `node bronnen/weerlab/tests/scene.mjs`, `node bronnen/weerlab/tests/regio.mjs`, `node bronnen/weerlab/tests/landschap.mjs`, `python3 bronnen/weerlab/tests/structure.py` na `python3 bronnen/weerlab/build.py`.
- Browser- en pixelregressies in de integratiefase na expliciete goedkeuring, volgens `AGENTS.md`.
- Publicatie: **NO-GO** totdat echte afzonderlijke assets en visuele acceptatie beschikbaar zijn.

## Oplevercriteria
Een aparte implementatie-PR met bronbestanden, tests, voor/na-beeldproeven en een wijzigingslog. Houd het archief van 31 oktober 2026 als ongewijzigde historische bron. Verwijs naar issues #304/#306 en PR #308/#309; vermijd parallelle wijzigingen aan die branches.
