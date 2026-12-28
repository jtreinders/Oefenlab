/* Meer animaties bij de hulpknoppen van Pompen en leidingen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, maat, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, plek, stroom, water, wiel, vlam, staaf, assen, vat } from '../mechanismenlab/animatiedelen.js';

export const handstraal = maak({
  duur: 16000, hoogte: 206, naam: 'Een waterstraal remt af tegen een hand. In een pomphuis remt het water af doordat de ruimte wijder wordt. Snelheid wordt druk.',
  teksten: ['Een snelle waterstraal. Er is veel snelheid en weinig druk.', 'Het water botst tegen je hand en remt af. Je voelt het duwen: dat is druk.', 'In het pomphuis wordt de ruimte steeds wijder. Het water stroomt daar langzamer.', 'Snelheid gaat eraf, druk komt erbij. De energie is niet weg.'],
  teken(p, k) {
    const a = 1 - k(2), h = k(1), q = k(3); let s = schijn(a, vlak(0, 74, 70, 30, VAK, 3) + vlak(70, 80, h > .3 ? 170 : 290, 18, WATER, 0, WATER, 0) + stroom([[70, 89], [h > .3 ? 236 : 356, 89]], 9, p * 5, KOUD, 4) + (h > .02 ? schijn(h, `<path d="M246 42Q240 88 246 138L274 138Q286 88 274 42Z" fill="${HUID}" stroke="${INKT}" stroke-width="3"/>` + lijn(270, 128, 340, 170, HEET, 22) + pad([[238, 78], [226, 50], [212, 36]], KOUD, 5) + pad([[238, 100], [226, 128], [212, 142]], KOUD, 5) + pijl(292, 89, 34, 0, FOUT, 7)) : ''));
    const w = u => 12 + 30 * u; const O = [], U = []; for (let i = 0; i <= 30; i++) { const u = i / 30, z = (-200 + 290 * u) * Math.PI / 180, c = [150, 86]; O.push([c[0] + (42 + w(u)) * Math.cos(z), c[1] + (42 + w(u)) * Math.sin(z) * .92]); U.push([c[0] + 42 * Math.cos(z), c[1] + 42 * Math.sin(z) * .92]); } const M = O.map((o, i) => [(o[0] + U[i][0]) / 2, (o[1] + U[i][1]) / 2]);
    s += schijn(1 - a, pad([...O, ...U.slice().reverse()], INKT, 3, WATER, true) + [0, 1, 2, 3, 4, 5, 6].map(i => { const u = ((p * 2 + i / 7) % 1) ** .6; const j = Math.min(29, Math.floor(u * 30)); return rond(M[j][0], M[j][1], 4.5, KOUD); }).join('') + wiel(150, 86, 34, p * 500, ZACHT, 3) + tekst(56, 60, 'nauw', { b: 1, s: 14 }) + tekst(56, 78, 'snel', { s: 14 }) + tekst(196, 186, 'wijd: langzaam', { b: 1, s: 14 }) );
    const sn = op([90, 14, 90, 30], k), dr = op([14, 90, 14, 74], k); return s + (a > .5 ? vlak(20, 172, sn * 1.3, 16, KOUD, 2) + tekst(20, 166, 'snelheid', { a: 'start', b: 1, s: 14 }) + vlak(190, 172, dr * 1.3, 16, FOUT, 2) + tekst(190, 166, 'druk', { a: 'start', b: 1, s: 14 }) : staaf(286, 150, 34, 110, sn / 100, KOUD, 'snelheid') + staaf(334, 150, 34, 110, dr / 100, FOUT, 'druk'));
  }
});

export const berg = maak({
  duur: 16000, hoogte: 206, naam: 'Water kookt beneden bij 100 graden, op de Mount Everest bij ongeveer 70. In een pomp kan zelfs koud water koken, als de druk laag genoeg is.',
  teksten: ['Beneden duwt er veel lucht op het water. Het kookt pas bij 100 °C.', 'Boven op de Mount Everest is de luchtdruk maar een derde. Water kookt daar al bij 70 °C.', 'Bij het oog van de waaier is de druk nog veel lager.', 'Daar kookt zelfs koud water. De bellen zijn waterdamp, geen lucht.'],
  teken(p, k) {
    const a = 1 - k(2), u = k(1), b = k(3), x = 60 + 118 * u, y = 172 - 124 * u; const bel = (cx, cy, br, n) => Array.from({ length: n }, (_, i) => { const v = (p * 6 + i / n) % 1; return rond(cx - br + (i * 37 % 100) / 100 * 2 * br, cy - v * 14, 2 + 2 * v, '#fff', '#146481', 1.3); }).join('');
    let s = schijn(a, pad([[0, 206], [0, 176], [76, 174], [178, 52], [236, 122], [270, 104], [360, 190], [360, 206]], INKT, 3, ZACHT, true) + pad([[148, 88], [178, 52], [205, 85], [190, 80], [178, 92], [166, 80]], INKT, 2, '#fff', true) + vlak(x - 22, y - 34, 44, 26, WATER, 2, INKT, 3) + bel(x, y - 13, 16, 7) + vlam(x, y + 2, .4) + tekst(276, 44, u > .5 ? '⅓ van de luchtdruk' : 'gewone luchtdruk', { b: 1, s: 14 }) + tekst(276, 74, u > .5 ? '70 °C' : '100 °C', { b: 1, s: 22, k: FOUT }));
    s += schijn(1 - a, vlak(0, 66, 170, 60, WATER, 0, WATER, 0) + rond(230, 96, 74, WATER, INKT, 4) + vlak(150, 68, 20, 56, WATER, 0, WATER, 0) + lijn(0, 66, 162, 66, INKT, 4) + lijn(0, 126, 162, 126, INKT, 4) + draai(p * 240, 230, 96, [0, 1, 2, 3, 4].map(i => draai(i * 72, 230, 96, `<path d="M248 96Q268 92 284 116" fill="none" stroke="${VAK}" stroke-width="8" stroke-linecap="round"/>`)).join('')) + rond(230, 96, 18, '#dff0fa', INKT, 3) + stroom([[0, 96], [212, 96]], 6, p * 3, KOUD, 4) + (b > .05 ? schijn(b, [[196, 78], [204, 112], [226, 88], [238, 102], [230, 110], [214, 96], [246, 82]].map(([bx, by], i) => rond(bx, by, 5 + 2 * Math.sin(p * 14 + i * 2), '#fff', '#146481', 2)).join('')) : '') + tekst(76, 48, 'oog: heel lage druk', { b: 1, s: 14, k: FOUT }) + tekst(76, 160, '20 °C', { b: 1, s: 20, k: '#146481' }) + (b > .5 ? tekst(76, 182, 'en toch kookt het', { b: 1, s: 14 }) : '')); return s;
  }
});

export const garnaal = maak({
  duur: 16000, hoogte: 200, naam: 'Een pistoolgarnaal klapt zijn schaar dicht. Er schiet een waterstraal uit. Daarin ontstaat een dampbel die met een knal inklapt.',
  teksten: ['Een pistoolgarnaal van een paar centimeter. Eén schaar is heel groot en staat open.', 'Hij klapt de schaar dicht. Er schiet een straal water uit, zo snel dat er een dampbel ontstaat.', 'De bel klapt in. Dat geeft de knal, niet de schaar.', 'Het visje is verdoofd. In een pomp doen dampbellen hetzelfde: het klinkt als grind.'],
  teken(p, k) {
    const o = 24 * (1 - klem((p - .3) / .4)), b = klem((p - .7) / .3) * (1 - klem((p - 1.6) / .3)), kn = k(2) * (1 - k(3)), x = 206; let s = vlak(0, 0, 360, 200, '#dff0fa', 0, '#dff0fa', 0) + `<path d="M0 172Q90 160 180 172T360 170V200H0Z" fill="${HOUT}"/>`; s += `<path d="M10 148L2 134L22 132Q40 100 84 104Q112 106 122 122L118 142Q70 156 10 148Z" fill="${HEET}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + [34, 54, 74].map(q => pad([[q, 107 + Math.abs(q - 74) * .12], [q - 5, 148]], INKT, 2)).join('') + [50, 68, 86, 102].map((q, i) => lijn(q, 146, q - 6 + 2 * Math.sin(p * 9 + i), 166, INKT, 3)).join('') + lijn(112, 110, 118, 96, INKT, 3) + rond(119, 93, 5, INKT) + lijn(116, 134, 136, 132, HEET, 9);
    s += draai(8, 136, 132, `<path d="M134 118Q160 104 196 124L196 134Q160 148 134 142Z" fill="${HEET}" stroke="${INKT}" stroke-width="3"/>`) + draai(-o, 148, 122, `<path d="M146 122Q166 98 198 118L196 126Q168 116 150 128Z" fill="#c94f2c" stroke="${INKT}" stroke-width="3"/>`); if (p > .6 && p < 1.7) s += [0, 1, 2].map(i => lijn(204, 126 + i * 8, 204 + 40 * klem((p - .6) / .4), 124 + i * 10, KOUD, 4)).join(''); if (b > .02) s += rond(x + 52, 132, 20 * b, '#fff', '#146481', 3); if (kn > .1) s += Array.from({ length: 10 }, (_, i) => { const z = i * Math.PI / 5; return lijn(258 + 12 * Math.cos(z), 132 + 12 * Math.sin(z), 258 + (18 + 14 * kn) * Math.cos(z), 132 + (18 + 14 * kn) * Math.sin(z), FOUT, 5); }).join('') + tekst(258, 84, 'knal!', { b: 1, s: 20, k: FOUT });
    const v = k(3); s += zet(322, 112 + 24 * v, `<g transform="scale(1 ${v > .5 ? -1 : 1})"><path d="M-22 0Q-4 -16 14 0L28 -10V10L14 0Q-4 16 -22 0Z" fill="${KOUD}" stroke="${INKT}" stroke-width="2.5" stroke-linejoin="round"/>` + (v > .5 ? lijn(-15, -4, -9, 2, INKT, 2) + lijn(-15, 2, -9, -4, INKT, 2) : rond(-12, -2, 2.5, INKT)) + '</g>'); return s + tekst(16, 30, ['schaar open', 'dampbel', 'de bel klapt in', 'verdoofd'][Math.round(p)], { a: 'start', b: 1, s: 17 });
  }
});

/** Druk (kPa) als meters water, met 10 kPa per meter. */
export const meters = kPa => kPa / 10;
export const speling = maak({
  duur: 16000, hoogte: 206, naam: 'Een kolom van 80 kilopascal. Bij 20 kilopascal kookt het water. Daartussen zit 60 kilopascal, ongeveer 6 meter water.',
  teksten: ['Vóór de pomp is de druk 80 kPa. Teken dat als een kolom water van ongeveer 8 m.', 'Bij 20 kPa gaat het water koken. Zover mag de druk nooit zakken.', 'Er zit 80 − 20 = 60 kPa tussen.', 'Dat is ongeveer 6 m water. Zoveel druk mag er bij de inlaat nog af.'],
  teken(p, k) {
    const Y = q => 184 - q * 2, x = 80; let s = vlak(x, Y(80), 64, 160, WATER, 0, WATER, 0) + (k(1) > .02 ? schijn(k(1), vlak(x, Y(20), 64, 40, '#f4b9a4', 0, '#f4b9a4', 0) + [0, 1, 2, 3, 4, 5].map(i => rond(x + 8 + i * 10, 178 - ((p * 60 + i * 13) % 30), 3.5, '#fff', FOUT, 1.5)).join('') + lijn(x - 8, Y(20), x + 90, Y(20), FOUT, 3.5) + tekst(x + 96, Y(20) + 5, '20 kPa: water kookt', { a: 'start', b: 1, k: FOUT })) : '') + pad([[x, 12], [x, 184], [x + 64, 184], [x + 64, 12]], INKT, 4); s += [0, 2, 4, 6, 8].map(m => lijn(x - 8, 184 - m * 20, x, 184 - m * 20, INKT, 2) + tekst(x - 14, 189 - m * 20, `${m} m`, { a: 'end', s: 14 })).join('') + lijn(x, Y(80), x + 90, Y(80), '#146481', 3) + tekst(x + 96, Y(80) + 5, '80 kPa: vóór de pomp', { a: 'start', b: 1, k: '#146481' });
    return s + schijn(k(2), pijl(x + 82, 80, 0, -48, GOED, 5) + pijl(x + 82, 90, 0, 48, GOED, 5) + tekst(x + 98, 82, '60 kPa speling', { a: 'start', b: 1, k: GOED })) + schijn(k(3), tekst(x + 98, 106, '≈ 6 m water', { a: 'start', b: 1, s: 19, k: GOED }));
  }
});

