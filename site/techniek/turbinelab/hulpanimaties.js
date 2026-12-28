/* Meer animaties bij de hulpknoppen van Turbines (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, popje, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, schijn, draai, pad, stroom, vlam, zon, huis, vink, kruis, bliksem, strooi } from '../mechanismenlab/animatiedelen.js';

/** Vermogens (MW) in de gasturbine. */
export const AS = { turbine: 30, compressor: 17, generator: 30 - 17 };
export const verdeling = maak({
  duur: 16000, hoogte: 206, naam: 'Een gasturbine. De turbine levert 30 megawatt. Daarvan gaat 17 naar de compressor en 13 naar de generator.',
  teksten: ['De compressor perst koude lucht samen. Dat kost 17 MW.', 'De vlam maakt de lucht heet. Heet gas neemt veel meer ruimte in.', 'Het hete gas zet uit en draait de turbine. Dat levert 30 MW.', '17 MW gaat via de as naar de compressor. Er blijft 30 − 17 = 13 MW over voor de generator.'],
  teken(p, k) {
    const h = k(1), t = k(2); let s = pad([[30, 24], [120, 48], [120, 92], [30, 116]], INKT, 4, '#c3def0', true) + vlak(120, 50, 70, 40, h > .3 ? '#f8d2c2' : '#eef6fb', 0, INKT, 4) + pad([[190, 48], [280, 22], [280, 118], [190, 92]], INKT, 4, t > .3 ? '#f3b59f' : '#eef6fb', true) + lijn(16, 70, 316, 70, VAK, 8) + [48, 70, 92].map((x, i) => lijn(x, 36 + i * 7, x, 104 - i * 7, VAK, 5)).join('') + [214, 238, 262].map((x, i) => lijn(x, 48 - i * 7, x, 92 + i * 7, VAK, 5)).join('') + rond(330, 70, 22, TWEE, INKT, 3) + tekst(330, 76, 'G', { b: 1, s: 17 }) + (h > .1 ? vlam(142, 66, .6 * h) + vlam(166, 66, .6 * h) : ''); s += stroom([[4, 56], [120, 60]], 6, p * 3, KOUD, 4) + (h > .3 ? stroom([[122, 80], [190, 80]], 4, p * 3, HEET, 5) : '') + (t > .3 ? stroom([[190, 82], [290, 104]], 6, p * 4, HEET, 6) : '');
    s += tekst(74, 138, 'compressor', { b: 1, s: 14 }) + tekst(236, 138, 'turbine', { b: 1, s: 14 }); const S = 8; s += vlak(60, 150, 30 * S * t, 18, HEET, 0) + (t > .5 ? tekst(306, 165, '30 MW', { a: 'start', b: 1 }) : '') + vlak(60, 172, 17 * S, 18, KOUD, 0) + tekst(128, 187, '17 MW', { b: 1 }); return s + schijn(k(3), vlak(60 + 17 * S, 172, 13 * S, 18, TWEE, 0) + tekst(60 + 23.5 * S, 187, '13 MW', { b: 1 }));
  }
});

