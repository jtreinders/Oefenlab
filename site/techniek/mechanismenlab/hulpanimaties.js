/* Meer animaties bij de hulpknoppen van Overbrengingen en lagers (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, OLIE, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from './animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, op, schijn, draai, pad, stroom, wiel, assen } from './animatiedelen.js';

export const oliefilm = maak({
  duur: 16000, hoogte: 200, naam: 'Een kogel rolt over een ring en trekt olie mee. De olie tilt de kogel een heel klein beetje op, zoals water een autoband.',
  teksten: ['Een kogel in een lager. Op de ring ligt een heel dun laagje olie.', 'De kogel rolt en trekt olie mee de smalle spleet in.', 'De olie kan niet snel genoeg weg. Ze tilt de kogel op. De spleet is hier veel te groot getekend.', 'Bij een autoband op een plas gebeurt hetzelfde. Op de weg is dat gevaarlijk, in een lager wil je het juist.'],
  teken(p, k) {
    const t = k(2) * 13, a = k(3), r = 1.5 * p; const olie = a > .5 ? WATER : OLIE; let s = vlak(0, 160, 360, 34, '#a9b4c0', 0) + vlak(0, 146, 360, 14, olie, 0, olie, 0); const B = [[250, 128], [218, 146], [190, 155], [150, 155], [110, 153]];
    s += schijn(klem(p * 2), `<path d="M250 146Q232 118 214 118L176 ${f1(159 - t)}H250Z" fill="${olie}"/>` + stroom(B, 6, p * 3, a > .5 ? KOUD : DONKER, 4)); s += schijn(1 - a, rond(176, 92 - t + 6, 62, '#dbe3ec', INKT, 4) + draai(r * 200, 176, 98 - t, lijn(176, 98 - t, 176, 52 - t, INKT, 4)) + tekst(14, 60, 'kogel', { a: 'start', b: 1 })) + schijn(a, rond(176, 98 - t, 62, '#2f3b4c', INKT, 4) + rond(176, 98 - t, 34, ZACHT) + draai(r * 200, 176, 98 - t, lijn(176, 68 - t, 176, 128 - t, INKT, 4)) + tekst(14, 60, 'autoband', { a: 'start', b: 1 }));
    s += tekst(12, 182, a > .5 ? 'weg' : 'ring', { a: 'start', b: 1 }) + tekst(348, 140, a > .5 ? 'water' : 'olie', { a: 'end', b: 1, k: a > .5 ? '#146481' : DONKER }); return s + (t > 3 ? pijl(282, 150, 0, -46, GOED, 6) + tekst(300, 112, 'tilt op', { a: 'start', b: 1, k: GOED, s: 14 }) : '');
  }
});

/** Tijd tussen twee tikken (s) bij n kogels per seconde. */
export const tussentijd = n => 1 / n;
export const tikken = maak({
  duur: 16000, hoogte: 206, naam: 'Kogels rollen één voor één over een putje in de ring. Elke kogel geeft een tik, steeds 0,05 seconde na de vorige.',
  teksten: ['Er zit een putje in de ring. De kogels rollen er één voor één overheen.', 'Elke kogel geeft een tik. In de grafiek is dat een piek.', 'Er komen 20 kogels per seconde langs. Tussen twee tikken zit dus 1 : 20 = 0,05 s.', 'De pieken komen steeds na dezelfde tijd terug. Dan komt de tik van één vaste plek.'],
  teken(p, k) {
    const ver = p * 1.6, stap = 78; let s = `<path d="M0 84H166Q180 100 194 84H360V108H0Z" fill="#a9b4c0" stroke="${INKT}" stroke-width="2.5"/>` + tekst(180, 128, 'putje', { b: 1 }); for (let i = -3; i < 7; i++) { const x = 180 + (ver - i) * stap; const d = Math.exp(-(((x - 180) / 12) ** 2)) * 7; if (x > -30 && x < 390) s += rond(x, 60 + d, 23, d > 3 ? TWEE : ZACHT, INKT, 3) + draai(x * 2.5, x, 60 + d, lijn(x, 60 + d, x + 17, 60 + d, INKT, 2)); }
    s += lijn(20, 186, 340, 186, INKT, 2.5) + tekst(342, 204, 'tijd', { a: 'end', s: 14 }); for (let i = 0; i < 5; i++) if (ver > i) s += pad([[40 + i * 60 - 5, 186], [40 + i * 60, 146], [40 + i * 60 + 5, 186]], HEET, 3.5); return s + (p > 1.6 ? maat(40, 100, 160, '', true) + tekst(108, 166, '0,05 s', { a: 'start', b: 1 }) : '');
  }
});

