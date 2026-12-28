/* Animaties bij de hulpknoppen van Lucht en warmte (issue #2276, ronde 19), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-19.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, maak, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { HEET, KOUD, HUID, GOED, FOUT, op, schijn, draai, zet, pad, plek, stroom, golf, water, vlam, hand, vat, strooi } from '../mechanismenlab/animatiedelen.js';

/** Zoveel gram waterdamp past er in 1 m³ lucht van t graden (Magnus-benadering, zoals in het lab). */
export const vol = t => 611.2 * Math.exp(17.62 * t / (243.12 + t)) / (461.5 * (273.15 + t)) * 1000;
const mengkleur = u => { const a = [91, 159, 208], b = [224, 103, 63]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * klem(u))).join(',')})`; };

/** Emmer met hoogte voor `past` gram en water voor `erin` gram; 5 px per gram. */
const emmer = (x, y, past, erin) => { const h = past * 5, w = Math.min(past, erin) * 5; return vlak(x - 45, y - w, 90, w, WATER, 0, WATER, 0) + pad([[x - 45, y - h], [x - 45, y], [x + 45, y], [x + 45, y - h]], INKT, 4.5); };
export const luchtemmer = maak({
  duur: 18000, hoogte: 214, naam: 'Drie emmers voor lucht van 0, 10 en 20 graden. In warme lucht past meer waterdamp.',
  teksten: ['Zie 1 m³ lucht als een emmer voor waterdamp. Bij 0 °C past er ongeveer 5 gram in.', 'Bij 10 °C is de emmer groter: ruim 9 gram.', 'Bij 20 °C past er ruim 17 gram in.', 'Doe in elke emmer 4,8 gram. Bij 0 °C is hij vol, bij 20 °C maar voor een kwart.'],
  teken(p, k) {
    const w = k(3) * vol(0); let s = '';
    [0, 10, 20].forEach((t, i) => { const x = 62 + i * 118, v = vol(t); s += schijn(i ? k(i) : 1, emmer(x, 142, v, w) + tekst(x, 164, `${t} °C`, { b: 1 }) + tekst(x, 142 - v * 5 - 10, k(3) > .5 ? `${Math.round(vol(0) / v * 100)}% vol` : `${komma(v)} g`, { b: 1, k: DONKER })); });
    return s + schijn(k(3), tekst(180, 196, 'relatieve vochtigheid = hoe vol de emmer is', { b: 1 }));
  }
});

export const overloop = maak({
  duur: 18000, hoogte: 210, naam: 'Een emmer met 10 gram waterdamp wordt kleiner als de lucht afkoelt. Bij het dauwpunt is hij vol, daarna loopt hij over.',
  teksten: ['Lucht van 20 °C bevat 10 gram damp. De emmer is niet vol.', 'De lucht koelt af en de emmer wordt kleiner. Er valt nog niets uit.', 'Rond 11 °C is de emmer precies vol. Dat is het dauwpunt.', 'Koel je verder tot 5 °C, dan loopt hij over. Ruim 3 gram wordt vloeibaar water.'],
  teken(p, k) {
    const t = op([20, 15, 11.1, 5], k), v = vol(t), S = 7, y = 164, h = v * S, w = Math.min(10, v) * S, over = Math.max(0, 10 - v); let s = vlak(110, y - w, 120, w, WATER, 0, WATER, 0) + pad([[110, y - h], [110, y], [230, y], [230, y - h]], INKT, 5);
    if (over > .3) s += [0, 1, 2, 3].map(i => rond(100 - 4 * (i % 2), y - h + ((p * 1.3 + i / 4) % 1) * h, 5, KOUD, '#fff', 1) + rond(240 + 4 * (i % 2), y - h + ((p * 1.3 + i / 4 + .1) % 1) * h, 5, KOUD, '#fff', 1)).join('') + `<ellipse cx="170" cy="${y + 8}" rx="${f1(70 + over * 8)}" ry="7" fill="${KOUD}"/>`;
    s += thermometer(40, 156, .1 + t / 24, '', 110) + tekst(40, 196, `${Math.round(t)} °C`, { b: 1 }) + tekst(306, 90, 'damp:', { b: 1 }) + tekst(306, 112, `${komma(Math.min(10, v))} g`, { b: 1, s: 18 });
    return s + (over > 1 ? tekst(306, 146, 'water:', { b: 1, k: VAK }) + tekst(306, 168, `${komma(over)} g`, { b: 1, s: 18, k: VAK }) : '');
  }
});

/** Mengsel van gelijke delen lucht (temperatuur, gram per m³); eenvoudige middeling. */
export const mengsel = (a, b) => ({ t: (a.t + b.t) / 2, g: (a.g + b.g) / 2 });
const ADEM = { t: 34, g: 34 }, BUITEN = { t: 0, g: 4 };
export const adem = maak({
  duur: 16000, hoogte: 206, naam: 'Warme adem mengt zich met koude buitenlucht. In het mengsel ontstaan kleine druppels, een wolkje.',
  teksten: ['Je adem is warm en vochtig, maar helder. De koude buitenlucht is ook helder.', 'Buiten mengen ze zich. Het mengsel is ongeveer 17 °C.', 'Er zit dan 19 gram damp in 1 m³, terwijl er maar zo’n 14 gram in past.', 'Het teveel wordt mist. Daarom zie je je adem op een koude dag.'],
  teken(p, k) {
    const m = k(1), w = k(3), kop = rond(52, 100, 38, HUID, INKT, 3) + rond(64, 90, 3.5, INKT) + pad([[88, 96], [98, 104], [88, 108]], INKT, 3, HUID, true) + pad([[78, 120], [88, 118]], INKT, 4) + vlak(28, 138, 50, 60, VAK, 14) + `<path d="M16 92Q14 54 54 56Q92 58 90 84Q56 74 16 92Z" fill="${FOUT}" stroke="${INKT}" stroke-width="2.5"/>`; let s = vlak(4, 4, 352, 198, '#e8f3f9', 6, ZACHT, 2) + kop;
    for (let i = 0; i < 12; i++) { const [a, b] = strooi(i); s += rond(110 + a * 120 * (.4 + .6 * m), 118 - 34 * m + b * (20 + 46 * m), 4, m > .5 ? '#e7b39c' : HEET, '#fff', 1) + rond(240 - 80 * m + a * 100, 60 + b * 90, 4, KOUD, '#fff', 1); }
    s += schijn(w, [[150, 106, 24], [180, 90, 30], [216, 100, 30], [196, 122, 26], [240, 116, 20]].map(([x, y, r]) => rond(x + 4 * Math.sin(p * 4), y, r, '#fff', '#fff', 0)).join('') + tekst(198, 108, 'mist', { b: 1, k: VAK }));
    s += m < .5 ? tekst(150, 36, 'adem: 34 °C', { b: 1, k: HEET }) + tekst(290, 36, 'buiten: 0 °C', { b: 1, k: VAK }) : tekst(210, 36, 'mengsel: ongeveer 17 °C', { b: 1 });
    return s + schijn(k(2), tekst(214, 186, 'erin: 19 g, past: 14 g', { b: 1, k: DONKER }));
  }
});

/** Dauwpunt bij temperatuur t en relatieve vochtigheid rv (0 tot 1). */
export const dauwpunt = (t, rv) => { const g = Math.log(rv) + 17.62 * t / (243.12 + t); return 243.12 * g / (17.62 - g); };
export const ruiten = maak({
  duur: 16000, hoogte: 206, naam: 'Enkel glas van 5 graden beslaat. Dubbel glas van 16 graden blijft helder. Het dauwpunt ligt op 9 graden.',
  teksten: ['Binnen is het 20 °C en de lucht is halfvol met damp. Het dauwpunt is dan ongeveer 9 °C.', 'De enkele ruit is aan de binnenkant 5 °C. Dat is kouder dan 9 °C.', 'Op die ruit komen druppels.', 'De dubbele ruit is aan de binnenkant 16 °C. Dat is warmer dan 9 °C, dus die blijft droog.'],
  teken(p, k) {
    const kader = (x, nat, kl) => { let s = vlak(x - 62, 22, 124, 116, kl, 2, INKT, 7) + lijn(x, 24, x, 136, INKT, 4); if (nat > 0) s += schijn(nat, Array.from({ length: 24 }, (_, i) => { const [a, b] = strooi(i); return rond(x - 54 + a * 108, 32 + b * 96, 4, KOUD, '#fff', 1); }).join('')); return s; };
    let s = kader(92, k(2), '#d8ecf7') + kader(268, 0, '#eef7fb') + tekst(92, 162, 'enkel glas', { b: 1 }) + tekst(268, 162, 'dubbel glas', { b: 1 });
    s += schijn(k(1), tekst(92, 184, '5 °C', { b: 1, k: FOUT })) + schijn(k(3), tekst(268, 184, '16 °C, droog', { b: 1, k: GOED }));
    return s + tekst(180, 202, `dauwpunt ${Math.round(dauwpunt(20, .5))} °C`, { b: 1, k: DONKER });
  }
});

export const spiegel = maak({
  duur: 16000, hoogte: 206, naam: 'Een beslagen spiegel in een badkamer. Verse lucht voert de damp af en de spiegel wordt weer helder.',
  teksten: ['Na het douchen zit de lucht vol damp. De spiegel is beslagen.', 'Zet het raam open. Vochtige lucht gaat naar buiten, drogere lucht komt binnen.', 'Er is minder damp, dus het dauwpunt zakt tot onder de temperatuur van de spiegel.', 'De druppels verdampen weer. De spiegel is helder, zonder dat hij warmer werd.'],
  teken(p, k) {
    const o = k(1), n = Math.round(op([34, 26, 12, 7], k)), nat = op([1, 1, .55, 0], k); let s = vlak(4, 8, 352, 160, '#fbf6ea', 6, ZACHT, 2) + vlak(36, 34, 96, 84, '#e6eef4', 6, INKT, 5) + popje(84, 116, .62) + schijn(nat, vlak(39, 37, 90, 78, '#ffffffcc', 4, '#fff', 0) + Array.from({ length: 16 }, (_, i) => { const [a, b] = strooi(i); return rond(46 + a * 76, 44 + b * 64, 3.6, KOUD, '#fff', 1); }).join(''));
    s += vlak(262, 30, 66, 80, '#d8ecf7', 2, INKT, 5) + (o > .3 ? pad([[262, 30], [236, 42], [236, 120], [262, 110]], INKT, 3, '#eef7fb', true) + (nat > .2 ? pijl(226, 60, 56, 0, HEET, 4) : '') + pijl(320, 92, -80, 0, KOUD, 4) : lijn(295, 30, 295, 110, INKT, 3));
    for (let i = 0; i < n; i++) { const [a, b] = strooi(i + 5); s += rond(142 + a * 84, 24 + b * 132 + 4 * Math.sin(p * 6 + i), 3, '#fff', VAK, 1.3); }
    return s + tekst(84, 144, nat > .8 ? 'beslagen' : nat < .1 ? 'helder' : 'droogt op', { b: 1 }) + tekst(295, 144, o > .5 ? 'raam open' : 'raam dicht', { b: 1 }) + tekst(180, 194, 'stipjes = waterdamp', { s: 14, k: VAK });
  }
});

export const boot = maak({
  duur: 16000, hoogte: 206, naam: 'Een boot vaart over een zandbank. De ruimte onder de kiel is de marge. Zakt het water, dan loopt hij vast.',
  teksten: ['Een boot vaart over een zandbank. Er is nog ruimte onder de kiel.', 'Die ruimte is de marge. Bij een wand is dat: oppervlak min dauwpunt.', 'Komt er meer damp in de kamer, dan stijgt het dauwpunt. De marge wordt kleiner.', 'De marge is op. De boot raakt de grond: er kan condens komen.'],
  teken(p, k) {
    const z = op([164, 164, 138, 112], k), b = 1.5 * Math.sin(p * 8) * (z > 120 ? 1 : 0), y = 92 + b; let s = vlak(4, 78, 352, 124, '#d8ecf7', 0, '#d8ecf7', 0) + `<path d="M4 202V${f1(z + 26)}Q90 ${f1(z)} 180 ${f1(z)}Q270 ${f1(z)} 356 ${f1(z + 26)}V202Z" fill="#e9d29a" stroke="${INKT}" stroke-width="2.5"/>`;
    s += golf(4, 356, 78, 3, 40, p * 3, KOUD, 3) + pad([[104, y - 24], [256, y - 24], [232, y + 20], [128, y + 20]], INKT, 3.5, FOUT, true) + vlak(150, y - 50, 56, 26, '#fff', 2) + lijn(180, y - 50, 180, y - 76, INKT, 4);
    s += z > 122 ? lijn(180, 114, 180, z - 2, DONKER, 3) + lijn(172, 115, 188, 115, DONKER, 3) + tekst(194, (118 + z) / 2 + 4, 'marge', { a: 'start', b: 1, k: DONKER }) : tekst(180, 150, 'marge op', { b: 1, k: FOUT });
    return s + schijn(k(1), tekst(180, 194, 'zandbank = dauwpunt', { b: 1 }) + tekst(214, 50, 'boot = oppervlak', { a: 'start', b: 1 }));
  }
});

export const gang = maak({
  duur: 16000, hoogte: 206, naam: 'Lucht stroomt snel door een smal kanaal en langzaam door een breed kanaal. In het brede deel is de druk op de wand hoger.',
  teksten: ['De ventilator duwt lucht door een smal kanaal. De lucht gaat snel.', 'Het kanaal wordt langzaam breder. Er is nu meer plaats.', 'Door elk stuk gaat evenveel lucht. In het brede deel gaat de lucht dus langzamer.', 'De bewegingsenergie die de lucht kwijtraakt, wordt voor een deel druk op de wand.'],
  teken(p, k) {
    let s = pad([[8, 72], [130, 72], [230, 32], [352, 32]], INKT, 4) + pad([[8, 118], [130, 118], [230, 158], [352, 158]], INKT, 4); const half = x => x < 130 ? 21 : x > 230 ? 61 : 21 + (x - 130) * .4;
    const xs = []; { let x = 8; while (x < 352) { xs.push(x); x += 1.2 * 21 / half(x); } }
    for (let i = 0; i < 36; i++) { const u = (i * .618 + p * 1.1) % 1, x = xs[Math.floor(u * (xs.length - 1))], r = ((i * 5) % 7 - 3) / 3.4; s += rond(x, 95 + r * (half(x) - 6), 4, VAK, '#fff', 1); }
    s += pijl(36, 140, 62, 0, HEET, 5) + tekst(66, 166, 'snel', { b: 1, k: HEET }) + schijn(k(2), pijl(236, 178, 24, 0, HEET, 5) + tekst(268, 184, 'langzaam', { a: 'start', s: 14, b: 1, k: HEET }));
    return s + schijn(k(3), [250, 290, 330].map(x => pijl(x, 54, 0, -20, DONKER, 4) + pijl(x, 136, 0, 20, DONKER, 4)).join('') + [40, 90].map(x => pijl(x, 82, 0, -9, DONKER, 3)).join('') + tekst(290, 20, 'hogere druk', { b: 1, k: DONKER }));
  }
});

export const tegenwind = maak({
  duur: 16000, hoogte: 206, naam: 'Een fietser trapt steeds even hard. Met veel wind tegen gaat hij langzamer dan met weinig wind.',
  teksten: ['Een fietser trapt steeds even hard. De wind duwt terug.', 'Bij veel wind tegen gaat hij langzaam. Dat is een vuil filter.', 'De wind gaat liggen. De fietser trapt nog net zo hard.', 'Hij gaat nu vanzelf sneller. Zo levert de ventilator na een filterwissel meer lucht.'],
  teken(p, k) {
    const w = op([.7, 1, .3, .3], k), v = op([.6, .35, .7, 1], k), x = 130, wh = p * 900 * v; let s = lijn(6, 160, 354, 160, VAK, 3);
    for (let i = 0; i < 6; i++) { const q = 354 - ((i * 62 + p * 260 * v) % 372) + 6; s += lijn(q, 170, q - 24, 170, VAK, 3); }
    const wl = X => rond(X, 136, 22, '#fff', INKT, 4) + [0, 60, 120].map(a => draai(wh + a, X, 136, lijn(X - 20, 136, X + 20, 136, INKT, 1.5))).join('');
    s += wl(x - 40) + wl(x + 40) + pad([[x - 40, 136], [x - 18, 100], [x + 26, 100], [x + 2, 136], [x - 40, 136]], FOUT, 4) + pad([[x + 40, 136], [x + 24, 90], [x + 34, 86]], FOUT, 4) + pad([[x - 18, 100], [x - 22, 90]], FOUT, 4) + pad([[x - 20, 86], [x + 8, 104], [x + 2, 132]], INKT, 8) + pad([[x - 20, 86], [x + 6, 52]], VAK, 17) + pad([[x + 4, 56], [x + 20, 76], [x + 32, 84]], VAK, 7) + rond(x + 14, 34, 12, HUID);
    s += [0, 1, 2].map(i => golf(330 - 110 * w, 330, 46 + i * 26, 4, 34, -p * 6 + i, KOUD, 2 + 3 * w)).join('') + pijl(330 - 110 * w, 72, -20, 0, KOUD, 5);
    return s + tekst(290, 28, w > .8 ? 'veel wind' : w < .4 ? 'weinig wind' : 'wind', { b: 1, k: VAK }) + tekst(180, 196, v > .85 ? 'snel' : v < .45 ? 'langzaam' : 'even hard trappen', { b: 1, k: DONKER });
  }
});

export const slinger = maak({
  duur: 16000, hoogte: 214, naam: 'Boven een kaars draait een papieren slinger door opstijgende warme lucht.',
  teksten: ['Boven een kaars hangt een papieren slinger. Hij hangt nog stil.', 'De kaars verwarmt de lucht. Warme lucht is lichter en stijgt op.', 'De opstijgende lucht duwt tegen het papier. De slinger draait rond.', 'Van opzij stroomt koude lucht toe. Zo ontstaat een kring, zonder ventilator.'],
  teken(p, k) {
    const a = k(2) * Math.max(0, p - 1.5) * 9, st = []; for (let i = 0; i <= 60; i++) { const u = i / 60, r = 8 + 42 * u; st.push([180 + r * Math.cos(u * 15 + a), 34 + 76 * u + r * .22 * Math.sin(u * 15 + a)]); }
    let s = lijn(180, 4, 180, 34, INKT, 2) + pad(st, TWEE, 8) + pad(st, DONKER, 1.5) + vlak(168, 172, 24, 34, '#fff', 2) + lijn(180, 172, 180, 164, INKT, 2.5) + zet(180, 168, vlam(0, 0, .8)) + lijn(60, 208, 300, 208, VAK, 3);
    if (k(1) > .1) s += schijn(k(1), pijl(164, 138, 0, -22, HEET, 4) + pijl(196, 138, 0, -22, HEET, 4) + tekst(236, 142, 'warm', { b: 1, k: HEET }));
    return s + schijn(k(3), stroom([[60, 40], [40, 110], [70, 180], [156, 186]], 7, p * .6, KOUD, 5) + stroom([[300, 40], [320, 110], [290, 180], [204, 186]], 7, p * .6, KOUD, 5) + tekst(60, 28, 'koud', { b: 1, k: VAK }) + tekst(300, 28, 'koud', { b: 1, k: VAK }));
  }
});

export const soep = maak({
  duur: 16000, hoogte: 206, naam: 'Boven hete soep hangt een laagje warme lucht. Blazen haalt dat laagje weg en de soep koelt sneller af.',
  teksten: ['Boven een bord hete soep hangt een laagje warme lucht.', 'Dat laagje houdt warmte tegen, als een deken.', 'Je blaast. Het warme laagje waait weg en er komt koelere lucht voor in de plaats.', 'Nu gaat er veel meer warmte uit de soep. Hij koelt sneller af.'],
  teken(p, k) {
    const b = k(2), l = 1 - b; let s = `<path d="M88 132H292Q280 184 226 188H154Q100 184 88 132Z" fill="#fff" stroke="${INKT}" stroke-width="4"/><ellipse cx="190" cy="133" rx="98" ry="12" fill="${HEET}" stroke="${INKT}" stroke-width="3"/>`;
    s += schijn(l, `<path d="M96 116Q190 84 284 116L284 124Q190 106 96 124Z" fill="#f6c3ae"/>` + tekst(190, 84, 'warm laagje', { b: 1, k: HEET }));
    s += (b > .2 ? rond(24, 78, 34, HUID, INKT, 3) + rond(36, 68, 3, INKT) + rond(56, 88, 5, FOUT, INKT, 2) + [0, 1, 2].map(i => stroom([[66, 86 + i * 6], [150, 100 + i * 6], [340, 78 + i * 14]], 6, p * 2 + i * .1, KOUD, 4)).join('') : '');
    return s + [130, 190, 250].map(x => pijl(x, 126, 0, -(12 + 34 * op([0, 0, .5, 1], k)), DONKER, 3 + 3 * k(3))).join('') + schijn(k(3), tekst(210, 60, 'veel warmte weg', { b: 1, k: DONKER }));
  }
});

export const stuwmeer = maak({
  duur: 16000, hoogte: 214, naam: 'Twee meren met evenveel water. Het hoge meer kan een molen laten draaien, het lage bijna niet.',
  teksten: ['Twee meren bevatten evenveel water. Het ene ligt hoog, het andere bijna op zeeniveau.', 'Laat het hoge meer leeglopen. Het water valt ver en de molen draait hard.', 'Bij het lage meer valt het water bijna niet. De molen draait nauwelijks.', 'Warmte werkt ook zo. Warmte bij een hoge temperatuur kan meer arbeid leveren.'],
  teken(p, k) {
    const h = k(1), l = k(2), m = k(3), rad = (x, y, a) => rond(x, y, 17, '#fff', INKT, 3) + [0, 45, 90, 135].map(q => draai(a + q, x, y, lijn(x - 22, y, x + 22, y, VAK, 5))).join('') + rond(x, y, 4, INKT); let s = water(4, 186, 352, 26);
    s += pad([[8, 186], [8, 50], [98, 50], [98, 186]], INKT, 3, '#d9b27c', true) + vlak(14, 54, 78, 24, m > .5 ? HEET : WATER, 0, INKT, 2) + pad([[204, 186], [204, 158], [294, 158], [294, 186]], INKT, 3, '#d9b27c', true) + vlak(210, 160, 78, 24, m > .5 ? '#f3c9b8' : WATER, 0, INKT, 2);
    if (h > .1) s += stroom([[92, 58], [112, 66], [118, 184]], 8, p * 2.5, KOUD, 4.5) + rad(140, 134, p * 700); else s += rad(140, 134, 0);
    if (l > .1) s += stroom([[288, 166], [304, 170], [308, 184]], 3, p * .6, KOUD, 4); s += rad(328, 158, l > .1 ? p * 60 : 0);
    s += tekst(53, 38, m > .5 ? 'heet' : 'hoog', { b: 1 }) + tekst(249, 146, m > .5 ? 'lauw' : 'laag', { b: 1 });
    return s + schijn(h, tekst(166, 100, 'veel arbeid', { a: 'start', b: 1, k: DONKER })) + schijn(l, tekst(300, 122, 'weinig arbeid', { b: 1, k: DONKER }));
  }
});

export const mengen = maak({
  duur: 16000, hoogte: 206, naam: 'Een bak heet en een bak koud water worden gemengd. Alle warmte is er nog, maar een motor kan er niet meer op lopen.',
  teksten: ['Links is het water 80 °C, rechts 20 °C. Een motor kan op dat verschil lopen.', 'Haal de wand weg. De warmte verdeelt zich over al het water.', 'Alles wordt 50 °C. Er is geen warmte verdwenen.', 'Toch staat de motor stil. Er is geen temperatuurverschil meer om te gebruiken.'],
  teken(p, k) {
    const m = op([0, .5, 1, 1], k), a = mengkleur(1 - .5 * m), b = mengkleur(.5 * m); let s = vlak(40, 88, 140, 76, a, 0, a, 0) + vlak(180, 88, 140, 76, b, 0, b, 0) + pad([[40, 74], [40, 164], [320, 164], [320, 74]], INKT, 5) + lijn(180, 164 - 90 * (1 - k(1)), 180, 164, INKT, 5);
    s += tekst(110, 132, `${Math.round(80 - 30 * m)} °C`, { b: 1, s: 18 }) + tekst(250, 132, `${Math.round(20 + 30 * m)} °C`, { b: 1, s: 18 });
    const d = m < .9 ? p * 700 * (1 - m) + 1 : 500; s += pad([[110, 84], [110, 40], [156, 40]], HEET, 4) + pad([[250, 84], [250, 40], [204, 40]], KOUD, 4) + rond(180, 40, 24, '#fff', INKT, 4) + [0, 60, 120].map(q => draai(d + q, 180, 40, lijn(160, 40, 200, 40, VAK, 5))).join('');
    return s + tekst(180, 192, m > .9 ? (p > 2.5 ? 'motor staat stil' : 'evenveel warmte als eerst') : 'motor kan draaien', { b: 1, k: DONKER });
  }
});

export const koppen = maak({
  duur: 16000, hoogte: 206, naam: 'Twee even hete koppen. De matte kop straalt veel warmte uit, de glanzende bijna niets.',
  teksten: ['Twee koppen met thee zijn allebei 70 °C. De ene glanst, de andere is mat gelakt.', 'Houd je hand naast de matte kop. Je voelt duidelijk warmte.', 'Houd je hand naast de glanzende kop. Je voelt bijna niets.', 'De matte lak heeft ε = 0,96. Het gepolijste metaal heeft ε = 0,06.'],
  teken(p, k) {
    const kop = (x, kl, glans) => vlak(x - 34, 62, 68, 86, kl, 6, INKT, 4) + (glans ? lijn(x - 20, 74, x - 20, 134, '#fff', 6) + lijn(x + 14, 74, x + 14, 134, '#8f9bab', 5) : '') + `<ellipse cx="${x}" cy="62" rx="34" ry="7" fill="#c9803f" stroke="${INKT}" stroke-width="3"/>`;
    const st = (x, n, d, u) => schijn(u, Array.from({ length: n }, (_, i) => `<g transform="translate(${x} ${76 + i * 26})">${golf(0, 34, 0, 4, 14, p * 6, HEET, d)}</g>`).join('')); let s = lijn(10, 150, 350, 150, VAK, 3) + kop(56, '#29313a', 0) + kop(234, ZACHT, 1);
    s += st(94, 3, 4, k(1)) + `<g transform="translate(270 104)">${schijn(k(2), golf(0, 26, 0, 3, 14, p * 6, '#f3b8a2', 2))}</g>`;
    s += schijn(k(1), `<g transform="translate(360 0) scale(-1 1)">${hand(224, 104, 1)}</g>`) + schijn(k(2), `<g transform="translate(360 0) scale(-1 1)">${hand(54, 104, .85)}</g>`);
    return s + tekst(56, 172, 'mat', { b: 1 }) + tekst(234, 172, 'glanzend', { b: 1 }) + tekst(56, 44, '70 °C', { b: 1 }) + tekst(234, 44, '70 °C', { b: 1 }) + schijn(k(3), tekst(56, 194, 'ε = 0,96', { b: 1, k: DONKER }) + tekst(234, 194, 'ε = 0,06', { b: 1, k: DONKER }));
  }
});

export const radiatoren = maak({
  duur: 16000, hoogte: 206, naam: 'Een witte en een zwarte radiator. Voor je oog verschillen ze, voor een warmtecamera zijn ze bijna gelijk.',
  teksten: ['Een witte en een zwarte radiator zijn even heet. Je oog ziet een groot verschil.', 'Kijk nu met een warmtecamera. Die ziet alleen infrarood.', 'In infrarood zijn ze bijna gelijk. Ze stralen allebei ongeveer evenveel uit.', 'Zwart: ε = 0,96. Wit gelakt: ε = 0,92. De kleur zegt hier dus weinig.'],
  teken(p, k) {
    const c = k(1); let s = [[96, '#fff', '#f0a02f'], [264, '#29313a', '#f29b2c']].map(([x, kl, ir]) => { const r = (f, st) => Array.from({ length: 5 }, (_, i) => vlak(x - 60 + i * 24, 46, 22, 90, f, 8, st, 2.5)).join(''); return r(kl, INKT) + schijn(c, r(ir, '#5b1f66')); }).join('');
    s = (c > .05 ? schijn(c, vlak(8, 22, 344, 134, '#4a2a6b', 8, INKT, 4)) : '') + s + tekst(180, 16, c > .5 ? 'warmtecamera' : 'gewoon licht', { b: 1 });
    return s + tekst(96, 176, 'wit gelakt', { b: 1 }) + tekst(264, 176, 'zwart', { b: 1 }) + schijn(k(3), tekst(96, 198, 'ε = 0,92', { b: 1, k: DONKER }) + tekst(264, 198, 'ε = 0,96', { b: 1, k: DONKER }));
  }
});

export const ballen = maak({
  duur: 16000, hoogte: 206, naam: 'Twee mensen gooien ballen naar elkaar. Het verschil tussen heen en terug is netto.',
  teksten: ['Links gooit 6 ballen per minuut naar rechts. Dat is de warme plaat.', 'Rechts gooit er 2 terug. Ook de koude omgeving straalt.', 'Netto gaan er 4 ballen per minuut van links naar rechts.', 'Gooien ze even veel, dan is het netto nul. Zo is het bij gelijke temperaturen.'],
  teken(p, k) {
    const g = p > 2.5, a = 6, b = g ? 6 : 2; let s = lijn(10, 150, 350, 150, VAK, 3) + popje(40, 149, .95) + popje(320, 149, .95);
    const boog = (x1, x2, y, h) => Array.from({ length: 13 }, (_, i) => [x1 + (x2 - x1) * i / 12, y - h * Math.sin(Math.PI * i / 12)]);
    s += stroom(boog(58, 302, 76, 40), a, p * .7, HEET, 7) + schijn(k(1), stroom(boog(302, 58, 124, 14), b, p * .7, KOUD, 7));
    s += tekst(40, 176, `geeft ${a}`, { b: 1, k: HEET }) + schijn(k(1), tekst(320, 176, `geeft ${b}`, { b: 1, k: VAK }));
    return s + schijn(k(2), tekst(180, 200, `netto ${a} − ${b} = ${a - b}`, { b: 1, s: 17, k: DONKER }));
  }
});

export const huid = maak({
  duur: 16000, hoogte: 206, naam: 'Op de huid zit een dun laagje stilstaande lucht. Wind maakt dat laagje dunner en dan voel je kou.',
  teksten: ['Vlak op je huid staat de lucht bijna stil. Dat laagje wordt warm.', 'Het werkt als een dun dekentje. Bij windstil weer valt de kou mee.', 'Gaat het waaien, dan wordt het laagje dunner. Je krijgt het sneller koud.', 'Bij een muur is het net zo: buiten waait het meer, dus is de luchtlaag daar dunner.'],
  teken(p, k) {
    const m = k(3), d = op([54, 54, 18, 18], k), w = k(2) * (1 - m); let s = schijn(1 - m, vlak(20, 20, 80, 150, HUID, 0, INKT, 3) + vlak(100, 20, d, 150, '#f9d9cb', 0, '#f3b8a2', 2) + tekst(60, 100, 'huid', { b: 1 }) + tekst(200, 100, w > .4 ? 'dun laagje' : 'warm laagje lucht', { a: 'start', b: 1, k: HEET }) + lijn(192, 95, 104 + d, 95, HEET, 2) + (w > .1 ? [0, 1, 2, 3].map(i => golf(136, 340, 34 + i * 40, 5, 44, p * 5 + i, KOUD, 4)).join('') : ''));
    s += schijn(m, vlak(140, 14, 80, 156, '#c98d6b', 0, INKT, 3) + vlak(88, 14, 52, 156, '#f9d9cb', 0, '#f3b8a2', 2) + vlak(220, 14, 18, 156, '#d8ecf7', 0, KOUD, 2) + tekst(180, 98, 'muur', { b: 1 }) + tekst(44, 98, 'binnen', { b: 1 }) + [0, 1, 2].map(i => golf(246, 346, 40 + i * 50, 5, 40, p * 5 + i, KOUD, 4)).join('') + tekst(300, 72, 'buiten', { b: 1 }) + tekst(114, 192, 'dik laagje', { b: 1 }) + tekst(262, 192, 'dun laagje', { b: 1 }));
    return s;
  }
});

/** Temperatuur op het grensvlak tussen twee lagen met weerstand r1 (binnen) en r2 (buiten). */
export const grensvlak = (binnen, buiten, r1, r2) => binnen - (binnen - buiten) * r1 / (r1 + r2);
export const trui = maak({
  duur: 18000, hoogte: 214, naam: 'Een wand van steen en isolatie in twee volgordes. De totale weerstand is gelijk, maar het grensvlak is de ene keer warm en de andere keer koud.',
  teksten: ['Een wand heeft een laag steen en een laag isolatie. Binnen is het 20 °C, buiten 0 °C.', 'Isolatie buiten: de temperatuur zakt vooral in de isolatie. De steen blijft warm.', 'Isolatie binnen: nu zakt de temperatuur al vóór de steen. De steen is koud.', 'Er gaat evenveel warmte door. Alleen het vlak tussen de lagen is veel kouder.'],
  teken(p, k) {
    const m = k(2), g = grensvlak(20, 0, m > .5 ? 9 : 1, m > .5 ? 1 : 9), Y = t => 160 - t * 6; const steen = x => vlak(x, 24, 70, 148, '#c98d6b', 0, INKT, 2.5), wol = x => vlak(x, 24, 70, 148, '#f6e3a1', 0, INKT, 2.5);
    let s = m > .5 ? wol(110) + steen(180) : steen(110) + wol(180); s += tekst(145, 192, m > .5 ? 'isolatie' : 'steen', { b: 1 }) + tekst(215, 192, m > .5 ? 'steen' : 'isolatie', { b: 1 }) + tekst(50, 192, 'binnen', { b: 1 }) + tekst(310, 192, 'buiten', { b: 1 });
    s += tekst(50, Y(20) - 8, '20 °C', { b: 1, k: HEET }) + tekst(310, Y(0) - 10, '0 °C', { b: 1, k: VAK }) + schijn(k(1), pad([[20, Y(20)], [110, Y(20)], [180, Y(g)], [250, Y(0)], [340, Y(0)]], FOUT, 4.5) + rond(180, Y(g), 8, m > .5 ? KOUD : HEET, '#fff', 2.5) + tekst(190, Y(g) - 12, `${Math.round(g)} °C`, { a: 'start', b: 1 }));
    return s;
  }
});

registreer({
  'geb-luchtemmer': luchtemmer, 'geb-overloop': overloop, 'geb-adem': adem, 'geb-ruiten': ruiten, 'geb-spiegel': spiegel, 'geb-boot': boot, 'geb-gang': gang, 'geb-tegenwind': tegenwind,
  'geb-slinger': slinger, 'geb-soep': soep, 'geb-stuwmeer': stuwmeer, 'geb-mengen': mengen, 'geb-koppen': koppen, 'geb-radiatoren': radiatoren, 'geb-ballen': ballen, 'geb-huid': huid, 'geb-trui': trui
});
