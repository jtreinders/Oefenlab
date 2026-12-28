/* Animaties bij de hulpknoppen van Verwarming, warm water en koeling (issue #2276, ronde 16). Geen DOM.
   Getest in bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, maak, thermometer, registreer } from '../mechanismenlab/animatiebasis.js';
import { op, schijn, water, stroom, vlam, zon, hand, pad, vat, HEET, KOUD } from '../mechanismenlab/animatiedelen.js';
import { pomp } from '../motorenlab/fietspomp.js';
import '../warmtepomplab/uitleganimaties.js';   // wp-spuitbus

/** Kleur tussen koud (blauw) en heet (oranje). */
const mix = u => { const a = [91, 159, 208], b = [224, 103, 63]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * klem(u))).join(',')})`; };
const damp = (x, y, p, u = 1) => schijn(u, [0, 1, 2].map(i => `<path d="M${x + i * 16} ${y}q-7 -8 0 -16t0 -16" fill="none" stroke="${VAK}" stroke-width="3" stroke-linecap="round" transform="translate(0 ${f1(-4 * Math.sin(p * 9 + i))})"/>`).join(''));

export const pan = maak({
  duur: 16000, hoogte: 210, naam: 'Een pan met water boven een vlam. De warmte gaat door de bodem, het vuur blijft buiten de pan.',
  teksten: ['Onder een pan brandt gas. Het water in de pan is nog koud.', 'De vlam maakt de bodem heet. De bodem geeft de warmte door aan het water.', 'Het water is heet. Toch is er geen gas en geen rook in het water gekomen.', 'In de ketel is de pan een metalen wand met bochten. Binnen stroomt cv-water, buiten het hete gas.'],
  teken(p, k) {
    const u = op([0, .5, 1, 1], k), m = k(3); let s = '';
    s += schijn(1 - m, vat(80, 146, 130, 84, .75, mix(u)) + lijn(210, 74, 262, 74, INKT, 7) + lijn(80, 146, 210, 146, u > 0 ? HEET : INKT, 6) + [0, 1, 2].map(i => vlam(110 + i * 35, 192, .9 + .08 * Math.sin(p * 20 + i))).join('') + (u > .1 && u < .95 ? pijl(128, 140, 0, -30, HEET, 5) + pijl(162, 140, 0, -30, HEET, 5) : '') + damp(125, 60, p, k(2)) + thermometer(316, 170, .1 + .75 * u, '', 100));
    const bocht = [[40, 46], [250, 46], [250, 86], [70, 86], [70, 126], [300, 126]];
    s += schijn(m, vlak(56, 26, 214, 120, '#fbe6dd', 6) + pad(bocht, INKT, 20) + pad(bocht, WATER, 14) + stroom(bocht, 12, p * .6, u => mix(u), 5) + [0, 1, 2, 3].map(i => vlam(90 + i * 48, 184, .8 + .08 * Math.sin(p * 20 + i))).join('') + tekst(30, 74, 'koud', { b: 1 }) + tekst(312, 152, 'warm', { b: 1 }));
    return s;
  }
});

export const bril = maak({
  duur: 18000, hoogte: 214, naam: 'Twee brillen in dezelfde warme, vochtige lucht. Alleen de koude bril beslaat.',
  teksten: ['Je komt uit de kou een warme keuken in. In de lucht zit waterdamp.', 'Op je koude bril verandert de damp in druppeltjes. De bril beslaat en wordt daarbij warmer.', 'Een bril die al warm is, beslaat niet. De damp blijft dan damp.', 'De wand in de ketel is de bril. Is het retourwater koel genoeg, dan slaat er damp op neer.'],
  teken(p, k) {
    const b = k(1), w = k(2), glas = (x, y, kl, nat) => {
      let g = ''; for (const dx of [-34, 34]) { g += rond(x + dx, y, 28, kl, INKT, 5); for (let i = 0; i < 9; i++) g += schijn(nat, rond(x + dx + [-14, 0, 14][i % 3], y + [-14, 0, 14][Math.floor(i / 3)], 3.6, KOUD, '#fff', 1)); }
      return g + pad([[x - 6, y - 4], [x, y - 9], [x + 6, y - 4]], INKT, 5); };
    let s = vlak(4, 24, 352, 122, '#fbf1e2', 8, ZACHT, 2);
    for (let i = 0; i < 26; i++) { const x = 20 + (i * 67) % 320 + 5 * Math.sin(p * 6 + i), y = 38 + (i * 41) % 94 + 5 * Math.cos(p * 5 + i * 2); s += rond(x, y, 2.6, '#fff', VAK, 1.2); }
    s += glas(92, 84, '#eaf4fb', b) + tekst(92, 166, b > .5 ? 'was koud: beslaat' : 'koude bril', { b: 1 }) + schijn(w, glas(268, 84, '#fdeee6', 0) + tekst(268, 166, 'warm: blijft droog', { b: 1 }));
    return s + schijn(k(3), tekst(180, 200, 'koel retourwater = koude bril', { b: 1, k: DONKER }));
  }
});

export const mok = maak({
  duur: 16000, hoogte: 200, naam: 'Een hand om een mok hete thee. De warmte gaat door de wand, de thee blijft in de mok.',
  teksten: ['Je pakt met koude handen een mok hete thee.', 'De wand van de mok wordt heet. Er stroomt warmte door de wand naar je hand.', 'Je hand is warm en de thee is wat koeler. Je hand is droog: er kwam geen thee door de wand.', 'Zo werkt het ook tussen twee waterstromen. Alleen de warmte gaat door het metaal.'],
  teken(p, k) {
    const u = op([0, .6, 1, 1], k); let s = vat(176, 164, 96, 104, .82, mix(1 - .35 * u)) + `<path d="M272 86h18q18 0 18 22t-18 22h-18" fill="none" stroke="${INKT}" stroke-width="6"/>`;
    s += lijn(176, 60, 176, 164, u > .1 ? HEET : INKT, 8) + hand(170, 112, 1.9) + damp(206, 52, p) + (u > .05 ? pijl(214, 96, -62, 0, HEET, 6) + pijl(214, 136, -62, 0, HEET, 6) : '');
    s += tekst(224, 188, 'thee', { b: 1 }) + tekst(104, 188, u > .7 ? 'warme hand' : 'koude hand', { b: 1 });
    return s;
  }
});

/** Twee gelijke waterstromen langs een wand: 60 graden verschil bij de ingangen. x = 0 links. NTU = 2. */
export function strook(mee, x) {
  if (mee) { const d = 60 * Math.exp(-4 * x); return { warm: 50 + d / 2, koud: 50 - d / 2 }; }
  return { warm: 80 - 40 * x, koud: 60 - 40 * x };
}
const stroken = mee => maak({
  duur: 20000, hoogte: 214, naam: mee ? 'Warm en koud water stromen dezelfde kant op. De temperaturen groeien naar elkaar toe.' : 'Warm en koud water stromen tegen elkaar in. Op elke plek is er 20 graden verschil.',
  teksten: mee
    ? ['Warm water van 80 °C en koud water van 20 °C komen allebei links binnen.', 'Aan het begin is het verschil groot. Er gaat daar veel warmte door de wand.', 'Verderop zijn ze bijna even warm. Zonder verschil stroomt er geen warmte meer.', 'Allebei komen ze rond 50 °C uit de wisselaar. Verder komt het koude water niet, hoe lang je de buis ook maakt.']
    : ['Warm water van 80 °C komt links binnen. Koud water van 20 °C komt rechts binnen.', 'Rechts treft het koudste water het warme water dat al is afgekoeld. Er is nog steeds verschil.', 'Links treft het opgewarmde water juist het heetste water. Ook daar kan er nog warmte bij.', 'Op elke plek is er 20 graden verschil. De hele wand werkt dus mee en het koude water komt op 60 °C.'],
  teken(p, k) {
    const x0 = 34, b = 292, voor = [0, .35, .8, 1], u = op(voor, k); let s = '';
    for (let i = 0; i < 6; i++) {
      const x = (i + .5) / 6, t = strook(mee, i / 5), aanW = i / 5 <= u + .02, aanK = mee ? aanW : 1 - i / 5 <= u + .02, X = x0 + i * b / 6;
      s += vlak(X, 40, b / 6, 40, aanW ? mix((t.warm - 20) / 60) : '#fff', 0, '#fff', 1) + vlak(X, 92, b / 6, 40, aanK ? mix((t.koud - 20) / 60) : '#fff', 0, '#fff', 1);
      if (aanW) s += tekst(x0 + x * b, 66, Math.round(t.warm), { b: 1 }); if (aanK) s += tekst(x0 + x * b, 118, Math.round(t.koud), { b: 1 });
      if (aanW && aanK && t.warm - t.koud > 3) s += pijl(x0 + x * b, 72, 0, 10 + (t.warm - t.koud) * .3, INKT, 2 + (t.warm - t.koud) * .06);
    }
    s += lijn(x0, 86, x0 + b, 86, INKT, 5) + vlak(x0, 40, b, 92, 'none', 0, INKT, 2.5) + pijl(2, 60, 28, 0, HEET, 5) + (mee ? pijl(2, 112, 28, 0, KOUD, 5) : pijl(358, 112, -28, 0, KOUD, 5));
    return s + tekst(180, 28, 'warm water (°C)', { b: 1 }) + tekst(180, 154, 'koud water (°C)', { b: 1 }) + schijn(k(3), tekst(180, 190, mee ? 'verschil: van 60 naar bijna 0' : 'verschil: overal 20', { b: 1, k: DONKER }));
  }
});
export const meestroom = stroken(true), tegenstroom = stroken(false);

export const eend = maak({
  duur: 18000, hoogte: 220, naam: 'Een eendenpoot in ijskoud water met twee bloedvaten naast elkaar. Het warme bloed omlaag verwarmt het koude bloed omhoog.',
  teksten: ['Een eend staat in water van 0 °C. In de poot liggen twee bloedvaten vlak naast elkaar.', 'Warm bloed stroomt omlaag. Koud bloed uit de voet stroomt omhoog.', 'Onderweg gaat de warmte van het ene naar het andere bloedvat, over de hele poot.', 'In de voet komt bijna koud bloed aan. Daar valt weinig warmte meer te verliezen.'],
  teken(p, k) {
    const u = k(1), n = [38, 30, 22, 14, 6], m = [34, 26, 18, 10, 3], kl = t => mix(t / 38); let s = water(4, 150, 352, 66, '#d8ecf7');
    s += `<path d="M20 74Q30 30 66 34Q92 36 88 62Q120 58 146 76L160 62Q160 104 118 112H70Q26 112 20 74Z" fill="#fff" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>` + rond(48, 52, 3, INKT) + pad([[22, 64], [4, 70], [24, 76]], INKT, 2.5, TWEE, true) + lijn(92, 112, 92, 196, TWEE, 9) + pad([[72, 200], [92, 192], [112, 200]], TWEE, 7);
    s += vlak(196, 14, 118, 198, '#fdf3e0', 14, TWEE, 3) + lijn(108, 150, 196, 120, VAK, 1.5);
    n.forEach((t, i) => { const y = 26 + i * 36; s += vlak(212, y, 36, 36, u > (i / 6) ? kl(t) : '#fff', 0, '#fff', 1) + vlak(262, y, 36, 36, u > ((4 - i) / 6) ? kl(m[i]) : '#fff', 0, '#fff', 1); if (u > .95) s += tekst(230, y + 23, t, { b: 1 }) + tekst(280, y + 23, m[i], { b: 1 }); if (k(2) > .3) s += pijl(243, y + 30, 24, 0, HEET, 3); });
    s += vlak(212, 26, 36, 180, 'none', 6) + vlak(262, 26, 36, 180, 'none', 6) + pijl(204, 40, 0, 40, HEET, 4) + pijl(306, 196, 0, -40, KOUD, 4);
    return s + tekst(338, 34, '°C', { b: 1 }) + tekst(338, 204, 'voet', { s: 14, b: 1 });
  }
});

export const slalom = maak({
  duur: 18000, hoogte: 206, naam: 'Water in een brede buis neemt de kortste weg. Met schotten moet het zigzag langs alle buizen.',
  teksten: ['Water zoekt de makkelijkste weg. Zonder schotten stroomt het recht van ingang naar uitgang.', 'Veel buizen krijgen dan nauwelijks warm water langs zich heen.', 'Zet er schotten in. Nu moet het water op en neer, als een skiër in een slalom.', 'Het water komt overal langs en stroomt sneller. Zo gaat er meer warmte door dezelfde buizen.'],
  teken(p, k) {
    const m = k(2), y = 34, h = 132; let s = vlak(30, y, 300, h, '#fdf0ea', 6, INKT, 3);
    for (let i = 0; i < 4; i++) s += vlak(30, y + 20 + i * 27, 300, 11, ZACHT, 0, VAK, 1.5);
    s += schijn(m, [0, 1, 2, 3].map(i => lijn(90 + i * 60, i % 2 ? y + 34 : y, 90 + i * 60, i % 2 ? y + h : y + h - 34, INKT, 6)).join(''));
    const recht = [[12, 52], [60, 52], [120, 52], [180, 52], [240, 52], [300, 52], [350, 52]], zig = [[12, 52], [60, 148], [120, 148], [120, 52], [180, 52], [180, 148], [240, 148], [240, 52], [300, 52], [350, 52]];
    s += schijn(1 - m, stroom(recht, 16, p * .8, HEET, 5)) + schijn(m, stroom(zig, 26, p * .8, HEET, 5));
    return s + tekst(180, 192, m > .5 ? 'met schotten' : 'zonder schotten', { b: 1 });
  }
});

export const plakjes = maak({
  duur: 16000, hoogte: 200, naam: 'Een blok kaas wordt in tien plakken gesneden. De plakken hebben samen veel meer buitenkant.',
  teksten: ['Een blok kaas van 10 bij 10 bij 10 cm heeft 600 cm² buitenkant.', 'Je snijdt het blok in tien plakken van 1 cm dik.', 'Elke plak heeft 240 cm² buitenkant. Samen is dat 2400 cm², vier keer zo veel.', 'Zo krijgt water tussen dunne platen heel veel wand, in een klein kastje.'],
  teken(p, k) {
    const g = 14 * k(1), warm = k(3); let s = '';
    for (let i = 0; i < 10; i++) { const x = 100 + i * 10 + (i - 4.5) * g; s += pad([[x, 150], [x, 70], [x + 26, 50], [x + 26, 130]], INKT, 1.6, warm > .5 ? (i % 2 ? '#f3b8a2' : '#b9d9ee') : '#f6d374', true) + pad([[x, 150], [x + 10, 150], [x + 10, 70], [x, 70]], INKT, 1.6, warm > .5 ? (i % 2 ? HEET : KOUD) : TWEE, true) + pad([[x, 70], [x + 10, 70], [x + 36, 50], [x + 26, 50]], INKT, 1.6, '#fff3cc', true); }
    s += schijn(1 - k(2), tekst(180, 184, k(1) > .5 ? '10 plakken' : 'buitenkant: 600 cm²', { b: 1 })) + schijn(k(2) * (1 - warm), tekst(180, 184, 'buitenkant: 10 × 240 = 2400 cm²', { b: 1 }));
    return s + schijn(warm, tekst(180, 184, 'om en om warm en koud water', { b: 1 }));
  }
});

export const flesje = maak({
  duur: 16000, hoogte: 206, naam: 'Een flesje melk staat in een pan warm water. De melk wordt warm, melk en water blijven apart.',
  teksten: ['Een babyflesje met koude melk gaat in een pan warm water.', 'De warmte gaat door de wand van het flesje naar de melk.', 'De melk is warm. Er zit geen pannenwater in de melk.', 'Het netwater is het water in de pan. Het water in jouw huis is de melk.'],
  teken(p, k) {
    const u = op([0, .5, 1, 1], k), n = k(3), y = 150 - 24 * (1 - klem(p * 3 + .4)); let s = vat(70, 172, 190, 92, .78, mix(.9 - .25 * u));
    s += vlak(136, y - 84, 58, 90, '#fff', 8, INKT, 3) + vlak(139, y - 62, 52, 65, u > .5 ? '#fde9d8' : '#f2f6fa', 5, ZACHT, 1) + vlak(142, y - 98, 46, 14, VAK, 3) + `<path d="M152 ${f1(y - 98)}q13 -26 26 0Z" fill="#e0ac85" stroke="${INKT}" stroke-width="2"/>`;
    if (u > .05 && n < .5) s += pijl(100, 128, 34, 0, HEET, 5) + pijl(230, 128, -34, 0, HEET, 5);
    return s + thermometer(306, 168, .1 + .65 * u, '', 90) + schijn(1 - n, tekst(165, 134, 'melk', { b: 1 }) + tekst(165, 196, 'warm water', { b: 1 })) + schijn(n, tekst(165, 126, 'huis', { b: 1 }) + tekst(165, 196, 'water van het warmtenet', { b: 1 }));
  }
});

export const tuinslang = maak({
  duur: 16000, hoogte: 196, naam: 'Een tuinslang vol water ligt in de zon. Het eerste water dat eruit komt, is heet.',
  teksten: ['Een donkere tuinslang ligt op een zomerdag in de zon. Er zit stilstaand water in.', 'De slang neemt zonlicht op en wordt warm. Het water in de slang wordt mee warm.', 'Je draait de kraan open. Eerst komt er heet water uit, daarna weer koud.', 'Een collector doet dit expres. Een donkere plaat vangt het licht en de vloeistof haalt de warmte op.'],
  teken(p, k) {
    const u = k(1), v = k(2), rij = [[40, 150], [250, 150], [250, 120], [70, 120], [70, 90], [250, 90], [290, 116], [326, 116]]; let s = zon(46, 40, 18);
    s += [0, 1, 2].map(i => pijl(84 + i * 52, 26, 18, 44, TWEE, 4)).join('') + pad(rij, INKT, 20) + pad(rij, mix(u * (1 - .15 * v)), 13);
    if (v > .02) { s += pad([[40, 150], [250, 150], [250, 120], [160, 120]].slice(0, 2 + Math.round(2 * v)), KOUD, 13); for (let i = 0; i < 5; i++) s += rond(332 + 3 * Math.sin(i), 122 + ((p * 2 + i / 5) % 1) * 50, 4, HEET, '#fff', 1); }
    return s + tekst(200, 184, v > .5 ? 'vooraan heet, achteraan koud' : u > .5 ? 'water wordt heet' : 'water is nog koud', { b: 1 });
  }
});

export const bad = maak({
  duur: 18000, hoogte: 210, naam: 'Een bad met een open kraan en een open afvoer. Het waterpeil volgt het verschil.',
  teksten: ['Zie het vat als een bad. Het waterpeil staat voor de warmte in het vat.', 'De kraan is warmte van de zon. Er komt meer bij dan eraf gaat, dus het peil stijgt.', 'De zon is weg en de kraan gaat dicht. Iemand doucht: de afvoer staat open.', 'Er gaat meer uit dan erin komt. Het peil zakt en het vat koelt af.'],
  teken(p, k) {
    const h = op([.35, .8, .7, .25], k), kraan = op([.3, 1, 0, 0], k), uit = op([.3, .3, 1, 1], k); let s = vlak(90, 158 - 96 * h, 190, 96 * h, '#f0a78c', 0, '#f0a78c', 0) + pad([[90, 54], [90, 158], [280, 158], [280, 54]], INKT, 5);
    s += pad([[40, 24], [124, 24], [124, 40]], INKT, 9) + (kraan > .05 ? lijn(124, 46, 124, 156 - 96 * h, HEET, 2 + 9 * kraan) : '') + pad([[246, 160], [246, 178]], INKT, 16) + (uit > .05 ? lijn(246, 166, 246, 196, HEET, 2 + 8 * uit) : '');
    s += tekst(186, 30, 'warmte erin', { a: 'start', b: 1 }) + tekst(228, 198, 'warmte eruit', { a: 'end', b: 1 }) + tekst(185, 146, 'warmte in het vat', { b: 1 });
    return s;
  }
});

export const natte = maak({
  duur: 16000, hoogte: 200, naam: 'Een natte arm na het zwemmen. Het water verdampt en neemt warmte uit de huid mee.',
  teksten: ['Je komt uit het zwembad. Er zitten druppels op je arm.', 'De druppels verdampen. Daar is warmte voor nodig, en die komt uit je huid.', 'De druppels zijn weg en je arm voelt koud, ook al is de lucht warm.', 'In de verdamper verdampt koudemiddel. Het haalt de warmte uit de lucht van de kamer.'],
  teken(p, k) {
    const u = k(1), weg = k(2), a = `<path d="M20 100H210Q226 88 262 92Q300 96 312 108Q300 126 262 126Q230 132 210 138H20Z" fill="${weg > .5 ? '#d3b3a3' : '#e8b58f'}" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`; let s = a;
    for (let i = 0; i < 8; i++) { const r = 7 * (1 - weg) * (1 - .3 * u); if (r > 1) s += rond(40 + i * 24, 96 - (i % 2) * 2, r, KOUD, INKT, 1.5); }
    if (u > .1) for (let i = 0; i < 12; i++) { const v = (p * 1.4 + i / 12) % 1; s += schijn(u * (1 - v) * (1 - .8 * k(3)), rond(40 + (i * 53) % 176 + 5 * Math.sin(v * 7), 86 - v * 60, 3.5, '#fff', VAK, 1.3)); }
    if (u > .1 && weg < .9) s += pijl(80, 132, 0, -28, HEET, 5) + pijl(150, 132, 0, -28, HEET, 5);
    return s + tekst(150, 176, weg > .5 ? 'huid koelt af' : u > .5 ? 'warmte uit je huid' : 'natte arm', { b: 1 });
  }
});

export const aircopomp = pomp({ ruimte: [1, .6, .4, .4], graden: [20, 45, 60, 60], bereik: [0, 80], stof: 'damp', naam: 'Een zuiger perst damp samen. De damp wordt heter dan de buitenlucht.',
  teksten: ['De damp uit de kamer is ongeveer 20 °C. Buiten is het 33 °C. Zo kan de damp zijn warmte niet kwijt.', 'De compressor duwt de damp samen. De energie van het duwen komt in de damp.', 'De damp is nu 60 °C.', 'Nu is de damp heter dan de buitenlucht. De warmte stroomt vanzelf naar buiten.'],
  slot: (u, y) => schijn(u, vlak(140, 158, 82, 36, '#fff', 4) + tekst(181, 181, 'lucht 33°', { s: 14, b: 1 }) + pijl(112, (y + 196) / 2, 28, 0, HEET, 6)) });

export const koelkast = maak({
  duur: 20000, hoogte: 214, naam: 'Een koelkast staat open in een dichte kamer. Voor haalt hij 2 blokjes warmte op, achter geeft hij er 3 af.',
  teksten: ['Het is heet. Je zet de koelkast open om de kamer te koelen. Lukt dat?', 'Voor haalt de koelkast 2 blokjes warmte uit de kamer. Daar voel je kou.', 'Achter komen die 2 blokjes weer vrij, plus 1 blokje van de stroom.', 'De kamer krijgt 3 terug voor 2. Het wordt dus warmer. Daarom hangt bij een airco de warme kant buiten.'],
  teken(p, k) {
    const a = k(1), b = k(2), blok = (x, y, kl) => vlak(x, y, 22, 22, kl, 4); let s = vlak(8, 14, 344, 178, k(3) > .5 ? '#fdeadf' : '#fbf6ee', 6, INKT, 3);
    s += vlak(150, 50, 62, 138, '#fff', 5, INKT, 3) + lijn(150, 104, 212, 104, INKT, 2) + pad([[150, 50], [120, 62], [120, 180], [150, 188]], INKT, 3, ZACHT, true) + pad([[212, 70], [224, 70], [224, 86], [214, 86], [214, 102], [224, 102], [224, 118], [214, 118], [214, 134], [224, 134]], INKT, 3);
    for (const i of [0, 1]) { const x = a < 1 ? 40 + a * 122 : 162 + b * 88, y = 118 + i * 30; s += blok(x, y, HEET); }
    s += schijn(b, blok(250 - 40 * (1 - b), 88, TWEE)) + tekst(64, 76, 'voor', { b: 1 }) + tekst(286, 76, 'achter', { b: 1 });
    s += schijn(b, tekst(310, 108, 'stroom', { b: 1, k: DONKER, s: 14 }) + tekst(312, 146, '2 uit de', { s: 14 }) + tekst(312, 163, 'kamer', { s: 14 }));
    return s + tekst(180, 210, k(3) > .5 ? '3 blokjes erbij, 2 eraf' : '', { b: 1 });
  }
});

registreer({ 'inst-pan': pan, 'inst-bril': bril, 'inst-mok': mok, 'inst-meestroom': meestroom, 'inst-tegenstroom': tegenstroom, 'inst-eend': eend, 'inst-slalom': slalom, 'inst-plakjes': plakjes, 'inst-flesje': flesje, 'inst-tuinslang': tuinslang, 'inst-bad': bad, 'inst-arm': natte, 'inst-aircopomp': aircopomp, 'inst-koelkast': koelkast });
