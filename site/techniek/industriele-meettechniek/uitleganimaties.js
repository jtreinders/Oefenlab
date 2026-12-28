/* Korte animaties bij de hulpknoppen van het lab Sensoren en meettechniek (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, maat, mens, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, stroom, vlam, zon, huis, hand, vink, kruis, lamp, klok, wiel } from '../mechanismenlab/animatiedelen.js';

const TAU = Math.PI * 2;

/* ---------- druk ---------- */
export const rietje = maak({
  duur: 16000, hoogte: 206, naam: 'Een doorzichtige slang in een U-vorm met water. Als iemand aan één kant blaast, zakt het water daar en stijgt het aan de andere kant.',
  teksten: ['Een doorzichtige slang hangt in een U. Het water staat links en rechts even hoog.', 'Blaas links in de slang. Daar zakt het water en rechts gaat het omhoog.', 'Blaas harder. Het verschil in hoogte wordt groter.', 'Het hoogteverschil laat dus zien hoeveel harder er links wordt geduwd dan rechts.'],
  teken(p, k) {
    const h = op([0, 18, 36, 36], k), y0 = 104, buis = (a, b, kl, d) => `<path d="M130 ${a}V150A40 40 0 0 0 210 150V${b}" fill="none" stroke="${kl}" stroke-width="${d}"/>`; let s = buis(22, 22, INKT, 30) + buis(20, 20, '#fff', 25) + buis(y0 + h, y0 - h, WATER, 25);
    s += rond(66, 26, 20, HUID) + rond(73, 20, 2.5, INKT) + (h > 2 ? pijl(92, 28, 20 + h * .2, 0, HEET, 3 + h / 9) + pijl(130, 44, 0, 14 + h * .5, HEET, 4) : ''); if (h > 6) s += lijn(112, y0 + h, 262, y0 + h, GOED, 2, ' stroke-dasharray="5 5"') + lijn(196, y0 - h, 262, y0 - h, GOED, 2, ' stroke-dasharray="5 5"') + pijl(254, y0, 0, h, GOED, 4) + pijl(254, y0, 0, -h, GOED, 4) + tekst(270, y0 + 6, 'verschil', { a: 'start', b: 1, k: GOED }); return s;
  }
});

export const toeter = maak({
  duur: 14000, hoogte: 190, naam: 'Een feesttoeter met een opgerolde papieren buis. Als je blaast, rolt de buis zich uit. Stop je, dan rolt hij weer op.',
  teksten: ['Een feesttoeter is een platte, opgerolde buis.', 'Blaas erin. De druk binnen wil de buis recht maken.', 'Blaas harder en hij rolt nog verder uit.', 'Een bourdonbuis is van metaal. Die strekt maar een klein beetje. Een hefboom maakt dat groot voor de wijzer.'],
  teken(p, k) {
    const u = op([.05, .55, .95, .12], k), L = 40 + 170 * u, r = 9 + 24 * (1 - u), x = 120 + L; let s = rond(48, 88, 30, HUID) + rond(58, 78, 3.5, INKT) + vlak(76, 90, 46, 14, VAK, 4) + (u > .3 ? pijl(82, 72, 34, 0, HEET, 5) : '');
    const P = [[120, 97], [x, 97]]; for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU * (1 + 1.4 * (1 - u)), q = r * (1 - i / 60 * .72); P.push([x + q * Math.sin(a), 97 - r + q * Math.cos(a) + (r - q) * 0]); } s += pad(P, INKT, 12) + pad(P, TWEE, 7); return s + schijn(k(3), zet(230, 116, `<path d="M0 50A34 34 0 1 1 46 36" fill="none" stroke="${INKT}" stroke-width="12"/><path d="M0 50A34 34 0 1 1 46 36" fill="none" stroke="${TWEE}" stroke-width="7"/>`) + tekst(222, 30, 'bourdonbuis', { b: 1 }) + lijn(222, 38, 236, 98, INKT, 2));
  }
});

export const folie = maak({
  duur: 14000, hoogte: 196, naam: 'Strak gespannen folie over een kom. Duwt een vinger van boven, dan buigt de folie door. Duwt er van onder iets even hard, dan blijft hij vlak.',
  teksten: ['Over een kom zit strak gespannen folie.', 'Duw er met je vinger op. De folie buigt door.', 'Duw harder en hij buigt verder. Een membraan doet hetzelfde als er druk op staat.', 'Duw je van twee kanten even hard, dan blijft hij vlak. Een membraan voelt dus het verschil.'],
  teken(p, k) {
    const d = op([0, 16, 34, 0], k), y = 92; let s = `<path d="M70 ${y}Q76 178 180 178Q284 178 290 ${y}" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M70 ${y}Q180 ${f1(y + 2 * d)} 290 ${y}" fill="none" stroke="${KOUD}" stroke-width="5"/>`; const a = klem(k(1));
    s += schijn(a, `<g transform="translate(180 ${f1(y + d - 3)}) rotate(90)">${hand(0, 0, .95)}</g>`) + schijn(k(3), `<g transform="translate(180 ${y + 5}) rotate(-90)">${hand(0, 0, .95)}</g>`); return s + tekst(338, y + 5, ['vlak', 'krom', 'meer', 'vlak'][Math.round(p)], { b: 1, k: d > 5 ? FOUT : GOED });
  }
});

/** Hoogtes in cm: tafel, vaas. */
export const TAFEL = [75, 30];
export const tafel = maak({
  duur: 16000, hoogte: 206, naam: 'Een vaas op een tafel. Je kunt de hoogte meten vanaf het tafelblad of vanaf de vloer.',
  teksten: ['Een vaas staat op tafel. Hoe hoog komt de bovenkant? Dat ligt aan waar je begint te meten.', 'Vanaf het tafelblad is het 30 cm. Zo werkt overdruk: je begint bij de buitenlucht.', 'Vanaf de vloer is het 75 + 30 = 105 cm. Zo werkt absolute druk: je begint bij helemaal niets.', 'Wordt de tafel hoger, dan verandert alleen de maat vanaf de vloer. De tafel is de luchtdruk.'],
  teken(p, k) {
    const e = 14 * k(3), S = 1.45, yv = 188, yt = yv - TAFEL[0] * S - e, yb = yt - TAFEL[1] * S; let s = lijn(20, yv, 340, yv, INKT, 4) + vlak(110, yt, 140, 9, HOUT, 1) + lijn(122, yt + 9, 122, yv, HOUT, 8) + lijn(238, yt + 9, 238, yv, HOUT, 8) + `<path d="M168 ${yb}H192L188 ${yb + 14}Q202 ${yt - 6} 190 ${yt}H170Q158 ${yt - 6} 172 ${yb + 14}Z" fill="${KOUD}" stroke="${INKT}" stroke-width="2.5"/>`;
    const M = (x, y1, y2, t, kl, a) => lijn(x, y1, x, y2, kl, 4) + lijn(x - 7, y1, x + 7, y1, kl, 4) + lijn(x - 7, y2, x + 7, y2, kl, 4) + tekst(x + (a === 'end' ? -10 : 10), (y1 + y2) / 2 + 5, t, { a, b: 1, k: kl }); s += schijn(k(1), M(274, yb, yt, '30 cm', GOED, 'start')) + schijn(k(2), M(84, yb, yv, p > 2.6 ? 'meer' : '105 cm', FOUT, 'end')); return s + schijn(k(1), tekst(300, yt + 26, 'overdruk', { b: 1, s: 14, k: GOED })) + schijn(k(2), tekst(44, 34, 'absoluut', { b: 1, s: 14, k: FOUT }));
  }
});

