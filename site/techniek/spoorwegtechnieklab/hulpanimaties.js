/* Meer animaties bij de hulpknoppen van Trein en spoor (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, pijl, popje, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, op, schijn, draai, zet, pad, stroom, wiel, kruis, lamp, assen, strooi } from '../mechanismenlab/animatiedelen.js';

const trein = (x, y, kl = VAK, b = 110) => `<path d="M${f1(x)} ${y - 8}V${y - 44}H${f1(x + b - 26)}Q${f1(x + b - 4)} ${y - 40} ${f1(x + b)} ${y - 8}Z" fill="${kl}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + [.12, .34, .56].map(u => vlak(x + b * u, y - 37, b * .15, 13, '#dff0fa', 2)).join('') + [.15, .3, .68, .83].map(u => rond(x + b * u, y - 6, 6, ZACHT, INKT, 2.5)).join('');
const rails = (y, fase = 0) => lijn(0, y + 2, 360, y + 2, INKT, 4) + Array.from({ length: 11 }, (_, i) => { const x = ((i * 36 - fase) % 396 + 396) % 396 - 18; return vlak(x, y + 5, 14, 5, DONKER, 0, DONKER, 0); }).join('');

/** Kracht (kN) bij een vermogen van 2000 kW en snelheid v (m/s). */
export const trek = v => 2000 / v;
export const oppervlak = maak({
  duur: 16000, hoogte: 206, naam: 'Een rechthoek van snelheid en kracht. Wordt de trein sneller, dan wordt de rechthoek breder en lager, maar even groot.',
  teksten: ['De trein rijdt 10 m/s. De motor levert 2000 kW en trekt met 200 kN.', 'De trein gaat sneller. Het vermogen is op, dus de kracht wordt kleiner.', 'Bij 40 m/s blijft er nog 50 kN over.', 'De rechthoek is breder en lager, maar even groot: 10 × 200 = 40 × 50 = 2000 kW.'],
  teken(p, k) {
    const v = op([10, 20, 40, 40], k), F = trek(v), y = 186; let s = trein(224, 60, HEET, 118) + rails(60, p * 700) + pijl(204 - F * .3, 34, 10 + F * .3, 0, GOED, 8) + assen(50, y, 230, 112) + schijn(k(3), vlak(50, y - 200 * .5, 50, 100, 'none', 0, VAK, 2.5)) + vlak(50, y - F * .5, v * 5, F * .5, TWEE, 0, INKT, 3);
    return s + tekst(50 + v * 5 + 8, y - F * .25 + 5, `${Math.round(F)} kN`, { a: 'start', b: 1 }) + tekst(50 + v * 2.5, y + 18, `${Math.round(v)} m/s`, { b: 1 }) + tekst(56, 84, 'kracht', { a: 'start', s: 14 }) + tekst(350, y + 18, 'snelheid', { a: 'end', s: 14 }) + (v < 39 ? '' : tekst(284, 130, '2000 kW', { b: 1, k: DONKER }));
  }
});

export const dynamo = maak({
  duur: 16000, hoogte: 206, naam: 'Een dynamo tegen een fietsband laat een lamp branden en maakt het trappen zwaarder. Bij een trein gaat de stroom terug naar de bovenleiding.',
  teksten: ['Je fietst. De dynamo raakt de band niet. De lamp is uit.', 'De dynamo loopt tegen de band. De lamp brandt, maar trappen gaat zwaarder.', 'Bij de trein draaien de wielen de motor rond. De motor werkt nu als dynamo.', 'De trein wordt langzamer. De stroom gaat terug naar de bovenleiding.'],
  teken(p, k) {
    const a = 1 - k(2), d = k(1); let s = schijn(a, wiel(120, 116, 70, p * 420, '#fff', 6) + `<g transform="translate(${f1(14 * (1 - d))} 0)">` + vlak(190, 90, 20, 44, VAK, 4) + rond(200, 84, 9, ZACHT) + '</g>' + pad([[210, 116], [262, 116], [262, 96]], INKT, 3) + (d > .5 ? stroom([[210, 116], [262, 116], [262, 96]], 4, p * 4, TWEE, 4.5) : '') + lamp(262, 74, d, 16) + tekst(262, 40, d > .5 ? 'lamp aan' : 'lamp uit', { b: 1 }) + tekst(262, 160, d > .5 ? 'trapt zwaarder' : 'trapt licht', { b: 1, k: d > .5 ? FOUT : GOED }) + tekst(210, 186, 'dynamo', { b: 1, s: 14 }));
    const st = k(3), x = 70 + 40 * klem((p - 1.7) / 1.3) ** .5; s += schijn(1 - a, lijn(0, 26, 360, 26, INKT, 4) + trein(x, 156, HEET, 200) + rails(156, 700 * Math.sqrt(klem((p - 1.6) / 1.4))) + pad([[x + 70, 110], [x + 56, 70], [x + 84, 48], [x + 70, 27]], INKT, 3) + rond(x + 120, 134, 15, TWEE, INKT, 3) + tekst(x + 120, 139, 'M', { b: 1 }) + (p > 1.7 ? stroom([[x + 120, 134], [x + 70, 110], [x + 56, 70], [x + 84, 48], [x + 70, 27], [0, 26]], 9, p * 4, TWEE, 5) : '') + schijn(st, tekst(250, 52, 'stroom terug', { b: 1, k: GOED })) + tekst(180, 192, st > .5 ? 'trein wordt langzamer' : 'wielen draaien de motor', { b: 1, k: st > .5 ? FOUT : INKT })); return s;
  }
});

