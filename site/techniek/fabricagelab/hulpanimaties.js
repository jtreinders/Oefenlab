/* Meer animaties bij de hulpknoppen van Gieten, vormen en 3D-printen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, schijn, pad } from '../mechanismenlab/animatiedelen.js';

export const afdruk = maak({
  duur: 18000, hoogte: 206, naam: 'Een matrijs gaat open en twee pennen duwen een plastic bakje eruit. Op het bakje blijven drie sporen achter.',
  teksten: ['De matrijs is dicht. Binnenin zit een plastic bakje.', 'De twee helften gaan uit elkaar.', 'Pennen duwen het bakje los. Waar ze duwen, blijft een ronde afdruk.', 'Draai het bakje om. Je ziet de ronde afdrukken, het puntje van de ingang en de naad.'],
  teken(p, k) {
    const o = k(1) * 62, d = k(2) * 46, e = k(3); let s = ''; s += schijn(1 - e, `<path d="M${f1(176 - o * .5)} 26H60V178H${f1(176 - o * .5)}V140H${f1(136 - o * .5)}V64H${f1(176 - o * .5)}Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/><path d="M${f1(176 + o)} 26H${f1(290 + o * .5)}V178H${f1(176 + o)}V132H${f1(146 + o)}V72H${f1(176 + o)}Z" fill="#8593a5" stroke="${INKT}" stroke-width="3"/>`
      + `<path d="M${f1(176 + o - d)} 66H${f1(138 + o - d)}V138H${f1(176 + o - d)}V130H${f1(147 + o - d)}V74H${f1(176 + o - d)}Z" fill="${TWEE}" stroke="${INKT}" stroke-width="2"/>` + [88, 114].map(y => lijn(308 + o * .3 - d, y, 149 + o - d, y, INKT, 5)).join(''));
    return s + schijn(e, vlak(96, 34, 168, 112, TWEE, 10, INKT, 3) + vlak(108, 46, 144, 88, '#f9cd77', 6, DONKER, 2) + rond(134, 90, 11, 'none', DONKER, 3) + rond(226, 90, 11, 'none', DONKER, 3) + rond(180, 90, 4, INKT) + lijn(180, 86, 180, 24, INKT, 2) + tekst(180, 18, 'ingang', { b: 1 }) + lijn(134, 102, 100, 172, INKT, 2) + tekst(86, 190, 'pennen', { b: 1 }) + lijn(258, 146, 276, 172, INKT, 2) + tekst(290, 190, 'naad', { b: 1 }));
  }
});

/** Afstand in 0,2 seconde (m): geluid en waterstraal. */
export const RACE = { geluid: 340 * .2, straal: 775 * .2 };
export const race = maak({
  duur: 14000, hoogte: 200, naam: 'Een wedstrijd tussen geluid en een waterstraal van 3000 bar. De straal komt ruim twee keer zo ver.',
  teksten: ['Een wedstrijd: het geluid van een klap tegen een waterstraal van 3000 bar.', 'Ze vertrekken tegelijk. De straal ligt meteen voor.', 'Na 0,2 seconde is het geluid 68 m ver. De straal zou al 155 m halen.', 'Bij het snijden zit de plaat vlak onder het mondstuk. Alle snelheid komt daar in één dun lijntje aan.'],
  teken(p, k) {
    const t = klem(p / 2), S = 1.6; let s = lijn(60, 96, 350, 96, INKT, 3) + lijn(60, 164, 350, 164, INKT, 3) + tekst(12, 40, 'geluid', { a: 'start', b: 1 }) + tekst(12, 122, 'waterstraal', { a: 'start', b: 1 }); const g = 60 + RACE.geluid * S * t, w = 60 + RACE.straal * S * t; s += [0, 1, 2].map(i => `<path d="M${f1(g - i * 9)} ${62 + i * 3}q9 ${14 - i * 3} 0 ${28 - i * 6}" fill="none" stroke="${HEET}" stroke-width="4" stroke-linecap="round"/>`).join('') + vlak(26, 134, 34, 18, VAK, 2) + lijn(60, 143, w, 143, KOUD, 6) + rond(w, 143, 6, KOUD);
    return s + schijn(k(2), tekst(g + 30, 82, '68 m', { a: 'start', b: 1 }) + tekst(w - 4, 188, '155 m', { a: 'end', b: 1 }));
  }
});