/* ---------- temperatuur ---------- */
export const trapmaat = maak({
  duur: 16000, hoogte: 206, naam: 'Twee kinderen op een trap houden een touw vast. Je ziet alleen het verschil. Weet je op welke tree de onderste staat, dan weet je de bovenste ook.',
  teksten: ['Twee kinderen staan op een trap. Jij ziet alleen hoeveel treden ze uit elkaar staan.', 'Het verschil is 4 treden. Op welke tree de bovenste staat, weet je nog niet.', 'De onderste zegt: ik sta op tree 2. Dan staat de bovenste op 2 + 4 = 6.', 'Een thermokoppel geeft ook alleen een verschil. De meter meet zelf de temperatuur bij de klemmen en telt die erbij.'],
  teken(p, k) {
    const X = i => 20 + i * 42, Y = i => 192 - i * 13; let s = ''; for (let i = 1; i <= 7; i++) s += vlak(X(i), Y(i), 42, 192 - Y(i), HOUT, 0); s += lijn(6, 192, 354, 192, INKT, 4) + popje(X(2) + 21, Y(2), .62) + popje(X(6) + 21, Y(6), .62);
    s += schijn(k(1), pad([[X(2) + 21, Y(2) - 74], [X(2) + 21, Y(6) - 80], [X(6) + 4, Y(6) - 80]], DONKER, 3, 'none') + tekst(X(4) - 4, Y(6) - 88, 'verschil: 4', { b: 1, k: DONKER })); return s + schijn(k(2), tekst(X(2) + 21, Y(2) + 22, '2', { b: 1, s: 17 }) + tekst(X(6) + 21, Y(6) + 24, '6', { b: 1, s: 17 })) + (p < 1.6 ? tekst(X(6) + 21, Y(6) + 24, '?', { b: 1, s: 18, k: FOUT }) : '');
  }
});

export const gang = maak({
  duur: 18000, hoogte: 196, naam: 'Een drukke gang van boven. Staan de mensen stil, dan loop je er vlot door. Bewegen ze heen en weer, dan bots je steeds.',
  teksten: ['Je loopt door een gang vol mensen. Ze staan rustig. Je komt er vlot doorheen.', 'Nu gaan ze allemaal heen en weer springen. Je botst steeds en je gaat langzamer.', 'In warm platina trillen de deeltjes ook harder. De stroom komt er lastiger door.', 'Dus: warmer platina betekent meer weerstand. Zo meet de Pt100 temperatuur.'],
  teken(p, k) {
    const w = k(1); let s = vlak(16, 40, 328, 112, '#fff', 0) + ''; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const x = 48 + i * 44 + (j % 2) * 18, y = 62 + j * 34, a = w * 7; s += rond(x + a * Math.sin(p * 40 + i * 2 + j), y + a * Math.cos(p * 47 + i + j * 3), 9, HEET); }
    for (let i = 0; i < 4; i++) { const v = p < .5 ? p * 1.6 : .8 + (p - .5) * .45, u = (v + i / 4) % 1; s += rond(20 + 320 * u, 79 + (i % 2) * 34 + w * 6 * Math.sin(u * 40), 6, KOUD); } return s + tekst(20, 28, w > .5 ? 'warm: veel trillen' : 'koud: weinig trillen', { a: 'start', b: 1 }) + tekst(20, 180, 'weerstand', { a: 'start', b: 1 }) + vlak(112, 168, 210, 14, '#fff', 3) + vlak(112, 168, 90 + 80 * w, 14, DONKER, 3);
  }
});

export const stoelen = maak({
  duur: 18000, hoogte: 200, naam: 'Een wachtkamer. Als het koud is, zit bijna iedereen. Wordt het warmer, dan staan er steeds meer mensen op die kunnen lopen.',
  teksten: ['Vergelijk een halfgeleider met een wachtkamer. Koud: bijna iedereen zit. Eén persoon loopt.', 'Het wordt warmer. Steeds meer mensen staan op en gaan lopen.', 'Nu lopen er veel. Er komt dus veel meer verkeer door de kamer.', 'In een NTC komen bij warmte meer ladingen los. De weerstand wordt kleiner, net andersom dan bij platina.'],
  teken(p, k) {
    const n = op([1, 4, 8, 8], k); let s = ''; for (let i = 0; i < 10; i++) { const x = 30 + i * 33, weg = klem(n - ((i * 7) % 10)); s += pad([[x - 11, 60], [x - 11, 88], [x + 11, 88], [x + 11, 102]], VAK, 4) + lijn(x - 11, 88, x - 11, 102, VAK, 4) + schijn(1 - weg, rond(x, 76, 9, HUID)); if (weg > .02) { const u = (p * .9 + i * .271) % 1; s += schijn(weg, rond(20 + 320 * u, 130 + (i % 3) * 14, 8, KOUD) + pijl(32 + 320 * u, 130 + (i % 3) * 14, 13, 0, KOUD, 3)); } }
    return s + lijn(10, 172, 350, 172, INKT, 4) + tekst(20, 30, 'temperatuur', { a: 'start', b: 1 }) + vlak(116, 18, 90, 14, '#fff', 3) + vlak(116, 18, 90 * op([.15, .5, .9, .9], k), 14, HEET, 3) + tekst(218, 30, 'weerstand', { a: 'start', b: 1 }) + vlak(300, 18, 50, 14, '#fff', 3) + vlak(300, 18, 50 / Math.sqrt(n) * .95, 14, DONKER, 3);
  }
});

export const kampvuur = maak({
  duur: 16000, hoogte: 200, naam: 'Iemand voelt op afstand de warmte van een kampvuur. Een doffe en een glimmende pan zijn even heet, maar de glimmende straalt minder.',
  teksten: ['Bij een kampvuur voel je de warmte op afstand. Die komt als straling naar je toe.', 'Is het vuur heter, dan is er meer straling. Zo kan een meter temperatuur meten zonder aan te raken.', 'Twee pannen zijn allebei even heet. De doffe zwarte straalt veel, de glimmende weinig.', 'De meter moet dus weten hoe goed iets straalt. Dat getal heet de emissiviteit.'],
  teken(p, k) {
    const a = 1 - k(2), g = op([.8, 1.25, 1, 1], k), golfjes = (x, y, n, kl, l) => Array.from({ length: n }, (_, i) => { const u = (p * 3 + i / n) % 1; return `<g opacity="${f1(1 - u * .7)}"><path d="M${f1(x + u * l)} ${y - 13}q9 13 0 26" fill="none" stroke="${kl}" stroke-width="4" stroke-linecap="round"/></g>`; }).join('');
    let s = lijn(10, 184, 350, 184, INKT, 4) + schijn(a, vlam(90, 172, 2 * g) + lijn(64, 182, 118, 172, HOUT, 9) + lijn(64, 172, 118, 182, HOUT, 9) + golfjes(130, 120, 4 + Math.round(3 * k(1)), HEET, 90) + zet(290, 182, mens(0, 0, lijn(-6, -62, -40, -58, INKT, 8)))), pan = (y, kl, n, t) => vlak(40, y, 76, 40, kl, 5) + lijn(116, y + 10, 150, y + 6, INKT, 7) + golfjes(160, y + 18, n, HEET, 100) + tekst(300, y + 24, t, { b: 1 }) + tekst(78, y + 26, '200°', { b: 1, k: kl === '#2b2b2b' ? '#fff' : INKT });
    return s + schijn(1 - a, pan(32, '#2b2b2b', 6, 'dof') + pan(112, '#e8eef4', 1, 'glimmend'));
  }
});

/* ---------- debiet ---------- */
export const papieren = maak({
  duur: 16000, hoogte: 200, naam: 'Twee blaadjes papier hangen naast elkaar. Als je ertussen blaast, bewegen ze naar elkaar toe.',
  teksten: ['Houd twee blaadjes papier een stukje uit elkaar.', 'Blaas ertussen. Gaan ze nu uit elkaar? Probeer het maar.', 'Nee, ze gaan juist naar elkaar toe. Waar de lucht snel stroomt, is de druk lager.', 'In de keel van een venturi stroomt het water ook sneller. Daar is de druk dus lager dan ervoor.'],
  teken(p, k) {
    const d = op([0, 6, 26, 26], k), y1 = 50, y2 = 178; let s = [-1, 1].map(z => `<path d="M${180 + z * 44} ${y1}Q${f1(180 + z * (44 - d * .2))} ${y1 + 70} ${f1(180 + z * (44 - d))} ${y2}" fill="none" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/><path d="M${180 + z * 44} ${y1}Q${f1(180 + z * (44 - d * .2))} ${y1 + 70} ${f1(180 + z * (44 - d))} ${y2}" fill="none" stroke="#fff" stroke-width="2.5"/>` + zet(180 + z * 72, y1, rond(0, 0, 0, HUID) + `<g transform="scale(${-z} 1)">${hand(24, 0, .8)}</g>`)).join('');
    s += schijn(k(1), stroom([[180, 14], [180, 186]], 7, p * 6, KOUD, 4) + pijl(180, 10, 0, 30, KOUD, 5) + tekst(196, 24, 'blazen', { a: 'start', b: 1, k: '#146481' })) + schijn(k(2), pijl(84, 140, 42, 0, HEET, 6) + pijl(276, 140, -42, 0, HEET, 6) + tekst(44, 136, 'meer', { b: 1 }) + tekst(44, 154, 'druk', { b: 1 }) + tekst(316, 136, 'meer', { b: 1 }) + tekst(316, 154, 'druk', { b: 1 })); return s;
  }
});

