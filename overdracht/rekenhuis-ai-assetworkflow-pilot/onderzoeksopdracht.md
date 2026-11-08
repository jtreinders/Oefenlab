# Rekenhuis — vervolgonderzoek hoogwaardige bronillustraties

Status: onderzoeksopdracht, geen productievrijgave. 7 november 2026.

## Onderbouwing
PR #393 heeft aangetoond dat Blender technisch reproduceerbare vier aanzichten maakt, maar op bekleding, materiaal en belichting 3/5 scoort tegenover 4/5 voor bestaande WebP in PR #390. Een brede procedurele 3D-uitrol is daarom NO-GO. Onderzoek nu de *kwaliteit van de bronillustraties* en de productietijd. Behoud #390, #391 en #393 als afzonderlijke proeven; wijzig geen reguliere spelcode.

## Hypothesen
H1: hoogwaardige AI-gegenereerde losse objectillustraties zijn sneller op conceptniveau te krijgen dan procedurele SVG/Blender-modellen.
H2: vier afzonderlijk gegenereerde richtingen leveren onvoldoende objectconsistentie; een 3D-gecontroleerde geometrie of expliciete view-conditioning kan dat verbeteren.
H3: een vaste stijlbijbel, beeldreferenties en een automatische assetvalidator beperken herwerk.

## Proefopzet
Vergelijk drie objectfamilies met verschillende problemen: gamingstoel (stoffering), gamingbureau met monitoropstelling (ruimtelijke relaties), gamingbed (grote zachte vlakken). Gebruik uitsluitend de goedgekeurde conceptreferentie en aantoonbaar toegestane bronassets. Lees ontwerpkompas, visuele standaard en de overdrachten van PR #390 en #393. Inventariseer bestaande bestandsnamen in GitHub; ga niet uit van aannames.

Voor elk object:
1. Leg één productbrief vast: silhouette, kleuren, materiaal, detail, footprint, projectie, referentiecrops, acceptatiecriteria en zichtbare risico's.
2. Produceer eerst **één** hoogwaardig transparant hoofdbeeld. Gebruik een daadwerkelijk beschikbare beeldgeneratie-/beeldbewerkingsfunctie. Als Codex geen beeldgeneratie kan aanroepen: maak reproduceerbare briefs en placeholders, documenteer de blokkade, en **claim geen gegenereerde beelden**. Gebruik geen generieke stockafbeeldingen als vervanging.
3. Pas pas na visuele poort 1 drie extra aanzichten toe. Test zowel view-conditioned beeldbewerking als geometrisch gestuurde rotatie vanuit een eenvoudige 3D-basis. Houd dezelfde zichtbare onderdelen en materialen in alle richtingen. Noteer wat handmatig moest worden gecorrigeerd.
4. Verwerk automatisch: transparantie, uitsnede, schaal, anker, contour, kleurprofiel, WebP/PNG, manifest, SHA, view-differentie en referentiematen. Gebruik de bruikbare validator uit #393 waar mogelijk zonder ongecontroleerde cherry-picks.
5. Maak een geïsoleerde HTML-vergelijking op dezelfde schaal met bestaande SVG, WebP, Blender en de nieuwe variant, alleen voor daadwerkelijk beschikbare varianten. Bewaar echte screenshots op 390/768/1280 en vier richtingen. Geen wijzigingen aan catalogus/saves.
6. Meet voor elk object: generaties, revisies, menselijke handelingen, actieve ontwikkeltijd, reken-/rendertijd, bestandsgrootte, mobiel gedrag, reproduceerbaarheid en auteursbeoordeling. Gebruik vaste rubric: silhouette, stoffering/materiaal, licht, detail, rotatieconsistentie, schaal, mobiele leesbaarheid (1–5). Een onafhankelijke beoordeling door gebruiker blijft apart.

## Beslisregels
- Geen opschaling bij minder dan 4/5 op materialen/licht of inconsistente vier aanzichten.
- Een mooi los plaatje zonder betrouwbare rotaties is geen GO.
- Vergelijk de **totale productiekosten per goedgekeurd object**, niet alleen de tijd van de eerste render.
- Adviseer expliciet één van: AI-2D, hybride AI+3D, bestaande WebP voortzetten, of nader onderzoek.
- Behoud de technische dragerfunctie (#391) als afzonderlijk onderwerp; geen impliciete wijziging aan saves.

## Oplevering
Bewaar bronbriefs, prompts/parameters, herkomst, toegestane assets, scripts, manifesten, screenshots, scorematrix en meetgegevens onder `bronnen/rekenhuis/ai-assetworkflow-pilot/` en `overdracht/rekenhuis-ai-assetworkflow-pilot/`. Lever een compacte vergelijking met GO/NO-GO, en een herbruikbare productiespecificatie voor toekomstige stijlen. Werk op een aparte branch en PR. Niet mergen of publiceren. Geef duidelijk aan wat niet uitgevoerd kon worden wegens ontbrekende beeldgeneratie-toegang.
