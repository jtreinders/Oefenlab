# Voorstel: beoordeling van corpuszinnen door AI-agents en docent

Doel: AI-agents controleren batches; de docent beoordeelt alleen twijfelgevallen en steekproeven. Niets komt automatisch in de live bank.
Dit is een voorstel plus een eerste implementatie van de regels (`kwaliteit/beoordelingen.py`, `valideer_beoordelingen.py`, getest in `tests/test_kwaliteit.py`).

## Principes

1. **Aparte statussen** per aspect; nooit één samengestelde "goed".
2. **Elke uitspraak bewaart wie of wat hem deed** (script, AI met model, docent), met datum en toelichting. De log is append-only.
3. **AI-oordelen heten nooit docentgoedgekeurd.** Alleen een regel met `actor.soort = "docent"` kan `vrijgave = docent_goedgekeurd` zetten; de validator weigert alles anders.
4. **Vrijgave is een eigen stap**, los van de inhoudelijke aspecten. Een zin kan inhoudelijk "geschikt" zijn en toch niet vrijgegeven.
5. Geen signaal van een script is geen oordeel (zie `CORPUSRAPPORT.md`).

## Statussen (aspecten)

| Aspect | Waarden | Wie mag |
|---|---|---|
| `inhoud` (geschikt voor leerlingen) | geschikt · ongeschikt · twijfel | script (voorselectie), AI, docent |
| `ontleding` (per element: pv, wg, og, lv, mv, woordsoorten, eigennamen) | klopt · fout · twijfel | AI, docent |
| `onderwerp:<pv|wg|og|lv|mv|zn|lw|bn|vn>` (geschikt per oefenonderwerp) | geschikt · ongeschikt · twijfel | AI, docent |
| `niveau` (referentieniveau) | 1F · 2F · 3F · te_moeilijk · twijfel | AI, docent |
| `herkomst_licentie` | in_orde · probleem · twijfel | script, AI, docent |
| `vrijgave` | docent_goedgekeurd · afgewezen · uitgesteld | `docent_goedgekeurd`: **alleen docent** |

Regelvorm (JSONL, veld `beoordelingen` per zin):

```json
{"aspect": "ontleding", "element": "og", "waarde": "klopt",
 "actor": {"soort": "ai", "naam": "agent-ontleding-1", "model": "<modelnaam>", "versie": "prompt-v1"},
 "datum": "2026-11-15", "opmerking": "onderwerp = 'Tom en Anna'"}
```

## Afgeleide status per aspect

- `ai_een_oordeel`: één AI heeft geoordeeld → tweede, **onafhankelijke** AI-ronde nodig (ander model of andere prompt, zonder het eerste oordeel te zien).
- `ai_voorgesteld`: twee onafhankelijke AI-actoren zijn het eens.
- `ai_oneens` of `twijfel`: naar de docent.
- `docent`: laatste docentregel wint en overschrijft AI.
- Een AI-oordeel "ongeschikt/fout/probleem" gaat altijd naar de docent, zodat afwijzingen niet ongezien blijven en patronen in fouten zichtbaar worden.

## Werkwijze per batch

1. **Script-voorronde** (`corpus_analyse.py`): hard → uitgesloten van de batch; vermoed/handmatig → gerichte AI-vragen; geen signaal → standaardronde.
2. **AI-ronde 1** (3 aparte agents, steeds 1 aspect): inhoud + herkomst, ontleding, onderwerp+niveau. Elke agent krijgt de zin, het corpusantwoord en het criterium, en schrijft regels volgens het schema.
3. **AI-ronde 2** (onafhankelijk): andere agent/model beoordeelt dezelfde aspecten **zonder** ronde 1 te zien. Agent mag de ontleding zelf opnieuw afleiden, niet het corpusantwoord overnemen.
4. **Automatische vergelijking:** `ai_voorgesteld` waar beide eens zijn; de rest naar de docent. Daarnaast steekproef.
5. **Docent:**
   - alle `ai_oneens`/`twijfel` en alle "ongeschikt/fout";
   - een steekproef van `ai_voorgesteld` (voorstel: 10 % per batch, minimaal 30 zinnen, gespreid over onderwerp en bron, plus alle zinnen met inhoudssignaal);
   - een batchbesluit: als de steekproef ≥ 98 % klopt, mag de docent de rest van de batch in één keer vrijgeven (`vrijgave` met actor docent, `opmerking = "batchbesluit, steekproef n=…"`); anders volgt een herbeoordeling van de batch.
6. **Vrijgave** naar de bank loopt via een aparte, nog te bouwen stap (`bouw_bank.py` leest nu alleen `kandidaten.json.gz` en `review/`). Alleen zinnen met `vrijgave = docent_goedgekeurd` komen daarvoor in aanmerking, en de bank-tests (zero tolerance bij nagekeken zinnen) blijven gelden.

## Dubbel gebruikte bronnen

- Dezelfde AI-agent mag een zin niet voor hetzelfde aspect twee keer tellen: `afgeleide_status` telt unieke `(naam, model)`.
- Het modelveld is verplicht voor AI-actoren, zodat te zien is welke modelversie een oordeel gaf.

## Risicocategorieën voor steekproeven

Uit de corpusanalyse: *inhoud* (WEG-lijsten, thema's), *eigennaam* (twijfelnaam, taalnaam, feestdag), *ontleding* (werkwoord buiten gezegde, samengestelde zin, bezittelijk),
*taal* (zeldzaam woord, dubbel woord), *licentie* (lesmethode, herkomst). De proefbatch trekt uit al deze klassen.

## Proefbatch 001

`kwaliteit/proefbatch/proefbatch-001.jsonl` (+ `.csv` voor de docent), 100 zinnen, deterministisch gemaakt met `kwaliteit/proefbatch.py`.

- Risico: 40 geen signaal, 25 handmatig, 25 vermoed, 10 hard.
- Sets: 42 tatoeba-aanbevolen, 20 tatoeba-overig, 23 open-aanbevolen, 15 open-overig. Licenties: 62 CC BY 2.0 FR, 38 CC BY-SA 4.0.
- Niveaus: 34 × 1F, 31 × 2F, 35 × 3F. Onderwerpen: 11–12 per onderwerp (`gekozen_voor_onderwerp`).
- Alle `beoordelingen` zijn leeg. `in_live_oefenbank` is overal `false`.
- Nog niet in de live bank: de batch staat buiten `site/`, `bouw_bank.py` leest hem niet, en `valideer_beoordelingen.py` (en een test) controleert dat geen zin ook in de bank of in de lesmethode-csv staat.
- Gebruik: laat twee AI-agents de batch beoordelen (ronde 1 en 2), laat de docent de twijfelgevallen en een steekproef doen, en meet hoeveel de AI-oordelen afwijken van de docent. Die uitkomst bepaalt of de batchgrootte omhoog mag.

## Nog te besluiten (docent)

- Drempel van de steekproef (hier 98 %).
- Taalnamen, feestdagen en meerwoordnamen (zie `KRITIEKE-FOUTEN.md`).
- Of een tweede AI-ronde verplicht is voor `inhoud`, of dat één ronde plus steekproef volstaat.
