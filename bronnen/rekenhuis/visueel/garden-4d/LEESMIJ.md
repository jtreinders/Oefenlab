# Zeven gedetailleerde tuinobjecten — fase 4D

De zeven `*-bron.png` zijn de ongewijzigde definitieve RGBA-bronnen uit de ingebouwde imagegen-tool. De boom uit 4C is niet opnieuw gegenereerd of gecomprimeerd. De bestaande foto-/conceptbronnen zijn behouden. `referentie-overzicht.jpg` is uitsluitend een contactblad van die opgeslagen kaarten voor de generatie-invoer, geen spelachtergrond.

De volledige eerste prompts staan in `../garden-4d-prompts.json`, de vervolgopdrachten in `correctieprompts.json`. Generatie gebruikte het contactblad, `../rekenhuis-goedgekeurd-concept.jpg` en `../boom-4c-bron.png`. Correcties gebruikten de betreffende tussengeneratie: bloemenperk twee perspectiefcorrecties; bank één; ligstoel één perspectiefcorrectie en daarna schaduw; vijver achtergrondcontrole/correctie; hek één perspectiefcorrectie. Struik en parasol gebruiken de eerste generatie. Tussenresultaten staan alleen in de werkomgeving; de definitieve bronnen en hashes zijn de reproduceerbare exportbasis. Opnieuw genereren is niet deterministisch. Geen claim op een externe beeldlicentie toegevoegd.

`register.json` legt de handmatig gekozen vloercontacten in broncelfracties en de bestaande wereldcontacten vast. Deze zijn illustratieregistratie, geen nieuwe hitgeometrie. De export schaalt uniform binnen de bestaande logische hoogte en beschikbare projectiebreedte. Vervolgens wordt naar de begrote uitvoerresolutie gerasterd; de lossless WebP is pixelgelijk aan die RGBA-export (alpha en zichtbare RGB), niet noodzakelijk aan de grotere oorspronkelijke bronpixels. Transparante RGB buiten de alpha is geen achtergrond; controleer met compositie op gras/wit.

Herhaal vanuit de repositoryroot met lokaal Sharp:

```sh
NODE_PATH=/workspace/oefenlab-test-deps/node_modules node bronnen/rekenhuis/visueel/build-garden.cjs
```

Dit schrijft uitsluitend `assets/garden-quality/` en `garden-assets.mjs`, niet de oude SVG's of 4C-boom. De hosting heeft geen bouwstap nodig. Bron-PNG's/prompts/screenshots blijven buiten `site/`.

Met lokaal Playwright en Chromium:

```sh
REKENHUIS_BROWSER=/usr/bin/chromium PYTHON=python3 node bronnen/rekenhuis/visueel/capture-garden.cjs
```

`NODE_PATH` kan naar lokaal geïnstalleerde ontwikkelpakketten wijzen. De capture start een tijdelijke HTTP-server en gebruikt geïsoleerde browsercontexten. `--checks-only` test de bediening zonder screenshots/benchmark; `--perf-only` meet alleen prestaties. Browserproeven zijn ook aangesloten op `bronnen/rekenhuis/tests/browser.cjs`; modelcontracten op `model.test.mjs`. De site krijgt geen nieuwe runtimebibliotheek.
