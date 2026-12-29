/* Animaties bij de hulpknoppen van Gelijkrichten, PWM en omvormers (issue #2276, ronde 20): diode, gelijkrichter, schakelaar, PWM en H-brug.
   Omvormers, aanloop en gatelading staan in uitleganimaties-omvormers.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-20.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { HEET, KOUD, GOED, FOUT, HOUT, op, schijn, draai, zet, pad, plek, stroom, golf, water, wiel, auto, bliksem, lamp, klok, vat, strooi } from '../mechanismenlab/animatiedelen.js';
import './uitleganimaties-omvormers.js';

const buis = (pts, d = 30) => pad(pts, INKT, d + 8) + pad(pts, '#fff', d);

export const klep = maak({
  duur: 16000, hoogte: 190, naam: 'Een buis met een klep die maar één kant op opengaat. Naar rechts stroomt het water door, naar links niet.',
  teksten: ['In een buis zit een klep. Hij kan alleen naar rechts openklappen.', 'Water duwt van links. De klep gaat open en het water stroomt door.', 'Nu duwt het water van rechts. De klep slaat dicht tegen de aanslag.', 'Een diode doet dit met stroom. Eén richting mag, de andere niet.'],
  teken(p, k) {
    const o = op([0, 1, 0, 0], k), r = p > 1.5; let s = buis([[10, 90], [350, 90]], 56);
    if (p > .5 && !r) s += stroom([[14, 104], [346, 104]], 13, p * 1.4, KOUD, 6) + pijl(30, 78, 60, 0, KOUD, 6);
    if (r && p < 2.6) s += [0, 1, 2, 3, 4, 5].map(i => rond(200 + i * 27, 90 + (i % 2 ? 12 : -12), 6, KOUD, '#fff', 1)).join('') + pijl(330, 90, -70, 0, KOUD, 6);
    s += vlak(166, 60, 8, 12, INKT, 0) + vlak(166, 108, 8, 12, INKT, 0) + draai(-68 * o, 178, 62, lijn(178, 62, 178, 118, FOUT, 8)) + rond(178, 62, 5, INKT);
    s += schijn(k(3), vlak(210, 66, 126, 48, '#fff', 4, VAK, 2) + lijn(220, 90, 326, 90, INKT, 3) + `<path d="M256 74V106L284 90Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2.5"/>` + lijn(286, 74, 286, 106, INKT, 4));
    return s + tekst(180, 160, p > 2.5 ? 'klep = diode' : p > 1.5 ? 'dicht' : p > .5 ? 'open' : 'klep', { b: 1, k: p > 1.5 && p < 2.5 ? FOUT : p > .5 && p < 1.5 ? GOED : INKT });
  }
});

export const verarming = maak({
  duur: 16000, hoogte: 206, naam: 'Links en rechts van een grens zitten losse ladingen. In sperrichting trekken ze zich terug en wordt het lege stuk in het midden breder.',
  teksten: ['In de diode zitten twee soorten losse lading: links plus, rechts min. In het midden is een leeg stuk.', 'Sluit de bron andersom aan. De min trekt aan de plusladingen, de plus aan de minladingen.', 'Het lege stuk wordt breder. Er kan geen stroom doorheen.', 'Draai de bron terug. De ladingen komen naar elkaar toe en de stroom loopt weer.'],
  teken(p, k) {
    const b = op([18, 30, 62, 0], k), sper = p > .5 && p < 2.5; let s = vlak(40, 40, 140, 100, '#fbe6dd', 0) + vlak(180, 40, 140, 100, '#e2f1f9', 0);
    for (let i = 0; i < 14; i++) { const [a, c] = strooi(i); s += rond(50 + a * (120 - b), 52 + c * 76, 8, HEET, '#fff', 1) + tekst(50 + a * (120 - b), 57 + c * 76, '+', { k: '#fff', b: 1 }) + rond(310 - a * (120 - b), 52 + c * 76, 8, VAK, '#fff', 1) + tekst(310 - a * (120 - b), 57 + c * 76, '−', { k: '#fff', b: 1 }); }
    if (b > 8) s += `<rect x="${f1(180 - b)}" y="42" width="${f1(2 * b)}" height="96" fill="#fff" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    s += lijn(8, 90, 40, 90, INKT, 5) + lijn(320, 90, 352, 90, INKT, 5) + (p > .5 ? tekst(20, 78, sper ? '−' : '+', { b: 1, s: 24 }) + tekst(340, 78, sper ? '+' : '−', { b: 1, s: 24 }) : '');
    if (p > 2.6) s += pijl(150, 90, 60, 0, TWEE, 7);
    return s + tekst(180, 166, p > 2.5 ? 'stroom loopt' : b > 45 ? 'breed leeg stuk: geen stroom' : 'leeg stuk', { b: 1, k: p > 2.5 ? GOED : b > 45 ? FOUT : INKT }) + tekst(180, 26, 'binnen in de diode', { b: 1 });
  }
});

export const drempel = maak({
  duur: 16000, hoogte: 200, naam: 'Water achter een drempel. Pas als het hoger staat dan de drempel, loopt het eroverheen.',
  teksten: ['Links stijgt het water. Rechts van de drempel is het nog droog.', 'Het water staat al hoger dan de bodem, maar nog onder de rand. Er stroomt niets.', 'Nu komt het boven de drempel. Het water loopt eroverheen.', 'Bij de diode in dit lab is de drempel 0,7 V. Daaronder is er nog geen stroom.'],
  teken(p, k) {
    const h = op([8, 48, 84, 84], k), over = h > 72; let s = water(20, 156 - h, 150, h) + vlak(170, 86, 22, 70, VAK, 0, INKT, 3) + lijn(10, 156, 350, 156, INKT, 5) + lijn(20, 40, 20, 156, INKT, 5);
    if (over) s += pad([[166, 79], [196, 79], [212, 96], [216, 152]], WATER, 10) + stroom([[150, 79], [196, 79], [212, 96], [216, 150], [340, 150]], 10, p * 1.6, KOUD, 5) + vlak(206, 146, 140, 10, WATER, 0, WATER, 0);
    s += lijn(192, 86, 250, 86, FOUT, 2, ' stroke-dasharray="6 5"') + tekst(256, 91, k(3) > .5 ? '0,7 V' : 'drempel', { a: 'start', b: 1, k: FOUT });
    return s + tekst(95, 182, 'spanning van de bron', { b: 1 }) + tekst(280, 182, over ? 'stroom' : 'geen stroom', { b: 1, k: over ? GOED : INKT });
  }
});

export const pompen = maak({
  duur: 16000, hoogte: 206, naam: 'Een pomp met vier kleppen. De zuiger gaat heen en weer, maar het water komt er steeds aan dezelfde kant uit.',
  teksten: ['Een zuiger gaat heen en weer. Er zitten vier kleppen omheen, twee links en twee rechts.', 'De zuiger gaat naar rechts. Het water aan de rechterkant wordt eruit geduwd, naar boven.', 'De zuiger gaat naar links. Nu wordt het water aan de linkerkant eruit geduwd, ook naar boven.', 'Heen of terug maakt niet uit: buiten stroomt het water altijd dezelfde kant op.'],
  teken(p, k) {
    const x = op([180, 245, 115, 180], k), f = Math.round(p), R = f === 1 || f === 3, L = f === 2; let s = buis([[70, 98], [70, 28], [350, 28]], 18) + buis([[290, 98], [290, 28]], 18) + buis([[70, 98], [70, 172], [10, 172]], 18) + buis([[290, 98], [290, 172], [70, 172]], 18) + pad([[74, 28], [350, 28]], '#fff', 18) + pad([[12, 172], [290, 172]], '#fff', 18);
    s += vlak(56, 72, 248, 52, WATER, 4, INKT, 4) + vlak(x - 9, 74, 18, 48, VAK, 2) + lijn(x - 34, 98, x + 34, 98, INKT, 4);
    const kl = (X, y, o) => lijn(X - 9, y, X + (o ? -4 : 9), y - (o ? 13 : 0), o ? GOED : FOUT, 5); s += kl(70, 62, L) + kl(290, 62, R) + kl(70, 146, R) + kl(290, 146, L);
    const uit = L ? [[70, 70], [70, 28], [346, 28]] : [[290, 70], [290, 28], [346, 28]], inn = L ? [[14, 172], [290, 172], [290, 126]] : [[14, 172], [70, 172], [70, 126]];
    if (f) s += stroom(uit, L ? 10 : 4, p * 1.5, KOUD, 5) + stroom(inn, L ? 10 : 4, p * 1.5, KOUD, 5) + pijl(x - (R ? 30 : -30), 98, R ? 60 : -60, 0, TWEE, 5);
    return s + tekst(168, 60, 'altijd deze kant op', { b: 1, k: DONKER }) + pijl(244, 54, 20, 0, DONKER, 4) + tekst(180, 146, 'groen = open, rood = dicht', { s: 14 });
  }
});

export const regenton = maak({
  duur: 16000, hoogte: 214, naam: 'Een regenton wordt gevuld door buien. Tussen de buien door loopt de kraan gewoon door en zakt het peil.',
  teksten: ['Het regent en de ton loopt vol. Onderaan staat een kraan een beetje open.', 'De bui is voorbij. De kraan loopt door, want er zit nog water in de ton. Het peil zakt.', 'De volgende bui vult de ton weer bij.', 'Neem een grotere ton. Tussen twee buien zakt het peil dan veel minder.'],
  teken(p, k) {
    const g = k(3), b = 90 + 70 * g, u = op([.85, .4, .85, .72], k), regen = Math.round(p) % 2 === 0, x = 120 - 35 * g; let s = [[110, 26, 18], [134, 18, 22], [162, 26, 18]].map(([a, c, r]) => rond(a, c, r, regen ? VAK : ZACHT, regen ? VAK : ZACHT, 0)).join('');
    if (regen) s += Array.from({ length: 12 }, (_, i) => { const q = ((p * 2 + i * .37) % 1) * 46; return lijn(98 + (i * 23) % 78, 44 + q, 96 + (i * 23) % 78, 52 + q, KOUD, 3); }).join('');
    s += vat(x, 176, b, 80, u, WATER) + vlak(x + b, 158, 20, 9, VAK, 2) + lijn(x + b + 18, 170, x + b + 18, 186, WATER, 5);
    s += tekst(270, 74, regen ? 'bui: ton vult' : 'droog: ton levert', { b: 1 }) + tekst(270, 206, 'kraan blijft lopen', { b: 1, k: GOED });
    return s + schijn(g, tekst(110, 206, 'grotere ton', { b: 1, k: DONKER }));
  }
});

export const wip = maak({
  duur: 16000, hoogte: 200, naam: 'Een wip met het draaipunt in het midden. Het midden blijft op nul, de uiteinden zijn om de beurt hoog.',
  teksten: ['Een wip draait om het midden. Het midden blijft altijd op dezelfde hoogte: nul.', 'Links is hoog, dus rechts is laag. Links heeft nu plus en de diode van A geleidt.', 'Een halve periode later is het omgekeerd. Rechts is hoog en de diode van B geleidt.', 'Er is steeds één kant hoog. De belasting krijgt dus elke halve periode een plus.'],
  teken(p, k) {
    const h = op([0, 14, -14, 14], k), f = Math.round(p), A = f === 1 || f === 3, B = f === 2; let s = lijn(20, 164, 340, 164, VAK, 3) + pad([[180, 104], [156, 162], [204, 162]], INKT, 3, ZACHT, true) + lijn(30, 104, 330, 104, VAK, 1.5, ' stroke-dasharray="6 6"');
    s += draai(h, 180, 100, lijn(52, 100, 308, 100, HOUT, 10) + rond(62, 82, 16, A ? TWEE : '#fff') + tekst(62, 87, 'A', { b: 1 }) + rond(298, 82, 16, B ? TWEE : '#fff') + tekst(298, 87, 'B', { b: 1 })) + rond(180, 100, 6, INKT);
    s += tekst(180, 86, '0', { b: 1 }) + (A ? tekst(62, 22, 'plus: geleidt', { b: 1, k: GOED }) + tekst(290, 188, 'min: spert', { b: 1 }) : '') + (B ? tekst(290, 22, 'plus: geleidt', { b: 1, k: GOED }) + tekst(70, 188, 'min: spert', { b: 1 }) : '');
    return s;
  }
});

/** Hoogte van een ballon (0 tot 1) die n keer per periode omhoog getikt wordt; tussen de tikken zakt hij even snel. */
export const ballonhoogte = (t, n, daal = .62) => 1 - daal * ((t * n) % 1) / n * 2;
export const tikken = maak({
  duur: 18000, hoogte: 206, naam: 'Een ballon wordt omhoog getikt. Bij zes tikken per periode zakt hij veel minder ver dan bij twee tikken.',
  teksten: ['Houd een ballon in de lucht. Tussen twee tikken zakt hij.', 'Bij twee tikken per periode zakt hij een flink stuk.', 'Tik je zes keer per periode, dan heeft hij weinig tijd om te zakken.', 'De condensator is die ballon. Bij drie fasen krijgt hij zes laadpulsen in 1/50 s.'],
  teken(p, k) {
    const n = p < 1.5 ? 2 : 6, t = (p * 1.35 + .05) % 1, Y = h => 160 - 116 * h; let s = lijn(110, 164, 346, 164, INKT, 2.5) + lijn(110, 30, 110, 164, INKT, 2.5) + lijn(110, Y(1), 346, Y(1), VAK, 1.5, ' stroke-dasharray="5 5"');
    const T = Math.round(p) === 1 || Math.round(p) >= 2 ? 1 : t, pts = []; for (let i = 0; i <= 180; i++) { const u = i / 180; if (u <= T) pts.push([110 + 230 * u, Y(ballonhoogte(u, n))]); }
    if (pts.length > 1) s += pad(pts, n === 6 ? GOED : HEET, 4);
    const y = Y(ballonhoogte(t, n)); s += lijn(52, y + 24, 50, y + 38, INKT, 1.5) + `<ellipse cx="52" cy="${f1(y)}" rx="20" ry="24" fill="${FOUT}" stroke="${INKT}" stroke-width="2.5"/>` + rond(110 + 230 * t, y, 6, INKT);
    return s + tekst(228, 186, 'één periode', { b: 1 }) + tekst(228, 24, n === 2 ? '2 tikken per periode' : '6 tikken per periode', { b: 1, k: n === 6 ? GOED : HEET });
  }
});

