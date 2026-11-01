# Werkende Cozy & Nature-proef

Concept ter visuele beoordeling, gebaseerd op main `c185ee0` (PR #319). Open `site/wiskunde/rekenhuis/index.html?cozyproef=1` via een lokale webserver. De knop **Vergelijk met huidige vormgeving** verwijdert de parameter. Niet gemerged, niet als standaard geactiveerd.

## Onderzoek en uitvoering

Onderzocht: `generate-assets.mjs`, `room-shell.mjs`, `renderer.mjs`, `house-renderer.mjs`, `estate-renderer.mjs`, `visual-resolver.mjs`, catalogus, 4B/4C/4D-proeven en de oorspronkelijke concept-JPG. De bestaande 2:1-projectie, vier geometrische rotaties en gescheiden logische footprints zijn behouden.

De proef levert veertig transparante eigen SVG's: bed, bureau, stoel, bank, kast, plant, lamp, kleed, bijzettafel en wanddecoratie. De afzonderlijke generator is gebaseerd op de bestaande bewerkbare vectorbron. De generator beoordeelt vlakoverlap vóór het sorteren; gesloten achterpanelen dekken bij de twee achteraanzichten de interne planken en bekleding af. Nieuwe bekleding krijgt afgeronde hoeken, volume, biezen en weeflijnen; hout krijgt warmere materiaalvlakken en nerf, boeken meer kleur. Zichtbare houtzijden krijgen hun licht na geometrische rotatie. Geen platte spiegeling of totaalafbeelding.

De kamerschaal krijgt een eiken plankpatroon met kopvoegen en nerven, wandkappen en doorsneden, raamneg en uitstekende vensterbank, plintprofielen, vloercontactschaduw en een stenen funderingsrand. De bestaande deuren en drempels blijven in de canonieke schaal getekend. Buiten sluit de funderingsrand aan op frisser gras binnen de bestaande kavelgeometrie. De tuinengine, tuinobjecten en sportprojecten zijn behouden; dit is nog geen volledige herillustratie van terras en landschap.

Het profiel loopt via de normale beeldresolver, ook voor winkelminiaturen, inventaris, plaatsingspreview, huisoverzicht en de kamers in het landgoed. Er worden geen proefmeubels aan een leerlingensave toegevoegd. De bekende voorbeeldkamer en afzonderlijke bestaande testfixture leveren de ingerichte screenshots. Eigen kamer begint zoals gebruikelijk leeg.

## Vergelijking met de goedgekeurde referentie

Meetlat: [oorspronkelijke conceptafbeelding](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg), in het bijzonder de Cozy-kamer linksonder.

| Criterium | Beoordeling van deze proef |
| --- | --- |
| Kleurkracht | Warmer eiken, verzadigd groen en terracotta komen dichter bij het concept. |
| Architectuur | Dikte, raamdiepte en funderingsrand zijn beter leesbaar dan de oude vlakke schil. |
| Afzonderlijke meubels | Alle tien bestaande typen blijven koopbaar, plaatsbaar en draaibaar. |
| Stof en hout | Meer volume en materiaalverschil; nog steeds een duidelijk grafische vectoruitwerking. |
| Licht | Gerichte lichte en donkere vlakken en contact; geen fysisch berekende slagschaduwen. |
| Beplanting | Herkenbaar groen, maar bladgroepen zijn eenvoudiger dan de schilderachtige referentie. |
| Tuinaansluiting | Werkelijke geometrie blijft intact; fundering en gras helpen, rijk terras/gevelgroen ontbreken nog. |
| Eindkwaliteit | **Nog niet gelijkwaardig aan het oorspronkelijke concept.** Eerst visueel beoordelen; geen automatische uitrol. |

De proef is een werkende eerste materiaal- en constructiestap. Met name organische bladvormen, plooien, zacht gevormde meubelvolumes en plaatselijke slagschaduwen vragen een volgende artistieke ronde als deze richting wordt goedgekeurd. Technisch geslaagde tests zijn geen artistiek akkoord.

## Browserbeelden

Echte Chromium-screenshots van het scènepaneel (gecentreerd om overlap door de vaste mobiele navigatie te voorkomen), DPR 1, op 390, 768 en 1280 pixels. Per breedte staan in `beelden/`: `oud` en `nieuw`, plus `-leeg`, `-tuin` en `-selectie`. De camera en fixture zijn voor oud/nieuw gelijk. `vier-aanzichten.png` toont zes werkelijke spritefamilies naast elkaar in vier rotaties. Geen gegenereerde conceptafbeeldingen als testbewijs.

- [390 oud](beelden/390-oud.png) · [390 nieuw](beelden/390-nieuw.png)
- [768 oud](beelden/768-oud.png) · [768 nieuw](beelden/768-nieuw.png)
- [1280 oud](beelden/1280-oud.png) · [1280 nieuw](beelden/1280-nieuw.png)
- [Tuinaansluiting](beelden/1280-nieuw-tuin.png) · [Selectie](beelden/1280-nieuw-selectie.png) · [Vier aanzichten](beelden/vier-aanzichten.png)

## Validatie en grenzen

`python3 tools/controleer.py`: geen fouten, twee bestaande waarschuwingen bij Massalab/Meetlab. `node --test bronnen/rekenhuis/tests/model.test.mjs`: 82 geslaagd. Browserdistributie gecontroleerd met `bouw-browser.py --check`. Aanvullende profieltest: `node --test bronnen/rekenhuis/tests/cozy.test.mjs`.

De gerichte, expliciet gevraagde browsertest staat in `bronnen/rekenhuis/tests/browser-cozy.py`. Start een server op 8099 vanuit `site/`, installeer Playwright als ontwikkelgereedschap en stel zo nodig `REKENHUIS_BROWSER` in. De test bouwt zijn eigen fixture uit `visualExample()`; gebruikt geen leerlinggegevens. Zie [testresultaten](testresultaten.txt).

Bekend bestaand aandachtspunt: het ruime raakvlak van wanddecoratie kan bij de voorbeeldindeling een muisklik midden op het bed onderscheppen, ook zonder proefparameter. Selectie van het bed is hier met focus + Enter gecontroleerd. De algemene hitgeometrie is binnen deze visuele scope niet gewijzigd. Geen volledige browsermatrix, fysiek touchscreen, DPR 2 of prestatiebenchmark uitgevoerd. De standaardview en Hardcore Gaming worden door de pure profieltest afgeschermd.

Catalogus, prijzen, economie, opslagmodules, Rekenlab, beloningen en overige collecties zijn niet gewijzigd. De proef gebruikt de normale opslag: handelingen in je eigen kamer worden dus werkelijk bewaard. Maak een export voordat je met een bestaande leerlingensave experimenteert.
