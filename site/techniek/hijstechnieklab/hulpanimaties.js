/* Meer animaties bij de hulpknoppen van Kranen, takels en liften (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, klem, f1, tekst, lijn, vlak, rond, pijl, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HOUT, op, schijn, draai, pad, bliksem } from '../mechanismenlab/animatiedelen.js';

/** Zwaartepunt van massa's op een plek: [[massa, plek], …]. */
export const zwaartepunt = L => L.reduce((s, [m, x]) => s + m * x, 0) / L.reduce((s, [m]) => s + m, 0);
export const plank = maak({
  duur: 16000, hoogte: 206, naam: 'Een plank met 3 ton op 2 meter en 1 ton op 6 meter. Hij is in balans als het steunpunt op 3 meter staat.',
  teksten: ['Op een lichte plank ligt 3 ton op 2 m en 1 ton op 6 m. Waar moet het steunpunt?', 'In het midden, op 4 m? Dan kiept de plank naar de zware kant.', 'Schuif het steunpunt naar de 3 ton toe.', 'Op 3 m is hij in balans. Dat is het zwaartepunt: dicht bij de zware massa.'],
  teken(p, k) {
    const st = op([4, 4, 3, 3], k), a = -9 * k(1) * (1 - k(2)), X = m => 40 + m * 40; let s = lijn(20, 172, 340, 172, INKT, 4) + pad([[X(st) - 20, 170], [X(st), 126], [X(st) + 20, 170]], INKT, 3, GOED, true) + draai(a, X(st), 122, vlak(X(1), 114, 40 * 6, 10, HOUT, 1) + [0, 1, 2].map(i => vlak(X(2) - 22, 90 - i * 24, 44, 24, HEET, 2) + tekst(X(2), 108 - i * 24, '1 t', { b: 1, s: 14 })).join('') + vlak(X(6) - 22, 90, 44, 24, KOUD, 2) + tekst(X(6), 108, '1 t', { b: 1, s: 14 }));
    return s + [2, 3, 4, 6].map(m => tekst(X(m), 192, `${m}`, { b: 1, k: m === Math.round(st) ? GOED : INKT })).join('') + tekst(326, 192, 'm', { b: 1 }) + schijn(k(3), tekst(X(st), 26, 'in balans', { b: 1, s: 17, k: GOED }));
  }
});

export const boekenplank = maak({
  duur: 16000, hoogte: 200, naam: 'Een boekenplank aan de muur. Hij kan losraken van de muur, maar ook zelf doorbuigen.',
  teksten: ['Een boekenplank hangt met één schroef aan de muur.', 'Te zwaar: de plank komt los en kiept. Bij een kraan is dat omvallen.', 'Met meer schroeven blijft hij hangen. Zo werkt ballast.', 'Maar met heel veel boeken aan het eind buigt de plank zelf door. Daar helpen schroeven niet tegen.'],
  teken(p, k) {
    const los = 24 * k(1) * (1 - k(2)), b = 40 * k(3), n = [2, 5, 5, 8][Math.round(p)], vast = k(2), y = 86; let s = vlak(10, 10, 34, 180, ZACHT, 0); const yb = u => y + b * u * u; const plankje = `<path d="M44 ${y}Q170 ${y} 300 ${f1(y + b)}V${f1(y + b + 12)}Q170 ${y + 12} 44 ${y + 12}Z" fill="${HOUT}" stroke="${INKT}" stroke-width="2.5"/>`; const boek = Array.from({ length: n }, (_, i) => { const x = 292 - (i + 1) * 17, u = (x - 44) / 256; return vlak(x, yb(u) - 44, 15, 44 + 1, [HEET, KOUD, TWEE][i % 3], 1); }).join('');
    s += draai(los, 44, y + 6, plankje + boek + pad([[44, y + 12], [44, y + 46], [80, y + 12]], INKT, 3, VAK, true)); s += rond(30, y + 6, 4, INKT) + schijn(vast, [-14, 24, 40].map(d => rond(30, y + d, 4, INKT)).join('')); return s + tekst(Math.round(p) === 1 ? 110 : 190, 190, ['', 'losgeraakt', 'extra schroeven', 'de plank buigt'][Math.round(p)], { b: 1, k: Math.round(p) === 2 ? GOED : FOUT });
  }
});

