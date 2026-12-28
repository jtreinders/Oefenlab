/* Animaties bij de hulpknoppen van Beton, balken en bruggen (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, pad, draai, zet, hand, HEET, HOUT, GOED, FOUT, KOUD, HUID } from '../mechanismenlab/animatiedelen.js';

export const spons = maak({
  duur: 16000, hoogte: 200, naam: 'Een spons met rechte strepen buigt door. Boven komen de strepen dichter bij elkaar, onder verder uit elkaar.',
  teksten: ['Teken rechte strepen op de zijkant van een spons en leg hem over twee blokjes.', 'Duw in het midden. Boven kruipen de strepen naar elkaar toe. Onder gaan ze uit elkaar.', 'Boven wordt de spons dus ingedrukt en onder uitgerekt. Een balk doet dat ook, alleen zie je het niet.'],
  teken(p, k) {
    const h = .95 * k(1), n = 24, L = 250, punt = (u, d) => { if (h < .01) return [180 + (u - .5) * L, 96 + d]; const R = L / h, a = (u - .5) * h, c = Math.cos(h / 2); return [180 + (R + d) * Math.sin(a), 126 - 30 * c + R * (1 - c) + d * Math.cos(a) + R * (Math.cos(a) - 1)]; };
    const rand = d => Array.from({ length: n + 1 }, (_, i) => punt(i / n, d)); let s = pad([...rand(-30), ...rand(30).reverse()], INKT, 3, '#f6dc7a', true);
    for (let i = 1; i < 10; i++) s += pad([punt(i / 10, -30), punt(i / 10, 30)], INKT, 2);
    s += pad([[44, 128], [72, 128], [72, 176], [44, 176]], INKT, 2, VAK, true) + pad([[288, 128], [316, 128], [316, 176], [288, 176]], INKT, 2, VAK, true) + lijn(8, 178, 352, 178, INKT, 4) + schijn(k(1), pijl(180, 34, 0, 46, INKT, 7));
    return s + schijn(k(1), pad(rand(-30), KOUD, 6) + pad(rand(30), HEET, 6)) + schijn(k(2), tekst(278, 40, 'ingedrukt: druk', { b: 1, k: '#146481' }) + tekst(180, 196, 'uitgerekt: trek', { b: 1, k: '#8c2f14' }));
  }
});

export const krijt = maak({
  duur: 16000, hoogte: 200, naam: 'Een stuk krijt. Samendrukken gaat goed, bij trekken breekt het meteen.',
  teksten: ['Een schoolkrijtje lijkt op beton: hard en bros.', 'Duw je de uiteinden naar elkaar toe, dan kan het veel hebben.', 'Trek je eraan, dan knapt het bijna meteen. Het rekt niet eerst uit.', 'Bij een balk die buigt, trekt er iets aan de onderkant. Daar scheurt beton dus het eerst.'],
  teken(p, k) {
    const d = k(1) * (1 - k(2)), t = k(2) * (1 - k(3)), b = k(3), g = 15 * klem((p - 1.7) * 3) * (1 - b); let s = '';
    const stuk = (x1, x2, l, r) => pad([[x1, 82], ...(r ? [[x2 - 3, 82], [x2 + 4, 92], [x2 - 4, 102], [x2 + 2, 112], [x2 - 2, 118]] : [[x2, 82], [x2, 118]]), ...(l ? [[x1 - 2, 118], [x1 + 2, 112], [x1 - 4, 102], [x1 + 4, 92], [x1 - 3, 82]] : [[x1, 118]])], INKT, 3, '#fbfbf6', true);
    s += schijn(1 - b, (g > 1 ? stuk(90 - g, 180 - g, 0, 1) + stuk(180 + g, 270 + g, 1, 0) : vlak(90 + 1.5 * d, 82, 180 - 3 * d, 36, '#fbfbf6', 3, INKT, 3)));
    s += schijn(d, pijl(28, 100, 52, 0, HEET, 8) + pijl(332, 100, -52, 0, HEET, 8) + tekst(180, 156, 'duwen: gaat goed', { b: 1, k: GOED }));
    s += schijn(t, pijl(66 - g, 100, -44, 0, HEET, 8) + pijl(294 + g, 100, 44, 0, HEET, 8) + tekst(180, 156, 'trekken: knapt', { b: 1, k: FOUT }));
    s += schijn(b, `<path d="M50 84Q180 112 310 84V122Q180 150 50 122Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="3"/>` + pijl(180, 34, 0, 54, INKT, 7) + pad([[180, 136], [177, 124], [183, 116]], FOUT, 4) + pijl(168, 156, -60, -5, HEET, 5) + pijl(192, 156, 60, -5, HEET, 5) + tekst(180, 190, 'onderaan: trek', { b: 1, k: HEET }));
    return s;
  }
});

export const chocola = maak({
  duur: 18000, hoogte: 200, naam: 'Een reep chocola breekt door. Met plakband eronder breekt hij ook, maar hij blijft aan elkaar.',
  teksten: ['Je legt een reep chocola over twee boeken en duwt in het midden.', 'De reep knapt en valt in tweeën. Zo breekt beton zonder staal.', 'Plak eerst plakband aan de onderkant. De chocola scheurt weer, maar het plakband houdt de stukken vast.', 'Het plakband is het betonstaal. Het zit onderin, want daar wordt getrokken.'],
  teken(p, k) {
    const br = k(1) * (1 - k(2)), tape = k(2), a = br * 24 + 7 * klem((p - 1.8) * 4) * tape; let s = vlak(36, 118, 70, 70, VAK, 3) + vlak(254, 118, 70, 70, VAK, 3) + lijn(8, 190, 352, 190, INKT, 4);
    const half = q => { let r = ''; for (let i = 0; i < 4; i++) r += vlak(q ? 182 + i * 25 : 78 + i * 25, 92, 25, 24, k(3) > .5 ? '#c4c9cf' : '#7a4a2b', 2, k(3) > .5 ? INKT : '#5a341c', 2); return r; };
    const z = 28 * br; s += zet(0, z, draai(a, 92, 116, half(0))) + zet(0, z, draai(-a, 268, 116, half(1)));
    if (tape > .05) { const y = 116 + 88 * Math.sin(a * Math.PI / 180); s += schijn(tape, pad([[80, 117], [180, y + 2], [280, 117]], k(3) > .5 ? HEET : TWEE, 6)); }
    s += pijl(180, 30, 0, 44 + z + a, HEET, 7);
    return s + (k(3) > .5 ? tekst(300, 84, 'beton', { b: 1 }) + tekst(180, 160, 'betonstaal', { b: 1, k: HEET }) : tape > .5 ? tekst(180, 160, 'plakband', { b: 1, k: DONKER }) : '');
  }
});

export const waarschuwing = maak({
  duur: 18000, hoogte: 214, naam: 'Twee balken onder een steeds zwaardere last. De ene buigt eerst ver door, de andere bezwijkt ineens.',
  teksten: ['Twee balken dragen dezelfde last. Links zit een normale hoeveelheid staal, rechts veel te veel.', 'De last wordt groter. Links rekt het staal uit. De balk buigt ver door en krijgt brede scheuren.', 'Iedereen ziet dat het misgaat en kan weg.', 'Rechts geeft het staal niet mee. Het beton bovenin verbrijzelt ineens, zonder waarschuwing.'],
  teken(p, k) {
    const a = 26 * k(1) + 8 * k(2), kapot = k(3); let s = '';
    const balk = (x, d, n, stuk) => { let r = `<path d="M${x} 90Q${x + 74} ${f1(90 + d * 2)} ${x + 148} 90V120Q${x + 74} ${f1(120 + d * 2)} ${x} 120Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="3"/><path d="M${x + 4} 113Q${x + 74} ${f1(113 + d * 2)} ${x + 144} 113" fill="none" stroke="${HEET}" stroke-width="${n}"/>`; if (d > 8) for (const q of [-26, 0, 26]) { const y = 120 + d * (1 - (q / 74) ** 2); r += lijn(x + 74 + q, y - 2, x + 74 + q * .92, y - 22, FOUT, 3); } if (stuk > .1) r += schijn(stuk, [30, 37, 44, 98, 105, 112].map((q, i) => pad([[x + q, 93 + (i % 2) * 8], [x + q + 9, 88 + (i % 3) * 6], [x + q + 7, 106 - (i % 2) * 4]], FOUT, 1.5, '#fff', true)).join('')); return r + pad([[x + 2, 122], [x - 8, 142], [x + 12, 142]], INKT, 2, VAK, true) + pad([[x + 146, 122], [x + 136, 142], [x + 156, 142]], INKT, 2, VAK, true); };
    const L = 12 + 16 * k(1) + 6 * k(2) + 6 * k(3); s += balk(18, a, 4, 0) + balk(196, 5 * k(1) + 6 * kapot, 11, kapot);
    s += vlak(92 - L / 2, 88 + a - L, L, L, INKT, 2) + vlak(270 - L / 2, 88 + 3 * k(1) + 6 * kapot - L, L, L, INKT, 2);
    return s + tekst(92, 26, 'gewoon staal', { b: 1 }) + tekst(270, 26, 'te veel staal', { b: 1 }) + schijn(k(2), tekst(92, 192, 'waarschuwt', { b: 1, k: GOED })) + schijn(kapot, tekst(270, 192, 'ineens stuk', { b: 1, k: FOUT }));
  }
});

export const boeken = maak({
  duur: 16000, hoogte: 200, naam: 'Een rij boeken wordt aan de uiteinden samengeknepen en in één keer opgetild.',
  teksten: ['Een rij losse boeken. Til je de buitenste twee op, dan vallen de andere eruit.', 'Knijp de rij hard samen, met je handen aan de uiteinden.', 'Nu kun je de hele rij optillen, alsof het één plank is.', 'De gespannen kabel is die knijpende hand. Beton dat goed wordt samengedrukt, gaat niet open.'],
  teken(p, k) {
    const n = k(1), t = 46 * k(2), b = k(3); let s = lijn(8, 178, 352, 178, INKT, 4); const kl = [HEET, KOUD, TWEE, GOED, VAK, '#c79ad0', HOUT];
    for (let i = 0; i < 7; i++) { const g = 6 * (1 - n), x = 180 + (i - 3.5) * (24 + g) + g / 2; s += b > .5 ? vlak(x, 176 - 84 - t, 24, 84, '#c4c9cf', 0, INKT, 2) : vlak(x, 176 - 84 - t, 24, 84, kl[i], 2, INKT, 2) + lijn(x + 6, 176 - 70 - t, x + 18, 176 - 70 - t, '#fff', 3); }
    const y = 136 - t, z = 84 + 21 * (1 - n) + 4; if (b < .5) s += hand(180 - z, y, 1) + zet(180 + z, y, `<g transform="scale(-1 1)">${hand(0, 0, 1)}</g>`);
    else s += lijn(80, y, 280, y, HEET, 5) + vlak(84, y - 14, 10, 28, INKT, 2) + vlak(266, y - 14, 10, 28, INKT, 2);
    if (n > .3) s += pijl(b > .5 ? 34 : 20, y - 34, 50, 0, HEET, 6) + pijl(b > .5 ? 326 : 340, y - 34, -50, 0, HEET, 6);
    return s + (b > .5 ? tekst(180, 34, 'gespannen kabel', { b: 1, k: HEET }) : '');
  }
});

export const handboog = maak({
  duur: 16000, hoogte: 200, naam: 'Een rechte lat met een touwtje eronder. Trek je het touwtje strak, dan buigt de lat omhoog.',
  teksten: ['Een rechte lat met onderaan een touwtje tussen de uiteinden.', 'Je trekt het touwtje strak. De uiteinden komen naar elkaar toe.', 'Het touw zit onder de lat. Daarom buigt het midden omhoog, net als bij een handboog.', 'Een kabel onder het midden doet dit met de balk. Leg je er een last op, dan zakt hij terug tot recht.'],
  teken(p, k) {
    const h = op([0, 18, 44, 6], k), d = h * .28, b = k(3), x1 = 50 + d, x2 = 310 - d; let s = '';
    s += `<path d="M${f1(x1)} 118Q180 ${f1(118 - 2 * h)} ${f1(x2)} 118" fill="none" stroke="${INKT}" stroke-width="${b > .5 ? 26 : 16}"/><path d="M${f1(x1)} 118Q180 ${f1(118 - 2 * h)} ${f1(x2)} 118" fill="none" stroke="${b > .5 ? '#c4c9cf' : HOUT}" stroke-width="${b > .5 ? 20 : 11}"/>`;
    s += lijn(x1, 118, x1, 140, INKT, 5) + lijn(x2, 118, x2, 140, INKT, 5) + lijn(x1, 138, x2, 138, HEET, 4);
    if (k(1) > .1) s += pijl(x1 + 6, 156, 42, 0, HEET, 5) + pijl(x2 - 6, 156, -42, 0, HEET, 5);
    if (h > 8 && b < .5) s += pijl(180, 92 - h, 0, -34, GOED, 5); if (b > .3) s += schijn(b, vlak(162, 64, 36, 34, VAK, 3) + pijl(222, 52, 0, 38, INKT, 5));
    return s + tekst(180, 186, b > .5 ? 'kabel + last = weer recht' : k(1) > .5 ? 'touwtje strak' : 'touwtje los', { b: 1 });
  }
});

export const voorraad = maak({
  duur: 18000, hoogte: 214, naam: 'De onderkant van een balk begint met 8 druk. De last haalt daar steeds iets af, tot er niets over is.',
  teksten: ['De kabel geeft de onderkant een voorraad druk mee. In dit voorbeeld is dat 8 MPa.', 'Een last trekt de onderkant uit elkaar. Dat kost eerst 3 van de voorraad. Er is nog 5 druk.', 'Een zwaardere last maakt de voorraad precies op. De onderkant voelt niets: 0 MPa.', 'Pas als er nog meer last bij komt, begint er echte trek in het beton.'],
  teken(p, k) {
    const v = op([8, 5, 0, -2], k), m = op([0, 1, 2.4, 3], k), y0 = 128, q = 11; let s = '';
    s += lijn(200, y0, 344, y0, INKT, 3) + vlak(240, v >= 0 ? y0 - v * q : y0, 54, Math.abs(v) * q, v >= 0 ? KOUD : FOUT, 0) + tekst(214, 44, 'druk', { b: 1, k: VAK }) + tekst(214, 158, 'trek', { b: 1, k: FOUT }) + tekst(267, v >= 0 ? y0 - v * q - 8 : y0 + 44, `${v < -.05 ? 'trek ' + komma(-v, 0) : komma(Math.abs(v), 0)}`, { b: 1, s: 18 }) + vlak(240, y0 - 8 * q, 54, 8 * q, 'none', 0, VAK, 1.5);
    s += vlak(20, 104, 150, 34, '#c4c9cf', 2) + lijn(20, 128, 170, 128, HEET, 4) + pad([[28, 140], [20, 156], [36, 156]], INKT, 2, VAK, true) + pad([[162, 140], [154, 156], [170, 156]], INKT, 2, VAK, true);
    for (let i = 0; i < 3; i++) s += schijn(klem(m - i), vlak(77, 82 - i * 23, 36, 21, VAK, 3)); if (v < -.5) s += lijn(95, 137, 95, 118, FOUT, 4);
    return s + tekst(95, 180, 'last op de balk', { b: 1 }) + tekst(267, 200, 'onderkant (MPa)', { b: 1 });
  }
});

export const verlies = maak({
  duur: 16000, hoogte: 200, naam: 'Een strak elastiek om een blok spons. De spons wordt iets korter en het elastiek wordt slapper.',
  teksten: ['Een strak elastiek knijpt een spons samen. Zo knijpt de kabel in het beton.', 'De spons wordt in de loop van de tijd een beetje korter. Beton doet dat ook: het krimpt.', 'Het elastiek hoeft nu minder ver uit te rekken. Het knijpt dus minder hard.', 'Dat heet voorspanverlies. De kabel wordt daarom vooraf extra strak gespannen.'],
  teken(p, k) {
    const w = 210 - 44 * k(1), x = 180 - w / 2, d = 5 + 4 * k(2), sl = 7 * k(2); let s = vlak(x, 62, w, 74, '#f6dc7a', 8, INKT, 3); for (let i = 0; i < 14; i++) s += rond(x + 14 + (i * 53) % (w - 28), 74 + (i * 29) % 50, 4, '#e2b93f', '#c99a1c', 1);
    s += `<path d="M${f1(x - 4)} 99Q${f1(x - 8)} ${f1(54 - sl)} 180 ${f1(54 - sl)}T${f1(x + w + 4)} 99Q${f1(x + w + 8)} ${f1(144 + sl)} 180 ${f1(144 + sl)}T${f1(x - 4)} 99Z" fill="none" stroke="${HEET}" stroke-width="${d}"/>`;
    const g = 64 - 34 * k(2); s += pijl(x - 14 - g, 99, g, 0, HEET, 7 - 3 * k(2)) + pijl(x + w + 14 + g, 99, -g, 0, HEET, 7 - 3 * k(2));
    return s + tekst(180, 184, k(2) > .5 ? 'knijpt minder hard' : 'knijpt hard', { b: 1, k: HEET });
  }
});

export const sneeuw = maak({
  duur: 16000, hoogte: 206, naam: 'Twee mensen in de sneeuw. Op gewone schoenen zakt iemand diep weg, op brede sneeuwschoenen niet.',
  teksten: ['Twee mensen zijn even zwaar. Ze staan straks op verse sneeuw.', 'Links gaat iemand op gewone schoenen staan. Hij zakt diep weg.', 'Rechts zijn de schoenen veel breder. Het gewicht is over meer sneeuw verdeeld.', 'Een muur zakt ook weg. Een brede strook eronder is zijn sneeuwschoen.'],
  teken(p, k) {
    const a = 46 * k(1), b = 7 * k(2), m = k(3); let s = vlak(0, 128, 360, 78, '#eaf3fa', 0, '#eaf3fa', 0) + lijn(0, 128, 360, 128, KOUD, 3);
    s += schijn(1 - m, vlak(72, 128, 36, a, '#c9dceb', 0, KOUD, 2) + popje(90, 124 + a, .95) + vlak(76, 124 + a, 28, 7, INKT, 3) + vlak(202, 128, 116, b, '#c9dceb', 0, KOUD, 2) + popje(260, 124 + b, .95) + vlak(204, 124 + b, 112, 8, HOUT, 4));
    s += schijn(m, vlak(78, 40, 24, 134, '#c4714f', 0) + vlak(248, 40, 24, 86, '#c4714f', 0) + vlak(206, 124, 108, 18, '#c4c9cf', 0) + [0, 1, 2, 3].map(i => lijn(78, 56 + i * 16, 102, 56 + i * 16, '#fff', 2) + lijn(248, 56 + i * 16, 272, 56 + i * 16, '#fff', 2)).join('') + tekst(90, 28, 'zonder strook', { b: 1 }) + tekst(260, 28, 'met strook', { b: 1 }));
    if (k(1) > .5) s += pijl(90, m > .5 ? 200 : 202, 0, -18, HEET, 9); if (k(2) > .5) s += [0, 1, 2, 3, 4].map(i => pijl(214 + i * 23, 168, 0, -18, HEET, 3)).join('') ;
    return s;
  }
});

export const tegels = maak({
  duur: 16000, hoogte: 200, naam: 'Een strook en een plaat van boven. Twee keer zo breed geeft de strook twee keer en de plaat vier keer zo veel tegels.',
  teksten: ['Je kijkt van boven. Links ligt een strook, rechts een plaat. Tel de tegels.', 'De strook wordt twee keer zo breed. Hij groeit maar één kant op: van 4 naar 8 tegels.', 'De plaat wordt ook twee keer zo breed. Hij groeit twee kanten op: van 4 naar 16 tegels.', 'Dezelfde last rust daardoor op vier keer zo veel grond.'],
  teken(p, k) {
    const q = 28, teg = (x, y, n, m, u, kl) => { let r = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) r += vlak(x + i * q, y + j * q, q - 2, q - 2, kl, 1, INKT, 1.5); return schijn(u, r); }; let s = '';
    s += teg(40, 34, 1, 4, 1, ZACHT) + teg(68, 34, 1, 4, k(1), TWEE) + teg(204, 34, 4, 4, k(2), TWEE) + teg(204, 34, 2, 2, 1, ZACHT);
    return s + tekst(68, 176, 'strook', { b: 1 }) + tekst(68, 28, k(1) > .5 ? '8 tegels' : '4 tegels', { b: 1, k: DONKER }) + tekst(260, 176, 'plaat', { b: 1 }) + tekst(260, 28, k(2) > .5 ? '16 tegels' : '4 tegels', { b: 1, k: DONKER });
  }
});

export const stok = maak({
  duur: 18000, hoogte: 214, naam: 'Een stok wordt in het zand geduwd. Zand tegen de zijkant en zand onder de punt houden hem tegen.',
  teksten: ['Je duwt op het strand een stok recht naar beneden in het zand.', 'Hoe dieper hij zit, hoe meer zand er tegen de zijkant klemt. Dat remt: dit is de wrijving.', 'Ook onder de punt duwt het zand terug.', 'Bij een heipaal tel je beide op: wrijving langs de schacht en kracht onder de punt.'],
  teken(p, k) {
    const d = op([24, 92, 108, 108], k), b = k(3); let s = vlak(0, 82, 360, 132, '#efdcae', 0, '#efdcae', 0) + lijn(0, 82, 360, 82, DONKER, 3); for (let i = 0; i < 50; i++) s += rond((i * 73) % 356 + 2, 90 + (i * 37) % 118, 1.8, '#c7a765', '#c7a765', 0);
    const x = 170, t = 20; s += pad([[x, 82 + d - 118], [x + t, 82 + d - 118], [x + t, 82 + d - 10], [x + t / 2, 82 + d], [x, 82 + d - 10]], INKT, 2.5, b > .5 ? '#c4c9cf' : HOUT, true) + pijl(180, Math.max(2, 82 + d - 160), 0, Math.min(38, 34 + d * .1), INKT, 7);
    const n = Math.floor((d - 14) / 20); for (let i = 0; i < n; i++) s += schijn(k(1), pijl(x - 10, 110 + i * 20, 0, -17, HEET, 4) + pijl(x + t + 10, 110 + i * 20, 0, -17, HEET, 4));
    s += schijn(k(2), pijl(180, 212, 0, -20, GOED, 8)) + schijn(k(1), tekst(76, 134, 'wrijving', { b: 1, k: '#8c2f14' })) + schijn(k(2), tekst(236, 206, 'punt', { b: 1, k: GOED }));
    return s;
  }
});

/** Plank van 3 m met een last van 300 N op afstand a van links: krachten links en rechts. */
export const dragen = a => ({ links: 300 * (1 - a / 3), rechts: 300 * a / 3 });
export const plank = maak({
  duur: 18000, hoogte: 206, naam: 'Twee mensen dragen een plank met een zware kist. Schuift de kist naar links, dan draagt de linker meer.',
  teksten: ['Sam en Noor dragen samen een plank. De kist van 300 N staat in het midden. Ieder draagt 150 N.', 'De kist schuift naar Sam. Sam voelt het meteen: hij draagt nu 200 N en Noor 100 N.', 'De kist staat bijna bij Sam. Sam draagt 250 N, Noor nog maar 50 N.', 'Samen is het steeds 300 N. De steunen onder een balk verdelen de last net zo.'],
  teken(p, k) {
    const a = op([1.5, 1, .5, .5], k), g = dragen(a), x1 = 66, x2 = 294, x = x1 + (x2 - x1) * a / 3; let s = lijn(8, 186, 352, 186, INKT, 4);
    s += popje(x1 - 22, 184, .92) + popje(x2 + 22, 184, .92) + lijn(x1 - 18, 126, x1, 112, INKT, 6) + lijn(x2 + 18, 126, x2, 112, INKT, 6) + vlak(x1 - 14, 100, x2 - x1 + 28, 10, HOUT, 2) + vlak(x - 24, 58, 48, 42, VAK, 3) + tekst(x, 84, '300', { b: 1, k: '#fff' });
    [[x1, g.links, 'Sam'], [x2, g.rechts, 'Noor']].forEach(([X, F, n], i) => { s += pijl(X + (i ? -14 : 14), 176, 0, -12 - F * .2, HEET, 3 + F / 50) + tekst(X + (i ? -30 : 30), 172, `${komma(F, 0)} N`, { a: i ? 'end' : 'start', b: 1, k: HEET }) + tekst(i ? 330 : 30, 70, n, { b: 1 }); });
    return s;
  }
});

