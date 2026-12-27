/* Animaties bij de hulpknoppen van Verbrandingsmotoren (#2276, ronde 10): de nokkenas draait half zo snel, samenpersen maakt heet, het carter als knijpfles. */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { pomp } from './fietspomp.js';
import { eindtemperatuur, KLEPPEN } from './kern.js';

/** Klep in mm × 5 (beeld): de nok duwt hem open halverwege elke ronde van de nokkenas. Halve breedte: de helft van de openingsduur, gemeten op de nokkenas. */
const LICHT = 22, HALF = (KLEPPEN.inlaat.dicht + 720 - KLEPPEN.inlaat.open) / 4 * Math.PI / 180;
export function nokstand(rondes) {
  const nok = rondes / 2, d = (((nok - .25) + .5) % 1 + 1) % 1 - .5, a = d * 2 * Math.PI;   // a = hoek van de nok met recht omlaag
  return { nok, a, licht: Math.abs(a) < HALF ? LICHT * Math.cos(a / HALF * Math.PI / 2) ** 2 : 0 };
}
export const nokkenas = maak({
  duur: 20000, hoogte: 250, naam: 'Een klein wiel op de krukas drijft een groot wiel op de nokkenas aan. De nok duwt een klep open.',
  teksten: [
    'De krukas drijft met een riem de nokkenas aan. Het wiel van de nokkenas is twee keer zo groot.',
    'De krukas is 1 keer rond. De nokkenas is pas een halve ronde verder. De nok heeft de klep één keer opengeduwd.',
    'Nu is de krukas 2 keer rond en de nokkenas 1 keer. De klep ging niet nog een keer open.',
    'Dat klopt met de vier slagen: in maar één van die vier moet deze klep open.'
  ],
  teken(p, k) {
    const rondes = k(1) + k(2), { nok, a, licht } = nokstand(rondes), kx = 72, ky = 150, nx = 236, ny = 88, r = 28, R = 56;
    const L = Math.hypot(nx - kx, ny - ky), basis = Math.atan2(ny - ky, nx - kx), kant = Math.acos((r - R) / L), q = (x, y, s, h) => [x + s * Math.cos(h), y + s * Math.sin(h)];
    let s = '';
    for (const z of [1, -1]) { const h = basis + z * kant; s += lijn(...q(kx, ky, r, h), ...q(nx, ny, R, h), INKT, 4); }
    s += rond(kx, ky, r, ZACHT, INKT, 3) + rond(nx, ny, R, ZACHT, INKT, 3);
    s += lijn(kx, ky, ...q(kx, ky, r - 4, rondes * 2 * Math.PI - Math.PI / 2), DONKER, 5) + rond(kx, ky, 5, INKT);
    // klep: steel, schotel en zitting; de volger ligt op de nok
    const top = ny + 26 + licht;
    s += lijn(nx, top, nx, 206 + licht, INKT, 6) + `<path d="M${nx - 24} ${f1(216 + licht)}L${nx - 6} ${f1(204 + licht)}H${nx + 6}L${nx + 24} ${f1(216 + licht)}Z" fill="${INKT}"/>`;
    s += lijn(nx - 52, 212, nx - 25, 212, INKT, 5) + lijn(nx + 25, 212, nx + 52, 212, INKT, 5);
    s += `<g transform="rotate(${f1(a * 180 / Math.PI)} ${nx} ${ny})"><path d="M${nx - 26} ${ny}A26 26 0 0 1 ${nx + 26} ${ny}C${nx + 26} ${ny + 20} ${nx + 9} ${ny + 48} ${nx} ${ny + 48}C${nx - 9} ${ny + 48} ${nx - 26} ${ny + 20} ${nx - 26} ${ny}Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2.5"/></g>` + rond(nx, ny, 5, INKT);
    s += tekst(kx, 206, 'krukas', { b: 1 }) + tekst(kx, 226, `${f1(rondes).replace('.', ',').replace(',0', '')} rond`, { b: 1, k: DONKER });
    s += tekst(nx, 22, `nokkenas: ${(Math.round(nok * 100) / 100).toLocaleString('nl-NL')} rond`, { b: 1, k: DONKER });
    return s + tekst(nx + 62, 217, licht > 1 ? 'open' : 'dicht', { a: 'start', b: 1 });
  }
});