/** Opvoerhoogte van n parallelle pompen en wat de leiding vraagt (m), bij Q in m³/h. */
export const pomp = (Q, n = 1) => 68 / 3 - 2 / 75 * (Q / n) ** 2, leiding = Q => .08 * Q * Q, punt = n => Math.sqrt(68 / 3 / (.08 + 2 / 75 / n / n));
const GX = Q => 46 + Q * 11.6, GY = H => 170 - H * 4.4;
const lijnen = (extra = '') => assen(46, 170, 296, 156) + [10, 20].map(q => tekst(GX(q), 189, `${q}`, { s: 14 })).join('') + tekst(344, 189, 'm³/h', { a: 'end', s: 14 }) + tekst(16, 20, 'm', { s: 14 }) + [10, 20, 30].map(h => tekst(40, GY(h) + 5, `${h}`, { a: 'end', s: 14 })).join('') + extra;
const kromme = (f, t, kl) => pad(Array.from({ length: 41 }, (_, i) => [GX(t * i / 40), GY(f(t * i / 40))]), kl, 4);
export const snijpunt = maak({
  duur: 18000, hoogte: 206, naam: 'Een grafiek met de pomp en de leiding. Links van het snijpunt gaat het water sneller, rechts langzamer. Het komt vanzelf op het snijpunt uit.',
  teksten: ['De pomplijn zegt wat de pomp levert. De leidinglijn zegt wat de leiding vraagt.', 'Bij 10 m³/h levert de pomp 20 m, maar de leiding vraagt 8 m. Er is over: het water gaat sneller.', 'Bij 20 m³/h levert de pomp 12 m en vraagt de leiding 32 m. Te weinig: het water gaat langzamer.', 'Waar de lijnen kruisen, is leveren gelijk aan vragen. Daar blijft het staan.'],
  teken(p, k) {
    const f = Math.round(p); let s = lijnen() + kromme(q => pomp(q), 24, VAK) + kromme(leiding, 20.6, HEET) + tekst(GX(1), GY(24.4), 'pomp', { a: 'start', b: 1, k: VAK }) + tekst(GX(15), GY(29), 'leiding', { a: 'end', b: 1, k: '#a8401c' }); if (f === 1 || f === 2) { const q = f * 10, r = (p * 60) % 14; s += lijn(GX(q), 170, GX(q), GY(f === 1 ? 20 : 32), INKT, 2, ' stroke-dasharray="4 4"') + rond(GX(q), GY(pomp(q)), 6, VAK) + rond(GX(q), GY(leiding(q)), 6, HEET) + pijl(GX(q) + (f === 1 ? 6 + r * .3 : -6 - r * .3), 160, f === 1 ? 34 : -34, 0, f === 1 ? GOED : FOUT, 6) + (f === 1 ? tekst(GX(6.4), 126, 'sneller', { b: 1, k: GOED }) : tekst(GX(20.4), 150, 'langzamer', { a: 'start', b: 1, k: FOUT })); }
    const w = punt(1); return s + schijn(k(3), lijn(GX(w), 170, GX(w), GY(pomp(w)), GOED, 2.5, ' stroke-dasharray="4 4"') + rond(GX(w) + 16 * (1 - k(3)), GY(pomp(w)), 8, GOED) + tekst(GX(w) + 14, GY(pomp(w)) + 1, 'werkpunt', { a: 'start', b: 1, k: GOED }));
  }
});

