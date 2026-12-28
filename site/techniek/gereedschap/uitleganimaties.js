/* Animaties bij de hulpknoppen van Gereedschap en machines (issue #2276, ronde 18). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, pijl, maat, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, HOUT, op, schijn, draai, zet, pad, hand, vink, kruis, tandwiel } from '../mechanismenlab/animatiedelen.js';

const STAAL = '#a9b4c0';
/** Zaagblad van (x, y) naar rechts, met de tanden omlaag. */
const zaagblad = (x, y, b, h, stap, diep, k = STAAL) => { const P = [[x, y], [x, y + h]]; for (let q = 0; q + stap <= b + .1; q += stap) P.push([x + q, y + h + diep], [x + q + stap, y + h]); P.push([x + b, y]); return pad(P, INKT, 2, k, true); };
const boor = (x, y, l = 70) => vlak(x - 6, y - l, 12, l - 9, STAAL, 1) + [0, 1, 2, 3].map(i => lijn(x - 6, y - l + 14 + i * 13, x + 6, y - l + 6 + i * 13, INKT, 2)).join('') + pad([[x - 6, y - 9], [x, y], [x + 6, y - 9]], INKT, 2, STAAL, true);

export const papier = maak({
  duur: 14000, hoogte: 200, naam: 'Een stapel van tien vellen papier naast een liniaal. Tien vellen zijn samen ongeveer een millimeter dik.',
  teksten: ['Dit is één millimeter op een liniaal, heel sterk vergroot.', 'Leg er één vel papier naast. Dat is ongeveer 0,1 mm dik.', 'Tien vellen op elkaar zijn samen ongeveer 1 mm.', 'Een schuifmaat ziet dus nog het verschil van één velletje papier.'],
  teken(p, k) {
    const n = op([0, 1, 10, 10], k); let s = vlak(40, 24, 78, 156, '#f7e3a6', 2) + lijn(76, 164, 118, 164, INKT, 4) + lijn(76, 44, 118, 44, INKT, 4) + tekst(58, 170, '0', { b: 1 }) + tekst(58, 50, '1', { b: 1 }) + tekst(58, 108, 'mm', { b: 1 }); for (let i = 0; i < 10; i++) s += schijn(klem(n - i), vlak(136, 152 - i * 12, 130, 12, i % 2 ? '#fff' : ZACHT, 0));
    return s + schijn(k(1), tekst(278, Math.max(60, 164 - n * 6), `${Math.round(n)} ${Math.round(n) === 1 ? 'vel' : 'vellen'}`, { a: 'start', b: 1, k: DONKER }));
  }
});

export const winkelhaak = maak({
  duur: 16000, hoogte: 206, naam: 'Een winkelhaak ligt tegen de rand van een plank. Langs het dunne deel trek je een haakse lijn.',
  teksten: ['Een plank van bovenaf. Je wilt een lijn die recht oversteekt.', 'Op het oog wordt de lijn bijna altijd scheef.', 'Duw de dikke kant van de winkelhaak strak tegen de rand.', 'Trek de lijn langs het dunne deel. Nu is de hoek precies 90 graden.'],
  teken(p, k) {
    const w = k(2), y = 206 - 40 * w, l = k(3); let s = vlak(16, 30, 328, 116, HOUT, 0) + [52, 84, 118].map(q => lijn(26, q, 334, q + 3, DONKER, 1)).join('') + schijn(k(1), lijn(92, 146, 92 + 24 * k(1), 146 - 116 * k(1), FOUT, 4) + tekst(100, 22, 'scheef', { b: 1, k: FOUT }));
    s += schijn(w, zet(0, y - 166, vlak(190, 148, 118, 20, VAK, 3) + vlak(214, 18, 22, 130, STAAL, 0))); s += schijn(l, lijn(211, 146, 211, 146 - 116 * l, GOED, 4) + pad([[211, 128], [193, 128], [193, 146]], GOED, 3) + tekst(172, 22, '90°', { b: 1, k: GOED })); return s;
  }
});

