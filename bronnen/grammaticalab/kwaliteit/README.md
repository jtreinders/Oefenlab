# Kwaliteitsgereedschap Grammaticalab

| Bestand | Doel |
|---|---|
| `bank_controle.py` | Onafhankelijke controle van de live bank per onderwerp en niveau (`--json` voor het volledige rapport). |
| `corpus_analyse.py` | Reproduceerbare analyse van heel `corpus/data/` → `corpus-analyse.json`. |
| `proefbatch.py` | Maakt de proefbatch van 100 zinnen (deterministisch) in `proefbatch/`. |
| `beoordelingen.py` | Woordenlijst en regels van het beoordelingssysteem. |
| `valideer_beoordelingen.py` | Valideert beoordelingsbestanden en de proefbatch (AI nooit docentgoedgekeurd; batch niet in de bank). |
| `bank-controle-voor-fixes.json`, `bank-controle-na-fixes.json` | Uitkomst van `bank_controle.py` op `main` vóór en na PR #480. |

Rapporten: `../docs/KWALITEITSRAPPORT-OEFENBANK.md`, `CORPUSRAPPORT.md`, `BEOORDELINGSVOORSTEL.md`, `KRITIEKE-FOUTEN.md`.

De proefbatch is **niet** onderdeel van de live oefenbank: `bouw_bank.py` leest hem niet. `uitvoer/` wordt door git genegeerd.

Tests: `python3 -m unittest bronnen/grammaticalab/tests/test_kwaliteit.py`.
