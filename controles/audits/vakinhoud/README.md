# Hulpscripts voor de audit Vakinhoud, uitleg en nakijken

Gemaakt bij de nulmeting van 24-12-2026 (twee rondes). Ze lezen alleen en veranderen niets aan de site. Draai ze vanuit de map van het vak, bijvoorbeeld `site/scheikunde/`.

| Script | Wat het doet | Voorbeeld |
|---|---|---|
| `walk.py` | Haalt de uitlegstappen (`{t: …, p: …}`) uit een lab, zonder opmaak, om ze naast een bron te lezen. Slaat bestanden boven 400 kB over. | `python3 ../../controles/audits/vakinhoud/walk.py redox/app.js` |
| `gen.mjs` | Draait elke generator (`gen…`, `maak…`) van een `model.js` een aantal keer; telt fouten en lege velden en toont twee voorbeelden om na te rekenen. | `node ../../controles/audits/vakinhoud/gen.mjs evenwicht/model.js 300` |
| `kern.mjs` | Voor labs met `maakVraag(niveau)` en stappen met `type` en een antwoordindex: controleert dubbele opties en de index, toont een steekproef. | `node ../../controles/audits/vakinhoud/kern.mjs ontleden/kern.js 25` |
| `kern2.mjs` | Hetzelfde voor labs met stappen met `soort`, `opties` en `antwoord` (de meeste natuurkundelabs). | `node ../../controles/audits/vakinhoud/kern2.mjs warmtelab/kern.js 6 250 14` |
| `rond.mjs` | Afrondproef: vult het goede antwoord in, afgerond op 3 cijfers, 2 cijfers en 1 decimaal, en telt hoe vaak het lab dat fout rekent. | `node ../../controles/audits/vakinhoud/rond.mjs drijvenlab/kern.js` |
| `const.py` | Zoekt natuurconstanten (g, c, h, Nₐ, R …) in alle labs van natuurkunde en scheikunde en toont per lab welke waarden voorkomen. Draai vanuit de hoofdmap. | `python3 controles/audits/vakinhoud/const.py` |
| `bal.mjs` | Controleert of alle reactievergelijkingen in `site/gedeeld/chemiegegevens.js` kloppen en kleinste coëfficiënten hebben. | `node controles/audits/vakinhoud/bal.mjs` |
| `fam.mjs` | Voor labs met `GENERATORS`, `LEVELS` en `controleer` in `model.js` (Gravitatie, Impuls, Relativiteit, Energiebanden, Kern- en deeltjesprocessen, Natuurwetten): per generator één voorbeeld, plus de afrondproef en de proef met het antwoord 0. | `node ../../controles/audits/vakinhoud/fam.mjs gravitatielab/model.js 100 250` |
| `uni.mjs` | Probeert zelf de opbouw te herkennen (`maakVraag` per niveau, stappen met opties of een getal) en zoekt de nakijkfunctie die het exacte antwoord goed rekent. Gebruik dit als de andere scripts niet passen. | `node ../../controles/audits/vakinhoud/uni.mjs magnetismelab/kern.js 150 240 16` |
| `ronde.mjs` | Voor labs met `maakRonde`, `ONDERDELEN` en `UITLEG` (Starten met NaSk, Meetinstrumenten, Onderzoeken, Veilig werken): toont de uitleg en telt de vragen. | `node ../../controles/audits/vakinhoud/ronde.mjs meetinstrumenten/kern.js 14 230 185` |
| `maak.mjs` | Voor labs met `LEVELS` waarin elke level een lijst `maak` met vraagfuncties heeft (Radioactief verval, Kernsplijting en kernfusie). | `node ../../controles/audits/vakinhoud/maak.mjs natuurkunde/radioactief-verval/inhoud.js 60 230` (vanuit `site/`) |
| `lees.mjs` | Invoerproef: geeft vijftien schrijfwijzen van een getal aan elke `leesGetal` in natuurkunde en scheikunde en toont per groep labs wat niet wordt gelezen zoals bedoeld. Draai vanuit `site/`. | `node ../controles/audits/vakinhoud/lees.mjs` |
| `uitleg.py` | Opent een lab in de browser (Playwright, lokale server op poort 8765 in `site/`), klikt op *Uitleg* en daarna steeds op *Volgende*, en toont de tekst. Voor labs van één groot html-bestand. | `python3 ../controles/audits/vakinhoud/uitleg.py natuurkunde/druk.html 230 30` (vanuit `site/`) |

