/* Animaties bij de hulpknoppen van Elektrische beveiliging (issue #2276, ronde 19), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-19.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, komma, tekst, lijn, vlak, rond, pijl, popje, maak, registreer, f1 } from '../mechanismenlab/animatiebasis.js';
import { HEET, KOUD, GOED, FOUT, op, schijn, draai, pad, plek, stroom, water, vlam, bliksem, lamp } from '../mechanismenlab/animatiedelen.js';

export const bimetaal = maak({
  duur: 16000, hoogte: 200, naam: 'Een strip van twee metalen buigt door warmte, omdat het ene metaal langer wordt dan het andere. Zo opent hij een contact.',
  teksten: ['Twee strips van verschillend metaal zitten aan elkaar vast.', 'Verwarm ze. Het ene metaal zet meer uit dan het andere.', 'Ze zitten vast en kunnen niet schuiven. Dus buigt de strip krom.', 'In de automaat maakt de kromme strip een veer los. Het contact gaat open.'],
  teken(p, k) {
    const b = op([0, 8, 52, 52], k), punt = (d, u) => [40 + 200 * u - d * .012 * b * u, 90 + d - b * u * u], rij = d => Array.from({ length: 13 }, (_, i) => punt(d, i / 12)); let s = vlak(22, 66, 20, 56, VAK, 2) + pad(rij(5), HEET, 10) + pad(rij(-5), KOUD, 10);
    s += tekst(56, 60, 'zet weinig uit', { a: 'start', s: 14, b: 1, k: VAK }) + tekst(56, 128, 'zet veel uit', { a: 'start', s: 14, b: 1, k: HEET });
    if (k(1) > .1) s += [90, 130, 170].map((x, i) => vlam(x, 178, .85 + .08 * Math.sin(p * 20 + i))).join('');
    const o = k(3); s += lijn(262, 46, 262, 134, INKT, 5) + rond(262, 134, 5, INKT) + draai(38 * o, 262, 134, lijn(262, 134, 334, 134, INKT, 6)) + rond(340, 134, 6, TWEE) + lijn(340, 140, 340, 170, INKT, 4) + lijn(262, 134, 262, 170, INKT, 4) + tekst(301, 192, o > .5 ? 'open' : 'dicht', { b: 1, k: o > .5 ? FOUT : GOED });
    return s;
  }
});

export const magneet = maak({
  duur: 16000, hoogte: 200, naam: 'Een spoel om een ijzeren staaf. Bij een grote stroom wordt de spoel een sterke magneet en trekt hij de staaf naar binnen.',
  teksten: ['Een draad is om een buis gewikkeld. Er loopt een gewone stroom door.', 'De spoel is dan een zwakke magneet. De ijzeren staaf blijft op zijn plek.', 'Bij een grote foutstroom wordt de magneet opeens heel sterk.', 'De staaf schiet verder in de spoel en duwt het contact open. Dat gaat veel sneller dan opwarmen.'],
  teken(p, k) {
    const g = k(2), x = 60 * k(3); let s = vlak(128 + x, 86, 118, 8, '#fff', 2, INKT, 2.5) + vlak(4 + x, 78, 126, 24, '#aab4c0', 3, INKT, 3) + tekst(300, 26, 'contact', { b: 1 });
    s += Array.from({ length: 8 }, (_, i) => `<ellipse cx="${66 + i * 15}" cy="90" rx="9" ry="30" fill="none" stroke="#b86a2b" stroke-width="5"/>`).join('') + lijn(58, 118, 58, 160, '#b86a2b', 5) + lijn(172, 118, 172, 160, '#b86a2b', 5) + stroom([[58, 160], [58, 120], [172, 120], [172, 160]], g > .5 ? 14 : 5, p * (g > .5 ? 2.4 : .8), g > .5 ? HEET : TWEE, g > .5 ? 6 : 4);
    s += schijn(op([0, .35, 1, 1], k), `<path d="M40 60Q116 ${f1(36 - 20 * g)} 192 60M40 120Q116 ${f1(140 + 4 * g)} 192 120" fill="none" stroke="${KOUD}" stroke-width="${f1(1.5 + 3 * g)}" stroke-dasharray="7 6"/>`);
    s += draai(34 * k(3), 312, 152, lijn(312, 152, 312, 44, INKT, 6)) + rond(312, 152, 6, INKT) + rond(312, 40, 6, k(3) < .5 ? TWEE : '#fff');
    return s + tekst(115, 188, g > .5 ? 'grote foutstroom' : 'gewone stroom', { b: 1, k: g > .5 ? FOUT : INKT }) + tekst(286, 188, k(3) > .5 ? 'open' : 'dicht', { b: 1, k: k(3) > .5 ? FOUT : GOED });
  }
});

export const versmalling = maak({
  duur: 16000, hoogte: 200, naam: 'Stroom gaat door een brede strip met een smal stuk. In het smalle stuk wordt het zo heet dat het smelt.',
  teksten: ['Een zekering heeft een metalen strip met een smal stuk in het midden.', 'Alle stroom moet door dat smalle stuk. Daar is het dringen, dus daar wordt het heet.', 'Bij een veel te grote stroom wordt het smalle stuk gloeiend heet.', 'Het smelt door. De stroom stopt, voordat de leidingen in huis te heet worden.'],
  teken(p, k) {
    const h = op([0, .35, 1, 1], k), w = k(3), kl = `rgb(${Math.round(184 + 40 * h)},${Math.round(192 - 100 * h)},${Math.round(202 - 150 * h)})`; let s = vlak(16, 40, 328, 100, '#f3ead6', 8, INKT, 3) + `<path d="M16 64H120L150 84H210L240 64H344V116H240L210 96H150L120 116H16Z" fill="#b8c0ca" stroke="${INKT}" stroke-width="2.5"/>` + vlak(150, 84, 60, 12, kl, 0, INKT, 1.5);
    if (w < .5) for (let i = 0; i < 18; i++) { const u = (i * .618 + p * (.5 + h)) % 1, x = 20 + u * 320, half = x < 120 || x > 240 ? 20 : x > 150 && x < 210 ? 3 : 3 + 17 * (x < 150 ? (150 - x) / 30 : (x - 210) / 30); s += rond(x, 90 + ((i * 5) % 7 - 3) / 3 * half, 4, TWEE, INKT, 1); }
    else s += vlak(156, 78, 48, 24, '#f3ead6', 0, '#f3ead6', 0) + rond(152, 90, 6, HEET) + rond(208, 90, 6, HEET);
    if (h > .7 && w < .5) s += rond(180, 90, 16, 'none', HEET, 3) + rond(180, 90, 23, 'none', TWEE, 2.5);
    return s + tekst(180, 28, w > .5 ? 'doorgesmolten' : h > .7 ? 'gloeiend heet' : h > .2 ? 'warm' : 'smal stuk', { b: 1, k: h > .7 ? FOUT : INKT }) + tekst(180, 170, w > .5 ? 'geen stroom meer' : 'stroom', { b: 1 }) + (w < .5 ? pijl(214, 165, 44, 0, DONKER, 4) : '');
  }
});

export const tellen = maak({
  duur: 16000, hoogte: 206, naam: 'Een teller boven de deur telt hoeveel leerlingen er naar buiten en naar binnen gaan. Zijn het er evenveel, dan is alles in orde.',
  teksten: ['Een klas gaat naar buiten. Boven de deur hangt een teller.', 'Er gaan 4 leerlingen door de deur naar buiten.', 'Na de pauze komen er 4 door dezelfde deur terug.', '4 eruit en 4 erin: het verschil is 0. Er is niemand kwijt, dus de deur blijft open.'],
  teken(p, k) {
    const uit = k(1), t = k(2); let s = vlak(10, 30, 150, 124, '#fbf1e2', 2, INKT, 4) + vlak(156, 92, 10, 58, '#fff', 0, '#fff', 0) + tekst(85, 52, 'klas', { b: 1 }) + tekst(260, 52, 'buiten', { b: 1 }) + lijn(10, 152, 350, 152, VAK, 3);
    for (let i = 0; i < 4; i++) { const a = 30 + i * 32, b = 208 + i * 40; s += popje(a + (b - a) * (uit - t), 151, .52); }
    s += vlak(150, 58, 22, 30, TWEE, 3) + pijl(174, 80, 0, 0, INKT);
    return s + tekst(90, 178, uit > .5 ? 'eruit: 4' : 'eruit: 0', { b: 1 }) + tekst(260, 178, t > .5 ? 'terug: 4' : 'terug: 0', { b: 1 }) + schijn(k(3), tekst(180, 200, 'verschil: 0', { b: 1, k: GOED }));
  }
});

export const watermeters = maak({
  duur: 16000, hoogte: 206, naam: 'Een watermeter in de heenleiding en een in de terugleiding. Bij een lek wijst de tweede minder aan.',
  teksten: ['Water gaat heen en terug door een kring. In beide leidingen zit een meter.', 'Heen 4 liter, terug 4 liter. Er is geen lek.', 'Nu lekt er water weg voordat het bij de tweede meter is. Die wijst minder aan.', 'Het verschil verraadt het lek, ook als je het lek zelf niet ziet.'],
  teken(p, k) {
    const l = k(2), kring = [[20, 56], [320, 56], [320, 140], [20, 140]]; let s = pad(kring, INKT, 18) + pad(kring, WATER, 12) + stroom(kring, 16, p * .8, '#fff', 3.5) + vlak(300, 78, 40, 40, ZACHT, 4) + tekst(320, 104, 'lamp', { s: 14, b: 1 });
    const meter = (x, y, w) => rond(x, y, 27, '#fff', INKT, 4) + tekst(x, y + 6, w, { b: 1, s: 17 }); s += meter(100, 56, '4,0') + meter(100, 140, l > .5 ? '3,9' : '4,0') + tekst(160, 32, 'heen (fase)', { a: 'start', b: 1 }) + tekst(160, 172, 'terug (nul)', { a: 'start', b: 1 });
    s += schijn(l, vlak(270, 142, 12, 12, WATER, 0, WATER, 0) + stroom([[276, 150], [276, 200]], 4, p * 2, KOUD, 5) + tekst(292, 196, 'lek', { a: 'start', b: 1, k: FOUT }));
    return s + (k(1) > .5 && l < .5 ? tekst(200, 104, 'verschil 0', { b: 1, k: GOED }) : '') + schijn(k(3), tekst(200, 104, 'verschil 0,1: lek!', { b: 1, k: FOUT }));
  }
});

/** Lekstroom in mA bij 230 V en foutweerstand r in ohm. */
export const lek = r => 230 / r * 1000;
export const slang = maak({
  duur: 16000, hoogte: 200, naam: 'Een tuinslang wordt steeds verder dichtgeknepen. Er komt steeds minder water door.',
  teksten: ['Een slang is een beetje dichtgeknepen. Er lekt nog flink wat door.', '4600 Ω geeft 50 mA. Dat is meer dan 30 mA, dus de aardlek schakelt uit.', 'Knijp de slang verder dicht. De weerstand wordt groter en de stroom kleiner.', '15.000 Ω geeft ongeveer 15 mA. Dat is onder de 30 mA, dus de aardlek schakelt niet uit.'],
  teken(p, k) {
    const d = 13 - 9 * k(2), g = p > 1.5; let s = `<path d="M10 48H130Q180 48 180 ${f1(66 - d)}Q180 48 230 48H300V84H230Q180 84 180 ${f1(66 + d)}Q180 84 130 84H10Z" fill="${WATER}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>` + vlak(164, 6, 32, Math.max(0, 54 - d), VAK, 4) + vlak(164, 72 + d, 32, 54 - d, VAK, 4);
    s += stroom([[304, 66], [330, 72], [344, 124]], g ? 3 : 7, p * (g ? 1 : 2), KOUD, g ? 3.5 : 6) + pijl(20, 66, 70, 0, '#fff', 4);
    const mA = Math.round(p) === 1 ? 50 : 15, X = v => 40 + v * 4.6; return s + schijn(Math.max(k(1) * (1 - k(2)), k(3)), lijn(40, 160, 310, 160, INKT, 3) + lijn(X(30), 144, X(30), 170, FOUT, 4) + tekst(X(30), 190, '30 mA', { b: 1, k: FOUT }) + rond(X(mA), 160, 9, TWEE) + tekst(X(mA), 146, `${mA} mA`, { b: 1 }));
  }
});

