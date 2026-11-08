# Rekenhuis — assetpipeline: beslisproef

Status: onderzoeksopdracht, **geen goedgekeurde implementatie**. Datum: 7 november 2026.

## Aanleiding
De visuele kwaliteitsrondes met steeds uitgebreidere SVG-generatoren kosten veel iteraties. De hybride WebP-proef in Hardcore Gaming PR #390 verbeterde stoel en bank, maar de assetproductie blijft foutgevoelig (alpha, uitsnede, rotaties). De bestaande Gaming-proef blijft standaard uit; PR #390 en dragerconcept #391 worden niet automatisch gemerged.

## Doel en uitgangspunten
Bouw een reproduceerbare, geïsoleerde proef met **één object: gaming-chair**. Vergelijk (A) huidige SVG, (B) bestaande WebP-proef op PR #390 en (C) Blender 3D naar transparante WebP/PNG. Maak geen wijzigingen aan bestaande game-assets, catalogus, saves, prijzen, plaatsingslogica of renderer voordat een aantoonbaar beter alternatief is gekozen. Het goedgekeurde concept in `bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg` blijft leidend. Gebruik actuele bronbestanden uit GitHub; neem geen niet-bestaande assetpaden aan.

## Uitvoering
1. Inventariseer de werkelijke stoelafmetingen, ankerconventie, projectie, vier rotaties, huidige assets, scripts, licenties en beschikbare Blender-/renderomgeving. Lees ook de relevante overdracht van PR #390 en ontwerpkompas. Leg een technische nulmeting vast.
2. Maak een Blender-scène met afzonderlijke geometrie voor kuip, rug, kussen, armleuningen, gasveer, voet en wielen; materialen voor donker kunstleer, rode zijpanelen en metaal; zachte belichting en contactschaduw. Geen simpele blokkenstoel. Sla het bewerkbare .blend-bestand en een reproduceerbaar Python-bouwscript op. Bij ontbrekende Blender-omgeving: documenteer blokkade en lever alleen een script dat elders reproduceerbaar is; claim geen renders.
3. Render vier aanzichten met exact dezelfde orthografische camera, objectmiddelpunt, schaal, licht en transparantie. Roteer het object met stappen van 90 graden, niet de camera. Maak exports op de bestaande doelresoluties en een grotere bronresolutie. Leg metadata vast (bounding box, pivot, vloeranker, footprint, bestandsformaat, generatorversie, renderinstellingen en hashes).
4. Bouw een assetvalidator: alpha op hoeken, geen afgekapte contouren, consistente ankerpositie, vier verschillende aanzichten, resoluties, manifest en reproduceerbare hashes. Maak een contact sheet en vergelijking met SVG en WebP op dezelfde visuele schaal.
5. Maak een **afzonderlijke proefpagina**, zonder wijzigingen aan normale saves of bestaande spelcatalogus, waarin de drie varianten in dezelfde kamerschil zichtbaar zijn. Test 390, 768 en 1280 px en meet laadtijd, bestandsgrootte, rendertijd en objectherkenbaarheid. Gebruik echte screenshots en noteer ontbrekende browsertests.
6. Beoordeel visueel blind waar mogelijk met een vaste rubric: silhouet, bekleding, vormvolume, materiaal, belichting, isometrie, consistentie tussen aanzichten en herkenbaarheid op mobiel (elk 1–5). Geen score van 4 zonder concreet zichtbaar bewijs. Meet totale productietijd en herwerk. Als 3D niet aantoonbaar beter is, adviseer niet om op te schalen.

## Beslispoort
**GO** voor een herbruikbare 3D-assetfabriek alleen wanneer (1) vier consistente renders reproduceerbaar zijn, (2) de stoel zichtbaar beter of minstens gelijkwaardig is aan WebP, (3) integratie en mobiel functioneren, (4) de kosten en doorlooptijd voor volgende objecten acceptabel zijn. Anders **NO-GO of tweede proef** met een andere modelleerbron. Geen uitrol naar andere objecten zonder expliciet besluit.

## Oplevering
Bewaar broncode, Blender-scène, scripts, assets, meetgegevens en screenshots onder `bronnen/rekenhuis/assetpipeline-pilot/` en rapportage onder `overdracht/rekenhuis-assetpipeline-pilot/`. Documenteer uitvoercommando's en afhankelijkheden. Maak een afzonderlijke PR met resultaten; merge geen bestaande Gaming-PR en publiceer niet. Rapportage bevat kwaliteitsmatrix, productietijd, technische risico's en aanbeveling voor de andere Rekenhuis-stijlen.
