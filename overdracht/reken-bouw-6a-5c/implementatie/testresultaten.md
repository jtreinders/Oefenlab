# Testresultaten winkel 6A-5C

27 oktober 2026. Lokale productie-HTML en gegenereerde `.js` op HTTP-localhost.
Node 24.19.0; Playwright 1.57.0; systeem-Chromium 154 en WebKit 26 (build 2227).
Geen repositorydependency of workflow toegevoegd. Alle profielen zijn synthetisch.

## Uitvoering

Een lokale server draait met `python3 -m http.server 8000 --bind 127.0.0.1 --directory site`.
Node-proeven gebruiken `NODE_PATH=/opt/codex/cua_node/lib/node_modules` en,
waar ondersteund, `REKENHUIS_BROWSER=/usr/bin/chromium`. Axe komt uit
`/tmp/6a5c-deps/node_modules/axe-core/axe.min.js` via `AXE_PATH`.

WebKit gebruikt `PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers` en
`SHOP_WEBKIT=1`. Ontbrekende Debian-browserbibliotheken zijn alleen in tijdelijke
werkruimte uitgepakt en aan de lokale WebKit-bundle toegevoegd. De
systeemcachecontrole van Playwright kent deze bibliotheken niet; daarom is voor
deze lokale WebKit-run `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` gebruikt.
De echte browser draait met de daadwerkelijke bibliotheken; er zijn geen
browserasserties overgeslagen. Dit is geen CI- of productieaanpassing.

## Controles

Definitieve ruwe uitvoer staat onder `resultaten/`; alleen afgeronde proeven
worden als geslaagd aangemerkt. De volledige Rekenhuis-modelopdracht is
`node --test bronnen/rekenhuis/tests/*.test.mjs`: tien testmodules, nul fouten,
nul skips. Beschermde model-/opslag-/rendererbestanden zijn bovendien bytegelijk
met de actuele main; de bestaande koopcallback is volledig gelijk gebleven.

De nieuwe `browser-shop.cjs` controleert de volledige ontwerpbaseline, alle
standaardbeelden en artikelen, filtering en details zonder savemutatie,
twee bewuste aankopen met unieke eigen instanties en saldo 25 → 21 → 17,
bezit 0/1/2, toetsenbordfocus, eigen inventaris vanuit voorbeeldkamer en herladen.
Breedtes: 320/375/390/430/759/760/768/1024/1280/1920 px in beide browsers.

Daarna volgen saldo 0, prijs min één en exact prijs; een vastgehouden bestaande
Web Lock met tweede click; quota, stil genegeerde write, write-zonder-readback,
stale save en geheel geblokkeerde opslag; de grens van 1000 eigen instanties;
axe op de hele pagina bij 320/390/760/1280 px, landscape 844×390, korte viewport
390×330 en 200% tekstvergroting. 320 CSS-pixels dekt tevens 400% reflow van een
1280-breed venster. Navigeerbare controls blijven boven de mobiele onderbalk.

`browser-shop-review.cjs` controleert desktop/mobiel en productdetails,
toegankelijke productboom, albumovergang zonder savemutatie, kopen ondanks een
bewust geblokkeerd productbeeld en focus op dezelfde kaart als het saldo na
koop nul is. Werkelijke gebruikte kleurparen geven 6,81:1 (witte kooptekst),
10,55:1 en 8,56:1 (houtkleurige tekst), 7,92:1 (bezit), 6,55:1 (uitgeschakeld)
en 5,48:1 (geselecteerde categorierand). Geen kleur-als-enige-status.

De bestaande `browser.cjs` omvat ook permanente bonus, migraties 1–5,
import/export, meerdere echte tabs, afgesloten tabs vóór/na write, boosters,
aankopen/plaatsen/draaien/opbergen, huisuitbreidingen en verdiepingen, kavels,
sportprojectfasen, alle bestaande visuele proeven en de geïsoleerde 4D-tuin.
`browser-phase5a.cjs` en `browser-phase5b.cjs` testen daadwerkelijke Rekenlab-
reeksen, hervatten, ontvangst, herladen, kopen/plaatsen en veilige afhandeling
van ontbrekende locks, corruptie, quota, blocked/silent/readback en stale tabs.
`browser-phase5c.cjs` dekt leerlinghulp en toetsenbord; `browser-phase5g.cjs`
dekt album, claims, oude saves, tabs en import/export.