const bak = (y, dicht) => water(70, y, 170, 150 - y) + pad([[70, 40], [70, 150], [240, 150], [240, 88]], INKT, 5) + pad([[240, 70], [240, 40]], INKT, 5) + (dicht ? lijn(240, 66, 240, 92, FOUT, 8) : '') + pad([[242, 72], [290, 72], [290, 196]], INKT, 3) + pad([[242, 88], [274, 88], [274, 196]], INKT, 3);
export const overloopgat = maak({
  duur: 16000, hoogte: 206, naam: 'Een wastafel met een overloopgat. Normaal is het droog. Loopt het water te hoog, dan gaat het daardoor veilig weg.',
  teksten: ['Een wastafel heeft bovenin een overloopgat. Er loopt nu niets door.', 'De kraan blijft lopen en de stop zit erin. Het water stijgt.', 'Het water loopt weg door het gat. De vloer blijft droog.', 'De PE is dat gat. Bij een fout voert hij de stroom terug naar de bron.'],
  teken(p, k) {
    const y = op([128, 100, 78, 78], k); let s = bak(y) + (k(1) > .2 ? pad([[30, 20], [150, 20], [150, 32]], VAK, 11) + lijn(150, 38, 150, y, WATER, 8) : pad([[30, 20], [150, 20], [150, 32]], VAK, 11));
    if (k(2) > .3) s += stroom([[236, 80], [282, 80], [282, 198]], 8, p * 1.6, KOUD, 5);
    return s + tekst(300, 60, k(3) > .5 ? 'PE' : 'overloop', { b: 1 }) + schijn(k(3), tekst(155, 124, 'metalen kast', { b: 1 }) + tekst(166, 184, 'stroom veilig terug', { b: 1, k: GOED }));
  }
});
export const dichtgeplakt = maak({
  duur: 16000, hoogte: 206, naam: 'De overloop is dichtgeplakt. Het water staat tot de rand. Je ziet niets misgaan tot er iets tegenaan komt.',
  teksten: ['Iemand heeft de overloop dichtgeplakt. Dat zie je niet aan de buitenkant.', 'Het water stijgt tot de rand. Er loopt nog niets weg.', 'Een meter in de afvoer ziet dus ook niets. Alles lijkt in orde.', 'Zo is een kast zonder PE bij een fout. Er staat spanning op, maar er loopt nog geen stroom.'],
  teken(p, k) {
    const y = op([110, 46, 46, 46], k), m = k(3); let s = bak(y, true) + (p < 1 ? pad([[30, 20], [150, 20], [150, 32]], VAK, 11) + lijn(150, 38, 150, y, WATER, 8) : pad([[30, 20], [150, 20], [150, 32]], VAK, 11));
    s += rond(282, 146, 25, '#fff', INKT, 4) + tekst(282, 152, '0', { b: 1, s: 18 });
    return s + tekst(306, 60, m > .5 ? 'PE stuk' : 'dicht', { b: 1, k: FOUT }) + schijn(m, tekst(155, 104, 'kast op 230 V', { b: 1 }) + tekst(150, 184, 'geen stroom, wel gevaar', { b: 1, k: FOUT }));
  }
});

