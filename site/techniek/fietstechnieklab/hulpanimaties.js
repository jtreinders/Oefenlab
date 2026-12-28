/* Meer animaties bij de hulpknoppen van Fiets (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, DONKER, komma, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, HEET, KOUD, HUID, op, schijn, pad, wiel } from '../mechanismenlab/animatiedelen.js';

/** Fietser op (x, y); diep = 0 rechtop, 1 diep gebogen. */
const fietser = (x, y, hoek, diep = 0, kl = HEET) => { const sx = x + 6 + 14 * diep, sy = y - 62 + 12 * diep; return wiel(x - 22, y - 16, 16, hoek, '#fff', 4) + wiel(x + 24, y - 16, 16, hoek, '#fff', 4) + pad([[x - 22, y - 16], [x - 2, y - 16], [x + 17, y - 42], [x - 9, y - 42], [x - 22, y - 16]], VAK, 4) + pad([[x + 24, y - 16], [x + 16, y - 50]], VAK, 4) + pad([[x - 9, y - 48], [x + 6, y - 34], [x - 1, y - 14]], INKT, 6) + lijn(x - 9, y - 50, sx, sy, kl, 12) + lijn(sx, sy + 3, x + 18, y - 50, INKT, 5) + rond(sx + 4 + 4 * diep, sy - 13 + 4 * diep, 9, HUID); };

/** Remmen van 5 m/s met 2,5 m/s²: plek en snelheid na t seconden. */
export const rem = t => ({ v: 5 - 2.5 * t, s: 5 * t - 1.25 * t * t });
export const remspoor = maak({
  duur: 16000, hoogte: 206, naam: 'Een fietser remt van 5 meter per seconde tot stilstand. In 2 seconden legt de fietser 5 meter af.',
  teksten: ['Je rijdt 5 m/s en begint te remmen. Elke seconde gaat er 2,5 m/s af.', 'Na 1 seconde rijd je nog 2,5 m/s. Je bent al 3,75 m verder.', 'Na 2 seconden sta je stil. In die tweede seconde kwam er maar 1,25 m bij.', 'Gemiddeld reed je 2,5 m/s. In 2 seconden is dat 2,5 × 2 = 5 m.'],
  teken(p, k) {
    const { v, s: d } = rem(Math.min(2, p)), X = 60 + d * 44; let s = lijn(6, 138, 354, 138, INKT, 4) + [0, 1, 2, 3, 4, 5].map(i => lijn(60 + i * 44, 138, 60 + i * 44, 146, INKT, 2) + tekst(60 + i * 44, 163, `${i}`)).join('') + tekst(300, 163, 'm', { b: 1 }) + [[0, '0 s'], [3.75, '1 s'], [5, '2 s']].map(([q, t], i) => schijn(p >= i - .02 ? 1 : 0, rond(60 + q * 44, 138, 5, TWEE) + tekst(60 + q * 44, 184, t, { b: 1, s: 14, k: DONKER }))).join('') + fietser(X, 136, d * 160);
    s += vlak(20, 14, 150, 16, '#fff', 3) + vlak(20, 14, 30 * v, 16, HEET, 3) + tekst(180, 28, `${komma(v, 1)} m/s`, { a: 'start', b: 1 }); return s + schijn(k(3), lijn(95, 8, 95, 36, GOED, 4) + tekst(95, 52, 'gemiddeld 2,5', { b: 1, s: 14, k: GOED }));
  }
});

export const wind = maak({
  duur: 16000, hoogte: 206, naam: 'Een fietser rijdt eerst 15 en dan 30 kilometer per uur. De luchtkracht wordt vier keer zo groot, het vermogen acht keer.',
  teksten: ['Je fietst 15 km/h, zonder wind. De lucht duwt een beetje terug.', 'Bij 30 km/h duwt de lucht niet 2, maar 4 keer zo hard.', 'Je legt ook nog twee keer zoveel meters per seconde af. Samen is dat 8 keer zoveel vermogen.', 'Buig je diep, dan vang je minder wind. Dat scheelt meteen.'],
  teken(p, k) {
    const F = op([1, 4, 4, 2.6], k), n = p < .5 ? 1 : 4, diep = k(3); let s = lijn(6, 122, 354, 122, INKT, 4) + fietser(116, 120, p * (p < .6 ? 500 : 900), diep) + [0, 1, 2, 3].map(i => i < n ? schijn(1, pijl(212 + 14 * F - (p * 40 + i * 7) % 8, 44 + i * 18, -14 * F, 0, KOUD, 5)) : '').join(''); s += tekst(310, 30, p < .5 ? '15 km/h' : '30 km/h', { b: 1, s: 17 });
    const blok = (y, n2, t, kl) => tekst(12, y + 14, t, { a: 'start', b: 1 }) + Array.from({ length: 8 }, (_, i) => i < n2 ? vlak(116 + i * 27, y, 23, 18, kl, 2) : '').join(''); return s + blok(140, Math.round(p) === 3 ? 0 : p < .5 ? 1 : 4, Math.round(p) === 3 ? '' : 'kracht', KOUD) + (Math.round(p) === 3 ? tekst(180, 168, 'dieper: minder wind', { b: 1, s: 17, k: GOED }) : blok(172, p < .5 ? 1 : p > 1.6 ? 8 : 0, p < .5 || p > 1.6 ? 'vermogen' : '', HEET));
  }
});

registreer({ 'fiets-remspoor': remspoor, 'fiets-wind': wind });