export const blokjes = maak({
  duur: 16000, hoogte: 200, naam: 'Om de last 300 joule te geven, stop je er 400 joule in. Een kwart gaat verloren als warmte.',
  teksten: ['De last moet er 300 J bij krijgen. Dat zijn 3 blokjes van 100 J.', 'Stop je er precies 300 J in, dan komt er te weinig aan. Een deel wordt warmte.', 'Stop er 400 J in: 4 blokjes.', 'Van elke 4 blokjes komen er 3 aan. Dat is 75%. Eén blokje wordt warmte door wrijving.'],
  teken(p, k) {
    const blok = (x, y, kl, h = 30) => vlak(x, y, 30, h, kl, 3); let s = tekst(56, 24, 'jij stopt erin', { b: 1, s: 14 }) + tekst(296, 24, 'last krijgt', { b: 1, s: 14 }) + rond(178, 92, 36, '#fff', INKT, 4) + rond(178, 92, 6, INKT) + draai(p * 300, 178, 92, lijn(178, 62, 178, 122, VAK, 4)) + [0, 1, 2].map(i => vlak(282, 126 - i * 34, 30, 30, 'none', 3, VAK, 2)).join('');
    const f = Math.round(p), n = f === 1 ? 3 : f >= 2 ? 4 : 0; for (let i = 0; i < n; i++) s += blok(40, 126 - i * 32, TWEE); if (f === 1) s += blok(282, 126, GOED) + blok(282, 92, GOED) + vlak(282, 80, 30, 8, GOED, 2) + tekst(178, 172, 'te weinig', { b: 1, k: FOUT }); if (f === 3) s += [0, 1, 2].map(i => blok(282, 126 - i * 34, GOED)).join('') + blok(163, 144, HEET, 26) + tekst(178, 192, 'warmte', { b: 1, k: FOUT }); if (f) s += pijl(82, 92, 44, 0, INKT, 5) + (f !== 2 ? pijl(224, 92, 44, 0, INKT, 5) : ''); return s + tekst(56, 180, f ? `${n * 100} J` : '?', { b: 1, s: 17 }) + tekst(296, 180, f === 1 ? '225 J' : f === 2 ? '' : '300 J', { b: 1, s: 17, k: f === 1 ? FOUT : GOED });
  }
});

const schacht = (u, links, rechts, mannen, motor, k = VAK) => { const yl = 150 - 84 * u, yr = 66 + 84 * u; return vlak(60, 14, 150, 8, VAK, 1) + rond(135, 36, 22, '#fff', INKT, 4) + rond(135, 36, 5, INKT) + pad([[113, 36], [113, 36], [98, yl]], INKT, 2.5) + pad([[157, 36], [172, yr]], INKT, 2.5) + vlak(72, yl, 52, 46, '#fff', 3) + mannen(98, yl + 44) + vlak(150, yr, 44, 46, k, 2) + (links === 'leeg' ? tekst(98, yl + 28, links, { b: 1, s: 14 }) : tekst(66, yl + 28, links, { a: 'end', b: 1, s: 14 })) + tekst(172, yr + 28, rechts, { b: 1, s: 14, k: '#fff' }) + motor; };
export const ruil = maak({
  duur: 16000, hoogte: 206, naam: 'Een lift en een tegengewicht van allebei 500 kilo. Gaat de kooi 4 meter omhoog, dan gaat het tegengewicht 4 meter omlaag.',
  teksten: ['De kooi met mensen weegt 500 kg. Het tegengewicht ook.', 'De kooi gaat 4 m omhoog. Daar is energie voor nodig.', 'Het tegengewicht gaat 4 m omlaag. Daar komt precies evenveel energie vrij.', 'Samen is dat nul. De motor hoeft alleen op gang te brengen en de wrijving te overwinnen.'],
  teken(p, k) {
    const u = klem(p / 2); let s = schacht(u, '500 kg', '500', (x, y) => popje(x - 11, y, .34) + popje(x + 11, y, .34), ''); const h = 92 * u; s += tekst(282, 26, 'energie', { b: 1 }) + lijn(232, 110, 340, 110, INKT, 2) + vlak(246, 110 - h * .8, 32, h * .8, GOED, 2) + vlak(298, 110, 32, h * .8, FOUT, 2); if (p > .5) s += tekst(262, 128, 'kooi', { b: 1, s: 14 }) + tekst(314, 104, 'gewicht', { b: 1, s: 14 }); return s + schijn(k(3), tekst(256, 178, 'samen 0', { b: 1, s: 17 }));
  }
});

export const leeg = maak({
  duur: 16000, hoogte: 206, naam: 'Een lege lift met een zwaarder tegengewicht. Het tegengewicht zakt en trekt de kooi omhoog. De motor remt en levert stroom.',
  teksten: ['De kooi is leeg. Het tegengewicht is nu het zwaarst.', 'Laat de rem los. Het tegengewicht zakt en trekt de kooi omhoog.', 'Zonder rem zou de lift steeds sneller gaan. De motor remt dus af.', 'Een motor die remt, werkt als dynamo. De lift gaat omhoog én levert stroom.'],
  teken(p, k) {
    const u = klem((p - .5) / 2.5); let s = schacht(u, 'leeg', 'zwaar', () => '', ''); s += schijn(k(1), pijl(214, 90, 0, 56, FOUT, 6) + pijl(46, 146, 0, -56, GOED, 6)); s += vlak(262, 22, 62, 38, '#fff', 5) + tekst(293, 46, 'motor', { b: 1, s: 14 }) + lijn(210, 36, 262, 36, INKT, 3) + schijn(k(2), tekst(293, 80, 'remt', { b: 1, k: FOUT })); return s + schijn(k(3), pad([[293, 90], [293, 128]], TWEE, 5) + bliksem(293, 152, 1.1) + tekst(293, 196, 'stroom terug', { b: 1, k: GOED }));
  }
});

registreer({ 'hijs-plank': plank, 'hijs-boekenplank': boekenplank, 'hijs-blokjes': blokjes, 'hijs-ruil': ruil, 'hijs-leeg': leeg });
