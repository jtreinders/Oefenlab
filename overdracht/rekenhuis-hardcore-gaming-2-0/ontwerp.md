> Historie: dit document beschrijft de eerste ronde. Zie de [verdiepingsvergelijking](verdieping-vergelijking.html), [nieuwe beoordeling](visuele-beoordeling-verdieping.md) en [vervolgronde](vervolgronde.md) voor de actuele status.

# Hardcore Gaming 2.0 — zelfstandige visuele proef

Status: **nog niet visueel goedgekeurd**. Dit is een speelbare vectorproef, geen bewijs dat het schilderachtige einddoel gehaald is. Geen productiepublicatie. De oorspronkelijke vormgeving blijft standaard.

Routes vanuit `site/wiskunde/rekenhuis/`:

- `?gamingproef=1`: vernieuwde illustraties in winkel, inventaris en bestaande Gaming-kamers.
- `?gamingproef=1&gamingvoorbeeld=1`: ingerichte proefkamer; eigen sleutel `rekenhuis_gaming_2_voorbeeld_v1`.
- Zonder parameters: oorspronkelijke Gaming-illustraties en tien winkelartikelen.

Alle bestaande catalogusrecords zijn bij vergelijking met main volledig JSON-gelijk. [Contracten](contracten.json) leggen prijzen, maten, lagen en rotaties vast. Opslagschema, balans, beloningen, bouwkosten, plaatsingsregels en oude saves zijn niet gewijzigd. Nieuwe artikelen: `gaming-bed`, voorstel 22 munten, 1×2; `gaming-rug`, voorstel 9 munten, 3×2, laag `floor`. Beide zijn proefartikelen en alleen in de proefwinkel zichtbaar; bestaand bezit blijft na terugkeer buiten de proef bruikbaar. Geen extra bijzettafel: de beperkte ruimte wint meer bij vrije zichtlijnen.

De 6×6-kamer past de tien oorspronkelijke objecten; toevoeging van bed/kleed maakt de vaste kijkrichting te vol. De proef bouwt daarom via de bestaande koop-/bouwfuncties een kamer van 6×8. Munten worden door het reguliere simulatie-/beloningsmodel verdiend, ook de bouw wordt betaald. De deur op tegel (2,0) blijft vrij. Alle twaalf aankopen staan als afzonderlijke inventarisinstanties in een valide save. Bestaande voorbeeldkamers worden niet herschikt.

## Technische keuze en voorstel voor apparatuur

De bestaande 80×40-isometrie kan scherpe constructie, materiaalranden en geometrische rotaties betrouwbaar leveren. De proef gebruikt daarom een afzonderlijke reproduceerbare SVG-generator met rondere volumekussens, lokale contouren en rustige verlopen. Er zijn geen rasterachtergronden, internetbeelden of willekeurige detailvelden toegevoegd. De beeldcontrole toont ook de grens: organisch kunstleer en ruimtelijk licht blijven onder de conceptnorm.

**Afzonderlijk technisch voorstel, niet geïmplementeerd:** echte apparatuur-op-bureauplaatsing vereist een drager-ID, lokale bevestigingspositie, ondersteuning bij draaien/opbergen, validatie en migratie. De huidige logische `furniture`-laag verbiedt monitoren/headset op dezelfde tegels als het bureau. Daarom gebruikt de proef een zelfstandige monitorarm vóór het bureau en een headset op eigen voet. Er is geen kunstmatige logische overlap. Dit is functioneel betrouwbaar maar benadert het concept minder goed. Voer een nieuwe dragerarchitectuur pas in na afzonderlijke technische beoordeling met oude-savefixtures en een terugval naar vloerplaatsing.

**Hybride vervolgvoorstel, niet geïmplementeerd:** proef eerst stoel en bank met vier samenhangende transparante rasteraanzichten en dezelfde SVG-ankers/voetafdrukken. Vergelijk WebP/PNG bij 320 en 640 pixels op materiaal, silhouet, randkwaliteit, decodeertijd en bytes. De aangeleverde PNG-uitsneden zijn door achtergrond, ontbrekende achteraanzichten en ontbrekende ankers ongeschikt als directe vervanging. Een volledige rasteruitrol is in deze PR niet stilzwijgend ingevoerd. Er is geen vergelijkende rasterbenchmark uitgevoerd; SVG-superioriteit wordt niet geclaimd.

Open PR's bij start: #370/#348–350 Rekenlab, #308–310 Weerlab. Geen Rekenhuis-voorganger. Actuele main wordt vóór oplevering opnieuw gecontroleerd. De proef wijzigt alleen Rekenhuis, bijbehorende tests en overdracht.

PR: [#390](https://github.com/jtreinders/Oefenlab/pull/390), proef ter technische beoordeling; nog niet visueel goedgekeurd. Main op 7 november opnieuw gecontroleerd: nog steeds `d9d398b`, geen nieuwe Rekenhuis-afhankelijkheden.
