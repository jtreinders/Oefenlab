# Codex: laatste end-to-end leveringspoging Rekenhuis Retro Arcade

**Opdrachtgeverbesluit 8 november 2026:** stop met de eindeloze onderzoeks-/NO-GO-lus. Doel is **zichtbaar beter speelbaar Rekenhuis**, niet een nieuw onderzoeksrapport. Deze opdracht staat op een eigen branch vanaf main. Lees de actuele code en overdrachten, en de bestaande echte conceptbeelden uit PR #402, alsmede mislukkingen uit #393, #394, #398 en #399. Behoud bestaande speldata en economie. Gebruik de goedgekeurde conceptafbeelding als visuele lat.

## Leveringsdoel
Maak één **werkelijk speelbare Retro Arcade-voorbeeldkamer** met drie herkenbare bestaande catalogusartikelen: `sofa`, `desk`, `gaming-pc` (bevestig IDs, footprint en ankers in actuele main). Gebruik de hoogwaardige AI-hoofdbeelden en kamerplaten uit #402 als directe visuele bronnen. Bouw niet opnieuw het 3D-bureau van nul en begin niet met nog een esthetisch onderzoeksvoorstel. Voeg een **expliciete proefmodus** toe, bijvoorbeeld `?retroproef=1`, zodat reguliere gebruikers/saves/stijlen ongewijzigd blijven. Maak een duidelijke browserlink naar de proef en bewijs dat de drie artikelen daarin werkelijk geplaatst, geroteerd, geselecteerd en behouden worden bij opslaan/herladen binnen de geïsoleerde proef. Als de bestaande architectuur dit niet veilig toestaat, maak een volledige interactieve atelierpagina die dezelfde echte spelcomponenten en speldata gebruikt en rapporteer precies welk deel nog niet in productie kan.

## Werkmethode: visuele kwaliteit eerst, pragmatisch
1. Haal de **echte bron-PNG's** uit #402; behoud hun rijke texturen en licht als uitgangspunt. De hoogwaardige beelden zijn niet slechts referentie. Snijd/segmenteer de objecten en verwijder achtergrond waar nodig; corrigeer alpha-fringe. AI-onderdelen mogen in de proef per rotatie enigszins afwijken. Gebruik een vaste footprint, hitbox en vloeranker voor de spelinteractie; 3D alleen voor delen die anders onwerkbaar zijn. Leg eventuele per-view verschillen vast.
2. Voor vier richtingen: probeer met beschikbare image-gen/tooling een samenhangende reeks, met elke keer de **zelfde bronillustratie en een vast objectpaspoort** (silhouet, onderdelen, kleuren, maten, aantal poten, knoppen, naden). Gebruik waar mogelijk 3D- of 2D-onderlagen voor perspectief, maar forceer geen volledig procedurele 3D-reconstructie. Is vierhoek-kwaliteit te kostbaar, lever eerst een **eerlijk werkende tweerichtingen- of éénrichtings-preview** met de beperking zichtbaar gemarkeerd; verander niet stilzwijgend rotatiebediening of productgedrag. Bestaande reguliere spelrotaties blijven werken.
3. Plaats de assets direct in de werkelijke kamerprojectie op de bestaande footprint. Optimaliseer op visuele impact op telefoon, tablet en desktop. Kleine textuur-/naadverschillen zijn acceptabel; niet acceptabel: verkeerd artikel, ernstig vervormde vorm, onherkenbare achterkant, object dat zweeft/verdwijnt, foutieve bediening, verlies van savegegevens, visuele gaten of gebroken alpha.
4. Maak ook de kameromgeving overtuigend: vloer, wandaccenten en verlichting in Retro Arcade-stijl, maar verander de globale Rekenhuis-interface niet. Gebruik de sfeerplaat uit #402. Een arcadekast in die sfeerplaat is **geen** bestaand catalogusartikel; voeg hem niet als koopbaar artikel toe zonder afzonderlijk besluit.
5. Integreer als **proefvariant** achter een expliciete featureflag. Hergebruik de bestaande IDs en logica, geen nieuwe economie of cataloguswijzigingen voor normale spelers. Isolatie en veilige terugval zijn belangrijker dan perfectie van individuele pixels.
6. Draai de relevante tests, voer echte browserinteractie uit en maak screenshots op 390, 768 en 1280 px plus een korte schermopname indien tooling dat ondersteunt. Laat de kamer **zien**, niet alleen een contactblad. Geef een concrete test-URL of lokale startinstructie en een link naar screenshots.

## Tijdgrens en besluit
**Eén afgebakende leveringssprint.** Geen derde onderzoek naar dezelfde 3D-methode, geen eindeloze correctierondes. Werk maximaal twee gerichte visuele correctierondes aan de speelbare proef. Maak na de eerste speelbare versie een screenshotvergelijking met de bestaande lelijke kamer; prioriteer de grootste zichtbare verschillen. Een kleine pixelafwijking blokkeert de proef niet. Schrijf niet ‘NO-GO’ enkel omdat materialen 3/5 krijgen.

**Levering A (voorkeur):** werkende Retro Arcade-proef met drie artikelen, echte screenshots, tests, en klaar voor visuele gebruikersbeoordeling. Geen automatische publicatie.

**Levering B (als A echt onmogelijk blijkt):** lever het beste daadwerkelijk werkende deel, benoem één concrete blokkade en maak in dezelfde PR een **volledig overdrachtsdossier** voor een andere agent:
- Chronologisch overzicht van #393, #394, #398, #399, #402 en deze poging: doelen, daadwerkelijke methodes, wat werkt, wat visueel faalt, waarom en bewijspaden;
- Complete inventaris van alle bron-PNG's, Blender-modellen, scripts, exports, manifests, contactbladen, browserproeven en exacte branch/commitlinks;
- Technische uitleg van camera 2:1, object-IDs, footprints, ankers, rotatie, alpha, render-/assetresolver, saves en featureflags;
- Reproduceercommando's, tests, versies, echte foutmeldingen en nog open problemen;
- Vergelijking van ten minste drie **werkelijk beschikbare** vervolgroutes, kosten/risico's en concrete aanbeveling voor een nieuwe agent;
- Eén zelfstandige overdrachtsprompt die de nieuwe agent zonder deze chat kan uitvoeren.

## Acceptatie
De gebruiker beslist op basis van de werkende kamer en screenshots. Tests moeten slagen en bestaande saves/gewone spelmodus mogen niet verslechteren. Laat fouten en afwijkingen zien, maar zet een werkende verbetering niet stil wegens cosmetische details. **Niet mergen of publiceren zonder expliciete toestemming.**