export const omweg = maak({
  duur: 18000, hoogte: 206, naam: 'Een diesel die direct aan de wielen vastzit, slaat af bij stilstand. Met een generator ertussen draait hij rustig door en trekt de elektromotor de trein op gang.',
  teksten: ['Een dieselmotor direct aan de wielen. De trein staat stil, dus de motor moet ook stil. Hij slaat af.', 'Met een koppeling kan het wel, maar bij een zware trein wordt die gloeiend heet.', 'De oplossing: de diesel drijft een generator aan. Hij draait rustig door op een gunstig toerental.', 'De elektromotor trekt juist het hardst vanuit stilstand. De trein komt op gang.'],
  teken(p, k) {
    const g = k(2), h = k(1) * (1 - g); const X = 296; const blok = (x, t, kl, w = 74) => vlak(x - w / 2, 66, w, 50, kl, 5, INKT, 3) + tekst(x, 96, t, { b: 1, s: 14 }); const dr = p < .15 ? 1 : p < .6 ? Math.max(0, 1 - p * 3) : 1; const tril = p > .6 || p < .35 ? 1.5 * Math.sin(p * 200) : 0; let s = zet(tril, 0, blok(50, 'diesel', p < .6 && p > .1 ? '#f4aaa2' : TWEE)) + wiel(X, 91, 40, (p > 2.2 ? (p - 2.2) ** 2 * 300 : 0), ZACHT, 3) + lijn(230, 133, 356, 133, INKT, 4);
    s += schijn(1 - g, lijn(87, 91, 160, 91, VAK, 9) + lijn(200, 91, X, 91, VAK, 9) + vlak(160, 62, 14, 58, h > .3 ? HEET : VAK, 1) + vlak(178 - 4 * h, 62, 14, 58, h > .3 ? HEET : VAK, 1) + tekst(177, 24, 'koppeling', { b: 1, s: 14 }) + (h > .5 ? [150, 200].map((q, i) => pad([[q, 60 + 3 * Math.sin(p * 40 + i)], [q + 6, 50], [q, 40], [q + 6, 30]], HEET, 3)).join('') : '')); s += schijn(g, lijn(87, 91, 120, 91, VAK, 9) + blok(154, 'generator', KOUD, 78) + lijn(194, 91, 256, 91, INKT, 4) + stroom([[194, 91], [280, 91]], 5, p * 4, TWEE, 5) + rond(X, 91, 17, TWEE, INKT, 3) + tekst(X, 96, 'M', { b: 1 }));
    const f = Math.round(p); return s + tekst(50, 142, ['slaat af', 'draait', 'draait rustig', 'draait rustig'][f], { b: 1, s: 14, k: f ? GOED : FOUT }) + tekst(X, 160, ['staat stil', 'komt op gang', 'staat nog stil', 'komt op gang'][f], { b: 1, s: 14 }) + (f === 1 ? tekst(176, 142, 'gloeiend heet', { b: 1, s: 14, k: FOUT }) : '') + (f === 3 ? pijl(250, 182, 90, 0, GOED, 7) : '');
  }
});

