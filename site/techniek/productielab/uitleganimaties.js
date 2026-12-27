/* Animaties bij de hulpknoppen van Productielijn en kwaliteit (issue #2276, ronde 11): dozen tellen bij een paaltje, een plank met voorraad
   die leegraakt, en een stapel borden tussen afwassen en afdrogen. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, klem, tekst, lijn, vlak, rond, maat, maak, mens, registreer } from '../mechanismenlab/animatiebasis.js';

/** 120 px is 1 m. */
export const BAND = { v: .9, afstand: .3, per: 120, paal: 236 };
export const dozen = p => { const weg = BAND.v * klem((p - .5) * 2) * BAND.per, stap = BAND.afstand * BAND.per; return Array.from({ length: 9 }, (_, i) => { const begin = BAND.paal + 54 - i * stap; return { x: begin + weg, voorbij: begin < BAND.paal && begin + weg > BAND.paal }; }); };
export const band = maak({
  duur: 16000, hoogte: 178, naam: 'Dozen op een band schuiven in één seconde 0,9 meter op. Drie dozen gaan langs een paaltje.',
  teksten: [
    'De band loopt 0,9 m/s. Van het midden van een doos tot het midden van de volgende is het 0,3 m.',
    'Na één seconde is alles 0,9 m opgeschoven.',
    'In die seconde kwamen er 0,9 : 0,3 = 3 dozen langs het paaltje. In een minuut zijn dat er 60 × 3 = 180.'
  ],
  teken(p, k) {
    const D = dozen(p), y = 104; let s = '';
    D.forEach(d => { if (d.x > 4 && d.x < 356) s += `<g data-voorbij="${d.voorbij ? 1 : 0}">${vlak(d.x - 11, y - 24, 22, 24, d.voorbij ? TWEE : ZACHT, 2)}</g>`; });
    s += lijn(0, y + 3, 360, y + 3, INKT, 6) + rond(30, y + 18, 11, VAK) + rond(180, y + 18, 11, VAK) + rond(330, y + 18, 11, VAK);
    s += lijn(BAND.paal, 46, BAND.paal, y + 32, DONKER, 4) + tekst(BAND.paal, 38, `geteld: ${D.filter(d => d.voorbij).length}`, { b: 1, s: 17, k: DONKER });
    if (k(1) < .02) { const m = D.filter(d => d.x < 200)[1].x; s += maat(m - 36, m, 68, '0,3 m'); }
    if (k(1) > .98) s += maat(BAND.paal, BAND.paal + 108, 156, '0,9 m', true, DONKER);
    return s;
  }
});

