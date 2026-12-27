/* Animaties bij de hulpknoppen van Hydrauliek: krachtvakjes van 1 cm², olie van smal naar breed, en een spuit met je vinger erop. */
import { INKT, VAK, ZACHT, TWEE, DONKER, OLIE, WATER, f1, komma, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { volumeblok } from './volumeblok.js';

export const VAKJES = { perVak: 50, klein: 2, groot: 20 };
export const kracht = n => VAKJES.perVak * n;
export const vakjes = maak({
  duur: 18000, hoogte: 214, naam: 'Twee zuigers van 2 en 20 vakjes. Op elk vakje van 1 cm² duwt de olie met 50 N.',
  teksten: [
    'Verdeel de twee zuigers in vakjes van 1 cm². De olie duwt op elk vakje even hard: 50 N.',
    'Op de kleine zuiger passen 2 vakjes. Samen is dat 2 × 50 = 100 N.',
    'Op de grote zuiger passen 20 vakjes. Samen is dat 20 × 50 = 1000 N.',
    'Per vakje is er niets veranderd. De grote zuiger heeft alleen meer vakjes.'
  ],
  teken(p, k) {
    const z = 30, tel = [Math.round(VAKJES.klein * k(1)), Math.round(VAKJES.groot * k(2))]; let s = '';
    [[22, 2, 1, 'kleine zuiger'], [170, 5, 4, 'grote zuiger']].forEach(([x0, kol, rij, naam], i) => {
      const y0 = 152 - rij * z;
      for (let n = 0; n < kol * rij; n++) { const x = x0 + (n % kol) * z, y = y0 + Math.floor(n / kol) * z, aan = n < tel[i]; s += `<g data-vak="${aan ? 1 : 0}">${vlak(x, y, z, z, aan ? TWEE : ZACHT, 0, INKT, 1.5)}${pijl(x + z / 2, y + 24, 0, -18, INKT, 2.5)}</g>`; }
      s += tekst(x0, 172, naam, { a: 'start', b: 1 }) + (tel[i] ? tekst(x0, 194, `${tel[i]} × 50 = ${kracht(tel[i])} N`, { a: 'start', b: 1, k: DONKER }) : '');
    });
    return s + tekst(22, 22, '↑ = 50 N op 1 cm²', { a: 'start', b: 1, k: VAK });
  }
});

export const olieblok = volumeblok({ a1: 2, l1: 10, a2: 20, perCm2: 6, perCm: 16, kleur: OLIE,
  naam: 'Olie gaat van een smalle naar een brede cilinder. Het volume blijft gelijk, het laagje wordt dun.',
  teksten: [
    'In de smalle cilinder (2 cm²) zit 10 cm olie. Dat is 2 × 10 = 20 cm³.',
    'Duw die olie naar de brede cilinder van 20 cm². Er blijft 20 cm³ olie.',
    'Nu is het een laagje van maar 1 cm dik: 20 × 1 = 20 cm³. Zo ver gaat de grote zuiger omhoog.'
  ] });

/** Spuit: zuigerstand (0–1) en druk (0–1) op moment p. Vrij: bewegen zonder druk. Dicht: druk zonder bewegen. */
export function spuitstand(p) { const a = klem((p - .5) * 2), b = klem((p - 1.6) * 2.6); return { weg: a, druk: b, dicht: p >= 1.5 }; }
export const spuit = maak({
  duur: 18000, hoogte: 200, naam: 'Een spuit met water. Met een open opening schuift de zuiger zonder druk. Met een vinger op de opening loopt de druk op.',
  teksten: [
    'Een spuit met water. De opening is vrij. De drukmeter staat op nul.',
    'Duw op de zuiger. Het water stroomt weg. Er is bijna geen tegenkracht, dus ook bijna geen druk.',
    'Houd nu je vinger op de opening. De zuiger kan niet verder. Hoe harder je duwt, hoe hoger de druk.',
    'In het hefplatform is de last jouw vinger. De tegenkracht van de last bepaalt hoe hoog de druk wordt.'
  ],
  teken(p, k) {
    const { weg, druk, dicht } = spuitstand(p), x1 = 96, x2 = 250, y = 118, h = 46, zx = x1 + 10 + weg * 62;
    let s = `<path d="M${zx + 12} ${y - h / 2}H${x2}V${y - 7}H${x2 + 34}V${y + 7}H${x2}V${y + h / 2}H${zx + 12}Z" fill="${WATER}"/><path d="M${x1 - 6} ${y - h / 2}H${x2}V${y - 7}H${x2 + 34}M${x1 - 6} ${y + h / 2}H${x2}V${y + 7}H${x2 + 34}" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
    s += vlak(zx, y - h / 2 + 2, 12, h - 4, VAK) + lijn(zx, y, zx - 66, y, INKT, 7) + lijn(zx - 66, y - 16, zx - 66, y + 16, INKT, 6);
    if (weg > .02 && weg < .98) for (let i = 0; i < 4; i++) s += rond(x2 + 42 + ((p * 160 + i * 16) % 62), y + ((p * 160 + i * 16) % 62) ** 2 / 160, 4, WATER, INKT, 1.5);
    if (dicht) s += `<path d="M${x2 + 37} ${y - 15}h48q12 0 12 15t-12 15h-48q-9 0 -9 -15t9 -15z" fill="#e0ac85" stroke="${INKT}" stroke-width="2.5"/>` + tekst(x2 + 64, y + 36, k(3) > .5 ? 'last' : 'vinger', { b: 1 });
    const duw = weg > .02 && weg < .98 ? 20 : dicht ? 20 + 24 * druk : 0; if (duw) s += pijl(zx - 72 - duw < 4 ? 4 : zx - 72 - duw, y, duw, 0, DONKER, 5);
    const mx = 176, my = 44, a = (-120 + 240 * druk) * Math.PI / 180;
    s += lijn(mx, my + 28, mx, y - h / 2, INKT, 5) + rond(mx, my, 29, '#fff', INKT, 3) + lijn(mx, my, mx + 20 * Math.sin(a), my - 20 * Math.cos(a), DONKER, 4) + rond(mx, my, 4, INKT) + tekst(mx - 40, my + 5, 'druk', { a: 'end', b: 1 });
    return s + tekst(mx + 40, my + 5, druk > .9 ? 'hoog' : druk > .05 ? 'loopt op' : 'bijna nul', { a: 'start', b: 1, k: DONKER });
  }
});
registreer({ 'hydr-vakjes': vakjes, 'hydr-olieblok': olieblok, 'hydr-spuit': spuit });
