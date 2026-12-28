/* Animaties bij de hulpknoppen van Procestechniek (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, thermometer, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, pad, draai, zet, stroom, golf, vlam, vat, staaf, HEET, KOUD, GOED, FOUT, HOUT, HUID } from '../mechanismenlab/animatiedelen.js';
import '../installatietechnieklab/uitleganimaties.js';   // inst-tegenstroom

const LICHT = '#f4b03c', ZWAAR = '#475569';

/** Deel lichte stof (procent) op vier schotels, van onder naar boven. Voorbeeldgetallen. */
export const SCHOTELS = [20, 40, 60, 80];
export const schotels = maak({
  duur: 20000, hoogte: 236, naam: 'Vier schotels boven elkaar. Op elke hogere schotel zit meer lichte stof.',
  teksten: ['Onderin kookt een mengsel. Van de 10 bolletjes zijn er 2 licht (geel).', 'De lichte stof verdampt makkelijker. In de damp zitten daarom al 4 lichte bolletjes.', 'Die damp wordt vloeistof op de schotel erboven en kookt daar opnieuw. Nu worden het er 6.', 'Elke schotel is dus een keer opnieuw destilleren. Bovenin zijn 8 van de 10 bolletjes licht.'],
  teken(p, k) {
    let s = pad([[60, 8], [60, 224], [260, 224], [260, 8]], INKT, 4); const u = [1, k(1), k(2), k(3)];
    SCHOTELS.forEach((w, i) => { const y = 214 - i * 53; s += schijn(u[i], vlak(63, y - 24, 194, 24, '#e6f1f8', 0, '#e6f1f8', 0) + (i ? lijn(62, y, 258, y, INKT, 3) : '') + Array.from({ length: 10 }, (_, j) => rond(76 + j * 18.6, y - 11 + 2 * Math.sin(p * 9 + j), 7.5, (j * 7) % 10 < w / 10 ? LICHT : ZWAAR)).join('') + tekst(306, y - 6, `${w / 10} van 10`, { b: 1 })); if (i < 3) s += schijn(u[i + 1], [0, 1, 2].map(j => pijl(110 + j * 50, y - 26, 0, -18, HEET, 3)).join('')); });
    return s + tekst(30, 212, 'heet', { b: 1, k: HEET }) + tekst(30, 30, 'koeler', { b: 1, k: '#146481' });
  }
});

export const reflux = maak({
  duur: 18000, hoogte: 214, naam: 'Damp stijgt op en vloeistof druppelt terug. Zware deeltjes gaan met de vloeistof mee omlaag.',
  teksten: ['Damp stijgt op. Er zitten nog een paar zware deeltjes (grijs) tussen.', 'Van boven laat je een deel van het lichte product terugstromen.', 'De damp raakt die koelere vloeistof. De zware deeltjes worden vloeibaar en gaan mee omlaag.', 'Boven komt nu schonere damp uit. Het teruggestuurde product heeft de damp gewassen.'],
  teken(p, k) {
    const r = k(1), v = k(2); let s = pad([[110, 6], [110, 204]], INKT, 4) + pad([[250, 6], [250, 204]], INKT, 4);
    if (r > .02) s += schijn(r, vlak(113, 8, 12, 196, WATER, 0, WATER, 0) + vlak(235, 8, 12, 196, WATER, 0, WATER, 0) + stroom([[119, 8], [119, 204]], 9, p * .9, LICHT, 5) + stroom([[241, 8], [241, 204]], 9, p * .9 + .05, LICHT, 5));
    for (let i = 0; i < 12; i++) { const u = (i / 12 + p * .5) % 1, zw = i % 4 === 1, y = 200 - u * 190; if (zw && v > .4 && u > .35) { const q = (u - .35) / .65; s += rond(180 + (i % 2 ? 1 : -1) * Math.min(1, q * 3) * 61, 134 + q * 66, 6.5, ZWAAR); } else s += rond(146 + (i * 37) % 70, y, 6.5, zw ? ZWAAR : LICHT); }
    return s + tekst(60, 106, 'vloeistof', { b: 1, k: '#146481' }) + schijn(r, pijl(60, 116, 0, 44, KOUD, 5)) + tekst(302, 126, 'damp', { b: 1, k: HEET }) + pijl(302, 108, 0, -44, HEET, 5) + schijn(k(3), tekst(304, 34, 'schoner', { b: 1, k: GOED }));
  }
});

export const lift = maak({
  duur: 20000, hoogte: 232, naam: 'Een lift gaat omhoog in een toren die steeds koeler wordt. Op elke verdieping stapt een groep uit.',
  teksten: ['Alle stoffen stappen als hete damp in de lift. Beneden is het heet, boven is het koel.', 'Op de eerste verdieping is het voor de zware stoffen al te koel. Ze worden vloeibaar en stappen uit.', 'Hoger stappen de middelste uit, zoals kerosine.', 'De lichtste blijven het langst damp. Die komen helemaal boven aan.'],
  teken(p, k) {
    const y = op([172, 122, 72, 22], k), G = [['zwaar', ZWAAR, 1], ['midden', HEET, 2], ['licht', LICHT, 3]]; let s = '';
    [0, 1, 2, 3].forEach(i => { s += vlak(110, 172 - i * 50, 230, 50, ['#fbe1d6', '#fcefe6', '#eef4f9', '#dcebf6'][i], 0, INKT, 1.5); });
    s += tekst(50, 200, 'heet', { b: 1, k: HEET }) + tekst(50, 44, 'koel', { b: 1, k: '#146481' }) + pijl(50, 180, 0, -118, INKT, 4) + vlak(120, y + 3, 84, 44, '#fff', 3, INKT, 3);
    G.forEach(([n, kl, v], i) => { const uit = k(v); for (let j = 0; j < 3; j++) s += rond(134 + i * 27 + (120 - i * 27 + j * 20) * uit, uit > 0 ? 172 - v * 50 + 32 : y + 14 + j * 11, 6, kl); s += schijn(uit, tekst(284, 172 - v * 50 + 18, v === 2 ? 'kerosine' : n, { b: 1 })); });
    return s;
  }
});

