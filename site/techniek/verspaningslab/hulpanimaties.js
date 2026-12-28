/* Meer animaties bij de hulpknoppen van Draaien, frezen en slijpen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, HOUT, schijn, draai, pad, wiel, kruis } from '../mechanismenlab/animatiedelen.js';

export const spaankleur = maak({
  duur: 16000, hoogte: 206, naam: 'Een beitel snijdt een spaan van een draaiend werkstuk. Bij een hogere snelheid wordt de spaan blauw. De warmte vliegt met de spaan weg.',
  teksten: ['Een beitel op de draaibank. De spaan glimt: hij bleef niet zo heet.', 'Het werkstuk draait sneller. De spaan wordt ongeveer 300 °C en krijgt een blauwe kleur.', 'Dat blauw is een dun laagje oxide. Het ontstaat door de hitte.', 'De warmte vliegt met de spaan weg. Beitel en werkstuk blijven koeler. Pak een spaan nooit vast!'],
  teken(p, k) {
    const b = k(1), h = p < 1 ? p * 200 : 200 + (p - 1) * 620, kl = b > .5 ? '#2f64b0' : '#cfd8e2'; let s = wiel(110, 104, 74, -h, '#c9d2dc', 3) + pad([[186, 104], [250, 96], [340, 96], [340, 132], [206, 132]], INKT, 3, VAK, true) + tekst(280, 120, 'beitel', { b: 1, k: '#fff' }); const P = Array.from({ length: 46 }, (_, i) => { const u = i / 45, r = 6 + 24 * u, z = u * 12 + p * 3; return [214 + 18 * u + r * Math.cos(z) * u ** .4, 92 - 52 * u + r * .7 * Math.sin(z) * u ** .4]; }); s += pad([[185, 104], ...P], INKT, 9) + pad([[185, 104], ...P], kl, 5.5); if (k(3) > .3) s += [[262, 26], [276, 44], [262, 62]].map(([x, y], i) => pad([[x, y], [x + 8, y - 4], [x + 14, y + 4], [x + 24, y]], HEET, 3)).join('');
    return s + tekst(110, 200, b > .5 ? 'draait sneller' : 'draait langzaam', { b: 1, s: 14 }) + tekst(252, 170, b > .5 ? '± 300 °C' : 'minder heet', { b: 1, s: 18, k: b > .5 ? FOUT : INKT }) + (k(3) > .5 ? kruis(300, 188, 6) + tekst(314, 193, 'heet', { a: 'start', b: 1, k: FOUT }) : '') + tekst(298, 88, b > .5 ? 'blauwe spaan' : 'glimmende spaan', { b: 1, s: 14 });
  }
});

export const vonken = maak({
  duur: 16000, hoogte: 206, naam: 'Een slijpschijf haalt heel kleine spaantjes van staal. Die verbranden in de lucht: dat zijn de vonken. Bij aluminium zie je geen vonken.',
  teksten: ['De slijpschijf bestaat uit harde korrels. Elke korrel haalt een heel klein spaantje weg.', 'Die spaantjes van staal zijn gloeiend heet. Het ijzer verbrandt in de lucht: vonken!', 'Kijk vergroot: een vonk is dus een brandend spaantje, geen stukje van de schijf.', 'Bij aluminium komen er ook spaantjes af, maar je ziet geen vonken.'],
  teken(p, k) {
    const z = k(2) * (1 - k(3)), al = k(3), v = k(1) * (1 - al); let s = wiel(110, 78, 60, p * 900, HOUT, 2) + Array.from({ length: 20 }, (_, i) => { const a = i * 18 * Math.PI / 180 + p * 15; return vlak(110 + 60 * Math.cos(a) - 3, 78 + 60 * Math.sin(a) - 3, 6, 6, DONKER, 1, DONKER, 0); }).join('') + vlak(10, 140, 230, 26, al > .5 ? '#e3e8ed' : '#8593a5', 2, INKT, 3) + tekst(60, 158, al > .5 ? 'aluminium' : 'staal', { b: 1, s: 14, k: al > .5 ? INKT : '#fff' });
    s += Array.from({ length: 16 }, (_, i) => { const u = (p * 6 + i / 16) % 1, h = -.02 - (i * 7 % 5) * .09, l = 40 + (i * 13 % 7) * 13, x = 122 + l * u * 1.5, y = 137 + l * u * 1.5 * Math.sin(h) + 16 * u * u; return v > .1 ? lijn(x, y, x + 12, y + 12 * Math.sin(h) + 5 * u, i % 3 ? TWEE : HEET, 3) : rond(x, y, 1.8, INKT); }).join(''); if (z > .05) s += schijn(z, lijn(190, 128, 252, 84, INKT, 2) + rond(294, 62, 50, '#fff', INKT, 3) + `<path d="M270 72Q282 48 306 52Q322 56 314 70Q296 66 286 82Z" fill="${HEET}" stroke="${TWEE}" stroke-width="5" stroke-linejoin="round"/>` + tekst(294, 100, 'ijzer', { b: 1, s: 14 })); return s + tekst(290, 194, al > .5 ? 'geen vonken' : v > .5 ? 'vonken' : 'spaantjes', { b: 1, s: 17, k: v > .5 ? '#a8401c' : INKT }) + tekst(110, 196, 'slijpschijf met korrels', { b: 1, s: 14 });
  }
});

/** Midden en straal van een boog vanaf (X, Y) met de stappen I en J. */
export const midden = (X, Y, I, J) => ({ x: X + I, y: Y + J, r: Math.hypot(I, J) });
export const passer = maak({
  duur: 16000, hoogte: 206, naam: 'Een rooster met de frees op X20 Y20. Tien stappen opzij ligt het midden op X30 Y20. Van daaruit draait de frees een boog.',
  teksten: ['De frees staat op X20 Y20.', 'I10 J0: tel vanaf de frees 10 opzij en 0 omhoog. Daar is het midden: X30 Y20.', 'De straal is de afstand van de frees tot dat midden: 10 mm.', 'Net als met een passer: de punt in het midden, en de frees draait de boog. X en Y zeggen waar hij stopt.'],
  teken(p, k) {
    const S = 5.6, X = x => 40 + (x - 5) * S, Y = y => 176 - (y - 5) * S; let s = ''; for (let i = 10; i <= 50; i += 10) s += lijn(X(i), 20, X(i), 176, '#c6cfd9', 1.5) + tekst(X(i), 196, `${i}`, { s: 14 }); for (let i = 10; i <= 30; i += 10) s += lijn(40, Y(i), 330, Y(i), '#c6cfd9', 1.5) + tekst(32, Y(i) + 5, `${i}`, { a: 'end', s: 14 }); s += lijn(40, 176, 330, 176, INKT, 2.5) + lijn(40, 20, 40, 176, INKT, 2.5) + tekst(342, 196, 'X', { b: 1 }) + tekst(24, 20, 'Y', { b: 1 });
    const m = midden(20, 20, 10, 0), a = Math.PI * (1 - .5 * k(3)), f = [m.x + m.r * Math.cos(a), m.y + m.r * Math.sin(a)]; s += schijn(k(3), `<path d="M${f1(X(20))} ${f1(Y(20))}A${S * 10} ${S * 10} 0 0 1 ${f1(X(f[0]))} ${f1(Y(f[1]))}" fill="none" stroke="${HEET}" stroke-width="7" stroke-linecap="round"/>`); if (k(1) > .02) s += (k(2) < .5 ? pijl(X(20), Y(20), S * 10 * k(1), 0, GOED, 5) + tekst(X(25), Y(20) + 24, 'I10', { b: 1, k: GOED }) : lijn(X(m.x), Y(m.y), X(f[0]), Y(f[1]), GOED, 5) + tekst(X(26), Y(20) + 24, 'straal 10', { b: 1, k: GOED })) + schijn(k(1), rond(X(30), Y(20), 6, INKT) + tekst(X(30) + 12, Y(20) + 5, 'midden X30 Y20', { a: 'start', b: 1 }));
    return s + rond(X(f[0]), Y(f[1]), 10, TWEE, INKT, 3) + (p < 2.3 ? tekst(X(20) - 14, Y(20) - 14, 'frees', { a: 'end', b: 1 }) : '');
  }
});

