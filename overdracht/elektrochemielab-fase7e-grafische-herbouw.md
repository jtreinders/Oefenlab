# Daniellcel – eerste grafische herbouw op goedgekeurde ontwerprichting

## Gewijzigd
- `bronnen/elektrochemielab/daniellcel-design.css`: grotere proefopstelling, rustige paarsblauwe laboratoriumvormgeving, responsieve kolommen, expliciete keuzemenu's en bedieningshiërarchie.
- `bronnen/elektrochemielab/daniellcel-prototype.html`: CSS ingeladen, SVG-gradients voor transparantere oplossingen en metaalstructuur, subtiele glasreflecties en schaduwen.
- De werkende besturingscode, halfreactiecontrole, elektronen-/ionenpaden en rekenopgaven zijn behouden.

## Ontwerpgrens
De eerder gegenereerde premium screenshot/mockup is een **visuele referentie**; het huidige prototype is nu een eerste code-implementatie van die richting, nog **niet** een pixel-identieke realisatie. Vooral de opstelling (kabel-/voltmeterontwerp, U-buis, glas, diepte, achtergronden), animaties en feedbackpanelen moeten nog worden verfijnd.

## Status en toetsen
Code voor CSS/SVG naar integratiebranch geschreven. Inline-JavaScript na de wijziging syntactisch geparseerd. Nog niet visueel met een echte browser gerenderd en geen Node-/CI-tests uitgevoerd; PR #201 blijft draft en is niet mergeklaar. Geen bestanden in `site/` gewijzigd.

## Volgende taken
1. Echte screenshots en browserinteractie van de nieuwe code inspecteren; HTML/SVG bijwerken op desktop, tablet, mobiel.
2. Correcte SVG-trajecten langs echte kabel en zoutbrug, met zichtbare start-/eindpositie zonder verspringende lus, afzonderlijke snelheidskeuze en reduced motion.
3. De mockup verder vertalen naar een grotere, hoogwaardige proefopstelling met digitaal instrument en feedbackpaneel.
4. Schrijf browserregressietests voor juiste/foute halfreacties, draad/zoutbrug, play/pause/reset en toetsenbord.
5. Pas daarna PR #201 als reviewklaar markeren, CI draaien en eventueel mergen na inhoudelijke goedkeuring; vier oude prototype-PR's niet afzonderlijk mergen.
