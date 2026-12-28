/* Meer animaties bij de hulpknoppen van Tandwielen en versnellingen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, komma, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, schijn, draai, zet, pad, tandwiel } from '../mechanismenlab/animatiedelen.js';

export const tandentellen = maak({
  duur: 20000, hoogte: 206, naam: 'Een klein tandwiel met 8 tanden drijft een groot wiel met 32 tanden aan. Het kleine wiel gaat 4 keer rond, het grote 1 keer.',
  teksten: ['Klein wiel: 8 tanden. Groot wiel: 32 tanden. De gele tanden wijzen naar elkaar.', 'Het kleine wiel is een paar keer rond geweest. Per ronde schuiven er 8 tanden voorbij.', 'Het grote wiel moet 32 tanden ver. Het is nog niet rond.', 'Het kleine wiel is 32 : 8 = 4 keer rond, het grote precies 1 keer. Dat is i = 4.'],
  teken(p, k) {
    const n = p / 3 * 4, a = n * 360, X = 74, Y = 104, r = 23, x2 = 180 + 6, R = 92; const b = -a / 4 + 180 + 360 / 64; let s = tandwiel(x2, Y, R, 32, b, ZACHT) + tandwiel(X, Y, r + 1, 8, a, HEET); const st = (x, q, h) => rond(x + q * Math.cos(h * Math.PI / 180), Y + q * Math.sin(h * Math.PI / 180), 5, TWEE); s += st(X, 13, a) + st(x2, R - 14, -a / 4 + 180); s += tekst(X, 66, `${komma(n, 1)} ×`, { b: 1, s: 17 }) + tekst(x2, Y + 40, `${komma(n / 4, 2)} ×`, { b: 1, s: 20 }); return s + tekst(44, 158, '8 tanden', { b: 1, s: 14 }) + tekst(322, 40, '32', { b: 1 }) + tekst(322, 58, 'tanden', { b: 1, s: 14 });
  }
});

/** Koppel (Nm) bij kracht F (N) en straal r (m). */
export const koppel = (F, r) => F * r;
export const arm = maak({
  duur: 16000, hoogte: 206, naam: 'Dezelfde kracht van 500 newton duwt op een klein en op een groot wiel. Bij het grote wiel zit die kracht 4 keer zo ver van de as.',
  teksten: ['Een klein en een groot wiel. De tanden duwen met 500 N tegen elkaar.', 'Bij het kleine wiel zit die kracht 2 cm van de as: 500 × 0,02 = 10 Nm.', 'Bij het grote wiel zit dezelfde kracht 8 cm van de as: 500 × 0,08 = 40 Nm.', 'Vier keer zo ver van de as, dus vier keer zoveel koppel. Het wiel draait wel vier keer zo langzaam.'],
  teken(p, k) {
    const a = p * 90; let s = tandwiel(66, 100, 24, 8, a, HEET) + tandwiel(178, 100, 91, 32, -a / 4 + 180 + 360 / 64, ZACHT); s += pijl(88, 126, 0, -50, FOUT, 7) + tekst(56, 62, '500 N', { b: 1, k: FOUT }); s += schijn(k(1), lijn(66, 100, 88, 100, INKT, 6) + tekst(44, 146, '2 cm', { b: 1 }) + tekst(44, 172, '10 Nm', { b: 1, s: 18, k: GOED })) + schijn(k(2), lijn(90, 100, 178, 100, INKT, 6) + tekst(134, 90, '8 cm', { b: 1 }) + tekst(312, 100, '40 Nm', { b: 1, s: 20, k: GOED })); return s + schijn(k(3), tekst(312, 126, '4 × koppel', { b: 1, s: 14 }) + tekst(310, 146, '4 × langzamer', { b: 1, s: 14 }));
  }
});

