# Bron-outputcontrole

Dit overzicht beschrijft de bestaande controles op de relatie tussen
`bronnen/` en `site/`. Het voegt geen build- of testcode toe. Voor app-specifieke
details zie de [applicatie-index](APPLICATIE-INDEX.md) en gelinkte
`README.md`/`BOUWEN.md`.

## Gevonden reproduceerbare builds

| Bron | Bouw / uitvoer | `--check` | Opmerking |
|---|---|---|---|
| `bronnen/amfolyten/` | `build.py` → `site/scheikunde/amfolyten/` | Ja | Volledige appbron volgens de README. |
| `bronnen/buffers/` | `build.py` → `site/scheikunde/buffers/` | Ja | Kopieert alleen HTML en runtime-modules. |
| `bronnen/ecosysteemlab/` | `bronnen/bouw-overdracht.py ecosysteemlab --uit <map>`; bron onder `bron/` | Niet vastgesteld | README beschrijft byte-identieke vergelijking met de site-uitvoer; top-level bestanden zijn historische input. |
| `bronnen/grammaticalab/bouw/` | `bouw_bank.py` → gegenereerde `zinnen-*.js` in de site-app | Ja | Dit valideert alleen de zinnenbanken, niet de volledige app. |
| `bronnen/hefbomen/hefbomen-work/` | `build.py` → `site/natuurkunde/hefbomen-katrollen.html` | Ja | Deelproductie. |
| `bronnen/nask-startlab/` | `build.py` → `site/natuurkunde/nask-startlab/` | Ja | BOUWEN.md beschrijft een deterministische kopie van `src/`. |
| `bronnen/rekenhuis/` | `bouw-browser.py` maakt browser-`.js`-kopieën binnen `site/wiskunde/rekenhuis/browser/` uit de site-`.mjs`-modules | Ja | Controleert de browserdistributie, niet of `bronnen/` de volledige appbron is. |
| `bronnen/rekenhuis/productie/` | `build.py <specbestand>` maakt assets, een manifest en modulemetadata op de outputlocatie uit de spec | Ja | Specpaden zijn relatief aan de repositoryroot; deze check geldt alleen voor de genoemde assetset. |
| `bronnen/rekenlab/` | `bouwronde1a/bouw.py` synchroniseert een expliciete bestandslijst naar meerdere mappen onder `site/wiskunde/rekenlab/` | Ja | Controleert alleen de opgesomde modules; Rekenlab heeft meerdere bouwrondes en prototypes. |
| `bronnen/rekenlab/` | `bouw-browser.py` maakt `.js`-browserkopieën uit de canonieke `.mjs`-modules in de site-app | Ja | Tweede, afzonderlijke check naast de bron/distributiecontrole hierboven. |
| `bronnen/boerenlab/` | `build.py` maakt twee HTML-spellen; BOUWEN.md beschrijft daarna handmatige sitevoorbereiding en kopie | Nee | De volledige publicatiestap is niet één geautomatiseerde bytevergelijking. |
| `bronnen/bouw-overdracht.py` | Bouwt gearchiveerde bronpakketten voor Druk, Hefbomen, Ecosysteemlab, Verkeerslab, Rekenmachine, Boerenlab en Spijsverteringslab buiten `site/` | Nee | Vergelijk de losse uitvoer zelf; deze route bewaart bronpakketten en is niet automatisch bewijs dat elk pakket de actuele gepubliceerde app weergeeft. |
| `bronnen/stoffenlab/` | `build.py` maakt uitvoer in `out/`, die volgens BOUWEN.md naar `site/` gaat | Ja | `build.py --check` bouwt in een tijdelijke map en vergelijkt de zes gegenereerde html-bestanden (Stoffenlab, Scheidingslab, Meetlab, Deeltjeslab, Gaslab, Materialenlab) bytegewijs met `site/`; schrijft niets en geeft foutstatus bij ontbrekende of afwijkende bestanden. Niet gecontroleerd: `out/los/*.html` (losse versies, niet voor de site) en alle andere, handmatig beheerde bestanden in `site/scheikunde/` en `site/natuurkunde/`. Tests: `python3 bronnen/stoffenlab/tests/build-check.py`. |
| `bronnen/stoffenonderzoekslab/` | `build.py` kopieert naar `site/natuurkunde/stoffenonderzoekslab/` | Nee | BOUWEN.md documenteert ook handmatige publicatiestappen. |
| `bronnen/toetslab/` | `build.py --check` bouwt in een tijdelijke map en vergelijkt `toetslab.html` en `banken/*` bytegewijs met `site/toetslab/` | Ja | Schrijft niets. Handmatig beheerd en uitgesloten: `index.html`. Detecteert ontbrekende, afwijkende en onverwachte bestanden. Normale build (`out/`, daarna handmatig overnemen) blijft ongewijzigd. |
| `bronnen/vlakke-figuren/` | `build_vf.py <map>` → acht HTML-bestanden onder `wiskunde/vlakke-figuren/` plus `wiskunde/koershoekmeter-instrument.js` | Ja | Vergelijkt alle gegenereerde bestanden bytegewijs met `site/`, schrijft niets. `info.html` is handmatig beheerd en niet gecontroleerd. |
| `bronnen/weerlab/` | `build.py` kopieert naar `site/aardrijkskunde/weerlab/` | Ja | `build.py --check` bouwt in een tijdelijke map en vergelijkt alle 68 gegenereerde bestanden (html, css, `.mjs`→`.js`, `beeld/assets/`) bytegewijs met `site/aardrijkskunde/weerlab/`; schrijft niets en geeft foutstatus bij ontbrekende of afwijkende bestanden. Niet gecontroleerd: extra bestanden in die map die de bouw niet genereert (de gewone build wist de doelmap wel). Tests: `python3 bronnen/weerlab/tests/build-check.py`; daarnaast de structurele test `tests/structure.py`. |
| `bronnen/rekenmachine/` | `build.py` | Nee | Uitvoerpad is in de builder genoemd; geen check-optie vastgesteld. |