export const rasp = maak({
  duur: 16000, hoogte: 206, naam: 'Een rasp met losse puntjes hapt stukjes uit hout. Een vijl met lange lijnen schaaft dunne laagjes weg.',
  teksten: ['Links een rasp, rechts een vijl. Van een afstand lijken ze op elkaar.', 'De rasp heeft losse puntjes. Die happen stukjes uit het hout, zoals een kaasrasp.', 'De vijl heeft lange, fijne lijnen. Die schaven een heel dun laagje weg.', 'Na de rasp is het hout ruw. Na de vijl is het glad.'],
  teken(p, k) {
    const b1 = k(1) * 14 * Math.sin(p * 22), b2 = k(2) * 14 * Math.sin(p * 22), punt = [0, 1, 2, 3, 4, 5].flatMap(i => [0, 1].map(j => [i * 21 + j * 10 + 12, 9 + j * 12])); let s = vlak(24, 112, 140, 50, HOUT, 0) + vlak(196, 112, 140, 50, HOUT, 0);
    s += pad(Array.from({ length: 29 }, (_, i) => [24 + i * 5, 112 + (i % 2 ? 6 * k(1) : 0)]), INKT, 3) + zet(26 + b1, 70, vlak(0, 0, 138, 30, STAAL, 2) + punt.map(([x, y]) => pad([[x - 4, y + 4], [x, y - 4], [x + 4, y + 4]], INKT, 2, '#fff', true)).join('')) + zet(198 + b2, 70, vlak(0, 0, 138, 30, STAAL, 2) + Array.from({ length: 15 }, (_, i) => lijn(4 + i * 8.6, 27, 11 + i * 8.6, 3, INKT, 1.6)).join(''));
    if (p > .8) s += [0, 1, 2, 3].map(i => rond(44 + i * 32, 172 + (i % 2) * 7, 4, HOUT)).join(''); if (p > 1.8) s += [0, 1, 2, 3, 4, 5, 6].map(i => rond(210 + i * 18, 170 + (i % 3) * 5, 1.4, HOUT, DONKER, 1)).join(''); return s + tekst(94, 40, 'rasp', { b: 1, s: 17 }) + tekst(266, 40, 'vijl', { b: 1, s: 17 }) + schijn(k(3), tekst(94, 200, 'ruw', { b: 1, k: FOUT }) + tekst(266, 200, 'glad', { b: 1, k: GOED }));
  }
});

export const tanden = maak({
  duur: 16000, hoogte: 200, naam: 'Een zaag met grove tanden haakt in een dunne metalen plaat. Een zaag met fijne tanden glijdt er doorheen.',
  teksten: ['Een dunne metalen plaat van opzij. Je wilt hem doorzagen.', 'Met grove tanden valt de plaat precies tussen twee tanden. De zaag blijft haken.', 'Met fijne tanden liggen er steeds meer tanden tegelijk op de plaat.', 'Nu glijdt de zaag rustig heen en weer en zaagt hij door.'],
  teken(p, k) {
    const f = k(2), bew = p > 2.4 ? 26 * Math.sin(p * 24) : 0, y = 66 + 12 * k(1) * (1 - f) + 5 * f + 12 * k(3); let s = vlak(150, 96, 46, 90, KOUD, 0) + tekst(173, 146, 'plaat', { b: 1, s: 14 }); s += schijn(1 - f, zaagblad(30 + 6 * k(1), y - 36, 300, 34, 60, 26)) + schijn(f, zaagblad(30 + bew, y - 6, 300, 30, 12, 7)); if (p > .9 && p < 1.6) s += kruis(262, 146); if (p > 2.6) s += vink(262, 146); return s + schijn(k(1), tekst(262, 180, f > .5 ? 'fijne tanden' : 'haakt vast', { b: 1, k: f > .5 ? GOED : FOUT }));
  }
});