export const doorgeven = maak({
  duur: 18000, hoogte: 200, naam: 'Drie tandwielen op een rij. Het middelste geeft elke tand door. Een groter tussenwiel verandert niets aan de verhouding.',
  teksten: ['Links het eerste wiel, rechts het laatste. Daartussen zit een tussenwiel.', 'Het eerste wiel duwt één tand voorbij. Het tussenwiel schuift ook één tand op.', 'Aan de andere kant gaat er dan ook precies één tand voorbij.', 'Een groter tussenwiel? Nog steeds één tand erin, één tand eruit.'],
  teken(p, k) {
    const g = k(3) > .5, n = g ? 24 : 12, R = g ? 66 : 36, a = p * 36, y = 96, x1 = 180 - R - 30 + 6, x3 = 180 + R + 54 - 6; const z1 = 10, z3 = 20; const b = -a * z1 / n + 180 + 180 / n; let s = tandwiel(x1, y, 30, z1, a, HEET) + tandwiel(180, y, R, n, b, TWEE) + tandwiel(x3, y, 54 + 2, z3, -b * n / z3 + 180 + 180 / z3, ZACHT);
    const t = Math.floor(p + .001), w = `${t} ${t === 1 ? 'tand' : 'tanden'}`; return s + tekst(x1, 176, w, { b: 1, s: 14 }) + tekst(180, 192, g ? 'groter tussenwiel' : 'tussenwiel', { b: 1, s: 14, k: DONKER }) + tekst(x3, 176, w, { b: 1, s: 14 });
  }
});

export const mof = maak({
  duur: 18000, hoogte: 206, naam: 'Drie tandwielen zitten los om een as en draaien elk met hun eigen snelheid. De schakelmof zet er één vast. Dan draait de as mee.',
  teksten: ['Drie tandwielen draaien los om de uitgaande as. De as staat stil.', 'De schakelmof zit op de as. Hij kan heen en weer schuiven.', 'De mof schuift tegen het tweede tandwiel. Dat wiel zit nu vast aan de as.', 'De as draait mee met dat ene wiel. De andere twee draaien er nog steeds los omheen.'],
  teken(p, k) {
    const m = 36 * k(2), dr = klem(p - 2) * 3, X = [70, 178, 274], D = [70, 54, 40], V = [1.2, 2, 3]; const strepen = (x, h, b, f, kl) => Array.from({ length: 5 }, (_, i) => { const u = (i / 5 + f) % 1, y = 96 - h * Math.cos(u * Math.PI); return lijn(x + 2, y, x + b - 2, y, kl, 2.5); }).join(''); let s = vlak(8, 86, 344, 20, '#a9b4c0', 3) + strepen(12, 9, 20, dr * .5, INKT) + strepen(328, 9, 20, dr * .5, INKT); X.forEach((x, i) => { const vast = i === 1 && k(2) > .9; s += vlak(x, 96 - D[i], 30, D[i] * 2, vast ? '#fdeabf' : ZACHT, 3, INKT, 3) + strepen(x, D[i] - 4, 30, i === 1 ? p * 2 : p * V[i], INKT); }); s += vlak(X[1] - 74 + m, 68, 34, 56, HEET, 4, INKT, 3) + [80, 96, 112].map(y => vlak(X[1] - 40 + m, y - 4, 8, 8, HEET, 0)).join('');
    s += tekst(X[1] - 57 + m, 58, 'mof', { b: 1, k: '#a8401c' }); return s + tekst(X[1] + 15, 172, k(2) > .9 ? 'vast' : 'los', { b: 1, k: k(2) > .9 ? GOED : INKT }) + tekst(X[0] + 15, 188, 'los', { b: 1 }) + tekst(X[2] + 15, 158, 'los', { b: 1 }) + tekst(346, 24, p > 1.95 ? 'as draait' : 'as staat stil', { a: 'end', b: 1, s: 14, k: p > 1.95 ? GOED : FOUT });
  }
});