export const tweepompen = maak({
  duur: 18000, hoogte: 206, naam: 'Een grafiek met één pomp, twee pompen parallel en de leiding. Met twee pompen gaat er maar een beetje meer water door de leiding.',
  teksten: ['Eén pomp op deze leiding geeft ongeveer 14,6 m³/h.', 'Zet er een tweede pomp naast. Geeft dat twee keer zoveel?', 'Twee keer zoveel water vraagt 2 × 2 = 4 keer zoveel hoogte. Dat halen de pompen lang niet.', 'Het nieuwe snijpunt ligt bij ongeveer 16,2 m³/h. Er komt hier dus maar weinig bij.'],
  teken(p, k) {
    const a = punt(1), b = punt(2); let s = lijnen() + kromme(leiding, 20.6, HEET) + tekst(GX(17.5), GY(33), 'leiding', { a: 'end', b: 1, k: '#a8401c' }) + kromme(q => pomp(q), 24, VAK) + tekst(344, 160, '1 pomp', { a: 'end', b: 1, k: VAK }) + rond(GX(a), GY(pomp(a)), 7, VAK); s += schijn(k(1), kromme(q => pomp(q, 2), 25.4, GOED) + tekst(GX(1), GY(24.6), '2 pompen', { a: 'start', b: 1, k: GOED })); s += schijn(k(2) * (1 - k(3)), pijl(GX(20.7), GY(32), 5, -16, FOUT, 5) + tekst(296, 44, '4 ×', { a: 'start', b: 1, k: FOUT }) + tekst(296, 62, 'zo hoog', { a: 'start', b: 1, k: FOUT }));
    return s + schijn(k(3), rond(GX(b), GY(pomp(b, 2)), 7, GOED) + lijn(GX(a), 170, GX(a), GY(pomp(a)), VAK, 2, ' stroke-dasharray="4 4"') + lijn(GX(b), 170, GX(b), GY(pomp(b, 2)), GOED, 2, ' stroke-dasharray="4 4"') + tekst(GX(a) - 5, 164, '14,6', { a: 'end', b: 1, s: 14 }) + tekst(GX(b) + 5, 164, '16,2', { a: 'start', b: 1, s: 14, k: GOED }));
  }
});

