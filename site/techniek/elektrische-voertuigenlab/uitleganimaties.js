/* Animaties bij de hulpknoppen van Elektrische auto (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, komma, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, pad, draai, stroom, tandwiel, wiel, auto, lamp, vat, bliksem, HEET, KOUD, GOED, FOUT } from '../mechanismenlab/animatiedelen.js';

export const draaiveld = maak({
  duur: 20000, hoogte: 214, naam: 'Zes elektromagneten in een kring gaan om de beurt aan. Een magneet in het midden draait mee.',
  teksten: ['Rond een draaibare magneet staan elektromagneten. Eén staat aan en trekt de magneet naar zich toe.', 'De volgende gaat aan en de vorige uit. De magneet draait een stukje mee.', 'Zo gaat het de hele kring rond. De magneten zelf staan stil, alleen het aan en uit loopt rond.', 'De inverter schakelt het aan en uit. Schakelt hij sneller, dan draait de motor sneller.'],
  teken(p, k) {
    const n = p < 1.5 ? klem(p - .5) * 1 : 1 + (p - 1.5) * 6, a = n * 60, aan = Math.round(n) % 6, cx = 126, cy = 106; let s = rond(cx, cy, 94, '#f4f6f9', ZACHT, 3);
    for (let i = 0; i < 6; i++) { const q = i === aan; s += draai(i * 60, cx, cy, vlak(cx - 15, cy - 92, 30, 28, q ? TWEE : ZACHT, 3) + lijn(cx - 15, cy - 82, cx + 15, cy - 82, VAK, 2) + lijn(cx - 15, cy - 74, cx + 15, cy - 74, VAK, 2)); }
    s += draai(a, cx, cy, vlak(cx - 11, cy - 54, 22, 54, HEET, 3) + vlak(cx - 11, cy, 22, 54, KOUD, 3) + tekst(cx, cy - 34, 'N', { b: 1 })) + rond(cx, cy, 5, INKT);
    s += k(3) > .02 ? schijn(k(3), vlak(256, 78, 90, 52, '#fff', 5) + tekst(301, 110, 'inverter', { b: 1 }) + pijl(254, 104, -30, 0, DONKER, 5)) : '';
    return s + tekst(290, 40, 'aan', { b: 1, k: DONKER }) + vlak(258, 28, 14, 14, TWEE, 2);
  }
});

export const vertraging = maak({
  duur: 18000, hoogte: 206, naam: 'Een klein tandwiel draait drie keer rond en het grote tandwiel één keer.',
  teksten: ['Het kleine tandwiel zit aan de motor en heeft 8 tanden. Het grote zit aan het wiel en heeft 24 tanden.', 'De motor draait één keer rond. Er schuiven 8 tanden voorbij. Het grote wiel is pas op een derde.', 'Pas na 3 rondjes van de motor is het grote wiel één keer rond.', 'Het wiel draait dus langzamer. Het draait wel drie keer zo krachtig.'],
  teken(p, k) {
    const m = op([0, 1, 3, 3], k), x1 = 74, x2 = 212, r1 = 38, r2 = 107; let s = `<g transform="translate(0 0)">` + tandwiel(x2, 106, 100, 24, -m * 120 + 180 + 7.5) + tandwiel(x1, 106, 38, 8, m * 360) + '</g>';
    s += tekst(48, 40, 'motor', { b: 1 }) + tekst(322, 194, 'wiel', { b: 1 }) + tekst(62, 176, `${komma(m)}×`, { b: 1, s: 18, k: DONKER }) + tekst(334, 40, `${komma(m / 3)}×`, { b: 1, s: 18, k: DONKER });
    return s + schijn(k(3), pijl(212, 146, 62, 0, HEET, 9) + tekst(212, 178, '3× zo krachtig', { b: 1, k: '#8c2f14' }));
  }
});

export const trappen = maak({
  duur: 16000, hoogte: 214, naam: 'Een fietser in de lichtste versnelling. Eerst gaat het prima, daarna kunnen de benen het niet meer bijhouden.',
  teksten: ['Je fietst in de lichtste versnelling. Optrekken gaat heel makkelijk.', 'Je gaat sneller. Je benen moeten steeds vlugger rond.', 'Op een gegeven moment kunnen je benen niet nog sneller. Harder fietsen lukt niet, hoe sterk je ook bent.', 'Een motor heeft ook zo’n grens: zijn hoogste toerental. Een grote overbrenging bereikt die grens eerder.'],
  teken(p, k) {
    const t = op([.15, .6, 1, 1], k), a = p * p * 500 + p * 200, y = 170, h = a * 1.6; let s = lijn(6, y, 354, y, INKT, 4) + wiel(60, y - 38, 36, h * .4, '#fff') + wiel(196, y - 38, 36, h * .4, '#fff');
    const cx = 122, cy = y - 34, q = b => [cx + 17 * Math.cos(b * Math.PI / 180), cy + 17 * Math.sin(b * Math.PI / 180)], z = [104, y - 104], heup = [106, y - 108];
    s += pad([[60, y - 38], [cx, cy], [104, y - 92], [60, y - 38]], VAK, 5) + pad([[cx, cy], [176, y - 90], [104, y - 88]], VAK, 5) + pad([[196, y - 38], [176, y - 100], [190, y - 104]], VAK, 5) + lijn(92, y - 95, 116, y - 95, INKT, 6);
    [0, 180].forEach((d, i) => { const v = q(a + d), kn = [(heup[0] + v[0]) / 2 + 20, (heup[1] + v[1]) / 2 - 8]; s += pad([heup, kn, v], i ? VAK : INKT, 7) + lijn(v[0] - 8, v[1] + 3, v[0] + 9, v[1] + 3, INKT, 4); });
    s += rond(cx, cy, 8, TWEE) + lijn(108, y - 104, 140, y - 140, VAK, 16) + lijn(138, y - 136, 186, y - 106, INKT, 6) + rond(150, y - 154, 13, '#e0ac85');
    s += vlak(262, 40, 30, 110, '#fff', 3) + vlak(262, 40 + 110 * (1 - t), 30, 110 * t, t > .98 ? FOUT : GOED, 3) + tekst(277, 28, 'grens', { b: 1, k: FOUT }) + tekst(277, 196, 'hoe snel je trapt', { b: 1 });
    return s;
  }
});

/** Wat er na elke stap over is als eerst 10% en dan 20% wegvalt. */
export const KETEN = [100, 90, 72];
export const emmerketen = maak({
  duur: 18000, hoogte: 206, naam: 'Een emmer water gaat van hand tot hand. Bij elke stap wordt er wat gemorst.',
  teksten: ['Een emmer met 100 bekers water gaat van hand tot hand.', 'De eerste morst 10%. Er zijn 90 bekers over: 100 × 0,9.', 'De tweede morst 20% van wat er nog is. Dat is 18. Er zijn 72 over: 90 × 0,8.', 'Daarom vermenigvuldig je de rendementen: 0,9 × 0,8 = 0,72. Dat is 72%.'],
  teken(p, k) {
    const u = [1, k(1), k(2)]; let s = lijn(6, 178, 354, 178, INKT, 4); const X = [56, 180, 304];
    KETEN.forEach((w, i) => { const x = X[i], h = 62 * w / 100; s += schijn(u[i], pad([[x - 28, 90], [x - 22, 166], [x + 22, 166], [x + 28, 90]], INKT, 3, '#fff') + pad([[x - 22 - 5 * h / 62, 165 - h], [x - 21, 165], [x + 21, 165], [x + 22 + 5 * h / 62, 165 - h]], WATER, 1, WATER, true) + pad([[x - 28, 90], [x - 22, 166], [x + 22, 166], [x + 28, 90]], INKT, 4) + tekst(x, 146, w, { b: 1, s: 18 })); });
    [[k(1), 118, '× 0,9'], [k(2), 242, '× 0,8']].forEach(([v, x, t], i) => { s += schijn(v, pijl(x - 26, 58, 52, 0, DONKER, 5) + tekst(x, 44, t, { b: 1, k: DONKER }) + [0, 1, 2].map(j => rond(x - 10 + j * 10, 172 - 6 * (j % 2), i ? 4.5 : 3, WATER, KOUD, 1.5)).join('')); });
    return s + schijn(k(3), tekst(180, 24, '0,9 × 0,8 = 0,72', { b: 1, s: 18 }));
  }
});

