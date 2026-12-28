/* Meer animaties bij de hulpknoppen van Perslucht (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, DONKER, WATER, klem, komma, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, HOUT, op, schijn, draai, zet, pad, stroom, wiel } from '../mechanismenlab/animatiedelen.js';

/** Volume (L) van 4 L buitenlucht bij een absolute druk van d bar. */
export const krimp = d => 4 / d;
export const samenpersen = maak({
  duur: 16000, hoogte: 196, naam: 'Vier liter lucht wordt samengeperst tot één liter. Het aantal deeltjes blijft gelijk, de druk wordt 4 bar.',
  teksten: ['4 liter buitenlucht, bij 1 bar. Tel de deeltjes: 24.', 'De zuiger perst de lucht samen. 2 liter, 2 bar.', 'Nu past alles in 1 liter. De druk is 4 bar absoluut.', 'Het zijn nog steeds 24 deeltjes. Er is niets verdwenen. In vrije lucht is dit nog altijd 4 liter.'],
  teken(p, k) {
    const V = op([4, 2, 1, 1], k), b = V * 68; let s = vlak(30, 40, b, 96, '#eef6fb', 0, '#eef6fb', 0); for (let i = 0; i < 24; i++) { const u = ((i % 6) + .5) / 6, v = (Math.floor(i / 6) + .5) / 4; s += rond(30 + b * u + Math.sin(p * 30 + i) * Math.min(3, V), 40 + 96 * v + 5 * Math.cos(p * 26 + i * 2), 5, KOUD, INKT, 1.2); } s += pad([[330, 38], [28, 38], [28, 138], [330, 138]], INKT, 5) + vlak(30 + b, 40, 14, 96, VAK, 1) + lijn(44 + b, 88, Math.min(352, 90 + b), 88, VAK, 9); s += [0, 1, 2, 3, 4].map(i => lijn(30 + i * 68, 142, 30 + i * 68, 150, INKT, 2) + tekst(30 + i * 68, 166, `${i}`)).join('') + tekst(352, 166, 'liter', { a: 'end', b: 1, s: 14 });
    return s + tekst(30, 26, `${komma(V, 1)} L bij ${komma(4 / V, 1)} bar`, { a: 'start', b: 1, s: 17 }) + tekst(340, 26, '24 deeltjes', { a: 'end', b: 1, k: GOED }) + schijn(k(3), tekst(180, 190, '= 4 L vrije lucht', { b: 1, k: GOED }));
  }
});

export const damp = maak({
  duur: 18000, hoogte: 206, naam: 'Lucht met druppels en waterdamp gaat door een filter. De druppels blijven achter, de damp gaat mee en wordt verderop weer druppels.',
  teksten: ['In de leiding zitten druppels en waterdamp. De damp zie je normaal niet.', 'De druppels worden opgevangen en vallen in het bakje. De damp gaat dwars door het filter.', 'Verderop koelt de leiding af. De damp wordt weer water: er hangen nieuwe druppels.', 'Net als bij een koud glas frisdrank: het water op de buitenkant kwam als damp uit de lucht.'],
  teken(p, k) {
    const g = k(3), c = k(2); let s = schijn(1 - g, vlak(0, 44, 360, 40, '#eef6fb', 0, '#eef6fb', 0) + (c > .05 ? vlak(236, 44, 124, 40, '#b9d9ee', 0, '#b9d9ee', 0) : '') + lijn(0, 42, 360, 42, INKT, 5) + lijn(0, 86, 96, 86, INKT, 5) + lijn(176, 86, 360, 86, INKT, 5) + pad([[96, 86], [96, 176], [176, 176], [176, 86]], INKT, 4) + vlak(98, 174 - 26 * klem(p), 76, 26 * klem(p), WATER, 0) + vlak(150, 44, 14, 66, '#fdeabf', 2, INKT, 2) + tekst(158, 32, 'filter', { b: 1 }) + Array.from({ length: 7 }, (_, i) => { const u = (p * 1.4 + i / 7) % 1, x = u * 370; return rond(x, 54 + (i % 3) * 9, 3, '#fff', '#146481', 1.8); }).join('') + Array.from({ length: 4 }, (_, i) => { const u = (p * 1.3 + i / 4) % 1; return u < .6 ? rond(u / .6 * 142, 66 + (i % 2) * 8, 6, KOUD) : rond(142 - 8 * Math.min(1, (u - .6) * 8), 76 + (u - .6) / .4 * 80, 6, KOUD); }).join('') + (c > .05 ? schijn(c, [252, 280, 308, 338].map((x, i) => rond(x, 80, 6, KOUD)).join('') + tekst(298, 110, 'koud', { b: 1, k: '#146481' })) : '') + rond(214, 140, 4, '#fff', '#146481', 2) + tekst(226, 145, 'waterdamp', { a: 'start' }) + rond(214, 164, 6, KOUD) + tekst(226, 169, 'druppel', { a: 'start' }));
    return s + schijn(g, pad([[138, 30], [148, 176], [212, 176], [222, 30]], INKT, 4, '#fff') + pad([[141, 62], [148, 174], [212, 174], [219, 62]], DONKER, 1, '#8a5a3c', true) + vlak(158, 74, 20, 20, '#fff', 3) + vlak(182, 92, 20, 20, '#fff', 3) + [[136, 80], [142, 112], [139, 98], [146, 146], [222, 84], [217, 118], [214, 150], [219, 102]].map(([x, y], i) => rond(x, y + (p * 20 + i * 4) % 6, 5.5, KOUD)).join('') + [0, 1, 2, 3].map(i => { const u = (p * 2 + i / 4) % 1; return rond(i % 2 ? 330 - 100 * u : 30 + 100 * u, 60 + i * 26, 3, '#fff', '#146481', 1.8); }).join('') + tekst(180, 200, 'koud glas', { b: 1 }));
  }
});