export const steeg = maak({
  duur: 16000, hoogte: 206, naam: 'Twee zaaggleuven van bovenaf. Een breed blad past niet in de bocht, een smal blad wel.',
  teksten: ['Je kijkt van bovenaf op een plank. Je wilt een bocht zagen.', 'Het brede blad gaat eerst rechtdoor. In de bocht klemt het tegen de rand.', 'Een smal blad heeft ruimte in zijn eigen gleuf. Het draait mee.', 'Voor een bocht kies je dus een smal blad, zoals bij een figuurzaag.'],
  teken(p, k) {
    const P = (x, u) => u < .5 ? [x, 176 - 140 * u] : [x + 70 * (1 - Math.cos((u - .5) * Math.PI)), 106 - 70 * Math.sin((u - .5) * Math.PI)], deel = (x, u) => { const L = []; for (let i = 0; i <= 40; i++) if (i / 40 <= u + .001) L.push(P(x, i / 40)); return L; }; let s = vlak(10, 20, 340, 164, HOUT, 0); const lijntje = x => pad(deel(x, 1), DONKER, 2) ; s += lijntje(56) + lijntje(226);
    const a = .58 * klem((p - .3) / .7), b = 1 * klem((p - 1.3) / 1.2); if (a > .02) s += pad(deel(56, a), INKT, 13) + pad(deel(56, a), '#fff', 9); if (b > .02) s += pad(deel(226, b), INKT, 9) + pad(deel(226, b), '#fff', 5); const h = u => u < .5 ? 0 : (u - .5) * 180, qa = P(56, a), qb = P(226, b);
    s += draai(h(a) * .6, ...qa, vlak(qa[0] - 4, qa[1] - 6, 8, 46, STAAL, 1)) + draai(h(b), ...qb, vlak(qb[0] - 2.5, qb[1] - 4, 5, 13, STAAL, 1)); return s + tekst(120, 172, 'breed', { b: 1 }) + tekst(290, 172, 'smal', { b: 1 }) + schijn(k(1), kruis(96, 122)) + (p > 2.4 ? vink(318, 70) : '');
  }
});

export const volgorde = maak({
  duur: 16000, hoogte: 200, naam: 'Vier stappen op een rij: meten, aftekenen, klemmen, zagen. Zonder de lijn weet de zaag niet waar hij moet beginnen.',
  teksten: ['Je wilt een plank zagen. Dat is de laatste stap.', 'Maar waar moet je zagen? Dan moet er eerst een lijn staan.', 'En waar komt de lijn? Dan moet je eerst meten.', 'Klem de plank nog vast en je kunt beginnen. Werk dus terug vanaf het eind.'],
  teken(p, k) {
    const m = k(2), l = k(1), v = k(3), z = v * 12 * Math.sin(p * 26); let s = vlak(30, 118, 300, 30, HOUT, 0) + vlak(20, 150, 320, 10, VAK, 0); s += schijn(m, vlak(30, 98, 190, 14, '#f7e3a6', 1) + Array.from({ length: 20 }, (_, i) => lijn(34 + i * 10, 112, 34 + i * 10, i % 5 ? 106 : 102, INKT, 1.5)).join('')) + schijn(l, lijn(224, 118, 224, 148, FOUT, 4)) + schijn(v, pad([[72, 166], [52, 166], [52, 112], [72, 112]], INKT, 7) + pad([[72, 156], [72, 166]], INKT, 5));
    s += draai(-28, 224, 116, zaagblad(150 + z, 88, 130, 22, 9, 6) + vlak(280 + z, 82, 30, 34, HEET, 8)); [['meten', m, '1'], ['lijn', l, '2'], ['klemmen', v, '3'], ['zagen', 1, '4']].forEach(([n, u, c], i) => { s += `<g opacity="${(.2 + .8 * u).toFixed(2)}">` + rond(30 + i * 88, 184, 10, u > .5 ? GOED : ZACHT) + tekst(30 + i * 88, 189, c, { b: 1, s: 14, k: u > .5 ? '#fff' : INKT }) + tekst(44 + i * 88, 189, n, { a: 'start', b: 1, s: 14 }) + '</g>'; }); return s;
  }
});