export const pingpong = maak({
  duur: 14000, hoogte: 206, naam: 'Een föhn blaast een pingpongballetje omhoog. Een sterkere luchtstroom houdt het balletje hoger.',
  teksten: ['Een pingpongballetje ligt op een föhn. De föhn staat uit.', 'Zet hem zacht aan. Het balletje blijft een stukje erboven zweven.', 'Zet hem harder. Het balletje zweeft hoger, op een nieuwe vaste plek.', 'De vlotter in een rotameter doet dat ook. De hoogte vertelt hoeveel er stroomt.'],
  teken(p, k) {
    const h = op([0, 44, 92, 92], k), y = 138 - h + (h > 5 ? 2 * Math.sin(p * 30) : 0); let s = pad([[150, 146], [150, 190], [96, 190]], INKT, 34) + pad([[150, 148], [150, 190], [96, 190]], VAK, 28) + (h > 4 ? [-10, 0, 10].map((d, i) => stroom([[150 + d, 142], [150 + d * 2.6, 10]], 4, p * (5 + h / 14) + i / 3, KOUD, 3)).join('') : '') + rond(150, y, 13, '#fff');
    s += lijn(236, 150, 236, 24, INKT, 3) + [0, 1, 2, 3, 4].map(i => lijn(230, 138 - i * 26, 242, 138 - i * 26, INKT, 2.5)).join('') + lijn(168, y, 228, y, GOED, 2, ' stroke-dasharray="4 5"') + rond(236, y, 5, GOED); return s + tekst(254, y + 5, ['uit', 'weinig', 'veel', 'veel'][Math.round(p)], { a: 'start', b: 1 });
  }
});

export const carrousel = maak({
  duur: 18000, hoogte: 210, naam: 'Van bovenaf: een poppetje loopt over een draaiende schijf van het midden naar de rand en duwt daarbij opzij tegen de leuning.',
  teksten: ['Je loopt over een draaimolen van het midden naar de rand. Hij staat stil. Dat gaat makkelijk.', 'Nu draait hij. Aan de rand gaat alles sneller dan in het midden. De leuning moet jou dus meenemen.', 'Jij duwt terug tegen de leuning. Hoe zwaarder je bent, hoe harder je duwt.', 'In een trillende buis duwt de vloeistof ook terug. Meer massa per seconde: de buis verdraait meer.'],
  teken(p, k) {
    const a = p < .55 ? 0 : (p - .55) * 95, u = p < .5 ? .2 + p * .9 : .3 + .55 * (p * 1.3 % 1), cx = 140, cy = 104, R = 88; let s = rond(cx, cy, R, '#f3e3c3') + draai(a - 40, cx, cy, [60, 120, 180, 240, 300].map(h => draai(h, cx, cy, lijn(cx, cy, cx + R, cy, HOUT, 2))).join('') + lijn(cx, cy - 13, cx + R * .98, cy - 13, VAK, 5) + `<ellipse cx="${f1(cx + R * u)}" cy="${cy}" rx="7" ry="12" fill="${HEET}" stroke="${INKT}" stroke-width="2"/>` + rond(cx + R * u, cy, 6.5, DONKER) + (p > .9 ? pijl(cx + R * u, cy - 18, 0, -14 - 14 * k(2), FOUT, 5) : '')) + rond(cx, cy, 7, INKT);
    if (p > .6) s += `<path d="M${cx + 70} ${cy - 74}A102 102 0 0 1 ${cx + 101} ${cy - 14}" fill="none" stroke="${GOED}" stroke-width="5" stroke-linecap="round"/>` + draai(100, cx + 101, cy - 14, pijl(cx + 82, cy - 14, 20, 0, GOED, 5)); return s + (p > .6 ? tekst(262, 58, 'draaien', { a: 'start', b: 1, k: GOED }) : '') + schijn(k(1), tekst(250, 150, 'jij duwt', { a: 'start', b: 1, k: FOUT }) + tekst(250, 170, 'opzij', { a: 'start', b: 1, k: FOUT }));
  }
});

/* ---------- niveau ---------- */
export const boeken = maak({
  duur: 14000, hoogte: 200, naam: 'Een hand draagt een stapel boeken. Hoe hoger de stapel, hoe harder de onderkant wordt ingedrukt.',
  teksten: ['Eén boek op je hand. Dat voel je nauwelijks.', 'Vier boeken. Je hand draagt nu alles wat erboven ligt.', 'Zeven boeken. Hoe hoger de stapel, hoe harder hij onderin drukt.', 'Onderin een tank is dat ook zo: daar draagt de sensor al het water erboven. Zo reken je van druk naar hoogte.'],
  teken(p, k) {
    const n = op([1, 4, 7, 7], k), z = n * 2; let s = `<path d="M20 ${152 + z}H96Q110 ${168 + z} 150 ${166 + z}H214Q226 ${158 + z} 216 ${150 + z}H20Z" fill="${HUID}" stroke="${INKT}" stroke-width="2.5"/>` + vlak(8, 146 + z, 40, 26, VAK, 3); for (let i = 0; i < 7; i++) s += schijn(klem(n - i), vlak(108 + (i * 5) % 9, 130 + z - i * 19, 104, 18, [HEET, KOUD, TWEE, GROEN][i % 4], 2)); const w = k(3); if (w > .02) s += schijn(w, vlak(240, 20, 84, 150, '#fff', 0) + vlak(240, 40, 84, 130, WATER, 0) + rond(282, 170, 8, HEET) + pijl(282, 54, 0, 100, INKT, 4)); return s + tekst(282, w > .5 ? 196 : 90, w > .5 ? 'sensor' : `${Math.round(n)} ${Math.round(n) === 1 ? 'boek' : 'boeken'}`, { b: 1, s: 17 });
  }
});

