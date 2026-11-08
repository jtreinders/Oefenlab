# Rekenhuis — AI-beeld naar één 3D-model: uitvoerproef

Datum: 8 november 2026. Status: onderzoeksopdracht, niet visueel goedgekeurd.

## Besluit
De gebruiker heeft de werkelijke contactafbeelding uit PR #394 beoordeeld en de hogere illustratiekwaliteit onderschreven. Tegelijk zijn de vier gegenereerde aanzichten inconsistent: bij stoel verandert de oriëntatie, bij bureau de constructie en monitoropstelling, bij bed de proporties. De volgende proef gebruikt daarom **één hoogwaardige AI-hoofdillustratie als referentie voor één bewerkbaar 3D-model** en rendert vervolgens alle vier de kwartslagen uit hetzelfde model. Maak geen vier nieuwe AI-afbeeldingen als eindassets.

## Werkbasis
Werk op branch `research/rekenhuis-ai-to-3d-single-model-20261108` (afgeleid van PR #394). Gebruik de werkelijk opgeslagen AI-hoofdbeelden, prompts, herkomst en vergelijking uit `bronnen/rekenhuis/ai-assetworkflow-pilot/`; lees `overdracht/rekenhuis-ai-assetworkflow-pilot/resultaten.md`, de Blender-proef #393, de Gaming-overdracht #390 en het ontwerpkompas. Hergebruik nuttige validators/scripts met expliciete bronvermelding. Laat #390, #391, #393 en #394 ongemoeid.

## Proefvolgorde
**Eerst gamingbed.** Dit heeft herkenbare zachte vormen maar relatief eenvoudige geometrie. Pas bij bewezen GO op het bed een tweede proef met gamingbureau en monitoren toe. De stoel met complexe bekleding volgt pas als derde. Voorkom drie halfafgemaakte modellen.

### Fase A — geometrie vastzetten
1. Maak een gemeten ontwerpbrief vanuit de bestaande AI-hoofdillustratie: footprint, matras/hoofdbord, kussens, bedpoten, materiaalzones, zichtbare details, kleurwaarden, belichtingsrichting. Noteer welke maten door perspectief niet betrouwbaar te bepalen zijn; documenteer gekozen aannames.
2. Modelleer **één** echt bewerkbare Blender-scène met afzonderlijke objecten en materialen. Streef naar silhouet en verhoudingen van de AI-hoofdillustratie. Gebruik echte afgeronde volumes, zachte bekleding, kussens en naden; vermijd louter kubussen. Geen claim van automatisch AI-naar-3D als de geometrie handmatig/procedureel is gereconstrueerd.
3. Zet de spelcamera, orthografische projectie, objectpivot, vloeranker en schaal vast. Roteer alleen het model in stappen van 90°. Maak contactblad van vier ruwe geometrische renders.
4. **Poort geometrie:** aantoonbaar hetzelfde hoofdbord, kussens, poten, frame en verhoudingen in alle richtingen; geen drift. Als de basisvorm niet overtuigt, verbeter eerst het model.

### Fase B — visuele kwaliteit behouden
5. Maak materialen en belichting op niveau van de AI-hoofdillustratie: matte en subtiel glanzende stof, natuurlijke plooien, gestikte naden, rode accentkussens, zachte highlight/shadow-overgangen, contactschaduw. Onderzoek desgewenst textuurprojectie vanuit het AI-hoofdbeeld, maar documenteer ontbrekende achter-/zijtextuur; laat geen onlogische uitgerekte projectie staan. Beoordeel of een 3D-model de geschilderde materiaalrijkdom werkelijk kan benaderen.
6. Render vier 1280px-bronaanzichten en exporteer transparante PNG/WebP op 640 en 320 px. Gebruik identieke instellingen voor alle aanzichten. Leg Blender-script, .blend, camera, materiaalparameters, manifest, bronhashes, ankers, footprint, exportparameters en reproduceerbaarheid vast.
7. Vergelijk in dezelfde kamerschil met bestaande SVG, AI-hoofdbeeld en de AI-2D/AI+3D-bladen uit #394. Toon werkelijke spelgrootte en vergrotingen; gebruik echte screenshots bij 390/768/1280 en vier rotaties.

### Fase C — beoordeling en beslissing
8. Scoor onafhankelijk per criterium: silhouet, stof/materiaal, licht, detail, geometrische consistentie, projectie/anker, mobiel, performance (1–5). Vergelijk expliciet met de AI-hoofdillustratie: een technisch perfecte rotatie met materiaal/licht 3/5 is **geen GO**. Voorlopige GO-poort: geometrie/rotatie 5/5 en materiaal/licht minimaal 4/5; geen afgekapt beeld, geen zwevende poten, correcte ankers en geen regressie. Scores van agent zijn voorlopig; visuele eindacceptatie ligt bij gebruiker.
9. Meet werkelijk bestede actieve arbeid (voor zover instrumenteerbaar), render-/exporttijd, revisies, mislukte pogingen, bytes, browsertests en herbouw. Maak geen niet-onderbouwde besparingsclaims.
10. Alleen bij geslaagde bedproef: pas dezelfde methode op gamingbureau toe, met drie monitoren als **losse logische artikelen** waar vereist. Vermeng een samengestelde demonstratierender niet stilzwijgend met de spelcatalogus. Leg de relatie met carrier-concept #391 vast zonder saves te wijzigen.
11. Lever een GO/NO-GO per object, technische risico's en een onderbouwde aanbeveling voor toekomstige stijlen. Bij NO-GO stop na het bed en rapporteer waarom; forceer geen schaaluitrol.

## Veiligheid en oplevering
Werk uitsluitend in `bronnen/rekenhuis/ai-to-3d-pilot/` en `overdracht/rekenhuis-ai-to-3d-pilot/` tenzij een noodzakelijke onderzoeksfixture elders expliciet wordt gemotiveerd. Geen wijzigingen aan reguliere sitecode, catalogus, bestaande assets, saves, prijzen of publicatieworkflows. Geen merge, productiepublicatie of activering. Lever bronbestanden, scripts, renders, validators, vergelijking, echte screenshots en testverslag in deze branch. PR tegen `research/rekenhuis-ai-assetworkflow-20261107` zodat alleen de nieuwe proef wordt beoordeeld; vermeld afhankelijkheid van #394. Als de toolomgeving niet kan renderen, rapporteer de blokkade en claim geen output.