/** ½ρv² van water in kPa. */
export const stuw = v => .5 * v * v;
export const potjes = maak({
  duur: 16000, hoogte: 206, naam: 'Water stroomt van een wijde naar een nauwe buis. Het totaal blijft 20,5 kilopascal. In het nauwe stuk gaat er meer naar snelheid en minder naar druk.',
  teksten: ['Water stroomt door een wijde buis die nauwer wordt. De buis ligt overal even hoog.', 'In het wijde stuk: 1 m/s. Er zit maar 0,5 kPa in de snelheid en 20 kPa in de druk.', 'In het nauwe stuk stroomt het water met 4 m/s. Daar zit 8 kPa in de snelheid.', 'Het totaal blijft 20,5 kPa. Voor de druk blijft dus 12,5 kPa over.'],
  teken(p, k) {
    let s = pad([[8, 16], [150, 16], [196, 38], [352, 38], [352, 58], [196, 58], [150, 82], [8, 82]], INKT, 0, WATER, true) + pad([[8, 16], [150, 16], [196, 38], [352, 38]], INKT, 4) + pad([[8, 82], [150, 82], [196, 58], [352, 58]], INKT, 4); for (let i = 0; i < 5; i++) { const u = (p * 2 + i / 5) % 1, x = u < .72 ? 8 + u / .72 * 150 : 158 + (u - .72) / .28 * 194; s += rond(x, 48, 5, KOUD) + (x < 150 ? rond(x, 30, 5, KOUD) + rond(x, 67, 5, KOUD) : ''); }
    const balk = (x, v, u, d) => { const S = 4.2, a = stuw(v) * S, t = 86.1; return schijn(u, vlak(x, 192 - t, 44, t - a, FOUT, 0) + vlak(x, 192 - a, 44, a, KOUD, 0)) + (d ? tekst(x + 54, 140, v === 1 ? 'druk 20' : 'druk 12,5', { a: 'start', b: 1, k: FOUT }) : '') + (u > .5 ? tekst(x + 54, 188, v === 1 ? 'snelheid 0,5' : 'snelheid 8', { a: 'start', b: 1, k: '#146481' }) : ''); }; return s + balk(26, 1, k(1), k(1) > .5) + balk(208, 4, k(2), k(3) > .5) + tekst(110, 101, k(1) > .5 ? '1 m/s' : '', { b: 1 }) + (k(2) > .5 ? tekst(286, 80, '4 m/s', { b: 1 }) : '') + (k(3) > .5 ? lijn(26, 105.9, 252, 105.9, INKT, 2, ' stroke-dasharray="5 5"') + tekst(180, 101, '20,5 kPa', { a: 'start', b: 1, s: 14 }) : '');
  }
});