/** Voeding (mm/min) bij z tanden, fz mm per tand en n omw/min. */
export const voeding = (z, fz, n) => z * fz * n;
export const hapjes = maak({
  duur: 16000, hoogte: 206, naam: 'Een frees met 3 tanden. Elke tand neemt een hapje van 0,12 millimeter. Een rondje is 0,36 millimeter, 900 rondjes per minuut is 324 millimeter.',
  teksten: ['Een frees met 3 tanden, van boven gezien. Elke tand neemt een hapje uit het materiaal.', 'Eén hapje is 0,12 mm. Hier is het veel te groot getekend.', 'Eén rondje is 3 hapjes: 3 × 0,12 = 0,36 mm.', 'In één minuut draait hij 900 rondjes: 900 × 0,36 = 324 mm.'],
  teken(p, k) {
    const n = p, st = 13, X = 70 + n * 3 * st, h = n * 360; let s = vlak(40, 30, 300, 84, '#b8c4d0', 0, INKT, 2.5) + `<path d="M40 30H${f1(X)}A42 42 0 0 1 ${f1(X)} 114H40Z" fill="#fff"/>` + lijn(40, 30, X, 30, INKT, 2.5) + lijn(40, 114, X, 114, INKT, 2.5); for (let i = 0; i < Math.floor(n * 3 + .01) && i < 9; i++) s += `<path d="M${f1(70 + i * st)} 30A42 42 0 0 1 ${f1(70 + i * st)} 114" fill="none" stroke="#9aa6b4" stroke-width="1.5"/>`; s += rond(X, 72, 26, ZACHT, INKT, 3) + [0, 120, 240].map((q, i) => draai(h + q, X, 72, pad([[X + 18, 62], [X + 42, 72], [X + 22, 80]], INKT, 2.5, i ? HEET : TWEE, true))).join('') + rond(X, 72, 5, INKT);
    const f = Math.round(p); if (f === 1 || f === 2) s += [0, 1, 2].slice(0, f === 1 ? 1 : 3).map(i => vlak(60 + i * 52, 134, 46, 22, TWEE, 3) + tekst(83 + i * 52, 150, '0,12', { b: 1, s: 14 })).join('') + (f === 2 ? tekst(226, 151, '= 0,36 mm', { a: 'start', b: 1, k: GOED }) : tekst(118, 151, 'mm per tand', { a: 'start' })); if (f === 3) s += tekst(180, 152, '900 rondjes × 0,36 mm', { b: 1 }) + tekst(180, 184, '324 mm per minuut', { b: 1, s: 19, k: GOED }); return s + (f === 0 ? tekst(180, 152, '3 tanden', { b: 1, s: 17 }) : '');
  }
});

registreer({ 'versp-spaankleur': spaankleur, 'versp-vonken': vonken, 'versp-passer': passer, 'versp-hapjes': hapjes });