/** Kracht (N) en snelheid (cm/s) bij oppervlak a cm², 4 bar en 400 cm³/s. */
export const kracht = a => a * 4 * 10, tempo = a => 400 / a;
export const stangkant = maak({
  duur: 18000, hoogte: 206, naam: 'Een zuiger van twee kanten bekeken. Aan de stangkant is er minder oppervlak: minder kracht, maar hij gaat sneller.',
  teksten: ['Aan de volle kant duwt de lucht op 50 cm². De zuiger gaat naar rechts.', '50 cm² × 4 bar × 10 = 2000 N. De ruimte vult met 8 cm per seconde.', 'Terug: aan deze kant zit de stang in de weg. Er blijft 40 cm² over.', 'Dat geeft 1600 N. Er is minder ruimte om te vullen, dus hij gaat sneller: 10 cm/s.'],
  teken(p, k) {
    const uit = p < 1.5, x = uit ? 70 + 120 * klem(p / 1.4) : 190 - 120 * klem((p - 1.6) / 1.4); let s = vlak(24, 24, x - 24, 70, uit ? '#bfe0f2' : '#fff', 0, INKT, 0) + vlak(x + 14, 24, 238 - x - 14, 70, uit ? '#fff' : '#bfe0f2', 0, INKT, 0) + pad([[238, 48], [238, 22], [22, 22], [22, 96], [238, 96], [238, 70]], INKT, 5) + vlak(x, 24, 14, 70, VAK, 0) + vlak(x + 14, 50, 196, 18, '#a9b4c0', 0) ;
    s += uit ? [34, 50, 66, 82].map(y => pijl(x - 32, y, 26, 0, GOED, 4)).join('') : [32, 42, 76, 87].map(y => pijl(x + 46, y, -26, 0, GOED, 4)).join(''); const cy = 152; s += rond(70, cy, 38, '#bfe0f2', INKT, 3) + (uit ? '' : rond(70, cy, 17, '#fff', INKT, 3) + tekst(70, cy + 5, 'stang', { s: 14 })) + tekst(122, cy - 14, uit ? '50 cm²' : '50 − 10 = 40 cm²', { a: 'start', b: 1 }); const toon = uit ? k(1) : k(3); s += schijn(toon, tekst(122, cy + 10, uit ? '2000 N' : '1600 N', { a: 'start', b: 1, s: 18, k: uit ? GOED : FOUT }) + tekst(122, cy + 36, uit ? '8 cm/s' : '10 cm/s', { a: 'start', b: 1, s: 18, k: uit ? FOUT : GOED }) + tekst(212, cy + 10, uit ? 'meer kracht' : 'minder kracht', { a: 'start' }) + tekst(212, cy + 36, uit ? 'langzamer' : 'sneller', { a: 'start' })); return s;
  }
});