export const snede = maak({
  duur: 20000, hoogte: 214, naam: 'Een plank wordt doorgezaagd. Een hand moet het losse stuk omhoog houden én tegen draaien tegenhouden.',
  teksten: ['Een plank steekt uit een muur. Aan het eind hangt een gewicht.', 'Stel je voor: je zaagt de plank door. Het losse stuk valt, tenzij jij het vasthoudt.', 'Je hand moet het stuk omhoog duwen. Dat is de dwarskracht V.', 'Je hand moet het ook tegenhouden met draaien. Dat is het buigend moment M. In een hele plank doet het hout dit zelf.'],
  teken(p, k) {
    const z = k(1), v = k(2), m = k(3), val = 14 * Math.sin(Math.PI * klem((p - .5) * 1)) * (p < 1.5 ? 1 : 0); let s = vlak(0, 24, 44, 160, VAK, 0) + vlak(44, 86, 100 + 26 * (1 - z), 18, HOUT, 0);
    const los = vlak(170, 86, 140, 18, HOUT, 0) + lijn(296, 104, 296, 130, INKT, 2.5) + vlak(276, 130, 40, 34, INKT, 4) + tekst(296, 152, 'last', { b: 1, s: 14, k: '#fff' }); s += draai(val, 170, 95, los);
    if (z > .1) s += schijn(z * (1 - z) * 4, lijn(158, 40, 158, 116, FOUT, 3)) + schijn(z, `<path d="M150 128Q148 112 160 108H196Q206 110 204 122L198 150H158Z" fill="${HUID}" stroke="${INKT}" stroke-width="2.5"/>` + vlak(156, 148, 44, 26, VAK, 4));
    s += schijn(v, pijl(214, 152, 0, -46, GOED, 7) + tekst(228, 146, 'V', { a: 'start', b: 1, s: 20, k: GOED }));
    s += schijn(m, `<path d="M212 62A34 34 0 0 0 150 56" fill="none" stroke="${HEET}" stroke-width="6" stroke-linecap="round"/>` + pijl(156, 48, -10, 16, HEET, 6) + tekst(182, 24, 'M', { b: 1, s: 20, k: HEET }));
    return s;
  }
});

