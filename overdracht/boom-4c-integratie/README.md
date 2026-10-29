# Reken & Bouw — bestaande 4C-boom als kandidaat

Status: ter visuele beoordeling. Niet activeren, niet mergen, geen handmatige publicatie.

## Basis en samenloop

Actuele main bij start: `528421f`; tussentijds bijgewerkt naar `43e5243`. Bij hervatting op 28 oktober is conflictvrij bijgewerkt naar actuele main `e4c6416`. PR #68 is gemergd; alle 4C-bronnen zijn al aanwezig.

PR #263 (`5a6665c`) had expliciete visuele goedkeuring van de eigenaar en is inmiddels gemergd naar main via `a13de1f`. Deze branch was al conflictvrij op die winkel voorbereid en bevat nu actuele main. De PR-diff toont uitsluitend de boomkandidaat, tests en overdracht. De winkelbranch zelf is niet gewijzigd; geen winkelinterface vervangen of opnieuw ontworpen.

De openstaande PR's staan in [open-prs.json](resultaten/open-prs.json). #246 en #261 betreffen Rekenlab en blijven buiten deze wijziging. #248 is inmiddels gemergd op main en bevat uitsluitend zelfstandige generatorbronnen; die zijn bij synchronisatie behouden, zonder ze te wijzigen of te activeren. Geen generator, rekenvaardigheid, didactiek, workflow of hosting aangepast. De main-updates veranderen geen geteste Rekenhuis-productbestanden.

Gelezen: AGENTS.md, ONTWIKKELAFSPRAKEN.md, Rekenhuis fase 4, 4C-boomproef, visuele standaard, 5G-2, de winkeloverdracht 6A-5C en beide PR's inclusief de goedkeuringsopmerking.

## Gevonden 4C-bestanden

| Bestand(en) | Functie |
| --- | --- |
| `site/wiskunde/rekenhuis/assets/tree-quality/garden-tree-0.webp` t/m `-3.webp` | Vier transparante, verliesloze spelbeelden, elk 631 × 623 px; samen 1.601.990 bytes |
| `assets/tree-quality/manifest.json` | Bronhash, vier uitvoerhashes, bytes, bronuitsneden, kruinhoogtes, wortelcontact en schaal |
| `tree-assets.mjs` | Bestaande uitvoermaten en vier grondankers; ongewijzigd hergebruikt |
| `tree-quality.mjs` | Optionele beeldadapter na de bestaande renderer |
| `tree-review.mjs`, `tree-review-page.mjs`, `tree-review.css`, `boomvergelijking.html` | Fictieve, niet opgeslagen vergelijkingsscène; fase 4 / 4B / 4C, vier rotaties |
| `bronnen/rekenhuis/visueel/boom-4c-bron.png` | Oorspronkelijke rasterbron 1262 × 1246; niet opnieuw gegenereerd |
| `boom-4c-prompt.md`, `REFERENTIES-4C.md`, `referenties-4c/register.json` | Bestaande herkomst en oorspronkelijke referenties |
| `build-tree.cjs`, `capture-tree.cjs` | Bestaande afleiding/capture; geen nieuwe illustratie gemaakt |
| `overdracht/REKENHUIS-4C-BOOMPROEF.md`, `rekenhuis-4c-beelden/` | Historisch onderzoek, screenshots en prestatieresultaten |

## Voorstel en bediening

Open lokaal `wiskunde/rekenhuis/?boomkandidaat=1`. De 4C-beelden verschijnen bij hetzelfde artikel in winkel, detailvoorbeeld, tuininventaris, geplaatste bomen en plaatsingsvoorbeeld, ook op bijkomende kavels. De kandidaat verandert uitsluitend de presentatie. Binnen-/buitenfilters van de winkel en inventaris blijven bestaan: buitenartikelen verschijnen in de tuincontext.

Zonder die parameter blijven de gewone illustraties actief. `?boomproef=1` blijft de oorspronkelijke, tot de starttuin beperkte 4C-proef met 4B-omgeving. `boomvergelijking.html` blijft drie versies vergelijken en krijgt alleen een extra link naar de kandidaat.