Sinds 25-12-2026 lezen en kijken 22 labs getallen na met `site/gedeeld/nakijken.js` (PR #2297). De afrondproef en de invoerproef horen daar op 0 afgekeurde stappen uit te komen; de uitzonderingen staan in de standaard bij V2 (afleesvragen, gemiddelden, massadefect, herkende denkfout).

Een melding van een script is een aanwijzing, nog geen fout: bevestig het punt in de code of in de browser (README van de audits, §3).

Niet elk lab past op deze scripts. Labs met een eigen opbouw (Buffers, Amfolyten, Elektrochemie, Quantummechanica, Stroomnet en transformator) moet je apart openen. Let op bij `kern2.mjs`, `uni.mjs` en `ronde.mjs`: het teken < in een antwoordoptie en opties met een eigen waarde (`v`) geven soms een valse melding 'keuzefout'. Kijk dan in de code.

## Aangevuld op 26-12-2026 (derde vervolg)

Deze vier scripts openen het lab in de browser (Playwright, lokale server op poort 8765 in `site/`) en zetten tijdens de test één regel in de pagina om bij de vragen te kunnen; het bestand in `site/` verandert niet. Draai ze vanuit `controles/audits/vakinhoud/`.

| Script | Wat het doet |
|---|---|
| `hefbomen.py` | Zet alle 68 verschillende oefenopgaven van Hefbomen en katrollen in `/tmp/hefbomen.json`, met antwoord, marge, gegevens en uitwerking, om ze na te lezen. |
| `kracht-beweging.py` | Maakt per niveau 250 vragen van Kracht, beweging en energie en zet ze in `/tmp/kracht-beweging.json`. |
| `kracht-beweging-narekenen.py` | Rekent elke getalstap uit dat bestand opnieuw uit met de getallen uit de vraagtekst. Tussenstappen die het script niet kent, meldt het als *afwijkend*: kijk die na in de vraag. |
| `formules.py` | Zet alle 169 stoffen van Formules en namen in `/tmp/formules.json` (formule, naam, goedgerekende varianten en de gebruikte ionen). |

Duizendtallen zoeken: `grep -rn "toLocaleString('nl-NL'" site/<vak>` vindt de plekken waar een lab een getal van 1000 of meer met een punt kan schrijven. Na `.replace(/\./g,'\u00a0')` staat er een spatie.

## Aangevuld op 26-12-2026 (vierde vervolg)

| Script | Wat het doet |
|---|---|
| `massa.py` | Maakt 2000 vragen van Massa en massapercentage in de browser en zet ze met de tabellen (atoommassa's, molecuulmassa's, massapercentages, verbrandingsreacties) in `/tmp/massa.json`. Draai vanuit `controles/audits/vakinhoud/`, met de lokale server op poort 8765 in `site/`. |
| `massa-narekenen.py` | Rekent alles uit dat bestand opnieuw uit met een eigen tabel van atoommassa's en controleert elke reactie op balans. |

## Aangevuld op 26-12-2026 (vijfde vervolg)

Zelfde aanpak als hierboven: het lab maakt de vragen in de browser (lokale server op poort 8765 in `site/`), het script zet ze in `/tmp` en een tweede script rekent ze na. Draai ze vanuit `controles/audits/vakinhoud/`.

| Script | Wat het doet |
|---|---|
| `veren.py` en `veren-narekenen.py` | Veren en krachtmeters, niveau 1 tot en met 4: 300 opgaven per niveau. Het tweede script leest de wijzer en de grafieklijn uit de tekening en vergelijkt die met het antwoord. |
| `krachten-samenstellen.py` en `krachten-samenstellen-narekenen.py` | Krachten samenstellen: 250 opgaven per onderdeel. Rekent de resultante, de ontbinding en de schaal na en zet de redeneervragen in `/tmp/krachten-samenstellen-redeneren.json` om te lezen. |
| `krachten-tekenen.py` | Krachten tekenen: 200 opgaven per niveau in `/tmp/krachten-tekenen.json`. |
| `stroomnet.mjs` | Stroomnet en transformator: de rekenvragen van het tabblad Oefenen (via de oefenmotor van techniek) in `/tmp/stroomnet.json`. Let op: `questions.js` bevat ook een oudere functie `makeQuestion`; die gebruikt de pagina niet meer. |
| `water.py` | Water: 300 vragen per onderdeel in `/tmp/water.json`. |
| `reactievergelijkingen.py` | Reactievergelijkingen: telt alle atomen van de telvragen opnieuw met een eigen formule-ontleder. |