export const liniaal = maak({
  duur: 16000, hoogte: 214, naam: 'Een liniaal plat en een liniaal op zijn kant over de tafelrand, met evenveel gewicht. De platte buigt ver door.',
  teksten: ['Twee dezelfde linialen steken over de rand van een tafel. De ene ligt plat, de andere staat op zijn kant.', 'Je hangt aan allebei hetzelfde gewicht.', 'De platte liniaal buigt ver door. De andere buigt bijna niet.', 'Er zit evenveel plastic in. Alleen de hoogte is anders. Daarom staan balken rechtop.'],
  teken(p, k) {
    const g = k(1), d = 12 * g + 32 * k(2); let s = ''; [[40, 5, d, 'plat'], [160, 20, 1.5 * g, 'op zijn kant']].forEach(([y, h, b, t]) => {
      s += vlak(8, y + h / 2, 110, 12, VAK, 0) + `<path d="M40 ${y}H118Q210 ${y} 286 ${f1(y + b)}" fill="none" stroke="${INKT}" stroke-width="${h + 4}"/><path d="M41 ${y}H118Q210 ${y} 285 ${f1(y + b)}" fill="none" stroke="${TWEE}" stroke-width="${h}"/>` + schijn(g, lijn(276, y + b + h / 2, 276, y + b + 18, INKT, 2.5) + vlak(264, y + b + 18, 24, 20, INKT, 3)) + tekst(176, y - h / 2 - 9, t, { b: 1 }); });
    return s;
  }
});