export const bakken = maak({
  duur: 20000, hoogte: 214, naam: 'Waterbakken naast elkaar en op elkaar. Naast elkaar wordt de inhoud groter, op elkaar wordt de hoogte groter.',
  teksten: ['Zie een cel als een bak water. De hoogte is de spanning, de inhoud is de capaciteit. Deze cel: 3 V en 2 Ah.', 'Zet er drie naast elkaar: parallel. De hoogte blijft 3 V. De inhoud wordt 6 Ah.', 'Zet er nog zo’n rij bovenop: serie. Nu is de hoogte 6 V.', 'Elke druppel van boven valt door beide lagen. Hij telt één keer mee. De capaciteit blijft 6 Ah.'],
  teken(p, k) {
    const a = k(1), b = k(2), bak = (x, y, u) => schijn(u, vlak(x, y - 52, 58, 52, WATER, 2) + bliksem(x + 29, y - 26, .8)); let s = lijn(20, 176, 340, 176, INKT, 4);
    s += bak(70, 174, 1) + bak(130, 174, a) + bak(190, 174, a); for (let i = 0; i < 3; i++) s += bak(70 + i * 60, 174 - 54 - 20 * (1 - b), b);
    const h = 52 + 54 * b; s += pijl(276, 174, 0, -h, DONKER, 4) + pijl(276, 174 - h, 0, h, DONKER, 4) + tekst(288, 150 - 30 * b, b > .5 ? '6 V' : '3 V', { a: 'start', b: 1, s: 18, k: DONKER });
    s += maat(70, 128 + 120 * a, 188, a > .5 ? '6 Ah' : '2 Ah', true); if (k(3) > .05) s += schijn(k(3), rond(160, 62 + 108 * ((p * 1.5) % 1), 7, HEET));
    return s;
  }
});

