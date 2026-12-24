# Standaard: informatie voor de docent

Versie 24 december 2026. Geldt voor het ingeklapte blok *Voor de docent* in elk lab. Bronnen: LABSTIJL.md §0, §4, §9 en §13, en het projectbesluit om geen lesmethodes te noemen. ★ = nieuwe regel.

Uitgangspunt: een collega die het lab niet kent, weet na één minuut of het past bij de les en waar hij op moet letten.

## Regels

| Nr. | Regel | Bij afwijking |
|---|---|---|
| D1 | Wat er staat, klopt met het lab zoals het nu is: onderdelen, niveaus, getallen en marges. | A |
| D2 | Een vereenvoudiging in het model die tot een verkeerd idee kan leiden, staat erbij. | A |
| D3 | Het blok is er, staat onderaan en is bij het openen dicht. | B |
| D4 | Er staat geen lesmethode, hoofdstuk of paragraaf in. | B |
| D5 | Bronnen van gegevens en beelden staan erin, of er staat waar je ze vindt. | B |
| D6 | Bij een deeltjesbeeld of schema staat wat het voorstelt en hoe het telt. | B |
| D7 | ★ Er staat voor welk niveau het lab is, wat de verschillen tussen de niveaus zijn en bij welke leerdoelen of welk examenprogramma het past. | B |
| D8 | ★ Er staat hoe het lab nakijkt: marges, wat ook goed is en wanneer een onderdeel *beheerst* is. | B |
| D9 | ★ Stof die geen examenstof is, is zo benoemd. | B |
| D10 | ★ Staan er rechtstreekse links naar een onderdeel in, dan werken ze. | B |
| D11 | De tekst is kort en gewoon Nederlands, zonder bestandsnamen, code of issuenummers. | C |

## Zo controleer je

1. **Zoeken met een script:** labs zonder blok (`tools/controleer.py` meldt dat alleen bij labs met `lab.css`) en namen van lesmethodes, *hoofdstuk* en *paragraaf*. Kijk ook in losse js-bestanden, want niet elk blok staat in de html. Let op gewone woorden die op een methodenaam lijken, zoals een nova in de sterrenkunde.
2. **Lees het blok naast het lab.** Controleer per blok minstens één marge, één niveauverschil en één modelgrens in het lab of in de code.
3. **Klik elke link aan.**