export const heuvel = maak({
  duur: 16000, hoogte: 206, naam: 'Twee paden van de top van een heuvel naar dezelfde bank. Het ene is kort en steil, het andere lang en flauw. Je daalt op allebei evenveel meters.',
  teksten: ['Twee wandelaars staan op de top. Beneden staat een bank.', 'De een neemt het korte, steile pad. De ander het lange, flauwe pad.', 'Ze komen bij dezelfde bank uit. Allebei zijn ze 50 m gedaald.', 'Zo is het ook met druk. Tak A en tak B beginnen en eindigen op dezelfde plek, dus de drukval is gelijk.'],
  teken(p, k) {
    const g = k(3), u = klem((p - .2) / 1.6); const A = [[110, 34], [120, 90], [138, 166]], B = [[110, 34], [230, 62], [334, 88], [210, 118], [310, 144], [138, 166]]; let s = schijn(1 - g, `<path d="M0 172Q70 28 110 26Q150 30 230 48L356 78V172Z" fill="${GROEN}"/>` + lijn(0, 172, 360, 172, INKT, 3) + pad(A, '#fff', 7) + pad(A, HEET, 4) + pad(B, '#fff', 7) + pad(B, VAK, 4) + vlak(112, 160, 34, 5, HOUT, 1) + lijn(117, 165, 117, 173, INKT, 3) + lijn(141, 165, 141, 173, INKT, 3)); const a = plek(A, u * 1.25), b = plek(B, u); s += schijn(1 - g, popje(a[0] - 4, a[1], .4) + popje(b[0] + 6, b[1], .4) + pijl(40, 34, 0, 126, FOUT, 5) + lijn(30, 32, 96, 32, FOUT, 2, ' stroke-dasharray="4 4"') + tekst(56, 194, '50 m omlaag', { b: 1, k: FOUT }) + tekst(230, 194, u > .95 ? 'allebei 50 m gedaald' : '', { b: 1, k: GOED }));
    const TA = [[20, 100], [90, 100], [90, 52], [270, 52], [270, 100], [340, 100]], TB = [[20, 100], [90, 100], [90, 150], [270, 150], [270, 100], [340, 100]]; return s + schijn(g, pad(TA, INKT, 22) + pad(TB.slice(1, 5), INKT, 34) + pad(TA, WATER, 16) + pad(TB, WATER, 16) + pad(TB.slice(1, 5), WATER, 28) + stroom(TA, 7, p * 2, KOUD, 4) + stroom(TB, 12, p * 2, KOUD, 4) + tekst(180, 32, 'tak A: nauw', { b: 1 }) + tekst(180, 184, 'tak B: wijd', { b: 1 }) + rond(78, 100, 9, FOUT) + rond(282, 100, 9, FOUT) + tekst(180, 106, 'zelfde drukval', { b: 1, k: FOUT }));
  }
});