export const waterval = maak({
  duur: 16000, hoogte: 206, naam: 'Dezelfde hoeveelheid water valt van een lage en van een hoge rand op een schoepenrad.',
  teksten: ['Twee keer dezelfde bak water: evenveel lading, dus evenveel Ah.', 'Links valt het water 1 meter. Het rad draait een beetje.', 'Rechts valt hetzelfde water 3 meter. Het rad doet drie keer zo veel werk.', 'De hoogte is de spanning. Energie (Wh) is hoogte × hoeveelheid: spanning × lading.'],
  teken(p, k) {
    let s = lijn(6, 192, 354, 192, INKT, 4); [[90, 46, k(1), '1 m'], [260, 138, k(2), '3 m']].forEach(([x, h, u, t], i) => {
      const y = 172 - h; s += vlak(x - 62, y - 24, 46, 22, WATER, 0) + pad([[x - 62, y - 26], [x - 62, y], [x - 12, y]], INKT, 4) + (u > .03 ? stroom([[x - 8, y - 4], [x - 4, y + 8], [x - 4, 166]], 4 + i * 5, p * 1.6, KOUD, 4.5) : '') + draai(u * p * (i ? 600 : 200), x + 16, 170, [0, 60, 120].map(a => draai(a, x + 16, 170, lijn(x - 4, 170, x + 36, 170, VAK, 6))).join('')) + rond(x + 16, 170, 4, INKT) + pijl(x + 52, 188, 0, -h - 14, DONKER, 3) + tekst(x + 60, 182 - h / 2, t, { a: 'start', b: 1, k: DONKER }); });
    return s + schijn(k(2), tekst(98, 30, 'weinig energie', { b: 1 })) ;
  }
});

