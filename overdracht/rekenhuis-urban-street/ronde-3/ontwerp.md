# Urban & Street — ronde 3, ontwerpbesluiten

Basis: actuele main `a73059c`, merge van ronde 2 [PR #347](https://github.com/jtreinders/Oefenlab/pull/347). Mergecommit en relevante bestanden gecontroleerd: gelijk aan de lokaal geaccepteerde head `c64d298`. Beide vereiste workflows geslaagd: [algemene controle](https://github.com/jtreinders/Oefenlab/actions/runs/42124872769), [Rekenhuis](https://github.com/jtreinders/Oefenlab/actions/runs/42124872741). Browserjobs zijn bij PR's overgeslagen; lokale browserbewijzen staan in ronde 2. Geen publicatie uitgevoerd.

## Decoratie

| Artikel | ID | Prijs | Maat | Laag / rotaties |
|---|---|---:|---|---|
| Street-skateboard | `urban-skateboard` | 7 | 1×1 | furniture; 0, 1, 2, 3 |
| Sportposter | `urban-sport-poster` | 10 | 2×1 | wall; 0 en 3 |
| Industriële vloerlamp | `urban-floor-lamp` | 11 | 1×1 | furniture; 0, 1, 2, 3 |

Het skateboard ligt op de vloer. Dit ondersteunt vier echte rotaties zonder nieuwe plaatsingsregels. Het gebruikt de meubellaag: een los skateboard is geen vloerkleed en mag geen andere meubels op dezelfde tegel hebben. De maat is bewust conservatief; het houten deck is korter dan de lengte van het bed. Donkere grip, staal, vier crèmekleurige wielen, beperkte petrol-/oker-/koraalprint en kleine slijtstrepen geven een jongerenkamerkarakter. Geen merk- of clubbeeld.

De poster volgt het bestaande wandcontract en raakvlak van de twee bestaande wandlijsten: noordwand bij rotatie 0, westwand bij rotatie 3. Vier SVG's worden reproduceerbaar gemaakt; de twee achteraanzichten zijn geen toegestane plaatsing. Alleen dit nieuwe artikel gebruikt daarnaast `avoidWindows`: op de westwand blijft de bestaande raamopening vrij. De bestaande wandartikelen behouden hun regels en geldigheid. Voor wisselen van wand wordt de poster opgeborgen, gedraaid en opnieuw geplaatst; de interface legt dit uit. De raamvoorwaarde is gedeeld met de renderer via `hasWestWindow`. De poster toont een eigen grafische basketbalillustratie in een donker metalen frame. Geen nieuwe muur- of opslagarchitectuur.

De lamp gebruikt het bestaande lichtprofiel (`animation.kind=light`), de aan/uitknop, warm-up, pauze en reduced motion. De kap en warme lichtbron zitten in de illustratie; het bestaande lichteffect blijft buiten het raakvlak en heeft geen nieuwe animatielus. Er komt geen aparte verlichtingstechniek voor één artikel.

Prijzen sluiten aan bij de bestaande proef: 7 voor kleine decoratie, 10 voor een ingelijste poster en 11 voor een stalen lamp. De zes bestaande Urban-prijzen blijven gelijk. Geen nieuwe albumset, bonus, beloningsrecht of opslagversie.

De collectie krijgt deze ronde drie decoraties. Extra basketbalstandaard en plant zijn optioneel en worden nu niet toegevoegd: eerst negen duidelijk verschillende artikelen en materiaal-/lichtkwaliteit afronden.

## Illustratiecontract en referenties

Alle objecten blijven losse transparante SVG's van 320×320, vloeranker (160,180), projectie `(x-y)*40,(x+y)*20-z`. Bron: `bronnen/rekenhuis/assets/generate-urban.mjs`, inclusief `--check`. Geen samengestelde kamerafbeelding als spelasset.

Visuele richting: [goedgekeurd concept](../../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg), [Urban-referentiekaart](../../../bronnen/rekenhuis/visueel/urban-street-referentiekaart.svg), [ronde 2](../ronde-2/beoordeling.md) en de oudere beelden in `../screenshots/`. De schilderachtige conceptkwaliteit blijft een kritische vergelijkingsmaat, geen automatisch behaalde claim.

## Materialen en daglicht

Voor deze fase is main opnieuw opgehaald: `0df19ab` (#346, Weerlab) raakt geen Rekenhuis-bestanden en is zonder conflict opgenomen.

- `room-shell.mjs`: bakstenen krijgen vijf nabije tinten, dunne donkere randen/voegen en plaatselijke lichte slijtstrepen. Beton gebruikt een klein herbruikbaar SVG-patroon met rustige gietnaden. Alles blijft geclipt op afzonderlijke massieve wandsegmenten, vóór glas en deurafwerking. Raamkader en vensterbank geven meer diepte; geen voegen over openingen.
- `urban-shell.mjs`: kleine plankkleurverschillen en lokale nerfstrepen, plus een zachte, uitvloeiende daglichtvorm vanuit het bestaande raam. Alles blijft binnen de vloerclip, onder meubels en met `pointer-events="none"`.
- `generate-urban.mjs`: nerf en kleine knopen op lokale houten vlakken, fijne weeflijnen/naden in stof en een korte stalen reflectierand. Deze details roteren in dezelfde projectie. Kastboeken krijgen nu eigen gekleurde ruggen. Skateboard- en lampschaduw sluiten aan op het deck/de ronde voet, niet op een groot vierkant.

Geen SVG-filters, nieuwe animatielus, externe beelden of rastertotaalkamer. De bestaande Cozy/Gaming-vlakken en artikelen zijn onaangeraakt; de schilverfijning is expliciet Urban-proefgebonden.

## Volledige voorbeeldkamer

De actieve voorbeeldcollecties en opslagvalidatie blijven uitsluitend Cozy/Gaming kennen. Een derde actieve voorbeeldcollectie toevoegen zou het bestaande opslagcontract verbreden. Daarom gebruikt de optionele inrichting het al bestaande voorbeeldtuinpatroon: `urban-review.mjs`, `?urbanproef=1&urbanvoorbeeld=1`, eigen opslagsleutel `rekenhuis_urban_voorbeeld_v1`. De gewone sleutel wordt door deze loader niet gelezen of overschreven. Het extra veld zonder `urbanproef=1` activeert niets.

`urbanLayout` bevat negen los gekochte en geplaatste artikelen in de bestaande 6×6-kamer. Het aparte testspel verdient zes reguliere modelbeloningen; geen wijziging in echte beloningen of gratis muntfunctie. Er is ruimte om extra meubels te kopen. Bestaande Cozy/Gaming-voorbeelden worden niet gewijzigd. De interface noemt het aparte voorbeeldspel en biedt een teruglink naar de eigen kamer.

Bed linksachter, bureau links met stoel ervoor, kast rechtsachter, bank vooraan, kleed ertussen, poster aan de noordwand, skateboard linksvoor en lamp rechts. De poster is na beeldbeoordeling één tegel naar links verplaatst zodat de kast de balillustratie vrijlaat. Alle negen plaatsingen zijn afzonderlijk met `fits` getoetst. Aparte model- en browsertests controleren dat normale voortgang bytegelijk blijft bij proefaankopen, draaien/opbergen, herladen en terugkeer.