export const rondjes = maak({
  duur: 20000, hoogte: 200, naam: 'Drie draaiende schijven: motor, as en wiel. Als het wiel 1 keer rond is, is de as 5 keer rond en de motor 10 keer.',
  teksten: ['De motor drijft via de bak een as aan. Die as drijft het wiel aan.', 'Voor één ronde van het wiel moet de as 5 keer rond.', 'Voor elke ronde van de as moet de motor 2 keer rond.', 'Wiel 1 keer rond, as 5 keer, motor 5 × 2 = 10 keer. Vermenigvuldigen dus, niet 5 + 2.'],
  teken(p, k) {
    const w = klem(p / 2.6), T = [['motor', 10, 62, HEET], ['as', 5, 180, TWEE], ['wiel', 1, 298, VAK]]; let s = ''; T.forEach(([n, f, x, kl]) => { const u = w * f; s += rond(x, 74, 42, '#fff', INKT, 4) + rond(x, 74, 7, INKT) + draai(u * 360 - 90, x, 74, lijn(x, 74, x + 36, 74, kl, 7)) + tekst(x, 22, n, { b: 1 }); for (let i = 0; i < f; i++) s += rond(x - (Math.min(f, 5) - 1) * 9 + (i % 5) * 18, 144 + Math.floor(i / 5) * 20, 7, i < Math.floor(u + .001) ? kl : '#fff', INKT, 2); }); return s + pijl(110, 74, 18, 0, INKT, 4) + pijl(228, 74, 18, 0, INKT, 4) + tekst(120, 116, 'i = 2', { b: 1 }) + tekst(238, 116, 'i = 5', { b: 1 }) + tekst(180, 194, k(3) > .5 ? '2 × 5 = 10' : 'elk rondje is één keer rond', { b: 1, s: k(3) > .5 ? 19 : 14, k: k(3) > .5 ? GOED : INKT });
  }
});

/** Snelheden (omw/min) van binnen- en buitenwiel bij een kroonwiel van 500 en een verschil d. */
export const wielen = d => [500 - d, 500 + d];
const bocht = (x, y, h) => zet(x, y, `<g transform="rotate(${f1(h)})">${[[-15, -22], [15, -22], [-15, 22], [15, 22]].map(([a, b]) => `<rect x="${a - 4}" y="${b - 8}" width="8" height="16" rx="2" fill="${INKT}"/>`).join('')}<rect x="-14" y="-34" width="28" height="68" rx="8" fill="${HEET}" stroke="${INKT}" stroke-width="2.5"/><rect x="-10" y="-18" width="20" height="12" rx="3" fill="${WATER}"/></g>`);
export const gemiddelde = maak({
  duur: 16000, hoogte: 206, naam: 'Een auto rijdt rechtdoor en dan een bocht in. Het binnenwiel draait 480, het buitenwiel 520. Het gemiddelde blijft 500.',
  teksten: ['Rechtdoor. Het kroonwiel draait 500 omw/min, en beide wielen ook.', 'In de bocht legt het binnenwiel een kortere weg af. Het draait 20 langzamer: 480.', 'Het buitenwiel krijgt er precies 20 bij: 520.', '480 + 520 = 1000 = 2 × 500. Het kroonwiel draait altijd het gemiddelde.'],
  teken(p, k) {
    const d = 20 * k(1); const recht = p < .55, u = recht ? klem(p / .55) : 0, h = recht ? 0 : -40 * klem((p - .55) / 2.4), z = h * Math.PI / 180, cx = 20, cy = 110, R = 104; const x = recht ? cx + R : cx + R * Math.cos(z), y = recht ? 172 - 62 * u : cy + R * Math.sin(z); let s = pad([[cx + R - 34, 206], [cx + R - 34, cy], ...Array.from({ length: 14 }, (_, i) => { const q = -i * 6.8 * Math.PI / 180; return [cx + (R - 34) * Math.cos(q), cy + (R - 34) * Math.sin(q)]; })], '#9aa6b4', 3) + pad([[cx + R + 34, 206], [cx + R + 34, cy], ...Array.from({ length: 14 }, (_, i) => { const q = -i * 6.8 * Math.PI / 180; return [cx + (R + 34) * Math.cos(q), cy + (R + 34) * Math.sin(q)]; })], '#9aa6b4', 3) + bocht(x, y, h);
    const S = v => (v - 440) * 1.35; const [bi, bu] = [500 - d, 500 + 20 * k(1)]; s += [[206, bi, 'binnen', KOUD], [262, 500, 'kroon', TWEE], [318, bu, 'buiten', HEET]].map(([q, v, t, kl]) => vlak(q - 18, 160 - S(v), 36, S(v), kl, 2) + tekst(q, 152 - S(v), `${Math.round(v)}`, { b: 1 }) + tekst(q, 179, t, { s: 14 })).join('') + lijn(182, 160, 342, 160, INKT, 3) + lijn(182, 160 - S(500), 342, 160 - S(500), INKT, 2, ' stroke-dasharray="5 5"'); return s + schijn(k(3), tekst(262, 201, '480 + 520 = 2 × 500', { b: 1, k: GOED }));
  }
});