export const kralen = maak({
  duur: 18000, hoogte: 200, naam: 'Een kralensnoer wordt in stukjes geknipt. Daarna worden losse kralen tot een lange ketting geregen.',
  teksten: ['Een grote olie-molecule lijkt op een lang kralensnoer.', 'Kraken is knippen. Uit één lang snoer komen een paar korte stukjes.', 'Neem nu heel veel van de kleinste stukjes.', 'Polymeriseren is rijgen. De stukjes worden een lange ketting: kunststof.'],
  teken(p, k) {
    const a = k(1), b = k(2), c = k(3); let s = ''; const g = i => (i >= 4 ? 16 : 0) + (i >= 7 ? 16 : 0) + (i >= 10 ? 16 : 0);
    let r = ''; for (let i = 0; i < 12; i++) { const x = 46 + i * 22 + g(i) * a - 24 * a; if (i && !(a > .1 && [4, 7, 10].includes(i))) r += lijn(x - 22, 80, x, 80, INKT, 3); } for (let i = 0; i < 12; i++) r += rond(46 + i * 22 + g(i) * a - 24 * a, 80, 9, TWEE); if (a > .05 && a < .95) r += [4, 7, 10].map(i => tekst(46 + i * 22 - 11 + g(i) * a - 24 * a, 58, '✂', { s: 20 })).join('');
    s += schijn(1 - b, r); let q = ''; for (let i = 0; i < 7; i++) { const x0 = 40 + (i * 97) % 280, y0 = 46 + (i * 43) % 100, x = x0 + (40 + i * 44 - x0) * c, y = y0 + (90 - y0) * c; if (i && c > .8) q += lijn(x - 26, 90, x, 90, INKT, 3); q += lijn(x, y, x + 18, y, INKT, 3) + rond(x, y, 9, TWEE) + rond(x + 18, y, 9, TWEE); }
    return s + schijn(b, q) + tekst(180, 184, c > .5 ? 'rijgen = polymeriseren' : b > .5 ? 'veel kleine stukjes' : a > .5 ? 'knippen = kraken' : 'lang molecuul', { b: 1 });
  }
});

export const snedes = maak({
  duur: 18000, hoogte: 214, naam: 'Twee heuvels die elkaar overlappen, met een schuifgrens. Verder naar rechts vang je meer, maar ook meer van de verkeerde stof.',
  teksten: ['Twee stoffen koken niet elk bij één temperatuur, maar over een traject. De heuvels overlappen.', 'Je vangt alles op links van de grens. Je hebt bijna alleen de gele stof, maar je mist een stuk.', 'Schuif de grens naar rechts. Je vangt meer geel op, maar nu komt er ook grijs mee.', 'Meer opbrengst of zuiverder: je kunt niet allebei helemaal hebben.'],
  teken(p, k) {
    const g = op([140, 140, 214, 178], k), H = (x, m) => 104 * Math.exp(-(((x - m) / 44) ** 2)), y = 170; const heuvel = (m, x1, x2, kl, o) => { const q = [[x1, y]]; for (let x = x1; x <= x2 + .1; x += 4) q.push([x, y - H(Math.min(x, x2), m)]); q.push([x2, y]); return pad(q, 'none', 0, kl, true).replace('<path', `<path opacity="${o}"`); };
    let s = heuvel(130, 24, 250, LICHT, .35) + heuvel(232, 120, 340, ZWAAR, .3) + schijn(k(1), heuvel(130, 24, g, LICHT, .95) + (g > 124 ? heuvel(232, 120, g, ZWAAR, .95) : '') + lijn(g, 40, g, y, FOUT, 4) + tekst(g, 32, 'grens', { b: 1, k: FOUT }));
    return s + lijn(16, y, 346, y, INKT, 3) + tekst(342, 192, 'kookpunt →', { a: 'end', b: 1 }) + tekst(16, 192, 'opgevangen', { a: 'start', b: 1, k: DONKER });
  }
});

export const limonade = maak({
  duur: 18000, hoogte: 214, naam: 'Een kan water met siroop. Na roeren is het mengsel overal gelijk en komt hetzelfde mengsel uit het kraantje.',
  teksten: ['Je giet siroop in een kan water. De siroop zakt naar de bodem.', 'Je roert. De kleur wordt overal gelijk.', 'Tap je nu onderaan een glas, dan is dat precies even sterk als de rest van de kan.', 'Bij een ideale mengtank is dat altijd zo. Wat eruit loopt, is gelijk aan wat erin zit.'],
  teken(p, k) {
    const m = k(1), t = k(2); let s = vlak(90, 46, 130, 122, `rgb(${Math.round(222 + 16 * m)},${Math.round(238 - 66 * m)},${Math.round(248 - 104 * m)})`, 0, 'none', 0) + schijn(1 - m, vlak(90, 136, 130, 32, '#d9502f', 0, 'none', 0));
    for (let i = 0; i < 16; i++) { const x0 = 100 + (i * 29) % 110, y0 = 142 + (i * 7) % 22, x = 104 + (i % 4) * 34, y = 60 + Math.floor(i / 4) * 30; s += rond(x0 + (x - x0) * m + 4 * m * Math.sin(p * 9 + i), y0 + (y - y0) * m + 4 * m * Math.cos(p * 8 + i), 4, FOUT, '#fff', 1); }
    s += pad([[90, 34], [90, 170], [220, 170], [220, 34]], INKT, 5) + (p < 2.6 && m > .02 ? zet(155 + 26 * Math.sin(p * 14), 0, lijn(0, 6, 0, 140, HOUT, 6) + vlak(-9, 132, 18, 22, HOUT, 5)) : '') + pad([[220, 156], [256, 156], [256, 166]], INKT, 9);
    s += pad([[236, 176], [240, 210], [276, 210], [280, 176]], INKT, 3, '#fff') + schijn(t, lijn(256, 170, 256, 200, '#ee9f7d', 5) + pad([[238, 188], [240, 209], [276, 209], [278, 188]], '#eeac90', 1, '#eeac90', true) + [0, 1, 2].map(i => rond(248 + i * 10, 200, 3.5, FOUT, '#fff', 1)).join(''));
    return s + tekst(300, 184, t > .5 ? 'even' : '', { a: 'start', b: 1 }) + tekst(300, 202, t > .5 ? 'sterk' : '', { a: 'start', b: 1 });
  }
});

