# A4b.2 ronde 3 — Griekenland, Canada en Groenland

31 oktober 2026 · Claude · branch `claude/weerlab-a4b3-overige-regios` (bouwt voort op #299).

## Bekijken

`index.html?proef=landschap&scene=<id>` met `griekenland-zomer`, `griekenland-winter`, `canada-zomer`, `canada-winter` of `groenland`.

| Scène | 1280 | 768 | 390 |
|---|---|---|---|
| Griekenland, zomer | ![](screenshots/griekenland-zomer-1280.webp) | [768](screenshots/griekenland-zomer-768.webp) | [390](screenshots/griekenland-zomer-390.webp) |
| Griekenland, winter | [1280](screenshots/griekenland-winter-1280.webp) | [768](screenshots/griekenland-winter-768.webp) | [390](screenshots/griekenland-winter-390.webp) |
| Canada, zomer | ![](screenshots/canada-zomer-1280.webp) | [768](screenshots/canada-zomer-768.webp) | [390](screenshots/canada-zomer-390.webp) |
| Canada, winter | [1280](screenshots/canada-winter-1280.webp) | [768](screenshots/canada-winter-768.webp) | [390](screenshots/canada-winter-390.webp) |
| Groenland | ![](screenshots/groenland-1280.webp) | [768](screenshots/groenland-768.webp) | [390](screenshots/groenland-390.webp) |

De screenshots van Amazone en Sahara zijn in deze ronde vernieuwd (zie hieronder).

## Wat er bij kwam in de generator

- Zee en strand kunnen nu ook op een hoogteveld (`zee.soort: 'hoogteveld'`, `kust.soort: 'hoogteveld-strand'`). De terreinlaag slaat zeecellen over, zodat de zee in haar eigen laag blijft, net als in het gematigde voorbeeld.
- Plantvormen olijf, cipres en kale berk; sneeuw op takken als optie per plantsoort.
- Bodemdoorsnede: optioneel een zeestrook links en minder korrel (voor ijs).
- **Belichting omgedraaid naar "licht van voren"**. Eerst vielen hellingen naar de kijker toe in de schaduw (plateaurand, bergwand). Dit verbetert ook de Sahara en is de reden dat die screenshots opnieuw zijn gemaakt.
- **Seizoenen** zijn twee scèneprofielen van dezelfde locatie (`geo.seizoen`), met hetzelfde terrein. Ronde 4 maakt daar een knop Zomer/Winter van.

Het gematigde landschap is opnieuw byte-gelijk (21 lagen).

## Inhoudelijke keuzes

**Griekenland (Csa, Argolis).** Golf links, onregelmatige kust met smal strand, kustvlakte met olijfgaarden in rijen en enkele cipressen, heuvels met groenblijvend struikgewas (maquis) en verspreide dennen, kalksteenbergen met lage stekelstruikjes (frygana) en kale rots, bergen aan de overkant van de golf. Een seizoensbeek in het dal: **zomer** droog bed, verdord gras, wolkenloos; **winter** beek met water, groener gras, wolken (*schematisch*). De stuwingsregenkern rekent hier (nog) niet; zie vraag 2 in ARCHITECTUUR.md.

**Canada (Dfc, Noord-Saskatchewan).** Laag, afgerond rotsland van het Canadees Schild met veel meren (getest: 15–60 % van het beeld), boreaal naaldbos (spar overheerst), berken langs de meren, dennen op rotsknoppen. **Zomer:** open meren, groen. **Winter:** sneeuwdek, bevroren meren, sneeuw op de takken, kale berken, lage zon. Sneeuw is getekend; een sneeuwvoorraad wordt niet berekend (staat in `model.ontbreekt`).

**Groenland (EF, binnenland van de ijskap).** Vrijwel vlakke, witte ijskap met sneeuwribbels, geen planten, geen vloeibaar water; aan de horizon rechts enkele rotstoppen (nunatakken). Bodemdoorsnede: firn en ijs, onderaan rots. Afstroming, infiltratie, grondwater en transpiratie zijn *niet van toepassing*. De afbakening zegt dat smeltwater vooral bij de ijsrand ontstaat, honderden kilometers verderop. Dit volgt mijn voorstel uit ARCHITECTUUR.md §6, vraag 3; zonder akkoord van JT zijn er **geen** smeltwatergeulen of rotskust getekend.

**Amazone (aanpassing).** Het kronkelmeer viel achter het bos en leek een ring met een eiland. Het is nu een langgerekt meer in de uiterwaarden (*várzea*), goed zichtbaar.

## Tests

`tests/regio.mjs` heeft nu 9 tests (± 2,8 s). Nieuw: Griekenland (zee links van de kustlijn, bergen landinwaarts, olijven alleen laag op de kustvlakte, geen regenwoud- of naaldbomen, zelfde beekbedding droog in de zomer en nat in de winter), Canada (merenrijk, laag rotsland, naaldbos overheerst, ijs en sneeuw in de winter, sneeuwvoorraad niet berekend), Groenland (geen water en planten, vier processen niet van toepassing, vlak op de locatie, nunatakken aan de horizon), en seizoensparen (zelfde locatie en terrein, ander beeld).

Browser: alle zeven regioscènes op 1280, 768 en 390 px zonder fouten, zonder externe verzoeken en zonder horizontaal scrollen.

## Wat nog niet goed is

- Griekenland: de berghellingen hebben een zichtbare verticale arcering; de olijfgaarden zijn als rijen te herkennen maar klein.
- Winterwolken in Griekenland gebruiken het bestaande stapelwolkbeeld; een grijs winterwolkendek zou beter passen.
- Groenland is bewust leeg. Dat klopt voor de locatie, maar is didactisch weinig spannend; de ijsrand ontbreekt (wacht op JT).
- De pagina rond de scène (bediening, teksten, telefoonuitsneden, procespijlen) volgt in ronde 4.
