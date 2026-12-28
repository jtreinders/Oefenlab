/* Meer animaties bij de hulpknoppen van Warmtepomp en koelkast (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, TWEE, DONKER, f1, tekst, lijn, vlak, rond, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, HEET, KOUD, schijn } from '../mechanismenlab/animatiedelen.js';

/** Kookpunt (°C) van propaan bij de druk (bar) in de verdamper en in de condensor. */
export const PROPAAN = { verdamper: [3.5, -10], condensor: [13.7, 40] };
export const kookpunt = maak({
  duur: 18000, hoogte: 206, naam: 'Propaan bij lage druk kookt al bij min 10 graden, dus in de kou van buiten. Bij hoge druk condenseert het bij 40 graden, dus bij water van 35 graden.',
  teksten: ['Links de verdamper: de druk is 3,5 bar. Rechts de condensor: 13,7 bar. In allebei zit propaan.', 'Bij 3,5 bar kookt propaan al bij −10 °C. Buiten is het 0 °C. Dat is warmer, dus het kookt.', 'Bij 13,7 bar is het kookpunt 40 °C. Het water is 35 °C. Dat is kouder, dus de damp wordt weer vloeibaar.', 'Dezelfde stof kookt dus in de kou en condenseert bij warmte. De druk maakt het verschil.'],
  teken(p, k) {
    const a = k(1), b = k(2); const Y = t => 150 - (t + 20) * 1.9; let s = ''; const kant = (x, naam, druk, omg, kp, wat, u, kl) => { const kook = kp < omg; let q = tekst(x + 62, 20, naam, { b: 1 }) + tekst(x + 62, 38, druk, { s: 14 }) + vlak(x + 66, 52, 66, 104, kl, 10, INKT, 3) + vlak(x + 68, 112, 62, 42, KOUD, 8, KOUD, 0); q += Array.from({ length: 8 }, (_, i) => { const w = (p * 3 + i * .37) % 1; return u < .1 ? '' : kook ? rond(x + 74 + (i * 17) % 50, 148 - w * 82, 3 + 2 * w, '#fff', '#146481', 1.6) : `<path d="M${x + 74 + (i * 17) % 50} ${f1(58 + w * 52)}q-5 8 0 11q5 -3 0 -11Z" fill="${KOUD}" stroke="${INKT}" stroke-width="1.2"/>`; }).join(''); q += lijn(x + 26, 156, x + 26, 46, INKT, 3); q += schijn(u, rond(x + 26, Y(kp), 6, HEET) + rond(x + 26, Y(omg), 6, TWEE)); return q + (u > .5 ? tekst(x + 16, Y(kp) + (kook ? 5 : 1), kp < 0 ? `−${-kp}°` : `${kp}°`, { a: 'end', b: 1, k: '#a8401c' }) + tekst(x + 16, Y(omg) + (kook ? 3 : 14), `${omg}°`, { a: 'end', b: 1, k: DONKER }) + tekst(x + 84, 176, wat, { b: 1, k: GOED }) : ''); };
    s += kant(32, 'verdamper', '3,5 bar', 0, -10, 'propaan kookt', a, '#eef6fb') + kant(216, 'condensor', '13,7 bar', 35, 40, 'condenseert', b, '#fbe6de') + lijn(180, 10, 180, 180, '#c6cfd9', 2); return s + rond(60, 196, 5, HEET) + tekst(70, 201, 'kookpunt', { a: 'start', s: 14 }) + rond(178, 196, 5, TWEE) + tekst(188, 201, 'buitenlucht of water', { a: 'start', s: 14 });
  }
});

registreer({ 'wp-kookpunt': kookpunt });