export const boom = maak({
  duur: 16000, hoogte: 210, naam: 'Een boom met een stam en drie takken. Zaag je een tak af, dan leven de andere takken door. Zaag je de stam door, dan valt alles uit.',
  teksten: ['De stroom in huis lijkt op een boom. De stam is de hoofdleiding, de takken zijn de groepen.', 'Er is een fout in één tak.', 'Alleen die tak gaat eraf. De andere kamers houden licht.', 'Gaat de stam eraf, dan zit het hele huis in het donker. Dat wil je voorkomen.'],
  teken(p, k) {
    const t = k(2), st = k(3), X = [70, 180, 290]; let s = lijn(180, 204, 180, 168, INKT, 14) + (st < .5 ? lijn(180, 170, 180, 130, INKT, 14) : lijn(168, 164, 192, 146, FOUT, 5)) + lijn(70, 128, 290, 128, INKT, 10);
    X.forEach((x, i) => { const f = i === 2, uit = st > .5 || (f && t > .5); s += (f && t > .5 && st < .5 ? lijn(x, 128, x, 112, INKT, 8) + lijn(x - 11, 106, x + 11, 92, FOUT, 5) + lijn(x, 84, x, 76, INKT, 8) : lijn(x, 128, x, 76, INKT, 8)) + lamp(x, 48, uit ? 0 : 1, 19); if (f && k(1) > .3 && st < .5) s += bliksem(x + 36, 60, 1); });
    return s + tekst(140, 194, 'hoofdautomaat', { a: 'end', b: 1 }) + tekst(56, 102, 'groep', { a: 'end', b: 1 }) + schijn(st, tekst(216, 162, 'alles uit', { a: 'start', b: 1, k: FOUT })) + (t > .5 && st < .5 ? tekst(216, 162, 'alleen deze groep uit', { a: 'start', s: 14, b: 1, k: GOED }) : '');
  }
});