export const douche = maak({
  duur: 16000, hoogte: 206, naam: 'Een douche met een sterke straal. Als in de keuken ook een kraan opengaat, wordt de douchestraal zwakker.',
  teksten: ['Er wordt nog geen water gebruikt. In de leiding staat de volle druk.', 'Je doucht. Het water stroomt en onderweg raakt er wat druk weg in de leiding.', 'In de keuken gaat ook een kraan open. Er stroomt meer water, dus er gaat meer druk verloren.', 'De leiding is de weerstand binnen in de cel. Meer stroom geeft meer spanningsval.'],
  teken(p, k) {
    const a = k(1), b = k(2), kr = a * (1 - .4 * b), druk = 1 - .22 * a - .3 * b; let s = pad([[8, 40], [330, 40]], INKT, 14) + pad([[8, 40], [330, 40]], WATER, 8) + pad([[150, 40], [150, 66]], INKT, 10) + pad([[326, 40], [326, 74], [300, 74], [300, 84]], INKT, 10) + `<path d="M130 78Q132 64 150 64Q168 64 170 78Z" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`;
    if (a > .03) for (let i = 0; i < 5; i++) s += stroom([[136 + i * 7, 82], [128 + i * 11, 82 + 96 * (.45 + .55 * kr)]], 3 + Math.round(3 * kr), p * 2, KOUD, 1.5 + 2.2 * kr);
    if (b > .03) s += stroom([[300, 90], [300, 172]], 7, p * 2, KOUD, 4.5); s += pad([[266, 172], [272, 190], [328, 190], [334, 172]], INKT, 4) + tekst(150, 200, 'douche', { b: 1 });
    s += tekst(48, 74, 'druk', { b: 1 }) + vlak(34, 84, 28, 100, '#fff', 3) + vlak(34, 84 + 100 * (1 - druk), 28, 100 * druk, TWEE, 3);
    return s + tekst(250, 128, 'keuken', { b: 1 });
  }
});

export const rietjes = maak({
  duur: 18000, hoogte: 200, naam: 'Drinken door rietjes. Een lang rietje drinkt zwaarder, twee rietjes naast elkaar drinken lichter.',
  teksten: ['Je drinkt door één rietje. Dat rietje geeft wat weerstand.', 'Steek acht rietjes achter elkaar. Dat zuigt acht keer zo zwaar. Zo tel je cellen in serie op.', 'Neem nu twee van die lange rietjes naast elkaar. Elk rietje krijgt de helft. Dat zuigt twee keer zo licht.', 'Zo reken je ook: eerst keer het aantal in serie, dan delen door het aantal naast elkaar.'],
  teken(p, k) {
    const a = k(1), b = k(2), rij = (y, n) => { let r = ''; for (let i = 0; i < 8; i++) r += schijn(i ? n : 1, vlak(50 + i * 33, y, 31, 14, i % 2 ? '#fff' : ZACHT, 2)); return r + stroom([[50, y + 7], [50 + 31 + 231 * n, y + 7]], 3 + Math.round(6 * n), p * (1.6 - .9 * n), KOUD, 4); };
    let s = rij(66, a) + schijn(b, rij(96, 1)) + rond(24, 88, 20, '#e0ac85') + rond(38, 88, 4, FOUT);
    const w = op([1, 8, 4, 4], k); s += tekst(50, 150, 'weerstand', { a: 'start', b: 1 }) + vlak(136, 136, 200, 18, '#fff', 3) + vlak(136, 136, 200 * w / 8, 18, HEET, 3) + tekst(236, 180, `${komma(w, 0)} keer één rietje`, { b: 1 });
    return s + tekst(182, 46, b > .5 ? '8 achter elkaar, 2 naast elkaar' : a > .5 ? '8 achter elkaar' : '1 rietje', { b: 1 });
  }
});

