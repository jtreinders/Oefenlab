# Grammaticalab – kwaliteitsronde 1: overdracht

Stand: 2026-11-14. PR #480 (generator- en antwoordcontrolefixes + regressietests + herbouwde bank) is gemerged. PR #481 (rapporten, corpuscontroles, beoordelingsscripts, proefbatch 001) bevat dit document.

## 1. Architectuur

- App: `site/nederlands/grammaticalab/` (`app.js` toestand/tabbladen/Oefenen/Vrij proberen/Uitleg/Voor de docent; `uitleg.js` routes, stappen, hints en feedbacktekst; `zinnen-{1F,2F,3F}.js` = gegenereerde bank).
- Bank: `bronnen/grammaticalab/bouw/bouw_bank.py` bouwt de bank uit `bouw/kandidaten.json.gz` + `bouw/review/{oordeel.txt,index.json}`. Alleen via dit script regenereren. Deellabs: `bouw_deellabs.py`.
- Antwoordcontrole: `controleer()` in `app.js`: twee pogingen, na de eerste fout een hint, na de tweede het antwoord.
- Het nieuwe corpus (`bronnen/grammaticalab/corpus/data/`) is **niet** gekoppeld aan de app of de bankbouw.
- Kwaliteitsgereedschap: `bronnen/grammaticalab/kwaliteit/` (zie README daar).

## 2. Negen onderwerpen en werkvormen

Onderwerpen: pv, wg, og, lv, mv, zn, lw, bn, vn. Niveaus: 1F, 2F, 3F.
Tabbladen/werkvormen in `app.js`: **Oefenen** (route per onderwerp, hulpniveau 0–2, alleen nagekeken zinnen, met "Eerst voordoen"), **Vrij proberen** (één stap, ook niet-nagekeken zinnen via de "ongezien"-schakelaar), **Uitleg** (stap voor stap), **Voor de docent**. (De opdracht sprak van drie werkvormen; de code kent bovenstaande tabbladen. Controleer met JT welke drie bedoeld zijn.)

## 3. Oefenbanken en kwaliteit

