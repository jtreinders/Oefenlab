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

## Buitenillustraties (fase 4)

```sh
node bronnen/rekenhuis/assets/generate-outdoor.mjs
```

Deze afzonderlijke generator maakt 140 eigen SVG-aanzichten in `site/wiskunde/rekenhuis/assets/outdoor/`: zestien tuinartikelen × vier rotaties en negentien bouwfasen van zes sportprojecten × vier rotaties. De bestaande tachtig binnenillustraties blijven ongewijzigd. Tuinartikelen omvatten hout, bladgroepen, bloemen, water, schommels, een trampoline, een tuinhuisje en verlichting. Sportprojecten tonen grondwerk, aanleg en afwerking; het zwembad heeft een vierde fase met terrasmeubilair.

De projectie blijft exact gelijk: `(x-y)*40, (x+y)*20-z`. De grotere afbeeldingsmaat is `1024 × 768`, `viewBox="-512 -240 1024 768"`, vloeranker `(512,240)`. De catalogus bevat de logische maat, hoogte, locatie, laag en vier paden; projectfasen verwijzen naar hun eigen aanzichten. De plaatsingscode kent geen getekende objectvorm. Vervangende illustraties of sprites kunnen hetzelfde vloeranker/voetafdrukcontract gebruiken, zonder de geldigheidscontrole te herschrijven. Nieuwe animatietypen vragen alleen een uitbreiding van de renderer; de bestaande lichtanimatie heeft pauze en reduced motion.

Het door JT aangeleverde concept is richtinggevend voor een rijker, samenhangend landgoed: natuurlijke materialen, beplanting, herkenbare objecten en een duidelijk huis-/tuin-/sportoverzicht. De huidige vectorillustraties zijn bewerkbare eigen spelassets. Ze evenaren niet het schilderachtige detailniveau van dat eindbeeld. Geen rasterachtergrond of decoratief totaalbeeld vervangt de werkelijke, afzonderlijk plaatsbare objecten.

## Optionele Cozy-proef, ronde 2 (#322)

`node bronnen/rekenhuis/assets/generate-cozy.mjs` genereert veertig binnenaanzichten en vier natuurstenen tuinpadaanzichten in `site/wiskunde/rekenhuis/assets/cozy-trial/`, plus `manifest.json` (revisie 2). Alleen `?cozyproef=1` kiest deze beelden. Binnenmaat/anker blijven 320×320/(160,180); het bestaande tuinpad behoudt 1024×768/(512,240) en zijn 1×1-footprint.

De generator bevat gebogen bladeren met twee materiaalhelften en nerven, stofplooien in de geroteerde oppervlakken, eikennerf/knoesten en vloercontact met een lokale slagschaduw naar rechtsonder. De schaduwprojectie gebruikt de werkelijk geroteerde vloercontour met dezelfde schermlichtregie in vier aanzichten. Vast raamgroen en de stenen fundering staan in `cozy-shell.mjs`; plaatsbaar groen blijft een afzonderlijke sprite. De resolver laat standaardbeelden, Hardcore Gaming en Neon & Cyber ongemoeid. Het enige buitenartikel met een proefvervanging is `garden-path`.

Beoordeling, reproduceerbare browsertest en apparaatbeperkingen: `overdracht/rekenhuis-cozy-proefkamer/beoordeling.md`. Geen algemene uitrol zonder beeldbeoordeling.