/** Plankje van 300 mm, gleuf van 2 mm. */
export const GLEUF = 2, PLANK = 300;
export const gleuf = maak({
  duur: 18000, hoogte: 206, naam: 'Een plankje met een lijn op 300 millimeter. De zaaggleuf van 2 millimeter komt aan de afvalkant of juist aan de verkeerde kant.',
  teksten: ['Je hebt een plankje van 300 mm nodig. Rechts van de lijn is afval.', 'De zaag maakt een gleuf van 2 mm. Dat hout wordt zaagsel.', 'Zaag je links van de lijn, dan gaat die 2 mm van je plankje af. Het is te kort.', 'Zaag je aan de afvalkant, dan houd je precies 300 mm over.'],
  teken(p, k) {
    const fout = k(2) * (1 - k(3)), los = Math.max(fout, k(3)), g = 20 * k(1), x = 210; let s = '', x1 = x - g * fout; s += vlak(24, 74, x1 - 24, 60, HOUT, 0) + vlak(x1 + g + 26 * los, 74, 316 - x1 - g, 60, '#ead9b8', 0) + (k(1) > .05 && los < .4 ? vlak(x1, 74, g, 60, '#fff3cf', 0, FOUT, 2) : ''); s += lijn(x, 62, x, 146, FOUT, 3, ' stroke-dasharray="7 5"') + tekst(x, 54, 'lijn', { b: 1, k: FOUT }) + tekst(290, 110, 'afval', { b: 1, k: DONKER });
    if (los > .3) s += Array.from({ length: 9 }, (_, i) => rond(x1 + 4 + (i * 7) % 24, 150 + (i * 5) % 14, 1.8, HOUT, DONKER, 1)).join(''); return s + maat(24, x1, 178, p > 1.6 && p < 2.5 ? `${PLANK - GLEUF} mm: te kort` : p >= 2.5 ? `${PLANK} mm: goed` : `${PLANK} mm`, true, p > 1.6 && p < 2.5 ? FOUT : GOED);
  }
});

export const kuiltje = maak({
  duur: 16000, hoogte: 200, naam: 'Een boor glijdt weg op glad metaal. In een kuiltje blijft de punt op zijn plek.',
  teksten: ['Glad, hard metaal met een kruisje. Daar moet het gat komen.', 'De draaiende punt vindt geen houvast en glijdt weg. Het gat komt ernaast.', 'Sla eerst met een centerpons een kuiltje op het kruisje.', 'De punt zakt in het kuiltje en blijft daar, zoals een knikker in een kuil.'],
  teken(p, k) {
    const weg = k(1) * (1 - k(2)), put = k(2), x = 160 + 74 * weg + (p > .6 && p < 1.5 ? 5 * Math.sin(p * 50) : 0), in3 = k(3); let s = `<path d="M20 124H${f1(160 - 13 * put)}L160 ${f1(124 + 12 * put)}L${f1(160 + 13 * put)} 124H340V178H20Z" fill="${STAAL}" stroke="${INKT}" stroke-width="3"/>` + lijn(160, 104, 160, 120, FOUT, 2, ' stroke-dasharray="3 3"'); const pons = klem((p - 1.4) * 4) * (1 - klem((p - 2.4) * 4));
    s += schijn(pons, pad([[160, 122 + 12 * put], [150, 104], [150, 44], [170, 44], [170, 104]], INKT, 2.5, VAK, true) + vlak(134, 16 + 6 * Math.sin(p * 16), 52, 22, HEET, 3)) + schijn(1 - pons, boor(x, 122 + 12 * in3 * put, 92)); if (weg > .5) s += pijl(176, 88, 40, 0, FOUT, 5) + tekst(292, 92, 'glijdt weg', { b: 1, k: FOUT }); return s + schijn(in3, tekst(238, 92, 'blijft staan', { b: 1, k: GOED, a: 'start' }));
  }
});

