# Testresultaten boomkandidaat 4C

27 oktober 2026 uitgevoerd; 28 oktober afgerond en gecontroleerd. Lokaal op HTTP, systeem-Chromium via Playwright (`NODE_PATH=/opt/codex/cua_node/lib/node_modules`, `REKENHUIS_BROWSER=/usr/bin/chromium`). De screenshots testen productie-HTML met gegenereerde `.js`; geen dev-server of bundler.

## Afgerond

| Controle | Resultaat / bewijs |
| --- | --- |
| `node --test bronnen/rekenhuis/tests/*.test.mjs` | Alle tien testmodules geslaagd; 0 fouten, 0 skips. [Ruwe uitvoer](resultaten/model.txt) |
| `python3 tools/controleer.py` | Alles in orde: 114 HTML-bestanden, 45 onderdelen in negen vakken. [Uitvoer](resultaten/controle.txt) |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | 39 browsermodules in orde. [Uitvoer](resultaten/browserbouw.txt) |
| `browser-tree-candidate-flow.cjs` | Kandidaat: kopen, plaatsen, vier rotaties, touch-/muisslepen, ongeldige overlap, opbergen/terugplaatsen, toetsenbord, herladen, echte bestandsexport/import, terug naar standaard met dezelfde save; 390/768/1280 px. Extra kavel: kandidaatbeeld met hetzelfde hitgebied, historische proef blijft beperkt tot starttuin. [Uitvoer](resultaten/kandidaat-bediening.txt) |
| `browser-tree-candidate.cjs` | Screenshots op 390/1280 px: standaard/kandidaat in winkel, detail, inventaris, lege en ingerichte tuin, vier aanzichten, geen horizontale paginaoverloop. Bewuste aankoop verlaagt saldo exact 80 en voegt één instantie toe. Vergelijkingspagina wijzigt save niet. Geen pageerrors, 404 of externe verzoeken. [Uitvoer](resultaten/kandidaat-browser.txt) |
| `browser-shop-review.cjs` | Bestaande winkelproef groen: desktop/mobiel, overzicht/details, toegankelijke namen, album/saldo, beeldfout, focus bij exact saldo en contrast. [Uitvoer](resultaten/browser-shop-review.txt) |
| Bytebehoud | Catalogus, prijzen, opslag, kooplogica, plaatsing, beide renderers, vier bestaande WebP's, manifest en beeldankers bytegelijk aan de integratiebasis. [Hashes en vergelijking](resultaten/behoud.json) |
| `git diff --check` | Geslaagd |

## Aanvullende regressies

| Controle | Resultaat / bewijs |
| --- | --- |
| `browser-phase5b.cjs` | Groen: onafhankelijke echte rekenroutes, hervatten, belonen, kopen/plaatsen/herladen en opslagfouten inclusief readback. [Uitvoer](resultaten/browser-phase5b.txt) |
| `browser-phase5c.cjs` | Groen op 390/768/1280: leerlinghulp, toetsenbord plaatsen/draaien/opbergen, herladen, docentlijst en export, ook met geblokkeerde opslag. [Uitvoer](resultaten/browser-phase5c.txt) |
| `browser-phase5g.cjs` | Groen op 390/768/1280: album, migratie, import/export, meerdere tabs en herladen. [Uitvoer](resultaten/browser-phase5g.txt) |
| `browser.cjs` | Volledig groen: fase 1–4D, permanente bonus, oude saves, huis/tuin, touch/muis, camera/pinch, aankopen, plaatsen/draaien/slepen/opbergen, opslagfouten, tabs, export/import, historische boomproef en vergelijking. 4D ook op 375/430 px. Geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken. [Uitvoer](resultaten/browser.txt) |
| `browser-phase5a.cjs` | Groen: echte reeksen 0/5/10 correct op 390/768/1280, hints/hervatten, ontvangst, JSON-import, beheersingsbonus, afgebroken reeks, quota/locks/corruptie, stale tabs, transport en twee ontvangers zonder dubbele betaling. Fout MIME voor .mjs bewust actief; productie-.js werkt. [Uitvoer](resultaten/browser-phase5a.txt) |

Bij eindcontrole is de branch bijgewerkt naar main `e4c6416`, inclusief de inmiddels gemergde winkel #263. De laatst toegevoegde main-bestanden zijn zelfstandige Rekenlab-bronnen; de geteste Rekenhuis-productcode is bij deze merge ongewijzigd gebleven. Repositorycontrole en browserbouw zijn daarna opnieuw gecontroleerd.

## Herhalen

Start vanuit de repositoryroot een lokale server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Voer de gerichte proeven uit met bovenstaande `NODE_PATH` en `REKENHUIS_BROWSER`:

```sh
node bronnen/rekenhuis/tests/browser-tree-candidate.cjs
node bronnen/rekenhuis/tests/browser-tree-candidate-flow.cjs
node bronnen/rekenhuis/tests/browser.cjs
```

De screenshotproef schrijft uitsluitend synthetische profielen in geïsoleerde browsercontexten. Voor de zelfstandige bestaande proeven: `node bronnen/rekenhuis/tests/browser-phase5a.cjs` (ook 5b, 5c, 5g). Deze starten zelf een HTTP-server. `browser-shop-review.cjs` gebruikt de lokale server; zet `SHOP_OUTPUT` op een tijdelijke map om de historische winkelfoto's niet te vervangen.

## Grenzen

Browservensters/touchemulatie zijn geen fysieke telefoon/tablet. Geen Safari/Firefox, schermlezer of echte leerlingproef in deze ronde. Geen nieuwe prestatiebenchmark; de vier assets en hun geheugenkosten zijn ongewijzigd. Geen handmatige publicatie of merge. GitHub-CI wordt niet als groen geclaimd op basis van deze lokale tests; de PR blijft concept voor visuele goedkeuring en bouwt op de inmiddels gemergde winkel #263.

Tijdens het maken van de nieuwe screenshotproef zijn testbedieningsfouten hersteld: wachten op de eerste scène, de zichtbare inventarisovergang van de winkel gebruiken, het bestaande binnenfilter behouden en op desktop de categorieknoppen gebruiken. De kandidaat gebruikt dezelfde opslag als normaal en krijgt bij terugkeer geen proefopslagwaarschuwing; de historische proef behoudt die bestaande waarschuwing. De definitieve gerichte runs zijn daarna volledig groen. Er zijn hiervoor geen winkelbedieningen of spelregels veranderd.