/** Snelheid (m/s) na een val van h meter. */
export const val = h => Math.sqrt(2 * 9.81 * h);
export const bakje = maak({
  duur: 16000, hoogte: 206, naam: 'Een waterstraal in een bakje van een peltonrad. Staat het bakje stil, dan schiet het water even snel terug. Gaat het half zo snel, dan valt het water zonder snelheid neer.',
  teksten: ['Een straal van 63 m/s raakt een bakje dat stilstaat. Het water keert om en schiet bijna even snel terug.', 'Dat water neemt zijn energie weer mee. Zonde!', 'Laat het bakje met de helft van de snelheid meebewegen: ruim 31 m/s.', 'Nu heeft het water na de bocht bijna geen snelheid meer. Het valt omlaag. De energie zit in het rad.'],
  teken(p, k) {
    const m = k(2), u = m > .5 ? ((p * 2.2) % 1) : 0, x = 190 + (m > .5 ? 110 * u : 0); let s = vlak(0, 60, 46, 28, VAK, 2) + pad([[46, 60], [64, 68], [64, 80], [46, 88]], INKT, 2, VAK, true) + lijn(64, 74, x + 22, 74, WATER, 11) + stroom([[64, 74], [x + 20, 74]], 6, p * 8, KOUD, 4) + `<path d="M${f1(x)} 62Q${f1(x + 44)} 66 ${f1(x + 40)} 96Q${f1(x + 38)} 128 ${f1(x)} 124" fill="none" stroke="${INKT}" stroke-width="9" stroke-linecap="round"/>` + pad([[x + 22, 74], [x + 29, 84], [x + 30, 100], [x + 22, 112], [x + 4, 114]], WATER, 10);
    if (m < .5) s += lijn(x + 4, 114, 70, 116, WATER, 10) + stroom([[x, 114], [70, 116]], 6, p * 8, KOUD, 4) + pijl(140, 136, -60, 0, FOUT, 6) + tekst(110, 160, 'schiet weg', { b: 1, k: FOUT }); else s += [0, 1, 2, 3].map(i => { const v = (p * 3 + i / 4) % 1; return rond(x - 2 - 3 * i, 122 + v * 60, 5, KOUD); }).join('') + pijl(x + 52, 92, 40, 0, GOED, 6) + tekst(90, 150, 'valt gewoon omlaag', { b: 1, k: GOED }); return s + tekst(104, 48, '63 m/s', { b: 1 }) + tekst(280, 40, m > .5 ? 'bakje: ruim 31 m/s' : 'bakje staat stil', { b: 1 });
  }
});

/** Stroom en restwarmte (MW) uit 100 MW brandstof. */
export const REST = [100, 100 - 35, 100 - 35 - 20];
export const twee = maak({
  duur: 16000, hoogte: 206, naam: 'Van 100 megawatt brandstof wordt eerst 35 elektriciteit. Uit de 65 die overblijft, komt nog 20. Samen 55 megawatt.',
  teksten: ['Er gaat 100 MW aan brandstof in de gasturbine.', 'De gasturbine maakt er 35 MW elektriciteit van. Er blijft 65 MW hete lucht over.', 'De stoomturbine gebruikt die 65 MW. Dat geeft nog eens 20 MW elektriciteit.', 'Samen 55 MW uit dezelfde brandstof. Er blijft 45 MW warmte over.'],
  teken(p, k) {
    const S = .9, a = k(1), b = k(2), y = 16; let s = vlak(10, y, 74, 100 * S, HEET, 0, INKT, 2.5) + tekst(47, y + 50, '100 MW', { b: 1 }) + vlak(84, y + 2, 20 + 0, 100 * S - 4, HEET, 0, HEET, 0) + vlak(104, y - 8, 44, 106, VAK, 4) + tekst(126, y + 38, 'gas', { b: 1, s: 14, k: '#fff' }) + tekst(126, y + 56, 'turb.', { b: 1, s: 14, k: '#fff' }); s += schijn(a, vlak(148, y, 70 * a, 65 * S, '#f0a083', 0, INKT, 2.5) + tekst(183, y + 34, '65 MW', { b: 1 }) + pad([[126, 122], [126, 152]], TWEE, 35 * S) + tekst(126, 142, '35 MW', { b: 1, s: 14 })); s += schijn(b, vlak(218, y - 8, 48, 106, VAK, 4) + tekst(242, y + 38, 'stoom', { b: 1, s: 14, k: '#fff' }) + tekst(242, y + 56, 'turb.', { b: 1, s: 14, k: '#fff' }) + vlak(266, y, 84, 45 * S, '#f6c9b8', 0, INKT, 2.5) + tekst(308, y + 25, '45 MW', { b: 1 }) + pad([[242, 122], [242, 152]], TWEE, 20 * S + 8) + tekst(262, 142, '20 MW', { b: 1, s: 14, a: 'start' }));
    return s + (a > .5 ? bliksem(126, 176, .9) : '') + (b > .5 ? bliksem(242, 176, .9) : '') + schijn(k(3), tekst(184, 182, '55 MW', { b: 1, s: 20, k: GOED }) + tekst(184, 201, 'samen', { b: 1, s: 14, k: GOED }));
  }
});