export const glazen = maak({
  duur: 16000, hoogte: 200, naam: 'Vier glazen met verschillend veel water. De volste worden steeds een beetje leeggegoten.',
  teksten: ['Vier glazen zijn niet even vol. Je wilt ze gelijk krijgen, maar je mag niet overgieten.', 'Je giet uit het volste glas een beetje weg.', 'Daarna uit de volgende. Zo komen de volste glazen op de hoogte van het laagste.', 'Nu zijn ze gelijk. Er is wel water verspild. Bij een accu gaat het verschil weg als warmte.'],
  teken(p, k) {
    const h = [op([92, 78, 66, 66], k), op([84, 84, 66, 66], k), op([74, 74, 70, 66], k), 66]; let s = lijn(10, 160, 350, 160, INKT, 4) + lijn(24, 158 - 66, 336, 158 - 66, GOED, 2, ' stroke-dasharray="7 5"');
    h.forEach((v, i) => { const x = 40 + i * 76; s += vat(x, 158, 50, 112, v / 112); }); if (p > .5 && p < 1.4) s += pijl(65, 40, 0, -26, HEET, 5) + tekst(110, 24, 'eruit', { b: 1, k: HEET }); else if (p >= 1.5 && p < 2.6) s += pijl(141, 40, 0, -26, HEET, 5) + tekst(186, 24, 'eruit', { b: 1, k: HEET });
    return s + tekst(293, 184, 'het laagste', { b: 1, k: GOED }) + tekst(65, 184, 'het volste', { b: 1 });
  }
});

export const dynamo = maak({
  duur: 18000, hoogte: 206, naam: 'Een fietswiel met een dynamo. Zet je de dynamo tegen de band, dan brandt de lamp en remt het wiel af.',
  teksten: ['Een fietswiel draait vrij rond. De dynamo raakt de band nog niet.', 'Je klapt de dynamo tegen de band. De lamp gaat branden.', 'Het wiel gaat langzamer draaien. De energie voor de lamp komt uit het wiel.', 'Een elektromotor werkt ook als dynamo. De auto remt en de stroom gaat naar de accu.'],
  teken(p, k) {
    const a = k(1), v = p < 1 ? p * 700 : 700 + (1 - Math.exp(-(p - 1) * 1.1)) * 640, z = k(3); let s = wiel(110, 108, 78, v, '#fff', 4) + rond(110, 108, 88, 'none', INKT, 8), x = 212 + 14 * (1 - a);
    s += vlak(x - 12, 76, 26, 40, VAK, 5) + draai(0, x, 126, vlak(x - 9, 116, 18, 22, TWEE, 3)) + pad([[x + 14, 90], [280, 90], [290, 90]], INKT, 3);
    s += schijn(1 - z, lamp(306, 84, a * (1 - .25 * k(2)))) + schijn(z, vlak(284, 62, 60, 46, GOED, 5) + vlak(300, 54, 12, 8, INKT, 1) + vlak(320, 54, 12, 8, INKT, 1) + tekst(314, 91, 'accu', { b: 1, k: '#fff' }));
    return s + tekst(x + 18, 148, z > .5 ? 'motor' : 'dynamo', { a: 'start', b: 1 }) + (k(2) > .3 ? tekst(296, 190, 'wiel remt af', { b: 1, k: '#8c2f14' }) : '');
  }
});

export const overlopen = maak({
  duur: 16000, hoogte: 206, naam: 'Een lege en een bijna volle emmer krijgen water. In de volle emmer past bijna niets meer.',
  teksten: ['Twee emmers. De linker is halfvol, de rechter is bijna vol.', 'Je giet in allebei evenveel water. Links past het er makkelijk bij.', 'Rechts loopt het over. Dat water kun je niet bewaren.', 'Een bijna volle accu kan de remenergie niet meer kwijt. De remschijven moeten het dan doen.'],
  teken(p, k) {
    const u = k(1), o = k(2); let s = lijn(6, 184, 354, 184, INKT, 4) + vat(46, 182, 92, 100, .5 + .25 * u) + vat(222, 182, 92, 100, .92 + .08 * u);
    s += (p > .4 && p < 2.6 ? lijn(92, 30, 92, 182 - 100 * (.5 + .25 * u), KOUD, 7) + lijn(268, 30, 268, 84, KOUD, 7) : ''); if (o > .02) s += schijn(o, pad([[222, 82], [212, 88], [210, 180]], KOUD, 5) + pad([[314, 82], [324, 88], [326, 180]], KOUD, 5) + `<ellipse cx="268" cy="188" rx="74" ry="6" fill="${KOUD}"/>`);
    return s + tekst(92, 158, 'past', { b: 1, k: GOED }) + tekst(268, 146, 'vol', { b: 1 }) + schijn(k(3), tekst(92, 22, 'halfvolle accu', { b: 1 }) + tekst(268, 22, 'bijna volle accu', { b: 1 }));
  }
});