export const splijten = maak({
  duur: 16000, hoogte: 206, naam: 'Een schroef dicht bij de rand laat het hout scheuren. Met een voorgeboord gaatje gaat het goed.',
  teksten: ['Een schroef dicht bij de rand van een plank.', 'De schroef duwt het hout opzij. Aan de rand kan het nergens heen: het scheurt.', 'Boor je eerst een dun gaatje, dan is er al ruimte.', 'De schroefdraad bijt zich vast in de zijkant van het gaatje. Het hout blijft heel.'],
  teken(p, k) {
    const schroef = (x, y) => pad([[x - 13, y], [x + 13, y], [x + 6, y + 10], [x + 6, y + 60], [x, y + 74], [x - 6, y + 60], [x - 6, y + 10]], INKT, 2, STAAL, true) + [0, 1, 2, 3].map(i => lijn(x - 9, y + 24 + i * 11, x + 9, y + 19 + i * 11, INKT, 3)).join(''), a = k(1), g = k(2), b = k(3); let s = '';
    s += pad([[16, 92], [58, 92], [64 - 0, 172], [16, 172]], INKT, 0, 'none') + `<path d="M20 92H${f1(70 - 5 * a)}L70 172H20Z" fill="${HOUT}" stroke="${INKT}" stroke-width="2.5"/><path d="M${f1(70 + 5 * a)} 92H164V172H70Z" fill="${HOUT}" stroke="${a > .1 ? INKT : HOUT}" stroke-width="2.5"/>` + pad([[70, 92], [164, 92], [164, 172], [20, 172]], INKT, 2.5) + schroef(70, 14 + 74 * a); if (a > .5) s += pad([[70, 150], [64, 160], [72, 172]], FOUT, 4) + pijl(52, 128, -26, 0, FOUT, 4) + pijl(88, 128, 26, 0, FOUT, 4);
    s += vlak(196, 92, 144, 80, HOUT, 0) + schijn(g, vlak(242, 92, 8, 72, '#fff', 0)) + schijn(g, schroef(246, 14 + 74 * b)); return s + tekst(92, 196, a > .5 ? 'scheurt' : 'zonder gaatje', { b: 1, k: a > .5 ? FOUT : INKT }) + schijn(g, tekst(268, 196, b > .5 ? 'blijft heel' : 'eerst voorboren', { b: 1, k: b > .5 ? GOED : INKT }));
  }
});

export const geleiding = maak({
  duur: 14000, hoogte: 206, naam: 'Een lintzaag van voren. Als de bovengeleiding zakt tot vlak boven het hout, is er bijna geen open zaagblad meer.',
  teksten: ['Een lintzaag met de bovengeleiding hoog. Er draait een lang stuk blad open rond.', 'Laat de geleiding zakken tot vlak boven het hout.', 'Nu is er bijna geen blad meer om aan te raken.', 'Duw het hout met een duwhout. Zo blijft je hand ver weg.'],
  teken(p, k) {
    const y = op([54, 118, 118, 118], k), d = k(3), schuif = 10 * k(3) * Math.sin(p * 8); let s = vlak(20, 12, 46, 176, VAK, 4) + vlak(20, 12, 210, 30, VAK, 4) + vlak(66, 158, 270, 14, STAAL, 1) + lijn(180, 42, 180, 158, INKT, 4) + Array.from({ length: 14 }, (_, i) => { const q = 44 + ((i * 8 + p * 90) % 112); return lijn(180, q, 174, q + 3, INKT, 1.6); }).join('') + vlak(163, 42, 34, y - 42 + 6, '#8593a5', 2) + vlak(158, y, 44, 12, TWEE, 2) + vlak(150 + schuif, 134, 112, 24, HOUT, 0);
    const o = 134 - y - 12; if (o > 20) s += lijn(212, y + 14, 212, 132, FOUT, 4) + tekst(222, y + o / 2 + 16, 'open blad', { a: 'start', b: 1, k: FOUT }); else s += tekst(214, 112, 'bijna dicht', { a: 'start', b: 1, k: GOED }); return s + schijn(d, vlak(262 + schuif, 138, 40, 14, DONKER, 2) + zet(314 + schuif, 142, `<g transform="scale(-1 1)">${hand(8, 0, .7)}</g>`) + tekst(290, 194, 'duwhout', { b: 1 }));
  }
});