/** Stroom (A) voor 3 MW bij spanning U (V). */
export const ampere = U => 3e6 / U;
export const draden = maak({
  duur: 16000, hoogte: 206, naam: 'Twee bovenleidingen voor dezelfde trein. Bij 1500 volt loopt er 2000 ampere en wordt de draad warm. Bij 25 000 volt is 120 ampere genoeg.',
  teksten: ['Een trein vraagt 3 MW. Dat kan met een lage of met een hoge spanning.', 'Bij 1500 V is er 2000 A nodig. Dat is heel veel stroom.', 'Bij 25 000 V is 120 A genoeg voor hetzelfde vermogen.', 'Minder stroom geeft minder warmte in de draad. De draad kan daar dus dunner zijn.'],
  teken(p, k) {
    const a = k(1), b = k(2), w = k(3); let s = tekst(12, 26, '1500 V', { a: 'start', b: 1, s: 17 }) + tekst(12, 126, '25 000 V', { a: 'start', b: 1, s: 17 }); s += schijn(a, lijn(0, 52, 360, 52, w > .3 ? HEET : VAK, 22) + Array.from({ length: 34 }, (_, i) => rond((i * 21.2 + p * 300) % 370 - 5, 46 + (i % 2) * 12, 4.5, TWEE, INKT, 1.2)).join('') + tekst(348, 26, '2000 A', { a: 'end', b: 1, s: 17, k: FOUT })); s += schijn(b, lijn(0, 146, 360, 146, VAK, 9) + [0, 1].map(i => rond((i * 185 + p * 300) % 370 - 5, 146, 4.5, TWEE, INKT, 1.2)).join('') + tekst(348, 126, '120 A', { a: 'end', b: 1, s: 17, k: GOED })); if (a < .05) s += lijn(0, 52, 360, 52, VAK, 22); if (b < .05) s += lijn(0, 146, 360, 146, VAK, 9);
    return s + schijn(w, [60, 130, 200, 270].map((x, i) => pad([[x, 74], [x + 6, 82], [x, 90], [x + 6, 98]], HEET, 3)).join('') + tekst(330, 94, 'warm', { b: 1, k: FOUT }) + tekst(180, 180, 'dunne draad is genoeg', { b: 1, k: GOED }));
  }
});

export const boodschap = maak({
  duur: 18000, hoogte: 206, naam: 'Een remleiding met druk en een voorraadvat in de wagon. Daalt de druk in de leiding, dan gaat er lucht uit de voorraad naar de rem.',
  teksten: ['Volle druk in de leiding. Dat betekent: remmen los.', 'De machinist laat lucht weg. De druk in de leiding daalt.', 'De klep in de wagon merkt dat. Hij laat lucht uit de eigen voorraad naar de rem.', 'De kracht komt dus uit de wagon zelf. Breekt de leiding, dan daalt de druk ook en remt de trein vanzelf.'],
  teken(p, k) {
    const d = 1 - .75 * k(1), r = k(2), br = k(3); const n = Math.round(4 + 22 * d); let s = vlak(0, 160, 360, 26, '#eef6fb', 0, INKT, 3) + Array.from({ length: n }, (_, i) => rond((i * 47 + 11) % 352 + 4, 167 + (i * 7) % 13, 3.6, KOUD, INKT, 1)).join('') + tekst(12, 202, 'leiding', { a: 'start', b: 1, s: 14 }) + tekst(348, 202, d > .6 ? 'volle druk' : 'druk gedaald', { a: 'end', b: 1, s: 14, k: d > .6 ? GOED : FOUT }) + vlak(150, 104, 44, 34, TWEE, 4, INKT, 3) + tekst(172, 126, 'klep', { b: 1, s: 14 }) + lijn(172, 138, 172, 160, INKT, 5);
    s += vlak(20, 40, 92, 64, '#eef6fb', 14, INKT, 3) + Array.from({ length: Math.round(18 - 7 * r) }, (_, i) => rond(32 + strooi(i)[0] * 68, 51 + strooi(i)[1] * 44, 4, KOUD, INKT, 1)).join('') + tekst(66, 28, 'voorraad', { b: 1 }) + pad([[112, 82], [130, 82], [130, 114], [150, 114]], INKT, 5) + pad([[194, 114], [216, 114], [216, 70], [226, 70]], INKT, 5); if (r > .05) s += stroom([[112, 82], [130, 82], [130, 114], [172, 114], [216, 114], [216, 70], [240, 70]], 8, p * 3, KOUD, 4); const z = 14 * r; s += vlak(226, 54, 36, 32, '#eef6fb', 2, INKT, 3) + vlak(228 + z, 56, 7, 28, VAK) + lijn(235 + z, 70, 270 + z, 70, VAK, 6) + vlak(270 + z, 46, 10, 48, HEET, 2) + rond(328, 70, 34, ZACHT, INKT, 4) + draai(p * 700, 328, 70, lijn(304, 70, 352, 70, INKT, r > .9 ? 0 : 2.5)); if (r > .9) s += lijn(304, 70, 352, 70, INKT, 2.5);
    s += tekst(316, 28, r > .5 ? 'remt' : 'los', { b: 1, s: 17, k: r > .5 ? FOUT : GOED }); if (p > .3 && p < 1.4 || br > .2) s += pijl(286, 158, 0, -30, FOUT, 5) + (br > .2 ? kruis(286, 173, 9) : tekst(274, 146, 'lucht weg', { a: 'end', b: 1, s: 14, k: FOUT })); return s;
  }
});