export const hardlopen = maak({
  duur: 16000, hoogte: 206, naam: 'Twee automaten lopen een wedstrijd. Wie het eerst bij de finish is, schakelt uit.',
  teksten: ['Bij een fout starten beide automaten tegelijk. Wie het eerst opent, stopt de stroom.', 'Goed gekozen: de groepsautomaat is sneller. Alleen die groep gaat uit.', 'Nu nemen we een te snelle hoofdautomaat. Ze starten opnieuw.', 'De hoofdautomaat wint. Alle groepen gaan uit, ook de gezonde.'],
  teken(p, k) {
    const a = p < 1.5 ? k(1) : 0, g = p < 1.5 ? 210 * a : 130 * k(3), h = p < 1.5 ? 120 * a : 210 * k(3); let s = [58, 140].map(y => lijn(14, y, 340, y, VAK, 3)).join('') + Array.from({ length: 14 }, (_, i) => vlak(306 + (i % 2) * 8, 18 + Math.floor(i / 2) * 19, 8, 19, (i + Math.floor(i / 2)) % 2 ? INKT : '#fff', 0, INKT, .5)).join('');
    s += popje(80 + g, 57, .5) + popje(80 + h, 139, .5) + tekst(14, 78, 'groepsautomaat', { a: 'start', b: 1 }) + tekst(14, 160, 'hoofdautomaat', { a: 'start', b: 1 });
    return s + (p > .5 && p < 1.5 ? tekst(180, 194, 'groep wint: rest houdt stroom', { b: 1, k: GOED }) : '') + schijn(k(3), tekst(180, 194, 'hoofd wint: alles uit', { b: 1, k: FOUT }));
  }
});

registreer({
  'geb-bimetaal': bimetaal, 'geb-magneet': magneet, 'geb-versmalling': versmalling, 'geb-tellen': tellen, 'geb-watermeters': watermeters,
  'geb-slang': slang, 'geb-overloopgat': overloopgat, 'geb-dichtgeplakt': dichtgeplakt, 'geb-boom': boom, 'geb-hardlopen': hardlopen
});