export const blazen = maak({
  duur: 18000, hoogte: 206, naam: 'Een vrachtwagen sleept lucht mee langs een fietser. In een ejector sleept een straal lucht mee uit de zuignap.',
  teksten: ['Een vrachtwagen rijdt vlak langs je. Hij sleept lucht mee en jij voelt dat trekken.', 'In een ejector spuit een snelle luchtstraal door de kamer.', 'De straal sleept de lucht uit de kamer mee naar de uitlaat. De druk in de kamer zakt.', 'De lucht onder de zuignap stroomt naar de kamer. De nap zuigt zich vast.'],
  teken(p, k) {
    const a = 1 - k(1), vx = 24 + klem(p / .8) * 340; let s = schijn(a, lijn(0, 150, 360, 150, INKT, 4) + wiel(230, 134, 15, p * 200, '#fff', 4) + wiel(272, 134, 15, p * 200, '#fff', 4) + pad([[230, 134], [250, 134], [264, 108], [240, 108]], VAK, 4) + lijn(242, 102, 256, 80, HEET, 11) + rond(258, 66, 9, HUID) + vlak(vx, 48, 96, 78, '#dbe3ec', 2, INKT, 3) + vlak(vx + 98, 76, 36, 50, HEET, 4, INKT, 3) + rond(vx + 22, 134, 15, VAK) + rond(vx + 112, 134, 15, VAK) + [0, 1, 2].map(i => pijl(vx - 50 - i * 8, 62 + i * 26, 36, 0, KOUD, 4)).join('') + tekst(180, 186, 'lucht gaat mee', { b: 1, k: '#146481' }));
    const n = k(3), d = k(2); s += schijn(1 - a, `<path d="M60 26H150V60H350V94H200V94H200V136H160V94H60Z" fill="${d > .5 ? '#fff' : '#eef6fb'}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + pad([[14, 62], [84, 62], [116, 72], [84, 86], [14, 86]], INKT, 3, VAK) + stroom([[20, 74], [116, 74], [350, 77]], 13, p * 5, TWEE, 5) + (d > .05 ? stroom([[176, 130], [180, 92], [230, 86], [350, 86]], 6, p * 3, KOUD, 4.5) : '') + pad([[180 - 46, 170 - 0], [166, 138], [194, 138], [226, 170]], INKT, 3, HEET, true) + vlak(90, 172 + 0, 180, 14, HOUT, 1) + tekst(20, 52, 'straal', { a: 'start', b: 1, s: 14 }) + tekst(300, 48, 'uitlaat', { b: 1, s: 14 }) + (d > .5 ? tekst(104, 48, 'lage druk', { b: 1, s: 14, k: FOUT }) : tekst(104, 48, 'kamer', { b: 1, s: 14 })) + (n > .1 ? [110, 250].map(x => pijl(x, 206 - 4, 0, -10, GOED, 5)).join('') + tekst(300, 164, 'zuigt vast', { b: 1, k: GOED }) : '')); return s;
  }
});

const paard = (x, y, z, f) => zet(x, y, `<g transform="scale(${z} 1)">${[-20, -13, 12, 19].map((q, i) => lijn(q, -20, q + 6 * Math.sin(f + i * 2), 0, '#8a5a3c', 5)).join('')}<ellipse cx="0" cy="-26" rx="26" ry="12" fill="#8a5a3c" stroke="${INKT}" stroke-width="2"/><path d="M16 -30L32 -54L46 -44L42 -38L34 -40L26 -20Z" fill="#8a5a3c" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/></g>`);
export const paarden = maak({
  duur: 18000, hoogte: 200, naam: 'Twee halve bollen met niets erin. Twee teams paarden krijgen ze niet los. Met lucht erin vallen ze vanzelf uit elkaar.',
  teksten: ['Twee holle halve bollen tegen elkaar, met lucht erin. Buiten en binnen duwt de lucht even hard.', 'Pomp de lucht eruit. Nu duwt alleen de buitenlucht nog: 20 000 N, het gewicht van ongeveer 2000 kg.', 'Twee teams paarden trekken zo hard ze kunnen. De bollen blijven dicht.', 'Laat de lucht er weer in. De helften vallen vanzelf uit elkaar.'],
  teken(p, k) {
    const leeg = k(1) * (1 - k(3)), t = k(2) * (1 - k(3)), o = k(3) * 26, val = k(3) * 18; const w = t * 1.5 * Math.sin(p * 60); let s = lijn(0, 160, 360, 160, INKT, 3); const half = z => draai(z * val, 180 + z * o, 92, `<path d="M${180 + z * o} 48A44 44 0 0 ${z > 0 ? 1 : 0} ${180 + z * o} 136Z" fill="#fff" stroke="${INKT}" stroke-width="7"/>` + rond(180 + z * (o + 52), 92, 7, 'none', INKT, 4)); s += half(1) + half(-1); s += Array.from({ length: 9 }, (_, i) => schijn(1 - leeg, rond(180 + ((i % 3) - 1) * 20 + (i % 3 - 1) * o, 70 + Math.floor(i / 3) * 20 + 3 * Math.sin(p * 30 + i), 5, KOUD))).join('');
    if (leeg > .3) s += [[180, 14, 0, 24], [180, 156, 0, -12], [116, 46, 18, 13], [244, 46, -18, 13]].slice(0, 4).map(([x, y, dx, dy]) => pijl(x, y, dx, dy, GOED, 5)).join(''); s += schijn(t, paard(58 + w, 158, -1, p * 20) + paard(302 - w, 158, 1, p * 20) + lijn(84 + w, 132, 122, 94, INKT, 3) + lijn(276 - w, 132, 238, 94, INKT, 3)); return s + tekst(180, 188, ['lucht binnen en buiten', 'leeg vanbinnen', 'ze krijgen hem niet open', 'weer lucht erin'][Math.round(p)], { b: 1 });
  }
});

registreer({ 'pneu-samenpersen': samenpersen, 'pneu-damp': damp, 'pneu-stangkant': stangkant, 'pneu-blazen': blazen, 'pneu-paarden': paarden });
