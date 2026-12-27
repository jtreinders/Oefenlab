# Bronnen: Vergelijkingen oplossen

De pagina's in `site/wiskunde/vergelijkingen/` worden gebouwd uit deze bestanden. Pas niet de html aan, maar de bronnen, en bouw opnieuw.

**Uitzondering:** `balansmethode.html` is met de hand gemaakt en wordt niet gebouwd. Het exemplaar hier is gelijk aan dat in `site/`. Wijzigingen doe je direct in dat bestand.

## Wat is wat

| Bestand | Inhoud |
|---|---|
| lib.js | Motor: breuken (Q), invoer lezen, stappen-oefenmotor (initPage, mountStep, `window.__solve` voor tests), niveau en navigatie, Player/Script/TermBoard/HaakAnim (animaties), InvulMachine |
| graph.js | Grafieken, tabel-, plot- en inklemstappen |
| gen.js | Sommen- en verhaaltjesgenerator |
| balpage.js | Gemeenschappelijke opbouw van de balanslessen (iframe naar balansmethode.html) |
| p1.js … p7.js, pg.js, pk.js, pl.js | Script per pagina. Elke stap van een voorbeeld heeft een vaste ID in `hid` |
| uitleghulp.js | Teksten en animaties van de hulpknoppen in Uitleg. Het vak per stuk uitleg staat als `H('id')` in build2.py. Zie `bronnen/uitleghulp/README.md` |
| base.css, extra.css | Opmaak |
| fonts.css | Atkinson Hyperlegible als base64 |
| index.tpl | Overzichtspagina in labopmaak (`gedeeld/lab.css`): tabbladen Oefenen (leerpad) · Vrij proberen (balans in een iframe) · Uitleg (kern per onderdeel) |
| hub.css | Aanvullende opmaak voor de overzichtspagina |
| build.py | Oude build. Wordt nog gebruikt omdat build2.py er de paginateksten uit leest |
| build2.py | De echte build |
| tests/ | Playwright-tests die tijdens het maken zijn gebruikt. De paden erin wijzen naar de oude werkmap; pas ze aan |

## Opnieuw bouwen

De vaste paden uit de oude werkomgeving zijn vervangen. Vanuit elke werkmap:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 /workspace/Oefenlab/bronnen/vergelijkingen/build2.py /tmp/vergelijkingen-bouw
```

Zonder uitvoerargument schrijft de build naar `out/` naast de bronnen. Het
script leest de paginateksten uit `build.py`; voer die oude build niet apart uit.
`balansmethode.html` is de handgeschreven bron die door de build wordt meegenomen.

`site_integratie.py` past uitsluitend de site-aansluiting toe: gedeelde lokale
fonts/CSS, wiskunde-vakkenmerk, lichte weergave, juiste teruglink en een duidelijke
naam voor de link naar het overzicht van deze reeks. De lesinhoud en
localStorage-sleutels blijven behouden. Vergelijk de uitvoer voordat je hem naar
`site/wiskunde/vergelijkingen/` kopieert.

De nieuwe DOM-controle heeft geen Chromium nodig:

```sh
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/vergelijkingen/tests/zonder-browser.cjs
```

Installeer daarvoor jsdom 30.1.2 buiten de checkout. De overige testscripts zijn
historische Playwright-tests en bevatten nog paden uit de oude werkmap.

**Controle van de geïntegreerde build (25-11-2026, #747):** alle twaalf gebouwde HTML-bestanden zijn weer byte voor byte gelijk aan die in `site/wiskunde/vergelijkingen/`. Tussen 16-10 en 25-11 waren drie dingen alleen in `site/` veranderd. Die staan nu in de bron:
- het script van de onderwijsvisie staat als laatste in de head;
- `index.html` heeft een canonical-link en de knop *Zo leer je dit*;
- de canonical-link van `lijnen.html` staat direct onder de titel.

`info.html` wordt niet gebouwd: die pagina is met de hand gemaakt.

Controleer zonder iets te schrijven:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 bronnen/vergelijkingen/build2.py --check
```

Wijzig je iets direct in `site/wiskunde/vergelijkingen/`? Zet het dan ook in de bron. Anders faalt deze controle.

## Zelf tekenen (fase 2)

`graph.js` bevat naast de begeleide stappen ook `ownTableStep`, `drawLineStep`, `checkDrawnLine` en `drawResultAfter`. `pg.js` en `pl.js` bieden daarvoor het aparte onderdeel `zelf`. Bestaande onderdelen en voortgangs-ID’s blijven behouden. Testcommando’s en benodigdheden staan in `tests/FASE2-LEESMIJ.md`; bevindingen in `overdracht/vergelijkingen-fase2.md`.

## Stap voor stap inklemmen (fase 3)

`klemproces.js` voegt een afzonderlijk exact procesmodel (`makeKlemProcess`) en een invoerstap (`processKlemStep`) toe. `pk.js` biedt het onderdeel `proces` op K/T/H. De bestaande vrije inklemstappen blijven intact. `build2.py` neemt de bron mee vóór `gen.js`. Alleen het nieuwe proces gebruikt BigInt voor exacte tussenproducten; gedeelde breukenfuncties zijn niet verplaatst of aangepast. Testcommando’s: `tests/FASE3-LEESMIJ.md`. Rapport en scope: `overdracht/vergelijkingen-fase3.md`.