export const luchtblokken = maak({
  duur: 20000, hoogte: 214, naam: 'Een auto duwt per seconde twee blokken lucht weg. Twee keer zo snel duwt hij er vier weg, en elk blok krijgt een hardere duw.',
  teksten: ['Een auto duwt lucht opzij. In één seconde komt hij hier 2 blokken lucht tegen.', 'Rijdt hij twee keer zo snel, dan komt hij in één seconde 4 blokken tegen.', 'Elk blok moet ook nog twee keer zo snel opzij. Dat vraagt een twee keer zo harde duw.', 'Twee keer zo veel blokken en twee keer zo hard duwen: samen 2 × 2 keer zo veel kracht.'],
  teken(p, k) {
    const rij = (y, n, u, d, hard) => { let r = lijn(8, y + 4, 352, y + 4, INKT, 3); for (let i = 0; i < n; i++) r += schijn(u, vlak(124 + i * 54, y - 38, 48, 38, '#d8ecf7', 3, KOUD, 2) + pijl(148 + i * 54, y - 16, 0, -(hard ? 44 : 22), HEET, hard ? 6 : 4)); return r + auto(58, y + 2, p * 200 * d, VAK, .9); };
    let s = rij(76, 2, 1, 1, 0) + rij(178, 4, k(1), 2, k(2) > .5); s += tekst(290, 62, '1× zo snel', { b: 1 }) + schijn(k(1), tekst(66, 118, '2× zo snel', { b: 1 }));
    return s + tekst(180, 206, k(3) > .5 ? '2 keer zo veel blokken × 2 keer zo hard' : 'lucht in één seconde', { b: 1, k: k(3) > .5 ? DONKER : INKT });
  }
});

export const oppervlak = maak({
  duur: 16000, hoogte: 214, naam: 'Twee rechthoeken met de hoogte als vermogen en de breedte als tijd. De tweede is acht keer zo hoog en half zo breed.',
  teksten: ['Energie is vermogen × tijd. Teken het als een rechthoek: het vermogen is de hoogte, de tijd de breedte.', 'Rijd je twee keer zo snel, dan is het vermogen voor de lucht 8 keer zo hoog.', 'Je bent wel in de helft van de tijd klaar. De rechthoek wordt half zo breed.', 'Tel de hokjes: 2 bij de langzame auto en 8 bij de snelle. Dat is 4 keer zo veel energie.'],
  teken(p, k) {
    const h = 18, y = 182, br = 2 - k(2), n = 1 + 7 * k(1); let s = lijn(30, y, 330, y, INKT, 3); const hok = (x, i, j, u, kl) => schijn(u, vlak(x + i * 48, y - (j + 1) * h, 46, h - 2, kl, 1, INKT, 1.5));
    for (let i = 0; i < 2; i++) s += hok(50, i, 0, 1, TWEE); for (let j = 0; j < 8; j++) for (let i = 0; i < 2; i++) s += hok(210, i, j, klem(n - j) * (i ? klem(br - 1) : 1), HEET);
    return s + tekst(98, 204, 'langzaam', { b: 1 }) + tekst(258, 204, 'snel', { b: 1 }) + schijn(k(3), tekst(98, 146, '2 hokjes', { b: 1, k: DONKER }) + tekst(306, 90, '8 hokjes', { b: 1, k: '#8c2f14' })) + tekst(46, 24, 'hoogte = vermogen', { a: 'start', b: 1 }) + tekst(46, 44, 'breedte = tijd', { a: 'start', b: 1 });
  }
});

