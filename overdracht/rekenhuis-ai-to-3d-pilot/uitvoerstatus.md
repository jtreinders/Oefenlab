# Gamingbed — uitvoerstatus en eerste technische levering

Datum: 8 november 2026. Branch `research/rekenhuis-ai-to-3d-single-model-20261108` / PR #398.

## Uitgevoerd
- Het onderzoeksplan en de gemeten nulmeting zijn vastgelegd.
- Eerste **reproduceerbare Blender-bouwscript** toegevoegd: `bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py`.
- Het script bouwt één samenhangend bed uit losse bewerkbare onderdelen (frame, matras, dekbed, hoofdbord, inzetpaneel, kussens, poten, stofbanen en naden), met één vloer-pivot en één vaste orthografische camera. Het slaat een .blend op en rendert dezelfde scène op 0°, 90°, 180° en 270°.
- De eerste versie is **geometrieproef**, niet de definitieve AI-naar-3D-kwaliteit. Stoffering, echte plooigeometrie, AI-referentieprojectie, footprintregistratie en exportvalidator moeten nog worden ontwikkeld.

## Uitvoering
Vanaf repositoryroot in een omgeving met Blender:

```sh
blender -b --python bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py -- --out /tmp/rekenhuis-bed
```

Verwachte artefacten: `gaming-bed.blend` en `bed-view-0.png` tot en met `bed-view-3.png`. Deze bestanden zijn **nog niet gegenereerd of geverifieerd in deze sessie**: Blender is niet beschikbaar in de huidige uitvoeromgeving. De opdracht mag daarom niet als visueel geslaagd worden aangemerkt. Er zijn geen nieuwe renders, screenshots of scores.

## Openstaande kwaliteitscontrole
1. Script werkelijk uitvoeren in Codex/Blender-omgeving; API-compatibiliteit en renderfouten herstellen.
2. Vergelijk echte vier aanzichten met AI-hoofdbeeld; check dat geen objecten of poten verdwijnen of zweven.
3. Corrigeer silhouet, dekbedplooien, belichting en materialen; streef naar >=4/5 op licht en materiaal.
4. Leg correcte koppeling tussen bronfootprint 1×2 en 3D-proefmaat vast; geen cataloguswijziging.
5. Voeg transparantie-/anker-validator, exports, contactblad en mobiele browservergelijking toe.
6. Geef pas daarna GO/NO-GO voor het bureau.

Geen reguliere websitecode, saves of bestaande productassets gewijzigd; geen merge of publicatie.

## Vervolgcontrole — 8 november

- De renderomgeving is opnieuw gecontroleerd: `blender` en de Python-module `bpy` zijn niet beschikbaar. De vier daadwerkelijke renders konden hier dus **niet** worden gemaakt; geen visuele score toegekend.
- De broncode is statisch nagekeken. Voor de eerste render zijn vooral Blender-API-compatibiliteit, camerakadrering en de geometrische ligging van het hoofdbord en de kussens te verifiëren.
- Een afzonderlijke PNG-validator toegevoegd: `bronnen/rekenhuis/ai-to-3d-pilot/validate_bed.py`. Controleert vier bestanden, 640×640 RGBA, lege/afgekapte alpha, transparante hoeken, unieke beelden en hashes. **Verschillende beelden bewijzen geen identiek 3D-object.**
- Vier unit-tests toegevoegd in `test_validate_bed.py`: geldig, ontbrekend, afgeknipt en dubbel aanzicht. Alle vier zijn lokaal met pytest geslaagd, op synthetische testbeelden; dit zijn **geen Blender-renders**.

### Direct uitvoerbaar in Codex met Blender

```sh
blender -b --python bronnen/rekenhuis/ai-to-3d-pilot/build_bed.py -- --out /tmp/rekenhuis-bed
python bronnen/rekenhuis/ai-to-3d-pilot/validate_bed.py /tmp/rekenhuis-bed --report /tmp/rekenhuis-bed/validation.json
pytest -q bronnen/rekenhuis/ai-to-3d-pilot/test_validate_bed.py
```

Stop bij foutmeldingen; controleer de daadwerkelijke vier beelden visueel voordat materialen worden verbeterd. Houd #398 open, zonder merge of productiepublicatie.
