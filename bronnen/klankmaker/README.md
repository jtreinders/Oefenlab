# Klankmaker

Bron van `site/nederlands/taallabs/klankmaker/`.

- `motor/` in de site is de klankmotor van Pink Trombone (Neil Thapen, 2017, MIT-licentie), uit het npm-pakket
  `pink-trombone-mod` 0.1.0 van Christian d'Heureuse. Alleen de motorbestanden zijn overgenomen; de importpaden kregen `.js`.
  De licentie staat in `motor/LICENSE.md` en moet daar blijven staan.
- `kalibreer.mjs` zoekt per klinker de stand van de motor waarbij de formanten F1 en F2 het dichtst bij een Nederlandse
  mannenstem liggen, en schrijft `klinkers.js`. Duurt ongeveer 6 minuten: `node bronnen/klankmaker/kalibreer.mjs`.
- `klankmaker.test.mjs` controleert in ongeveer een seconde of de klinkers nog kloppen:
  `node --test bronnen/klankmaker/klankmaker.test.mjs`.