export const wringen = maak({
  duur: 16000, hoogte: 206, naam: 'In een bocht legt het buitenwiel een langere weg af dan het binnenwiel. Met het slot erop kan dat niet en gaan de banden schuiven.',
  teksten: ['Een achteras in een bocht, van boven gezien.', 'Het buitenwiel legt een langere weg af dan het binnenwiel. Het moet dus sneller draaien.', 'Met het slot erop draaien ze even snel. De banden schuiven en wringen over het asfalt.', 'Op modder is dat niet erg: daar glijdt het toch. Zet het slot dus alleen even aan als een wiel doordraait.'],
  teken(p, k) {
    const cx = 30, cy = 196, h = -78 * klem(.12 + p / 3 * .8), m = k(3), sl = k(2); const boog = (R, t) => Array.from({ length: 31 }, (_, i) => { const q = t * i / 30 * Math.PI / 180; return [cx + R * Math.cos(q), cy + R * Math.sin(q)]; }); let s = vlak(0, 0, 360, 206, m > .5 ? '#d8c3a0' : '#e5e9ee', 0, '#fff', 0) + pad(boog(80, h), KOUD, 7) + pad(boog(168, h), HEET, 7); const q = h * Math.PI / 180, P = R => [cx + R * Math.cos(q), cy + R * Math.sin(q)], [a, b] = [P(80), P(168)]; s += lijn(a[0], a[1], b[0], b[1], VAK, 9) + rond((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 13, sl > .5 ? FOUT : TWEE, INKT, 3); const t = sl > .5 ? 5 * Math.sin(p * 70) : 0; s += [a, b].map(([x, y], i) => zet(x, y, `<g transform="rotate(${f1(h + t * (i ? 1 : -1))})"><rect x="-10" y="-19" width="20" height="38" rx="5" fill="${INKT}"/></g>`)).join('');
    if (sl > .3 && m < .5) s += [[a, 1, -22], [b, -1, 22]].map(([[x, y], z, d]) => pijl(x + d * Math.cos(q) - z * 16 * Math.sin(q), y + d * Math.sin(q) + z * 16 * Math.cos(q), z * 34 * Math.sin(q), -z * 34 * Math.cos(q), FOUT, 5)).join(''); return s + tekst(228, 26, ['differentieel', 'buiten: langere weg', 'slot erop: banden schuiven', 'slot erop, op modder'][Math.round(p)], { b: 1, k: Math.round(p) === 2 ? FOUT : INKT }) + tekst(290, 168, 'buitenwiel', { b: 1, k: '#a8401c' }) + tekst(290, 190, 'binnenwiel', { b: 1, k: '#146481' });
  }
});

registreer({ 'trans-tandentellen': tandentellen, 'trans-arm': arm, 'trans-doorgeven': doorgeven, 'trans-mof': mof, 'trans-rondjes': rondjes, 'trans-gemiddelde': gemiddelde, 'trans-wringen': wringen });