export const kraandicht = maak({
  duur: 16000, hoogte: 200, naam: 'Een waterleiding met een kraan. Bij een dichte kraan staat alle druk vóór de kraan. Bij een open kraan is er bijna geen verschil.',
  teksten: ['Een leiding met een dichte kraan. Er stroomt niets.', 'Vóór de kraan staat volle druk, erachter niets. Het hele verschil staat dus over de kraan.', 'Draai de kraan open. Het water stroomt en het verschil over de kraan is bijna weg.', 'Let op de woorden: een dichte kraan is een open schakelaar. Daar staat de volle spanning over.'],
  teken(p, k) {
    const o = op([0, 0, 1, 0], k); let s = buis([[10, 120], [350, 120]], 26) + pad([[14, 120], [180, 120]], WATER, 24) + (o > .5 ? pad([[180, 120], [346, 120]], WATER, 24) + stroom([[14, 120], [346, 120]], 12, p * 1.5, '#fff', 4) : '');
    const buisje = (x, h) => vlak(x - 9, 36, 18, 70, '#fff', 0, INKT, 2.5) + vlak(x - 7, 106 - h, 14, h + 4, WATER, 0, WATER, 0);
    s += buisje(100, 60 - 20 * o) + buisje(260, op([0, 0, 36, 0], k)) + draai(90 * o, 180, 120, lijn(180, 106, 180, 134, FOUT, 8)) + lijn(180, 96, 180, 80, INKT, 5) + lijn(164, 80, 196, 80, INKT, 7);
    const v = Math.round(p); s += (v === 1 ? pijl(136, 46, 0, 54, FOUT, 4) + pijl(136, 100, 0, -54, FOUT, 4) + tekst(198, 60, 'groot verschil', { b: 1, k: FOUT }) : v === 2 ? tekst(180, 60, 'klein verschil', { b: 1, k: GOED }) : '');
    return s + tekst(180, 172, v === 3 ? 'dichte kraan = open schakelaar' : v === 2 ? 'kraan open' : 'kraan dicht', { b: 1 }) + tekst(100, 28, 'ervoor', { b: 1 }) + tekst(260, 28, 'erachter', { b: 1 });
  }
});