export const schijf = maak({
  duur: 16000, hoogte: 206, naam: 'Een schuurschijf van voren. Aan de kant die omlaag draait blijft het hout liggen, aan de andere kant wordt het opgetild.',
  teksten: ['Een schuurschijf draait rond. Links gaat hij omlaag, rechts omhoog.', 'Leg het hout links. De schijf duwt het stevig op de tafel.', 'Leg je het rechts, dan tilt de schijf het op en slaat het uit je handen.', 'Werk dus altijd aan de kant die naar beneden draait.'],
  teken(p, k) {
    const a = -p * 420, r = k(2) * (1 - k(3)), l = Math.max(k(1) * (1 - k(2)), k(3)); let s = rond(180, 100, 84, '#c98a5b', INKT, 4) + draai(a, 180, 100, [0, 60, 120, 180, 240, 300].map(h => draai(h, 180, 100, lijn(180, 34, 180, 52, INKT, 4))).join('')) + rond(180, 100, 8, INKT) + pijl(118, 66, 0, 40, GOED, 7) + pijl(242, 106, 0, -40, FOUT, 7) + vlak(60, 142, 240, 60, '#fff', 0, '#fff', 0) + vlak(56, 142, 248, 12, STAAL, 1);
    s += schijn(l, vlak(76, 118, 84, 24, HOUT, 0) + tekst(118, 180, 'blijft liggen', { b: 1, k: GOED })) + schijn(r, draai(-24 * r, 210, 142, vlak(206, 118 - 18 * r + 3 * Math.sin(p * 60), 84, 24, HOUT, 0)) + tekst(248, 180, 'vliegt omhoog', { b: 1, k: FOUT })); return s;
  }
});

export const spleet = maak({
  duur: 16000, hoogte: 206, naam: 'Een slijpsteen met een steun. Bij een grote spleet wordt het werkstuk naar beneden getrokken, bij een kleine spleet niet.',
  teksten: ['Een slijpsteen draait naar beneden, langs de steun.', 'Is de spleet groot, dan trekt de steen het werkstuk erin. Het klemt vast.', 'Bij een kleine spleet past het werkstuk er niet tussen.', 'De steen slijpt en het werkstuk blijft op de steun liggen.'],
  teken(p, k) {
    const g = op([30, 30, 5, 5], k), f = k(1) * (1 - k(2)), x = 196 + g; let s = rond(110, 100, 84, '#b9b0a4', INKT, 4) + draai(p * 500, 110, 100, [0, 90, 180, 270].map(h => draai(h, 110, 100, lijn(110, 28, 110, 42, INKT, 4))).join('')) + rond(110, 100, 10, INKT) + pijl(176, 50, 8, 42, DONKER, 6) + vlak(x, 106, 60, 16, VAK, 1) + vlak(x + 38, 122, 16, 66, VAK, 1);
    s += draai(-62 * f, x + 4, 100, vlak(196 + 22 * f + (p > 2.5 ? 2 * Math.sin(p * 40) : 0), 88, 124, 15, TWEE, 1)); if (f > .5) s += kruis(300, 60); if (p > 2.5) s += vink(300, 60) + [0, 1, 2, 3].map(i => { const u = (p * 6 + i / 4) % 1; return lijn(192 - u * 6, 108 + u * 60, 190 - u * 6, 116 + u * 60, HEET, 2.5); }).join(''); return s + tekst(278, 200, f > .5 || p < .5 ? 'grote spleet' : 'kleine spleet', { b: 1, k: p > 1.6 ? GOED : FOUT });
  }
});

export const sleutel = maak({
  duur: 16000, hoogte: 220, naam: 'De klauwplaat van een draaibank met de losse sleutel er nog in. Als de machine start, vliegt de sleutel weg.',
  teksten: ['Met een losse sleutel draai je de klauwplaat vast.', 'De sleutel blijft zitten en iemand zet de machine aan. Hij draait eerst mee.', 'Dan vliegt hij weg, zo de werkplaats in.', 'Hand los? Dan eerst de sleutel eruit en op zijn plek. Pas daarna mag de machine aan.'],
  teken(p, k) {
    const a = p < .5 ? 0 : p < 2.4 ? (p - .5) * 300 : 0, v = klem((p - 1.5) * 2) , goed = k(3), cx = 130, cy = 122, key = '<g>' + lijn(0, 0, 0, -44, INKT, 8) + lijn(-22, -44, 22, -44, INKT, 8) + '</g>'; let s = draai(p > 2.6 ? p * 500 : a, cx, cy, rond(cx, cy, 52, STAAL, INKT, 4) + [0, 120, 240].map(h => draai(h, cx, cy, vlak(cx - 8, cy - 44, 16, 28, VAK, 2))).join('') + rond(cx, cy, 15, TWEE));
    if (v < .02 && goed < .5) s += `<g transform="rotate(${f1(a)} ${cx} ${cy}) translate(${cx} ${cy - 50})">${key}</g>`; else if (goed < .5) s += `<g transform="translate(${f1(cx + 60 + 150 * v)} ${f1(cy - 70 + 30 * v)}) rotate(${f1(p * 700)})">${key}</g>` + pijl(214, 62, 44, 8, FOUT, 5) + tekst(280, 150, 'gevaar!', { b: 1, s: 18, k: FOUT }); else s += schijn(goed, vlak(246, 150, 92, 10, HOUT, 1) + `<g transform="translate(270 140) rotate(90)">${key}</g>` + vink(290, 76)); return s;
  }
});

