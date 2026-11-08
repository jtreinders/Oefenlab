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