/** Geluid: heen en terug in 2 s bij 340 m/s is een halve weg van 340 m. */
export const echoAfstand = t => 340 * t / 2;
export const echo = maak({
  duur: 18000, hoogte: 204, naam: 'Iemand roept naar een rotswand. Het geluid gaat heen en komt terug. De afstand is de helft van de afgelegde weg.',
  teksten: ['Je roept naar een rotswand en start een stopwatch.', 'Het geluid is na 1 seconde bij de rots. Jij hoort nog niets.', 'Na 2 seconden hoor je de echo. Het geluid is dan heen én terug gegaan: 680 meter.', 'De rots staat dus op de helft: 340 meter. Vergeet dat delen door twee niet.'],
  teken(p, k) {
    const t = Math.min(2, p), heen = t <= 1, x = 78 + 200 * (heen ? t : 2 - t), r = heen ? 1 : -1; let s = lijn(6, 158, 354, 158, INKT, 4) + `<path d="M286 158L296 96L290 62L306 24L354 18V158Z" fill="#a9b4c0" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + zet(48, 156, `<g transform="scale(.9)">${mens(0, 0, lijn(6, -64, 20, -84, INKT, 7))}</g>`);
    if (p > .05 && p < 1.98) s += [0, 1, 2].map(i => `<path d="M${f1(x - r * i * 9)} ${76 - 14 + i * 3}q${r * 9} ${14 - i * 3} 0 ${28 - i * 6}" fill="none" stroke="${heen ? HEET : KOUD}" stroke-width="4" stroke-linecap="round"/>`).join(''); s += tekst(180, 34, `${komma(t, 1)} s`, { b: 1, s: 20 }); return s + schijn(k(2), maat(72, 286, 178, p > 2.6 ? '340 m' : '680 m heen en terug', true, GOED));
  }
});

export const KAMER = [250, 80];
export const plafond = maak({
  duur: 14000, hoogte: 206, naam: 'Een persoon in een kamer. Uit de hoogte van het plafond en de ruimte boven het hoofd volgt de lengte van de persoon.',
  teksten: ['Hoe lang is deze persoon? Je meet niet de persoon zelf.', 'Het plafond hangt op 250 cm. Dat is altijd hetzelfde.', 'Boven het hoofd is 80 cm vrij.', 'Dus de persoon is 250 − 80 = 170 cm. Zo rekent een sensor boven in de tank het peil uit.'],
  teken(p, k) {
    const yv = 188, S = .66, yp = yv - KAMER[0] * S, yh = yv - (KAMER[0] - KAMER[1]) * S, M = (x, y1, y2, t, kl) => lijn(x, y1, x, y2, kl, 4) + lijn(x - 7, y1, x + 7, y1, kl, 4) + lijn(x - 7, y2, x + 7, y2, kl, 4) + tekst(x + 12, (y1 + y2) / 2 + 5, t, { a: 'start', b: 1, k: kl });
    let s = lijn(20, yv, 340, yv, INKT, 5) + lijn(20, yp, 340, yp, INKT, 5) + zet(176, yv - 2, `<g transform="scale(1.075)">${mens(0, 0)}</g>`); return s + schijn(k(1), M(50, yp, yv, '250 cm', VAK)) + schijn(k(2), vlak(166, yp + 3, 20, 10, HEET, 2) + M(176, yp + 14, yh - 2, '80 cm', FOUT)) + schijn(k(3), M(250, yh, yv, '170 cm', GOED));
  }
});

/* ---------- kracht ---------- */
export const kauwgom = maak({
  duur: 14000, hoogte: 190, naam: 'Een stuk kauwgom wordt uitgetrokken. Het wordt langer en dunner.',
  teksten: ['Een dik, kort stuk kauwgom.', 'Trek eraan. Het wordt langer en ook dunner.', 'Een lang, dun rietje drinkt zwaarder dan een kort, dik rietje. Voor stroom is dat ook zo.', 'Een rekstrookje rekt maar een heel klein beetje uit. Toch kun je de extra weerstand meten.'],
  teken(p, k) {
    const u = op([0, 1, 1, 0.12], k), L = 74 + 116 * u, h = 40 * 74 / L * .9; let s = `<g transform="translate(${f1(180 - L / 2)} 66)">${hand(6, 0, .85)}</g><g transform="translate(${f1(180 + L / 2)} 66) scale(-1 1)">${hand(6, 0, .85)}</g>`; s += `<path d="M${f1(180 - L / 2)} 46Q${f1(180 - L / 4)} ${f1(66 - h / 2)} 180 ${f1(66 - h / 2)}T${f1(180 + L / 2)} 46V86Q${f1(180 + L / 4)} ${f1(66 + h / 2)} 180 ${f1(66 + h / 2)}T${f1(180 - L / 2)} 86Z" fill="#f1a7b5" stroke="${INKT}" stroke-width="2.5"/>`;
    return s + (u > .5 ? pijl(66, 112, -36, 0, INKT, 4) + pijl(294, 112, 36, 0, INKT, 4) : '') + tekst(60, 158, 'weerstand', { b: 1 }) + vlak(110, 145, 200, 16, '#fff', 3) + vlak(110, 145, 70 + 90 * u, 16, DONKER, 3) + lijn(180, 138, 180, 168, INKT, 2, ' stroke-dasharray="4 4"');
  }
});

export const spons = maak({
  duur: 14000, hoogte: 200, naam: 'Een spons met streepjes wordt gebogen. Boven komen de streepjes verder uit elkaar, onder dichter bij elkaar.',
  teksten: ['Teken streepjes op de zijkant van een rechte spons. Ze staan overal even ver uit elkaar.', 'Buig de spons. Boven gaan de streepjes uit elkaar: daar rekt hij uit.', 'Onder komen ze dichter bij elkaar: daar wordt hij ingedrukt.', 'In een loadcell zitten strookjes boven én onder. Samen geven ze een duidelijker signaal.'],
  teken(p, k) {
    const b = Math.max(.001, .95 * k(1)), L = 250, R = L / b, cy = 74 + R, punt = (u, d) => [180 + (R + d) * Math.sin((u - .5) * b), cy - (R + d) * Math.cos((u - .5) * b)], boog = d => Array.from({ length: 25 }, (_, i) => punt(i / 24, d)); const boven = boog(26), onder = boog(-26); let s = pad([...boven, ...onder.slice().reverse()], INKT, 3, TWEE, true);
    for (let i = 1; i < 10; i++) { const a = punt(i / 10, 25), c = punt(i / 10, -25); s += lijn(...a, ...c, DONKER, 2.5); } const st = (d, kl) => pad(boog(d).slice(8, 17), kl, 8); s += schijn(k(1), pad(boven, FOUT, 6)) + schijn(k(2), pad(onder, KOUD, 6)) + schijn(k(3), st(18, '#fff') + st(-18, '#fff')); return s + schijn(k(1), tekst(180, 26, 'uitrekken', { b: 1, k: FOUT })) + schijn(k(2), tekst(180, 146, 'indrukken', { b: 1, k: '#146481' }));
  }
});

export const balans = maak({
  duur: 16000, hoogte: 200, naam: 'Een balans met twee even zware pakken. Een veertje erbij is genoeg om hem te laten kantelen.',
  teksten: ['Leg een heel licht veertje op een keukenweegschaal. Hij blijft op nul staan.', 'Zet op een balans links en rechts precies hetzelfde pak. Hij staat in evenwicht.', 'Leg het veertje erbij. Nu zie je het wel, want je kijkt alleen naar het verschil.', 'Een brug werkt ook zo. Zonder last is er evenwicht. Een heel klein verschil geeft al een spanning.'],
  teken(p, k) {
    const a = k(1), h = 7 * op([0, 0, 1, 1], k), veertje = (x, y) => `<path d="M${x - 16} ${y}Q${x} ${y - 14} ${x + 18} ${y - 8}Q${x + 4} ${y + 4} ${x - 16} ${y}Z" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + lijn(x - 24, y + 4, x + 10, y - 5, INKT, 1.5); let s = lijn(10, 188, 350, 188, HOUT, 7);
    s += schijn(1 - a, vlak(110, 118, 140, 10, VAK, 3) + vlak(124, 128, 112, 56, '#fff', 6) + vlak(148, 142, 64, 28, '#e2f0e5', 3) + tekst(180, 162, '0 g', { b: 1, s: 17 }) + veertje(180, 112)); const H = h * Math.PI / 180, kant = z => { const x = 180 + z * 104 * Math.cos(H), y = 62 + z * 104 * Math.sin(H); return pad([[x, y], [x - 32, y + 62], [x + 32, y + 62], [x, y]], INKT, 2) + vlak(x - 38, y + 62, 76, 6, VAK, 2) + vlak(x - 22, y + 24, 40, 38, HEET, 2) + tekst(x - 2, y + 48, '1 kg', { b: 1, s: 14 }) + (z > 0 ? schijn(k(2), veertje(x, y + 20)) : ''); };
    return s + schijn(a, lijn(180, 62, 180, 186, INKT, 7) + draai(h, 180, 62, lijn(76, 62, 284, 62, INKT, 6) + lijn(180, 62, 180, 100, FOUT, 4)) + rond(180, 62, 7, TWEE) + kant(-1) + kant(1));
  }
});