export const duikplank = maak({
  duur: 16000, hoogte: 214, naam: 'Iemand loopt over een duikplank naar het eind. De plank buigt door en trekt links aan de bout.',
  teksten: ['Een duikplank zit aan één kant vast. Dat heet een uitkraging.', 'Iemand loopt naar het eind. De plank buigt steeds verder door.', 'Links wil de plank omhoog komen. De bout trekt hem naar beneden en de steun duwt omhoog.', 'Die twee samen houden de plank tegen: een kracht en een moment. De bovenkant van de plank wordt uitgerekt.'],
  teken(p, k) {
    const u = k(1), x = 120 + 170 * u, b = 30 * u, y0 = 110, Y = X => y0 + b * klem((X - 96) / 214) ** 2; let s = vlak(0, 186, 360, 28, '#d5eaf6', 0, KOUD, 2) + vlak(24, 134, 90, 60, VAK, 3) + vlak(86, 116, 20, 18, INKT, 2);
    s += `<path d="M20 ${y0}H96Q203 ${y0} 310 ${f1(y0 + b)}" fill="none" stroke="${INKT}" stroke-width="13"/><path d="M21 ${y0}H96Q203 ${y0} 309 ${f1(y0 + b)}" fill="none" stroke="${HOUT}" stroke-width="8"/>` + lijn(34, 98, 34, 136, INKT, 6) + lijn(26, 98, 42, 98, INKT, 7) + popje(x, Y(x) - 6, .72);
    s += schijn(k(2), pijl(56, 62, 0, 40, HEET, 7) + tekst(56, 52, 'bout trekt', { b: 1, k: HEET }) + pijl(96, 176, 0, -38, GOED, 7) + tekst(126, 170, 'steun duwt', { a: 'start', b: 1, k: GOED }));
    return s + schijn(k(3), pijl(170, 92, -34, -2, DONKER, 5) + pijl(178, 92, 34, 4, DONKER, 5) + tekst(182, 76, 'uitgerekt', { b: 1, k: DONKER }));
  }
});