export const sterretje = maak({
  duur: 16000, hoogte: 206, naam: 'Een sterretje brandt: hete stukjes ijzer reageren met zuurstof. Bij snijbranden gebeurt dat met het staal in de snede.',
  teksten: ['Een sterretje. Er zitten heel kleine korreltjes ijzer in.', 'Ze worden heet en verbranden met zuurstof uit de lucht. Dat zijn de vonken.', 'Bij snijbranden maakt de vlam eerst een plekje staal gloeiend heet.', 'Dan komt er zuivere zuurstof bij. Het staal verbrandt zelf en maakt zo warmte voor het volgende stukje.'],
  teken(p, k) {
    const a = 1 - k(2), v = k(1), z = k(3); const vonk = (x, y, n, l, kl) => Array.from({ length: n }, (_, i) => { const h = i * 2.4 + 1, u = (p * 9 + i * .37) % 1; return lijn(x + Math.cos(h) * l * u * .6, y + Math.sin(h) * l * u * .6, x + Math.cos(h) * l * u, y + Math.sin(h) * l * u, kl, 3); }).join('');
    let s = schijn(a, lijn(100, 190, 170, 104, VAK, 5) + lijn(170, 104, 214, 50, '#8a8a8a', 11) + (v > .1 ? rond(200, 67, 9, '#fff3b0', HEET, 3) + vonk(200, 67, 14, 62, TWEE) : '')); const x = 150 + 70 * z; s += schijn(1 - a, vlak(30, 118, 300, 44, '#a9b4c0', 0) + (z > .02 ? vlak(150, 116, x - 150, 48, '#fff', 0, '#fff', 0) : '') + rond(x + 3, 122, 11, HEET, TWEE, 4) + vlak(x - 13, 34, 26, 46, DONKER, 3) + pad([[x - 9, 80], [x, 116], [x + 9, 80]], KOUD, 3, '#d6ebf7', true) + (z > .05 ? lijn(x, 80, x, 176, KOUD, 5) + `<g transform="translate(${f1(x)} 168)">${[0, 1, 2, 3, 4].map(i => { const u = (p * 9 + i / 5) % 1; return lijn((i - 2) * 9 * u, u * 20, (i - 2) * 12 * u, u * 30, TWEE, 3.5); }).join('')}</g>` + tekst(x + 22, 62, 'zuurstof', { a: 'start', b: 1, k: '#146481' }) : tekst(x + 22, 62, 'vlam', { a: 'start', b: 1 }))); return s;
  }
});

export const flits = maak({
  duur: 16000, hoogte: 206, naam: 'Een bliksemflits en een plasmasnijder. In beide laten elektronen los en gaat het gas stroom geleiden.',
  teksten: ['Lucht laat normaal geen stroom door. De wolk is geladen, maar er gebeurt niets.', 'Bij heel veel spanning raken elektronen los. De lucht wordt plasma en geleidt ineens: bliksem!', 'In de snijkop gebeurt hetzelfde, maar dan zonder ophouden.', 'De hete, smalle straal plasma smelt het metaal en blaast het weg.'],
  teken(p, k) {
    const a = 1 - k(2), v = k(1); let s = schijn(a, `<path d="M96 66Q70 66 72 46Q74 28 100 30Q110 10 140 16Q172 6 184 26Q214 22 214 46Q214 66 190 66Z" fill="${ZACHT}" stroke="${INKT}" stroke-width="3"/>` + [104, 134, 164, 190].map(x => tekst(x, 56, '−', { b: 1, s: 20 })).join('') + lijn(20, 186, 340, 186, INKT, 4) + (v > .3 ? pad([[140, 68], [122, 108], [146, 112], [120, 184]], TWEE, 9) + pad([[140, 68], [122, 108], [146, 112], [120, 184]], '#fff', 3) : [0, 1, 2, 3, 4, 5].map(i => rond(70 + i * 28, 104 + (i % 3) * 24, 6, '#fff')).join('')) + (v > .3 ? [[90, 100], [178, 126], [84, 146], [170, 158]].map(([x, y], i) => rond(x, y, 7, HEET) + rond(x + 12 + 5 * Math.sin(p * 20 + i), y - 9, 3, KOUD)).join('') + tekst(248, 120, 'plasma', { a: 'start', b: 1, s: 17, k: DONKER }) : tekst(248, 120, 'geen stroom', { a: 'start', b: 1 })));
    const g = 26 * k(3); return s + schijn(1 - a, pad([[150, 16], [210, 16], [210, 66], [186, 92], [174, 92], [150, 66]], INKT, 3, VAK, true) + lijn(180, 20, 180, 74, TWEE, 9) + vlak(40, 130, 130 - 0, 30, '#a9b4c0', 0) + vlak(190, 130, 130, 30, '#a9b4c0', 0) + lijn(180, 92, 180, 138 + g, HEET, 13) + lijn(180, 92, 180, 138 + g, '#fff3b0', 5) + [0, 1, 2, 3].map(i => { const u = (p * 8 + i / 4) % 1; return k(3) > .3 ? rond(180 + (i - 1.5) * 9 * (1 + u), 168 + u * 28, 3.5, HEET) : ''; }).join('') + tekst(226, 112, 'plasma', { a: 'start', b: 1, k: DONKER }));
  }
});