/* ---------- positie ---------- */
export const helling = maak({
  duur: 14000, hoogte: 200, naam: 'Een wandelaar op een gelijkmatige helling. Uit de hoogte volgt hoe ver de wandelaar is.',
  teksten: ['Een helling loopt gelijkmatig op, van 0 naar 100 meter hoog.', 'De wandelaar zit op 50 meter hoogte. Dan is het pad precies halverwege.', 'Op 75 meter hoogte is driekwart van het pad gelopen.', 'Langs de baan van een potentiometer loopt de spanning ook zo op. Uit de spanning weet je de plek.'],
  teken(p, k) {
    const u = op([.03, .5, .75, .75], k), x = 40 + 230 * u, y = 176 - 112 * u; let s = pad([[40, 176], [270, 64], [270, 176]], INKT, 3, '#cfe3c2', true) + lijn(20, 176, 340, 176, INKT, 4) + popje(x, y, .52) + lijn(x, y, 296, y, GOED, 2.5, ' stroke-dasharray="5 5"') + lijn(296, 176, 296, 64, INKT, 3) + [0, 1, 2, 3, 4].map(i => lijn(291, 176 - i * 28, 301, 176 - i * 28, INKT, 2)).join('') + tekst(306, 171, '0', { a: 'start' }) + tekst(306, 68, '100', { a: 'start' });
    return s + (u > .1 ? tekst(306, y + 5, `${Math.round(u * 100)} m`, { a: 'start', b: 1, k: GOED }) : '') + maat(40, x, 190, '', true, HEET);
  }
});

export const strand = maak({
  duur: 16000, hoogte: 200, naam: 'Een metaaldetector boven het strand. Boven een munt piept hij, boven een schelp niet.',
  teksten: ['Een metaaldetector zweeft boven het zand. De spoel onderaan maakt steeds een wisselend magneetveld.', 'Onder het zand ligt een schelp. Er gebeurt niets.', 'Nu ligt er een munt. In het metaal gaat stroom rondlopen. Die verzwakt het veld van de spoel.', 'De detector merkt dat en piept. Een inductieve sensor ziet zo ook metaal zonder het aan te raken.'],
  teken(p, k) {
    const x = op([56, 158, 262, 262], k), m = k(2); let s = vlak(6, 126, 348, 68, '#efd9a4', 0, '#efd9a4', 0) + lijn(6, 126, 354, 126, DONKER, 3) + `<path d="M146 172Q158 146 170 172Z" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + lijn(158, 158, 158, 172, INKT, 1.5) + rond(262, 164, 13, TWEE); s += [16, 28, 40].map((r, i) => `<ellipse cx="${f1(x)}" cy="118" rx="${r}" ry="${f1((r + 14) * (1 - .4 * m))}" fill="none" stroke="${KOUD}" stroke-width="2" opacity="${f1(.55 + .45 * Math.sin(p * 30 + i))}"/>`).join('') + `<ellipse cx="${f1(x)}" cy="112" rx="26" ry="6" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + lijn(x, 108, x - 40, 34, INKT, 5);
    if (m > .3) s += `<ellipse cx="262" cy="164" rx="20" ry="8" fill="none" stroke="${FOUT}" stroke-width="3" stroke-dasharray="8 6" stroke-dashoffset="${f1(-p * 60)}"/>`; return s + (m > .7 ? tekst(306, 52, 'piep!', { b: 1, s: 20, k: FOUT }) : tekst(306, 52, 'stil', { b: 1, k: VAK }));
  }
});

export const scherm = maak({
  duur: 14000, hoogte: 200, naam: 'Een vinger bij een telefoonscherm. Met een blote vinger reageert het scherm, met een dikke wollen handschoen niet.',
  teksten: ['Boven het glas van je telefoon is een elektrisch veld. Dat zie of voel je niet.', 'Je vinger komt erbij en verandert dat veld. Het scherm reageert.', 'Met een dikke wollen handschoen verandert het veld bijna niet. Er gebeurt niets.', 'Een capacitieve sensor let ook op zijn veld. Hij hoeft het voorwerp dus niet te raken.'],
  teken(p, k) {
    const h = k(1) - k(2) + k(3), w = k(2) - k(3), raak = p > .5 && p < 1.5 || p > 2.5, y = op([26, 92, 92, 78], k); let s = vlak(70, 112, 220, 20, VAK, 6) + vlak(76, 106, 208, 9, WATER, 3) + [100, 130, 160, 200, 230, 260].map(x => { const d = raak ? (180 - x) * .34 : 0; return `<path d="M${x} 104Q${f1(x + d * .3)} 84 ${f1(x + d)} 64" fill="none" stroke="${KOUD}" stroke-width="2.5" stroke-dasharray="5 4"/>`; }).join('');
    s += `<g transform="translate(180 ${f1(y)}) rotate(90)">${hand(0, 0, .95)}${schijn(w, `<path d="M-42 -20H-12Q8 -20 10 -2Q8 16 -12 18H-42Z" fill="${HEET}" stroke="${INKT}" stroke-width="2.5"/>`)}</g>`; return s + vlak(140, 146, 80, 34, h > .5 ? '#fdeabf' : '#fff', 6) + tekst(180, 169, h > .5 ? 'aan' : 'uit', { b: 1, k: h > .5 ? GOED : VAK });
  }
});

export const zijwind = maak({
  duur: 16000, hoogte: 206, naam: 'Van bovenaf: fietsers op een brede weg. Zijwind duwt ze allemaal naar één kant, daar wordt het druk.',
  teksten: ['Fietsers rijden rechtdoor over een brede weg. Links en rechts is het even druk.', 'Er komt zijwind. Iedereen wordt een beetje opzij geduwd.', 'Aan de ene kant wordt het druk, aan de andere kant leeg.', 'Een magneet duwt bewegende ladingen ook opzij. Het verschil tussen de twee kanten meet je als spanning.'],
  teken(p, k) {
    const w = op([0, .55, 1, 1], k); let s = vlak(16, 42, 328, 124, '#e6eaef', 0) + ''; for (let i = 0; i < 18; i++) { const u = (p * .8 + i * .137) % 1, j = i % 6, y0 = 58 + j * 18.4, y = y0 + (150 - (5 - j) * 9 - y0) * w; s += `<g transform="translate(${f1(26 + 308 * u)} ${f1(y)})">${lijn(-10, 0, 10, 0, INKT, 3)}<ellipse rx="4" ry="7" fill="${HEET}" stroke="${INKT}" stroke-width="1.5"/>${rond(1, 0, 3.6, DONKER, INKT, 1)}</g>`; }
    s += schijn(k(1), [70, 150, 230, 310].map(x => pijl(x, 6, 0, 30, KOUD, 5)).join('')); return s + schijn(k(2), tekst(320, 62, 'leeg', { b: 1, k: '#146481' }) + tekst(180, 190, 'druk', { b: 1, k: FOUT })) + (p < .5 ? tekst(180, 190, 'overal even druk', { b: 1 }) : '');
  }
});

/* ---------- encoders ---------- */
export const PAAL = 52, VINGER = PAAL / 4;
export const hekje = maak({
  duur: 18000, hoogte: 206, naam: 'Twee vingers, A en B, gaan langs een hek. De tikken tel je. Wie als eerste tikt, verraadt de richting.',
  teksten: ['Loop langs een hek en laat je vinger over de paaltjes tikken. Elke tik is één paaltje verder.', 'Zo weet je hoe ver je bent, als je tenminste hebt onthouden waar je begon.', 'Gebruik nu twee vingers. Loop je naar rechts, dan tikt B steeds net eerder dan A.', 'Loop je naar links, dan tikt A eerst. Twee vingers samen kennen dus ook de richting.'],
  teken(p, k) {
    const x = p < 2.45 ? 46 + p * 85 : 254 - (p - 2.45) * 150, twee = k(2), tik = q => { const m = ((q - 30) % PAAL + PAAL) % PAAL; return m < 9; }; let s = lijn(6, 106, 354, 106, HOUT, 6); for (let i = 0; i < 7; i++) s += vlak(30 + i * PAAL, 66, 9, 70, HOUT, 2); const v = (q, n, kl) => pad([[q, 172], [q, 118]], INKT, 12) + pad([[q, 172], [q, 118]], HUID, 8) + rond(q, 118, tik(q) ? 9 : 5, tik(q) ? kl : HUID) + tekst(q + (n === 'A' ? -3 : 3), 194, n, { b: 1, k: kl });
    s += v(x, 'A', FOUT) + schijn(twee, v(x + VINGER, 'B', '#146481')); s += p < 2.45 ? pijl(x - 14, 46, 44, 0, INKT, 4) : pijl(x + 30, 46, -44, 0, INKT, 4); return s + (p < 1.5 ? tekst(346, 34, (n => `${n} ${n === 1 ? 'tik' : 'tikken'}`)(Math.floor((x - 30) / PAAL) + 1), { a: 'end', b: 1, s: 18 }) : tekst(346, 34, p < 2.45 ? 'eerst B' : 'eerst A', { a: 'end', b: 1, s: 18, k: DONKER }));
  }
});