export const strips = maak({
  duur: 16000, hoogte: 200, naam: 'Een vierkant en een driehoek van kartonnen strips met splitpennen. Bij duwen klapt het vierkant scheef, de driehoek niet.',
  teksten: ['Maak van kartonnen strips en splitpennen een vierkant en een driehoek.', 'Duw tegen de zijkant. Het vierkant klapt scheef. Alleen de hoeken draaien, de strips blijven even lang.', 'Duw nu tegen de driehoek. Die blijft staan. Hij kan alleen van vorm veranderen als een strip breekt.', 'Daarom zit een vakwerk vol driehoeken. Elke staaf duwt of trekt in zijn eigen richting.'],
  teken(p, k) {
    const h = 40 * k(1) * Math.PI / 180, L = 96, dx = L * Math.sin(h), dy = L * Math.cos(h), x = 44, y = 166; const st = (a, b) => lijn(...a, ...b, INKT, 15) + lijn(...a, ...b, HOUT, 10), pen = a => rond(...a, 4.5, TWEE);
    const A = [x, y], B = [x + L, y], C = [x + L + dx, y - dy], D = [x + dx, y - dy]; let s = st(A, B) + st(B, C) + st(C, D) + st(D, A) + [A, B, C, D].map(pen).join(''); if (k(1) > .05 && p < 1.6) s += pijl(6 + dx, y - dy, 26, 0, HEET, 7);
    const E = [232, y], F = [328, y], G = [280, y - 83]; s += st(E, F) + st(F, G) + st(G, E) + [E, F, G].map(pen).join(''); if (k(2) > .05) s += pijl(228, y - 83, 38, 0, HEET, 7);
    return s + tekst(92, 194, k(1) > .5 ? 'klapt scheef' : 'vierkant', { b: 1, k: k(1) > .5 ? FOUT : INKT }) + tekst(280, 194, k(2) > .5 ? 'blijft staan' : 'driehoek', { b: 1, k: k(2) > .5 ? GOED : INKT });
  }
});