/** Temperaturen uit het model van het lab: ruimte 1, 1/5 en 1/16. */
export const DIESEL = { ruimte: [1, 1 / 5, 1 / 16, 1 / 16], graden: [1, 5, 16, 16].map(eindtemperatuur) };
export const dieselpomp = pomp({ ...DIESEL, bereik: [0, 650], naam: 'Een zuiger perst lucht samen. De thermometer stijgt. Daarna ontbrandt dieselolie vanzelf.',
  teksten: [
    'Een cilinder met lucht. Er kan niets uit.',
    'De zuiger perst de lucht samen in vijf keer zo weinig ruimte. De lucht wordt heet, net als in een fietspomp.',
    'Bij zestien keer zo weinig ruimte is de lucht bijna 600 °C.',
    'Nu spuit er dieselolie in. Die ontbrandt al bij ruim 200 °C. Een vonk is dus niet nodig.'
  ],
  slot: (u, y) => u <= .02 ? '' : `<g opacity="${f1(u)}">${vlak(62, y + 1, 70, 196 - y - 2, TWEE, 0, TWEE, 0)}<path d="M150 192l-14 -4M150 192l-14 4" stroke="${INKT}" stroke-width="2"/>${tekst(156, 197, 'olie', { a: 'start', b: 1 })}</g>` });

/** Inhoud van de fles (1 = vol) en de druk ten opzichte van buiten (−1 tot 1). */
export function fles(p) {
  const knijp = klem((p - .5) * 2), los = klem((p - 1.5) * 2), golf = u => u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
  return { vol: 1 - .45 * (knijp - los), druk: golf(knijp) - golf(los), uit: knijp > 0 && knijp < 1, in: los > 0 && los < 1, u: knijp > 0 && knijp < 1 ? knijp : los };
}
export const knijpfles = maak({
  duur: 20000, hoogte: 220, naam: 'Een plastic fles wordt ingeknepen en losgelaten. Eerst gaat er lucht uit, daarna stroomt er lucht in.',
  teksten: [
    'Een lege plastic fles staat open. Binnen en buiten is de druk even hoog.',
    'Knijp erin. De ruimte wordt kleiner en de druk stijgt. Er gaat lucht uit.',
    'Laat los. De ruimte wordt groter en de druk daalt. Er stroomt weer lucht in.',
    'Het carter doet dat ook. Zuiger omlaag is knijpen. Zuiger omhoog is loslaten.'
  ],
  teken(p, k) {
    const f = fles(p), cx = 104, w = 38, d = w * (1 - f.vol) * 1.1; let s = '';
    s += `<path d="M${cx - 13} 44V66Q${cx - w} 78 ${cx - w} 100Q${f1(cx - w + 2 * d)} 145 ${cx - w} 190Q${cx - w} 204 ${cx - w + 12} 204H${cx + w - 12}Q${cx + w} 204 ${cx + w} 190Q${f1(cx + w - 2 * d)} 145 ${cx + w} 100Q${cx + w} 78 ${cx + 13} 66V44" fill="${ZACHT}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;
    const n = Math.round(6 + 10 * f.vol);
    for (let i = 0; i < n; i++) s += rond(cx - 15 + 30 * ((i * .618) % 1), 84 + 112 * (i + .5) / n, 3, VAK, VAK, 0);
    if (f.uit || f.in) for (let i = 0; i < 3; i++) { const u = ((f.u * 2 + i / 3) % 1), y = f.uit ? 62 - 52 * u : 10 + 52 * u; s += rond(cx + (i - 1) * 6, y, 3, VAK, VAK, 0); }
    if (f.uit) s += pijl(cx + 26, 50, 0, -34, DONKER, 4) + pijl(18, 145, 34, 0, DONKER, 5) + pijl(190, 145, -34, 0, DONKER, 5);
    if (f.in) s += pijl(cx + 26, 14, 0, 34, DONKER, 4);
    const r = k(3);
    s += tekst(206, 40, 'druk in de fles:', { a: 'start' }) + tekst(206, 62, f.druk > .05 ? 'hoger dan buiten' : f.druk < -.05 ? 'lager dan buiten' : 'gelijk aan buiten', { a: 'start', b: 1, k: DONKER });
    if (r > .01) s += `<g opacity="${f1(r)}">${tekst(206, 112, 'zuiger omlaag', { a: 'start', b: 1 })}${tekst(206, 132, '= knijpen', { a: 'start' })}${tekst(206, 166, 'zuiger omhoog', { a: 'start', b: 1 })}${tekst(206, 186, '= loslaten', { a: 'start' })}</g>`;
    return s;
  }
});
registreer({ 'motor-nokkenas': nokkenas, 'motor-diesel': dieselpomp, 'motor-fles': knijpfles });
