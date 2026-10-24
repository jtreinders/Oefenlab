# Integratie exacte antwoordcontrole — testoverdracht

Actuele status: zie [definitieve eindcontrole PR #150](kwadratische-eindcontrole-pr150.md).
Onderstaande tekst beschrijft de historische fase; openstaande integratietests
zijn waar vermeld door die eindcontrole vervangen.

Testbranch `test/kwadratische-integratie-f20dc23`, rechtstreeks vanaf
`f20dc23e59c28f5a46ab41aec876c9aac1b955bb` (PR #147).
Doelbranch: `feat/kwadratische-integratie-exact`. PR #144, #145 en #146 blijven ongewijzigd.
Niet mergen of publiceren.

## Wijzigingen

- Alleen de labpagina, bijbehorende tests en overdracht aangepast. Geen gedeelde websitebestanden.
- Uitleg voor 3 vwo over exacte breuken, wortels, de hele teller tussen haakjes,
  aparte antwoorden bij ± en de betekenis van de discriminant en reële oplossingen.
- Ongeldige syntaxis geeft de parsermelding met invoervoorbeeld en telt niet als
  beoordeelde opgave. Een geldig maar onjuist antwoord telt wel als fout en maakt
  een later goed antwoord tot goed met hulp.
- Expliciete keuze ‘Geen reële oplossingen’. Combineren met ingevulde antwoorden
  geeft een melding. Leeg controleren zonder deze keuze blijft een invoermelding.
- Tekstvelden passen binnen een smal scherm en hebben dezelfde invoerrand als
  de andere velden. De onderwerpkeuze heeft een zichtbare toetsenbordfocus.
- De bestaande scorelogica en alle zeven generatoren behouden. Controleer gebruikt
  `KwadratischeExact.checkQuadraticAnswers(..., 'exact')`; de browser test dit
  met een teller rond de echte functie, inclusief breuk- en wortelantwoorden.

## Didactische controle

De getoonde vergelijkingen van 7.000 reproduceerbare generatoropgaven zijn op vijf
onafhankelijke x-waarden vergeleken met hun coëfficiënten. Alle gegenereerde wortels
voldoen bij substitutie. De bestaande uitgewerkte voorbeelden voor nulproductregel,
kwadraat afsplitsen, abc-formule, herleiden, bordjes, gemeenschappelijke factor en
merkwaardige producten zijn algebraïsch correct. De generatoren leveren alleen
gehele oplossingen en minstens één reële oplossing. De nieuwe integratietests
behandelen breuken, irrationale wortels en nul oplossingen daarom afzonderlijk;
de opgavenbank is niet uitgebreid.

Instructie: breuken als `-3/4`, wortels als `sqrt(2)` of `√2`, twee oplossingen in
aparte vakken. `(1+sqrt(5))/2` deelt de hele teller; `1+sqrt(5)/2` deelt alleen de
wortelterm. ± blijft leesnotatie in de formule en is geen invoer voor één antwoord.

## Parsergrenzen

Ondersteund: gehele getallen, rationale breuken, haakjes, plus/min, producten en
quotiënten met rationale noemer, impliciet product vóór haakjes/wortels, Unicode
minteken, vereenvoudigbare wortels en één soort irrationale wortelterm per tussenresultaat.
De volgorde van antwoorden maakt niet uit; herhaalde oplossingen zijn onjuist.

Niet ondersteund (reproduceerbaar getest):

- Decimale punt of komma: `0.5`, `0,5` (schrijf `1/2`).
- `x=2`, ±, machten met `^`, andere variabelen of functies.
- Negatieve of niet-gehele radicanden: `sqrt(-1)`, `sqrt(1/2)`.
- Een wortelterm in de noemer: `1/sqrt(2)` (schrijf `sqrt(2)/2`).
- Verschillende worteltermen samen: `sqrt(2)+sqrt(3)` en
  `sqrt(2)*sqrt(3)` (de laatste kan als `sqrt(6)`).
- Radicanden boven 1.000.000, invoer langer dan 120 tekens en berekeningen
  buiten het veilige gehele JavaScript-bereik. Delen door nul is ongeldig.

De exacte controle vereist gehele a, b en c en a ≠ 0. De vrije grafiekverkenner
gebruikt de bestaande numerieke rekenmodule en accepteert ook decimalen en a = 0.
Dit zijn verschillende functies; de oefengeneratoren voldoen aan de exacte grenzen.

## Score en bewaren

Eerste juiste antwoord: zelfstandig goed. Na hint, fout of Opnieuw: goed met hulp.
Herhaald controleren na afronden telt niet dubbel. Opnieuw bewaart de beoordeling
van dezelfde opgave; Volgende begint een nieuwe opgave. Wisselen tussen werkvormen
bewaart opgave, antwoorden, score en grafiekinvoer. Herladen bewaart de scoretotalen;
het herstellen van een onafgemaakte opgave of grafiekinvoer na herladen valt buiten
de bestaande opslagfunctie. Opslagblokkade verhindert oefenen niet.

Zie `bronnen/kwadratische-vergelijkingen/TESTPLAN.md` voor uitvoeren en resultaten.
