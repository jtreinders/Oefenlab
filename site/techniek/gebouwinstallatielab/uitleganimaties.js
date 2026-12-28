/* Animaties bij de hulpknoppen van Ventilatie, riool en isolatie (issue #2276, ronde 19): de pagina over het gebouw.
   Lucht en warmte en de elektrische beveiliging hebben een eigen bestand. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-19.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, maat, popje, maak, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { HEET, KOUD, GOED, FOUT, HOUT, op, schijn, draai, pad, plek, stroom, golf, water, huis, hand, vink, auto, klok, staaf, vat, strooi } from '../mechanismenlab/animatiedelen.js';
import './uitleganimaties-lucht.js';
import './uitleganimaties-beveiliging.js';

const STEEN = '#c98d6b', BETON = '#b8c0ca', WOL = '#f6e3a1';

export const ballon = maak({
  duur: 16000, hoogte: 214, naam: 'Een luchtballon stijgt op door warme lucht. In een huis stroomt de warme lucht boven naar buiten.',
  teksten: ['Een brander verwarmt de lucht in een ballon.', 'Warme lucht is lichter dan koude lucht. De ballon stijgt op.', 'In huis is de lucht ook warmer dan buiten. Ook die lucht wil omhoog.', 'Boven stroomt warme lucht naar buiten. Onderin komt koude lucht ervoor in de plaats.'],
  teken(p, k) {
    const m = k(2), y = 96 - 34 * k(1); let s = '';
    s += schijn(1 - m, lijn(10, 200, 350, 200, VAK, 3) + `<path d="M150 ${f1(y + 52)}Q116 ${f1(y + 20)} 124 ${f1(y - 8)}Q136 ${f1(y - 46)} 180 ${f1(y - 46)}Q224 ${f1(y - 46)} 236 ${f1(y - 8)}Q244 ${f1(y + 20)} 210 ${f1(y + 52)}Z" fill="${HEET}" stroke="${INKT}" stroke-width="3"/>` + tekst(180, y + 6, 'warm', { b: 1 }) + lijn(152, y + 52, 166, y + 80, INKT, 2) + lijn(208, y + 52, 194, y + 80, INKT, 2) + vlak(162, y + 80, 36, 22, HOUT, 3) + pijl(280, 120, 0, -50 * k(1), HEET, 6) + tekst(60, 70, 'koud', { b: 1 }));
    s += schijn(m, vlak(112, 70, 136, 126, '#fbe6dd', 0, INKT, 4) + pad([[96, 72], [180, 20], [264, 72]], INKT, 4, ZACHT, true) + vlak(244, 84, 9, 24, '#fff', 0, '#fff', 1) + vlak(107, 160, 9, 24, '#fff', 0, '#fff', 1) + tekst(146, 98, 'warm', { b: 1 }) + stroom([[30, 172], [112, 172], [150, 170], [205, 100], [248, 96], [336, 96]], 11, p * .7, u => u < .4 ? KOUD : HEET, 5) + tekst(48, 150, 'koud', { b: 1 }) + lijn(10, 198, 350, 198, VAK, 3));
    return s;
  }
});

export const touwtrekken = maak({
  duur: 16000, hoogte: 206, naam: 'Warme lucht en wind trekken aan hetzelfde touw. De sterkste bepaalt de richting.',
  teksten: ['Warme lucht en wind trekken aan hetzelfde touw.', 'Bij weinig wind wint de warme lucht. De lucht gaat boven naar buiten.', 'Waait het harder tegen de bovenste opening, dan zijn ze even sterk. Er stroomt bijna niets.', 'Bij veel wind wint de wind. De lucht komt nu boven naar binnen.'],
  teken(p, k) {
    const u = op([0, -1, 0, 1], k), x = 180 + 38 * u; let s = lijn(16, 128, 344, 128, VAK, 3) + lijn(180, 118, 180, 140, FOUT, 4) + lijn(62 + 38 * u, 88, 298 + 38 * u, 88, HOUT, 6) + vlak(x - 6, 78, 12, 22, FOUT, 2);
    const w = op([1, .6, 1, 1.5], k);
    s += [0, 1].map(i => popje(60 + i * 26 + 38 * u, 127, .55)).join('') + [0, 1].map(i => popje(276 + i * 26 + 38 * u, 127, .55)).join('') + tekst(72, 50, 'warme lucht', { b: 1, k: HEET }) + tekst(290, 50, 'wind', { b: 1, k: VAK }) + [0, 1, 2].map(i => golf(318 - 40 * w, 318, 14 + i * 9, 2.5, 26, p * 5 + i, VAK, 2.5)).join('');
    return s + tekst(180, 172, ['', 'boven naar buiten', 'bijna geen stroming', 'boven naar binnen'][Math.round(p)], { b: 1 }) + (u < -.2 ? pijl(200, 188, 60, 0, HEET, 5) : u > .2 ? pijl(160, 188, -60, 0, KOUD, 5) : '');
  }
});

export const emmers = maak({
  duur: 16000, hoogte: 206, naam: 'Een bak van 95 liter krijgt in een uur 90 liter vers water. Dat is bijna één keer de hele inhoud.',
  teksten: ['Zie de kamer als een bak. Er past 95 m³ lucht in.', 'In een uur komt er 90 m³ verse lucht bij en gaat er evenveel uit.', 'Leg die 90 m³ naast de kamer. Het is net niet één hele kamer.', '90 gedeeld door 95 is ongeveer 0,95. Dat is het ventilatievoud.'],
  teken(p, k) {
    const m = k(2); let s = vlak(30, 48, 130, 95, ZACHT, 3, INKT, 4) + tekst(95, 100, '95 m³', { b: 1 }) + tekst(95, 166, 'de kamer', { b: 1 });
    s += schijn(k(1) * (1 - m), pijl(2, 126, 26, 0, KOUD, 6) + pijl(162, 66, 40, 0, HEET, 6) + klok(270, 92, 32, klem(p), '1 uur'));
    s += schijn(m, vlak(212, 48, 130, 95, '#fff', 3, VAK, 1.5) + vlak(212, 48 + 95 * (1 - 90 / 95), 130, 90, WATER, 3, INKT, 2) + tekst(277, 104, '90 m³', { b: 1 }) + tekst(277, 166, 'vers in 1 uur', { b: 1 }));
    return s + schijn(k(3), tekst(180, 196, '90 : 95 ≈ 0,95 per uur', { b: 1, k: DONKER }));
  }
});

/** Deel van de oude lucht dat na n luchtwisselingen over is, bij volledige menging. */
export const oud = n => Math.exp(-n);
export const limonade = maak({
  duur: 18000, hoogte: 206, naam: 'Een glas limonade waar steeds water bij loopt. De kleur wordt lichter, maar niet in één keer weg.',
  teksten: ['Een glas zit vol limonade. Je laat er langzaam water bij lopen, terwijl het glas overloopt.', 'Er is één vol glas water bij gekomen. Er is nog 37% van de limonade over.', 'Na twee glazen is er nog 14% over.', 'Na drie glazen nog 5%. Zo ververs je ook de lucht in een kamer.'],
  teken(p, k) {
    const n = op([0, 1, 2, 3], k), o = oud(n), kl = `rgb(${[0, 1, 2].map(i => Math.round([216, 236, 247][i] + ([224, 80, 80][i] - [216, 236, 247][i]) * Math.pow(o, .7))).join(',')})`; let s = '';
    s += vat(60, 176, 88, 118, 1, kl) + pad([[24, 24], [92, 24], [92, 40]], VAK, 12) + (n < 2.98 && p > .5 ? lijn(92, 44, 92, 62, WATER, 8) + lijn(151, 62, 151, 176, kl, 5) : '');
    s += lijn(200, 176, 344, 176, INKT, 2.5) + [0, 1, 2, 3].map(i => schijn(i ? k(i) : 1, vlak(208 + i * 34, 176 - 100 * oud(i), 24, 100 * oud(i), HEET, 0, INKT, 2) + tekst(220 + i * 34, 168 - 100 * oud(i), Math.round(100 * oud(i)) + '%', { s: 14, b: 1 }))).join('') + [0, 1, 2, 3].map(i => tekst(220 + i * 34, 196, i, { b: 1 })).join('');
    return s + tekst(270, 36, 'limonade over', { b: 1 });
  }
});

