/* Korte animaties bij de hulpknoppen van het lab Regeltechniek (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, mens, maak, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, veer, auto, wiel, assen, grafiek, vat } from '../mechanismenlab/animatiedelen.js';

export const trui = maak({
  duur: 18000, hoogte: 206, naam: 'Iemand trekt een trui aan als het koud is en doet hem weer uit als het warm is.',
  teksten: ['Jij wilt het niet koud en niet warm hebben. Dat is je doel.', 'Je huid meet: het is te koud. Je hersenen vergelijken dat met je doel. Je trekt een trui aan.', 'Nu meet je huid: te warm. Je doet de trui weer uit.', 'Meten, vergelijken, iets doen, en dan opnieuw. Een thermostaat doet hetzelfde met de kachel.'],
  teken(p, k) {
    const t = op([.5, .22, .82, .5], k), aan = k(1) - k(2); let s = lijn(10, 198, 350, 198, INKT, 4) + zet(120, 196, `<g transform="scale(1.6)">${mens(0, 0)}</g>` + schijn(aan, vlak(-24, -126, 48, 72, HEET, 14) + lijn(-22, -112, -42, -72, HEET, 15) + lijn(22, -112, 42, -72, HEET, 15) + lijn(-24, -62, 24, -62, '#8c2f14', 3)));
    s += thermometer(236, 160, t, '', 116) + lijn(222, 98, 252, 98, GOED, 4) + tekst(260, 103, 'doel', { a: 'start', b: 1, k: GOED }) + tekst(294, 156, ['', 'te koud', 'te warm', 'goed'][Math.round(p)], { b: 1, s: 17, k: [INKT, '#146481', '#8c2f14', GOED][Math.round(p)] }); return s;
  }
});

/** Pakken melk op voorraad: halen bij 1, stoppen bij 4. */
export const MELK = [4, 1, 4, 2];
export const melk = maak({
  duur: 20000, hoogte: 204, naam: 'Pakken melk in een koelkast. Pas als er nog één is, haal je er weer bij, tot het er vier zijn.',
  teksten: ['Er staan 4 pakken melk in de koelkast. Je haalt nog niets.', 'De voorraad zakt. Pas bij 1 pak ga je naar de winkel.', 'Je vult aan tot 4. Dan stop je met kopen.', 'Tussen 1 en 4 doe je niets. Zonder die ruimte zou je na elk glas naar de winkel moeten.'],
  teken(p, k) {
    const n = op(MELK, k); let s = vlak(26, 14, 176, 180, '#fff', 8, INKT, 4) + lijn(32, 150, 196, 150, VAK, 4); for (let i = 0; i < 4; i++) s += schijn(klem(n - i), vlak(40 + i * 38, 86, 30, 62, WATER, 2) + pad([[40 + i * 38, 86], [55 + i * 38, 68], [70 + i * 38, 86]], INKT, 2, '#fff', true));
    const Y = q => 176 - q * 32; s += lijn(250, 184, 250, 28, INKT, 3) + [1, 4].map(q => lijn(244, Y(q), 340, Y(q), q === 1 ? GOED : FOUT, 2.5, ' stroke-dasharray="6 5"')).join('') + tekst(342, Y(4) - 8, 'stop', { a: 'end', b: 1, k: FOUT }) + tekst(342, Y(1) + 20, 'haal bij', { a: 'end', b: 1, k: GOED }) + rond(250, Y(n), 9, HEET);
    const h = p > 1.4 && p < 2.05; return s + (h ? pijl(290, Y(1.6), 0, -46, GOED, 6) : p > .3 && p < 1.4 || p > 2.3 ? pijl(290, Y(3), 0, 40, VAK, 6) : '') + tekst(114, 180, `${Math.round(n)}`, { b: 1, s: 20 });
  }
});