/** Warmte in een schakelaar: spanning over de schakelaar maal stroom, bij deel u van de volle stroom (0 tot 1), voor bronspanning 1. */
export const schakelwarmte = u => u * (1 - u);
export const handrem = maak({
  duur: 16000, hoogte: 206, naam: 'Een auto met de handrem los, half aangetrokken en helemaal vast. Alleen bij half wordt de rem heet.',
  teksten: ['Trek de handrem helemaal aan. De auto staat stil en de rem blijft koud.', 'Laat de rem helemaal los. De auto rijdt en de rem blijft weer koud.', 'Rijd nu met de rem half aangetrokken. Hij remt én beweegt. Daardoor wordt hij heet.', 'Bij een transistor is dat ook zo. Half aan geeft de meeste warmte.'],
  teken(p, k) {
    const f = Math.round(p), v = [0, 1, .5, .5][f], h = op([0, 0, 1, 1], k), rij = p * 420 * v; let s = lijn(10, 128, 350, 128, VAK, 4) + Array.from({ length: 7 }, (_, i) => lijn(((i * 56 - rij) % 392 + 392) % 392 - 20, 138, ((i * 56 - rij) % 392 + 392) % 392 + 4, 138, VAK, 3)).join('');
    s += auto(130, 128, rij * 2, VAK, 1.5) + rond(88, 113, 9, h > .5 ? HEET : ZACHT) + rond(172, 113, 9, h > .5 ? HEET : ZACHT);
    if (h > .4) s += [80, 164].map(x => [0, 1].map(i => golf(x + 28 + i * 9, x + 50 + i * 9, 96 - i * 9, 3, 12, p * 8, HEET, 2.5)).join('')).join('');
    s += [0, 1, 2].map(i => { const u = [0, .5, 1][i], b = schakelwarmte(u) * 240; return vlak(256 + i * 34, 100 - b, 22, Math.max(2, b), i === 1 ? HEET : VAK, 0) + (f === 3 ? tekst(267 + i * 34, 118, ['uit', 'half', 'aan'][i], { s: 14 }) : ''); }).map((q, i) => f === 3 || (f === 2 && i === 1) ? q : '').join('') + (f > 1 ? tekst(300, 26, 'warmte', { b: 1 }) : '');
    return s + tekst(130, 170, ['rem vast', 'rem los', 'rem half: heet!', 'half aan: heet!'][f], { b: 1, k: h > .5 ? FOUT : INKT });
  }
});

