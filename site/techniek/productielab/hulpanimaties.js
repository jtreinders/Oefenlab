/* Meer animaties bij de hulpknoppen van Productielijn (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, ZACHT, TWEE, tekst, vlak, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, op, schijn } from '../mechanismenlab/animatiedelen.js';

/** Wat er na elk verlies overblijft van 1000 producten. */
export const OVER = [1000, 800, 600, 540];
export const overhouden = maak({
  duur: 16000, hoogte: 206, naam: 'Honderd blokjes van 10 producten. Elk verlies gaat af van wat er nog over is: 1000, 800, 600, 540.',
  teksten: ['In 10 uur kan de machine 1000 producten maken. Elk blokje is er 10.', 'Hij draait maar 8 van de 10 uur. Er vallen 200 af. Over: 0,80 × 1000 = 800.', 'In die tijd maakt hij er 600. Dat is 0,75 van de 800 die nog over waren.', 'Daarvan zijn er 540 goed: 0,90 × 600. Samen 0,54, dus 54% van de 1000.'],
  teken(p, k) {
    const n = op(OVER, k) / 10; let s = ''; for (let i = 0; i < 100; i++) { const x = 14 + Math.floor(i / 10) * 20, y = 14 + (i % 10) * 18; s += vlak(x, y, 17, 15, i < n ? TWEE : i < 60 ? '#f4aaa2' : i < 80 ? ZACHT : '#fff', 2, i < n ? INKT : '#9aa6b4', 1.5); } const f = Math.round(p); s += tekst(290, 50, `${Math.round(n) * 10}`, { b: 1, s: 34, k: f === 3 ? GOED : INKT }) + tekst(290, 72, ['kan hij maken', 'na stilstand', 'na te traag draaien', 'goede producten'][f], { s: 14 }); return s + ['× 0,80', '× 0,75', '× 0,90'].map((t, i) => schijn(k(i + 1), tekst(290, 106 + i * 26, t, { b: 1, s: 18, k: FOUT }))).join('') + schijn(k(3), tekst(290, 190, '= 54%', { b: 1, s: 20, k: GOED }));
  }
});

registreer({ 'prod-overhouden': overhouden });
