# Zo bouw je het Toetslab opnieuw

Nodig: Python 3. Voor de tests ook Node met Playwright en Chromium.

## Wat er in de map staat

| Bestand of map | Inhoud |
|---|---|
| `src/engine.js` | De motor: vraagsoorten, nakijken, berekenvragen, analyse en adviezen. |
| `src/shell.html` | Het HTML-geraamte. |
| `src/style.css` | De stijl van het Toetslab. |
| `src/banken/*.vragen.js` | Eén bestand per onderwerp. Het formaat staat in `src/banken/LEESMIJ.txt`. |
| `src/banken/_beelden.js` | Gedeelde afbeeldingen, zoals de gevarensymbolen. |
| `oefenlab-full.css` | Kopie van de site-stijl, alleen voor de losse versie. |
| `media/spijsvertering-plaat.jpg` | Wordt alleen in de losse versie ingebouwd. Op de site staat het bestand al bij het Spijsverteringslab. |

## Bouwen

```bash
python3 build.py
```

`build.py` werkt met relatieve paden. Je start het vanuit deze map.

Het resultaat:
- `out/site/toetslab/toetslab.html` en `out/site/toetslab/banken/*`: dit gaat naar `site/toetslab/`.
- `out/toetslab.html`: de losse versie, met alles in één bestand. Die laadt Google Fonts.

Bij het bouwen toont het script per bank:
- het aantal vragen;
- de RTTI-verdeling;
- hoeveel meerkeuzevragen een foutsoort hebben.

## Een nieuwe bank toevoegen

1. Maak `src/banken/<onderwerp>.vragen.js` volgens `LEESMIJ.txt`. Je kunt een bestaande bank als voorbeeld nemen.
2. Bouw opnieuw. `build.py` neemt alle `*.vragen.js` vanzelf mee, ook in `toetslab.html`.
3. Draai de tests.

## Testen

Pas in de scripts het pad aan: ze verwijzen nu naar `/home/claude/toetslab/out/toetslab.html`.

```bash
NODE_PATH=$(npm root -g) node tests/tl1.js   # alle vragen goed beantwoorden: maximale score
NODE_PATH=$(npm root -g) node tests/tl4.js   # berekenvragen per toets, deelpunten, telefoonbreedte
NODE_PATH=$(npm root -g) node tests/tl5.js   # formulecontrole en gericht oefenen
NODE_PATH=$(npm root -g) node tests/tl6.js   # adviezen na de toets
NODE_PATH=$(npm root -g) node tests/tl8.js   # exact nakijken en figuurvragen
```