/** Energie in het vliegwiel (J) na elke stap: motor 120 en 40, last 90. */
export const SPAAR = [500, 500 + 120 - 90, 530 + 40 - 90];
export const spaarpot = maak({
  duur: 18000, hoogte: 206, naam: 'Een vliegwiel als spaarpot met 500 joule. Eerst komt er meer in dan eruit gaat, daarna minder. De last krijgt steeds 90 joule.',
  teksten: ['In het draaiende vliegwiel zit 500 J, als geld op een spaarrekening.', 'De motor levert 120 J. De last vraagt 90 J. Er komt 30 J bij: het wiel draait iets sneller.', 'Nu levert de motor maar 40 J. Het wiel legt er 50 J bij en draait iets langzamer.', 'De last merkte er niets van. Die kreeg twee keer 90 J.'],
  teken(p, k) {
    const f = Math.round(p), E = op([500, 530, 480, 480], k), M = ['', '120 J', '40 J', ''][f]; let s = wiel(180, 80, 56, p * 420 + (f === 1 ? 20 : 0), ZACHT, 3) + rond(180, 80, 24, '#fff') + tekst(180, 85, `${Math.round(E)}`, { b: 1 }) + tekst(48, 34, 'motor', { b: 1 }) + tekst(312, 34, 'last', { b: 1 }) + vlak(16, 46, 64, 60, '#fff', 6) + vlak(280, 46, 64, 60, '#fff', 6);
    if (M) s += tekst(48, 82, M, { b: 1, s: 18 }) + pijl(86, 80, 32, 0, GOED, f === 1 ? 11 : 4); if (f) s += tekst(312, 82, '90 J', { b: 1, s: 18 }) + pijl(242, 80, 32, 0, HEET, 8); s += vlak(60, 166, 240, 20, '#fff', 3) + vlak(60, 166, (E - 400) * 1.5, 20, TWEE, 3) + lijn(210, 160, 210, 192, INKT, 2, ' stroke-dasharray="4 4"'); return s + tekst(180, 158, `in het wiel: ${Math.round(E)} J`, { b: 1, k: E > 505 ? GOED : E < 495 ? FOUT : INKT });
  }
});

/** Hoek van de tussenas (graden) bij hoek a van de eerste as, onder een knik b; en terug via de tweede koppeling. */
const R = Math.PI / 180;
export const tussen = (a, b) => { const v = Math.atan2(Math.sin(a * R) * Math.cos(b * R), Math.cos(a * R)) / R; return v + 360 * Math.round((a - v) / 360); };
export const terug = (m, b) => { const v = Math.atan2(Math.sin(m * R) / Math.cos(b * R), Math.cos(m * R)) / R; return v + 360 * Math.round((m - v) / 360); };
export const twee = maak({
  duur: 18000, hoogte: 206, naam: 'Drie assen met twee cardankoppelingen. De eerste as draait gelijkmatig, de tussenas ongelijkmatig en de laatste weer gelijkmatig.',
  teksten: ['De eerste as draait gelijkmatig. De wijzer maakt steeds even grote stappen.', 'Na de eerste koppeling draait de tussenas ongelijkmatig: soms sneller, soms langzamer.', 'De tweede koppeling doet precies het omgekeerde.', 'De laatste as draait daardoor weer gelijkmatig.'],
  teken(p, k) {
    const a = p * 330 + 20, b = 48, m = tussen(a, b), u = terug(m, b), X = [62, 180, 298], N = ['eerste as', 'tussenas', 'laatste as'], H = [a, m, u]; const v = x => { const c = Math.cos(b * R), z = x * R; return c / (1 - Math.sin(b * R) ** 2 * Math.cos(z) ** 2); };
    let s = pad([[10, 30], [120, 30]], VAK, 10) + pad([[120, 30], [240, 74]], TWEE, 10) + pad([[240, 74], [350, 74]], VAK, 10) + [[120, 30], [240, 74]].map(([x, y]) => rond(x, y, 11, '#fff', INKT, 4) + draai(m, x, y, lijn(x - 7, y, x + 7, y, INKT, 3) + lijn(x, y - 7, x, y + 7, INKT, 3))).join('');
    H.forEach((h, i) => { const zien = i < 1 || i === 1 && k(1) > .05 || i === 2 && k(2) > .05; if (!zien) return; const f = i === 1 ? v(a) : 1; s += rond(X[i], 138, 30, i === 1 ? '#fdeabf' : '#fff', INKT, 3) + draai(h, X[i], 138, lijn(X[i], 138, X[i] + 24, 138, INKT, 4)) + tekst(X[i], 188, N[i], { b: 1 }) + vlak(X[i] + 36, 166 - 36 * f, 12, 36 * f, i === 1 ? HEET : GOED, 2); }); return s + tekst(180, 204, k(1) < .5 ? 'balkje = snelheid' : k(3) > .5 ? 'erin en eruit gelijk' : 'balkje = snelheid', { s: 14 });
  }
});

