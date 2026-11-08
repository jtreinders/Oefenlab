# Startnotitie — gamingbed als eerste AI-naar-3D-proef

Start: 8 november 2026. Onderzoekspoor #398, afhankelijk van de inmiddels gemergde onderzoeks-PR #394. **Startnotitie; inmiddels zijn vier echte renders en correcties uitgevoerd: zie [resultaten](resultaten.md) en [uitvoerstatus](uitvoerstatus.md).**

## Vaststaande nulmeting uit #394
- AI-hoofdbeeld bed: silhouet, materiaal, licht, detail en mobiel elk 4/5 volgens auteur; rotatie 2/5 (beeldreferentie) en 3/5 (RGB-3D-referentie).
- AI-varianten wisselen proporties, hoofdbord en dekbedplooien; vloeranker slechts geschat via alpha-bbox.
- Bestaand Gaming-bed uit #390: 1×2 footprint en logische hoogte 68; de brede AI-proef heeft onderzoeksenvelop 2×3 en is daarom niet direct plaatsbaar. **Geen catalogusmaten aanpassen om een illustratie passend te maken.**
- 3D-modellen uit #394 zijn alleen eenvoudige cameraproeven, geen hoogwaardige materiaalmodellen.

## Eerste uitvoerstap
1. Open het bestaande AI-hoofdbeeld van het bed uit `bronnen/rekenhuis/ai-assetworkflow-pilot/` en controleer de werkelijk aanwezige bestandsnamen.
2. Leg geometrie vast voor matras, hoofdbord, kussens, bedframe en poten. Maak een maat-/materiaalstaat met expliciete onzekerheden en besluit over visuele schaal versus bestaande 1×2 footprint.
3. Bouw één Blender-model met echte afgeronde geometrie en vier exacte kwartslagrotaties. Maak eerst een contactblad van kale geometrie en voer een geometriepoort uit vóór texturen of AI-verfijning.
4. Pas daarna stoffering, naden, plooien, materiaal en licht toe; meet kwaliteit naast het AI-hoofdbeeld.

## Stopcriteria
Stop na het bed als de materiaal- en lichtkwaliteit geen 4/5 haalt, als vier aanzichten niet identiek zijn, of als de bestaande footprint niet verantwoord te behouden is. Geen bureau- of stoeluitrol zonder expliciet positief bedresultaat.

## Publicatiegrens
Deze proef is geïsoleerd. PR #390 (Gaming-proef) en #391 (dragerontwerp) blijven ongemoeid; geen productiecode, saves of cataloguswijzigingen. 
