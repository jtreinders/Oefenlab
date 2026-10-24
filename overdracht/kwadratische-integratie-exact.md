# Integratie exacte antwoordcontrole — testoverdracht

24 oktober 2026. Eigen testbranch `test/kwadratische-integratie-exact`, rechtstreeks vanaf `f20dc23e59c28f5a46ab41aec876c9aac1b955bb` (PR #147). Concept-PR gericht op `feat/kwadratische-integratie-exact`. PR #144, #145 en #146, gedeelde sitebestanden, workflows en publicatie blijven ongewijzigd. Niet mergen of publiceren.

## Bevindingen en herstel

- **Werkelijke koppeling bevestigd:** Controleer gebruikt `KwadratischeExact.checkQuadraticAnswers` met modus `exact`. De browsermassatest registreert de aanroepen en laat de oude `Quadratic.check` expres falen zodra deze wordt gebruikt. Antwoorden zoals `2/1` worden via de echte knop gecontroleerd; de oude `Number`-controle zou die afkeuren.
- **Ongeldige invoer:** gaf eerder dezelfde algemene melding als een inhoudelijk fout antwoord. Nu verschijnt een aparte melding met de parserreden en invoervoorbeelden. Het eerste ongeldige vak krijgt focus; ongeldige vakken krijgen `aria-invalid`. Opnieuw en Volgende wissen die markering. Ongeldige, niet-lege invoer blijft een foutpoging; later goed telt met hulp. Lege invoer telt niet.
- **Tekstvelden:** de integratie veranderde het invoertype, terwijl de opmaak alleen numerieke velden behandelde. De tekstvelden hebben nu expliciete randen, binnenruimte en een begrensde breedte. Ook de onderwerpkeuze krijgt expliciete zichtbare toetsenbordfocus.
- **Didactiek:** toegevoegd hoe een leerling breuken, negatieve getallen, `sqrt(...)`, `√`, hele tellers en twee afzonderlijke ±-antwoorden invoert. Discriminant en reële oplossingen worden uitgelegd. De instructie maakt duidelijk dat kommagetallen en ± in een antwoordvak niet worden herkend.
- **Score behouden:** zelfstandig goed zonder eerdere fout/hulp; na Hint, fout of Opnieuw goed met hulp. Herhaald controleren, Hint en Opnieuw na afronden leveren geen extra punten. Volgende begint een nieuwe beoordeling en bewaart totalen. Hint/Opnieuw schrijven nu ook direct de status weg. Herladen bewaart totalen en start, zoals voorheen, een nieuwe opgave.

`exact.js` en `rekenen.js` zijn niet veranderd: voor de bestaande opgaven zijn geen reken- of equivalentiefouten gevonden. De bronbestanden zijn de direct gebruikte scripts naast de HTML; er is geen bouwstap.

## Didactische controle voor 3 vwo

Alle bestaande uitgewerkte voorbeelden zijn algebraïsch nagelopen. Alle zeven generatoren zijn daarnaast met elk 1.000 opgaven getest: de getoonde vergelijking is op vijf waarden onafhankelijk geëvalueerd en vergeleken met de coëfficiënten, en elke berekende oplossing is terug ingevuld. Dezelfde zeven categorieën zijn met nog eens 1.000 opgaven per categorie via Controleer in Chromium getest.

| Onderwerp | Gecontroleerd aandachtspunt |
| --- | --- |
| Herleiden | Beide varianten, haakjes uitwerken en alle termen naar links brengen |
| Bordjes | Delen door positieve/negatieve factor, beide wortels, één oplossing bij kwadraat nul |
| Gemeenschappelijke factor | Niet door x delen; nul blijft een oplossing, ook bij een dubbele nulwortel |
| Merkwaardige producten | Verschil van kwadraten en volledig kwadraat, inclusief één oplossing |
| Factoren | Elke factor afzonderlijk nul stellen; niet beide tegelijk |
| Kwadraat afsplitsen | Helft van b, hetzelfde kwadraat aan beide kanten toevoegen, beide wortels |
| abc-formule | Tekens van a/b/c, b² − 4ac, hele teller delen door 2a |

De huidige generatoren leveren gehele oplossingen. Breuken en irrationale oplossingen worden apart met vaste vergelijkingen getest, inclusief negatieve a en de nuloplossing. De rekenlogica en verkenner behandelen D<0, D=0 en D>0. **Er is nog geen oefengenerator of leerlingbediening voor nul reële oplossingen.** De oude overdracht suggereerde ten onrechte dat een lege oplossingenset via Controleer kon worden gecontroleerd: de lege-invoervalidatie houdt dit juist tegen. Dat gedrag blijft passend bij de huidige generatoren.

De uitleg is concreet gehouden met invoervoorbeelden. Bij `-1 ± √2` gaan de min- en plusvariant in aparte vakken; `±` is geen derde bewerking. Voor `(1+√5)/2` moet de hele teller tussen haakjes. `2√2` betekent vermenigvuldigen. De leerling wordt niet gevraagd afrondingen als exacte antwoorden te gebruiken. Een lesproef met leerlingen is nog niet uitgevoerd.

## Parsergrenzen

Ondersteund: gehele getallen, breuken, negatieve tekens (ook −), spaties, haakjes, +/−/*//, impliciete vermenigvuldiging vóór haakjes/wortels en één soort vereenvoudigde wortelterm. Bijvoorbeeld `√8 = 2√2`, `(1+√5)/2`, `3/4-√3/2`. Volgorde van de oplossingen is vrij; elke verschillende oplossing precies eenmaal.

Nog niet ondersteund in exacte modus:

- Decimale notatie, met punt én komma (`0.5`, `0,5`), wetenschappelijke notatie, machten en variabelen (`x=...`). Gebruik `1/2`.
- `±`, meerdere oplossingen in één vak of verzamelingsnotatie. Vul de oplossingen afzonderlijk in.
- Een irrationale wortelterm in de noemer (`1/√2`); gebruik `√2/2`. Een noemer die tot een rationaal getal vereenvoudigt, zoals `√4`, werkt wel.
- Wortels van niet-gehele getallen (`√(1/2)`), negatieve getallen of geneste irrationale wortels.
- Sommen/producten met verschillende overblijvende wortelsoorten (`√2+√3`, `√2*√3`), ook als het resultaat anders te herschrijven is.
- Meer dan 120 invoertekens, radicanden boven 1.000.000 en gehele tussenwaarden buiten het veilige JavaScript-integerbereik. Dit is geen algemene computeralgebraparser.

`checkQuadraticAnswers` vereist gehele veilige coëfficiënten met a≠0. De bestaande numerieke verkenner accepteert ook niet-gehele coëfficiënten en a=0; deze gebruikt `Quadratic.solve`, niet de exacte antwoordparser. De afgeronde parsermodus bestaat als reken-API maar is niet aangesloten op Controleer.

## Validatie en beperkingen

Zie `bronnen/kwadratische-vergelijkingen/TESTPLAN.md` voor opdrachten en resultaten. Wisselen tussen Uitleg, Oefenen en Vrij proberen bewaart invoer, opgave, hints, feedback, score en vrije coëfficiënten binnen de geopende pagina. Op 390, 768, 1280 en 1920 px worden alle werkvormen op overloop gecontroleerd. Toetsenbordcontroles gebruiken Tab, Enter, spatie, pijltjestoetsen en Escape.

Chromium-emulatie vervangt geen echte telefoon, Safari/Firefox, schermlezer of lesproef. De methodekeuze- en aparte grafiekmodule uit andere PR’s zijn niet gekoppeld en zijn geen onderdeel van deze testbranch.