export const seizoen = maak({
  duur: 16000, hoogte: 206, naam: 'De motor van een auto wordt heet. In de winter verwarmt die warmte de binnenkant. In de zomer gaat hij ongebruikt naar buiten.',
  teksten: ['Een auto met een benzinemotor. De motor wordt altijd heet.', 'In de winter gaat een deel van die warmte naar binnen. Lekker, en het kost bijna geen extra benzine.', 'In de zomer heb je die warmte niet nodig. Hij gaat ongebruikt naar buiten.', 'Bij een centrale is het net zo. Restwarmte is alleen nuttig als er iemand is die haar nu nodig heeft.'],
  teken(p, k) {
    const c = k(3), wn = k(1) * (1 - k(2)), zo = k(2) * (1 - c); let s = schijn(1 - c, vlak(0, 0, 360, 206, wn > .5 ? '#e6eff7' : zo > .5 ? '#fdf3d6' : '#fff', 0, '#fff', 0) + lijn(0, 172, 360, 172, INKT, 4) + `<path d="M40 160V104Q44 94 66 90L104 48H214L252 92L312 100Q326 106 326 160Z" fill="${KOUD}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><path d="M112 58H208L236 92H84Z" fill="${wn > .5 ? '#f8d2c2' : '#fff'}" stroke="${INKT}" stroke-width="3"/>` + rond(92, 160, 21, INKT) + rond(272, 160, 21, INKT) + vlak(262, 106, 48, 30, FOUT, 4) + tekst(286, 126, 'motor', { b: 1, s: 14, k: '#fff' }) + rond(168, 78, 9, HUID) + (wn > .1 ? stroom([[262, 116], [226, 108], [180, 96], [140, 80]], 7, p * 3, HEET, 5) + [40, 110, 200, 340, 14].map((x, i) => rond(x, (p * 90 + i * 37) % 170, 3.5, '#fff', KOUD, 1.5)).join('') : '') + (zo > .1 ? zon(40, 40, 16) : '') + (wn < .5 ? [0, 1, 2].map(i => pijl(318, 112 + i * 12 - 2, 26 + 5 * Math.sin(p * 12 + i), -8 + i * 6, HEET, 4)).join('') : '') + tekst(300, 34, wn > .5 ? 'winter: nuttig' : zo > .5 ? 'zomer: weg' : 'warme motor', { b: 1, k: wn > .5 ? GOED : zo > .5 ? FOUT : INKT }));
    return s + schijn(c, lijn(0, 172, 360, 172, INKT, 4) + vlak(20, 100, 90, 72, ZACHT, 0, INKT, 3) + vlak(34, 48, 18, 52, ZACHT, 0, INKT, 3) + tekst(65, 140, 'centrale', { b: 1, s: 14 }) + lijn(110, 158, 232, 158, HEET, 8) + stroom([[112, 158], [232, 158]], 6, p * 3, TWEE, 4.5) + huis(262, 172, 54, 44) + huis(326, 172, 44, 40) + tekst(172, 142, 'warmte', { b: 1, k: '#a8401c' }) + popje(262, 170, .4) + tekst(290, 84, 'hier nu nodig?', { b: 1 }));
  }
});