`bronnen/taallab/bouw.py` met `--check` staat in open PR #454, niet in de
actuele main. De `bouw_deellabs.py --check`-builder staat in open PR #450 voor
Grammaticalab-deellabs. Deze voorstellen zijn geen huidige main-builds en
worden daarom niet als beschikbare repositorycommando's gepresenteerd.

## Geen automatische bron/site-build aangetoond

Voor onder meer Bloedsomlooplab, Elektrochemielab, Waterlab en diverse kleinere
apps zijn er wel bouw-, test- of overdrachtsbestanden, maar die leveren geen
volledige, reproduceerbare kopiecontrole van de gepubliceerde app op. Waterlab
vermeldt expliciet dat de bestanden onder `site/` de bron zijn. Elektrochemielab
heeft tests in `bronnen/elektrochemielab/`, maar de relatie met de app in
`site/scheikunde/elektrochemielab/` is niet gedocumenteerd met een builder.

Sommige mappen onder `bronnen/` zijn sjablonen, prototypes of
onderzoeksartefacten, geen productiebron van een gepubliceerde app. Een
aanwezige `build.py` betekent op zichzelf niet dat alle gepubliceerde bestanden
worden gegenereerd of gecontroleerd.

## Waar verwarring kan ontstaan

- **Ecosysteemlab:** gebruik `bronnen/ecosysteemlab/bron/`; de top-level
  bestanden zijn expliciet als historische input beschreven.
- **Boerenlab:** de bouw en de aanvullende sitevoorbereiding/kopie zijn
  afzonderlijke stappen.
- **Gearchiveerde bronpakketten:** `bronnen/bouw-overdracht.py` bouwt naar een
  tijdelijke uitvoermap; het is geen `--check` en de oude bouwbestanden voor
  Druk en Verkeerslab mogen niet zonder vergelijking over de huidige siteversie
  heen worden gekopieerd.
- **Stoffenlab:** `out/` is tussenuitvoer; `build.py --check` controleert de
  zes `out/site/`-bestanden tegen `site/`. Het overnemen blijft handmatig.
- **Toetslab:** heeft nu `build.py --check`; het overnemen naar
  `site/toetslab/` blijft handmatig, `index.html` blijft behouden.
- **Rekenlab:** broncode is verdeeld over fases en er zijn prototypes en
  historische tests. De `--check` van één builder dekt niet automatisch alle
  appbestanden.
- **Rekenhuis:** de `--check` valideert de gegenereerde `.js`-browserkopieën;
  het is geen validatie van alle asset- of spelbestanden.
- **Overdrachtbestanden en testuitvoer:** deze zijn geen actuele broncode of
  gepubliceerde output zonder expliciete aanwijzing in een actuele
  bouwinstructie.

