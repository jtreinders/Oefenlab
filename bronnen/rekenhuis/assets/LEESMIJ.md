# Eigen SVG-illustraties voor Rekenhuis

Deze bron genereert twintig afzonderlijke meubelillustraties in vier isometrische aanzichten. Alle vormen, materialen, houtnerf, stoffering, planten, apparatuur en schaduwen zijn lokaal uit eigen vectorprimitieven opgebouwd. Er zijn geen externe afbeeldingen, lettertypen of pakketten nodig.

Uitvoeren vanuit de repositoryroot:

```sh
node bronnen/rekenhuis/assets/generate-assets.mjs
```

De 80 zelfstandige SVG-bestanden en `illustrations.json` staan rechtstreeks in `site/wiskunde/rekenhuis/assets/`. De website gebruikt deze bestanden; het generatorscript draait niet in de leerlingbrowser en is geen vereiste bouwstap op de hosting.

## Visueel contract

- Iedere afbeelding heeft `width="320" height="320" viewBox="-160 -180 320 320"`.
- De vloerpositie `(0, 0)` is het achterste hoekpunt van de logische voetafdruk. Dit ligt op afbeeldingspixel `(160, 180)`.
- Projectie: `screenX = (x-y)*40`, `screenY = (x+y)*20-z`. Eén tegel is dus 80 × 40 schermpixels.
- Rotatie 0–3 is vooraf in de afbeelding uitgevoerd. Oneven rotatie verwisselt breedte/diepte; de vloercoördinaten blijven niet-negatief. De renderer draait het afbeeldingsrechthoek niet opnieuw.
- `illustrations.json` beschrijft de bronmaat, vloeranker, visuele hoogte en vier paden. De plaatsingsengine gebruikt hiervan uitsluitend de catalogusvoetafdruk, nooit de getekende pixels.
- Alle illustraties hebben een transparante achtergrond. De schaduw zit in het bestand; de kamerafwerking wordt afzonderlijk getekend.
- Cozy & Nature gebruikt hout, crèmekleurige stoffen, saliegroen en terracotta. Hardcore Gaming gebruikt antraciet, staal, dieprood en koud wit; dit is geen Neon & Cyber-collectie.

Animaties worden door de afzonderlijke renderer geregeld. De SVG-bestanden bevatten geen scripts, externe verwijzingen of zelflopende animaties. Hoge kamerobjecten blijven onder 125 projectiepixels boven de vloer; bij schaalwijziging moeten de afbeelding en het vloeranker samen schalen.