export const huisnummers = maak({
  duur: 14000, hoogte: 200, naam: 'Een straat met huizen. Zonder nummers moet je vanaf het begin tellen. Met nummers zie je meteen waar je bent.',
  teksten: ['Je wordt wakker in een straat zonder huisnummers. Waar ben je?', 'Je moet terug naar het begin en gaan tellen. Dat is de incrementele encoder.', 'Nu hebben alle huizen een nummer. Je kijkt en je weet het meteen: 14.', 'Bij een absolute encoder heeft elke stand zo’n eigen nummer, geschreven in nullen en enen.'],
  teken(p, k) {
    const nu = k(2), bits = k(3), X = i => 42 + i * 69; let s = lijn(6, 158, 354, 158, INKT, 4); for (let i = 0; i < 5; i++) s += huis(X(i), 158, 52, 46) + schijn(nu * (1 - bits), tekst(X(i), 138, `${11 + i}`, { b: 1, s: 17 })) + schijn(bits, tekst(X(i), 138, (11 + i).toString(2), { b: 1, s: 15 })); s += popje(op([X(3), 14, X(3), X(3)], k), 192, .38);
    return s + (p < .6 ? tekst(X(3) + 24, 184, '?', { b: 1, s: 22, k: FOUT }) : '') + schijn(k(1) - k(2), [0, 1, 2, 3].map(i => tekst(X(i), 54, `${i + 1}`, { b: 1, k: DONKER })).join('') + tekst(180, 26, 'opnieuw tellen', { b: 1 }));
  }
});

/* ---------- trilling ---------- */
export const buslus = maak({
  duur: 16000, hoogte: 206, naam: 'Een handlus in een bus. Trekt de bus op, dan zwaait de lus naar achteren. Remt de bus, dan zwaait hij naar voren.',
  teksten: ['Een bus rijdt met vaste snelheid. De handlussen hangen recht naar beneden.', 'De bus trekt op. De lussen blijven achter en hangen schuin naar achteren.', 'De bus remt. Nu zwaaien ze naar voren.', 'De lus verraadt dus de versnelling. Het gewichtje aan de veer in een accelerometer doet dat ook.'],
  teken(p, k) {
    const h = op([0, 24, -24, 0], k); let s = lijn(6, 190, 354, 190, INKT, 4) + vlak(40, 26, 280, 142, '#fff', 14, INKT, 4) + vlak(280, 48, 40, 60, WATER, 4) + lijn(40, 122, 280, 122, ZACHT, 3) + wiel(96, 170, 19, p * 500, '#fff') + wiel(264, 170, 19, p * 500, '#fff') + lijn(56, 48, 262, 48, VAK, 5); [90, 150, 210].forEach(x => { s += draai(h, x, 48, lijn(x, 48, x, 84, INKT, 4) + rond(x, 95, 11, 'none', INKT, 5)); });
    s += [0, 1, 2, 3].map(i => { const q = 354 - ((p * 260 + i * 95) % 360); return lijn(q, 198, q - 22, 198, VAK, 3); }).join(''); const v = op([0, 1, -1, 0], k); return s + (Math.abs(v) > .3 ? pijl(180, 144, 60 * v, 0, v > 0 ? GOED : FOUT, 6) : '') + tekst(180, 18, ['vaste snelheid', 'optrekken', 'remmen', ''][Math.round(p)], { b: 1 });
  }
});

export const schommel = maak({
  duur: 20000, hoogte: 206, naam: 'Een kind op een schommel. Kleine duwtjes op het goede moment maken de uitslag steeds groter.',
  teksten: ['Een schommel heeft zijn eigen tempo. Dat is de eigenfrequentie.', 'Duw je in een ander tempo, dan werk je hem steeds tegen. Hij komt niet hoog.', 'Duw je precies in zijn eigen tempo, dan helpt elk duwtje mee. Hij gaat steeds hoger.', 'Dat heet resonantie. Draait een machine in het tempo van zijn eigen trilling, dan gaat hij ook hard schudden.'],
  teken(p, k) {
    const A = p < .5 ? 13 : p < 1.5 ? 12 + 4 * Math.sin((p - .5) * 17) : 12 + 32 * klem((p - 1.5) / 1.1), f = Math.sin(p * 30), h = A * f; let s = lijn(6, 192, 354, 192, INKT, 4) + pad([[110, 192], [130, 20], [236, 20], [256, 192]], VAK, 6) + draai(-h, 183, 22, lijn(183, 22, 183, 146, INKT, 3) + vlak(164, 146, 38, 7, HOUT, 2) + lijn(181, 144, 183, 108, HEET, 15) + lijn(182, 143, 202, 142, INKT, 7) + lijn(202, 142, 206, 162, INKT, 6) + rond(184, 94, 11, HUID));
    const duw = p > .5 && (p < 1.5 ? Math.sin(p * 47) > .7 : Math.cos(p * 30) > .55 && h < 4); if (duw) s += pijl(62, 118, 44, 0, p < 1.5 ? FOUT : GOED, 7); return s + tekst(48, 40, ['eigen tempo', 'fout tempo', 'goed tempo', 'resonantie'][Math.round(p)], { b: 1, k: [INKT, FOUT, GOED, FOUT][Math.round(p)] });
  }
});

/* ---------- scope ---------- */
export const paardje = maak({
  duur: 18000, hoogte: 206, naam: 'Een draaimolen en de foto’s ervan. Op willekeurige momenten staat het rode paardje steeds ergens anders. Wacht je op het paardje, dan is elke foto gelijk.',
  teksten: ['Een draaimolen draait rond. Je maakt foto na foto.', 'Op willekeurige momenten staat het rode paardje op elke foto ergens anders. Het beeld springt.', 'Druk nu steeds pas af als het rode paardje vóór je langskomt.', 'Alle foto’s zijn gelijk. De trigger doet dat ook: hij start elke keer op hetzelfde punt van het signaal.'],
  teken(p, k) {
    const mol = (cx, cy, r, a, d = 2) => rond(cx, cy, r, '#f3e3c3', INKT, d) + [0, 1, 2, 3, 4, 5].map(i => { const h = (a + i * 60) * Math.PI / 180; return rond(cx + r * .7 * Math.cos(h), cy + r * .7 * Math.sin(h), r * .17, i ? '#fff' : FOUT, INKT, d * .8); }).join('') + rond(cx, cy, r * .13, INKT); const a = p * 620; let s = mol(82, 88, 64, a) + pijl(82, 194, 0, -32, GOED, 6) + tekst(118, 192, 'jij', { b: 1 });
    [40, 230, 130, 300].forEach((h, i) => { const x = 210 + (i % 2) * 84, y = 52 + Math.floor(i / 2) * 88, v = op([0, 1, 0, 0], k), g = k(2); s += vlak(x - 36, y - 36, 72, 76, '#fff', 2) + schijn(v, mol(x, y, 28, h, 1.5)) + schijn(g, mol(x, y, 28, 90, 1.5)); }); return s;
  }
});