export const opgesloten = maak({
  duur: 20000, hoogte: 206, naam: 'IJzeratomen in een rooster met koolstof ertussen. Langzaam afgekoeld gaat de koolstof bij elkaar zitten, snel afgekoeld blijft hij opgesloten en drukt het rooster scheef.',
  teksten: ['Heet staal: ijzeratomen op rijen, met koolstof ertussen verspreid.', 'Koel langzaam af. De koolstof heeft tijd om weg te gaan en komt in aparte laagjes.', 'Terug naar heet, en nu heel snel afkoelen. De koolstof zit opgesloten.', 'Hij drukt de rijen scheef. Die schuiven niet meer langs elkaar: hard, maar ook bros.'],
  teken(p, k) {
    const L = k(1) * (1 - k(2)), S = k(3); let s = ''; const X = (c, r) => 54 + c * 36, Y = (c, r) => 44 + r * 32; for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const sch = S * (6 * Math.sin(c * 2.1 + r * 1.7)); s += rond(X(c) + sch, Y(c, r) + S * 5 * Math.cos(c * 1.3 + r * 2.4), 12, '#a9b4c0'); }
    const C = [[0, 0], [2, 1], [4, 0], [6, 1], [1, 2], [3, 3], [5, 2], [6, 3], [0, 3]]; C.forEach(([c, r], i) => { const vx = X(c) + 18, vy = Y(c, r) + 16, lx = 72 + (i % 9) * 27, ly = Y(0, 1) + 16; const tr = p < .6 || p > 1.4 && p < 2.4 ? 2.5 * Math.sin(p * 60 + i * 2) : 0; s += rond(vx + (lx - vx) * L + tr, vy + (ly - vy) * L, 6, INKT); });
    s += tekst(180, 22, ['heet', 'langzaam afgekoeld', 'snel afgekoeld', 'gehard'][Math.round(p)], { b: 1, k: [FOUT, '#146481', '#146481', INKT][Math.round(p)] }); return s + rond(110, 194, 8, '#a9b4c0') + tekst(124, 199, 'ijzer', { a: 'start', s: 14 }) + rond(208, 194, 5, INKT) + tekst(220, 199, 'koolstof', { a: 'start', s: 14 });
  }
});

/** Prijs per stuk: matrijs van 1000 euro, elk stuk 2 euro. */
export const perStuk = n => 1000 / n + 2;
export const verdelen = maak({
  duur: 16000, hoogte: 206, naam: 'Een matrijs van 1000 euro wordt verdeeld over 10, 100 of 1000 stuks. De prijs per stuk daalt van 102 naar 3 euro.',
  teksten: ['De matrijs kost € 1000. Die betaal je één keer, hoeveel je er ook maakt.', 'Maak je 10 stuks, dan draagt elk stuk € 100 van de matrijs. Met € 2 materiaal: € 102.', 'Bij 100 stuks is dat nog € 10 per stuk. Samen € 12.', 'Bij 1000 stuks nog maar € 1. Samen € 3 per stuk.'],
  teken(p, k) {
    const f = Math.round(p), n = [1, 10, 100, 1000][f]; let s = vlak(24, 60, 84, 84, VAK, 6) + tekst(66, 98, 'matrijs', { b: 1, k: '#fff' }) + tekst(66, 120, '€ 1000', { b: 1, k: '#fff' }); if (!f) return s; s += pijl(116, 102, 34, 0, INKT, 5); const c = [0, 5, 10, 25][f], r = [0, 2, 10, 40][f] , toon = Math.min(r, 20), w = 180 / c, h = 128 / toon; for (let i = 0; i < c * toon; i++) if (i / (c * toon) <= k(f)) s += vlak(160 + (i % c) * w, 26 + Math.floor(i / c) * h, w * .82, h * .8, TWEE, 1, INKT, f > 1 ? .7 : 2);
    return s + tekst(250, 176, `${n} stuks`, { b: 1 }) + tekst(250, 199, `€ ${perStuk(n)} per stuk`, { b: 1, s: 18, k: GOED });
  }
});

registreer({ 'fab-afdruk': afdruk, 'fab-race': race, 'fab-sterretje': sterretje, 'fab-flits': flits, 'fab-opgesloten': opgesloten, 'fab-verdelen': verdelen });