export const knik = maak({
  duur: 16000, hoogte: 206, naam: 'Een lange liniaal en een kort stukje worden van boven ingeduwd. De lange buigt opzij, het korte stuk blijft recht.',
  teksten: ['Zet een lange liniaal rechtop en duw van boven. Doe hetzelfde met een kort stukje.', 'Je duwt wat harder. De lange liniaal schiet opzij. Het korte stukje blijft recht.', 'De liniaal is niet kapot. Laat je los, dan is hij weer recht. Toch draagt hij niets meer.', 'Dat is knikken. Een lange, dunne drukstaaf heeft er veel meer last van dan een korte of dikke.'],
  teken(p, k) {
    const b = op([0, 46, 0, 46], k), z = b * .22, los = k(2) * (1 - k(3)); let s = lijn(20, 190, 340, 190, INKT, 4);
    s += `<path d="M110 188Q${f1(110 + 2 * b)} ${f1((188 + 46 + z) / 2)} 110 ${f1(46 + z)}" fill="none" stroke="${INKT}" stroke-width="11"/><path d="M110 187Q${f1(110 + 2 * b)} ${f1((188 + 46 + z) / 2)} 110 ${f1(47 + z)}" fill="none" stroke="${TWEE}" stroke-width="7"/>` + vlak(252, 142, 9, 46, TWEE, 1);
    s += schijn(1 - los, pijl(110, 4 + z, 0, 38, HEET, 7) + pijl(256, 98, 0, 38, HEET, 7));
    return s + tekst(110, 26, los > .5 ? 'losgelaten: weer recht' : '', { b: 1 }) + tekst(46, 126, 'lang', { b: 1 }) + tekst(300, 170, 'kort', { b: 1 });
  }
});