/* ---------- signaal ---------- */
export const bellen = maak({
  duur: 16000, hoogte: 200, naam: 'Een wachter meldt zich elk uur. Zegt de wachter niets te zien, dan is alles goed. Blijft het stil, dan is er iets mis.',
  teksten: ['Een wachter bewaakt een brug. De wachter belt je alleen als er een boot komt.', 'Het blijft stil. Is er geen boot, of is de telefoon kapot? Dat weet je niet.', 'Nieuwe afspraak: bel altijd, ook met ‘nul boten’.', 'Blijft het nu stil, dan weet je dat de lijn kapot is. Daarom begint een zender bij 4 mA en niet bij 0.'],
  teken(p, k) {
    const ballon = (x, y, t, kl) => vlak(x - 44, y - 20, 88, 32, '#fff', 10) + pad([[x - 12, y + 12], [x - 20, y + 25], [x + 4, y + 12]], INKT, 2, '#fff') + tekst(x, y + 2, t, { b: 1, k: kl, s: 14 }), f = Math.round(p), br = k(3); let s = lijn(6, 176, 354, 176, INKT, 4) + popje(52, 174, .85) + popje(312, 174, .85) + pad([[72, 116], [120, 140], [172, 142]], VAK, 4) + pad([[188, 142], [240, 140], [292, 116]], VAK, 4) + (br > .5 ? kruis(180, 142, 9) : lijn(172, 142, 188, 142, VAK, 4));
    if (f === 0) s += ballon(86, 40, '1 boot!', GOED) + stroom([[72, 116], [120, 140], [240, 140], [292, 116]], 4, p * 4, TWEE); if (f === 1) s += tekst(180, 60, 'stil', { b: 1, s: 20, k: VAK }) + tekst(312, 58, '?', { b: 1, s: 30, k: FOUT }); if (f === 2) s += ballon(92, 40, 'nul boten', GOED) + stroom([[72, 116], [120, 140], [240, 140], [292, 116]], 4, p * 4, TWEE) + vink(312, 48); if (f === 3) s += tekst(180, 60, 'stil', { b: 1, s: 20, k: FOUT }) + ballon(300, 40, 'storing!', FOUT); return s;
  }
});

export const lantaarn = maak({
  duur: 16000, hoogte: 200, naam: 'Een straatlantaarn gaat aan zodra het donkerder wordt dan een vaste grens. Hij kent alleen aan en uit.',
  teksten: ['Overdag is het licht. De straatlantaarn is uit.', 'Het wordt langzaam donkerder. Er gebeurt nog niets.', 'Nu zakt het licht onder de grens. Klik: de lamp gaat aan.', 'Het licht buiten kent alle tussenstanden. De lamp maakt er maar twee van: uit is 0, aan is 1.'],
  teken(p, k) {
    const l = op([.95, .55, .15, .15], k), aan = l < .4 ? 1 : 0, g = Math.round(255 - 150 * (1 - l)), lucht = `rgb(${Math.round(g * .86)},${Math.round(g * .94)},${g})`; let s = vlak(8, 10, 180, 176, lucht, 0) + schijn(l, zon(50, 48 + 70 * (1 - l), 15)) + lijn(8, 186, 188, 186, INKT, 5) + lijn(134, 184, 134, 62, INKT, 7) + (aan ? `<path d="M100 66L70 184H140Z" fill="#fdeabf" opacity=".8"/>` : '') + lijn(134, 62, 102, 56, INKT, 6) + rond(100, 60, 10, aan ? TWEE : '#fff');
    s += tekst(240, 26, 'licht', { b: 1 }) + vlak(224, 36, 32, 130, '#fff', 3) + vlak(224, 36 + 130 * (1 - l), 32, 130 * l, TWEE, 3) + lijn(212, 114, 270, 114, FOUT, 4) + tekst(240, 186, 'grens', { b: 1, s: 14, k: FOUT }); return s + tekst(318, 26, 'lamp', { b: 1 }) + vlak(294, 76, 48, 48, aan ? '#fdeabf' : '#fff', 6) + tekst(318, 110, aan ? '1' : '0', { b: 1, s: 28 });
  }
});

/** Lift van verdieping 4 naar 20. */
export const verdieping = u => 4 + 16 * u;
export const lift = maak({
  duur: 16000, hoogte: 206, naam: 'Een lift begint op verdieping 4 en gaat tot 20. Halverwege is hij op verdieping 12.',
  teksten: ['Een hotel heeft kamers op verdieping 4 tot en met 20. De lift start dus op 4, niet op 0.', 'Van 4 naar 20 is 16 verdiepingen omhoog.', 'Halverwege is 8 omhoog. Tel dat bij de 4 op: verdieping 12.', 'Reken een 4–20 mA-signaal net zo om: eerst het deel van 16, daarna 4 erbij.'],
  teken(p, k) {
    const u = op([0, 1, .5, .5], k), Y = v => 194 - v * 8.6; let s = vlak(110, Y(20) - 10, 70, 194 - Y(20) + 10, '#fff', 0) + vlak(110, Y(4), 70, 194 - Y(4), ZACHT, 0) + lijn(90, 194, 340, 194, INKT, 4) + [4, 8, 12, 16, 20].map(v => lijn(104, Y(v), 110, Y(v), INKT, 2.5) + tekst(98, Y(v) + 5, `${v}`, { a: 'end', b: v === 4 || v === 20 ? 1 : 0 })).join('') + lijn(145, Y(20) - 10, 145, Y(verdieping(u)) - 9, INKT, 2) + vlak(124, Y(verdieping(u)) - 9, 42, 18, HEET, 2);
    s += tekst(212, Y(verdieping(u)) + 6, `${Math.round(verdieping(u))}`, { b: 1, s: 20, k: GOED }); if (p > .5) { s += lijn(258, Y(4), 258, Y(verdieping(u)), DONKER, 4) + lijn(251, Y(4), 265, Y(4), DONKER, 4) + lijn(251, Y(verdieping(u)), 265, Y(verdieping(u)), DONKER, 4) + tekst(272, (Y(4) + Y(verdieping(u))) / 2 + 5, `${Math.round(16 * u)} omhoog`, { a: 'start', b: 1, s: 14, k: DONKER }) + tekst(212, Y(4) + 24, '+ 4', { b: 1 }); } return s;
  }
});

/* ---------- kalibratie ---------- */
export const suiker = maak({
  duur: 16000, hoogte: 200, naam: 'Een weegschaal wordt gecontroleerd met een pak suiker van precies 1000 gram.',
  teksten: ['Klopt deze keukenweegschaal wel? Aan het schermpje kun je dat niet zien.', 'Zet er iets op waarvan je het gewicht zeker weet: 1000 gram suiker. Dat is je referentie.', 'Hij wijst 1030 gram aan. Schrijf dat verschil op: 30 gram te veel. Dat is kalibreren.', 'Leeg gaf hij ook al 30 aan. Met de nulknop haal je die afwijking weg. Dat is bijstellen.'],
  teken(p, k) {
    const pak = k(1) - k(3), g = p < .5 ? 30 : p < 1 ? 1030 : p < 2.6 ? 1030 : 0; let s = lijn(10, 188, 350, 188, HOUT, 7) + vlak(80, 112, 160, 10, VAK, 3) + vlak(94, 122, 132, 62, '#fff', 6) + vlak(112, 136, 96, 34, '#e2f0e5', 3) + tekst(160, 160, p < .5 ? '?' : `${g} g`, { b: 1, s: 20 }); s += schijn(pak, zet(0, -60 * (1 - klem(pak)), vlak(124, 40, 72, 72, '#fff', 3) + vlak(124, 54, 72, 42, KOUD, 0) + tekst(160, 71, 'suiker', { b: 1, s: 14 }) + tekst(160, 89, '1000 g', { b: 1, s: 14 })));
    return s + schijn(k(2) - k(3), tekst(294, 144, '30 g', { b: 1, s: 18, k: FOUT }) + tekst(294, 164, 'te veel', { b: 1, k: FOUT })) + schijn(k(3), rond(294, 132, 20, GOED) + tekst(294, 137, '0', { b: 1, s: 17, k: '#fff' }) + tekst(294, 170, 'nulknop', { b: 1 }));
  }
});

export const darts = maak({
  duur: 16000, hoogte: 200, naam: 'Twee dartborden. Op het ene zitten de pijltjes dicht bij elkaar maar naast de roos. Op het andere liggen ze verspreid rond de roos.',
  teksten: ['Twee spelers gooien vijf pijltjes naar de roos.', 'Links zitten ze dicht bij elkaar, maar allemaal ernaast. Dat is een vaste afwijking.', 'Rechts liggen ze rond de roos, maar ver uit elkaar. Dat is spreiding.', 'Een vaste afwijking kun je bijstellen. Spreiding niet. Die telt mee in de onzekerheid.'],
  teken(p, k) {
    const bord = x => [62, 44, 26, 9].map((r, i) => rond(x, 84, r, i === 3 ? FOUT : i % 2 ? '#e6eaef' : '#fff')).join(''), A = [[28, -24], [34, -18], [25, -16], [32, -28], [36, -24]], B = [[-34, 12], [18, -36], [34, 24], [-14, -26], [2, 40]], st = (x, L, v) => L.map(([a, b], i) => schijn(klem(v * 5 - i), lijn(x + a, 84 + b, x + a + 10, 84 + b - 12, INKT, 3) + rond(x + a, 84 + b, 4.5, KOUD))).join('');
    const c = k(3); return bord(92) + bord(268) + st(92, A.map(([a, b]) => [a - 31 * c, b + 22 * c]), klem(p * 1.4 + .02)) + st(268, B, klem(p * 1.4 - .6)) + schijn(k(1), tekst(92, 172, c > .5 ? 'bijgesteld' : 'vaste afwijking', { b: 1, k: c > .5 ? GOED : FOUT })) + schijn(k(2), tekst(268, 172, 'spreiding', { b: 1, k: FOUT }));
  }
});