export const ogen = maak({
  duur: 16000, hoogte: 206, naam: 'Van bovenaf: iemand loopt met de ogen dicht en raakt van het pad. Met de ogen open stuurt de persoon steeds bij.',
  teksten: ['Je wilt over een smal pad naar de boom lopen. Eerst met je ogen dicht.', 'Je loopt recht vooruit. Een windvlaag duwt je opzij en je merkt het niet.', 'Nu met je ogen open. Dezelfde windvlaag duwt je weer opzij.', 'Maar je ziet het en stuurt bij. Dat kijken is de sensor: hij sluit de kring.'],
  teken(p, k) {
    const baan = (y, u, open) => { const w = u < .4 ? 0 : 34 * (1 - Math.exp(-(u - .4) * 8)) * (open ? Math.exp(-klem(u - .5) * 9) : 1 + (u - .4) * .7); return [22 + 270 * u, y + w]; };
    let s = ''; const U = [klem(p / 1.3), klem((p - 1.4) / 1.5)]; [52, 152].forEach((y, i) => { s += vlak(6, y - 18, 348, 36, '#efe3c8', 0, '#efe3c8', 0) + lijn(6, y - 18, 354, y - 18, GROEN, 5) + lijn(6, y + 18, 354, y + 18, GROEN, 5) + rond(330, y, 17, GROEN) + rond(330, y, 5, DONKER);
      const pt = []; for (let j = 0; j <= 40; j++) { const u = j / 40; if (u > U[i]) break; pt.push(baan(y, u, i)); } if (pt.length > 1) s += pad(pt, i ? GOED : FOUT, 4); const q = baan(y, U[i], i); s += `<ellipse cx="${f1(q[0])}" cy="${f1(q[1])}" rx="8" ry="14" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + rond(q[0], q[1], 7.5, DONKER);
      if (i ? p > 1.5 : 1) s += [0, 1, 2].map(j => pijl(120 + j * 14, y - 40 + (i ? 4 : 2), 0, 16, KOUD, 4)).join(''); s += tekst(12, y - 24, i ? 'ogen open' : 'ogen dicht', { a: 'start', b: 1 }); }); return s;
  }
});

/** Hoe hard je trapt bij een gat van `gat` meter: recht evenredig. */
export const trap = gat => gat * 20;
export const inhalen = maak({
  duur: 18000, hoogte: 200, naam: 'Een fietser wil naast een vriend rijden. Hoe groter het gat, hoe harder de fietser trapt.',
  teksten: ['Je wilt naast je vriend fietsen, maar je ligt 4 meter achter. Je trapt flink hard.', 'Het gat is nog 2 meter. De helft van het gat, dus ook de helft van de kracht.', 'Nog 1 meter. Je trapt nu nog maar rustig bij.', 'De actie past zich steeds aan het gat aan. Dat is proportioneel. Kp is hoe fel jij reageert.'],
  teken(p, k) {
    const g = op([4, 2, 1, 1], k), xv = 290, xj = xv - 44 * g - 22, fiets = (x, k2) => wiel(x - 20, 104, 14, p * 700, '#fff', 3) + wiel(x + 20, 104, 14, p * 700, '#fff', 3) + pad([[x - 20, 104], [x - 2, 104], [x + 14, 82], [x - 8, 82], [x - 20, 104]], VAK, 3.5) + pad([[x + 20, 104], [x + 12, 74]], VAK, 3.5) + lijn(x - 8, 74, x + 3, 54, k2, 11) + lijn(x + 2, 58, x + 14, 73, INKT, 4) + pad([[x - 8, 76], [x + 5, 86], [x - 1, 104]], INKT, 5) + rond(x + 7, 44, 8, HUID);
    let s = lijn(6, 119, 354, 119, INKT, 4) + fiets(xv, GROEN) + fiets(xj, HEET) + lijn(xj, 26, xv, 26, DONKER, 2) + lijn(xj, 20, xj, 32, DONKER, 2) + lijn(xv, 20, xv, 32, DONKER, 2) + tekst((xj + xv) / 2, 17, `${komma(g, 1)} m`, { b: 1, k: DONKER });
    return s + tekst(94, 170, 'trappen', { a: 'end', b: 1 }) + vlak(104, 154, 220, 22, '#fff', 3) + vlak(104, 154, 2.2 * trap(g), 22, HEET, 3) + tekst(336, 196, `${Math.round(trap(g))}%`, { a: 'end', b: 1 });
  }
});

/** Uitrekking van een veer bij n blokjes: zonder uitrekking geen kracht. */
export const uitrek = n => n * 22;
export const weegveer = maak({
  duur: 18000, hoogte: 214, naam: 'Een blok hangt aan een veer. De veer moet uitgerekt blijven om het blok te kunnen dragen.',
  teksten: ['Een veer hangt precies tot de streep. Dat is het doel.', 'Je hangt er een blok aan. De veer rekt uit en trekt steeds harder terug.', 'Hij stopt onder de streep. Zou hij helemaal terugveren, dan trok hij niet meer.', 'Zo blijft P ook iets onder het doel hangen. Een stuggere veer zakt minder ver door, maar nooit nul.'],
  teken(p, k) {
    const v = op([0, 1, 1, 1], k), st = k(3), y0 = 84, y = y0 + uitrek(2) * v * (1 - .5 * st) + 5 * Math.sin(p * 26) * klem(1.8 - p) * (v > .1 ? 1 : 0); let s = vlak(60, 8, 200, 12, VAK, 2) + veer(130, 20, y, 30, 8, INKT, 3 + 2 * st) + lijn(112, y, 148, y, INKT, 5) + lijn(60, y0, 330, y0, GOED, 2.5, ' stroke-dasharray="7 5"') + tekst(330, y0 - 9, 'doel', { a: 'end', b: 1, k: GOED });
    s += schijn(v, vlak(106, y + 6, 48, 44, HEET, 3) + tekst(130, y + 33, 'last', { b: 1 })); if (v > .5) s += lijn(200, y0, 200, y, FOUT, 4) + lijn(192, y0, 208, y0, FOUT, 4) + lijn(192, y, 208, y, FOUT, 4) + schijn(k(2), tekst(214, (y0 + y) / 2 + 6, 'blijvende afwijking', { a: 'start', s: 14, b: 1, k: FOUT })); return s + schijn(st, tekst(130, 208, 'stuggere veer', { b: 1 }));
  }
});

export const druppel = maak({
  duur: 18000, hoogte: 206, naam: 'Een kraan druppelt in een maatbeker. Elke druppel is klein, maar na lange tijd zit de beker vol.',
  teksten: ['Een kraan druppelt. Eén druppel lijkt niets.', 'Maar elke druppel telt mee. Na een uur staat er al een laagje.', 'Na een nacht zit de beker vol. Klein maal lang is veel.', 'Zo telt I een kleine afwijking steeds op. Hoe langer ze duurt, hoe meer de regelaar bijstuurt.'],
  teken(p, k) {
    const u = op([.03, .36, .92, .92], k), y = 186; let s = pad([[40, 30], [128, 30], [128, 46]], VAK, 14) + vlak(72, 12, 26, 10, VAK, 3) + lijn(85, 20, 85, 30, VAK, 6) + vat(84, y, 88, 108, u) + [1, 2, 3].map(i => lijn(172, y - i * 27, 160, y - i * 27, INKT, 2)).join('');
    if (p < 2.5) s += [0, 1].map(i => { const v = (p * 5 + i / 2) % 1; return `<path d="M128 ${f1(54 + v * (124 - 108 * u))}q-6 9 0 13q6 -4 0 -13z" fill="${KOUD}" stroke="${INKT}" stroke-width="1.5"/>`; }).join('');
    s += tekst(250, 44, 'afwijking', { b: 1 }) + vlak(205, 54, 90, 12, '#fff', 2) + vlak(205, 54, 10, 12, FOUT, 2) + tekst(250, 104, 'opgeteld (I)', { b: 1 }) + vlak(205, 114, 90, 12, '#fff', 2) + vlak(205, 114, 90 * u, 12, GOED, 2) + tekst(250, 170, ['', '1 uur', '1 nacht', ''][Math.round(p)], { b: 1, s: 18, k: DONKER }); return s;
  }
});

export const klemdeur = maak({
  duur: 16000, hoogte: 206, naam: 'Iemand duwt steeds harder tegen een klemmende deur. Schiet die open, dan valt de persoon naar binnen.',
  teksten: ['Een deur klemt. Je duwt ertegen, maar er gebeurt niets.', 'Je duwt steeds harder, met je hele gewicht. De deur zit al vast, dus het helpt niet.', 'Dan schiet hij los. Je kunt niet op tijd stoppen en vliegt naar binnen.', 'Een I-actie die blijft optellen terwijl de klep al helemaal open staat, doet dit ook. Anti-windup stopt het tellen.'],
  teken(p, k) {
    const a = op([6, 24, 58, 58], k), x = op([92, 92, 200, 200], k), d = 76 * k(2); let s = lijn(6, 190, 354, 190, INKT, 4) + vlak(166, 26, 12, 164, HOUT, 1) + vlak(154, 14, 190, 12, VAK, 1); const b = 84 * Math.sin(d * Math.PI / 180);
    s += `<path d="M178 28L${f1(178 + b)} ${f1(28 + b * .2)}V${f1(190 + b * .1)}L178 188Z" fill="#e8c998" stroke="${INKT}" stroke-width="3"/>` + zet(x, 188, draai(a, 0, 0, `<g transform="scale(1.15)">` + mens(0, 0, lijn(6, -64, 42, -62, INKT, 7) + lijn(6, -56, 42, -54, INKT, 7)) + '</g>'));
    const f = op([.35, 1, 1, .4], k); return s + tekst(30, 30, 'duwen', { a: 'start', b: 1 }) + vlak(30, 38, 100, 14, '#fff', 2) + vlak(30, 38, 100 * f, 14, HEET, 2) + (Math.round(p) === 1 ? tekst(246, 90, 'zit vast', { b: 1, k: FOUT }) : '');
  }
});

export const muurrijden = maak({
  duur: 18000, hoogte: 210, naam: 'Twee auto’s zijn even ver van een muur. De ene rijdt langzaam, de andere hard. De harde moet nu al remmen.',
  teksten: ['Twee auto’s zijn allebei nog 10 meter van een muur. Het gat is dus gelijk.', 'Maar de ene rolt langzaam en de andere nadert hard.', 'Alleen kijken naar het gat is niet genoeg. De snelle auto moet nu al remmen, de langzame nog niet.', 'Daar zorgt D voor: die kijkt hoe snel het gat verandert en remt op tijd af.'],
  teken(p, k) {
    const u = klem((p - .5) / 2.5), v = [38 * u, 112 * (1 - (1 - u) ** 2.4)]; let s = vlak(326, 12, 22, 186, '#c98566', 0) + [0, 1, 2, 3, 4, 5].map(i => lijn(326, 40 + i * 28, 348, 40 + i * 28, INKT, 2)).join('');
    [92, 184].forEach((y, i) => { const x = 104 + v[i]; s += lijn(6, y, 326, y, INKT, 3) + auto(x, y, x * 5, i ? HEET : VAK, .8) + schijn(k(1), pijl(x + 46, y - 26, i ? 76 * (1 - .75 * k(3)) : 20, 0, DONKER, 5)) + tekst(12, y - 54, i ? 'snel' : 'langzaam', { a: 'start', b: 1 }); if (i) s += schijn(k(2), rond(x - 42, y - 22, 7, FOUT) + tekst(x + 4, y - 48, 'remmen', { b: 1, k: FOUT })); });
    return s + (p < .6 ? lijn(146, 20, 326, 20, DONKER, 2) + tekst(236, 14, '10 m', { b: 1, k: DONKER }) : '');
  }
});

export const kartel = maak({
  duur: 16000, hoogte: 206, naam: 'Een rustige lijn en een lijn met kleine karteltjes. De karteltjes zijn laag, maar heel steil.',
  teksten: ['Een meting loopt rustig omhoog. De lijn is overal even steil.', 'Dezelfde meting met ruis. De karteltjes zijn maar klein.', 'Kijk er met een loep naar: elk karteltje is heel steil, omhoog en weer omlaag.', 'D reageert op steilheid. Kleine ruis geeft dus grote, wilde schokken in de D-lijn.'],
  teken(p, k) {
    const r = k(1), f = x => 130 - x * .2 + r * 5 * (Math.sin(x * .9) + Math.sin(x * 1.7 + 1)) * .7, P = []; for (let x = 0; x <= 190; x += 2) P.push([30 + x, f(x)]); let s = assen(30, 176, 200, 150, 'tijd', 'meting') + pad(P, VAK, 3);
    s += schijn(k(2) - k(3), rond(290, 84, 56, '#fff', INKT, 5) + lijn(250, 124, 226, 150, INKT, 9) + pad([[246, 96], [262, 58], [278, 108], [294, 54], [312, 106], [332, 66]], VAK, 4) + pijl(250, 88, 10, -28, FOUT, 5) + pijl(300, 66, 11, 32, FOUT, 5)); if (k(3) > .02) { const Q = []; for (let x = 0; x <= 100; x += 2) Q.push([246 + x, 100 + 34 * Math.sin(x * .9) * Math.cos(x * .31)]); s += schijn(k(3), tekst(296, 40, 'D', { b: 1, s: 18, k: FOUT }) + lijn(246, 100, 348, 100, INKT, 2) + pad(Q, FOUT, 2.5)); }
    return s;
  }
});

export const lekemmer = maak({
  duur: 18000, hoogte: 214, naam: 'Een emmer met een gat onder een kraan. Hoe hoger het water, hoe harder het gat lekt, tot het in evenwicht is.',
  teksten: ['Een emmer met een gaatje staat onder een kraan. Er komt meer in dan eruit gaat.', 'Het water stijgt. Daardoor spuit het gaatje harder. Het stijgen gaat steeds langzamer.', 'Nu loopt er evenveel weg als erbij komt. Het peil blijft staan.', 'Een verwarmde kamer doet dat ook: warmer binnen betekent meer verlies, tot het gelijk is.'],
  teken(p, k) {
    const u = op([.16, .52, .72, .72], k), L = 14 + 60 * u, y = 188, h = 116 * u; let s = pad([[84, 18], [146, 18], [146, 30]], VAK, 13) + vlak(141, 36, 10, y - h - 36, KOUD, 0, KOUD, 0) + pad([[90 - h * .1, y - h], [90, y], [202, y], [202 + h * .1, y - h]], WATER, 1, WATER, true) + pad([[78, 66], [90, y], [202, y], [214, 66]], INKT, 4);
    s += rond(203, y - 12, 4, '#fff') + `<path d="M205 ${y - 12}Q${f1(205 + L * .8)} ${y - 14} ${f1(205 + L)} ${y + 20}" fill="none" stroke="${KOUD}" stroke-width="${f1(3 + 4 * u)}"/>`; s += tekst(166, 24, 'erbij', { a: 'start', b: 1 }) + pijl(170, 38, 44, 0, GOED, 7) + tekst(244, 138, 'eraf', { a: 'start', b: 1 }) + pijl(244, 152, 8 + 50 * u, 0, FOUT, 7);
    return s + schijn(k(2), tekst(290, 78, 'evenwicht', { b: 1, s: 17, k: GOED }));
  }
});

export const kraantijd = maak({
  duur: 18000, hoogte: 206, naam: 'Iemand draait de warme kraan open. Het warme water moet eerst door de lange leiding.',
  teksten: ['Je draait de warme kraan open. Uit de douche komt nog koud water.', 'Het warme water is onderweg door de leiding. Jij merkt nog niets. Dat wachten heet dode tijd.', 'Nu komt het aan. De douche wordt warm.', 'Wie te ongeduldig verder draait, staat straks te heet. Een regelaar heeft daar ook last van.'],
  teken(p, k) {
    const L = [[34, 180], [220, 180], [220, 34], [286, 34], [286, 50]], l = 186 + 146 + 66 + 16, u = klem(p / 1.65); let s = pad(L, INKT, 18) + pad(L, KOUD, 12), rest = u * l, P = [L[0]]; for (let i = 1; i < L.length && rest > 0; i++) { const d = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]), q = Math.min(1, rest / d); P.push([L[i - 1][0] + (L[i][0] - L[i - 1][0]) * q, L[i - 1][1] + (L[i][1] - L[i - 1][1]) * q]); rest -= d; }
    if (P.length > 1) s += pad(P, HEET, 12); const w = u >= 1; s += vlak(264, 50, 44, 12, VAK, 3); for (let i = 0; i < 15; i++) { const v = (p * 4 + i * .37) % 1; s += rond(270 + (i % 5) * 8, 68 + v * 110, 2.6, w ? HEET : KOUD, w ? HEET : KOUD, 0); }
    s += rond(34, 180, 16, HEET, INKT, 3) + draai(90 * klem(p * 2), 34, 180, lijn(22, 180, 46, 180, INKT, 5)) + tekst(34, 154, 'kraan', { b: 1 }) + tekst(118, 130, w ? '' : 'warm water onderweg', { b: 1 }); return s + tekst(286, 200, w ? 'warm' : 'nog koud', { b: 1, k: w ? '#8c2f14' : '#146481' }) + schijn(k(1) - k(2), tekst(120, 60, 'dode tijd', { b: 1, s: 18, k: DONKER }));
  }
});

/** Wat er na n tijdconstanten nog over is (deel van 1). */
export const over = n => Math.exp(-n);
export const theetijd = maak({
  duur: 18000, hoogte: 214, naam: 'Hete thee koelt af. In elke tijdconstante gaat hetzelfde deel van het verschil met de kamer weg.',
  teksten: ['Verse thee is 80 graden warmer dan de kamer.', 'Na één tijdconstante is 63% van dat verschil weg. Er is nog ongeveer 29 graden over.', 'Na nog een tijdconstante gaat weer 63% weg, maar nu van die 29. Er blijft 11 over.', 'Elke keer hetzelfde deel, niet hetzelfde aantal graden. Daarom gaat het steeds langzamer.'],
  teken(p, k) {
    const n = op([0, 1, 2, 3], k), x0 = 130, b = 62, h = 140, y = 182; let s = assen(x0, y, 210, 158, '', '') + grafiek(x0, y, 200, h, u => over(u * 200 / b), klem(n * b / 200), HEET, 4); [0, 1, 2].forEach(i => { s += schijn(i ? k(i) : 1, lijn(x0 + i * b, y, x0 + i * b, y - h * over(i), VAK, 2, ' stroke-dasharray="5 5"') + tekst(x0 + i * b + (i ? 8 : 10), y - h * over(i) - 6, `${Math.round(80 * over(i))}°`, { a: 'start', b: 1 })); });
    [1, 2, 3].forEach(i => { s += tekst(x0 + i * b, y + 20, `${i}`, { b: 1 }); }); s += tekst(x0 + 30, y + 20, 'keer τ', { s: 14 });
    return s + pad([[26, 112], [32, 170], [78, 170], [84, 112]], INKT, 3.5, '#fff') + pad([[29, 126], [33, 168], [77, 168], [81, 126]], '#dd9f5f', 1, '#dd9f5f', true) + `<path d="M84 122q18 2 16 18t-22 14" fill="none" stroke="${INKT}" stroke-width="4"/>` + schijn(over(n), [0, 1, 2].map(i => `<path d="M${40 + i * 15} 102q-6 -10 0 -18t0 -18" fill="none" stroke="${VAK}" stroke-width="3"/>`).join(''));
  }
});

/** Hoek van een klapdeur: weinig, precies genoeg of veel demping. */
export const deurhoek = (t, z) => z < 1 ? Math.exp(-z * t) * Math.cos(t * Math.sqrt(1 - z * z)) : z > 1 ? (() => { const w = Math.sqrt(z * z - 1), a = -z + w, b = -z - w; return (b * Math.exp(a * t) - a * Math.exp(b * t)) / (b - a); })() : (1 + t) * Math.exp(-t);
export const klapdeur = maak({
  duur: 20000, hoogte: 214, naam: 'Drie klapdeuren van bovenaf worden losgelaten. Eén zwaait door, één sluit vlot, één sluit heel traag.',
  teksten: ['Drie klapdeuren van bovenaf. Je houdt ze alle drie open.', 'Laat ze los. De linker schiet door de deuropening heen en komt weer terug.', 'De middelste gaat vlot dicht, zonder door te schieten. De rechter is nog lang bezig.', 'Links is de demping te klein, rechts te groot. Bij een regelaar stel je dat ook in.'],
  teken(p, k) {
    const t = p < .5 ? 0 : (p - .5) * 5; let s = ''; [[.12, 'weinig'], [1, 'genoeg'], [4, 'veel']].forEach(([z, n], i) => { const x = 26 + i * 114, a = 72 * deurhoek(t, z); s += vlak(x - 16, 98, 16, 14, VAK, 1) + vlak(x + 74, 98, 16, 14, VAK, 1) + draai(a, x, 105, vlak(x, 101, 72, 8, HOUT, 2)) + rond(x, 105, 5, INKT) + `<path d="M${x + 72} 105A72 72 0 0 1 ${f1(x + 72 * Math.cos(1.257))} ${f1(105 + 72 * Math.sin(1.257))}" fill="none" stroke="${ZACHT}" stroke-width="2" stroke-dasharray="4 4"/>` + tekst(x + 37, 24, n, { b: 1 }); if (!i && t > 0 && p < 2.5) s += `<path d="M${x + 72} 105A72 72 0 0 0 ${f1(x + 72 * Math.cos(1))} ${f1(105 - 72 * Math.sin(1) * .9)}" fill="none" stroke="${ZACHT}" stroke-width="2" stroke-dasharray="4 4"/>`; });
    return s + tekst(177, 206, 'demping', { b: 1, s: 17 });
  }
});

/** Bal aan een elastiek: hoe sneller de hand beweegt, hoe kleiner de uitslag en hoe later de bal volgt. */
export const volg = w => ({ A: 1 / Math.sqrt(1 + w * w), fase: Math.atan(w) });
export const slappelijn = maak({
  duur: 24000, hoogte: 210, naam: 'Een hand trekt een slee door het gras heen en weer aan een elastiek. Bij langzaam bewegen gaat de slee mee, bij snel bewegen bijna niet.',
  teksten: ['Je hand trekt aan een elastiek een slee heen en weer door het gras.', 'Beweeg langzaam. De slee gaat net zo ver als je hand, maar een klein beetje later.', 'Beweeg sneller. De slee komt nog maar half zo ver en loopt ver achter.', 'Even vaak heen en weer, maar kleiner en later. Dat zijn de amplitude en de fase in de bodeplot.'],
  teken(p, k) {
    const w = p < 1.5 ? .25 : 1.75, h = p < 1.5 ? p * 7.5 : 11.25 + (p - 1.5) * 22, q = volg(w), aan = klem(p * 4), xh = 176 + 66 * Math.sin(h) * aan, xs = 176 + 66 * q.A * Math.sin(h - q.fase) * aan; let s = ''; [[62, 'hand'], [150, 'slee']].forEach(([y, n], i) => { const A = i ? 66 * q.A : 66; s += lijn(176 - A, y + 34, 176 + A, y + 34, i ? HEET : GOED, 4) + [-1, 1].map(z => lijn(176 + z * A, y + 26, 176 + z * A, y + 42, i ? HEET : GOED, 4)).join('') + tekst(14, y + 6, n, { a: 'start', b: 1 }); });
    s += pad([[xh, 74], [xh + (xs - xh) * .33, 94 + 4], [xh + (xs - xh) * .66, 108], [xs, 130]], KOUD, 4) + rond(xh, 62, 13, HUID) + vlak(xs - 24, 132, 48, 30, HOUT, 3) + lijn(xs - 28, 164, xs + 28, 164, INKT, 5); return s + tekst(346, 26, p < 1.5 ? 'langzaam' : 'snel', { a: 'end', b: 1, s: 17, k: DONKER });
  }
});

export const knipper = maak({
  duur: 18000, hoogte: 206, naam: 'Een bal rolt gelijkmatig door. Op foto’s zie je hem alleen op losse momenten; ertussen blijft de laatste foto staan.',
  teksten: ['Een bal rolt gelijkmatig over tafel. Je maakt er af en toe een foto van.', 'Tussen twee foto’s zie je alleen de laatste foto. De bal is dan al verder.', 'Bij elke nieuwe foto spring je ineens naar de echte plek.', 'Een digitale regelaar werkt ook met zulke foto’s. Neem je er te weinig, dan loopt hij achter.'],
  teken(p, k) {
    const u = p / 3, n = 5, m = Math.floor(u * n + 1e-6) / n, X = v => 34 + 292 * v; let s = lijn(10, 84, 350, 84, INKT, 4) + rond(X(u), 70, 13, HEET) + tekst(14, 28, 'echte bal', { a: 'start', b: 1 }) + lijn(10, 182, 350, 182, INKT, 4) + tekst(14, 118, 'laatste foto', { a: 'start', b: 1 });
    for (let i = 0; i <= n; i++) if (i / n <= u + 1e-6) s += lijn(X(i / n), 178, X(i / n), 188, VAK, 3); const flits = klem(1 - (u - m) * 40); s += vlak(X(m) - 20, 142, 40, 38, flits > .1 ? '#fdeabf' : '#fff', 3) + rond(X(m), 162, 12, KOUD); return s + (X(u) - X(m) > 14 ? lijn(X(m), 100, X(u), 100, FOUT, 3) + tekst((X(m) + X(u)) / 2, 118, 'achter', { b: 1, s: 14, k: FOUT }) : '');
  }
});

/** Afronden op stappen van `q`. */
export const rondaf = (x, q) => Math.round(x / q) * q;
export const treden = maak({
  duur: 16000, hoogte: 206, naam: 'Naast een helling ligt een trap. Op de trap kun je alleen op hele treden staan.',
  teksten: ['Op een helling kun je op elke hoogte staan. Een gewone meting is zo’n helling.', 'Op een trap kun je alleen op hele treden staan. Daartussen is niets.', 'Een digitale meting kiest steeds de dichtstbijzijnde trede. Dat is afronden: kwantisatie.', 'Met kleinere treden lijkt de trap steeds meer op de helling.'],
  teken(p, k) {
    const q = k(3) > .5 ? 1 / 10 : 1 / 4, u = p < 2.5 ? klem(.12 + p * .3) : klem(.5 + (p - 2.5) * .5), X = v => 30 + 300 * v, Y = v => 184 - 140 * v; let s = lijn(10, 184, 350, 184, INKT, 3) + lijn(X(0), Y(0), X(1), Y(1), KOUD, 4), P = [[X(0), Y(0)]]; const n = Math.round(1 / q); for (let i = 0; i < n; i++) { const m = (i + .5) * q; P.push([X(m), Y(i * q)], [X(m), Y((i + 1) * q)]); } P.push([X(1), Y(1)]);
    s += schijn(k(1), pad(P, DONKER, 4)); s += rond(X(u), Y(u), 9, KOUD) + schijn(k(1), rond(X(u), Y(rondaf(u, q)), 9, TWEE)); return s + tekst(40, 34, 'echt', { a: 'start', b: 1, k: '#146481' }) + schijn(k(1), tekst(40, 58, 'afgerond', { a: 'start', b: 1, k: DONKER }));
  }
});

export const proeven = maak({
  duur: 16000, hoogte: 206, naam: 'Een kok proeft soep. Verandert de kok twee dingen tegelijk, dan is niet te zeggen wat er hielp.',
  teksten: ['De soep smaakt nog niet goed. Wat ga je veranderen?', 'Je doet er zout én peper bij. De soep smaakt anders. Maar waardoor?', 'Beter: neem twee gelijke kommen en doe in één kom alleen zout.', 'Nu weet je wat het zout deed. Bij het afstellen van een regelaar werkt dat ook zo.'],
  teken(p, k) {
    const kom = (x, u) => schijn(u, `<path d="M${x - 52} 112Q${x - 46} 176 ${x} 176Q${x + 46} 176 ${x + 52} 112Z" fill="#fff" stroke="${INKT}" stroke-width="3"/><ellipse cx="${x}" cy="112" rx="52" ry="13" fill="${HEET}" stroke="${INKT}" stroke-width="3"/>`), pot = (x, y, t, kl, u) => schijn(u, draai(130, x, y, vlak(x - 13, y - 22, 26, 44, kl, 4) + vlak(x - 10, y - 30, 20, 9, VAK, 2)) + [0, 1, 2].map(i => rond(x - 24 - i * 3, y + 24 + ((p * 5 + i / 3) % 1) * 34, 2.4, kl, INKT, 1)).join('') + tekst(x + 22, y - 24, t, { a: 'start', b: 1 }));
    const a = k(2), een = k(1) - k(2); let s = lijn(10, 184, 350, 184, HOUT, 8) + kom(180, 1 - a) + kom(92, a) + kom(262, a) + pot(178, 50, 'zout', '#fff', een) + pot(236, 50, 'peper', '#4a4a4a', een) + pot(288, 50, 'zout', '#fff', a) + schijn(a, tekst(92, 86, 'niets', { b: 1 })); return s + schijn(een, tekst(306, 110, '?', { b: 1, s: 34, k: FOUT }));
  }
});

registreer({ 'regel-trui': trui, 'regel-melk': melk, 'regel-ogen': ogen, 'regel-inhalen': inhalen, 'regel-weegveer': weegveer, 'regel-druppel': druppel, 'regel-klemdeur': klemdeur, 'regel-muurrijden': muurrijden, 'regel-kartel': kartel, 'regel-lekemmer': lekemmer,
  'regel-kraantijd': kraantijd, 'regel-theetijd': theetijd, 'regel-klapdeur': klapdeur, 'regel-slappelijn': slappelijn, 'regel-knipper': knipper, 'regel-treden': treden, 'regel-proeven': proeven });