export const papierboog = maak({
  duur: 16000, hoogte: 206, naam: 'Een strook karton staat als boog tussen twee boeken. Zonder de boeken schuift hij plat.',
  teksten: ['Buig een strook karton tot een boog en zet hem op tafel. Duw er zacht op.', 'De voeten schuiven naar buiten en de boog zakt in.', 'Zet aan elke kant een zwaar boek. De voeten kunnen niet weg. Nu draagt de boog wel.', 'De boeken zijn de landhoofden. De boog duwt schuin naar beneden én naar buiten.'],
  teken(p, k) {
    const h = op([92, 34, 92, 92], k), x = op([80, 40, 80, 80], k), b = k(2); let s = lijn(6, 178, 354, 178, INKT, 4);
    s += `<path d="M${f1(x)} 176C${f1(x + 20)} ${f1(176 - h * 1.33)} ${f1(340 - x)} ${f1(176 - h * 1.33)} ${f1(360 - x)} 176" fill="none" stroke="${INKT}" stroke-width="12"/><path d="M${f1(x)} 176C${f1(x + 20)} ${f1(176 - h * 1.33)} ${f1(340 - x)} ${f1(176 - h * 1.33)} ${f1(360 - x)} 176" fill="none" stroke="${HOUT}" stroke-width="7"/>` + pijl(180, 176 - h - 58 + 6, 0, 42, INKT, 7);
    s += schijn(b, vlak(18, 116, 54, 60, k(3) > .5 ? '#c4c9cf' : KOUD, 3) + vlak(288, 116, 54, 60, k(3) > .5 ? '#c4c9cf' : KOUD, 3));
    if (k(1) > .1 && b < .5) s += pijl(x + 34, 160, -46, 0, HEET, 6) + pijl(326 - x, 160, 46, 0, HEET, 6); if (b > .6) s += pijl(116, 146, -36, 20, HEET, 6) + pijl(244, 146, 36, 20, HEET, 6);
    return s + (k(3) > .5 ? tekst(48, 104, 'landhoofd', { b: 1, s: 14 }) + tekst(312, 104, 'landhoofd', { b: 1, s: 14 }) : '');
  }
});