`garden-tree` blijft 80 munten, 2 × 2 tegels, hoogte 160 en rotaties 0–3. Alle vier de bestaande beeldankers blijven gelijk. Catalogus, koopcallback, eigendom, plaatsingsengine, logische hitgebieden, economie en opslag zijn ongewijzigd. Geen migratie, schemawijziging of beeldpad in de save. Bestaande bomen verschijnen in de kandidaatstand automatisch met het bestaande 4C-beeld; terugkeer herstelt de standaardillustratie voor dezelfde instanties.

## Beeldvergelijking

Zie de [screenshotindex](beelden/README.md). Dit zijn echte Chromium-opnamen van de lokale statische site, geen mockups.

| Aspect | Standaardboom / winkel #263 | Bestaande 4C-boom |
| --- | --- | --- |
| Bladstructuur | Grote afgeronde, herhaalde groepen; weinig kleine bladranden | Veel kleine bladgroepen, kroonopeningen, onregelmatig silhouet en zichtbare twijgen |
| Kleur | Beperkt aantal groene vlakken | Rijkere licht-/schaduwgroenen en warme gele highlights |
| Stam | Eenvoudige bruine stam/takken | Bastgroeven, vertakkingen en zichtbare wortels |
| Schaduw | Eenvoudige slagschaduw; beperkte diepte in de kroon | Ingebouwde kroon-, contact- en slagschaduw; transparante omgeving |
| Perspectief | Schematische isometrische vorm | Geschilderde schuine bovenaanblik; beter passend bij de semi-realistische referentie |
| Schaal | Dezelfde logische hoogte en voetafdruk | Per aanzicht bestaande uniforme schaling; dezelfde geregistreerde kruinhoogte en grondpositie |
| Winkel | #263 verbetert de kaart en bediening, maar gebruikt dezelfde standaardboom als main | Diezelfde kaart met alleen de bestaande 4C-illustratie vervangen |

Alle vier de aanzichten hebben een verschillend kroon-/takprofiel. Ze delen schaal en wortelcontact, maar vormen geen exact 3D-model: doorlopende fijne takken tussen rotaties zijn niet gegarandeerd. De contactschaduw is ingebakken en draait met het beeld; er is geen dynamische zon. Bij aanzicht 4 is op wit een dun horizontaal restlijntje boven de kroon zichtbaar in de bestaande rasterasset. Dat is hier niet weggewerkt of opnieuw gegenereerd; het blijft een expliciet visueel beoordelingspunt. De rijkere boom steekt af tegen de eenvoudiger struiken, meubels en grasvlakken. Die andere objecten zijn niet aangepast.

De illustratie is transparant, zonder rechthoekige achtergrond. De originele logische overlap-/selectievormen blijven behouden; een uitwaaierende kroon of schaduw kan visueel buiten de 2 × 2 voetafdruk vallen. Dat is geen extra bezette grond en sluit aan op de bestaande dieptevolgorde. In de ingerichte tuin verdwijnt een boom achter het huis gedeeltelijk achter de bestaande wand; de overige bomen maken grondcontact naast bank/vijver. Een kaveltekst kan de kroon raken; bestaande tekst- en objectlagen zijn niet opnieuw ingedeeld. Bij overzichtszoom op mobiel zijn fijne bladeren klein; de losse vergelijkingsbeelden tonen de detailkwaliteit beter. Raster blijft eindig bij sterk inzoomen.

## Bestandswijzigingen

- `app.mjs` en gegenereerde `browser/app.js`: aparte kandidaatparameter, uitleg en toepassing op wereld en catalogusbeelden.
- `tree-quality.mjs` en gegenereerde `.js`: expliciete optie voor alle tuinkavels; historische standaardscope behouden.
- `boomvergelijking.html`: link naar de kandidaatstand.
- Gerichte browserproeven en deze overdracht: reproduceerbare controles, screenshots en ruwe uitvoer.

De winkelwijzigingen van #263 staan inmiddels op main en zijn geen onderdeel meer van deze PR-diff.

## Tests en beperkingen

Zie [testresultaten](testresultaten.md). Definitieve beeldkeuze wacht op de eigenaar. Geen fysieke telefoon/tablet, Safari of schermlezer in deze boomronde getest; geen nieuwe prestatieclaim op basis van de historische 4C-metingen. Geen publicatie uitgevoerd.