De algemene `tools/browsertest.py` is uitgevoerd met Python Playwright 1.47 en
de bestaande Chromium 1134: **97 pagina's in orde**, alleen de twee bekende
mobiele overloopwaarschuwingen van Schakelingenlab. De homepage-B2-proef is
geslaagd, inclusief filters, geschiedenis, toetsenbord, touch en submap.
`browser-navigation.cjs` is in Chromium geslaagd: negen breedtes, alle
bestemmingcombinaties, hulp/focus, reflow, actieve reeks, async vertrek,
invoervormen, koop/ontvangst, teruglinks en opslagfouten.

## Bevindingen en grenzen

De eerste browserrun vond een oude select-selector op desktop, waar nu
categorieknoppen zichtbaar zijn. De bestaande tests zijn aangepast aan de
zichtbare bediening, met behoud van hun financiële/plaatsingsasserties. Ook de
inventarisovergang en prijsklasse hebben nieuwe zichtbare UI-selectors.

De eerste WebKit-winkelrun kon de busy-proef niet vasthouden: een eigen
`navigator.locks.request`-override werd daar niet voor de productieaanroep
gebruikt. Een afzonderlijke diagnose bevestigt dat overschrijven op het
LockManager-prototype de bestaande lock werkelijk vasthoudt (`release: true`,
`aria-busy: true`). Alleen de testdriver is hiervoor aangepast; de productiekoop
of opslag is niet gewijzigd. Eerdere onvolledige runs tellen niet als geslaagd.

#258 had in poging 2 een **rode GitHub Rekenlab-run** door een interne
WebKit-fout bij de algemene teruglink. Zie de overdracht en opgeslagen CI-log.
De mislukte job wordt inmiddels opnieuw uitgevoerd (poging 3, job 122383461568); die loopt nog. Lokale winkelproeven vervangen die CI niet; #258 is niet gemergd. De bestaande
main-run ‘Controle en zip’ 40539232772 op bd5c298 is groen. Er is geen nieuwe
merge en dus geen CI-na-merge in deze opdracht.

Geen fysieke iOS-/Android-/tabletproef, nieuwe Orca/NVDA/VoiceOver-winkelproef,
braille- of leerlingacceptatie. Geen volledige sitebrede WCAG-audit geclaimd.
Het visuele akkoord blijft bij de opdrachtgever. De winkel-PR #263 blijft concept en
wordt niet gemergd; geen handmatige publicatie.

## Definitieve uitslagen

| Opdracht/proef | Uitslag |
| --- | --- |
| `python3 tools/controleer.py` | Groen: 113 HTML, 44 onderdelen |
| `python3 bronnen/rekenhuis/bouw-browser.py --check` | Groen: 39 modules |
| `python3 bronnen/rekenlab/bouw-browser.py --check` | Groen: 50 modules |
| `node --test bronnen/rekenhuis/tests/*.test.mjs` | Groen: 10 modules, 0 failures/skips |
| `browser-phase5a.cjs` | Groen: echte rekenreeksen, transport en opslagfouten |
| `browser-phase5b.cjs` | Groen: kopen/plaatsen, hervatten, blocked/silent/readback en retry |
| `browser-phase5c.cjs` | Groen: leerlinghulp, toetsenbord, docentexport |
| `browser-phase5g.cjs` | Groen: album, claims, migratie, tabs en import/export |
| `browser-navigation.cjs` (Chromium) | Groen: volledige bestaande navigatiematrix |
| `browser-shop.cjs` (Chromium) | Groen: 10 breedtes, alle koop-/opslaggrenzen, axe/reflow |
| `browser-shop.cjs` (WebKit 26) | Groen: dezelfde volledige winkelmatrix |
| `browser-shop-review.cjs` (beide browsers) | Groen: visueel/semantisch, album, beeldfout, focus en contrast |
| `tools/browsertest.py` | Groen: 97 pagina's, twee bekende Schakelingenlab-waarschuwingen |
| `site/ontwerp/tests/homepage-b.cjs` | Groen: volledige homepage-B2-regressie |
| `browser.cjs` (volledige Rekenhuis-suite, definitieve herhaling) | Groen: huis, tuin, bonus, alle bouw-/visuele proeven en opslag |
| `node --test bronnen/rekenlab/tests/model.test.mjs` | Groen: bestaande modelregressie, 0 failures/skips |
