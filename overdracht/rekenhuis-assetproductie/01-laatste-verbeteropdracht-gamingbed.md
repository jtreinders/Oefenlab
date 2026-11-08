# Codexopdracht — laatste kwaliteitsronde gamingbed (beslisproef)

**Status:** fase 1 uitgevoerd; voorlopig **NO-GO**. Zie [resultaten en beoordeling](fase-1/resultaten.md). Fase 2 en 3 wachten op gebruikersbeoordeling. **Maximaal één gerichte kwaliteitsronde**. Werk op `research/rekenhuis-assetstandaard-en-nieuwe-stijl-20261108`, voortbouwend op de echte Blender-resultaten van #398. Lees eerst `overdracht/rekenhuis-ai-to-3d-pilot/resultaten.md`, de feitelijke renders en het ontwerpkompas. Geen nieuwe gamingbureau-/stoelmodellen in deze ronde.

## Doel
De huidige 3D-bedproef is technisch consistent (5/5), maar scoort 3/5 op silhouet, stof en licht en 2/5 op detail tegenover het 4/5 AI-hoofdbeeld. Verbeter de beeldkwaliteit **zonder de vaste geometrische identiteit, rotaties en transparantie te verliezen**. Deze ronde bepaalt of 3D met rijkere materialen bruikbaar is als schaalbare productiemethode.

## Uitvoering
1. Inspecteer alle vier bestaande eindrenders en `raw/bed-main.png`. Leg een voorafgaande scorematrix vast, met screenshot en uitsneden op gelijke weergavegrootte. Bepaal meetbaar welke verhouding het model te hoog/smal maakt. Noteer wat uit één AI-aanzicht niet afleidbaar is.
2. **Silhouet:** corrigeer breedte/hoogte van bed, hoofdbord en matras, rond dekbedhoeken af, maak kussens minder doosvormig. Behoud vier zichtbare, geometrisch plausibele poten en één samenhangend model. Geen vervorming per aanzicht.
3. **Stof:** gebruik rijkere procedurele stoftexturen of verantwoord geprojecteerde texturen op echte geometrie; natuurlijke asymmetrische plooien, zoom, zichtbare stiknaden, kussenbiezen en zachte overgangen. Vermijd regelmatig herhaalde harde ribbels, vlakke kleurstroken en uitgerekte projecties. Leg vast welke materialen herbruikbaar zijn.
4. **Licht:** maak zachtere materiaalhighlights, ambient occlusion en overtuigende contactschaduw. Transparante objectrender én afzonderlijke, spelgeschikte schaduwlaag indien nodig; geen witte achtergrond in export.
5. Hergebruik één opgeslagen .blend, één orthografische spelcamera, één vloeranker en vier yaw-hoeken van 90°. Exporteer 1280-bron, 640 en 320 PNG/WebP en documenteer alpha, kleurprofiel en bronhashes. Geen wijzigingen aan de 1×2-spelfootprint; onderzoek of plaatsing op die footprint werkelijk mogelijk is.
6. Maak een contactblad met 0/90/180/270, een echte voor/na-vergelijking en een vergelijking met het ongewijzigde AI-hoofdbeeld. Beoordeel op werkelijke mobiele grootte. Bouw een geïsoleerde 2:1-spelkamerschil en maak echte screenshots bij 390, 768 en 1280 px; geen aanpassing aan productiespel.
7. Draai Blender-scènecheck, PNG-validator, pytest, Rekenhuis-modeltests en websitecontrole. Documenteer rendertijd, herwerk, materiaal- en modeluren voor zover werkelijk gemeten. Geen ongefundeerde tijdwinstclaims.

## Harde eindbeslissing
- **GO voor deze methode** uitsluitend bij minimaal 4/5 voor silhouet, materiaal, licht en detail; 5/5 voor geometrische consistentie; juiste plaatsing/anker en geen regressies. De score van Codex is voorlopig; de gebruiker beoordeelt de echte beelden.
- **NO-GO** als een criterium faalt. Stop dan met dit gamingbed; geen derde of vierde verbetercyclus. Documenteer concreet welke eisen mislukten en welke onderdelen van de pipeline wél herbruikbaar zijn.
- Na deze ronde volgt hoe dan ook de standaardopdracht en een nieuwe stijl als aparte, begrensde pilot. Bij NO-GO wordt de falende 3D-route **niet** als bewezen standaard gepresenteerd; de nieuwe pilot vergelijkt alternatieven.

## Grenzen
Alleen onderzoeksmappen. Geen wijziging van `site/`, catalogus, prijzen, saves of publicatie. Geen merge zonder gebruikersbeoordeling. Lever feitelijke beelden, bronbestanden en meetrapport; als een tool niet beschikbaar is, rapporteer de blokkade.