export const bout = maak({
  duur: 16000, hoogte: 190, naam: 'Een bout draait en een moer die niet mag meedraaien schuift op. Elke omwenteling is 5 millimeter, na drie is het 15.',
  teksten: ['Een bout met een moer. Houd de moer vast, zodat hij niet meedraait.', 'Draai de bout één keer rond. De moer schuift 5 mm op.', 'Nog een keer rond: samen 10 mm.', 'Na 3 omwentelingen is de moer 3 × 5 = 15 mm verder. De slede in het lab zit aan zo’n moer vast.'],
  teken(p, k) {
    const n = p, S = 48, x = 112 + n * S, h = n * 360; let s = lijn(20, 146, 340, 146, INKT, 2.5) + [0, 1, 2, 3].map(i => lijn(136 + i * S, 140, 136 + i * S, 152, INKT, 2.5) + tekst(136 + i * S, 170, `${i * 5}`, { b: 1, k: Math.round(p) === i ? GOED : INKT })).join('') + tekst(322, 170, 'mm', { b: 1 });
    s += pad([[8, 44], [44, 44], [44, 104], [8, 104]], INKT, 3, VAK, true) + lijn(26, 74, 26, 74 - 28 * Math.cos(h * Math.PI / 180), TWEE, 5) + rond(26, 74 - 28 * Math.cos(h * Math.PI / 180), 5, TWEE) + vlak(44, 58, 290, 32, ZACHT, 0); for (let i = -1; i < 7; i++) { const g = 56 + (i + ((n % 1) + 1) % 1) * S; if (g > 46 && g + 14 < 334) s += lijn(g, 88, g + 14, 60, INKT, 4); }
    s += vlak(x, 38, 48, 72, TWEE, 4, INKT, 3) + lijn(x + 24, 110, x + 24, 138, GOED, 4); return s + tekst(x + 24, 28, 'moer', { b: 1 }) + (p > .1 ? tekst(26, 128, `${Math.round(n * 10) / 10}`.replace('.', ',') + '×', { b: 1 }) : '');
  }
});

/** Trilling (mm/s) na t uur. */
export const trilling = t => 2 + .003 * t;
export const trend = maak({
  duur: 16000, hoogte: 212, naam: 'Drie metingen van de trilling op een rechte lijn. Doorgetrokken raakt de lijn de grens van 3,5 na 500 uur.',
  teksten: ['Drie metingen: 2,0, 2,3 en 2,6 mm/s. De grens is 3,5.', 'Trek een lijn door de punten. Per 100 uur komt er 0,3 bij.', 'Trek de lijn door tot de grens. Er moet nog 0,9 bij: dat is 3 × 0,3.', 'Vanaf nu duurt dat nog ongeveer 300 uur. Vervang het lager vóór die tijd.'],
  teken(p, k) {
    const X = t => 50 + t * .52, Y = v => 170 - (v - 1.5) * 62; let s = assen(50, 170, 296, 156) + [0, 100, 200, 300, 400, 500].map(t => tekst(X(t), 190, `${t}`, { s: 14 })).join('') + tekst(350, 206, 'uur', { a: 'end', s: 14 }) + [2, 3].map(v => tekst(42, Y(v) + 5, `${v},0`, { a: 'end', s: 14 })).join('') + lijn(50, Y(3.5), 346, Y(3.5), FOUT, 3, ' stroke-dasharray="8 6"') + tekst(58, Y(3.5) - 7, 'grens 3,5 mm/s', { a: 'start', b: 1, k: FOUT });
    const e = 200 * k(1) + 300 * k(2); if (k(1) > .02) s += lijn(X(0), Y(2), X(Math.min(200, e)), Y(trilling(Math.min(200, e))), VAK, 4) + (e > 200 ? lijn(X(200), Y(2.6), X(e), Y(trilling(e)), HEET, 4, ' stroke-dasharray="3 8"') : ''); s += [0, 100, 200].map(t => rond(X(t), Y(trilling(t)), 6, TWEE)).join(''); if (k(2) > .95) s += rond(X(500), Y(3.5), 7, FOUT); return s + schijn(k(3), maat(X(200), X(500), 150, 'nog 300 uur') );
  }
});

registreer({ 'mech-oliefilm': oliefilm, 'mech-tikken': tikken, 'mech-spaarpot': spaarpot, 'mech-twee-cardans': twee, 'mech-bout': bout, 'mech-trend': trend });