/** Opvoerhoogte (m) bij 1500 omw/min en Q m³/h. */
export const hoogte = Q => 26 - .016 * Q * Q;
export const verdeling = maak({
  duur: 16000, hoogte: 206, naam: 'De pomp levert 19,6 meter. Daarvan gaat 5 meter naar het optillen en 14,6 meter naar de wrijving.',
  teksten: ['De pomp levert bij dit debiet 26 − 6,4 = 19,6 m hoogte.', 'Het bovenste vat staat 5 m hoger. Die 5 m gaat op aan optillen.', 'Er blijft 19,6 − 5 = 14,6 m over.', 'Die is voor de wrijving in de leidingen. Lange of nauwe leiding? Dan is er meer nodig en stroomt er minder.'],
  teken(p, k) {
    const S = 8, y = 186, o = k(1), w = k(2); let s = vat(20, 178, 70, 40, .6) + vat(150, 178 - 62, 70, 40, .6) + pad([[84, 168], [118, 168], [118, 70], [160, 70], [160, 92]], INKT, 13) + pad([[84, 168], [118, 168], [118, 70], [160, 70], [160, 92]], WATER, 8) + stroom([[84, 168], [118, 168], [118, 70], [160, 70], [160, 92]], 8, p * 3, KOUD, 3.5) + rond(118, 150, 16, VAK) + tekst(118, 155, 'P', { b: 1, k: '#fff' }) + schijn(o, pijl(140, 154, 0, -58, GOED, 5) + tekst(150, 142, '5 m', { a: 'start', b: 1, k: GOED })); s += vlak(256, y - 19.6 * S, 40, 19.6 * S, ZACHT, 0, INKT, 3) + schijn(o, vlak(256, y - 5 * S, 40, 5 * S, GOED, 0, INKT, 3) + tekst(304, y - 14, '5 m', { a: 'start', b: 1, k: GOED })) + schijn(w, vlak(256, y - 19.6 * S, 40, 14.6 * S, HEET, 0, INKT, 3) + tekst(304, 92, '14,6', { a: 'start', b: 1, k: '#a8401c' }) + tekst(304, 110, 'm', { a: 'start', b: 1, k: '#a8401c' })) + tekst(276, 22, '19,6 m', { b: 1, s: 17 });
    return s + schijn(k(3), tekst(70, 60, 'wrijving', { b: 1, k: '#a8401c' }) + pijl(86, 70, 22, 18, HEET, 4)) + tekst(118, 200, 'pomp', { b: 1, s: 14 });
  }
});

/** Drukstoot (Pa) als water met v m/s ineens stilstaat. */
export const stoot = v => 998 * 1000 * v;
export const klap = maak({
  duur: 16000, hoogte: 206, naam: 'Water stroomt en de klep gaat in één keer dicht. De druk springt 13 bar omhoog, ongeveer vijf keer de druk in een autoband.',
  teksten: ['Het water stroomt met 1,3 m/s door de leiding.', 'De klep gaat in één keer dicht. Het water botst ertegenaan: een klap in de leiding.', 'De druk springt 13 bar omhoog. Dat is ongeveer vijf keer de druk in een autoband.', 'Die 13 bar komt bovenop de druk die er al was. Dicht dus rustig af.'],
  teken(p, k) {
    const d = klem((p - .5) / .15), t = d > .9 ? 2.5 * Math.sin(p * 120) * Math.exp(-(p - .65) * 2) : 0; let s = zet(0, t, vlak(0, 34, 360, 40, WATER, 0, WATER, 0) + (d > .5 ? vlak(250 - 90 * klem((p - .6) / .6), 34, 90 * klem((p - .6) / .6) , 40, '#f4b9a4', 0, '#f4b9a4', 0) : '') + lijn(0, 32, 360, 32, INKT, 5) + lijn(0, 76, 360, 76, INKT, 5) + stroom([[0, 54], [d > .5 ? 240 : 360, 54]], 8, d > .5 ? 1 : p * 5, KOUD, 5) + vlak(248, 32 - 34 * (1 - d) , 14, 44, INKT, 1) + lijn(255, 2, 255, 32 - 34 * (1 - d), INKT, 5)); if (d > .9 && p < 1.6) s += tekst(180, 22, 'BONK!', { b: 1, s: 20, k: FOUT });
    s += schijn(k(2), Array.from({ length: 5 }, (_, i) => rond(44 + i * 42, 130, 18, '#2f3b4c', INKT, 2) + rond(44 + i * 42, 130, 9, ZACHT)).join('') + tekst(128, 172, '5 × autoband van 2,6 bar', { b: 1 }) + tekst(300, 138, '= 13 bar', { b: 1, s: 20, k: FOUT })); return s + (p < 1.5 ? tekst(110, 110, d > .5 ? 'water staat ineens stil' : '1,3 m/s', { b: 1 }) : '') + schijn(k(3), tekst(180, 198, 'bovenop de gewone druk', { b: 1, k: FOUT }));
  }
});

