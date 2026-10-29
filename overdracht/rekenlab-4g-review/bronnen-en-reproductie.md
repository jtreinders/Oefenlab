# Bronnen, versies en reproductie

## Vastgelegde versies

| Bron | Exacte versie |
|---|---|
| Actuele main bij start review | `8d059caeac7c1fd80e28b7d78efc2c528bfc412c` |
| Beoordeelde PR #291 | `bb4d337dff022eb181699b3cd4a308ee56e1ed3b` |
| Eerdere afwijzing #290 | head `7a205340ff0ed755eab900d83a5e66ddf89aed31`, merge `8d059caeac7c1fd80e28b7d78efc2c528bfc412c` |
| Productie-registry op main | 60 actief, generator 2.8.0; .001 en .010 inactief |
| Reviewomgeving | Linux, echte systeem-Chromium 154.0.8037.57, Python Playwright; geen WebKit-/telefoonclaim |

PR-metadata en beschikbare discussies/reviews zijn read-only opgehaald en staan in `resultaten/pr-*.json`. #290 en #291 hadden bij deze inventarisatie geen afzonderlijke commentaren/reviewinzendingen. De inhoudelijke afwijzingen van #290 staan in de PR-beschrijving en 4F-acceptatie. Deze review heeft geen reviewbericht of commentaar aan #291 toegevoegd en die PR niet gewijzigd.

## Leesregister

