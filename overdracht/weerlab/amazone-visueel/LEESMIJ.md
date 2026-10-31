# Amazone — visuele implementatie

Gebouwd vanaf main `57774a6`, volgens beeldregie A4b v2 en implementatiecontract PR #310. Zie ook #304, #306, #308 en #309. Geen merge of publicatie; visuele docentbeoordeling blijft open.

## Zichtbaar veranderd

- `procedureel.mjs`: twee afzonderlijke tropische plantvormen. Ongelijke takgroepen, grillige silhouetten en fijn bladmozaïek vervangen de ronde kroonklonten. Donkere onderkanten en licht van linksboven geven overlap meer diepte. De bestaande tekenvormen blijven beschikbaar voor andere regio's.
- `regioscenes.mjs`: 32 kroonvarianten, 12 reuzenvarianten, grotere maatspreiding en meer uitstekende bomen. Lagere oeverkronen wisselen met verspreide palmen; de opvallend gele bloeikronen zijn gedempt. Bestaande afstandsverkleuring blijft behouden. Minder plaatsingspogingen compenseren de bredere kronen.
- De Solimões behoudt zijn brede meander en zandbanken in binnenbochten. Kleine breedtevariaties maken oevers minder regelmatig. Twee slibkleuren, zachtere rimpels en bestaande lucht-/oeverreflecties geven meer watervariatie. Het donkere uiterwaardmeer blijft herkenbaar.
- `amHoogte`, scènearchitectuur, interface, toegankelijkheidsattributen en modelkoppeling blijven behouden. Geen nieuwe weersinteractie; wolken blijven een aparte schematische laag.
- De publicatiekopieën zijn met `build.py` opnieuw gebouwd. De regiocontrole herkent nu beide nieuwe tropische vormen.

## Beeldproeven en stijlnorm

`voor-*.png` toont de uitgangssituatie; `na-*.png` de implementatie. De bestanden met `landschap` tonen dezelfde scène zonder wolken. Alle drie schermbreedtes zijn opgenomen: 390, 768 en 1280 px. De SVG past binnen de bestaande atlasindeling; de werkelijke beeldbreedte is daardoor kleiner dan de viewport.

| Breedte | Voor | Na | A3.1-stijlnorm |
|---|---|---|---|
| 390 | [voor](voor-landschap-390.png) | [na](na-landschap-390.png) | [referentie](a31-referentie-390.png) |
| 768 | [voor](voor-landschap-768.png) | [na](na-landschap-768.png) | [referentie](a31-referentie-768.png) |
| 1280 | [voor](voor-landschap-1280.png) | [na](na-landschap-1280.png) | [referentie](a31-referentie-1280.png) |

Visuele vergelijking: fijnere vegetatietextuur, onregelmatige kroonranden en minder stip-/bloemkoolpatronen sluiten beter aan op de gedetailleerde A3.1-vegetatie. De Amazone heeft bewust een vlakke horizon en een gesloten tropisch bos. De afstandsverkleuring is sterker dan in het gematigde berglandschap. Geen opvallend raster, schaakbord of alpha-halo waargenomen. Het blijft een procedurele, schematische illustratie; het is geen fotorealistisch of gemeten terrein.

Herkomst: oorspronkelijke Canvas-code in deze PR; transparante sprites en losse landschapslagen worden lokaal gegenereerd. Geen gegenereerde conceptafbeelding, externe beeldbron of nieuwe licentieafhankelijkheid. Historische archieven zijn ongemoeid gelaten.

## Controle

Geslaagd: `scene.mjs` (8), `regio.mjs` (10), `landschap.mjs` (4), `illustratie.mjs` (8), `build.py`, `structure.py`, `git diff --check` en `tools/controleer.py` (geen fouten; twee bestaande meldingen bij Massalab/Meetlab).

Gerichte Chromium-beeldproef met reduced motion op alle drie breedtes: geen scriptfouten of horizontale overflow; wolken via de bestaande laagschakelaar uitgezet. A3.1 op dezelfde breedtes gerenderd vanaf baseline én implementatie: screenshots bytegelijk. De overige regionale profielen en hun bestaande tekenvormen zijn niet gewijzigd. Geen volledige Weerlab-browsermatrix uitgevoerd; die blijft nodig voor definitieve integratie/publicatieacceptatie.

Reproduceren: serveer `site/` lokaal en voer `python3 overdracht/weerlab/amazone-visueel/beeldproeven.py na http://localhost:8000` uit. Voorbeelden zijn gemaakt met systeem-Chromium, viewporthoogte 1000 en device scale 1.