export const knelpunt = maak({
  duur: 16000, hoogte: 200, naam: 'Een kraan met daarachter een dunne slang. Vanaf een bepaald punt maakt verder opendraaien niets meer uit.',
  teksten: ['Een kraan staat een klein beetje open. De kraan bepaalt hoeveel water er komt.', 'Draai hem verder open. Er komt meer water.', 'Nog verder open helpt niet meer. Nu bepaalt de dunne slang hoeveel erdoor kan.', 'Dat heet verzadiging. De transistor staat ver genoeg open en de belasting begrenst de stroom.'],
  teken(p, k) {
    const o = op([.2, .6, 1, 1], k), q = [3, 9, 9, 9][Math.round(p)]; let s = buis([[10, 100], [190, 100]], 44) + pad([[190, 100], [350, 100]], INKT, 24) + pad([[14, 100], [190, 100]], WATER, 42) + pad([[186, 100], [346, 100]], WATER, 16);
    s += vlak(96, 78, 12, 44 * (1 - o), FOUT, 0) + lijn(102, 74, 102, 54, INKT, 5) + draai(o * 120, 102, 54, lijn(84, 54, 120, 54, INKT, 8)) + stroom([[112, 100], [346, 100]], q, p * 1.4, '#fff', 5);
    s += tekst(102, 20, `kraan ${Math.round(o * 100)}% open`, { b: 1 }) + tekst(270, 74, 'dunne slang', { b: 1 });
    return s + tekst(180, 166, ['weinig water', 'meer water', 'evenveel water', 'verzadigd'][Math.round(p)], { b: 1, k: DONKER });
  }
});