export const mouw = maak({
  duur: 16000, hoogte: 200, naam: 'Een los draadje van een handschoen raakt een draaiende boor en wikkelt zich eromheen. De hand wordt meegetrokken.',
  teksten: ['Een draaiende boor en een hand met een handschoen.', 'Eén los draadje raakt de boor.', 'Het wikkelt zich razendsnel om de boor. De stof wordt meegetrokken.', 'Zonder handschoen is er niets dat vast kan haken. Houd je hand ook dan op afstand.'],
  teken(p, k) {
    const w = k(2) * (1 - k(3)), z = k(3), hx = op([226, 206, 152, 266], k); let s = vlak(92, 14, 40, 30, VAK, 3) + boor(112, 150, 108) + vlak(60, 158, 180, 24, STAAL, 0); const kl = z > .5 ? HUID : HEET;
    s += `<g transform="translate(${f1(hx)} 96)">` + `<path d="M0 -6Q-2 -12 8 -13H46V22H20Q12 22 14 12L20 4H6Q0 2 0 -6Z" fill="${kl}" stroke="${INKT}" stroke-width="2.5"/>` + vlak(46, -16, 44, 40, VAK, 3) + '</g>'; if (z < .5) { const n = 5 * w; s += p > .5 ? `<path d="M${f1(hx + 2)} 90Q${f1((hx + 118) / 2)} ${f1(80 + 8 * Math.sin(p * 30))} 118 92" fill="none" stroke="${HEET}" stroke-width="3.5"/>` : `<path d="M${f1(hx + 2)} 90q-16 -8 -30 4" fill="none" stroke="${HEET}" stroke-width="3.5"/>`; for (let i = 0; i < n; i++) s += lijn(104, 94 + i * 6, 120, 90 + i * 6, HEET, 5); if (w > .5) s += pijl(262, 62, -52, 0, FOUT, 7); }
    s += `<path d="M128 56a18 8 0 0 1 -32 0" fill="none" stroke="${GOED}" stroke-width="4"/>` ; return s + schijn(z, tekst(300, 40, 'geen stof', { b: 1, k: GOED }));
  }
});

export const borden = maak({
  duur: 16000, hoogte: 200, naam: 'Drie veiligheidsborden. Blauw en rond is moeten, rood met een streep is verboden, geel en driehoekig is gevaar.',
  teksten: ['Drie borden. Het plaatje laten we nog even weg. De kleur en de vorm zeggen al genoeg.', 'Blauw en rond: dit moet je doen.', 'Rood en rond met een streep: dit mag je niet doen.', 'Geel en driehoekig: pas op, hier is gevaar.'],
  teken(p, k) {
    const g = i => Math.round(p) === i || p < .5 ? 1 : .35, a = [g(1), g(2), g(3)], sc = i => Math.round(p) === i ? 1.12 : 1; const B = [rond(0, 0, 42, '#1f5fa8', INKT, 2), rond(0, 0, 38, '#fff', FOUT, 9) + lijn(-26, -26, 26, 26, FOUT, 9), pad([[0, -44], [48, 38], [-48, 38]], INKT, 8, '#ffd21f', true)]; return B.map((b, i) => `<g opacity="${a[i]}" transform="translate(${64 + i * 116} 82) scale(${sc(i + 1)})">${b}</g>` + schijn(k(i + 1), tekst(64 + i * 116, 158, ['dit moet', 'dit mag niet', 'pas op'][i], { b: 1, s: 17, k: ['#1f5fa8', FOUT, DONKER][i] }))).join('');
  }
});

