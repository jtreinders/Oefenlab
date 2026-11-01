# Cozy & Nature — proefkamer en acceptatie

Datum: 1 november 2026. Status: **ontwerpbrief; nog geen werkende kamer**.

## Doel en bronnen
Ontwikkel één complete isometrische Cozy & Nature-kamer als visuele kwaliteitsproef. Gebruik het [goedgekeurde oorspronkelijke concept](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg), het [ontwerpkompas](../REKENHUIS-ONTWERPKOMPAS.md), de [visuele standaard](../REKENHUIS-VISUELE-STANDAARD.md) en het [6A-5D-illustratieonderzoek](../reken-bouw-6a-5d/illustraties.md). De recente conceptafbeelding is uitsluitend visuele inspiratie en geen direct bruikbare spelasset.

## Beeldrichting
- Verzadigd fris bladgroen, warm eikenhout, terracotta en herkenbare lichte/donkere materiaalvlakken; geen flets beige en geen algemene verzadigingsfilter.
- Een complete kamer met vloerplanken, wanddiktes, raamdiepte, deur, meubels, verlichting, planten en contactschaduwen.
- Herkenbare functies: slapen, zitten en werken; gebruik bestaande catalogusitems waar mogelijk. Nieuwe items, IDs of prijzen vereisen apart besluit.
- Een geloofwaardige overgang van kamer/gevel naar terras, gras en beplanting. Behoud het bestaande plaatsingsraster en de werkelijke tuingeometrie.
- Eén lichtregie (hoofdzakelijk linksboven), leesbare contouren op mobiel en consistent perspectief.

## Bestaand technisch contract
Volgens [assets/LEESMIJ.md](../../bronnen/rekenhuis/assets/LEESMIJ.md): binnenillustraties hebben vier afzonderlijke rotatieaanzichten, 320 × 320 pixels, viewBox `-160 -180 320 320`, anker (160,180). Projectie `screenX=(x-y)*40`, `screenY=(x+y)*20-z`. Buitenobjecten gebruiken een afzonderlijk 1024 × 768-contract met anker (512,240). De catalogusvoetafdruk bepaalt plaatsbaarheid, niet de afbeelding. Bewaar bronbestanden en een manifest met afmetingen, ankers en herkomst.

## Uitvoeringsroute
1. Inventariseer bestaande Cozy-meubels, kamerschil, tuinassets en eventuele proefvarianten op actuele main. Vergelijk met het originele concept en leg hiaten vast.
2. Werk de kamer als **optionele visuele proef** uit: behoud normale standaardweergave en alle bestaande saves. Een proefpagina of expliciete queryparameter is geschikt; geen nieuw opslagschema.
3. Maak afzonderlijk vervangbare, transparante illustraties in vier aanzichten, geen vlak totaalbeeld dat interacties blokkeert.
4. Maak vergelijkbare screenshots op 390, 768 en 1280 px: oud/nieuw, lege/ingerichte kamer, tuinaansluiting, objectselectie en vier aanzichten van minimaal één verbeterd meubel.
5. Test kopen, plaatsen, draaien, verplaatsen, opbergen, overlap, herladen, export/import, winkel/inventaris en terugkeer naar standaard; behoud Rekenlab, beloningen en actieve sessies.
6. Lever de werkende proef op in een **afzonderlijke concept-PR**, met testlog en beelden. Niet als standaard activeren of mergen zonder expliciete visuele goedkeuring.

## Grenzen
Deze brief verandert geen economie, prijzen, artikel-IDs, footprints, spelopslag, beloningen of generatoren. Hardcore Gaming en Neon & Cyber blijven afzonderlijke stijlen. De rijke conceptillustratie bewijst op zichzelf niet dat plaatsbare sprites of vier rotaties al zijn gerealiseerd.