export const nagel = maak({
  duur: 16000, hoogte: 206, naam: 'Een treinwiel raakt de rail op een plekje zo groot als de nagel van een pink. Daar rust een paar duizend kilo op. Geplette blaadjes maken het glad.',
  teksten: ['Een treinwiel op de rail. Waar raken ze elkaar?', 'Op een plekje zo groot als de nagel van je pink. Daar rust een paar duizend kilo op.', 'Staal op staal rolt heel licht. Dat kost weinig energie.', 'Geplette blaadjes maken het plekje glad. De machinist rijdt dan voorzichtiger en remt eerder.'],
  teken(p, k) {
    const z = k(1) - k(2), b = k(3); let s = rond(120, 66, 84, ZACHT, INKT, 5) + rond(120, 66, 14, VAK) + draai(p * (p > 1.5 ? 260 : 60), 120, 66, lijn(120, 66, 120, -6, INKT, 3) + lijn(120, 66, 120, 138, INKT, 3)) + vlak(0, 152, 360, 16, '#8593a5', 0) + vlak(0, 168, 360, 8, VAK, 0) + `<ellipse cx="120" cy="152" rx="9" ry="3.5" fill="${FOUT}"/>`;
    s += schijn(klem(z * 1.2), lijn(130, 150, 226, 92, FOUT, 2) + rond(276, 84, 52, '#fff', FOUT, 3) + `<ellipse cx="276" cy="88" rx="20" ry="15" fill="${HEET}" stroke="${FOUT}" stroke-width="2.5"/>` + tekst(276, 60, 'van boven', { s: 14 }) + tekst(276, 124, '± 1 cm²', { b: 1, s: 14 }) + tekst(270, 200, 'een paar duizend kilo', { b: 1, k: FOUT })); if (Math.round(p) === 2) s += pijl(224, 66, 70, 0, GOED, 7) + tekst(270, 108, 'rolt licht', { b: 1, s: 17, k: GOED }); return s + schijn(b, [150, 190, 232, 280, 324, 60, 20].map((x, i) => draai(i * 31 % 24 - 12, x, 148, `<ellipse cx="${x}" cy="148" rx="13" ry="4" fill="${i % 2 ? HEET : TWEE}" stroke="${DONKER}" stroke-width="1.5"/>`)).join('') + tekst(276, 84, 'glad!', { b: 1, s: 22, k: FOUT }) + tekst(276, 110, 'eerder remmen', { b: 1 }));
  }
});