export const papiertjes = maak({
  duur: 16000, hoogte: 206, naam: 'Een opgewreven ballon trekt papiersnippers aan zonder ze te raken. Bij een MOSFET trekt de gate elektronen aan.',
  teksten: ['Er liggen papiersnippers op tafel. Een ballon hangt erboven.', 'Wrijf de ballon op. De snippers komen omhoog, zonder dat de ballon ze raakt.', 'De gate van een MOSFET werkt ook op afstand. Er zit een isolatielaag tussen.', 'De plus op de gate trekt elektronen aan. Zo ontstaat een kanaal van source naar drain.'],
  teken(p, k) {
    const m = k(2), u = k(1); let s = schijn(1 - m, lijn(120, 6, 180, 26, INKT, 1.5) + `<ellipse cx="180" cy="66" rx="42" ry="40" fill="${FOUT}" stroke="${INKT}" stroke-width="3"/>` + (u > .3 ? [-22, 0, 22].map(x => tekst(180 + x, 78, '−', { k: '#fff', b: 1, s: 22 })).join('') : '') + lijn(60, 176, 300, 176, HOUT, 10) + Array.from({ length: 11 }, (_, i) => { const x = 110 + i * 14, d = Math.abs(x - 180), y = 166 - u * Math.max(0, 48 - d * .6); return draai(i * 40 + 200 * u, x, y, vlak(x - 5, y - 4, 10, 8, '#fff', 0, VAK, 1.8)); }).join(''));
    const e = k(3); s += schijn(m, vlak(40, 100, 280, 82, '#e2f1f9', 0) + vlak(40, 100, 70, 40, KOUD, 0) + vlak(250, 100, 70, 40, KOUD, 0) + vlak(106, 88, 148, 11, '#f6e3a1', 0) + vlak(106, 60, 148, 28, VAK, 2) + tekst(180, 80, e > .5 ? '+  gate  +' : 'gate', { b: 1, k: '#fff' }) + tekst(75, 126, 'source', { s: 14, b: 1 }) + tekst(285, 126, 'drain', { s: 14, b: 1 }) + tekst(264, 98, 'isolatie', { a: 'start', s: 14, b: 1, k: DONKER }));
    s += schijn(m, Array.from({ length: 13 }, (_, i) => { const [a, b] = strooi(i), x = 118 + i * 10.4; return rond(x + (1 - e) * (a - .5) * 20, 107 + (1 - e) * (22 + b * 40), 5, KOUD, INKT, 1.2); }).join('') + (e > .7 ? pijl(130, 156, 100, 0, KOUD, 5) + tekst(180, 176, 'kanaal open', { b: 1, k: GOED }) : ''));
    return s;
  }
});

/** Snelheid van een zware kar bij een constante duw: e-macht naar de eindsnelheid. */
export const kar = t => 1 - Math.exp(-t);
export const karretje = maak({
  duur: 16000, hoogte: 200, naam: 'Een volle winkelkar komt langzaam op gang, ook als je meteen hard duwt.',
  teksten: ['Een zware winkelkar staat stil. Je begint ineens hard te duwen.', 'De kar schiet niet weg. Hij komt langzaam op gang.', 'Hoe langer je duwt, hoe sneller hij gaat.', 'Een spoel doet dat met stroom. De spanning is er meteen, de stroom groeit langzaam.'],
  teken(p, k) {
    const t = op([0, .5, 1.6, 2.2], k), v = kar(t), x = op([44, 62, 92, 92], k), a = p * 500 * v; let s = lijn(8, 150, 352, 150, VAK, 4) + popje(x, 149, .85) + lijn(x + 8, 100, x + 32, 98, VAK, 7);
    s += pad([[x + 32, 90], [x + 46, 90], [x + 60, 132], [x + 120, 132], [x + 130, 98], [x + 48, 98]], INKT, 4, '#fff') + vlak(x + 58, 80, 28, 20, HOUT, 2) + vlak(x + 86, 72, 32, 28, TWEE, 2) + wiel(x + 68, 142, 7, a, '#fff', 2) + wiel(x + 112, 142, 7, a, '#fff', 2) + pijl(x + 4, 78, 30, 0, HEET, 6);
    const X = 290; s += vlak(X - 53, 24, 26, 90, '#fff', 0, VAK, 1.5) + vlak(X - 53, 24, 26, 90, HEET, 0) + vlak(X + 12, 24, 26, 90, '#fff', 0, VAK, 1.5) + vlak(X + 12, 24 + 90 * (1 - v), 26, 90 * v, KOUD, 0);
    return s + tekst(X - 40, 134, p > 2.5 ? 'spanning' : 'duw', { s: 14, b: 1 }) + tekst(X + 32, 134, p > 2.5 ? 'stroom' : 'snelheid', { s: 14, b: 1 });
  }
});

