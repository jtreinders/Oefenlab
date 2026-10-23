# Weerlab — bron, bouwen en controleren

Stand: **fase 1** (alleen rekenkern). Er staat nog niets in `site/`. Ontwerp: `overdracht/weerlab/`.

Geen npm, geen framework, geen bouwstap op de hosting. Node is alleen nodig om de tests te draaien.

```sh
node bronnen/weerlab/tests/model.mjs     # wetenschappelijke tests van de rekenkern
node bronnen/weerlab/tests/rapport.mjs   # tabellen en grafiek in overdracht/weerlab/fase1/
python3 tools/controleer.py              # sitecontrole (ongewijzigd)
```

## Rekenkern (`kern/`)

| Bestand | Wat |
|---|---|
| `eenheden.mjs` | Constanten met eenheid en bron; schoolvuistregels (besluit B4: 1,0 en 0,5 °C per 100 m) voor teksten |
| `thermo.mjs` | Verzadigingsdampdruk (Bolton 1980), luchtdruk, mengverhouding, RV, dauwpunt, droog- en natadiabatische gradiënt |
| `landschap.mjs` | Vaste doorsnede van 50 km: zee tot 12 km, bergkam op 26 km, berghoogte 0–3000 m; zones zee/loef/lij |
| `pakketje.mjs` | Het luchtpakketje over de doorsnede: `simuleer(invoer)` → punten langs de doorsnede + samenvatting; `regenWoord()` |

Regels:
- De kern kent geen `document` of `window`. Pure functies; zelfde invoer geeft altijd dezelfde uitkomst.
- Het beeld (vanaf fase 2) leest de uitkomst en verandert niets aan de kern.
- Elke wijziging aan de kern: eerst `tests/model.mjs` laten slagen. De referentiewaarden komen uit `overdracht/weerlab/referentie-regenschaduw.md`; pas die alleen aan met een uitleg in de overdracht.

## Invoer van `simuleer`

| Veld | Standaard | Bereik |
|---|---|---|
| `temperatuur` | 15 °C | −10 – 35 |
| `rv` | 80 % | 1 – 100 (lucht boven zee) |
| `rvLand` | 50 % | 1 – 100 (landlucht bij aflandige wind; schematisch) |
| `berghoogte` | 1500 m | 0 – 3000 |
| `wind` | `aanlandig` | `aanlandig` / `aflandig` |
| `efficientie` | 1 | 0 – 1 (neerslagefficiëntie) |
| `stapKm`, `maxDz`, `uitvoerKm` | 0,01 km, 1 m, 0,25 km | rekenstap, hoogtestap, afstand tussen bewaarde punten |