/** Remweg (m) bij v km/h en vertraging a (m/s²). */
export const remweg = (v, a) => (v / 3.6) ** 2 / (2 * a);
export const remwegen = maak({
  duur: 16000, hoogte: 206, naam: 'Een auto en een trein remmen vanaf 140 kilometer per uur. De auto staat na 110 meter stil, de trein pas na 1100 meter.',
  teksten: ['Een auto en een trein rijden allebei 140 km/h. Ze beginnen op dezelfde plek te remmen.', 'De auto staat na ongeveer 110 m stil. De trein rijdt nog bijna even hard.', 'De trein remt en remt. Hij is de auto al ver voorbij.', 'Pas na ongeveer 1100 m staat de trein stil. Zo ver kun je niet kijken: het sein moet het van tevoren zeggen.'],
  teken(p, k) {
    const S = .26, x0 = 52, t = [0, 5.6, 26, 55.5], T = p <= 1 ? t[1] * p : p <= 2 ? t[1] + (t[2] - t[1]) * (p - 1) : t[2] + (t[3] - t[2]) * (p - 2), pl = (a) => { const v = 140 / 3.6, e = v / a, q = Math.min(T, e); return v * q - .5 * a * q * q; }; const A = pl(7), B = pl(.7); let s = lijn(0, 66, 360, 66, INKT, 4) + lijn(x0, 30, x0, 176, FOUT, 2, ' stroke-dasharray="5 5"') + tekst(x0 + 4, 24, 'hier begint het remmen', { a: 'start', b: 1, s: 14, k: FOUT }); s += zet(x0 + A * S - 22, 64, `<path d="M-22 -4V-14L-10 -17L-3 -26H10L18 -15L22 -12V-4Z" fill="${KOUD}" stroke="${INKT}" stroke-width="2.5"/>` + rond(-11, -4, 5, INKT) + rond(12, -4, 5, INKT)) + trein(x0 + B * S - 50, 140, HEET, 50) + lijn(0, 142, 360, 142, INKT, 4) + lijn(x0, 84, x0 + A * S, 84, KOUD, 7) + lijn(x0, 160, x0 + B * S, 160, HEET, 7);
    if (p > .9) s += tekst(x0 + A * S + 12, 90, '± 110 m', { a: 'start', b: 1 }); return s + (p > 2.9 ? tekst(x0 + B * S, 184, '± 1100 m', { a: 'end', b: 1 }) + vlak(336, 78, 14, 34, INKT, 4) + rond(343, 88, 5, FOUT) + rond(343, 102, 5, '#33472f') + lijn(343, 112, 343, 142, INKT, 3) : tekst(x0 + B * S, 184, `${Math.round(B / 10) * 10} m`, { a: B > 200 ? 'end' : 'start', b: 1 }));
  }
});

export const sokken = maak({
  duur: 16000, hoogte: 206, naam: 'Iemand rent en stopt. Op een ruwe vloer lukt dat snel. Op een gladde vloer op sokken glijdt die persoon door.',
  teksten: ['Je rent en wilt snel stoppen.', 'Met schoenen op een ruwe vloer sta je na een paar passen stil.', 'Op sokken op een gladde vloer glijd je door. Harder afzetten helpt niet.', 'Bladeren maken de rail net zo glad. Het wiel staat dan stil, maar de trein glijdt door.'],
  teken(p, k) {
    const a = 60 * k(1), b = 60 * k(1) + 130 * k(2), w = k(3);
    let s = schijn(1 - w, lijn(20, 88, 340, 88, HEET, 6) + tekst(334, 108, 'ruw', { a: 'end', b: 1 }) + popje(60 + a, 85, .68) + lijn(20, 182, 340, 182, KOUD, 6) + tekst(334, 202, 'glad', { a: 'end', b: 1 }) + popje(60 + b, 179, .68) + (k(2) > .1 ? pijl(60 + b + 26, 150, 44, 0, FOUT, 6) : '') + (k(1) > .9 ? tekst(60 + a + 24, 56, 'staat stil', { a: 'start', b: 1, k: GOED }) : ''));
    return s + schijn(w, lijn(20, 164, 340, 164, INKT, 9) + Array.from({ length: 9 }, (_, i) => `<ellipse cx="${34 + i * 36}" cy="158" rx="13" ry="4" fill="${i % 2 ? '#8a5a12' : '#a9762c'}"/>`).join('') + rond(170, 98, 56, ZACHT, INKT, 6) + rond(170, 98, 8, INKT) + lijn(170, 98, 170, 50, INKT, 4) + pijl(244, 98, 78, 0, FOUT, 7) + tekst(284, 84, 'glijdt door', { b: 1, k: FOUT }) + tekst(66, 98, 'draait niet', { b: 1 }));
  }
});