/** Druk (Pa) van n mol bij T (K) in V (m³). */
export const gasdruk = (n, T, V) => n * 8.314 * T / V;
export const fles = maak({
  duur: 16000, hoogte: 200, naam: 'Eén mol lucht bij 27 graden neemt bij gewone luchtdruk ongeveer 25 liter in. In een fles van 10 liter wordt de druk bijna 2,5 keer zo groot.',
  teksten: ['1 mol lucht bij 27 °C (300 K). Bij gewone luchtdruk neemt die ongeveer 25 L in.', 'Pers alles in 10 L. Er zijn nog evenveel deeltjes, in minder ruimte.', 'De druk is nu 249 kPa: bijna 2,5 keer de buitenlucht.', 'Reken je met 10 in plaats van 0,010 m³, dan komt er 249 Pa uit. Dat is bijna niets. Zo zie je je fout.'],
  teken(p, k) {
    const V = 24.6 - 14.6 * k(1), b = V * 9; let s = vlak(24, 34, b, 90, '#eef6fb', 0, '#eef6fb', 0) + Array.from({ length: 24 }, (_, i) => rond(30 + strooi(i)[0] * (b - 12) + 2 * Math.sin(p * 60 + i), 42 + strooi(i)[1] * 76, 4.5, KOUD, INKT, 1.2)).join('') + pad([[270, 32], [22, 32], [22, 126], [270, 126]], INKT, 5) + vlak(24 + b, 34, 11, 90, VAK) + lijn(35 + b, 79, 52 + b, 79, VAK, 8) + tekst(24 + b / 2, 146, `${Math.round(V)} L`, { b: 1, s: 17 }); const P = 24.6 / V; s += rond(318, 78, 34, '#fff', INKT, 4) + draai(-120 + P * 80, 318, 78, lijn(318, 78, 318, 52, FOUT, 4)) + rond(318, 78, 4, INKT) + tekst(318, 134, 'druk', { b: 1 }); s += k(2) > .5 && k(3) < .5 ? tekst(180, 184, '249 kPa: 2,5 × buitenlucht', { b: 1, s: 17, k: GOED }) : ''; return s + schijn(k(3), vink(40, 172) + tekst(58, 177, '0,010 m³: 249 000 Pa', { a: 'start', b: 1, k: GOED }) + kruis(248, 172, 7) + tekst(262, 177, '10: 249 Pa', { a: 'start', b: 1, k: FOUT }));
  }
});

/** ΔU = Q − W. */
export const saldo = (Q, W) => Q - W;
export const rekening = maak({
  duur: 18000, hoogte: 206, naam: 'De inwendige energie als spaarpot. Verwarmen brengt 500 joule in, uitzetten kost 200 joule. Bij samenpersen komt er 150 joule bij.',
  teksten: ['De inwendige energie van het gas is als geld op een rekening.', 'Er komt 500 J warmte in. Het gas duwt de zuiger weg en geeft 200 J uit. Saldo: + 300 J.', 'Opnieuw, nu zonder warmte. Jij duwt de zuiger in.', 'Jij doet 150 J arbeid. Die komt bij het gas: + 150 J. Het gas wordt warmer.'],
  teken(p, k) {
    const a = k(1) * (1 - k(2)), b = k(3), U = 40 + 60 * k(1) - 60 * k(2) + 30 * b, y = 104 - 34 * a + 26 * b; let s = vlak(30, y, 90, 150 - y, a > .3 || b > .3 ? '#f3b59f' : '#c3def0', 0, INKT, 0) + pad([[28, 30], [28, 152], [122, 152], [122, 30]], INKT, 5) + vlak(30, y - 12, 90, 12, VAK) + lijn(75, y - 12, 75, y - 50, VAK, 8) + Array.from({ length: 8 }, (_, i) => rond(38 + strooi(i)[0] * 74, y + 7 + strooi(i)[1] * (138 - y), 3.5, '#fff', INKT, 1)).join(''); if (a > .1) s += vlam(75, 188, .9) + tekst(134, 186, 'Q = 500 J', { a: 'start', b: 1, k: '#a8401c' }) + pijl(140, 84, 0, -36, FOUT, 6) + tekst(134, 104, 'W = 200 J', { a: 'start', b: 1, k: FOUT }); if (b > .1) s += pijl(100, 20, 0, 34, GOED, 6) + tekst(134, 60, 'jij: 150 J', { a: 'start', b: 1, k: GOED });
    s += vlak(250, 178 - U * 1.2, 70, U * 1.2, TWEE, 0, INKT, 0) + pad([[248, 26], [248, 180], [322, 180], [322, 26]], INKT, 4) + lijn(242, 130, 328, 130, INKT, 2, ' stroke-dasharray="4 4"') + tekst(285, 198, 'rekening', { b: 1, s: 14 }); return s + (a > .5 ? tekst(285, 96, '+ 300 J', { b: 1, k: GOED }) : b > .5 ? tekst(285, 118, '+ 150 J', { b: 1, k: GOED }) : '');
  }
});

