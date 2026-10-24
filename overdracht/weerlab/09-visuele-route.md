# 9. Visuele route — naar de kwaliteit van de referentie

Vastgesteld als plan op 24 oktober 2026. Doel van JT: toewerken naar het concept en de visuele kwaliteit van [het referentiebeeld](referentie/chatgpt-visueel-ontwerp-2.jpg). Nog geen akkoord om te bouwen: elke stap volgt het goedkeuringsproces uit [ONTWIKKELAFSPRAKEN](../ONTWIKKELAFSPRAKEN.md).

## Uitgangspunten

- **Rijk, niet fotorealistisch.** Zachte verlopen, licht en schaduw, gesteentelagen, bossen, sneeuw, nevel, golven. Fotorealisme maakt labels en pijlen op het digibord slechter leesbaar.
- **Alles zelf getekend in code.** Terrein, wolk, regen en sneeuwgrens komen uit de rekenkern (zie [deel 8](08-visuele-referentie.md), besluit B9). Geen vaste achtergrondafbeelding onder het terrein en geen gegenereerde beelden van buiten (rechten, consistentie).
- **De inhoudelijke fouten van de referentie niet overnemen:** neerslag en smeltwater omhoog, regen boven zee in plaats van tegen de berg, ander landschap bij aflandige wind, Sahara als voorbeeld van een regenschaduw.
- **Bijstelling B5:** een **3D-blok** (de doorsnede naar achteren doorgetrokken, zoals paneel 4 van de referentie) past wél bij het model: er stroomt geen lucht om de berg heen. Een vrij 3D-landschap blijft uitgesteld.

## Stappen

| Stap | Wat | Resultaat voor JT |
|---|---|---|
| 1 | **Drie stijlproeven** van dezelfde situatie (berg 2500 m, wind van zee): A verfijnde SVG-illustratie; B geschilderde Canvas-stijl met lichtval en textuur uit het hoogteprofiel; C 3D-blok in three.js | Naast elkaar bekijken op digibord en telefoon, één kiezen. Verwachting: B voor 2D, C als tweede weergave |
| 2 | **Beeldtaal** vastleggen in `overdracht/weerlab/stijlgids.md`: palet, lichtrichting (zon linksboven), lijndiktes, pijlstijl per proces (blauw water, groen planten, oranje energie), symbolen wolk/regen/sneeuw, labelkaartjes | Stijlgids goedkeuren |
| 3 | **Bouwstenen** in code: 3–4 boomsoorten, wolken, golven, rivier, sneeuw, gesteentelagen, huisjes, akkers. Ze worden op het berekende terrein gezet | Overzichtspagina met alle bouwstenen |
| 4 | **Decorlaag** rijker: lucht met zon, verre bergketens, nevel, horizon. Rekent niet mee | Schermafbeeldingen |
| 5 | **Landschap opnieuw tekenen** in de gekozen stijl. Rekenkern, teksten en tests blijven gelijk. Prestatiegrens op een oudere telefoon | Werkende app op branch, voor/na-beelden |
| 6 | **Lagen en labels** zoals in de referentie: lagenpaneel met iconen, labels met pijl, rustig startbeeld | Idem |
| 7 | **Bediening rechts, inklapbaar**; landschap ± 75 % breed. Tabbladen blijven Uitleg · Oefenen · Vrij proberen. Op een telefoon bediening onder het beeld | Idem |
| 8 | **Vloeiende zoom** landschap → wateroppervlak → moleculen (rij 3 van de referentie) | = fase 3 |
| 9 | **Vergelijken** naast elkaar met staafjes per stroom, elk met soort waarde (berekend/schematisch) | = fase 4 |
| 10 | **3D-blok** als tweede weergave, daarna **wereldkaart** met vier gebieden | = fase 5 |

Doorlopend: schermafbeeldingen per stap, leesbaarheid op het digibord bij daglicht, contrast van labels (≥ 4,5:1), snelheid op telefoon, de bestaande model- en browsertests.

## Plaats in het fasenplan

| Fase | Inhoud |
|---|---|
| 2b (nieuw) | Stap 1–7: visuele kwaliteit op de inhoud die er nu is |
| 3 | Moleculaire zoom (stap 8) en niveau Gevorderd |
| 4 | Oefenen, Verdieping, vergelijken (stap 9) |
| 5 | 3D-blok en wereldkaart (stap 10) |

Visuele kwaliteit vóór de zoom: zoom en vergelijken bouwen voort op de beeldtaal, dan hoeft niets twee keer.

## Technische aandachtspunten

- Canvas (stijl B) is niet vanzelf toegankelijk. Klikbare onderdelen blijven daarom knoppen in de lijst onder het beeld, en er komt een onzichtbare SVG- of knoppenlaag boven het canvas met namen en focus.
- Textuur en lichtval berekenen uit het hoogteprofiel kost rekenwerk: alleen opnieuw tekenen als berg of wind verandert, niet elk frame. Bewegende pijlen in een aparte laag.
- 3D-blok: `gedeeld/ruimte-viewer.js` en three.js 0.160, volgens de [3D-standaard](../herstel-3d/ONTWERPSTANDAARD.md). WebGL-uitval valt terug op 2D.
- Kaartplaatje (`site/img/weerlab.jpg`) na stap 5 opnieuw maken met `bronnen/weerlab/tests/card.py`.