/** Gemiddelde van een puls die een deel d van de tijd `top` is. */
export const gemiddeld = (d, top) => d * top;
export const uitsmeren = maak({
  duur: 16000, hoogte: 200, naam: 'Drie pulsen van 10 volt, elk 30 procent van de tijd aan. Uitgesmeerd over de hele tijd is dat 3 volt.',
  teksten: ['De schakelaar geeft steeds even 10 V en daarna weer 0 V.', 'Hij staat 30% van de tijd aan. Zie elke puls als een bergje zand.', 'Schuif het zand uit over de hele tijd. Het is even veel zand, maar lager.', 'De laag is 3 V hoog. Dat is het gemiddelde: 30% van 10 V.'],
  teken(p, k) {
    const u = k(2), H = 100, y = 150; let s = '';
    for (let i = 0; i < 3; i++) { const x = 64 + i * 90, b = 27 + 63 * u, h = H * 27 / b; s += vlak(x, y - h, b, h, TWEE, 0, u > .95 ? TWEE : INKT, u > .95 ? 0 : 2.5) + schijn(u, `<rect x="${x}" y="${y - H}" width="27" height="${H}" fill="none" stroke="${VAK}" stroke-width="1.5" stroke-dasharray="5 4"/>`); }
    s += lijn(64, y, 344, y, INKT, 3) + lijn(64, 30, 64, y, INKT, 3) + tekst(56, y - H + 5, '10 V', { a: 'end', b: 1 }) + tekst(56, y + 5, '0 V', { a: 'end', b: 1 });
    s += schijn(k(1) * (1 - u), tekst(204, 182, 'aan: 30% · uit: 70%', { b: 1 }));
    return s + schijn(k(3), lijn(64, y - 30, 344, y - 30, FOUT, 3) + tekst(56, y - 25, `${gemiddeld(.3, 10)} V`, { a: 'end', b: 1, k: FOUT }) + tekst(204, 182, 'gemiddeld 3 V', { b: 1, k: DONKER }));
  }
});

const fiets = (x, y, a, trap) => { const w = X => rond(X, y - 24, 24, '#fff', INKT, 4) + [0, 60, 120].map(q => draai(a + q, X, y - 24, lijn(X - 21, y - 24, X + 21, y - 24, INKT, 1.6))).join(''); return w(x - 42) + w(x + 42) + pad([[x - 42, y - 24], [x - 18, y - 62], [x + 28, y - 62], [x + 2, y - 24], [x - 42, y - 24]], FOUT, 4.5) + pad([[x + 42, y - 24], [x + 26, y - 74], [x + 36, y - 78]], FOUT, 4.5) + pad([[x + 2, y - 24], [x - 22, y - 74]], FOUT, 4.5) + lijn(x - 32, y - 75, x - 12, y - 75, INKT, 6) + draai(trap, x + 2, y - 24, lijn(x - 14, y - 24, x + 18, y - 24, INKT, 5) + rond(x - 14, y - 24, 4, TWEE) + rond(x + 18, y - 24, 4, TWEE)); };
export const vrijloop = maak({
  duur: 16000, hoogte: 190, naam: 'Een fiets rijdt door als je stopt met trappen. De vrijloop laat de wielen draaien terwijl de trappers stilstaan.',
  teksten: ['Je trapt. De trappers en de wielen draaien samen.', 'Stop met trappen. De trappers staan stil, maar de fiets rolt door.', 'De vrijloop maakt dat mogelijk. De fiets wordt wel langzaam trager.', 'De diode is de vrijloop van de spoel. De schakelaar is uit en de stroom loopt nog even door.'],
  teken(p, k) {
    const aan = p < .5, v = op([1, .9, .55, .45], k), af = p < 1 ? p : p < 2 ? 1 + (p - 1) * .78 : 1.78 + (p - 2) * .5; let s = lijn(6, 140, 354, 140, VAK, 4) + Array.from({ length: 7 }, (_, i) => { const q = ((i * 60 - af * 420) % 420 + 420) % 420 - 30; return lijn(q, 150, q + 26, 150, VAK, 3); }).join('');
    s += fiets(130, 138, af * 700, Math.min(p, .5) * 500);
    s += vlak(262, 40, 22, 80, '#fff', 0, VAK, 1.5) + vlak(262, 40 + 80 * (aan ? 0 : 1), 22, aan ? 80 : 0, HEET, 0) + vlak(314, 40, 22, 80, '#fff', 0, VAK, 1.5) + vlak(314, 40 + 80 * (1 - v), 22, 80 * v, KOUD, 0);
    return s + tekst(270, 28, p > 2.5 ? 'puls' : 'trap', { s: 14, b: 1 }) + tekst(322, 28, p > 2.5 ? 'stroom' : 'vaart', { s: 14, b: 1 }) + tekst(130, 178, aan ? 'trappen' : 'niet trappen, wel rijden', { b: 1, k: DONKER });
  }
});

