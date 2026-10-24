# Homepage B2 — actuele status en acceptatie

Peildatum: 24 oktober 2026. Dit document actualiseert de historische implementatielijst zonder eerdere testbewijzen te overschrijven.

## Uitgevoerd op main

- Homepage B met zelfstandig Rekenen, onderwerpkaarten, zoeken en niveaufilter; bestaande routes en catalogus blijven leidend.
- PR #163: zichtbare vak- en type-dropdowns verwijderd, vaktegels blijven navigatie; niveauhulp inklapbaar.
- PR #164 en #166: kleurfamilies en visuele proef als documentatie, **niet** doorgevoerd in productie-CSS.
- PR #165: voorleeshulp als toekomstig werkpunt, geen implementatie.
- PR #167: duidelijkere actieve vaktegel met vinkje en verbeterd bedieningsdoel.
- PR #168: expliciete toegankelijke namen voor vaktegel-links.

## Open acceptatiepunten

1. Actuele B2-homepage in echte iPhone Safari en Android testen (320, 375, 390, 414, 430 px, tablet en desktop; portrait/landscape; zoom).
2. Toetsenbord: tabvolgorde, zichtbare focus, vakselectie, reset, zoekveld en resultaatfocus; browser terug/vooruit.
3. VoiceOver/NVDA: vaknaam, linkdoel, huidige selectie via aria-current, resultatenmelding en focusverplaatsing; geen dubbelzinnige status.
4. Kleurenfamilies: volledige visuele beoordeling, tekstcontrast en selectieherkenning. Verwantschap tussen Rekenen en Natuurwetenschappen is toegestaan.
5. Automatische regressietests op actuele main en publicatieworkflow; overgeslagen checks gelden niet als geslaagde tests.
6. Na publicatie live controleren of hosting werkelijk de nieuwe homepage/CSS/JS serveert; GitHub-merge is geen publicatiebewijs.

## Vrijgave

Kleine, onafhankelijke verbeteringen mogen via aparte PR na codecontrole worden gemerged. Grootschalige kleurmigratie of wijziging van bestaande labs pas na goedkeuring van het complete ontwerp. Voorleeshulp blijft geparkeerd.
