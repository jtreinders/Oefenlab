# Reken & Bouw — fase 6A-5A

Zelfstandige branch `codex/reken-bouw-6a-5a`, vanaf actuele main `c8b4c5c`. [Gemergde PR #223](https://github.com/jtreinders/Oefenlab/pull/223).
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

## Afgerond en status gecontroleerd op 27 oktober 2026

PR #223 is op 26 oktober 2026 om 18:14:34 UTC gemergd als `302d71b5fbe290daf41c30861a48ceff63a86d1f`. De aanvankelijke homepage-CI-blokkade is inmiddels opgelost: met toestemming is `site/ontwerp/tests/homepage-b.cjs` gericht aangepast aan de nieuwe navigatie. Op de definitieve PR-run [40375650732](https://github.com/jtreinders/Oefenlab/actions/runs/40375650732) zijn `controle` en `homepage_b2` geslaagd. De eerdere blokkade in `testresultaten.txt` is historische context, geen actuele vrijgaveblokkade.

Bij deze statuscontrole is actuele main `bd5c2987e43ac874d4b6d0f485b2e17cb1a7b03f` gelezen. De laatste main-run [40539232772](https://github.com/jtreinders/Oefenlab/actions/runs/40539232772) is geslaagd. De startpagina en haar twee spelbestemmingen zijn behouden. De latere gedeelde navigatie is via afzonderlijke PR's verwerkt; die vervolgcode wordt door deze documentatiecorrectie niet gewijzigd.

De bijgewerkte beschrijving van #223 bevat de definitieve hercontrole: homepage 44/44 testgroepen, algemene sitebrowsercontrole 96 pagina's, Rekenlab-/Rekenhuis-regressies en startcontrole op 390/768/1280 px geslaagd. Dat zijn bestaande vastgelegde resultaten, geen nieuwe lokale testruns van deze statuscontrole.

Open vervolgwerk staat los van fase 6A-5A: #258 bevat de schermlezercorrectie van de gedeelde navigatie. Tijdens deze controle zijn daar `controle`, `homepage_b2` en `rekenhuis` groen; `rekenlab` loopt nog. #246 betreft de afzonderlijke integratie naar 47 doelen; #248 bevat zelfstandige procentgeneratoren. Deze branches zijn niet gewijzigd of gemergd. De actuele main behoudt de bestaande 42 actieve vaardigheden.

Een nieuwe aanvullende browserproef kon niet worden gestart: automatische goedkeuringscontrole kon door een gebruikslimiet niet worden voltooid. Niet als geslaagde test geteld; geen omweg gebruikt. Geen handmatige publicatie gestart.