/** Trekkracht in elk van de twee helften van een waslijn met een last van 20 N, bij een helling in graden. */
export const lijnkracht = hoek => 10 / Math.sin(hoek * Math.PI / 180);
export const waslijn = maak({
  duur: 18000, hoogte: 206, naam: 'Een waslijn met een natte jas. Hoe strakker en vlakker de lijn, hoe harder hij aan de palen trekt.',
  teksten: ['Een natte jas van 20 N hangt aan een slappe waslijn. Elke helft trekt met ongeveer 14 N aan zijn paal.', 'Je trekt de lijn strakker. De jas hangt hoger, maar elke helft trekt nu met bijna 30 N.', 'Bijna vlak trekt elke helft met meer dan 100 N, voor dezelfde jas!', 'Helemaal vlak lukt nooit. Een vlakke hoofdkabel trekt dus veel harder aan zijn ankers dan een diepe.'],
  teken(p, k) {
    const a = op([45, 20, 5, 5], k), F = lijnkracht(a), d = 130 * Math.tan(a * Math.PI / 180), buig = Math.min(9, F / 13); let s = lijn(6, 192, 354, 192, INKT, 4) + pad([[50, 190], [50 + buig * .3, 110], [50 + buig, 34]], HOUT, 9) + pad([[310, 190], [310 - buig * .3, 110], [310 - buig, 34]], HOUT, 9);
    const y = Math.min(150, 36 + d * .72); s += lijn(50 + buig, 36, 180, y, INKT, 3) + lijn(310 - buig, 36, 180, y, INKT, 3) + zet(180, y, `<path d="M-6 0L-22 10L-28 34L-18 36L-15 26V46H15V26L18 36L28 34L22 10L6 0Z" fill="${VAK}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`, .8);
    const l = Math.hypot(130, y - 36), q = Math.min(96, F * .82 + 8); s += pijl(54 + buig, 36, 130 / l * q, (y - 36) / l * q, HEET, 5) + pijl(306 - buig, 36, -130 / l * q, (y - 36) / l * q, HEET, 5);
    return s + tekst(180, 20, `elke helft: ${F > 100 ? '115' : Math.round(F)} N`, { b: 1, k: HEET });
  }
});

registreer({ 'bouw-spons': spons, 'bouw-krijt': krijt, 'bouw-chocola': chocola, 'bouw-waarschuwing': waarschuwing, 'bouw-boeken': boeken, 'bouw-handboog': handboog, 'bouw-voorraad': voorraad, 'bouw-verlies': verlies, 'bouw-sneeuw': sneeuw, 'bouw-tegels': tegels, 'bouw-stok': stok, 'bouw-plank': plank, 'bouw-snede': snede, 'bouw-liniaal': liniaal, 'bouw-duikplank': duikplank, 'bouw-strips': strips, 'bouw-knik': knik, 'bouw-papierboog': papierboog, 'bouw-waslijn': waslijn });
