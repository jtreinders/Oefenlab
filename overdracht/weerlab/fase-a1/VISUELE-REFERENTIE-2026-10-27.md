# Weerlab A1 — visuele referentie 2026-10-27

**Status:** door opdrachtgever aangewezen als visuele referentie voor vervolgontwikkeling. Dit is geen goedkeuring van de technische opbouw of fysische juistheid.

## Referentiebeeld
- Oorsprong: in de Weerlab-projectchat op 27 oktober 2026 gegenereerde panoramische illustratie (zee links, kust en rivierdal in het midden, besneeuwde bergen rechts, bodemdoorsnede onder).
- Beeldgeneratie-ID: `cf7696da-8487-441f-bea8-a4079f50975e`.
- Bestandsnaam van het gegenereerde bronbeeld: `wide_high_resolution_illustrated_landscape_scene.png`.
- **Primaire visuele referentie:** [wide_high_resolution_illustrated_landscape_scene.png](../referenties/wide_high_resolution_illustrated_landscape_scene.png). Het originele binaire bestand is op 28 oktober 2026 ongewijzigd opgenomen. SHA-256: `741524b643eb6c5dd90740df3e2deb785487da0f41a2d27d8160e07b6712cb1c`.
- De overige elf afbeeldingen zijn aanvullende referenties voor detaillering, compositie, landschapsopbouw en educatieve vormgeving. Zie het [overzicht en de herkomstindeling](../referenties/README.md) en het [originele manifest](../referenties/manifest.json).
- Eigen gegenereerde ontwerpstudies en de screenshot van Weerlab staan los van externe voorbeeldafbeeldingen. Externe voorbeelden zijn uitsluitend studiemateriaal: opname in dit archief geeft geen toestemming voor gebruik op de publieke website.

## Wat als referentie geldt
- Hoge illustratieve detaillering, samenhangend breed panorama en natuurlijke dieptewerking; 2D/2,5D, niet fotorealistisch.
- Zee en kust links, meanderende rivier met dorpen, akkers en bos in het midden, hooggebergte en gletsjers rechts.
- Doorlopende bodemdoorsnede met zichtbare lagen en grondwater onder het landschap.
- Aandacht voor waterverbindingen, natuurlijke begroeiing en aantrekkelijke educatieve compositie.
- Geen permanente teksten of procespijlen in de basisillustratie.

## Wat nadrukkelijk NIET moet worden overgenomen
- Regen en wolken als vast onderdeel van de achtergrond: dit moet modelgestuurd zijn.
- Een vaste bergketen die de variabele berekende berghoogte tegenspreekt.
- Blauwe ondergrondse banen die als kwantitatief berekende grondwaterstroming zouden worden geïnterpreteerd.
- Een statisch totaalbeeld presenteren alsof het reeds een gelaagde simulatie is.
- De eenvoudige SVG-plaatshouder uit PR #262 als stijlvoorbeeld gebruiken.

## Eerstvolgende oplevering (A1.1)
1. Archivering voltooid op 28 oktober 2026: het exacte referentie-PNG en elf aanvullende beelden staan met originele namen en controleerbare bestandsidentiteit in `../referenties/`.
2. Maak een **weerloze basisplaat**: hetzelfde hoogwaardige landschap, maar zonder wolken, neerslag en atmosferische verschijnselen die kunnen veranderen. Bewaar de bronplaat afzonderlijk.
3. Bepaal welke elementen werkelijk afzonderlijk getekend of geëxporteerd moeten worden: lucht, reliëf, kust/zee, rivier, vegetatie, bodemdoorsnede, wolken, neerslag, labels.
4. Maak een proef met ten minste twee verschillende bergprofielen en twee weercondities. Gebruik geen simpele driehoeken of rechthoekige zeevlakken als uiteindelijke beeldtaal.
5. Lever desktop- en mobiele screenshots voor visuele acceptatie; geen productie-integratie of merge van #262 voordat dit is beoordeeld.

**Technische waarschuwing:** het oorspronkelijke PNG is één afgevlakte afbeelding. Elementen daaruit zijn niet automatisch als transparante lagen beschikbaar; voor modelgestuurde variatie moeten illustratieonderdelen opnieuw worden gemaakt of afzonderlijk worden geëxporteerd.