/** Glijbeveiliging: de rem lost kort als het wiel stilvalt. Snelheid van het wiel bij treinsnelheid 1. */
export const wielsnelheid = u => 1 - .38 * Math.max(0, Math.sin(u * 4 * Math.PI)) ** 2;
export const tikken = maak({
  duur: 18000, hoogte: 206, naam: 'Twee lijnen: de snelheid van de trein en van het wiel. De rem lost kort als het wiel achterblijft.',
  teksten: ['De blauwe lijn is de trein. Rollen de wielen goed, dan gaat het wiel net zo snel.', 'Het wiel blijft achter: het begint te glijden. De beveiliging voelt dat.', 'De rem gaat even los. Het wiel komt weer op snelheid en heeft weer grip.', 'Zo gaat het steeds opnieuw. Het wiel komt nooit helemaal stil te staan.'],
  teken(p, k) {
    const x = 34, y = 150, b = 300, h = 110, u = op([.02, .13, .25, 1], k), trein = q => 1 - .55 * q, wielv = q => trein(q) * wielsnelheid(q);
    return lijn(x, y, x + b, y, INKT) + lijn(x, y, x, y - h - 8, INKT) + pad(Array.from({ length: 41 }, (_, i) => [x + i / 40 * u * b, y - h * trein(i / 40 * u)]), KOUD, 5) + pad(Array.from({ length: 81 }, (_, i) => [x + i / 80 * u * b, y - h * wielv(i / 80 * u)]), HEET, 4) + rond(x + u * b, y - h * wielv(u), 6, HEET)
      + tekst(x + b, y + 20, 'tijd', { a: 'end' }) + tekst(x + 8, y - h - 14, 'snelheid', { a: 'start' }) + tekst(150, 28, 'trein', { a: 'start', b: 1, k: '#2c6f9f' }) + tekst(210, 28, 'wiel', { a: 'start', b: 1, k: DONKER })
      + schijn(k(1), vlak(108, 168, 144, 30, k(2) > .5 && k(3) < .5 ? '#fff' : ZACHT, 8) + tekst(180, 188, k(3) > .5 ? 'rem: vast, los, vast' : k(2) > .5 ? 'rem even los' : 'rem vast', { b: 1 }));
  }
});

export const munt = maak({
  duur: 16000, hoogte: 206, naam: 'Een rubberen band wordt plat op de weg. Een stalen wiel raakt de rail op een plekje zo groot als een munt.',
  teksten: ['Links een rubberen band, rechts een stalen wiel. Allebei dragen ze veel gewicht.', 'Rubber geeft mee. De band ligt plat op de weg en haakt vast in de ruwe steentjes.', 'Staal geeft bijna niet mee. Het wiel raakt de rail op een plekje zo groot als een munt.', 'Dat rolt heel licht, dus een trein is zuinig. Maar bij remmen is er weinig grip.'],
  teken(p, k) {
    const plat = 12 * k(1); let s = lijn(20, 150, 164, 150, INKT, 6) + Array.from({ length: 14 }, (_, i) => rond(26 + i * 10, 150, 3, ZACHT, INKT, 1)).join('');
    s += `<path d="M${f1(92 - 26 - plat)} ${146}A54 ${f1(54 - plat / 3)} 0 1 1 ${f1(92 + 26 + plat)} 146Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + rond(92, 94, 26, '#fff');
    s += vlak(196, 146, 144, 14, '#9fb0bd') + rond(268, 92, 53, ZACHT, INKT, 4) + rond(268, 92, 9, INKT);
    s += schijn(k(1), tekst(92, 184, 'groot vlak', { b: 1, k: GOED })) + schijn(k(2), rond(268, 146, 9, TWEE, DONKER) + tekst(268, 184, 'zo groot als een munt', { b: 1, k: FOUT, s: 14 }));
    return s + schijn(k(3), tekst(92, 24, 'veel grip', { b: 1, k: GOED }) + tekst(268, 24, 'weinig grip', { b: 1, k: FOUT }));
  }
});

registreer({ 'spoor-munt': munt, 'spoor-sokken': sokken, 'spoor-tikken': tikken, 'spoor-oppervlak': oppervlak, 'spoor-dynamo': dynamo, 'spoor-omweg': omweg, 'spoor-draden': draden, 'spoor-boodschap': boodschap, 'spoor-nagel': nagel, 'spoor-remwegen': remwegen });