/** Plek van het bericht (m vanaf de klep) na t seconden, bij 1000 m/s en 500 m leiding. */
export const bericht = t => t <= .5 ? 1000 * t : Math.max(0, 1000 - 1000 * t);
const X = m => 326 - m * .56;
export const doorgeven = maak({
  duur: 16000, hoogte: 200, naam: 'Een rij mensen geeft een bericht door, terwijl iedereen op zijn plek blijft. In de leiding loopt de golf zo in een halve seconde 500 meter ver.',
  teksten: ['De klep gaat dicht. Het laagje water bij de klep roept: stop, het is hier vol!', 'Elk laagje geeft het door aan het laagje erachter. Het water zelf stroomt niet terug.', 'Na 0,5 s is het bericht 500 m verder, bij het reservoir.', 'Daar kaatst het terug. Na 1 s is het weer bij de klep.'],
  teken(p, k) {
    const t = op([0, .25, .5, 1], k), m = bericht(t); let s = vlak(4, 24, 42, 80, WATER, 0, INKT, 3) + vlak(46, 76, 280, 26, WATER, 0, INKT, 3) + vlak(X(m), 77.5, 326 - X(m), 23, '#f4b9a4', 0, INKT, 0) + vlak(324, 62, 12, 54, INKT, 1) + tekst(330, 54, 'klep', { b: 1, s: 14 }) + tekst(8, 18, 'reservoir', { a: 'start', b: 1, s: 14 }); for (let i = 0; i < 9; i++) { const x = 312 - i * 31, aan = Math.abs(x - X(m)) < 24; s += popje(x + (aan ? Math.sin(p * 30) * 2 : 0), 160, .5) + (aan ? tekst(x, 118, '!', { b: 1, s: 20, k: FOUT }) : ''); }
    return s + lijn(X(m), 70, X(m), 108, FOUT, 4) + (t > .9 ? '' : pijl(X(m), 62, t > .5 ? 26 : -26, 0, FOUT, 5)) + tekst(180, 186, `${komma(t, 2)} s: ${Math.round(m)} m van de klep`, { b: 1, s: 17 });
  }
});

export const uitveren = maak({
  duur: 16000, hoogte: 200, naam: 'Samengeperst water in een leiding veert terug het reservoir in. De druk in de leiding zakt en die drukdaling loopt naar de klep.',
  teksten: ['Het water in de leiding is samengeperst, als ingedrukte veren. De golf is bij het reservoir.', 'In het open reservoir kan de druk niet oplopen: het water kan gewoon omhoog.', 'De veer ontspant naar het reservoir toe. De druk in de leiding zakt.', 'Die drukdaling loopt als nieuwe golf naar de klep. Daar kaatst hij terug met hetzelfde teken.'],
  teken(p, k) {
    const u = k(1) * 1 / 4 + k(2) * 1 / 2 + k(3) / 4, g = 66 + u * 256, hg = 5 * u; let s = vlak(4, 60 - hg, 62, 100 + hg, WATER, 0, WATER, 0) + pad([[4, 24], [4, 160], [66, 160]], INKT, 4) + pad([[66, 24], [66, 104]], INKT, 4) + tekst(35, 18, 'open', { b: 1, s: 14 }) + (u > .02 ? pijl(35, 98, 0, -28, GOED, 5) : ''); s += vlak(66, 104, 260, 56, '#f4b9a4', 0, '#f4b9a4', 0) + vlak(66, 104, g - 66, 56, '#d6ebf7', 0, '#d6ebf7', 0); let x = 66, i = 0; const P = []; while (x < 322) { P.push([x, 132 + (i % 2 ? 14 : -14)]); x += x < g ? 15 : 7; i++; } s += pad(P, INKT, 2.5) + lijn(66, 104, 326, 104, INKT, 4) + lijn(66, 160, 326, 160, INKT, 4) + vlak(324, 92, 14, 80, INKT, 1) + tekst(331, 86, 'klep', { b: 1, s: 14 });
    s += lijn(g, 96, g, 168, FOUT, 4) + (u < .98 ? pijl(g, 92, 30, 0, FOUT, 5) : ''); return s + (g > 140 ? tekst((66 + g) / 2, 186, 'druk gezakt', { b: 1, k: '#146481' }) : '') + (g < 230 ? tekst((g + 326) / 2, 186, 'hoge druk', { b: 1, k: FOUT }) : '');
  }
});