| Bron | Wat is onderzocht |
|---|---|
| [AGENTS.md](../../AGENTS.md) op main | Volledige werkinstructies, bron/websitegrens, review-PR, lokale checks en expliciete browseropdracht. |
| [Alle gewijzigde bestanden](resultaten/alle-pr-bestanden.json) | 105 nieuwe bestanden van #291, volledige bytes ingelezen; hash, omvang en inhoudstype vastgelegd. Alle JSON geparseerd; logs/diagnoses en groene afsluiting onderscheiden. |
| [Leerdoelenmatrix van #291](https://github.com/jtreinders/Oefenlab/blob/bb4d337dff022eb181699b3cd4a308ee56e1ed3b/bronnen/rekenlab/bouwronde4g/leerdoelenmatrix.md) | Voorkennis, handelingen en toelaatbaar bewijs vergeleken met de gegenereerde vraag/opties. |
| [Maker .001](https://github.com/jtreinders/Oefenlab/blob/bb4d337dff022eb181699b3cd4a308ee56e1ed3b/bronnen/rekenlab/bouwronde4g/rk-m-001.mjs) | Alle branches, doelbanden, instrumentgegevens, antwoordopties en plan-/controlegevalsplit; vooral regels 24–46. |
| [Maker .010](https://github.com/jtreinders/Oefenlab/blob/bb4d337dff022eb181699b3cd4a308ee56e1ed3b/bronnen/rekenlab/bouwronde4g/rk-m-010.mjs) | Alle branches; T1 regels 6–8, T2 10–17, T3 19–23, T4 25–32, T5 34–42. |
| Façade, gedeelde helpers en productiecorrector | `index.mjs` uit #291, `bouwronde4g/gemeenschappelijk.mjs`, `bouwronde4e/gemeenschappelijk.mjs` en `site/wiskunde/rekenlab/check.mjs`. Publiek/privaat, vaste eenheid, exacte rationale invoer, feedbackoverschrijving, hints en bewijsmetadata. |
| [120 docentvoorbeelden](https://github.com/jtreinders/Oefenlab/blob/bb4d337dff022eb181699b3cd4a308ee56e1ed3b/bronnen/rekenlab/bouwronde4g/voorbeelden.md) | Zowel Markdown als JSON; alle prompts, opties, antwoorden, uitleg en hints; notities per voorbeeld in deze review. Opnieuw gegenereerd met `--check`. |
| [Orakel en tests](https://github.com/jtreinders/Oefenlab/tree/bb4d337dff022eb181699b3cd4a308ee56e1ed3b/bronnen/rekenlab/bouwronde4g/tests) | Onafhankelijke BigInt-rekenkunde, regexen uit publieke tekst, alle opties, equivalente notaties, tier-/bewijsvlaggen, offsethandanker, browserfixture. Volledige generatoren.test.mjs herhaald. |
| [4F-acceptatie](../../bronnen/rekenlab/bouwronde4f/acceptatie.md) en overdracht | De oude ontbrekende instrumentgegevens, herhaalde hogere herkenningstiers en schaalnormalisatie van .010; onderscheiden van de nieuwe problemen. |
| [Vaardighedenmatrix](../rekenlab-vaardighedenbank-ontwerp/matrix.md), [JSON-bank](../rekenlab-vaardighedenbank-ontwerp/vaardigheden.json) | .001 oorspronkelijke scope grootheid/eenheid; .008 schaal aflezen als taakgebonden voorkennis; .010 precisie en afgeronde metingen. Plaatsing/status zijn voorlopige ontwerpen. |
| Actuele `skills.mjs`, `adaptive.mjs`, G3-resultaatcontract, 4E-vaardighedencontract | 60/2.8.0 bevestigd; G2 drempels, tierfilter, variants/coverage, hulp en eerste antwoorden; geen vervangend bewijs voor open plannen. |
| Overige 4G-documenten en scripts | LEESMIJ, OVERDRACHT, kritische-review, hercontrole-290, integratieplan, voorbeeldgenerator, broncontroles, regressie, behoud-/beeld-/afsluitscripts en resultaten. Beide sets van negen bronhashes passen bij de beoordeelde bytes. |

Het orakel in #291 is onafhankelijk van de makerrekenkunde, maar niet onafhankelijk van de didactische vraagarchitectuur: het bewijst dat de juiste antwoordlabels wiskundig kloppen. Het controleert niet of een leerling de meetgegevens wel nodig heeft. De test op tierhandelingen toetst vooral verschillende variantnamen/promptsignalen. De offsetcontrole rekent een anker uit, geen gegenereerde taak met een gedeelde systematische fout. Geen van die grenzen maakt het orakel waardeloos; zij verklaren waarom de nieuwe proeven extra bewijs leveren.

## Reproduceren zonder productie te wijzigen

De reviewbranch bevat de nieuwe 4G-maker bewust niet. Maak een aparte read-only broncheckout op de vastgelegde head, naast de reviewcheckout. Vervang de onderstaande lokale paden naar eigen situatie.

```sh
git fetch origin main pull/291/head
git worktree add --detach /tmp/oefenlab-291 bb4d337dff022eb181699b3cd4a308ee56e1ed3b
node overdracht/rekenlab-4g-review/proeven.mjs /tmp/oefenlab-291
node overdracht/rekenlab-4g-review/g2-proef.mjs /tmp/oefenlab-291
node --test --test-isolation=none /tmp/oefenlab-291/bronnen/rekenlab/bouwronde4g/tests/generatoren.test.mjs
node /tmp/oefenlab-291/bronnen/rekenlab/bouwronde4g/voorbeelden.mjs --check
```

De eigen probes hebben geen orakelimport. De opties-only functies ontvangen uitsluitend `publicQuestion(q).data.options`. Pas achteraf wordt `feedback(q,gekozenValue)` aangeroepen. Aanvullende handankers en grenzen hebben expliciet vastgelegde verwachte antwoorden. De synthetische G2-proef importeert alleen de bestaande engine/registry en wijzigt geen bestanden of global policy.

Voor de lokale interface:

```sh
python3 overdracht/rekenlab-4g-review/interface/server.py --source /tmp/oefenlab-291
```

Open bijvoorbeeld `http://127.0.0.1:8765/?skillId=rk.m.010&tier=2&variant=afronden&structure=lengte&seed=17`. De server bindt alleen op localhost. `/source/` is een read-only HTTP-weergave van de broncheckout; gewone relatieve imports blijven intact. De interface gebruikt de bestaande functies `generate`, `publicQuestion`, `feedback`, `hint` en de bestaande lokale siteletter. Geen productiecode aangepast, geen leerlingdata verstuurd/opgeslagen.

Met Python Playwright en `/usr/bin/chromium` beschikbaar:

```sh
python3 overdracht/rekenlab-4g-review/interface/beelden.py
python3 overdracht/rekenlab-4g-review/indexeer.py --source /tmp/oefenlab-291
python3 overdracht/rekenlab-4g-review/verifieer.py --source /tmp/oefenlab-291
```

`beelden.py` maakt de screenshots werkelijk opnieuw; dit vervangt de reviewbeelden als men het uitvoert. `verifieer.py` controleert de bestaande screenshotbytes en de volledige matrixdekking en herhaalt alleen de korte relevante model-/bouw-/reviewproeven. Hij schrijft uitsluitend reviewresultaten. Geen brede historische browsertests nodig voor alleen deze reviewmap.

## Bewijsaard en beperkingen

Groen betekent een werkelijk afgeronde lokale controle met exit 0; geen skipped CI als geslaagd tellen. De bestaande 4G-resultaten noemen 26 eerdere technische ingangen; die zijn niet allemaal in deze review herhaald. Eerdere mislukte/te lange diagnosepogingen blijven in het bronnenregister herkenbaar. De nieuwe screenshots, eigen aanvallen, G2-proef en herhaalde korte controles zijn ons eigen bewijs. Geen handmatige publicatie, echte klasproef of menselijke docentacceptatie.
