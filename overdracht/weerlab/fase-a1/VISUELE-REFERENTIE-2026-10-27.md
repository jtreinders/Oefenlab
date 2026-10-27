# Weerlab A1 — visuele referentie 2026-10-27

**Status:** door opdrachtgever aangewezen als visuele referentie voor vervolgontwikkeling. Dit is geen goedkeuring van de technische opbouw of fysische juistheid.

## Referentiebeeld
- Oorsprong: in de Weerlab-projectchat op 27 oktober 2026 gegenereerde panoramische illustratie (zee links, kust en rivierdal in het midden, besneeuwde bergen rechts, bodemdoorsnede onder).
- Beeldgeneratie-ID: `cf7696da-8487-441f-bea8-a4079f50975e`.
- Bestandsnaam van het gegenereerde bronbeeld: `wide_high_resolution_illustrated_landscape_scene.png`.
- **Let op:** de PNG is op dit moment nog niet als binair bestand aan deze GitHub-branch toegevoegd. De referentie is daarom vastgelegd via identificatie en gedetailleerde beeldspecificatie, niet via een werkend repo-afbeeldingspad. Voeg het originele bestand toe vóór de visuele implementatie wordt beoordeeld.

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
1. Archiveer het exacte referentie-PNG als asset met controleerbare bestandsidentiteit.
2. Maak een **weerloze basisplaat**: hetzelfde hoogwaardige landschap, maar zonder wolken, neerslag en atmosferische verschijnselen die kunnen veranderen. Bewaar de bronplaat afzonderlijk.
3. Bepaal welke elementen werkelijk afzonderlijk getekend of geëxporteerd moeten worden: lucht, reliëf, kust/zee, rivier, vegetatie, bodemdoorsnede, wolken, neerslag, labels.
4. Maak een proef met ten minste twee verschillende bergprofielen en twee weercondities. Gebruik geen simpele driehoeken of rechthoekige zeevlakken als uiteindelijke beeldtaal.
5. Lever desktop- en mobiele screenshots voor visuele acceptatie; geen productie-integratie of merge van #262 voordat dit is beoordeeld.

**Technische waarschuwing:** het oorspronkelijke PNG is één afgevlakte afbeelding. Elementen daaruit zijn niet automatisch als transparante lagen beschikbaar; voor modelgestuurde variatie moeten illustratieonderdelen opnieuw worden gemaakt of afzonderlijk worden geëxporteerd.
