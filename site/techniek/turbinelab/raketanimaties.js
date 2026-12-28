/* Korte animaties bij de raketmotor en de schoepen (issue #2276). Getest in bronnen/techniek-c1/model.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, OLIE, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, stroom, golf, veer, strooi, water, vlam, vink, kruis } from '../mechanismenlab/animatiedelen.js';

export const animaties = {
  'turb-regen': maak({
    duur: 15000, hoogte: 206, naam: 'Regen valt recht naar beneden. Voor iemand die snel loopt, lijkt de regen schuin van voren te komen.',
    teksten: ['Je staat stil. De regen valt recht naar beneden.', 'Je loopt. Voor jou komt de regen nu schuin van voren.', 'Loop je harder, dan komt de regen nog schuiner. De regen zelf is niet veranderd.'],
    teken(p, k) {
      const v = op([0, .7, 1.5], k); let s = lijn(10, 176, 350, 176, VAK, 3);
      for (let i = 0; i < 26; i++) { const [a, b] = strooi(i), y = ((b + p * .8) % 1) * 150 + 12, x = ((a * 340 - v * (y - 12) * .9) % 340 + 340) % 340 + 10; s += lijn(x, y, x - v * 12, y + 14, KOUD, 3); }
      s += popje(180, 175, 1) + schijn(k(1), pijl(206, 128, 26 + 26 * v, 0, INKT, 5));
      return s + tekst(180, 198, ['stilstaan', 'lopen', 'rennen'][Math.round(p)], { b: 1 });
    }
  }),
  'ra-ballon': maak({
    duur: 15000, hoogte: 220, naam: 'Een weerballon wordt groter als hij stijgt, omdat de buitenlucht minder hard duwt.',
    teksten: ['Een weerballon op de grond. De buitenlucht duwt van alle kanten hard.', 'Hoger is de luchtdruk lager. De ballon zet uit.', 'Heel hoog duwt er bijna niets meer. De ballon is nu heel groot.'],
    teken(p, k) {
      const y = op([158, 116, 76], k), r = op([16, 27, 46], k), d = op([22, 14, 8.5], k); let s = lijn(10, 208, 350, 208, VAK, 3) + rond(180, y, r, '#fdeabf', DONKER, 3) + lijn(180, y + r, 180, Math.min(206, y + r + 28), INKT, 2);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .39, c = Math.cos(a), q = Math.sin(a); s += pijl(180 + c * (r + 8 + d), y + q * (r + 8 + d), -c * d, -q * d, KOUD, 4); }
      return s + tekst(16, 30, ['op de grond', '10 km hoog', '30 km hoog'][Math.round(p)], { a: 'start', b: 1 }) + tekst(16, 52, ['1000 hPa', '260 hPa', '12 hPa'][Math.round(p)], { a: 'start' });
    }
  })
};
registreer(animaties);
