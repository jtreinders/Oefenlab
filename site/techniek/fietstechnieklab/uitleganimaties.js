/* Animaties bij de hulpknoppen van Fiets: één traprondje met twee kransjes, en de liniaal op het potlood (naafversnelling). */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, komma, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/** Eén traprondje: het aantal rondjes achter en de afstand volgen uit de tanden en de omtrek van het wiel. */
export const RIT = { voor: 42, groot: 28, klein: 14, omtrek: 2.1 };
export const rondjes = achter => RIT.voor / achter;
export const afstand = achter => rondjes(achter) * RIT.omtrek;
const tandwiel = (x, y, r, z, draai, k) => { let d = ''; for (let i = 0; i < z; i++) { const a = (i / z) * 2 * Math.PI + draai; d += `M${f1(x + r * Math.cos(a))} ${f1(y + r * Math.sin(a))}L${f1(x + (r + 4) * Math.cos(a))} ${f1(y + (r + 4) * Math.sin(a))}`; } return `<path d="${d}" stroke="${INKT}" stroke-width="2.5"/>` + rond(x, y, r, k) + lijn(x, y, x + (r - 3) * Math.sin(draai), y - (r - 3) * Math.cos(draai), INKT, 3.5) + rond(x, y, 3, INKT); };
export const traprondje = maak({
  duur: 18000, hoogte: 268, naam: 'Eén traprondje met een groot en een klein kransje achter: het kleine kransje draait vaker rond en je komt verder.',
  teksten: [
    'Voor zitten 42 tanden. Achter vergelijken we een groot kransje (28 tanden) en een klein kransje (14 tanden).',
    'Je trapt één rondje. In beide gevallen schuiven er 42 tanden ketting voorbij.',
    'Het grote kransje is dan 42 : 28 = 1,5 keer rond. Het kleine kransje is 42 : 14 = 3 keer rond.',
    'Bij elk rondje van het wiel rijd je 2,1 m. Met het kleine kransje kom je op één trap twee keer zo ver. Daarom trapt het zwaarder.'
  ],
  teken(p, k) {
    const u = k(1), v = k(3), W = 2 * Math.PI, schaal = 270 / afstand(RIT.klein);
    let s = tekst(62, 18, 'voor: 42', { b: 1 }) + tekst(168, 18, 'achter', { b: 1 });
    [[RIT.groot, 26, 70], [RIT.klein, 13, 194]].forEach(([z, r, y]) => {
      const R = 39, sx = 62, ax = 168;
      s += lijn(sx, y - R - 3, ax, y - r - 3, VAK, 3, ' stroke-dasharray="5 4"') + lijn(sx, y + R + 3, ax, y + r + 3, VAK, 3, ' stroke-dasharray="5 4"');
      s += tandwiel(sx, y, R, RIT.voor, u * W, ZACHT) + tandwiel(ax, y, r, z, u * W * rondjes(z), TWEE);
      s += tekst(206, y - 8, `${z} tanden`, { a: 'start' });
      if (k(2) > .01) s += `<g opacity="${f1(k(2))}">${tekst(206, y + 12, `${komma(rondjes(z))} keer rond`, { a: 'start', b: 1, k: DONKER })}</g>`;
      if (v > .01) s += vlak(20, y + 50, afstand(z) * schaal * v, 11, TWEE, 3) + (v > .9 ? tekst(28 + afstand(z) * schaal, y + 61, `${komma(afstand(z), 2)} m`, { a: 'start', b: 1 }) : '');
    });
    return s;
  }
});

/** De liniaal op het potlood: een rol op een stilstaande tafel. Het midden van de rol gaat half zo ver als de bovenkant. */
export const ROL = { liniaal: 10, straal: 1 };
export const potloodweg = liniaal => liniaal / 2;
const rol = om => maak({
  duur: 15000, hoogte: 188, naam: om ? 'Je duwt een potlood vooruit; de liniaal die erop ligt, schuift twee keer zo ver.' : 'Je duwt een liniaal vooruit; het potlood eronder rolt maar half zo ver.',
  teksten: om ? [
    'Een potlood ligt op tafel. Op het potlood ligt een liniaal.',
    'Duw nu het potlood 5 cm opzij. De liniaal schuift dan 10 cm mee.',
    'Het potlood is de planeetdrager met zijn planeetwielen, de liniaal is het ringwiel. De tafel is het stilstaande zonnewiel. De ring gaat dus sneller dan de drager.'
  ] : [
    'Een potlood ligt op tafel. Op het potlood ligt een liniaal.',
    'Duw de liniaal 10 cm opzij. Het potlood rolt mee, maar komt maar 5 cm vooruit.',
    'De liniaal is het ringwiel en het potlood is een planeetwiel op de drager. De tafel is het stilstaande zonnewiel. De drager gaat dus langzamer dan de ring.'
  ],
  teken(p, k) {
    const cm = 10, lin = ROL.liniaal * k(1), pot = potloodweg(lin), r = 20, tafel = 138, x0 = 110, x = x0 + pot * cm, l0 = 20, hoek = pot * cm / r;
    let s = vlak(0, tafel, 360, 12, ZACHT, 0, ZACHT) + lijn(0, tafel, 360, tafel);
    s += vlak(l0 + lin * cm, tafel - 2 * r - 15, 200, 15, TWEE, 2);
    for (let i = 1; i < 20; i++) s += lijn(l0 + lin * cm + i * cm, tafel - 2 * r - 15, l0 + lin * cm + i * cm, tafel - 2 * r - (i % 5 ? 10 : 6), INKT, 1.5);
    s += rond(x, tafel - r, r, VAK) + rond(x, tafel - r, 4, '#fff', INKT, 1.5) + lijn(x + 6 * Math.sin(hoek), tafel - r - 6 * Math.cos(hoek), x + (r - 3) * Math.sin(hoek), tafel - r - (r - 3) * Math.cos(hoek), '#fff', 3);
    if (k(1) > .02 && k(1) < .98) s += om ? pijl(x - 62, tafel - r, 36, 0, DONKER) : pijl(l0 + lin * cm - 30, tafel - 2 * r - 8, 26, 0, DONKER);
    if (k(1) > .15) s += maat(l0, l0 + lin * cm, 58, `liniaal ${komma(lin)} cm`) + maat(x0, x, tafel + 24, `potlood ${komma(pot)} cm`, true);
    if (k(2) > .01) s += `<g opacity="${f1(k(2))}">${tekst(262, 24, 'liniaal = ringwiel', { b: 1, k: DONKER })}${tekst(x + 30, tafel - r + 5, om ? 'potlood = drager' : 'potlood = planeetwiel', { a: 'start', b: 1, k: VAK })}${tekst(352, tafel + 29, 'tafel = zonnewiel', { a: 'end', b: 1 })}</g>`;
    return s;
  }
});
export const liniaal = rol(false), liniaalOm = rol(true);
registreer({ 'fiets-traprondje': traprondje, 'fiets-liniaal': liniaal, 'fiets-liniaal-om': liniaalOm });