export const museum = maak({
  duur: 18000, hoogte: 200, naam: 'In een zaal passen steeds twintig mensen. Komen er minder per minuut binnen, dan blijft iedereen langer.',
  teksten: ['In een museumzaal zijn altijd 20 mensen. Voor ieder die binnenkomt, gaat er een weg.', 'Er komen er 10 per minuut binnen. Iedereen is er dan gemiddeld 2 minuten.', 'Nu komen er nog maar 5 per minuut binnen. De zaal blijft even vol. Iedereen is er 4 minuten.', 'De zaal is de tank en de mensen zijn de vloeistof. Langzamer doorstromen is langer reageren.'],
  teken(p, k) {
    const v = p < 1.5 ? p : 1.5 + (p - 1.5) * .5; let s = vlak(74, 40, 212, 116, '#fbf6ee', 0, INKT, 5) + lijn(74, 104, 74, 148, '#fbf6ee', 8) + lijn(286, 104, 286, 148, '#fbf6ee', 8);
    for (let i = 0; i < 20; i++) s += rond(92 + (i % 7) * 29 + 5 * Math.sin(p * 3 + i), 60 + Math.floor(i / 7) * 30 + 5 * Math.cos(p * 3 + i * 2), 8, i % 7 === 3 ? HEET : VAK);
    const n = p < 1.5 ? 3 : 2; s += stroom([[6, 128], [84, 128]], n, v * 2, VAK, 8) + stroom([[276, 128], [354, 128]], n, v * 2, VAK, 8);
    s += tekst(38, 100, 'erin', { b: 1 }) + tekst(322, 100, 'eruit', { b: 1 });
    return s + (k(1) > .5 ? tekst(180, 24, k(2) > .5 ? '20 ÷ 5 = 4 minuten' : '20 ÷ 10 = 2 minuten', { b: 1, k: DONKER, s: 18 }) : tekst(180, 24, 'altijd 20 mensen', { b: 1 })) + schijn(k(1), tekst(180, 184, k(2) > .5 ? '5 per minuut' : '10 per minuut', { b: 1 }));
  }
});

export const kampvuur = maak({
  duur: 16000, hoogte: 206, naam: 'Een kampvuur wordt steeds heter terwijl het hout opraakt. Daarna dooft het.',
  teksten: ['Een klein vuurtje met veel hout. Het gaat nog langzaam.', 'Het vuur wordt heter. Het hout brandt nu veel sneller.', 'Er is nog weinig hout over. Heet is het wel, maar er valt weinig meer te verbranden.', 'In de buis is het net zo. De warmte versnelt de reactie en stof A is het hout dat opraakt.'],
  teken(p, k) {
    const h = op([8, 5, 2, 1], k), v = op([.6, 1.7, .95, .5], k), t = op([.2, .75, .95, .95], k); let s = lijn(10, 170, 220, 170, INKT, 4);
    s += vlam(115, 160, v * 2.2 * (1 + .05 * Math.sin(p * 30))) + vlam(88, 162, v * 1.3) + vlam(142, 162, v * 1.4); for (let i = 0; i < 8; i++) s += schijn(klem(h - i), draai(i % 2 ? 12 : -12, 115, 162 - Math.floor(i / 2) * 9, lijn(64, 162 - Math.floor(i / 2) * 9, 166, 162 - Math.floor(i / 2) * 9, '#8b5a2b', 9)));
    return s + thermometer(264, 166, t, '', 110) + tekst(264, 34, 'heet', { b: 1, k: HEET }) + staaf(326, 176, 30, 118, h / 8, HOUT, 'hout');
  }
});

export const soep = maak({
  duur: 20000, hoogte: 206, naam: 'Een pan soep wordt gevuld, gekookt en leeggeschept. Daarna begint het opnieuw.',
  teksten: ['Eerst vul je de pan. Er gaat alleen iets in.', 'Dan kook je de soep. Er gaat niets in of uit, alleen de smaak verandert.', 'Is de soep klaar, dan schep je de pan leeg.', 'Daarna begint de volgende pan. Dat heet werken in batches: porties die je één voor één maakt.'],
  teken(p, k) {
    const h = op([.85, .85, .1, .55], k), g = klem(k(1)), y = 158, vul = p < .4 || p > 2.6; let s = vat(94, y, 130, 90, h, `rgb(${Math.round(150 + 85 * g * (1 - k(3)))},${Math.round(200 - 60 * g * (1 - k(3)))},${Math.round(230 - 150 * g * (1 - k(3)))})`);
    s += lijn(224, 84, 262, 84, INKT, 7) + (vul ? lijn(120, 14, 120, y - 90 * h, KOUD, 8) : ''); if (p > .5 && p < 1.6) s += [0, 1, 2].map(i => vlam(124 + i * 34, 194, .9 + .08 * Math.sin(p * 20 + i))).join('') + [0, 1, 2, 3].map(i => rond(112 + i * 30, 140 - ((p * 60 + i * 17) % 50), 4, '#fff', INKT, 1)).join('');
    if (p > 1.5 && p < 2.5) s += lijn(190, 128, 240, 28, INKT, 5) + `<path d="M176 126h28q0 18 -14 18t-14 -18Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="3"/>` + pijl(262, 60, 40, 0, DONKER, 5);
    ['vullen', 'koken', 'legen'].forEach((t, i) => { const aan = i === (p > 2.5 ? 0 : Math.round(p)); s += tekst(310, 100 + i * 28, t, { b: aan ? 1 : 0, k: aan ? '#8c2f14' : VAK, s: aan ? 18 : 15 }); });
    return s;
  }
});