/** Snelheid (m/s) na een val van h meter, en van water h meter onder de waterspiegel. */
export const valsnelheid = h => Math.sqrt(2 * 9.81 * h);
export const steen = maak({
  duur: 16000, hoogte: 206, naam: 'Een steen valt 1,25 meter en gaat dan 5 meter per seconde. Water uit een gat 1,25 meter onder de waterspiegel gaat even snel.',
  teksten: ['Een vat met een gat, 1,25 m onder de waterspiegel. Ernaast laat je een steen vallen van dezelfde hoogte.', 'De steen valt en gaat steeds sneller. Het water spuit intussen meteen uit het gat.', 'Na 1,25 m gaat de steen 5 m/s. Het water ook!', 'Het water bij het gat is zelf niet gevallen. De druk van het water erboven doet hetzelfde werk.'],
  teken(p, k) {
    const u = klem((p - .3) / 1.4), y = 34 + 116 * u * u; let s = vat(96, 176, 110, 160, .888) + vlak(203, 144, 8, 14, WATER, 0, WATER, 0) + pad(Array.from({ length: 9 }, (_, i) => [208 + i * 13, 151 + i * i * .55]), WATER, 11) + Array.from({ length: 5 }, (_, i) => { const v = ((p * 5 + i / 5) % 1) * 8; return rond(208 + v * 13, 151 + v * v * .55, 3.5, KOUD); }).join('') + lijn(70, 34, 340, 34, INKT, 2, ' stroke-dasharray="5 5"') + lijn(70, 151, 200, 151, INKT, 2, ' stroke-dasharray="5 5"'); s += pijl(84, 90, 0, -54, INKT, 3) + pijl(84, 94, 0, 54, INKT, 3) + tekst(76, 97, '1,25 m', { a: 'end', b: 1 }) + `<path d="M${f1(318)} ${f1(y - 9)}l12 2l5 10l-8 8l-14 -2l-4 -10Z" fill="#8593a5" stroke="${INKT}" stroke-width="2.5"/>`;
    s += u > .1 ? pijl(350, y - 6, 0, 6 + 28 * u, FOUT, 5) : ''; s += schijn(k(2), tekst(306, 132, '5 m/s', { a: 'end', b: 1, k: FOUT }) + tekst(258, 200, 'water: 5 m/s', { b: 1, k: '#146481' })); return s + schijn(k(3), [118, 144, 170].map(x => pijl(x, 52, 0, 70, GOED, 5)).join('') + tekst(150, 200, 'druk', { b: 1, k: GOED }));
  }
});

export const hevel = maak({
  duur: 18000, hoogte: 206, naam: 'Water gaat door een hevel eerst 2 meter omhoog en dan verder omlaag. De buitenlucht duwt met 101 kilopascal, in de kruin is het ongeveer 81.',
  teksten: ['De buis zit al vol water. De buitenlucht duwt op het water in het vat, met ongeveer 101 kPa.', 'In de kruin is de druk lager. Daardoor wordt het water omhoog geduwd.', 'De 2 m omhoog kost ongeveer 20 kPa. In de kruin is nog ongeveer 81 kPa over.', 'Aan de andere kant zakt het water verder dan het omhoog ging. Daardoor blijft het stromen.'],
  teken(p, k) {
    const B = [[84, 140], [84, 40], [104, 26], [206, 26], [226, 40], [226, 178]]; let s = vat(30, 166, 90, 90, .72) + vat(196, 202, 80, 34, .15 + .15 * p) + pad(B, INKT, 19) + pad(B, '#fff', 13); s += pad(B, WATER, 13) + stroom(B, 9, p * 3, KOUD, 4); s += [46, 64, 106].map(x => pijl(x, 66, 0, 28, GOED, 5)).join('') + tekst(12, 56, '101 kPa', { a: 'start', b: 1, k: GOED, s: 14 });
    s += schijn(k(1), tekst(155, 60, 'lagere druk', { b: 1, k: FOUT, s: 14 })) + schijn(k(2), tekst(155, 80, '± 81 kPa', { b: 1, k: FOUT })); return s + schijn(k(3), pijl(256, 101, 0, 70, GOED, 7) + tekst(268, 130, 'verder', { a: 'start', b: 1, k: GOED }) + tekst(268, 148, 'omlaag', { a: 'start', b: 1, k: GOED })) + tekst(300, 40, '2 m omhoog', { b: 1, s: 14 }) + lijn(250, 26, 340, 26, INKT, 1.5, ' stroke-dasharray="4 4"') + lijn(124, 101, 340, 101, INKT, 1.5, ' stroke-dasharray="4 4"');
  }
});

registreer({ 'pomp-handstraal': handstraal, 'pomp-berg': berg, 'pomp-garnaal': garnaal, 'pomp-speling': speling, 'pomp-snijpunt': snijpunt, 'pomp-tweepompen': tweepompen, 'pomp-potjes': potjes, 'pomp-heuvel': heuvel, 'pomp-verdeling': verdeling, 'pomp-klap': klap, 'pomp-doorgeven': doorgeven, 'pomp-uitveren': uitveren, 'pomp-steen': steen, 'pomp-hevel': hevel });