/** Snelheid van een step t na de laatste duw, met tijd n tussen twee duwen; lineair afremmen, nooit onder nul. */
export const stepvaart = (t, n) => Math.max(0, 1 - (t % n));
export const step = maak({
  duur: 16000, hoogte: 206, naam: 'Een step krijgt af en toe een duw. Bij vaak duwen rijdt hij door, bij zelden duwen staat hij tussendoor stil.',
  teksten: ['Een step krijgt steeds een duw en rolt dan uit.', 'Duw je vaak, dan is de volgende duw er al voordat de step stilstaat.', 'Duw je zelden, dan staat de step een tijd stil.', 'Bij PWM kan de spoelstroom ook nul worden. Dat gebeurt bij korte pulsen met lange pauzes.'],
  teken(p, k) {
    const n = p < 1.5 ? .5 : 1.9, t = p * 1.9 + .2, v = stepvaart(t, n), Y = u => 160 - 60 * u, pts = []; for (let i = 0; i <= 230; i++) pts.push([90 + i, Y(stepvaart(i / 230 * 3.8, n))]);
    let s = lijn(90, 160, 334, 160, INKT, 2.5) + lijn(90, 92, 90, 160, INKT, 2.5) + tekst(82, 104, 'vaart', { a: 'end', s: 14, b: 1 }) + pad(pts, n < 1 ? GOED : HEET, 4) + (n > 1 ? [0, 1].map(i => vlak(90 + (1 + i * 1.9) * 230 / 3.8, 150, .9 * 230 / 3.8, 14, FOUT, 2, FOUT, 0)).join('') + tekst(212, 184, 'rood = stil', { b: 1, k: FOUT }) : tekst(212, 184, 'nooit stil', { b: 1, k: GOED }));
    const x = 180; s += lijn(60, 78, 320, 78, VAK, 3) + rond(x - 28, 70, 8, '#fff', INKT, 3) + rond(x + 28, 70, 8, '#fff', INKT, 3) + pad([[x - 28, 66], [x + 22, 66], [x + 28, 22], [x + 18, 20]], FOUT, 5) + (v > .85 ? pijl(x - 84, 50, 44, 0, HEET, 7) + tekst(x - 62, 34, 'duw', { b: 1, k: HEET }) : '') + (v > .05 ? pijl(x + 44, 50, 10 + 44 * v, 0, KOUD, 5) : tekst(x + 74, 54, 'stil', { b: 1, k: FOUT }));
    return s;
  }
});

export const batterij = maak({
  duur: 16000, hoogte: 218, naam: 'Een motortje aan een batterij. Draai de batterij om en het motortje draait de andere kant op.',
  teksten: ['Een motortje zit aan een batterij en draait rechtsom.', 'Haal de batterij eruit en draai hem om.', 'Plus en min zijn verwisseld. De stroom loopt andersom en de motor draait linksom.', 'Een H-brug doet dit met vier schakelaars. Er hoeft niets losgehaald te worden.'],
  teken(p, k) {
    const f = Math.round(p), los = f === 1, h = 180 * op([0, .5, 1, 1], k), a = f === 0 ? p * 500 : f === 1 ? 0 : -(p - 1.5) * 400, by = 148 + op([0, 14, 0, 0], k), kr = [[128, 148], [60, 148], [60, 58], [140, 58]], kl = [[220, 58], [300, 58], [300, 148], [232, 148]]; let s = pad(kr, INKT, 4) + pad(kl, INKT, 4);
    if (!los) { const heen = [...kr, ...kl]; s += stroom(f === 0 ? [...heen].reverse() : heen, 12, p * .9, TWEE, 5); }
    s += rond(180, 58, 42, ZACHT, INKT, 4) + draai(a, 180, 58, lijn(148, 58, 212, 58, VAK, 9) + rond(208, 58, 7, FOUT)) + rond(180, 58, 6, INKT) + draai(h, 180, by, vlak(134, by - 17, 84, 34, VAK, 4) + vlak(218, by - 8, 9, 16, INKT, 1) + tekst(202, by + 7, '+', { b: 1, s: 20, k: '#fff' }) + tekst(150, by + 6, '−', { b: 1, s: 20, k: '#fff' }));
    return s + tekst(320, 26, f === 0 ? 'rechtsom' : f === 1 ? 'staat stil' : 'linksom', { a: 'end', b: 1, k: DONKER });
  }
});

