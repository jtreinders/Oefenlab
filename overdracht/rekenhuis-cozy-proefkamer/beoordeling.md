# Cozy & Nature — beoordeling ronde 2, issue #322

Basis: actuele `main` op `da8a0c3` (gemergde PR #321). Eigen branch: `concept/cozy-nature-ronde-2`. Alleen concept ter beeldbeoordeling; de proef blijft optioneel via `site/wiskunde/rekenhuis/index.html?cozyproef=1`. Geen merge of standaardactivering in deze opdracht.

## Wat is uitgevoerd

`generate-cozy.mjs` maakt opnieuw de veertig afzonderlijke binnenaanzichten, nu met gebogen tweekleurige bladeren en nerven, stengels op verschillende hoogten, stofplooien op kussenzijden, hoekspanning, een geplooid dekbed en eikennerf met knoesten. De lage contact- en slagschaduwen volgen de gedraaide vloercontour; het licht blijft linksboven op het scherm. Er wordt geen schaduw meegedraaid als een platte afbeelding. Het manifest bevat revisie, materiaalregels en het buitencontract.

`cozy-shell.mjs` voegt twee kleine vaste planten op de bestaande vensterbank toe, met terracotta potten en afzonderlijke bladeren. De fundering krijgt een lichte voeg en een maatvaste stenen verdeling. Vier nieuwe tuinpadbeelden tonen natuursteen, voegen en randlicht op **de bestaande 1×1-tuintegel**, via dezelfde profielresolver. Geen terras of beplanting wordt als nieuw plaatsbaar terrein voorgesteld. De overige tuinartikelen blijven hun bestaande illustraties gebruiken.

De selectiefout is eerst op ongewijzigde ronde 1 gereproduceerd: een echte muisklik op scènepunt `(300,100)`, in het zichtbare bed, selecteert de wanddecoratie. De algemene meubelomhullende gebruikte ten onrechte de bovenkant van hoek c in plaats van vloerhoek b, waardoor de zichtbare rechterzijde buiten het raakvlak viel. `hit-geometry.mjs` herstelt die contour; wanddecoratie heeft bovendien uitsluitend haar hangende lijstvlak als raakvlak, in beide toegestane rotaties 0 en 3. Plaatsingsgeometrie en footprints zijn niet aangepast. Regressies zitten in de modelset én een echte browsertest.

## Beelden en visueel oordeel

Links staat steeds ronde 1 van `main`, rechts ronde 2; dezelfde camera en fixture. Echte Chromium-beelden, geen conceptbeelden. De [oorspronkelijke goedgekeurde JPG](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg) is visueel geraadpleegd en blijft ongewijzigd.

| Breedte | DPR 1 | DPR 2 |
| --- | --- | --- |
| 390 px | [oud/nieuw](ronde-2/390-dpr1-kamer.png) | [oud/nieuw](ronde-2/390-dpr2-kamer.png) |
| 768 px | [oud/nieuw](ronde-2/768-dpr1-kamer.png) | [oud/nieuw](ronde-2/768-dpr2-kamer.png) |
| 1280 px | [oud/nieuw](ronde-2/1280-dpr1-kamer.png) | [oud/nieuw](ronde-2/1280-dpr2-kamer.png) |

Aanvullend: [lege kamer](ronde-2/390-leeg.png), [tuinaansluiting](ronde-2/1280-tuin.png), [dezelfde klik vóór/na reparatie](ronde-2/1280-selectie.png), [zes meubels in vier werkelijke aanzichten](ronde-2/vier-aanzichten.png).

De planten zijn minder vlak en opgebouwd uit meer afzonderlijke vormen; raamgroen en warm natuursteen sluiten beter op de kamer aan. Materiaaldetail is vooral op tablet/desktop zichtbaar. De kamer blijft een strakke vectorillustratie. De schilderachtige volumevorming, weelderige gevelbegroeiing en landschapskwaliteit van het goedgekeurde concept worden nog niet geëvenaard. Technische tests gelden niet als visueel akkoord.

## Verificatie en beperkingen

- `python3 tools/controleer.py`: geen fouten; twee bestaande waarschuwingen bij Massalab en Meetlab.
- `node --test bronnen/rekenhuis/tests/model.test.mjs`: de bestaande 82 tests geslaagd. De drie aanvullende Cozy-/selectieregressies afzonderlijk geslaagd; ze worden nu ook door de normale modelset geïmporteerd.
- `python3 bronnen/rekenhuis/bouw-browser.py --check`: 41 browsermodules in orde.
- `browser-cozy-round2.py`: oud/nieuw, 390/768/1280 px × DPR 1/2, bed met muis en touch, wanddecoratie met muis en touch in beide toegestane rotaties, toetsenbordselectie, eigen bed in vier rotaties, wanddecoratie opbergen en herladen, standaard- en proefprofiel, Hardcore Gaming; geen browser-/HTTP-fouten of horizontale overflow. [Testlog](ronde-2/testresultaten.txt).
- `browser-cozy.py`: op alle drie breedtes bij DPR 1 én 2 kopen, plaatsen, vier rotaties, verplaatsen, ongeldige overlap afwijzen, opbergen, herladen, export/import, inventaris en terugkeer naar standaard geslaagd. De extra beelden hiervan zijn tijdelijk gehouden; de overdracht bevat tien gerichte bewijsbeelden.
- Neon & Cyber: `styles` registreert de ID, maar `collections`, catalogus en voorbeeldkamers bieden geen actieve Neon-collectie. Browsercontrole bevestigt die afwezigheid; een afzonderlijke regressie controleert dat de proefresolver een Neon-artikel intact laat. Een volledige Neon-kamer kan op deze basis niet worden getest.
- Chromium 129 op Linux; touch is geëmuleerd. Geen fysiek iOS-apparaat of Safari/WebKit getest. Dit blijft een expliciete apparaatbeperking.
- GitHub Actions: de concept-PR wordt volgens het bestaande beleid overgeslagen. De bestaande Rekenhuis-workflow wordt afzonderlijk op deze branch gestart en werkelijk op conclusie gecontroleerd; het definitieve resultaat staat in de PR. `skipped` geldt niet als geslaagd.

Reproduceerbaar: start een server vanuit de actuele `site/` op poort 8099 en een ongewijzigde `main`/`da8a0c3`-checkout op 8100. Draai `browser-cozy-round2.py` met Playwright en Pillow. Voor de bestaande volledige bedieningsroute: `COZY_DPR=1 COZY_OUTPUT=/tmp/cozy-dpr1 .../python bronnen/rekenhuis/tests/browser-cozy.py`, herhaal met DPR 2 en een andere tijdelijke uitvoermap. `REKENHUIS_BROWSER`, `REKENHUIS_URL` en `REKENHUIS_BASELINE` zijn instelbaar.

Voor iOS-navigatie in GitHub: **repository Oefenlab → branch `concept/cozy-nature-ronde-2` → map `overdracht` → map `rekenhuis-cozy-proefkamer` → `beoordeling.md`**. De beelden staan vanaf dezelfde branch in **`overdracht` → `rekenhuis-cozy-proefkamer` → `ronde-2` → bijvoorbeeld `1280-dpr1-kamer.png`**.

Catalogus-IDs, prijzen, footprints, ankers, saves, Rekenlab, beloningen en actieve standaardbeelden zijn niet veranderd. Vooraf gecontroleerd: geen overlappende open Rekenhuis-PR; de overige open concept-PR's #317, #310, #309 en #308 raken andere onderwerpen.

---

# Historische beoordeling ronde 1 (PR #321, inmiddels gemerged)

Concept ter visuele beoordeling, gebaseerd op main `c185ee0` (PR #319). Open `site/wiskunde/rekenhuis/index.html?cozyproef=1` via een lokale webserver. De knop **Vergelijk met huidige vormgeving** verwijdert de parameter. Deze ronde is via PR #321 gemerged; de proef is niet als standaard geactiveerd.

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