export const tandem = maak({
  duur: 20000, hoogte: 224, naam: 'Boven trapt iemand op een hometrainer die een fiets oplaadt. Onder trappen twee mensen op een tandem.',
  teksten: ['Twee mensen willen samen één fiets vooruit krijgen. Dat kan op twee manieren.', 'Serie: Sam trapt op een hometrainer en maakt stroom. Alleen de elektromotor drijft het wiel aan.', 'Parallel: op een tandem trappen ze allebei op hetzelfde wiel.', 'Sam is de brandstofmotor. Noor is de elektromotor. Bij parallel kunnen ze elk alleen of samen trappen.'],
  teken(p, k) {
    const a = k(1), b = k(2), m = k(3), f = p * 500; const kop = (x, y, l, kl) => rond(x, y - 52, 9, '#e0ac85') + lijn(x - 4, y - 24, x, y - 42, kl, 11) + pad([[x - 3, y - 24], [x + 10, y - 16 + 3 * Math.sin(f * .02)], [x + 6, y - 4]], INKT, 5) + tekst(x - 20, y - 46, l, { b: 1, a: 'end' });
    let s = tekst(14, 20, 'serie', { a: 'start', b: 1, k: DONKER }) + tekst(14, 130, 'parallel', { a: 'start', b: 1, k: DONKER });
    s += lijn(8, 100, 352, 100, INKT, 3) + lijn(8, 206, 352, 206, INKT, 3);
    s += schijn(.25 + .75 * a, rond(96, 82, 16, ZACHT) + kop(84, 98, m > .5 ? 'motor' : 'Sam', HEET) + pad([[116, 88], [150, 88], [150, 74], [196, 74]], TWEE, 4) + bliksem(172, 58, .9) + vlak(196, 62, 34, 24, KOUD, 4) + tekst(213, 79, 'M', { b: 1 }) + lijn(230, 74, 262, 76, INKT, 5) + wiel(284, 76, 22, a * f * .5, '#fff'));
    s += schijn(.25 + .75 * b, wiel(120, 184, 20, b * f * .5, '#fff') + wiel(284, 184, 20, b * f * .5, '#fff') + pad([[120, 184], [150, 168], [240, 168], [284, 184]], VAK, 5) + kop(162, 192, m > .5 ? 'brandstof' : 'Sam', HEET) + kop(222, 192, '', KOUD) + tekst(236, 146, m > .5 ? 'elektro' : 'Noor', { a: 'start', b: 1 }));
    return s;
  }
});

export const procent = maak({
  duur: 16000, hoogte: 200, naam: 'Een kleine en een grote accu verliezen allebei tien procent. Bij de grote is dat veel meer energie.',
  teksten: ['Een kleine accu bevat 1 kWh. Een grote bevat 15 kWh. Allebei zijn ze vol.', 'Beide zakken met 10%. Op het dashboard zie je hetzelfde getal.', 'Bij de kleine is dat 0,1 kWh. Bij de grote is het 1,5 kWh: vijftien keer zo veel.', 'Vergelijk daarom altijd kWh en niet alleen procenten.'],
  teken(p, k) {
    const u = .1 * k(1); let s = lijn(10, 164, 350, 164, INKT, 4) + vlak(50, 162 - 32, 32, 32, '#fff') + vlak(50, 162 - 32 * (1 - u), 32, 32 * (1 - u), GOED, 0) + vlak(58, 124, 16, 6, INKT, 1) + vlak(180, 162 - 122, 122, 122, '#fff') + vlak(180, 162 - 122 * (1 - u), 122, 122 * (1 - u), GOED, 0) + vlak(226, 32, 30, 8, INKT, 1);
    s += tekst(66, 186, '1 kWh', { b: 1 }) + tekst(241, 186, '15 kWh', { b: 1 }) + schijn(k(1), tekst(66, 112, '−10%', { b: 1, k: FOUT }) + tekst(334, 50, '−10%', { b: 1, k: FOUT }));
    return s + schijn(k(2), tekst(66, 92, '0,1 kWh', { b: 1, k: DONKER }) + tekst(241, 24, '1,5 kWh', { b: 1, k: DONKER }));
  }
});

registreer({ 'ev-draaiveld': draaiveld, 'ev-vertraging': vertraging, 'ev-trappen': trappen, 'ev-emmerketen': emmerketen, 'ev-bakken': bakken, 'ev-waterval': waterval, 'ev-douche': douche, 'ev-rietjes': rietjes, 'ev-glazen': glazen, 'ev-dynamo': dynamo, 'ev-overlopen': overlopen, 'ev-luchtblokken': luchtblokken, 'ev-oppervlak': oppervlak, 'ev-tandem': tandem, 'ev-procent': procent });