export const doorgeefluik = maak({
  duur: 16000, hoogte: 200, naam: 'Er gaat 400 joule warmte in het gas en er komt 400 joule arbeid uit. De thermometer blijft gelijk terwijl de zuiger opschuift.',
  teksten: ['Gas in een cilinder, op een warme plaat. Kijk naar de thermometer.', 'Er stroomt warmte in. Het gas duwt meteen de zuiger weg.', 'Wat erin komt, gaat er direct weer uit: 400 J warmte in, 400 J arbeid uit.', 'Het gas houdt niets over: ΔU = 0. De temperatuur blijft dus gelijk, terwijl het volume groeit.'],
  teken(p, k) {
    const u = klem((p - .3) / 2.4), x = 110 + 110 * u; let s = vlak(40, 128, 200, 16, HEET, 2) + vlak(40, 50, x - 40, 74, '#f8d2c2', 0, INKT, 0) + Array.from({ length: 16 }, (_, i) => rond(47 + strooi(i)[0] * (x - 56), 58 + strooi(i)[1] * 58 + 2 * Math.sin(p * 60 + i), 4, KOUD, INKT, 1.2)).join('') + pad([[262, 48], [38, 48], [38, 126], [262, 126]], INKT, 5) + vlak(x, 50, 11, 74, VAK) + lijn(x + 11, 87, x + 46, 87, VAK, 8) + thermometer(332, 150, .6, '', 100); if (p > .5) s += [66, 96, 126].map(q => pijl(q, 172, 0, -24, HEET, 5)).join('') + pijl(x + 14, 30, 44, 0, GOED, 7); return s + (k(2) > .5 ? tekst(150, 176, '400 J erin', { a: 'start', b: 1, k: '#a8401c' }) + tekst(x + 4, 24, '400 J eruit', { a: 'end', b: 1, k: GOED }) : '') + tekst(332, 190, 'gelijk', { b: 1, k: GOED });
  }
});

export const liter = maak({
  duur: 16000, hoogte: 206, naam: 'Eén kilo water is 1 liter. Als stoom is dezelfde kilo ongeveer 1700 liter: een kubus van 1,2 meter naast een mens.',
  teksten: ['Eén kilo water: 1 liter. Dat is een kubus van 10 cm.', 'Maak er stoom van. Dezelfde kilo is nu ongeveer 1700 liter: een kubus van 1,2 m.', 'Al die liters samenpersen kost heel veel arbeid.', 'Maak er eerst weer water van. Eén litertje op druk brengen kost bijna niets.'],
  teken(p, k) {
    const g = k(1) * (1 - k(3)), z = 7.5 + 82.5 * g, y = 180, x = 80; let s = lijn(0, y, 360, y, INKT, 3) + vlak(x, y - z, z, z, g > .1 ? '#eef6fb' : WATER, 1, INKT, 3) + (g > .2 ? Array.from({ length: 22 }, (_, i) => rond(x + 6 + ((i * 37 + p * 40) % 100) / 100 * (z - 12), y - 6 - ((i * 53) % 100) / 100 * (z - 12), 3, '#fff', '#146481', 1.6)).join('') : '') + popje(36, y, 1.35); const f = Math.round(p); s += tekst(250, 40, ['1 kilo water', '1 kilo stoom', '1 kilo stoom', '1 kilo water'][f], { b: 1, s: 17 }) + tekst(250, 64, ['1 liter', '± 1700 liter', '± 1700 liter', '1 liter'][f], { b: 1, s: 20, k: f % 3 ? FOUT : GOED });
    if (f === 2) s += pijl(x + z / 2, y - z - 36, 0, 26, FOUT, 9) + pijl(x + z + 44, y - 60, -32, 0, FOUT, 9) + tekst(284, 150, 'veel arbeid', { b: 1, k: FOUT }); if (f === 3) s += pijl(x + 5, y - 50, 0, 28, GOED, 3) + rond(190, 158, 18, VAK) + tekst(190, 163, 'P', { b: 1, k: '#fff' }) + tekst(216, 163, 'kleine pomp', { a: 'start', b: 1, k: GOED }); return s + tekst(x + z / 2 + (z < 40 ? 14 : 0), 200, f === 1 || f === 2 ? '1,2 m' : '10 cm', { b: 1, s: 14 });
  }
});

registreer({ 'turb-verdeling': verdeling, 'turb-bakje': bakje, 'turb-twee': twee, 'turb-seizoen': seizoen, 'turb-fles': fles, 'turb-rekening': rekening, 'turb-doorgeefluik': doorgeefluik, 'turb-liter': liter });