## Eindcontrole 14-11-2026 (main `30122742`)

| Controle | Resultaat | Gecontroleerd | Afwijkingen | Automatisch (GitHub Actions)? |
|---|---|---|---|---|
| `python3 tools/controleer.py` | Geslaagd | 125 html-bestanden, 53 onderdelen | Geen | Ja: `controle-en-zip.yml` (pull request) en `publiceer.yml` |
| `bronnen/toetslab/build.py --check` | Geslaagd | `toetslab.html` + 18 bankbestanden (`index.html` handmatig, uitgesloten) | Geen | Nee, alleen handmatig |
| `bronnen/vlakke-figuren/build_vf.py --check` | Geslaagd | 9 bestanden | Geen | Nee, alleen handmatig |
| `bronnen/stoffenlab/build.py --check` | Geslaagd | 6 html-bestanden | Geen | Nee, alleen handmatig |
| `bronnen/weerlab/build.py --check` | Geslaagd | 68 bestanden | Geen | Nee, alleen handmatig |

Unit-/regressietests van de checks zelf (`tests/build-check.py` voor Toetslab,
Stoffenlab en Weerlab) en `weerlab/tests/structure.py` slagen. Niet lokaal
gedraaid: browsertests en `vlakke-figuren/tests/*` (vragen een browser of
Playwright; `vs1.js`/`vt1.js` zijn geen zelfstandige Node-tests).

## Automatische controle (`bron-output-controle.yml`)

*Voorgesteld in PR (workflowwijziging; pas actief na goedkeuring en merge door JT).*
De workflow `.github/workflows/bron-output-controle.yml` draait op pull requests
(niet bij concepten) en handmatig. Eén job per app, zodat een afwijking alleen
de betreffende job laat mislukken. Alleen Python 3: geen browser, netwerk,
schrijfrechten of publicatie; verwachte looptijd per job circa 15–30 seconden
(checkout inbegrepen), alle jobs parallel.

| Job | Opdrachten | Wijzigingen onder deze paden activeren de workflow |
|---|---|---|
| `toetslab` | `build.py --check`; `tests/build-check.py` | `bronnen/toetslab/**`, `site/toetslab/**` |
| `vlakke-figuren` | `build_vf.py --check` | `bronnen/vlakke-figuren/**`, `site/wiskunde/vlakke-figuren/**`, `site/wiskunde/koershoekmeter-instrument.js` |
| `stoffenlab` | `build.py --check`; `tests/build-check.py` | `bronnen/stoffenlab/**` en de zes gegenereerde html-bestanden in `site/scheikunde/` en `site/natuurkunde/` |
| `weerlab` | `build.py --check`; `tests/build-check.py` | `bronnen/weerlab/**`, `site/aardrijkskunde/weerlab/**` |

Ook een wijziging in de workflow zelf activeert hem. Beperkingen: de workflow
filtert op pad, dus alle vier jobs draaien zodra één pad raakt (goedkoop);
Vlakke figuren heeft geen eigen Python-test van de check (alleen de check zelf);
`controle-en-zip.yml` en de publicatieworkflows zijn niet gewijzigd en roepen
deze controle niet aan. Wil je de uitslag verplicht stellen voor merge, dan is
dat een aparte instelling voor branchbescherming.

## Prioriteiten voor later

1. *(Uitgevoerd voor Toetslab: `build.py --check`.)*
2. Documenteer voor Elektrochemielab en andere apps met zowel `bronnen/` als
   `site/` welke bestanden leidend zijn; maak geen bronrelatie op basis van
   alleen mapnamen.
3. Maak handmatige kopie-/sitevoorbereidingsstappen bij Boerenlab en
   Stoffenlab zichtbaar in hun bestaande bouwinstructies of een vervolgticket.
4. Leg de dekking en grenzen van gedeeltelijke checks (zoals Rekenlab en
   Rekenhuis) vast bij hun bestaande buildcommando's.

Deze taken zijn aanbevelingen. Ze wijzigen niets aan builds, CI of apps.

## Bijwerken

Werk dit rapport bij wanneer een buildscript, uitvoerpad, `--check`-optie of
canonical-sourcebesluit verandert. Verifieer de builder en zijn documentatie
op main; behandel een wijziging in een open PR als voorstel totdat die in main
staat.