/** Plank met 6 producten; station 2 pakt er elke 5 s één. Station 1 staat stil van p = 0,5 tot 2,5. */
export function plank(p) { const tijd = 30 * klem((p - .5) / 1.45); return { tijd, voorraad: p < 2.5 ? 6 - Math.floor(tijd / 5 + 1e-9) : Math.round(4 * klem((p - 2.5) * 2)), stil: p >= .5 && p < 2.5 }; }
export const voorraad = maak({
  duur: 20000, hoogte: 196, naam: 'Twee stations met een plank ertussen. Station 1 valt stil en de plank raakt leeg.',
  teksten: [
    'Tussen de stations staat een plank met 6 producten. Station 2 pakt er elke 5 seconden één.',
    'Station 1 valt stil. Station 2 merkt er nog niets van: het pakt van de plank.',
    'Na 30 seconden is de plank leeg. Duurt de storing langer, dan valt ook station 2 stil.',
    'Station 1 doet het weer. Alleen als het sneller werkt dan station 2, komt de plank weer vol.'
  ],
  teken(p) {
    const { tijd, voorraad: n, stil } = plank(p), leeg = n === 0;
    const station = (x, naam, uit) => vlak(x, 60, 78, 74, uit ? ZACHT : WATER, 6) + tekst(x + 39, 92, naam, { b: 1 }) + tekst(x + 39, 116, uit ? 'stil' : 'werkt', { k: uit ? '#b3261e' : '#17703f', b: 1 });
    let s = station(8, 'station 1', stil) + station(274, 'station 2', leeg && p > 1.9 && p < 2.5);
    s += lijn(98, 134, 262, 134, INKT, 5) + lijn(108, 134, 108, 160, INKT, 4) + lijn(252, 134, 252, 160, INKT, 4);
    for (let i = 0; i < 6; i++) s += i < n ? `<g data-product>${vlak(230 - i * 25, 110, 20, 21, TWEE, 2)}</g>` : `<rect x="${230 - i * 25}" y="110" width="20" height="21" rx="2" fill="none" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
    s += tekst(180, 182, `op de plank: ${n}`, { b: 1 });
    if (stil) s += tekst(180, 36, `storing duurt ${Math.round(tijd)} s`, { b: 1, k: DONKER });
    return s;
  }
});

export const AFWAS = { was: 10, droog: 4 };
export const borden = min => { const g = Math.floor(AFWAS.was * min + 1e-9), d = Math.floor(AFWAS.droog * min + 1e-9); return { gewassen: g, droog: d, wacht: g - d }; };
export const afwas = maak({
  duur: 18000, hoogte: 214, naam: 'Eén persoon wast af, één droogt af. De stapel natte borden ertussen groeit.',
  teksten: [
    'Jij wast 10 borden per minuut. Je broer droogt er 4 per minuut.',
    'Na 1 minuut: 10 gewassen, 4 droog. Er wachten 6 natte borden.',
    'Na 2 minuten wachten er 12. Zo vind je de langzame stap: kijk waar de stapel groeit.'
  ],
  /* Eerst wisselt de zin, dan tellen de stapels door tot het getal in die zin. Daar staan ze even stil. */
  teken(p, k) {
    const { gewassen, droog, wacht } = borden(k(1) + k(2)), stapel = (x, n, kleur) => Array.from({ length: n }, (_, i) => `<g data-bord="${kleur === WATER ? 'nat' : 'droog'}"><ellipse cx="${x}" cy="${f1(150 - i * 8)}" rx="28" ry="6" fill="${kleur}" stroke="${INKT}" stroke-width="1.5"/></g>`).join('');
    let s = lijn(8, 160, 352, 160, INKT, 4) + mens(52, 158, lijn(56, 94, 82, 104, INKT, 6)) + mens(232, 158, lijn(228, 94, 204, 104, INKT, 6));
    s += stapel(142, wacht, WATER) + stapel(310, droog, '#fff');
    s += tekst(52, 182, 'wassen') + tekst(142, 182, 'wacht') + tekst(232, 182, 'drogen') + tekst(310, 182, 'droog');
    return s + tekst(52, 204, gewassen, { b: 1, s: 17 }) + tekst(142, 204, wacht, { b: 1, s: 17, k: DONKER }) + tekst(310, 204, droog, { b: 1, s: 17 });
  }
});
/** Hoogtelat bij een achtbaan: op of boven de lat mag erin. Dezelfde regel en dezelfde getallen gelden voor vier pixels. */
export const LAT = { grens: 120, rij: [95, 119, 120, 140] };
export const mag = v => v >= LAT.grens;
export const lat = maak({
  duur: 18000, hoogte: 214, naam: 'Vier kinderen bij een hoogtelat van 120 cm. Daarna vier pixels met dezelfde getallen: op of boven 120 wordt wit.',
  teksten: [
    'De lat hangt op 120 cm. Wie zo lang is of langer, mag de achtbaan in.',
    'Precies 120 cm mag dus ook. Met 119 cm mag je niet mee, al scheelt het maar 1 cm.',
    'De computer doet hetzelfde met pixels. De drempel is hier 120. Op of boven 120 wordt wit, eronder wordt zwart.'
  ],
  teken(p, k) {
    const x = i => 66 + i * 76, y = 150, px = 1, pixel = k(2); let s = '';
    s += `<g opacity="${f1(1 - pixel)}">` + lijn(12, y, 348, y, INKT, 3) + lijn(12, y - LAT.grens * px, 348, y - LAT.grens * px, DONKER, 4);
    LAT.rij.forEach((v, i) => { const t = y - v * px; s += lijn(x(i) - 5, y, x(i), y - v * .4, INKT, 6) + lijn(x(i) + 5, y, x(i), y - v * .4, INKT, 6) + vlak(x(i) - 10, t + 22, 20, v * .62 - 22, VAK, 8) + rond(x(i), t + 12, 12, '#e0ac85'); });
    s += '</g>';
    if (pixel > 0) s += `<g opacity="${f1(pixel)}">` + LAT.rij.map((v, i) => vlak(x(i) - 27, 30, 54, 44, `rgb(${v},${v},${v})`, 0) + lijn(x(i), 80, x(i), 94, INKT, 2) + `<g data-wit="${mag(v) ? 1 : 0}">${vlak(x(i) - 27, 100, 54, 44, mag(v) ? '#fff' : '#000', 0)}</g>`).join('') + '</g>';
    LAT.rij.forEach((v, i) => { s += tekst(x(i), 172, v, { b: 1 }); if (k(1) > 0) s += `<g opacity="${f1(k(1))}">${tekst(x(i), 196, pixel > .5 ? (mag(v) ? 'wit' : 'zwart') : (mag(v) ? '✓ mag' : '✗ niet'), { b: 1, k: mag(v) ? '#17703f' : '#b3261e' })}</g>`; });
    return s;
  }
});
registreer({ 'prod-lat': lat, 'prod-band': band, 'prod-plank': voorraad, 'prod-afwas': afwas });