export const modder = maak({
  duur: 18000, hoogte: 214, naam: 'Een emmer met modderwater. Stilstaand zakt het zand langzaam. Rondgezwaaid zit het zand snel onderin.',
  teksten: ['Een emmer modderwater. Het zand zweeft overal.', 'Laat je hem staan, dan zakt het zand heel langzaam.', 'Zwaai de emmer rond. Het lijkt of alles in de emmer veel zwaarder wordt. Het zand schiet naar de bodem.', 'Een centrifuge doet dit met een draaiende trommel. De buitenwand is dan de bodem.'],
  teken(p, k) {
    const z = k(2), t = op([0, .25, 1, 1], k), h = p < 1.5 ? 0 : (p - 1.5) * 360 * 1.35, tr = k(3); let s = '';
    const emmer = `<path d="M-30 0H30L24 58H-24Z" fill="#cfe0ea" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + Array.from({ length: 16 }, (_, i) => { const x = -20 + (i * 11) % 41, y0 = 10 + (i * 17) % 40, y1 = 50 - Math.floor(i / 8) * 6; return rond(x * (1 - .1 * t), y0 + (y1 - y0) * t, 3.5, '#8b5a2b', INKT, .8); }).join('');
    const cx = 120, cy = 104; s += schijn(1 - tr, z > .3 ? draai(h, cx, cy, lijn(cx, cy, cx, cy + 26, INKT, 3) + zet(cx, cy + 28, emmer)) + rond(cx, cy, 10, HUID) + `<circle cx="${cx}" cy="${cy}" r="92" fill="none" stroke="${ZACHT}" stroke-width="2" stroke-dasharray="6 6"/>` : zet(cx, 100, emmer) + lijn(30, 160, 210, 160, INKT, 4));
    s += schijn(tr, rond(cx, cy, 84, '#cfe0ea', INKT, 5) + rond(cx, cy, 40, '#fff', KOUD, 2) + Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 2 * Math.PI + p * 9; return rond(cx + 75 * Math.cos(a), cy + 75 * Math.sin(a), 5, '#8b5a2b', INKT, .8); }).join('') + tekst(cx, cy + 5, 'trommel', { b: 1 }));
    return s + tekst(286, 92, tr > .5 ? 'zand tegen' : z > .5 ? 'rondzwaaien:' : 'stilstaan:', { b: 1 }) + tekst(286, 114, tr > .5 ? 'de wand' : z > .5 ? 'snel' : 'langzaam', { b: 1, k: DONKER });
  }
});

export const schroef = maak({
  duur: 16000, hoogte: 190, naam: 'Een schroef draait in een buis. Een klont schuift langs de schroef mee, maar draait niet mee.',
  teksten: ['In een gehaktmolen zit een schroef. Je draait eraan, maar hij blijft op zijn plek.', 'De schuine randen schuiven langs elkaar en duwen het gehakt voor zich uit.', 'Zo komt alles aan het eind naar buiten.', 'De schroef in de centrifuge schuift net zo de vaste stof naar de uitgang.'],
  teken(p, k) {
    const f = p * 1.5, m = k(3); let s = vlak(40, 56, 260, 78, '#f4f6f9', 4, INKT, 4) + vlak(40, 90, 260, 10, VAK, 0);
    for (let i = -1; i < 8; i++) { const x = 46 + ((i + f) % 7 + 7) % 7 * 36; if (x < 292) s += lijn(x, 130, Math.min(296, x + 18), 60, INKT, 5); }
    for (let i = 0; i < 7; i++) { const x = 56 + ((i + f) % 7) * 36; if (x < 296) s += rond(x + 12, 122, 7, m > .5 ? '#8b5a2b' : HEET) + rond(x + 2, 124, 6, m > .5 ? '#a9744a' : '#eb9a80'); }
    s += stroom([[302, 126], [322, 140], [322, 184]], 4, f, m > .5 ? '#8b5a2b' : HEET, 7) + `<path d="M22 70A26 26 0 0 0 22 118" fill="none" stroke="${DONKER}" stroke-width="5"/>` + pijl(16, 108, 10, 12, DONKER, 5);
    return s + tekst(170, 34, m > .5 ? 'vaste stof schuift op' : 'gehakt schuift op', { b: 1 }) + pijl(120, 160, 100, 0, HEET, 5);
  }
});

export const koffie = maak({
  duur: 18000, hoogte: 220, naam: 'Een koffiefilter. Hoe dikker de laag koffie in het filter, hoe langzamer de koffie eruit druppelt.',
  teksten: ['Je giet water op een filter met een beetje koffie. Het loopt er vlot door.', 'De laag koffiedik wordt dikker. Het water moet er helemaal doorheen.', 'Nu druppelt het alleen nog. Het filter is hetzelfde, maar de laag remt.', 'Filterkoek doet precies dat. Bij dezelfde druk zakt het debiet steeds verder.'],
  teken(p, k) {
    const d = op([10, 34, 58, 58], k), v = op([1, .5, .2, .2], k); let s = `<path d="M90 40H230L176 138H144Z" fill="#e4f0f8" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
    const b = y => (138 - y) / 98 * 54; s += pad([[144 - b(136 - d), 136 - d], [176 + b(136 - d), 136 - d], [175, 136], [145, 136]], '#5a341c', 1, '#7a4a2b', true) + `<path d="M90 40H230L176 138H144Z" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
    const n = Math.max(1, Math.round(7 * v)); s += stroom([[160, 140], [160, 176]], n, p * 3 * v + .3, '#7a4a2b', 4.5) + pad([[124, 160], [128, 212], [192, 212], [196, 160]], INKT, 4) + pad([[127, 196], [128, 210], [192, 210], [193, 196]], '#7a4a2b', 1, '#7a4a2b', true);
    return s + staaf(300, 176, 36, 120, v, KOUD, 'debiet') + tekst(52, 124, 'laag', { b: 1 }) + pijl(70, 119, 60 - d * .4, 0, DONKER, 4);
  }
});

export const thee = maak({
  duur: 18000, hoogte: 206, naam: 'Suiker in hete thee lost op. Koelt de thee af, dan komt er weer suiker tevoorschijn op de bodem.',
  teksten: ['Je doet heel veel suiker in hete thee en roert.', 'Alles lost op. Je ziet niets meer.', 'De thee koelt af. Koude thee kan minder suiker vasthouden.', 'Wat er te veel in zit, komt eruit als kristallen. Zo win je een zuivere stof uit een oplossing.'],
  teken(p, k) {
    const o = k(1), kd = k(2), kr = Math.max(k(3), .35 * k(2)); let s = vat(80, 168, 130, 120, .84, `rgb(${Math.round(222 - 6 * kd)},${Math.round(160 + 12 * kd)},${Math.round(96 + 26 * kd)})`) + `<path d="M212 74h16q20 0 20 28t-20 28h-16" fill="none" stroke="${INKT}" stroke-width="6"/>`;
    for (let i = 0; i < 8; i++) s += schijn(1 - o, vlak(92 + i * 14, 146 - (i % 3) * 9, 12, 12, '#fff', 1, INKT, 1.5));
    for (let i = 0; i < 9; i++) { const x = 92 + i * 13; s += schijn(kr, pad([[x, 164], [x + 6, 164 - 8 - (i % 3) * 7 * kr], [x + 12, 164]], INKT, 1.5, '#fff', true)); }
    if (kd < .5) s += [0, 1, 2].map(i => `<path d="M${118 + i * 22} 50q-7 -8 0 -16t0 -16" fill="none" stroke="${VAK}" stroke-width="3" stroke-linecap="round"/>`).join('');
    return s + thermometer(304, 164, .85 - .6 * kd, '', 100) + tekst(146, 194, o < .5 ? 'suiker' : kr > .3 ? 'kristallen' : 'opgelost', { b: 1 });
  }
});

export const kandij = maak({
  duur: 18000, hoogte: 206, naam: 'Een potje suikerwater zonder en met een kristalletje aan een draadje. Aan het draadje groeit een groot kristal.',
  teksten: ['Twee potjes met heel veel opgeloste suiker. Rechts hangt één klein kristalletje aan een draadje.', 'De suikerdeeltjes willen uit de oplossing. Rechts vinden ze een plek om aan te haken.', 'Laagje na laagje groeit het kristal. Links weten ze niet waar ze moeten beginnen.', 'Een klein begin-kristal heet een entkristal. Met zulke kristallen groeien er grote in plaats van veel kleine.'],
  teken(p, k) {
    const g = op([5, 11, 27, 32], k); let s = ''; [80, 250].forEach((x, q) => { s += vat(x - 52, 178, 104, 140, .86, '#f7e8c8'); const n = q ? Math.round(18 - 4.5 * p) : 18; for (let i = 0; i < n; i++) { const X = x - 42 + (i * 31) % 84, Y = 72 + (i * 47) % 98; if (q && Math.hypot(X - x, Y - 118) < g + 6) continue; s += rond(X + 3 * Math.sin(p * 9 + i), Y + 3 * Math.cos(p * 8 + i), 3.6, TWEE, INKT, 1); } });
    s += lijn(210, 34, 290, 34, HOUT, 7) + lijn(250, 36, 250, 118 - g, INKT, 2) + pad([0, 1, 2, 3, 4, 5].map(i => [250 + g * Math.sin(i * Math.PI / 3), 118 - g * Math.cos(i * Math.PI / 3)]), INKT, 2.5, '#fff', true) + pad([[250, 118 - g], [250, 118], [250 + g * .87, 118 + g * .5]], ZACHT, 2) + lijn(250, 118, 250 - g * .87, 118 + g * .5, ZACHT, 2);
    return s + tekst(80, 200, 'zonder begin', { b: 1 }) + tekst(250, 200, 'met entkristal', { b: 1 });
  }
});

export const berg = maak({
  duur: 16000, hoogte: 206, naam: 'Een pan water kookt op zee bij 100 graden en hoog in de bergen al bij 90 graden.',
  teksten: ['Aan zee kookt water bij 100 °C. De lucht duwt flink op het water.', 'Hoog in de bergen is er minder lucht boven je. De druk is lager.', 'De dampbellen hoeven minder hard terug te duwen. Op 3 kilometer hoogte kookt water al bij 90 °C.', 'Een verdamper op onderdruk maakt zijn eigen berg. Zo kookt het water bij een lagere temperatuur.'],
  teken(p, k) {
    const u = k(1), x = 66 + 150 * u, y = 172 - 108 * u; let s = pad([[90, 186], [216, 66], [270, 66], [354, 186]], INKT, 3, '#dfe5ec', true) + pad([[196, 86], [216, 66], [270, 66], [284, 86], [262, 78], [240, 92], [218, 78]], INKT, 2, '#fff', true) + lijn(4, 186, 356, 186, INKT, 3) + golf(4, 70, 194, 3, 24, p * 6, KOUD, 3);
    s += zet(x + 14 * u, y, vat(-26, 0, 52, 34, .8) + [0, 1, 2, 3].map(i => rond(-16 + i * 11, -5 - ((p * 50 + i * 9) % 20), 3, '#fff', INKT, 1)).join('') + lijn(26, -26, 44, -26, INKT, 5) + vlam(0, 16, .5));
    const L = 56 - 30 * u; s += pijl(x + 6 + 14 * u, Math.max(2, y - 46 - L), 0, Math.min(L, y - 50), VAK, 6);
    return s + tekst(u > .5 ? 306 : 124, u > .5 ? 44 : 74, k(2) > .5 ? '90 °C' : u > .5 ? '' : '100 °C', { b: 1, s: 20, k: '#8c2f14' }) + tekst(u > .5 ? 170 : 122, u > .5 ? 24 : 96, u > .5 ? 'minder druk' : 'veel druk', { b: 1, k: VAK });
  }
});

export const fohn = maak({
  duur: 16000, hoogte: 200, naam: 'Een föhn blaast warme lucht langs natte haren. De lucht neemt het water mee.',
  teksten: ['Natte haren drogen vanzelf, maar het duurt lang.', 'Een föhn blaast warme lucht. Warme lucht kan veel meer waterdamp opnemen.', 'De lucht stroomt door. Zo komt er steeds nieuwe, droge lucht langs.', 'De banddroger is een föhn met een lopende band. Zonder verwarming blijft alleen koude lucht over.'],
  teken(p, k) {
    const a = k(1), d = k(2), b = k(3); let s = zet(20, 74, `<path d="M0 0H62L78 -8V42L62 34H0Q-14 17 0 0Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + vlak(14, 34, 20, 50, VAK, 5));
    for (let i = 0; i < 3; i++) s += schijn(a, stroom([[104, 74 + i * 18], [340, 62 + i * 24]], 8, p * 1.4, u => u < .4 ? HEET : '#f0b09a', 3.5));
    s += schijn(1 - b, [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${190 + i * 12} 26Q${f1(190 + i * 12 + 14 * a * Math.sin(p * 12 + i))} 90 ${f1(190 + i * 12 + 20 * a)} 156" fill="none" stroke="#8b5a2b" stroke-width="5" stroke-linecap="round"/>`).join('')) + schijn(b, vlak(170, 126, 150, 12, INKT, 6) + [0, 1, 2, 3, 4, 5].map(i => rond(184 + (i * 25 + p * 40) % 128, 118, 8, TWEE)).join(''));
    for (let i = 0; i < 8; i++) { const v = klem(a + d), weg = (p * 1.2 + i / 8) % 1; s += v < .3 ? rond(194 + i * 10, 60 + (i * 29) % 90, 4.5, KOUD) : schijn((1 - weg) * (1 - .7 * d * (1 - b)), rond(200 + i * 10 + 110 * weg, 60 + (i * 29) % 60 - 34 * weg, 4.5, '#fff', KOUD, 1.8)); }
    return s + tekst(236, 188, b > .5 ? 'product op de band' : d > .5 ? 'bijna droog' : a > .5 ? 'water verdampt' : 'nat haar', { b: 1 });
  }
});

export const knikkers = maak({
  duur: 16000, hoogte: 214, naam: 'Water valt door een lege buis en door een buis met knikkers. Bij de knikkers wordt alles nat en stroomt het water langzaam.',
  teksten: ['Water valt door een lege buis. Het is in een oogwenk beneden en raakt bijna geen lucht.', 'Vul de buis met knikkers. Het water loopt nu over elke knikker.', 'Er is een groot nat oppervlak en het water doet er langer over.', 'De pakking in de wastoren doet dit ook. Het gas strijkt overal langs nat oppervlak.'],
  teken(p, k) {
    const a = k(1), n = k(2); let s = ''; const B = [[126, 0], [234, 1]]; let kn = []; for (let r = 0; r < 6; r++) for (let c = 0; c < (r % 2 ? 3 : 4); c++) kn.push([192 + (r % 2 ? 14 : 0) + c * 28, 44 + r * 25]);
    s += stroom([[96, 14], [96, 196]], 6, p * 3, KOUD, 5); s += schijn(a, kn.map(([x, y]) => rond(x, y, 12.5, n > .3 ? '#cfe6f4' : '#eef1f5', n > .3 ? KOUD : INKT, n > .3 ? 4 : 2)).join('') + [0, 1, 2].map(i => stroom([[206 + i * 28, 14], [206 + i * 28, 32], [220 + i * 24, 46], [206 + i * 28, 70], [222 + i * 22, 94], [206 + i * 28, 120], [220 + i * 24, 146], [206 + i * 28, 172], [206 + i * 28, 196]], 6, p * .7 + i * .3, KOUD, 4)).join(''));
    s += [58, 176].map(x => pad([[x, 12], [x, 190]], INKT, 4)).join('') + [134, 292].map(x => pad([[x, 12], [x, 190]], INKT, 4)).join('');
    if (k(3) > .02) s += schijn(k(3), [0, 1, 2].map(i => pijl(200 + i * 34, 208, 0, -36, HEET, 4)).join('') + tekst(326, 196, 'gas', { b: 1, k: HEET }));
    return s + tekst(96, 208, 'leeg: snel', { b: 1 });
  }
});

export const sokken = maak({
  duur: 20000, hoogte: 206, naam: 'Een vieze sok gaat door drie teilen water. Het water loopt van de laatste naar de eerste teil, tegen de sok in.',
  teksten: ['Je spoelt een vieze sok in drie teilen. Schoon water komt rechts binnen en loopt naar links.', 'De vieze sok begint links, in het vuilste water. Zelfs daar gaat er nog vuil af.', 'In de volgende teil is het water schoner. Er gaat weer vuil af.', 'De bijna schone sok eindigt in schoon water. In de wastoren eindigt het gas ook bij het schoonste water.'],
  teken(p, k) {
    const x = op([26, 76, 186, 296], k), v = op([10, 7, 3, 0], k), hop = [1, 2, 3].reduce((h, i) => h + 34 * Math.sin(Math.PI * k(i)), 0); let s = '';
    [76, 186, 296].forEach((X, i) => { s += pad([[X - 46, 116], [X - 38, 172], [X + 38, 172], [X + 46, 116]], INKT, 1, ['#b9a98c', '#cfd3c0', '#d6eaf6'][i], true) + pad([[X - 50, 104], [X - 38, 172], [X + 38, 172], [X + 50, 104]], INKT, 4); if (i) s += pijl(X - 40, 98, -28, 12, KOUD, 4); });
    s += lijn(338, 74, 338, 108, KOUD, 6) + tekst(333, 64, 'schoon', { b: 1, k: '#146481' }) + zet(x, 92 - hop, `<path d="M-13 -44H11V4Q11 10 18 14L34 22Q42 30 34 38H8Q-13 34 -13 12Z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + Array.from({ length: 10 }, (_, i) => schijn(klem(v - i), rond([-4, 4, -5, 3, -3, 6, 16, 26, 0, 10][i], [-34, -26, -16, -8, 2, 12, 22, 30, 22, 30][i], 3.6, '#8b5a2b', '#8b5a2b', 0))).join(''));
    return s + pijl(60, 30, 220, 0, DONKER, 4) + tekst(170, 20, 'sok', { b: 1, k: DONKER }) + pijl(300, 192, -230, 0, KOUD, 4) + tekst(38, 197, 'vuil', { b: 1 });
  }
});

export const schudfles = maak({
  duur: 18000, hoogte: 214, naam: 'Een fles met gekleurd water en olie. Na schudden en wachten zit de kleurstof in de olielaag.',
  teksten: ['In de fles ligt olie op water. In het water zit een kleurstof (rood).', 'Je schudt. De olie wordt kleine druppels. De kleurstof komt overal in de buurt van olie.', 'De kleurstof lost liever op in olie en stapt over.', 'Je wacht. De lagen scheiden weer. De meeste kleurstof zit nu in de olie: dat is het extract.'],
  teken(p, k) {
    const m = k(1) * (1 - k(3)), o = k(2), sch = p > .5 && p < 1.7 ? 9 * Math.sin(p * 60) : 0; let f = vlak(-46, -30, 92, 64, '#f6dd8f', 0, 'none', 0) + vlak(-46, 34, 92, 72, WATER, 0, 'none', 0);
    f += schijn(m, vlak(-46, -30, 92, 136, '#c9d9c6', 0, 'none', 0) + Array.from({ length: 14 }, (_, i) => rond(-34 + (i * 29) % 70, -18 + Math.floor(i / 2) * 18 + (i % 2) * 7, 8, '#f6dd8f', DONKER, 1.5)).join(''));
    for (let i = 0; i < 12; i++) { const naar = i < 10, x = -36 + (i * 31) % 74, y0 = 44 + (i * 17) % 54, y1 = naar ? -20 + (i * 21) % 46 : y0, ym = -18 + (i * 41) % 116; const y = m > .5 ? ym : p < 1.5 ? y0 : y0 + (y1 - y0) * k(3); f += rond(x, y + (o > .5 && m > .5 ? 2 : 0), 4.5, FOUT, '#fff', 1); }
    f += `<path d="M-46 -30Q-46 -52 -18 -58V-84H18V-58Q46 -52 46 -30V106H-46Z" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + vlak(-20, -94, 40, 12, VAK, 3);
    return zet(130 + sch, 98 + sch * .6, f) + (m < .5 ? tekst(200, 92, k(3) > .5 ? 'olie = extract' : 'olie', { a: 'start', b: 1, k: DONKER }) + tekst(200, 170, k(3) > .5 ? 'water = raffinaat' : 'water', { a: 'start', b: 1, k: '#146481' }) : tekst(200, 130, o > .5 ? 'kleur stapt over' : 'schudden', { a: 'start', b: 1 }));
  }
});

/** Deel siroop (procent) dat overblijft als er 10 mL blijft hangen en je n keer spoelt met totaal 100 mL. */
export const rest = n => 100 * (10 / (10 + 100 / n)) ** n;
export const spoelen = maak({
  duur: 18000, hoogte: 206, naam: 'Een fles met een restje siroop. Eén keer spoelen met veel water laat meer achter dan twee keer met de helft.',
  teksten: ['In een fles blijft steeds 10 mL hangen. Eerst is dat pure siroop. Je hebt 100 mL spoelwater.', 'Spoel je één keer met alles, dan is er nog ongeveer 9% van de siroop over.', 'Spoel je twee keer met 50 mL, dan is er nog maar 3% over.', 'Je gebruikt evenveel water. De tweede keer begint het water weer helemaal schoon. Dat is de winst.'],
  teken(p, k) {
    const f = (x, w, kl) => zet(x, 104, vlak(-26, 20 - w, 52, w, kl, 0, 'none', 0) + `<path d="M-26 -34Q-26 -50 -10 -54V-72H10V-54Q26 -50 26 -34V20H-26Z" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`); let s = '';
    const a = k(1), b = k(2); s += f(84, 10 + 40 * a * (1 - klem((p - .9) * 3)), a > .5 ? '#f3c4b2' : '#d9502f') + f(270, 10 + 24 * (b > 0 && b < 1 ? Math.abs(Math.sin(b * 2 * Math.PI)) : 0), b > .5 ? '#fae7df' : '#d9502f');
    s += tekst(84, 148, '1 × 100 mL', { b: 1 }) + tekst(270, 148, '2 × 50 mL', { b: 1 }) + schijn(a, vlak(134, 60, 14, 64, '#fff', 0) + vlak(134, 124 - 64 * rest(1) / 12, 14, 64 * rest(1) / 12, HEET, 0) + tekst(84, 176, `nog ${Math.round(rest(1))}%`, { b: 1, s: 18, k: '#8c2f14' })) + schijn(b, vlak(320, 60, 14, 64, '#fff', 0) + vlak(320, 124 - 64 * rest(2) / 12, 14, 64 * rest(2) / 12, HEET, 0) + tekst(270, 176, `nog ${Math.round(rest(2))}%`, { b: 1, s: 18, k: GOED }));
    return s;
  }
});

export const stortbak = maak({
  duur: 18000, hoogte: 206, naam: 'De stortbak van een wc. Een vlotter zakt met het water mee en zet de kraan open tot het peil weer klopt.',
  teksten: ['In de stortbak van een wc drijft een vlotter. Is de bak vol, dan is de kraan dicht.', 'Je spoelt door. Het water zakt en de vlotter zakt mee.', 'De vlotter zet de kraan open. Er komt water bij.', 'Is het peil weer goed, dan gaat de kraan dicht. LT is de vlotter en LIC beslist over de klep.'],
  teken(p, k) {
    const h = op([.85, .25, .55, .85], k), y = 174 - 124 * h, open = p > .7 && p < 2.8 ? klem((.85 - h) * 4) : 0; let s = vlak(70, y, 210, 174 - y, WATER, 0, 'none', 0) + pad([[70, 24], [70, 176], [280, 176], [280, 24]], INKT, 5);
    s += lijn(56, 174 - 124 * .85, 70, 174 - 124 * .85, GOED, 5) + tekst(30, 174 - 124 * .85 + 5, 'doel', { b: 1, k: GOED }) + pad([[340, 40], [262, 40], [262, 54]], INKT, 10) + (open > .03 ? lijn(262, 58, 262, y, KOUD, 3 + 7 * open) : '');
    s += lijn(256, 46, 134, y - 4, DONKER, 5) + rond(134, y + 2, 17, HEET) + tekst(134, y + 38 > 170 ? y - 24 : y + 38, 'vlotter', { b: 1 }); if (p > .1 && p < 1.4) s += pijl(110, 180, 0, 24, KOUD, 7);
    return s + tekst(316, 80, open > .1 ? 'open' : 'dicht', { b: 1, k: open > .1 ? '#146481' : VAK });
  }
});

export const aanvullen = maak({
  duur: 18000, hoogte: 220, naam: 'Sap moet van 5 naar 75 graden. Met een warmtewisselaar hoeft de naverwarmer alleen het laatste stukje te doen.',
  teksten: ['Koud sap van 5 °C moet naar 75 °C. Dat is 70 graden erbij.', 'Zonder hulp moet de verwarming die hele 70 graden leveren.', 'Met de platen geeft heet sap zijn warmte door. Zo komt het koude sap gratis op 65 °C.', 'De naverwarmer doet alleen de laatste 10 graden. Dat scheelt zes van de zeven delen energie.'],
  teken(p, k) {
    const y = t => 186 - t * 2; let s = lijn(20, y(75), 340, y(75), FOUT, 2, ' stroke-dasharray="7 5"') + tekst(180, y(75) - 8, '75 °C', { b: 1, k: FOUT }) + tekst(180, y(5) + 5, '5 °C', { b: 1 }); const st = (x, a, b, kl) => vlak(x - 26, y(b), 52, (b - a) * 2, kl, 0);
    s += st(84, 0, 5, KOUD) + st(276, 0, 5, KOUD) + schijn(k(1), st(84, 5, 5 + 70 * k(1), HEET) + tekst(84, 112, '70', { b: 1, k: '#fff', s: 20 })) + schijn(k(2), st(276, 5, 5 + 60 * k(2), GOED) + tekst(276, 122, 'gratis', { b: 1, k: '#fff' })) + schijn(k(3), st(276, 65, 65 + 10 * k(3), HEET) + tekst(320, y(62), '10', { b: 1, s: 20, k: '#8c2f14' }));
    return s + tekst(84, 208, 'zonder platen', { b: 1 }) + tekst(276, 208, 'met platen', { b: 1 });
  }
});

registreer({ 'proces-schotels': schotels, 'proces-reflux': reflux, 'proces-lift': lift, 'proces-kralen': kralen, 'proces-snedes': snedes, 'proces-limonade': limonade, 'proces-museum': museum, 'proces-kampvuur': kampvuur, 'proces-soep': soep, 'proces-modder': modder, 'proces-schroef': schroef, 'proces-koffie': koffie, 'proces-thee': thee, 'proces-kandij': kandij, 'proces-berg': berg, 'proces-fohn': fohn, 'proces-knikkers': knikkers, 'proces-sokken': sokken, 'proces-schudfles': schudfles, 'proces-spoelen': spoelen, 'proces-stortbak': stortbak, 'proces-aanvullen': aanvullen });