| Niveau | Zinnen (na #480) | Nagekeken (Oefenen) |
|---|---|---|
| 1F | 4959 | 478 |
| 2F | 5058 | 569 |
| 3F | 3991 | 498 |

- Nagekeken = 1.545 zinnen, **door AI nagekeken, niet door de docent** (de docent beoordeelde de logica; de ontleding niet).
- Overige ~12.500 zinnen: alleen Vrij proberen, automatisch gelabeld.
- #480 verwijderde ongeveer 115 zinnen (voor de laatste verfijning; daarna minder), allemaal niet-nagekeken; geen nagekeken zin verdween. Reden: zinnen met onherkende hoofdletterwoorden (landnamen, plaatsen), vaste uitdrukkingen of een werkwoord buiten het gezegde kregen te weinig betrouwbare labels en vallen nu uit de bank.

## 4. Corpus van 152.829 zinnen

- `treebanks.jsonl` 6.295 (Alpino 3.065, Lassy 2.812, e-ANS 418) + `tatoeba.jsonl.gz` 146.534 (CC BY 146.501, CC0 33). Ongewijzigd en volledig behouden.
- Analyse: `kwaliteit/corpus-analyse.json`, rapport `docs/CORPUSRAPPORT.md`. Klassen: hard 452, vermoed 26.591, handmatig 21.004, geen signaal 104.782 (geen signaal ≠ goed).
- 355 dubbele zinnen; 14.020 exacte overlappen met de live bank; 1 zin (`zc-38ae11b304`) staat ook in de beschermde lesmethode-csv en mag nooit mee.
- CC0: 50 in het bronbestand tegen 33 in `data/`: niet individueel nagegaan (zie `corpus/LICENTIES.md`).
- Status: niets geactiveerd.

## 5. Beschikbare controles

Zie sectie 9. Onafhankelijk: `bank_controle.py` (controleert de bank los van de generator), `corpus_analyse.py`, `valideer_beoordelingen.py`, 5 regressietests in `tests/kwaliteitsronde1.test.mjs`, 8 Python-tests in `tests/test_kwaliteit.py`.

## 6. Gevonden en opgeloste fouten (#480)

1. Werkwoord buiten het gezegde: wg/og/lv/mv/zn/lw/bn worden weggelaten (alleen als een gezegde gemarkeerd is).
2. Naam aan zinsbegin die als soortnaam kan voorkomen → twijfel (zn/lw/bn weg).
3. "het meer" met telwoord → geen zn/lw/bn.
4. Bezittelijk vnw alleen als er een zelfstandig naamwoord volgt.
5. pv-controletekst: "Dit is een vraag" alleen bij een vraagteken, anders "opdracht".

Verslag: `docs/KWALITEITSRAPPORT-OEFENBANK.md`, `docs/KRITIEKE-FOUTEN.md`.

## 7. Resterende risico's

- Taalnamen (31 zinnen, 4 nagekeken) en feestdagen/meerwoordnamen (~77) zijn als eigennaam gelabeld: besluit docent nodig.
- 1F-naamroute inconsistent: zn-vraag voor namen is beperkt (`EIGENNAAM_1F=7`) maar de lw/bn-route vraagt de zn-stap wel (24 nagekeken, 289 niet-nagekeken). Ontwerpbesluit.
- Bijwerking #480: welke "Tom …"-zinnen in 1F de zn-vraag krijgen is verschoven.
- Hoofdletter in og-feedback (144 zinnen), 62 dubbele zinsteksten (1F/2F), lw zonder zelfstandig naamwoord ("voor het eerst").
- De ontleding van de 1.545 nagekeken zinnen is nooit door de docent gecontroleerd.
- Geen CI-workflow draait de grammaticalab-tests; alleen handmatig.

## 8. Proefbatch 001

`kwaliteit/proefbatch/proefbatch-001.{jsonl,csv}`: 100 zinnen (risico geen signaal/handmatig/vermoed/hard = 40/25/25/10; niveaus 34/31/35; 11–12 per onderwerp). Alle beoordelingen leeg, `in_live_oefenbank` = false; `bouw_bank.py` leest de batch niet. Niets is beoordeeld of vrijgegeven. Werkwijze: `docs/BEOORDELINGSVOORSTEL.md`; alleen een docent-actor kan `docent_goedgekeurd` zetten.

## 9. Commando's (vanaf de repo-root)

```
node --test bronnen/grammaticalab/tests
python3 -m unittest bronnen/grammaticalab/tests/test_kwaliteit.py
python3 bronnen/grammaticalab/bouw/bouw_bank.py --check
python3 bronnen/grammaticalab/bouw/bouw_deellabs.py --check
python3 bronnen/grammaticalab/corpus/scripts/controleer_corpus.py
python3 bronnen/grammaticalab/kwaliteit/valideer_beoordelingen.py
python3 bronnen/grammaticalab/kwaliteit/bank_controle.py
python3 bronnen/grammaticalab/kwaliteit/corpus_analyse.py
python3 bronnen/grammaticalab/kwaliteit/proefbatch.py
python3 tools/controleer.py
gh workflow run bron-output-controle.yml --ref <branch>
gh workflow run controle-en-zip.yml --ref <branch>
```

## 10. Vervolgplan (kleine, losse taken; geen grote PR's)

Prioriteit 1 – Onafhankelijke controle bestaande bank
- 1a. `bank_controle.py` draaien en de resterende meldingen (taalnaam, feestdag, naamroute) aan JT voorleggen voor een besluit.
- 1b. Een onafhankelijke AI-agent de 1.545 nagekeken zinnen per niveau laten controleren (batches van ~100), zonder de generator als bron.

Prioriteit 2 – Proefbatch 001
- 2a. AI-beoordeling van de 100 zinnen volgens `BEOORDELINGSVOORSTEL.md` (status `ai_beoordeeld`, nooit docentgoedgekeurd).
- 2b. JT beoordeelt alleen twijfelgevallen en een steekproef.

Prioriteit 3 – Betere corpusclassificatie
- 3a. De 452 harde fouten en 26.591 vermoede fouten nalopen op de meest voorkomende patronen en regels toevoegen aan `corpus_analyse.py`.
- 3b. CC0 50-vs-33 uitzoeken.

Prioriteit 4 – Gecontroleerde uitbreiding
- 4a. Alleen zinnen met docentgoedkeuring of een bevestigde AI-beoordeling per kleine batch (≤100) naar de bank, via een aparte, kleine PR.

Prioriteit 5 – Uitleg en begeleide oefeningen
- 5a. Hints en feedback na fouten verbeteren, hoofdletter in og-feedback herstellen.

**Eerste concrete opdracht volgende ronde:** taak 1a + 2a: draai `bank_controle.py`, leg de drie ontwerpbesluiten voor aan JT, en voer daarna de AI-beoordeling van proefbatch 001 uit.

## Verwijzingen

PR #480 (gemerged), PR #481. Bronnen: `bronnen/grammaticalab/README.md`, `docs/KWALITEITSAUDIT-INTEGRATIE.md`, `docs/KWALITEITSRAPPORT-OEFENBANK.md`, `docs/CORPUSRAPPORT.md`, `docs/BEOORDELINGSVOORSTEL.md`, `docs/KRITIEKE-FOUTEN.md`, `corpus/LICENTIES.md`.
