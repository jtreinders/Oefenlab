# Standaard: oefentoetsen en Zo leer je dit

Versie 24 december 2026, met JT doorgelopen en akkoord. Geldt voor de vragenbanken van *Oefentoetsen* (Toetslab) en de koppeling met de labs in `site/leren/labs.js`. Van de Examentrainer testen we hier alleen of vragen goed worden getoond en nagekeken (deel 3). De examenvragen zelf controleert JT in het project Toetsenbank. Bronnen: AGENTS.md §7, `site/toetslab/banken/LEESMIJ.txt` en #2088. ★ = nieuwe regel.

## Deel 1: is het lab verwerkt?

| Nr. | Regel | Bij afwijking |
|---|---|---|
| T1 | ★ Elk lab met leerstof hoort bij een vragenbank. Niet nodig bij spellen, hulpmiddelen (zoals de rekenmachine) en Proefjes. Kleine taallabs mogen samen één bank per onderwerp delen. | B |
| T2 | ★ Elk leerdoel dat je in het lab oefent, staat ook in de bank, met minstens drie vragen. | B |
| T3 | Heeft het lab een bank, dan staat het in `leren/labs.js` en heeft het de knop *Zo leer je dit*. | B |
| T4 | De link van een leerdoel gaat naar het juiste onderdeel van het juiste lab. | B |
| T5 | ★ Lab en toets gebruiken dezelfde begrippen, symbolen, eenheden en constanten. | B |
| T6 | ★ Is een animatie of uitleg in het lab hersteld of uitgebreid, dan zijn de vragen en beelden in de bank ook nagelopen. | B |

## Deel 2: kloppen de vragen?

| Nr. | Regel | Bij afwijking |
|---|---|---|
| T7 | Het antwoord klopt. Rekenvragen zijn met code nagerekend. | A |
| T8 | Er is precies één goed antwoord, of alle goede antwoorden tellen. Een redelijk afgerond antwoord is goed. | A |
| T9 | Het beeld bij de vraag klopt en verklapt het antwoord niet. | A |
| T10 | De uitleg past bij het antwoord. Eenheid en aantal cijfers kloppen. | A |
| T11 | De vraag past bij het gekozen niveau en leerjaar. | B |
| T12 | De vraag is op papier te maken: geen klikken, slepen of typen. De toets kan namelijk als Word-bestand worden gedownload. | B |
| T13 | Foute antwoorden zijn echte denkfouten. ★ Het goede antwoord valt niet op door lengte of plaats. | B |
| T14 | De taal is B1 en er staat geen lesmethode in. | C |

## Deel 3: Examentrainer

| Nr. | Regel | Bij afwijking |
|---|---|---|
| T15 | ★ De vraag is compleet te zien, met de juiste bron en afbeeldingen, en het nakijken volgt het correctievoorschrift. | A |

Een fout in de vraag zelf gaat naar de Toetsenbank, niet naar deze repository.

## Zo controleer je

1. **Deel 1 met een script:** leg `site/onderdelen.js`, `site/leren/labs.js` en de banken naast elkaar. Tel per vak: labs, labs met bank, leerdoelen met minder dan drie vragen.
2. **Bestaande tests:** draai de banktests in `bronnen/toetslab/tests/` en `python3 bronnen/toetslab/build.py --check`.
3. **Deel 2 lezen:** alle vragen van nieuwe of gewijzigde banken. Van de andere banken per audit een kwart.
4. **Eén toets per vak** maken in de browser en in Word downloaden.
5. **Examentrainer:** per vak één examen openen en van elke vraagsoort één vraag laten nakijken.

Pas herstel altijd toe in `bronnen/toetslab/src/` en bouw daarna opnieuw. Twijfel over de vakinhoud gaat naar JT.
