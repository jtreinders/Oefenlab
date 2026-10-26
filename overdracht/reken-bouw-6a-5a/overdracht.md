# Reken & Bouw — fase 6A-5A

Zelfstandige branch `codex/reken-bouw-6a-5a`, vanaf actuele main `c8b4c5c`. [Concept-PR #223](https://github.com/jtreinders/Oefenlab/pull/223).
Scope door de eigenaar goedgekeurd in de opdracht. Geen handmatige publicatie.

## Gedrag en bestanden

- `site/rekenen/start/index.html`: gezamenlijke startpagina met Start rekenen, Naar mijn huis, korte eerste introductie en steeds beschikbare volledige uitleg. Geen modaal venster bij binnenkomst; introductie staat in de pagina.
- `start.css`: rustige lichte vormgeving, grote keuzes, zichtbare focus en mobiele indeling. Gedeelde kleurvariabelen en lokale lettertypen blijven leidend. Geen animatie.
- `huis.svg`: lokale isometrische bouwillustratie met houten vloer, meubels, tuin, natuurlijke kleuren en zachte schaduw. Geen externe beelden of netwerkafhankelijkheid.
- `start.js`: uitsluitend introductievoorkeur `rekenbouw_intro_v1`, met try/catch. Eerste weergave onthouden; uitleg blijft bereikbaar en opent ook via `#uitleg`. Bij geblokkeerde opslag verschijnt de korte introductie opnieuw. Geen toegang tot spelopslag of nieuwe beloningslogica.
- `site/homepage.js`: alleen de tegel Rekenen opent voortaan de startpagina. De andere vakfilters blijven werken; bestaande rekenen-hashroutes blijven bestaan.
- `site/onderdelen.js`: alleen de bestaande Rekenhuis-kaartbestemming verwijst naar deze startpagina. Geen catalogusitems verwijderd of toegevoegd.
- Deze overdrachtsmap: testscript, schermafbeeldingen en resultaten.

Beide directe spel-URL's, de 42 vaardigheden, historische sessies, hints, adaptatie, antwoordcontrole, economie, opslag, winkel en bouwen zijn ongewijzigd. De startpagina gebruikt gewone links naar de bestaande indexpagina's. Geen bron- of browsermodule van een spel gewijzigd. Gedeelde spelennavigatie en restyling van winkel en huis vallen buiten deze PR.

## Samenloop

Alle open PR's gecontroleerd op bestandslijsten en relevante beschrijvingen, opnieuw vóór oplevering:

- #222 (tijdens uitvoering geopend): uitsluitend ontwerpdocument voor basisprocenten, geen runtimewijziging of overlap. Bestaande 42 doelen blijven behouden.
- #220: alleen hercontrole en documentatie van 42 vaardigheden. Geen afhankelijkheid of bestandsoverlap; eigen overdracht blijft apart.
- #191: acceptatiepakket voor 40 vaardigheden / generator 2.4.0. Niet aanpassen, niet als acceptatiebewijs voor 42 gebruiken. Deze pagina wijzigt geen versie of engine.
- #207: voegt een Enzymen-kaart toe in `site/onderdelen.js`; patch gelezen. Ons enige catalogusverschil is het bestaande Rekenhuis-pad. Beide wijzigingen kunnen naast elkaar blijven.
- #162: uitsluitend homepage-B2-ontwerpdocument, geen productcode. Geen afhankelijkheid.
- Overige open PR's raken geen Rekenlab, Rekenhuis of gedeelde homepage-/navigatiebestanden.

Geen parallelle branch gewijzigd, gemergd of overschreven. Geen berichten naar andere ontwikkelaars verstuurd. Afstemming bestaat uit actuele branch-/diffcontrole en bovenstaande expliciete integratiegrenzen.

## Testen en beperkingen

Zie `testresultaten.txt`. `browsertest.py` is de reproduceerbare specifieke paginatest (lokale server op poort 8000, Python Playwright en `/usr/bin/chromium`). Schermafbeeldingen zijn synthetisch en bevatten geen leerlinggegevens.

Geen fysieke telefoon, schermlezer, leerlingproef of live-publicatie getest. Een automatische toegankelijkheidsscan en toetsenbordproef zijn geen volledige handmatige WCAG-audit. Introductievoorkeur geldt per browser/apparaat en kan door wissen van browseropslag verdwijnen. Dit raakt de bestaande spelopslag niet.

## Open punt voor vrijgave

De verplichte homepage-B2-test eist nog het oude filtergedrag voor de Rekenen-tegel. Gerichte aanpassing van `site/ontwerp/tests/homepage-b.cjs` valt buiten de expliciet toegestane bestanden; daarvoor is toestemming gevraagd. Geen bestaande test aangepast, overgeslagen of uitgezet. PR blijft concept en wordt niet gemergd zolang deze tegenstelling niet is opgelost.
