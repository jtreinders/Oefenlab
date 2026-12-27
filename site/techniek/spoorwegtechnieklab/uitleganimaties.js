/* Animaties bij de hulpknoppen van Trein en spoor (issue #2276, ronde 11): een plastic bekertje dat een bocht rolt, en een trein die in tweeën breekt. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, klem, komma, tekst, lijn, vlak, rond, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/** Bekertje van boven. Het rolt om het punt waar de zijkanten elkaar zouden raken; daarom is de weg van elke rand evenredig met zijn breedte. */
export const BEKER = { smal: 86, breed: 146, half: .24, van: -160, naar: -20 };
export const weg = (r, u) => r * Math.abs(BEKER.naar - BEKER.van) * Math.PI / 180 * u;
export const beker = maak({
  duur: 16000, hoogte: 216, naam: 'Een plastic bekertje op zijn kant rolt vanzelf een bocht. De brede kant legt een langere weg af dan de smalle kant.',
  teksten: [
    'Leg een plastic bekertje op zijn kant. De ene kant is breed, de andere smal.',
    'Geef het een duwtje. Bij elk rondje legt de brede kant meer weg af dan de smalle kant.',
    'Daardoor rolt het bekertje vanzelf een bocht. Je hoeft niet te sturen.'
  ],
  teken(p) {
    const u = klem(p / 1.9), { smal, breed, half, van, naar } = BEKER, cx = 180, cy = 200, h = (van + (naar - van) * u) * Math.PI / 180, P = (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)], q = ([x, y]) => `${f1(x)} ${f1(y)}`, a0 = van * Math.PI / 180;
    const spoor = (r, k) => u > .001 ? `<path d="M${q(P(r, a0))}A${r} ${r} 0 0 1 ${q(P(r, h))}" fill="none" stroke="${k}" stroke-width="5" stroke-dasharray="8 6"/>` : '';
    let s = spoor(breed, TWEE) + spoor(smal, '#146481');
    s += `<path d="M${q(P(smal, h - half))}L${q(P(breed, h - half))}L${q(P(breed, h + half))}L${q(P(smal, h + half))}Z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
    const rol = weg(breed, u) / (breed * half), ribbel = -half + ((rol / Math.PI) % 1) * 2 * half;
    s += `<path d="M${q(P(smal, h + ribbel))}L${q(P(breed, h + ribbel))}" stroke="${VAK}" stroke-width="3"/>`;
    if (p <= .5) s += tekst(110, 190, 'bekertje', { a: 'start', b: 1 });
    if (p > .5) s += tekst(180, 34, 'brede kant: lange weg', { b: 1, k: DONKER }) + tekst(180, 178, 'smalle kant:', { b: 1, k: '#146481' }) + tekst(180, 196, 'korte weg', { b: 1, k: '#146481' });
    return s;
  }
});

/** Druk in de leiding (bar overdruk) en stand van de remblokken (0 = los, 1 = vast). */
export const breuk = (p, k) => ({ gat: 54 * k(1), druk: 5 * (1 - klem((p - .75) / 1.2)), rem: klem((p - 1.1) / .85), rijdt: 1 - klem((p - 1.5) / 1.4) });
export const treinbreuk = maak({
  duur: 20000, hoogte: 190, naam: 'Een trein breekt in twee delen. De luchtleiding scheurt, de druk valt weg en beide delen remmen vanzelf.',
  teksten: [
    'De trein rijdt. In de remleiding staat 5 bar. Die druk houdt de remmen los.',
    'Een koppeling breekt. De luchtslang scheurt en de lucht ontsnapt.',
    'De druk valt weg, in beide delen. In elke wagon stuurt het hulpreservoir nu lucht naar de rem.',
    'Beide delen remmen vanzelf tot ze stilstaan. Niemand hoeft iets te doen.'
  ],
  teken(p, k) {
    const { gat, druk, rem, rijdt } = breuk(p, k), y = 62;
    let s = lijn(0, 137, 360, 137, INKT, 4);
    const schuif = 40 * (p < 1.5 ? p : 1.5 + .7 * (1 - rijdt * rijdt));
    for (let i = 0; i < 10; i++) { const x = ((i * 40 - schuif) % 400 + 400) % 400 - 20; s += lijn(x, 143, x, 151, VAK, 5); }
    for (let i = 0; i < 4; i++) {
      const x = 12 + i * 74 + (i > 1 ? gat : 0);
      s += vlak(x, y, 66, 42, ZACHT, 4);
      s += lijn(x - 2, y + 49, x + 70, y + 49, druk > 2.5 ? '#146481' : '#c9d3e0', 6);
      for (const dx of [16, 50]) { s += rond(x + dx, 125, 10, '#fff', INKT, 3) + `<g data-rem="${f1(rem)}">${vlak(x + dx - 20 + 5 * rem, 118, 6, 14, rem > .5 ? '#b3261e' : VAK, 1)}</g>`; }
    }
    if (gat > 4 && druk > .05) for (let i = 0; i < 6; i++) { const f = (p * 5 + i / 6) % 1; s += rond(i % 2 ? 160 + f * 20 : 154 + gat - f * 20, y + 49 - 12 * f * (i % 3 - 1), 3.5, WATER, INKT, 1); }
    s += tekst(80, 40, `${komma(druk)} bar`, { b: 1, s: 17, k: '#146481' }) + (gat > 4 ? tekst(260 + gat / 2, 40, `${komma(druk)} bar`, { b: 1, s: 17, k: '#146481' }) : '');
    return s + tekst(12, 178, rijdt <= 0 ? 'remmen vast, trein staat stil' : rem > .5 ? 'remmen vast' : 'remmen los', { a: 'start', b: 1, k: rem > .5 ? '#b3261e' : '#17703f' });
  }
});
registreer({ 'spoor-beker': beker, 'spoor-breuk': treinbreuk });
