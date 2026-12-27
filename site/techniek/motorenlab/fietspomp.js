/* Samenpersen maakt heet: een pomp die dicht zit, met een thermometer. Gebruikt in Verbrandingsmotoren (diesel) en in Warmtepomp en koelkast (compressor).
   pomp({ naam, teksten, ruimte, graden, bereik, slot }): vier beelden. `ruimte` is het volume per beeld (1 = begin), `graden` de temperatuur in °C.
   `slot(u, y)` tekent iets extra's in het laatste beeld. */
import { INKT, VAK, ZACHT, DONKER, klem, tekst, lijn, vlak, rond, pijl, maak, thermometer } from '../mechanismenlab/animatiebasis.js';

const X = 60, B = 74, BODEM = 196, H = 140;
export function pomp({ naam, teksten, ruimte, graden, bereik, stof = 'lucht', slot = () => '' }) {
  const op = (lijst, k) => lijst.reduce((v, w, i) => i ? v + (w - lijst[i - 1]) * k(i) : w, 0);
  return maak({ duur: 18000, hoogte: 214, naam, teksten, teken(p, k) {
    const v = op(ruimte, k), t = op(graden, k), y = BODEM - H * v, bezig = p > .5 && p < 2; let s = '';
    s += vlak(X, y, B, BODEM - y, ZACHT, 0, ZACHT, 0);
    for (let i = 0; i < 20; i++) {                                  // steeds evenveel deeltjes, in steeds minder ruimte
      const u = (i * .618) % 1, w = (i + .5) / 20, tril = Math.min(3, (BODEM - y) / 12);
      s += rond(X + 7 + u * (B - 14) + tril * Math.sin(p * 40 + i * 2), klem(y + w * (BODEM - y) + tril * Math.cos(p * 37 + i * 3), y + 3, BODEM - 3), 2.6, VAK, VAK, 0);
    }
    s += slot(k(3), y) + `<path d="M${X} 34V${BODEM}H${X + B}V34" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
    s += lijn(X + B / 2, y - 12, X + B / 2, y - 34 < 14 ? 14 : y - 34, INKT, 6) + vlak(X + 2, y - 12, B - 4, 12, VAK);
    if (bezig) s += pijl(X + B + 18, 40, 0, 40, DONKER, 5) + tekst(X + B + 30, 64, 'duwen', { a: 'start', b: 1, k: DONKER });
    return s + thermometer(250, 178, (t - bereik[0]) / (bereik[1] - bereik[0]), `${Math.round(t / 10) * 10} °C`, 110) + tekst(250, 34, stof, { b: 1 });
  } });
}
