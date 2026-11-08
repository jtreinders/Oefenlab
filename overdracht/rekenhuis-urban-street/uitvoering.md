# Urban & Street — uitvoeringskader

Status 6 november 2026: **ronde 2 en ronde 3 gemerged; geen productiepublicatie**. [Overdracht en voorstel ronde 4](vervolgplanning.md).

Status ronde 3: [PR #351](https://github.com/jtreinders/Oefenlab/pull/351), [ontwerp](ronde-3/ontwerp.md) en [beoordeling](ronde-3/beoordeling.md). Negen losse artikelen, materiaalverfijning en een apart opgeslagen voorbeeldspel. De proef blijft optioneel; geen productiepublicatie. De eindcontroles en mergestatus staan in de actuele beoordeling.

Ronde 2 is gemerged via [PR #347](https://github.com/jtreinders/Oefenlab/pull/347), zie [ronde-2/beoordeling.md](ronde-2/beoordeling.md).

Historische status 4 november 2026: **werkende, technisch herstelde proef; uitsluitend via `?urbanproef=1`**. Actuele resultaten en visuele grenzen staan in [beoordeling.md](beoordeling.md). De onderstaande oorspronkelijke opdracht blijft als kader bewaard.

## Oorspronkelijke nulmeting, 1 november 2026
- `site/wiskunde/rekenhuis/config.mjs` bevat alleen actieve cataloguscollecties `cozy-nature` en `hardcore-gaming`. `urban-street` bestaat **niet** als actieve collectie. De lijst `styles` bevat wel meer historische labels, maar dat zijn geen koopbare Urban-artikelen.
- `visual-resolver.mjs` biedt momenteel de optionele Cozy-proef via `cozy-trial`; Urban moet als apart profiel worden aangesloten.
- `bronnen/rekenhuis/assets/generate-cozy.mjs` is een bron voor transparante isometrische SVG's met vier aanzichten; hergebruik de geometrische principes, niet de Cozy-vormen of kleuren.
- PR #323 is op 1 november gemerged. Werk vanuit actuele main en controleer eventuele gelijktijdige PR's.

## Beeldregie
**Urban & Street is geen tweede gamingcollectie.** Stedelijke materialen zijn leidend: warme baksteen (licht `#da8160`, basis `#ad513c`, schaduw `#693329`), beton (`#c6c5c0`, `#858789`, `#55595e`), staal (`#707b82`, `#39434a`, `#20272c`), warm gerecycled hout (`#d8a36d`, `#9c6744`, `#5f3e2c`). Accentkleuren in okergeel, petrol en koraal; graffiti slechts op beperkte wanddecoratie. Daglicht en echte materiaalstructuur hebben voorrang boven RGB en neon.

Een proefkamer toont metselwerk en voegen, beton met subtiele variatie, stalen raamprofielen, houten vloer, een herkenbare industriële bank, bed, bureau, stoel, kast en decoratie (skateboard, sportposter, vloerkleed). Geen vast totaalbeeld dat plaatsbare objecten vervangt.

## Technische uitvoeringsvolgorde
1. Inventariseer hoe actieve collecties, room styles, winkel, catalogus, saves en renderer samenhangen. Introduceer `urban-street` alleen via bestaande mechanismen, met stabiele nieuwe IDs en expliciet getoetste prijzen. **Geen automatische migratie van bestaande kamers.**
2. Bouw een zelfstandige Urban-generator met vier echte rotaties per object. Respecteer `320×320`, `viewBox="-160 -180 320 320"`, vloeranker `(160,180)` en projectie `(x-y)*40,(x+y)*20-z`. Houd objecten afzonderlijk en transparant.
3. Maak een optionele Urban-proef via `?urbanproef=1`. Zonder parameter blijven Cozy, Hardcore, andere collecties en saves ongewijzigd. Urban-kamerschil moet eigen baksteen/beton/raamprofielen tonen; geen kleurfilter over Cozy.
4. Test plaatsen, draaien, overlap, selecteren, winkel, inventaris, herladen, export/import, mobiele touchbediening en bestaande Rekenlab-koppeling.
5. Lever screenshots op 390/768/1280 px, inclusief vier aanzichten, materiaalclose-ups en oud/nieuw, en een reproduceerbare browsercheck. Leg visuele verschillen met het goedgekeurde originele Rekenhuis-concept vast.

## Besluitgrenzen
Geen ongevraagde wijzigingen aan rekenmotor, economie, beloningen of opslagcontract. Nieuwe Urban-producten en prijzen worden expliciet in de PR verantwoord. Lever de implementatie als **aparte draft PR**; niet mergen vóór beoordeling van echte screenshots. GitHub-app: repository → branch → `overdracht` → `rekenhuis-urban-street`.
