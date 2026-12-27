/* Animaties bij de hulpknoppen van Lagers, koppelingen en mechanismen: met je ogen dicht stappen tellen, en een paperclip die breekt. */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, tekst, lijn, vlak, rond, maak, mens, registreer } from './animatiebasis.js';

/** Elke vierde stap glijd je uit. n = getelde stappen (mag tussen twee stappen in zitten). */
export const ELKE = 4;
export function plek(n) {
  const j = Math.floor(n + 1e-9), u = Math.max(0, n - j), uitglijder = (j + 1) % ELKE === 0;
  return j - Math.floor(j / ELKE) + (uitglijder ? .45 * Math.sin(Math.PI * u) : u);
}
export const blind = maak({
  duur: 20000, hoogte: 212, naam: 'Iemand loopt met zijn ogen dicht acht stappen en glijdt twee keer uit. Hij telt er acht, maar staat op zes.',
  teksten: [
    'Je loopt met je ogen dicht en telt je stappen. Je wilt 8 stappen verder uitkomen.',
    'Je hebt 4 stappen geteld. Eén keer gleed je uit, dus je bent maar 3 stappen verder.',
    'Je hebt 8 stappen geteld, maar je staat op 6. Je merkt het niet, want je ogen zijn dicht.',
    'Een stappenmotor telt ook alleen zijn opdrachten. Pas als je kijkt, zie je het verschil. Dat kijken doet een sensor.'
  ],
  teken(p, k) {
    const n = 4 * (klem((p - .5) * 2) + klem((p - 1.5) * 2)), x = i => 44 + i * 34, y = 152, m = plek(n), open = k(3) > .5, telt = Math.floor(n + 1e-9), px = x(m);
    let s = lijn(20, y, 345, y, INKT, 3);
    for (let i = 0; i <= 8; i++) s += lijn(x(i), y, x(i), y + 8) + tekst(x(i), y + 25, i);
    s += lijn(x(8), y, x(8), 82, DONKER, 3) + `<path d="M${x(8)} 82L${x(8) - 26} 91L${x(8)} 100Z" fill="${TWEE}" stroke="${INKT}" stroke-width="1.5"/>`;
    const pas = Math.abs(Math.sin(Math.PI * n)) * 7;
    s += lijn(px - 5 - pas, y - 2, px, y - 36, INKT, 7) + lijn(px + 5 + pas, y - 2, px, y - 36, INKT, 7) + `<g>${mens(px, y - 2).replace(/^<path[^>]*\/><path[^>]*\/>/, '')}</g>`;
    s += open ? rond(px + 5, y - 94, 2.5, INKT, INKT, 1) : lijn(px + 2, y - 93, px + 9, y - 93, INKT, 2);
    s += tekst(20, 22, `geteld: ${telt}`, { a: 'start', b: 1, s: 17 });
    if (open) s += tekst(150, 22, 'echt: 6', { a: 'start', b: 1, s: 17, k: DONKER }) + lijn(x(6), y + 40, x(8), y + 40, DONKER, 4) + tekst(x(7), y + 58, '2 te weinig', { b: 1, k: DONKER });
    return s;
  }
});

/** Paperclip: buigt heen en weer met steeds dezelfde uitslag. De scheur groeit pas na een aantal keer, daarna breekt de draad. */
export const CLIP = { keer: 9, scheur: 5 };
export function clip(p) {
  const n = CLIP.keer * klem(p / 2.45), los = klem((p - 2.5) * 2);
  return { n, hoek: 17 * Math.cos(2 * Math.PI * n), scheur: klem((n - CLIP.scheur) / (CLIP.keer - CLIP.scheur)), los };
}
export const paperclip = maak({
  duur: 20000, hoogte: 224, naam: 'Een paperclip buigt heen en weer met steeds dezelfde uitslag. Er komt een scheurtje, het groeit en de draad breekt.',
  teksten: [
    'Buig een paperclip één keer. Er gebeurt weinig.',
    'Buig hem steeds even ver heen en weer. Bovenkant en onderkant worden om de beurt uitgerekt.',
    'Na een aantal keer zit er een scheurtje in. Bij elke keer buigen wordt het iets groter.',
    'Dan breekt hij, terwijl je nooit harder duwde. Bij een draaiende as gebeurt dit heen en weer buigen bij elk rondje.'
  ],
  teken(p, k) {
    const c = clip(p), a = c.hoek * Math.PI / 180, x0 = 92, y0 = 100, L = 190, q = 8, ex = x0 + L * Math.cos(a), ey = y0 + L * Math.sin(a), bx = x0 + L * .4;
    const draad = d => `M${x0} ${y0 + d}Q${f1(bx)} ${y0 + d} ${f1(ex - d * Math.sin(a))} ${f1(ey + d * Math.cos(a))}`, val = c.los * 26, uit = Math.abs(c.hoek) > 4;
    let s = vlak(18, 58, 62, 84, ZACHT, 4) + tekst(49, 104, 'vast', { b: 1 }) + lijn(78, y0, x0, y0, INKT, 20) + lijn(78, y0, x0, y0, '#b8c4d0', 16);
    s += `<g transform="translate(${f1(c.los * 14)} ${f1(val)})"><path d="${draad(0)}" fill="none" stroke="${INKT}" stroke-width="20"/><path d="${draad(0)}" fill="none" stroke="#b8c4d0" stroke-width="16"/>`;
    if (uit && !c.los) s += `<path d="${draad(c.hoek > 0 ? -q + 2 : q - 2)}" fill="none" stroke="${TWEE}" stroke-width="5"/>`;
    s += '</g>';
    if (c.scheur > 0 && !c.los) s += `<path d="M${x0 + 3} ${y0 - 10}L${x0 + 6} ${f1(y0 - 10 + 17 * c.scheur)}L${x0 + 9} ${y0 - 10}Z" fill="${INKT}"/>`;
    s += tekst(110, 26, `${Math.floor(c.n + 1e-6)} keer heen en weer`, { a: 'start', b: 1 });
    return s + `<rect x="110" y="203" width="22" height="8" fill="${TWEE}" stroke="${INKT}" stroke-width="1.5"/>` + tekst(140, 213, 'kant die wordt uitgerekt', { a: 'start' });
  }
});
registreer({ 'mech-blind': blind, 'mech-paperclip': paperclip });