export const wasbak = maak({
  duur: 16000, hoogte: 214, naam: 'Een wastafel met open kraan en open afvoer. Het peil blijft staan op een vaste hoogte. Een grotere afvoer geeft een lager peil.',
  teksten: ['De kraan loopt en de stop is eruit. Het water stijgt eerst.', 'Hoe hoger het water staat, hoe harder het wegloopt.', 'Er loopt nu evenveel weg als erbij komt. Het peil blijft staan.', 'Maak de afvoer wijder. Het peil zakt en blijft op een lagere hoogte staan.'],
  teken(p, k) {
    const u = op([.15, .5, .68, .34], k), g = 8 + 10 * k(3), y = 160 - 100 * u; let s = water(92, y, 176, 160 - y, '#d8d3c5') + pad([[92, 50], [92, 160], [180 - g, 160], [180 - g, 190]], INKT, 5) + pad([[268, 50], [268, 160], [180 + g, 160], [180 + g, 190]], INKT, 5);
    s += vlak(180 - g + 3, 158, 2 * g - 6, 34, '#d8d3c5', 0, '#d8d3c5', 0) + pad([[24, 24], [128, 24], [128, 38]], VAK, 13) + lijn(128, 44, 128, y, '#a9a28e', 7) + pijl(180, 190, 0, 20, INKT, 4);
    return s + tekst(20, 76, 'kraan =', { a: 'start', s: 14, b: 1 }) + tekst(20, 94, 'mensen', { a: 'start', s: 14, b: 1 }) + tekst(204, 204, 'afvoer = ventilatie', { a: 'start', s: 14, b: 1 }) + pijl(330, y, -56, 0, FOUT, 4) + tekst(316, y - 10, 'CO₂', { b: 1, k: FOUT });
  }
});

