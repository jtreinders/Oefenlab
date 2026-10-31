# Weerlab A4b — beeldregie v2 (Amazone en Sahara)

Status: **visuele conceptfase**, geen productie-assets of wijziging aan de scènegenerator. Gebaseerd op A3.1: schilderachtig reliëf, vegetatieatlas, afzonderlijke water-/weerlagen en geregistreerde ankers. Zie issue #304 en kwaliteitslat #306.

## Amazone — laaglandregenwoud
- Horizon: vrijwel vlak, geen aaneengesloten bergmassief; gesloten, gelaagde kroonlaag met incidentele emergente bomen.
- Rivier: brede natuurlijke meanders, oevers, zandbanken en overstromingsvlakte; water en oevers afzonderlijk renderbaar.
- Vegetatie: regionale, niet-herhalende boomkronen met meerdere schalen, lianen/ondergroei in voorgrond; transparante atlas met kleur- en vormvariatie.
- Atmosfeer: neerslag, bewolking en nevel **uitsluitend** aan bestaande modeluitvoer koppelen; geen vaste regenbuien in achtergrondasset.
- Voorkom een generieke bergjungle of overmatig decoratieve fauna.

## Sahara — droog rots- en zandlandschap
- Combineer rotsplateaus, verweerde steen, grindvlaktes, enkele duinvelden en een droge wadi, met geloofwaardige schaduw en windvormen.
- Zeer schaarse droogtevegetatie; geen permanente rivier, dominante oase of gematigde soorten.
- Geen vaste regen, waterplassen of permanent groene vegetatie in de statische laag.
- Zand, rotsen en vegetatie gescheiden voor parameterafhankelijke beeldwisseling.

## Assetcontract
1. Maak per regio een origineel reliëfbeeld, transparante vegetatieatlas en afzonderlijke rivier-/wadi- en voorgrondlagen; leg herkomst, bronoriginelen en licentie vast.
2. Registreer contour, perspectiefankers, talweg en schaal net als A3.1. Een panorama is **geen** fysisch hoogtebestand.
3. De nieuwe assets vervangen geen modelberekeningen. Behoud Canvas-fallback, reduced-motion en huidige toegankelijkheid.
4. Vergelijk bij 390/768/1280 px met A3.1, plus detailuitsneden op 100/200%; beoordeel zichtbare herhaling, alpha-randen, performance en wetenschappelijke plausibiliteit.
5. Maak pas na acceptatie van beide proefregio's de overige regio's in dezelfde beeldtaal.

## Referentieconcepten v2
In de ontwerpchat zijn twee nieuwe, afzonderlijk uitgesneden referentiebeelden gegenereerd: Amazone (vlak laagland) en Sahara (zonder dominante oase). **Deze bestanden zijn niet in GitHub opgenomen** en zijn geen geschikte transparante productie-assets. Overnemen als art-direction-referentie na handmatige aanlevering; geen claim dat ze in de site draaien.

## Acceptatie
NO-GO voor publicatie totdat de assets in een aparte PR zijn opgenomen, de volledige Weerlab-browserregressies slagen en de visuele docentbeoordeling is afgerond.

## Beeldproef v3 — technische status
Een volgende, meer gedetailleerde panoramaproef is gemaakt met afzonderlijke Amazone- en Sahara-crops, plus geoptimaliseerde WebP-weergaven voor 1672/1280/768/390 px en een SHA-256-manifest. De bestanden zijn als `weerlab-beeldproef-v3.zip` in de ontwerpchat beschikbaar, **niet in GitHub**. Het panorama bevat nog ingebakken neerslag/nevel, rivier en vegetatie en mag daarom niet als interactieve achtergrond in de live app worden gebruikt. De volgende implementatie-PR moet juist transparante, onafhankelijk renderbare reliëf-/vegetatie-/waterlagen aanleveren; gebruik v3 alleen als stijlnorm. Geen sitebestanden gewijzigd.
