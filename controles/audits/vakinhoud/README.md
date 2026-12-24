# Hulpscripts voor de audit Vakinhoud, uitleg en nakijken

Gemaakt bij de nulmeting van 24-12-2026. Ze lezen alleen en veranderen niets aan de site. Draai ze vanuit de map van het vak, bijvoorbeeld `site/scheikunde/`.

| Script | Wat het doet | Voorbeeld |
|---|---|---|
| `walk.py` | Haalt de uitlegstappen (`{t: …, p: …}`) uit een lab, zonder opmaak, om ze naast een bron te lezen. Slaat bestanden boven 400 kB over. | `python3 ../../controles/audits/vakinhoud/walk.py redox/app.js` |
| `gen.mjs` | Draait elke generator (`gen…`, `maak…`) van een `model.js` een aantal keer; telt fouten en lege velden en toont twee voorbeelden om na te rekenen. | `node ../../controles/audits/vakinhoud/gen.mjs evenwicht/model.js 300` |
| `kern.mjs` | Voor labs met `maakVraag(niveau)` en stappen met `type` en een antwoordindex: controleert dubbele opties en de index, toont een steekproef. | `node ../../controles/audits/vakinhoud/kern.mjs ontleden/kern.js 25` |
| `kern2.mjs` | Hetzelfde voor labs met stappen met `soort`, `opties` en `antwoord` (de meeste natuurkundelabs). | `node ../../controles/audits/vakinhoud/kern2.mjs warmtelab/kern.js 6 250 14` |
| `rond.mjs` | Afrondproef: vult het goede antwoord in, afgerond op 3 cijfers, 2 cijfers en 1 decimaal, en telt hoe vaak het lab dat fout rekent. | `node ../../controles/audits/vakinhoud/rond.mjs drijvenlab/kern.js` |
| `const.py` | Zoekt natuurconstanten (g, c, h, Nₐ, R …) in alle labs van natuurkunde en scheikunde en toont per lab welke waarden voorkomen. Draai vanuit de hoofdmap. | `python3 controles/audits/vakinhoud/const.py` |
| `bal.mjs` | Controleert of alle reactievergelijkingen in `site/gedeeld/chemiegegevens.js` kloppen en kleinste coëfficiënten hebben. | `node controles/audits/vakinhoud/bal.mjs` |

Een melding van een script is een aanwijzing, nog geen fout: bevestig het punt in de code of in de browser (README van de audits, §3).

Niet elk lab past op deze scripts. Labs van één groot html-bestand (zoals `stoffenlab.html`) en labs met een eigen opbouw (Buffers, Amfolyten, Elektrochemie) moet je apart openen.