export const raam = maak({
  duur: 16000, hoogte: 206, naam: 'Twee handen aan weerszijden van een dun raam. De warmte gaat door het glas, de handen raken elkaar niet.',
  teksten: ['Leg je warme hand tegen een koud raam. Aan de andere kant ligt een koude hand.', 'De warmte gaat door het dunne glas. De handen raken elkaar niet.', 'Zo stromen ook warme vuile lucht en koude verse lucht langs dunne platen.', 'De verse lucht neemt warmte over en blijft toch schoon.'],
  teken(p, k) {
    const m = k(2); let s = schijn(1 - m, vlak(174, 20, 12, 150, '#cfe6f3', 2) + hand(172, 96, 1.9) + `<g transform="translate(360 0) scale(-1 1)">${hand(172, 96, 1.9)}</g>` + (k(1) > .1 ? pijl(150, 60, 62 * k(1), 0, HEET, 6) + pijl(150, 134, 62 * k(1), 0, HEET, 6) : '') + tekst(70, 160, 'warm', { b: 1, k: HEET }) + tekst(292, 160, 'koud', { b: 1, k: VAK }));
    s += schijn(m, [0, 1, 2, 3].map(i => vlak(50, 34 + i * 36, 260, 30, i % 2 ? '#e2f1f9' : '#fbe6dd', 0, '#fff', 0) + stroom(i % 2 ? [[330, 49 + i * 36], [30, 49 + i * 36]] : [[30, 49 + i * 36], [330, 49 + i * 36]], 9, p * .5, i % 2 ? u => u < .5 ? KOUD : HEET : u => u < .5 ? HEET : KOUD, 5)).join('') + [0, 1, 2, 3, 4].map(i => lijn(50, 31 + i * 36, 310, 31 + i * 36, INKT, 3)).join('') + schijn(k(3), [0, 1, 2].map(i => pijl(110 + i * 70, 56, 0, 24, DONKER, 4)).join('')) + tekst(180, 198, 'vuile en verse lucht, om en om', { b: 1 }));
    return s;
  }
});

/** Toevoertemperatuur na een wisselaar met rendement eta. */
export const naWisselaar = (buiten, binnen, eta) => buiten + eta * (binnen - buiten);
export const trap = maak({
  duur: 16000, hoogte: 214, naam: 'Een trap van 0 naar 20 graden met tien treden. De verse lucht klimt acht treden en komt op 16 graden.',
  teksten: ['Buiten is het 0 °C en binnen 20 °C. Het verschil is 20 graden.', 'Verdeel het verschil in tien gelijke treden. Elke trede is 10%, dus 2 graden.', 'Bij 80% klimt de verse lucht acht treden.', 'De verse lucht komt met 16 °C binnen. De verwarming doet alleen de laatste 4 graden.'],
  teken(p, k) {
    const n = op([0, 0, 8, 8], k), st = i => [50 + i * 25, 178 - i * 14], pts = [st(0)]; for (let i = 0; i < 10; i++) pts.push([st(i + 1)[0], st(i)[1]], st(i + 1));
    let s = lijn(20, 178, 340, 178, KOUD, 3) + lijn(300, 38, 344, 38, HEET, 4) + tekst(28, 200, '0 °C', { b: 1, k: VAK }) + tekst(322, 28, '20 °C', { b: 1, k: HEET }) + schijn(k(1), pad(pts, INKT, 3.5));
    const i = Math.min(9, Math.floor(n)), x = st(n)[0] - 10, y = st(i)[1] - (n - i) * 14;
    s += rond(x, y - 9, 9, n > 4 ? '#f0a184' : KOUD) + schijn(k(1) * (1 - k(2)), tekst(230, 172, '10 treden van 2 graden', { b: 1 }));
    return s + schijn(k(2), tekst(120, 60, '8 treden = 80%', { b: 1 })) + schijn(k(3), tekst(120, 84, `${naWisselaar(0, 20, .8)} °C`, { b: 1, s: 20, k: DONKER }));
  }
});

export const rondweg = maak({
  duur: 16000, hoogte: 200, naam: 'Auto’s rijden eerst door een stad en daarna over de rondweg. Er komen evenveel auto’s aan.',
  teksten: ['Een weg loopt dwars door de stad. Zo loopt lucht dwars door de wisselaar.', 'De auto’s halen onderweg iets op. De lucht haalt in de wisselaar warmte op.', 'Open de rondweg. De auto’s gaan om de stad heen.', 'Er komen nog evenveel auto’s aan. Ze halen alleen niets meer op.'],
  teken(p, k) {
    const m = k(2), door = [[6, 60], [354, 60]], om = [[6, 60], [80, 60], [112, 140], [248, 140], [280, 60], [354, 60]]; let s = pad(door, ZACHT, 24) + pad(om, m > .3 ? ZACHT : '#eef1f5', 22) + vlak(126, 20, 108, 80, '#fbe6dd', 6) + [0, 1, 2].map(i => huis(150 + i * 30, 48, 20, 14)).join('') + tekst(180, 92, 'warm', { b: 1, k: HEET }) + lijn(126, 60, 234, 60, m > .5 ? FOUT : ZACHT, m > .5 ? 5 : 18);
    const pts = m > .5 ? om : door;
    for (let i = 0; i < 5; i++) { const u = (i / 5 + p * .7) % 1, [x, y] = plek(pts, u); s += vlak(x - 11, y - 6, 22, 12, m < .5 && u > .55 ? HEET : KOUD, 4); }
    return s + tekst(180, 188, m > .5 ? 'bypass open: lucht blijft koel' : 'door de wisselaar: lucht wordt warm', { b: 1 });
  }
});