/** Omwentelingen van een uitrollend wiel op tijd t, met remkracht r; het wiel staat stil op t = 1 / r. */
export const uitrol = (t, r) => { const s = Math.min(t, 1 / r); return s - r * s * s / 2; };
export const dynamo = maak({
  duur: 18000, hoogte: 206, naam: 'Twee gelijke wielen met een dynamo. Bij het ene zijn de draden los, bij het andere tegen elkaar. Dat laatste wiel staat veel eerder stil.',
  teksten: ['Twee gelijke wielen draaien even snel. Elk wiel drijft een dynamo aan.', 'Links zijn de draden los. Rechts verbind je ze met elkaar.', 'Rechts loopt nu stroom. Die stroom maakt een magneetkracht die het wiel afremt.', 'Rechts staat het wiel stil. Links draait het nog. Zo remt een H-brug zonder remblokken.'],
  teken(p, k) {
    const t = Math.max(0, p - 1), A = uitrol(t, .22), B = uitrol(t, .52), hoek = q => (Math.min(p, 1) + q) * 620, dicht = p > .6, st = p > 1 && t < 1 / .52; const kant = (x, h, d, naam) => wiel(x, 72, 48, h, '#fff', 3) + rond(x + 58, 72, 11, TWEE) + tekst(x + 58, 77, 'D', { s: 14, b: 1 }) + pad([[x + 54, 83], [x + 54, 130], [x + 40, 130]], INKT, 3) + pad([[x + 62, 83], [x + 62, 146], [x + 40, 146]], INKT, 3) + (d ? lijn(x + 40, 130, x + 40, 146, HEET, 5) : '') + tekst(x, 182, naam, { b: 1 });
    let s = kant(84, hoek(A), false, 'draden los') + kant(258, hoek(B), dicht, dicht ? 'draden verbonden' : 'draden los');
    if (st) s += bliksem(280, 138, .9); const stil = t >= 1 / .52;
    return s + (p > 2.5 ? tekst(84, 14, 'draait nog', { b: 1 }) + tekst(258, 14, stil ? 'staat stil' : 'bijna stil', { b: 1, k: FOUT }) : '');
  }
});

export const ontsnapping = maak({
  duur: 16000, hoogte: 200, naam: 'Stromend water komt voor een dichte kraan. Een zijbuis met een klep laat het water nog even wegstromen.',
  teksten: ['Water stroomt hard door een lange buis.', 'De kraan gaat ineens dicht. Het water heeft vaart en kan niet meteen stoppen.', 'De druk loopt op en duwt de klep in de zijbuis open. Het water kan weg.', 'De vaart is eruit en de klep sluit. Bij de H-brug zijn de diodes die zijbuis.'],
  teken(p, k) {
    const d = k(1), f = Math.round(p), o = f === 2 ? 1 : 0; let s = buis([[180, 130], [180, 30], [350, 30]], 26) + buis([[10, 130], [350, 130]], 34) + pad([[180, 118], [180, 100]], '#fff', 26) + pad([[14, 130], [264, 130]], WATER, 32) + (f === 0 ? pad([[264, 130], [346, 130]], WATER, 32) + stroom([[14, 130], [346, 130]], 14, p * 1.8, '#fff', 5) : '');
    if (f === 1) s += Array.from({ length: 14 }, (_, i) => rond(130 + (i * 37) % 126, 119 + (i * 13) % 24, 4.5, '#fff', KOUD, 1)).join('') + pijl(190, 130, 58, 0, FOUT, 5);
    if (f === 2) s += pad([[180, 114], [180, 30], [346, 30]], WATER, 20) + stroom([[30, 130], [180, 130], [180, 30], [346, 30]], 13, p * 1.4, '#fff', 5);
    s += lijn(264, 114 - 24 * (1 - d), 264, 146 - 24 * (1 - d) - (1 - d) * 14, FOUT, 9) + draai(-65 * o, 166, 92, lijn(166, 92, 194, 92, GOED, 7));
    return s + tekst(300, 180, f ? 'kraan dicht' : 'kraan open', { b: 1, k: f ? FOUT : INKT }) + tekst(150, 74, f === 2 ? 'klep open' : 'klep dicht', { a: 'end', b: 1 });
  }
});

registreer({
  've-klep': klep, 've-verarming': verarming, 've-drempel': drempel, 've-pompen': pompen, 've-regenton': regenton, 've-wip': wip, 've-tikken': tikken,
  've-kraandicht': kraandicht, 've-handrem': handrem, 've-knelpunt': knelpunt, 've-papiertjes': papiertjes, 've-karretje': karretje, 've-uitsmeren': uitsmeren,
  've-vrijloop': vrijloop, 've-step': step, 've-batterij': batterij, 've-dynamo': dynamo, 've-ontsnapping': ontsnapping
});