/* ---------- P&ID ---------- */
export const schenken = maak({
  duur: 16000, hoogte: 206, naam: 'Iemand vult een glas aan de kraan. Het oog kijkt, het hoofd vergelijkt en de hand draait aan de kraan.',
  teksten: ['Je vult een glas aan de kraan. Ook jij bent een meetkring.', 'Je oog ziet hoe hard het water stroomt. Dat is de transmitter: FT.', 'Je hoofd vergelijkt dat met wat je wilt. Dat is de regelaar: FIC.', 'Je hand draait aan de kraan. Dat is de regelklep: FV. Daarna kijk je opnieuw.'],
  teken(p, k) {
    const u = .12 + .22 * p, br = op([7, 7, 7, 3], k); let s = pad([[250, 60], [306, 60], [306, 80]], VAK, 14) + lijn(272, 34, 272, 54, VAK, 6) + draai(50 * k(3), 272, 32, lijn(254, 32, 290, 32, HEET, 7)) + vlak(306 - br / 2, 88, br, 88, KOUD, 0, KOUD, 0) + pad([[284, 124], [290, 180], [324, 180], [330, 124]], INKT, 3) + vlak(289, 178 - 46 * u, 36, 46 * u, WATER, 0, WATER, 0) + lijn(10, 190, 350, 190, HOUT, 7);
    s += `<path d="M58 190V150Q58 124 84 122V104Q58 96 60 66Q64 32 100 32Q134 34 134 66L146 84L134 88V102Q132 114 112 112V122Q140 126 140 150V190Z" fill="${HUID}" stroke="${INKT}" stroke-width="2.5"/>` + rond(120, 70, 4, INKT); const punt = [[120, 70], [92, 58], [272, 32]], N = ['oog = FT', 'hoofd = FIC', 'hand = FV']; for (let i = 0; i < 3; i++) if (Math.round(p) === i + 1) s += rond(...punt[i], 14, 'none', FOUT, 4) + tekst(212, i === 2 ? 168 : 150, N[i], { b: 1, s: 18, k: FOUT });
    s += schijn(k(1) * (Math.round(p) === 1 ? 1 : .25), lijn(290, 104, 142, 74, GOED, 3, ' stroke-dasharray="6 6"')) + schijn(k(3), pad([[128, 146], [214, 112], [262, 40]], INKT, 17) + pad([[128, 146], [214, 112], [262, 40]], HUID, 12)); return s;
  }
});

/* ---------- analyse ---------- */
export const limonade = maak({
  duur: 14000, hoogte: 196, naam: 'Een zaklamp schijnt door een glas limonade. Hoe sterker de limonade, hoe minder licht erdoor komt.',
  teksten: ['Schijn met een zaklamp door een glas water. Bijna al het licht komt erdoor.', 'Doe er een scheutje siroop bij. Er komt al wat minder licht door.', 'Doe er veel siroop bij. Nu blijft het grootste deel van het licht in de limonade.', 'Een spectrofotometer meet dit precies. Uit het licht dat overblijft, volgt hoe sterk de oplossing is.'],
  teken(p, k) {
    const c = op([0, .4, .85, .85], k), d = 1 - c * .9; let s = vlak(14, 78, 62, 28, VAK, 4) + `<path d="M76 72L92 64V120L76 112Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + vlak(94, 72, 52, 40, '#fbd25e', 0, 'none', 0) + `<rect x="214" y="72" width="92" height="40" fill="#fbd25e" opacity="${f1(d)}"/>` + pad([[140, 30], [146, 158], [214, 158], [220, 30]], INKT, 3.5, '#fff') + `<path d="M141 46L146 157H214L219 46Z" fill="${c > .02 ? '#e2553f' : WATER}" fill-opacity="${f1(.35 + .6 * c)}"/>`;
    s += vlak(306, 60, 12, 64, d > .7 ? '#fff' : '#c9c9c9', 0) + lijn(20, 164, 340, 164, HOUT, 6); return s + tekst(274, 146, ['veel licht', 'minder licht', 'weinig licht', 'weinig licht'][Math.round(p)], { b: 1 }) + tekst(180, 188, ['water', 'beetje siroop', 'veel siroop', 'veel siroop'][Math.round(p)], { b: 1 });
  }
});

export const veerboot = maak({
  duur: 16000, hoogte: 200, naam: 'Bootjes brengen mensen over een rivier. Hoe meer bootjes er varen, hoe meer mensen er per minuut overkomen.',
  teksten: ['Tussen twee oevers vaart één bootje. Er komen weinig mensen over.', 'Met meer bootjes komen er per minuut veel meer mensen aan de overkant.', 'In zuiver water varen bijna geen bootjes. In zout water zitten veel ionen. Die dragen de lading.', 'De meter kijkt hoeveel stroom er overkomt. Daaruit volgt hoeveel ionen er ongeveer zijn.'],
  teken(p, k) {
    const n = op([1, 5, 5, 5], k), ion = k(2); let s = vlak(46, 14, 268, 160, WATER, 0, WATER, 0) + vlak(8, 14, 40, 160, k(2) > .5 ? VAK : GROEN, 0) + vlak(312, 14, 40, 160, k(2) > .5 ? VAK : GROEN, 0); for (let i = 0; i < 5; i++) { const u = (p * .9 + i * .23) % 1, x = 66 + 228 * u, y = 34 + i * 30; s += schijn(klem(n - i), schijn(1 - ion, `<path d="M${f1(x - 18)} ${y - 8}H${f1(x + 10)}L${f1(x + 22)} ${y}L${f1(x + 10)} ${y + 8}H${f1(x - 18)}Z" fill="${HOUT}" stroke="${INKT}" stroke-width="2"/>` + rond(x - 8, y, 5, HEET) + rond(x + 5, y, 5, HEET)) + schijn(ion, rond(i % 2 ? x : 360 - x, y, 12, i % 2 ? HEET : '#fff') + tekst(i % 2 ? x : 360 - x, y + 6, i % 2 ? '+' : '−', { b: 1, s: 18 }))); }
    return s + tekst(180, 194, ion > .5 ? 'ionen tussen twee elektroden' : Math.round(n) === 1 ? '1 bootje' : '5 bootjes', { b: 1 });
  }
});

registreer({ 'meet-rietje': rietje, 'meet-toeter': toeter, 'meet-folie': folie, 'meet-tafel': tafel, 'meet-trap': trapmaat, 'meet-gang': gang, 'meet-stoelen': stoelen, 'meet-kampvuur': kampvuur, 'meet-papieren': papieren, 'meet-pingpong': pingpong, 'meet-carrousel': carrousel,
  'meet-boeken': boeken, 'meet-echo': echo, 'meet-plafond': plafond, 'meet-kauwgom': kauwgom, 'meet-spons': spons, 'meet-balans': balans, 'meet-helling': helling, 'meet-strand': strand, 'meet-scherm': scherm, 'meet-zijwind': zijwind, 'meet-hekje': hekje, 'meet-huisnummers': huisnummers,
  'meet-bus': buslus, 'meet-schommel': schommel, 'meet-paardje': paardje, 'meet-bellen': bellen, 'meet-lantaarn': lantaarn, 'meet-lift': lift, 'meet-suiker': suiker, 'meet-darts': darts, 'meet-schenken': schenken, 'meet-limonade': limonade, 'meet-veerboot': veerboot });