export const haartjes = maak({
  duur: 18000, hoogte: 200, naam: 'Haarcellen diep in het oor bewegen mee met geluid. Bij hard geluid breken er een paar af en die komen niet terug.',
  teksten: ['Diep in je oor staan heel kleine haartjes. Die staan op haarcellen.', 'Bij gewoon geluid bewegen ze zachtjes mee. Zo hoor je.', 'Bij heel hard geluid slaan ze heen en weer. Er gaan er een paar kapot.', 'Wat stuk is, groeit niet meer aan. Dat geluid hoor je daarna minder goed.'],
  teken(p, k) {
    const A = op([1, 6, 26, 5], k), stuk = k(2); let s = ''; for (let i = 0; i < 9; i++) { const x = 40 + i * 35, kapot = [2, 4, 5, 7].includes(i) ? stuk : 0, h = A * Math.sin(p * 34 + i * .7); s += vlak(x - 13, 126, 26, 44, kapot > .5 ? '#cfcfcf' : '#f1b9a8', 8); s += [-6, 0, 6].map(d => kapot > .5 ? lijn(x + d, 126, x + d + 4, 119, INKT, 2.5) + (p < 2.6 ? '' : lijn(x + d * 2 - 4, 184, x + d * 2 + 12, 186, INKT, 2)) : draai(h, x + d, 126, lijn(x + d, 126, x + d, 88 - Math.abs(d), INKT, 3))).join(''); }
    const G = op([0, 6, 24, 6], k), P = []; for (let x = 20; x <= 340; x += 4) P.push([x, 46 + G * Math.sin(x * .1 - p * 34)]); return s + pad(P, p > 1.5 && p < 2.5 ? FOUT : KOUD, 4) + tekst(24, 18, ['stil', 'gewoon geluid', 'veel te hard', 'blijvende schade'][Math.round(p)], { a: 'start', b: 1, k: p > 1.5 ? FOUT : INKT });
  }
});

export const noodstop = maak({
  duur: 14000, hoogte: 200, naam: 'Een rode noodstop wordt ingedrukt. De machine stopt meteen en gaat niet vanzelf weer aan.',
  teksten: ['De machine draait. Dan ziet iemand gevaar.', 'Iedereen mag op de noodstop drukken. Je hoeft niets te vragen.', 'De machine stopt.', 'Hij blijft uit. Pas als alles veilig is, zet je docent hem weer aan.'],
  teken(p, k) {
    const d = klem((p - .6) * 3), h = p < 1 ? p * 700 : 700 + 120 * (1 - Math.exp(-(p - 1) * 6)); let s = tandwiel(250, 94, 56, 14, h, STAAL) + rond(250, 94, 9, INKT) + vlak(46, 112, 92, 60, '#ffd21f', 5) + vlak(82, 88 + 10 * d, 20, 30, VAK, 0) + `<path d="M52 ${f1(92 + 12 * d)}Q54 ${f1(66 + 12 * d)} 92 ${f1(66 + 12 * d)}Q130 ${f1(66 + 12 * d)} 132 ${f1(92 + 12 * d)}Z" fill="${FOUT}" stroke="${INKT}" stroke-width="3"/>`; const hh = klem(p * 1.8) * (1 - k(2)); s += schijn(hh, `<g transform="translate(92 ${f1(54 + 12 * d)}) rotate(90)">${hand(0, 0, .9)}</g>`);
    return s + tekst(92, 194, 'noodstop', { b: 1 }) + tekst(250, 178, p < 1.2 ? 'draait' : 'staat stil', { b: 1, s: 17, k: p < 1.2 ? FOUT : GOED });
  }
});

registreer({ 'ger-papier': papier, 'ger-winkelhaak': winkelhaak, 'ger-rasp': rasp, 'ger-tanden': tanden, 'ger-steeg': steeg, 'ger-volgorde': volgorde, 'ger-gleuf': gleuf, 'ger-kuiltje': kuiltje, 'ger-splijten': splijten,
  'ger-geleiding': geleiding, 'ger-schijf': schijf, 'ger-spleet': spleet, 'ger-sleutel': sleutel, 'ger-mouw': mouw, 'ger-borden': borden, 'ger-haartjes': haartjes, 'ger-noodstop': noodstop });
