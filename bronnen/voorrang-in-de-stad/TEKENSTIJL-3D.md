# TEKENSTIJL-3D — werkwijze voor realistischer 3D-beeld

Versie 1, 30 december 2026, akkoord van JT. Voor elke assistent die het beeld van het verkeersspel verbetert. De [OMGEVINGSSTANDAARD](OMGEVINGSSTANDAARD.md) blijft leidend voor bronnen, vaste camera's, voor/na-vergelijking en vrijgave. Dit blad vult hem aan met de tekentechniek. De volgorde en de meetregels zijn ook bruikbaar bij 3D-labs.

Dit blad kiest geen stijl. JT koos op 2 januari 2027 de stijl van de proefstraten voor alle steden ([#2887](https://github.com/jtreinders/Oefenlab/issues/2887)).

## 1. Let op de versie van three.js

| Plek | Versie |
|---|---|
| Verkeersspel (`site/voorrang-in-de-stad/`) | r170 |
| Labs (`site/gedeeld/three/`) | r160 |
| Oude labs (`site/gedeeld/three-r128/`) | r128 |

- Alles gebruikt WebGL. Voorbeelden met `WebGPURenderer`, `three/webgpu` of `three/tsl` werken hier niet.
- Veel voorbeelden op internet zijn voor een nieuwere versie. `HDRLoader`, `SunLight`, `GPUTimer` en `renderer.setEffects` zitten niet in onze bestanden.
- `scene.environmentIntensity` en `NeutralToneMapping` werken in r170, niet in r160. `compileAsync` werkt in beide, niet in r128.
- `PCFSoftShadowMap` werkt in onze versies. Het advies om die te vervangen, geldt voor nieuwere versies.
- Zoek een functie dus eerst op in het bestand dat de pagina laadt. Verhoog de versie niet als bijzaak; dat is een eigen opdracht.

## 2. Werk in deze volgorde

1. **Ontleed het voorbeeld.** Schrijf per onderdeel op: wat is het, van welk materiaal, hoe groot, wat raakt het, en waar komt het licht vandaan? Kies twee tot vijf kenmerken die de plek herkenbaar maken. Gebruik alleen bronnen die de OMGEVINGSSTANDAARD toestaat.
2. **Zet eerst de vormen goed.** Diepte van ramen, dakranden, stoepranden en kroonvormen. Bekijk ze in één grijze kleur, zonder texturen.
3. **Zet dan het licht goed**, nog steeds in grijs:
   - Zon, schaduwen, hemel en spiegeling gebruiken één zonrichting.
   - Te veel vullicht maakt het beeld vlak. Verlaag dan eerst het hemel- en omgevingslicht.
   - Een lamp die gloeit, verlicht ook zijn omgeving.
4. **Voeg daarna materialen toe.** Kleurtexturen krijgen `SRGBColorSpace`. Texturen voor reliëf en ruwheid niet.
5. **Nabewerking komt als laatste.** Mist, gloed of een kleurfilter mag ontbrekende vorm of verkeerd licht niet verbergen.

## 3. Houd het licht genoeg

Startpunten voor het zwaarste beeld tijdens het rijden. Het zijn vuistregels van een maker van spelskills, zonder onderzoek erachter. Ze zijn een richting, geen vrijgave-eis.

| Meting | Computer | Telefoon |
|---|---|---|
| Tekenopdrachten (`renderer.info.render.calls`) | 300 | 150 |
| Driehoeken (`renderer.info.render.triangles`) | 750.000 | 300.000 |
| Lichten met schaduw | 2 | 1 |
| Schaduwkaart | 2048 | 1024 |
| Pixelverhouding, hoogstens | 2 | 1,5 tot 2 |

Ter vergelijking: op één meetplek in de Mispellaan had het gewone spel 1,43 miljoen driehoeken en de proefstraat 0,72 miljoen (PR #2888).

- Veel dezelfde objecten: `InstancedMesh`. Stilstaande objecten met hetzelfde materiaal: samenvoegen per blok, niet per stad. Anders wordt alles altijd getekend.
- Minder driehoeken helpt niet als het tekenwerk per pixel de rem is. Verlaag als proef de pixelverhouding: wordt het duidelijk sneller, dan zit het in de pixels.
- Doorzichtige vlakken en lichten met schaduw zijn duur. Laat stilstaande schaduw niet elk beeld opnieuw berekenen.
- Hapert alleen het eerste beeld van iets nieuws, bereid het dan tijdens het laden voor met `compileAsync`.
- Ruim geometrie, materialen en texturen op met `dispose()` als niets ze meer gebruikt.

## 4. Meet eerlijk

- Zelfde route, camera, tijdstip, schermmaat en pixelverhouding. Verander één ding tegelijk.
- Noteer naast het gemiddelde ook de 95e percentiel en het traagste beeld. Haperingen verdwijnen in een gemiddelde.
- Lees `renderer.info` na het tekenen. De tellers gelden standaard voor de laatste `render()`, niet voor alle stappen samen.
- Een browser zonder grafische kaart zegt niets over de snelheid op een echt apparaat. Schrijf dan "niet gemeten".
- Kijk ook bewegend, dichtbij, ver weg en in de avond. Eén mooie schermfoto is geen bewijs.

## 5. Als het beeld zwart of fout is

1. Kijk naar fouten in de console en ontbrekende bestanden.
2. Controleer de maat van het canvas, en of er precies één tekenlus loopt.
3. Controleer camera, licht en doorzichtigheid.
4. Zet nabewerking en eigen shaders één voor één uit. In een shader geeft `pow()` met een negatief getal, of delen door nul, soms een zwart beeld.
5. Verandert een shader via `onBeforeCompile`, geef dan ook een eigen `customProgramCacheKey`. Anders kan three.js de verkeerde shader hergebruiken.

## Herkomst

Samengevat in eigen woorden, zonder overgenomen code, uit [threejs-skills](https://github.com/CloudAI-X/threejs-skills), [Threejs Awesome Graphics](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) en [threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) (alle drie MIT, bekeken op 30 december 2026). Installeer deze skills niet: hun code past niet bij onze versies.
