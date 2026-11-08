# Bestanden, branches, PR's en provenance

**Repository:** `jtreinders/Oefenlab`. De actuele code staat in `site/`, bronbestanden in `bronnen/`, historie in `overdracht/`. Lees ook `AGENTS.md`, `CLAUDE.md` en `LABSTIJL.md`.

## Belangrijkste pull requests (stand bij overdracht op 8 november 2026)
| PR | Stand | Doel |
|---|---|---|
| #390 | open | Hybride Gaming-stoel/bank en bureauatelier; niet visueel goedgekeurd |
| #391 | afzonderlijke studie | Bureau/monitor-dragerlogica; geen automatische save-migratie |
| #393 | gemerged | Blender-stoel, vier aanzichten; visuele NO-GO |
| #394 | gemerged | Gamingstoel, bureau en bed: AI-/3D-onderzoek |
| #398 | open concept | Blender-bedpilot; visuele NO-GO |
| #399 | open concept | Laatste bedcorrecties; visuele NO-GO |
| #402 | open concept | Retro AI-stijlplaten en losse bronobjecten |
| #407 | open concept | Interactieve Retro-kamer, drie artikelen |
| #408 | open concept | Centrale productie- en exportpipeline, inventaris |
| #410 | open | Hardcore Gaming, twaalf artikelen |
| #411 | open | Cozy & Nature, tien artikelen |
| #412 | open | Urban & Street, negen artikelen, visueel afgekeurd door gebruiker |
| #413 | open concept | Tuin & buiten, zestien artikelen, visueel afgekeurd |
| #414 | open concept | Retro publicatiekandidaat, scheve meubels |

**Niet mergen op basis van de oude technische GO-rapporten.** Controleer actuele PR-status vóór vervolgwerk.

## Exacte branches en mappen
| Branch | Relevante locatie |
|---|---|
| `production/rekenhuis-pipeline-inventaris-20261108` | `overdracht/rekenhuis-productie/`, `bronnen/rekenhuis/productie/build.py` |
| `production/rekenhuis-gaming-compleet-20261108` | `bronnen/rekenhuis/productie/gaming/`, `overdracht/rekenhuis-gaming-productie/resultaat.md` |
| `production/rekenhuis-cozy-compleet-20261108` | `bronnen/rekenhuis/productie/cozy/`, `overdracht/rekenhuis-cozy-productie/resultaat.md` |
| `production/rekenhuis-urban-compleet-20261108` | `bronnen/rekenhuis/productie/urban-street/`, `overdracht/rekenhuis-urban-productie/resultaat.md` |
| `production/rekenhuis-tuin-compleet-20261108` | `bronnen/rekenhuis/productie/garden/`, `overdracht/rekenhuis-tuin-productie/resultaat.md` |
| `production/rekenhuis-retro-kandidaat-20261108` | `bronnen/rekenhuis/productie/retro/`, `overdracht/rekenhuis-retro-productie/resultaat.md` |
| `research/rekenhuis-retro-arcade-pilot-20261108` | `bronnen/rekenhuis/retro-arcade-pilot/references/`, `overdracht/rekenhuis-retro-arcade-pilot/` |
| `feature/rekenhuis-retro-arcade-delivery-sprint-20261108` | `bronnen/rekenhuis/retro-arcade-delivery/`, `overdracht/rekenhuis-retro-arcade-leveringssprint/` |

## Hoogwaardige bestaande tuinbronnen
`bronnen/rekenhuis/visueel/garden-4d/` bevat `bench-bron.png`, `fence-bron.png`, `flowers-bron.png`, `lounger-bron.png`, `pond-bron.png`, `shrub-bron.png`, `umbrella-bron.png`, `referentie-overzicht.jpg`, `LEESMIJ.md`, `register.json` en `correctieprompts.json`. Deze bronnen zijn door de gebruiker duidelijk beter bevonden dan de latere kamerpresentatie.

## Lokale ChatGPT-bestanden die NIET in deze GitHub-branch zijn geüpload
- `sport_team_v2/kamer.png` en losse assets, waar lokaal beschikbaar.
- `sport_team_v3/kamer.png` (laatste, visueel onvoldoende compositie).
- `Sport_Team_V3.zip` (bevat compositiescript en assets).
- `Sport_Team_compositie_v2.zip`.
- `rekenhuis_hardcore_gaming_losse_assets(1).zip` (eerder lokaal beschikbaar).
- `REKENHUIS_VOLLEDIGE_OVERDRACHT_2026-11-08.zip` (lokale verzameling, geen complete GitHub-checkout).

De binaire bestanden bestaan in de oorspronkelijke ChatGPT-sessie maar kunnen niet betrouwbaar vanuit die sessie naar GitHub worden geüpload via de beschikbare connector. **De GitHub-documentatie is dus geen volledige binaire backup.** Vraag de gebruiker alleen om lokale bestanden als ze werkelijk nodig zijn; de meeste historische bronnen staan al in de repo.

## GitHub mobiel
Open de repository in de GitHub-app, kies bovenaan de branch `docs/rekenhuis-agentoverdracht-20261108`, ga naar `overdracht` → `rekenhuis-agentoverdracht-2026-11-08`. Gebruik voor andere bronnen de exacte branch uit de tabel; op `main` zijn open PR-bestanden niet zichtbaar.