export const fles = maak({
  duur: 16000, hoogte: 206, naam: 'Een omgekeerde fles klokt, omdat lucht en water door dezelfde opening moeten. Met een tweede gat stroomt het water vlot weg.',
  teksten: ['Je houdt een volle fles ondersteboven. Het water klokt eruit.', 'Water gaat eruit, maar er moet ook lucht in. Ze zitten elkaar in de weg.', 'Prik een gaatje in de bodem. Nu komt de lucht van boven en loopt het water vlot weg.', 'In een rioolbuis blijft daarom boven het water ruimte vrij. Daar kan de lucht door.'],
  teken(p, k) {
    const m = k(3), g = k(2), y = op([50, 72, 112, 112], k); let s = '';
    s += schijn(1 - m, vlak(142, y, 76, 124 - y, WATER, 0, WATER, 0) + `<path d="M142 123L168 157V176H192V157L218 123Z" fill="${WATER}"/><path d="M142 26V126L168 158V176M218 26V126L192 158V176M142 26H${g > .5 ? 172 : 218}${g > .5 ? 'M188 26H218' : ''}" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + (g < .5 ? [0, 1, 2].map(i => rond(174 + i * 6, 160 - ((p * 1.7 + i * .33) % 1) * 80, 6, '#fff', KOUD, 2)).join('') + lijn(180, 180, 180, 186 + 12 * Math.abs(Math.sin(p * 9)), WATER, 6) : lijn(180, 178, 180, 204, WATER, 14) + pijl(180, 4, 0, 34, VAK, 5) + tekst(200, 18, 'lucht', { a: 'start', b: 1 })) + (k(1) * (1 - g) > .5 ? tekst(240, 150, 'lucht erin', { a: 'start', b: 1 }) + tekst(240, 192, 'water eruit', { a: 'start', b: 1 }) + pijl(230, 160, -26, 14, VAK, 4) : ''));
    s += schijn(m, `<circle cx="180" cy="98" r="72" fill="#fff" stroke="${INKT}" stroke-width="6"/><path d="M111 112A70 70 0 0 0 249 112Z" fill="${WATER}"/>` + lijn(111, 112, 249, 112, KOUD, 3) + tekst(180, 76, 'lucht', { b: 1 }) + tekst(180, 146, 'water', { b: 1 }) + tekst(180, 198, 'doorsnede van de buis', { b: 1 }));
    return s;
  }
});

export const afschot = maak({
  duur: 16000, hoogte: 190, naam: 'Een buis van vijf meter. Per meter zakt hij één centimeter, dus vijf centimeter in totaal.',
  teksten: ['Een afvoerbuis is 5 meter lang. Hij begint hier.', 'Na 1 meter ligt hij 1 centimeter lager. Dat is 1% afschot.', 'Bij elke meter komt er 1 centimeter bij.', 'Na 5 meter ligt de buis 5 centimeter lager. Het water loopt vanzelf weg.'],
  teken(p, k) {
    const n = op([0, 1, 4, 5], k), P = i => [36 + i * 58, 60 + i * 12], [x, y] = P(n); let s = lijn(36, 60, 336, 60, VAK, 1.5, ' stroke-dasharray="6 6"') + (n > .05 ? lijn(36, 60, x, y, INKT, 18) + lijn(36, 60, x, y, '#fff', 12) + lijn(36, 63, x, y + 3, WATER, 6) : rond(36, 60, 9, '#fff', INKT, 4));
    for (let i = 1; i <= 5; i++) if (n > i - .1) s += lijn(P(i)[0], 60, P(i)[0], P(i)[1], FOUT, 3) + tekst(P(i)[0], 46, `${i} m`, { b: 1 }) + tekst(P(i)[0], P(i)[1] + 26, `${i} cm`, { b: 1, k: FOUT });
    return s + schijn(k(3), stroom([P(0), P(5)], 6, p * 1.5, KOUD, 4)) + tekst(36, 180, 'hoogte is sterk vergroot', { a: 'start', s: 14, k: VAK });
  }
});

export const pakje = maak({
  duur: 16000, hoogte: 206, naam: 'Je zuigt aan een dicht pakje sap. Het pakje deukt in. Met een gaatje erin gebeurt dat niet.',
  teksten: ['Je zuigt met een rietje aan een pakje sap.', 'Er gaat sap uit en er kan geen lucht bij. In het pakje ontstaat onderdruk en het deukt in.', 'Prik een gaatje. Er stroomt lucht naar binnen en het pakje wordt weer recht.', 'Ook een standleiding heeft zo’n gaatje nodig: de open pijp op het dak.'],
  teken(p, k) {
    const m = k(3), d = op([0, 24, 0, 0], k), g = k(2); let s = schijn(1 - m, `<path d="M120 60H220Q${f1(220 - 2 * d)} 124 220 190H120Q${f1(120 + 2 * d)} 124 120 60Z" fill="${TWEE}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + pad([[150, 120], [150, 34], [104, 18]], '#fff', 9) + pad([[150, 58], [150, 34], [104, 18]], FOUT, 5) + (d > 4 ? pijl(60, 124, 50, 0, VAK, 5) + pijl(280, 124, -50, 0, VAK, 5) : '') + tekst(170, 180, 'sap', { b: 1 }) + schijn(g, rond(200, 60, 6, '#fff', INKT, 3) + pijl(200, 14, 0, 40, KOUD, 5) + tekst(214, 32, 'lucht', { a: 'start', b: 1 })));
    s += schijn(m, pad([[60, 78], [180, 26], [300, 78]], INKT, 4) + lijn(80, 72, 80, 196, INKT, 3) + lijn(280, 72, 280, 196, INKT, 3) + lijn(180, 14, 180, 198, INKT, 20) + lijn(180, 12, 180, 200, '#fff', 13) + pijl(152, 10, 18, 0, KOUD, 4) + stroom([[180, 14], [180, 104]], 4, p * 1.5, VAK, 3.5) + vlak(175, 112 + 30 * ((p * 1.5) % 1), 10, 34, WATER, 3, WATER, 0) + tekst(206, 116, 'lucht mee', { a: 'start', s: 14, b: 1 }) + tekst(206, 160, 'water valt', { a: 'start', s: 14, b: 1 }) + tekst(144, 16, 'open', { a: 'end', b: 1 }));
    return s;
  }
});

/** Bocht van een sifon met peil links en rechts; de buis loopt links omhoog naar de wasbak en rechts naar het riool. */
const bocht = (l, r, kl = WATER) => {
  let s = `<path d="M110 20V110A50 50 0 0 0 210 110V70H330" fill="none" stroke="${INKT}" stroke-width="42" stroke-linejoin="round"/><path d="M110 18V110A50 50 0 0 0 210 110V70H332" fill="none" stroke="#fff" stroke-width="34" stroke-linejoin="round"/>`;
  if (Math.max(l, r) < 170) s += `<path d="M110 ${f1(Math.min(l, 112))}V110A50 50 0 0 0 210 110V${f1(Math.min(r, 112))}" fill="none" stroke="${kl}" stroke-width="34"/>`;
  return s;
};
const stank = (pts, p, n = 7) => stroom(pts, n, p, '#8a9a3c', 5);

export const waterdeur = maak({
  duur: 16000, hoogte: 200, naam: 'Water loopt door de bocht weg. Het laatste water blijft in de bocht staan en houdt de rioollucht tegen.',
  teksten: ['Zonder bocht kan het water weg, maar de stank kan ook naar boven.', 'Met een bocht loopt het water er nog steeds langs.', 'De kraan is dicht. Het laatste water blijft in de bocht staan.', 'Rioollucht komt niet langs het water. De waterdeur is dicht.'],
  teken(p, k) {
    const m = k(1); let s = schijn(1 - m, pad([[110, 20], [110, 120], [330, 120]], INKT, 42) + pad([[110, 18], [110, 120], [332, 120]], '#fff', 34) + stank([[330, 120], [110, 120], [110, 8]], p * .8));
    s += schijn(m, bocht(88, 88) + (k(2) < .5 ? stroom([[110, 20], [110, 110], [124, 146], [160, 160], [196, 146], [210, 110], [210, 72], [330, 72]], 14, p * 1.3, KOUD, 6) : '') + (k(3) > .3 ? stank([[330, 70], [214, 70], [250, 62], [330, 60]], p * .6, 6) + lijn(192, 86, 228, 86, GOED, 5) : ''));
    return s + tekst(52, 40, 'wasbak', { b: 1 }) + tekst(300, 38, 'riool', { b: 1 }) + schijn(k(3), tekst(286, 150, 'dicht', { b: 1, k: GOED }));
  }
});

export const blazen = maak({
  duur: 16000, hoogte: 200, naam: 'In de bocht staan beide peilen gelijk. Druk van rechts duwt het water rechts omlaag en links omhoog.',
  teksten: ['Aan beide kanten is de druk gelijk. De peilen staan even hoog.', 'Blaas aan de rechterkant. De druk duwt het water daar omlaag.', 'Het water kan maar één kant op. Links komt het peil omhoog.', 'Het hoogteverschil past bij het drukverschil. Zuigen geeft precies het omgekeerde.'],
  teken(p, k) {
    const d = op([0, 8, 15, 15], k); let s = bocht(84 - d, 84 + d) + (p > .4 ? [0, 1, 2].map(i => pijl(326 - i * 34, 70, -24, 0, HEET, 5)).join('') + pijl(210, 66, 0, 20, HEET, 5) : '');
    s += lijn(60, 84 - d, 90, 84 - d, FOUT, 3) + lijn(230, 84 + d, 260, 84 + d, FOUT, 3) + tekst(52, 40, 'wasbak', { b: 1 }) + tekst(300, 38, 'riool', { b: 1 });
    return s + schijn(k(3), lijn(70, 84 + d, 260, 84 + d, FOUT, 1.5, ' stroke-dasharray="5 5"') + pijl(74, 84, 0, -d, FOUT, 3) + pijl(74, 84, 0, d, FOUT, 3) + tekst(62, 90, 'Δh', { a: 'end', b: 1, k: FOUT }));
  }
});

export const verdampt = maak({
  duur: 16000, hoogte: 206, naam: 'In een ongebruikte sifon verdampt het water. Na weken kan de rioollucht erlangs.',
  teksten: ['Een douche op zolder wordt nooit gebruikt. Het waterslot is nog vol.', 'Elke dag verdampt er een klein beetje water. Het peil zakt.', 'Na een aantal weken staat het water zo laag dat er lucht langs kan. Nu ruik je het riool.', 'Laat even water lopen. Het waterslot is weer dicht.'],
  teken(p, k) {
    const z = op([88, 108, 164, 88], k), open = z > 130; let s = '';
    if (z <= 112) s += bocht(z, z); else { s += bocht(200, 200); const w = Math.sqrt(Math.max(0, 67 * 67 - (z - 110) ** 2)); s += `<path d="M${f1(160 - w)} ${f1(z)}A67 67 0 0 0 ${f1(160 + w)} ${f1(z)}Z" fill="${WATER}"/>`; }
    if (open) s += stank([[330, 70], [212, 70], [210, 116], [190, 146], [160, 154], [130, 146], [110, 116], [110, 10]], p * .7, 9);
    if (k(1) > .2 && !open && p < 2) s += [0, 1].map(i => pijl(110 + i * 100, 96, 0, -20, KOUD, 3)).join('');
    if (k(3) > .3) s += stroom([[110, 4], [110, 84]], 4, p * 2, KOUD, 6);
    return s + tekst(52, 40, 'douche', { b: 1 }) + tekst(300, 38, 'riool', { b: 1 }) + tekst(290, 160, open ? 'open: stank' : 'dicht', { b: 1, k: open ? FOUT : GOED });
  }
});

export const doorgeven = maak({
  duur: 16000, hoogte: 200, naam: 'Een rij mensen geeft emmers door. Een langere rij of tragere mensen laten minder emmers door.',
  teksten: ['Een rij van drie mensen geeft emmers door. Zo geven ook deeltjes warmte door.', 'Maak de rij twee keer zo lang. Het duurt langer voor een emmer aan het eind is.', 'Neem nu mensen die traag doorgeven. Dat is een stof met een lage λ.', 'Lange rij én trage mensen: er komt nog maar weinig warmte door.'],
  teken(p, k) {
    const f = Math.round(p), n = [3, 6, 3, 6][f], t = f >= 2, x0 = 180 - (n - 1) * 24; let s = lijn(10, 130, 350, 130, VAK, 3);
    for (let i = 0; i < n; i++) s += popje(x0 + i * 48, 129, .62);
    const m = t ? 1 : 3, v = t ? .3 : 1; for (let i = 0; i < m; i++) { const u = ((i / m + p * v) % 1), x = x0 - 14 + u * ((n - 1) * 48 + 28); s += pad([[x - 8, 80], [x + 8, 80], [x + 6, 96], [x - 6, 96]], INKT, 2, HEET, true); }
    s += tekst(24, 30, 'warm', { a: 'start', b: 1, k: HEET }) + tekst(336, 30, 'koud', { a: 'end', b: 1, k: VAK }) + pijl(90, 25, 170, 0, INKT, [6, 4, 3, 1.8][f]);
    return s + tekst(180, 158, ['dun, geleidt goed', 'dik, geleidt goed', 'dun, geleidt slecht', 'dik, geleidt slecht'][f], { b: 1 }) + tekst(180, 184, ['veel warmte', 'minder warmte', 'weinig warmte', 'heel weinig warmte'][f], { b: 1, k: DONKER });
  }
});

/** Dikte in cm van een laag met geleiding l die evenveel tegenhoudt als `d` cm met geleiding `ref`. */
export const evenDik = (d, l, ref) => d * l / ref;
export const dikte = maak({
  duur: 16000, hoogte: 206, naam: 'Tien centimeter steenwol houdt evenveel warmte tegen als ongeveer twee meter gevelsteen.',
  teksten: ['Dit is 10 cm steenwol. De λ is 0,037.', 'Gevelsteen geleidt warmte ongeveer twintig keer zo goed. De λ is 0,77.', 'Voor dezelfde weerstand moet de muur dus ook ongeveer twintig keer zo dik zijn.', 'Dat is een muur van ruim 2 meter dik. Daarom gebruik je isolatie.'],
  teken(p, k) {
    const cm = evenDik(10, .77, .037), S = 1.4, b = cm * S * op([0, .05, 1, 1], k); let s = vlak(30, 26, 10 * S, 56, WOL, 0, INKT, 2) + tekst(56, 60, 'steenwol: 10 cm', { a: 'start', b: 1 });
    if (b > 4) { s += vlak(30, 104, b, 60, STEEN, 0, INKT, 2.5); for (let i = 1; i < 4; i++) s += lijn(30, 104 + i * 15, 30 + b, 104 + i * 15, '#fff', 1.5); for (let x = 50; x < b + 20; x += 26) s += lijn(x, 104, x, 119, '#fff', 1.5) + lijn(x - 12, 119, x - 12, 134, '#fff', 1.5) + lijn(x, 134, x, 149, '#fff', 1.5) + lijn(x - 12, 149, x - 12, 164, '#fff', 1.5); s += vlak(30, 104, b, 60, 'none', 0, INKT, 2.5); }
    s += schijn(k(1) * (1 - k(2)), tekst(60, 140, 'gevelsteen: hoe dik?', { a: 'start', b: 1 }));
    return s + schijn(k(2), popje(336, 164, .8) + tekst(30, 192, 'gevelsteen', { a: 'start', b: 1 })) + schijn(k(3), tekst(320, 192, `${Math.round(cm)} cm`, { a: 'end', b: 1, k: DONKER }));
  }
});

export const wip = maak({
  duur: 16000, hoogte: 206, naam: 'Een wip met R aan de ene kant en U aan de andere kant. Gaat R omhoog, dan gaat U omlaag.',
  teksten: ['Zet R en U op een wip. Bij R = 1 is U ook 1.', 'Maak de weerstand twee keer zo groot. R = 2, dan is U = 0,5.', 'Nog eens twee keer zo groot. R = 4, dan is U = 0,25.', 'R omhoog is dus U omlaag. Er stroomt dan minder warmte door de wand.'],
  teken(p, k) {
    const h = op([0, 9, 16, 16], k), f = Math.round(p), R = [1, 2, 4, 4][f]; let s = pad([[180, 110], [160, 160], [200, 160]], INKT, 3, ZACHT, true) + lijn(30, 162, 330, 162, VAK, 3);
    s += draai(h, 180, 108, lijn(50, 108, 310, 108, HOUT, 10) + vlak(56, 62, 56, 40, WOL, 4) + tekst(84, 89, 'R', { b: 1, s: 22 }) + vlak(248, 62, 56, 40, '#f7c6b4', 4) + tekst(276, 89, 'U', { b: 1, s: 22 }));
    return s + tekst(84, 190, 'R = ' + R, { b: 1, s: 18 }) + tekst(276, 190, 'U = ' + komma(1 / R, 2), { b: 1, s: 18 });
  }
});

export const kraan = maak({
  duur: 16000, hoogte: 214, naam: 'Een kraan vult een emmer. Hoe hard hij loopt is het vermogen, hoeveel er in de emmer komt is de energie.',
  teksten: ['Een kraan loopt. Hoe hard hij loopt, is het vermogen in watt.', 'Door deze muur gaat steeds 500 W, dat is 0,5 kW. Na 1 uur zit er 0,5 kWh in de emmer.', 'Na 2 uur is het twee keer zo veel: 1 kWh.', 'Na 4 uur is het 0,5 × 4 = 2 kWh. De kraan liep de hele tijd even hard.'],
  teken(p, k) {
    const t = op([0, 1, 2, 4], k), u = t / 5; let s = pad([[20, 30], [126, 30], [126, 44]], VAK, 15) + lijn(126, 50, 126, 184 - 110 * u, HEET, 9) + vat(76, 188, 100, 124, u * 110 / 124, HEET) + tekst(20, 72, '0,5 kW', { a: 'start', b: 1 });
    return s + klok(286, 70, 36, t / 12, `${komma(Math.round(t))} uur`) + tekst(244, 160, `${komma(.5 * Math.round(t))} kWh`, { a: 'start', b: 1, s: 22, k: DONKER }) + pijl(236, 153, -50, 0, DONKER, 3);
  }
});

export const want = maak({
  duur: 16000, hoogte: 210, naam: 'Een warme want met een gat erin. Door het gat gaat veel warmte weg. In de muur is het beton dat gat.',
  teksten: ['Je hebt een dikke want aan. Je hand blijft warm.', 'Er zit een gat in de want. Precies daar wordt je hand koud.', 'Een muur met isolatie is ook ingepakt. Alleen de betonnen vloer steekt erdoorheen.', 'Door het beton gaat extra veel warmte naar buiten. Daar is de binnenkant kouder.'],
  teken(p, k) {
    const m = k(2), g = k(1); let s = schijn(1 - m, `<path d="M120 190V120Q92 112 84 84Q80 68 96 68Q108 70 122 92V60Q124 24 170 24Q218 24 218 66V190Z" fill="${WOL}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + vlak(112, 168, 114, 26, FOUT, 4) + schijn(g, rond(176, 84, 20, '#e0ac85', INKT, 3) + pijl(192, 76, 78, -26, HEET, 7) + pijl(196, 92, 78, 14, HEET, 7) + tekst(300, 84, 'koud', { b: 1, k: VAK })));
    s += schijn(m, vlak(150, 14, 34, 172, STEEN) + vlak(184, 14, 40, 172, WOL) + vlak(224, 14, 20, 172, STEEN) + vlak(20, 82, 224, 32, BETON) + tekst(80, 104, 'beton', { b: 1 }) + tekst(60, 40, 'binnen', { b: 1 }) + tekst(302, 40, 'buiten', { b: 1 }) + pijl(120, 148, 22, 0, HEET, 3) + pijl(250, 148, 20, 0, HEET, 3) + schijn(k(3), pijl(118, 98, 40, 0, HEET, 8) + pijl(250, 98, 74, 0, HEET, 9) + rond(138, 76, 7, KOUD) + rond(138, 120, 7, KOUD)) + tekst(204, 206, 'isolatie', { b: 1 }));
    return s;
  }
});

export const glas = maak({
  duur: 16000, hoogte: 206, naam: 'Een koud glas beslaat, een glas op kamertemperatuur niet. Met meer damp in de lucht beslaat ook een minder koud glas.',
  teksten: ['Twee glazen staan in dezelfde kamer. Links komt uit de koelkast.', 'De lucht vlak bij het koude glas koelt af. Er komen druppels op.', 'Rechts is het glas niet koud genoeg. Dat blijft droog.', 'In een muur gaat het net zo. Alleen de koudste hoek komt onder het dauwpunt.'],
  teken(p, k) {
    const d = k(1), m = k(3), damp = Array.from({ length: 22 }, (_, i) => { const [a, b] = strooi(i); return m > .5 && a > .3 && b > .3 && b < .85 ? '' : rond(16 + a * 328 + 4 * Math.sin(p * 6 + i), 22 + b * 126, 2.6, '#fff', VAK, 1.2); }).join(''); let s = vlak(6, 12, 348, 146, '#fbf1e2', 6, ZACHT, 2) + damp;
    s += schijn(1 - m, [[96, '#d8ecf7', 1], [264, '#fff', 0]].map(([x, kl, nat]) => pad([[x - 32, 50], [x - 25, 150], [x + 25, 150], [x + 32, 50]], INKT, 4, kl, true) + (nat ? schijn(d, Array.from({ length: 14 }, (_, i) => { const [a, b] = strooi(i); return rond(x - 21 + a * 42, 62 + b * 78, 4, KOUD, '#fff', 1); }).join('')) : '')).join('') + tekst(96, 182, '5 °C', { b: 1, k: VAK }) + tekst(264, 182, '20 °C', { b: 1 }) + schijn(k(2), tekst(264, 108, 'droog', { b: 1, k: GOED })));
    s += schijn(m, pad([[20, 24], [20, 148], [330, 148]], STEEN, 18) + rond(29, 139, 22, KOUD, KOUD, 0) + [[40, 116], [32, 104], [54, 130], [66, 136], [44, 132]].map(([x, y]) => rond(x, y, 4.5, WATER, INKT, 1.2)).join('') + tekst(130, 118, 'koudste hoek: nat', { a: 'start', b: 1, k: VAK }) + tekst(130, 72, 'rest van de wand: droog', { a: 'start', b: 1 }) + tekst(180, 190, 'dezelfde lucht in de hele kamer', { b: 1 }));
    return s;
  }
});

export const steel = maak({
  duur: 16000, hoogte: 200, naam: 'De metalen steel van een pan wordt heet. Met een houten handvat blijft het uiteinde koel.',
  teksten: ['Een pan met een metalen steel staat op het vuur.', 'Metaal geleidt goed. De warmte loopt door tot het eind. Au!', 'Zet er een stuk hout tussen. Hout geleidt slecht.', 'Het uiteinde blijft koel, ook al is de rest van metaal. Eén onderbreking is genoeg.'],
  teken(p, k) {
    const h = op([0, 1, 1, 1], k), m = k(2), kl = u => u > .5 ? HEET : BETON; let s = vat(20, 150, 104, 74, .7, HEET) + [0, 1, 2].map(i => `<path d="M${40 + i * 32} 184q-8 -10 0 -22q8 12 0 22Z" fill="${TWEE}" stroke="${HEET}" stroke-width="2"/>`).join('');
    s += vlak(124, 92, 80, 16, kl(h), 0) + vlak(204, 92, 40, 16, m > .5 ? HOUT : kl(h), 0) + vlak(244, 92, 72, 16, m > .5 ? BETON : kl(h), 4);
    s += (h > .2 ? pijl(134, 76, (m > .5 ? 62 : 172) * h, 0, HEET, 5) : '') + schijn(m, tekst(224, 132, 'hout', { b: 1 })) + tekst(292, 134, m > .5 ? 'koel' : h > .5 ? 'heet!' : '', { b: 1, k: m > .5 ? GOED : FOUT });
    return s + schijn(k(3), tekst(230, 180, 'de warmte stopt bij het hout', { b: 1, k: DONKER }));
  }
});

registreer({
  'geb-ballon': ballon, 'geb-touwtrekken': touwtrekken, 'geb-emmers': emmers, 'geb-limonade': limonade, 'geb-wasbak': wasbak, 'geb-raam': raam, 'geb-trap': trap, 'geb-rondweg': rondweg,
  'geb-fles': fles, 'geb-afschot': afschot, 'geb-pakje': pakje, 'geb-waterdeur': waterdeur, 'geb-blazen': blazen, 'geb-verdampt': verdampt,
  'geb-doorgeven': doorgeven, 'geb-dikte': dikte, 'geb-wip': wip, 'geb-kraan': kraan, 'geb-want': want, 'geb-glas': glas, 'geb-steel': steel
});
