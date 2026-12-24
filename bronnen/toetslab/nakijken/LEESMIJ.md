# Vragenbanken vakinhoudelijk nakijken (#2088)

Twee hulpmiddelen. Het zijn geen tests: ze helpen bij het lezen.

```sh
node bronnen/toetslab/nakijken/dump.cjs bronnen/toetslab/src/banken/<bank>.vragen.js
node bronnen/toetslab/nakijken/tolerantie.cjs bronnen/toetslab/src/banken/*.vragen.js
```

## Waar je per vraag op let
- Klopt het antwoord? Reken rekenvragen na.
- Is er precies één goed antwoord?
- Kloppen eenheid en significantie? Het netjes afgeronde antwoord moet binnen de marge `tol` vallen.
  `tol` is een vast getal in de eenheid van het antwoord, geen percentage. Zonder `tol` is de marge 2%.
- Past de uitleg bij het antwoord, met dezelfde getallen?
- Is de vraag op papier te begrijpen, zonder het lab of het scherm?

## Stand
| vak | stand | PR |
|---|---|---|
| natuurkunde (22 vaste banken, 668 vragen) | nagekeken 24-12-2026 | #2272; twijfelpunten in #2273 |
| scheikunde | nog niet | |
| wiskunde | nog niet | |
| biologie | nog niet | |
| de rest | nog niet | |

De banken met een generator (Krachten, Vergelijkingen, Vlakke figuren, Stoffenlab, Scheidingslab) hebben
eigen modeltests in `bronnen/toetslab/tests/`. Die zijn niet vraag voor vraag gelezen.

## Wat bij natuurkunde is hersteld
- **Te krappe marge** (het antwoord uit de eigen uitleg werd fout gerekend): Energiebanden eb02, eb08, eb15,
  eb16; Impuls ib16; Natuurwetten nw15; Relativiteit rl12; Krachten vwo 3 kv04, kv26, kv52.
- **Vakinhoud:** Relativiteit rl12 noemde 2,2 μs de halveringstijd van het muon; dat is de gemiddelde
  levensduur. Spectrum sp12: de uitkomst is 658 nm, niet 657 nm.
- **Eenduidig:** Gravitatie gr26 (baansnelheid in plaats van snelheid).
- **Op papier te begrijpen:** Geluid ge11 en ge27, Quantummechanica qm02, Starten met NaSk o2.
