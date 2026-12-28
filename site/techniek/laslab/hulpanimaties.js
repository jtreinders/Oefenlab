/* Meer animaties bij de hulpknoppen van Lassen (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, TWEE, DONKER, klem, f1, tekst, lijn, vlak, rond, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, op, schijn, pad, stroom, klok } from '../mechanismenlab/animatiedelen.js';

export const velletje = maak({
  duur: 20000, hoogte: 206, naam: 'Aluminium met een dun laagje oxide. Het metaal is al vloeibaar, maar het velletje blijft heel. Is de elektrode positief, dan breekt het open.',
  teksten: ['Op aluminium zit altijd een dun laagje oxide, zoals het vel op warme melk.', 'Het aluminium smelt al bij 660 °C. Het velletje is dan nog heel en houdt de twee kanten uit elkaar.', 'De elektrode is even +. De boog breekt het velletje open.', 'Is hij daarna −, dan gaat de warmte het werkstuk in. Nu vloeien de twee kanten samen.'],
  teken(p, k) {
    const sm = k(1), br = k(2), sa = k(3); const metaal = sm > .5 ? HEET : '#b8c4d0'; let s = `<path d="M30 126H176V176H30Z" fill="#b8c4d0" stroke="${INKT}" stroke-width="2"/><path d="M184 126H330V176H184Z" fill="#b8c4d0" stroke="${INKT}" stroke-width="2"/>`; s += schijn(sm, `<path d="M112 126H${f1(176 + 4 * sa)}V166Q128 164 112 126Z" fill="${metaal}"/><path d="M248 126H${f1(184 - 4 * sa)}V166Q232 164 248 126Z" fill="${metaal}"/>`);
    s += lijn(180, 126, 180, 166, INKT, 5 * (1 - sa) + .1) + lijn(30, 123, 176 - 62 * br, 123, INKT, 6) + lijn(184 + 62 * br, 123, 330, 123, INKT, 6) + lijn(30, 123, 176 - 62 * br, 123, '#fff', 2.5) + lijn(184 + 62 * br, 123, 330, 123, '#fff', 2.5); if (br > .1 && br < .98 || p > 1.6 && p < 2.4) s += [[-1, 20], [1, 24], [-1, 44], [1, 48]].map(([z, d], i) => lijn(180 + z * d, 108 - i * 5, 180 + z * (d + 12), 100 - i * 4, INKT, 5)).join('');
    s += pad([[170, 14], [190, 14], [190, 58], [180, 78], [170, 58]], INKT, 3, VAK, true); if (sm > .3) s += pad([[180, 80], [156, 120], [204, 120]], TWEE, 1, '#fdeabf', true); const f = Math.round(p); if (f >= 2) s += tekst(180, 44, f === 2 ? '+' : '−', { b: 1, s: 24, k: '#fff' }); return s + tekst(12, 100, 'velletje oxide', { a: 'start', b: 1, s: 14 }) + tekst(180, 198, ['koud', '660 °C: metaal vloeibaar', 'velletje breekt', 'één smeltbad'][f], { b: 1, k: f === 1 ? FOUT : f === 3 ? GOED : INKT });
  }
});

export const contact = maak({
  duur: 16000, hoogte: 206, naam: 'Twee staalplaten tussen koperen elektroden. Sterk vergroot raken de platen elkaar maar op een paar punten. Daar wordt het heet.',
  teksten: ['Twee staalplaten tussen twee koperen elektroden. De stroom loopt van boven naar onder.', 'Kijk sterk vergroot tussen de platen. Ze raken elkaar maar op een paar puntjes.', 'Alle stroom moet door die puntjes. Dat is een grote weerstand, dus het wordt daar heet.', 'Precies tussen de platen smelt het staal samen. Het koper blijft koel.'],
  teken(p, k) {
    const z = k(1) - k(3), h = k(2), n = k(3); let s = schijn(1 - z, pad([[80, 8], [130, 8], [130, 60], [118, 76], [92, 76], [80, 60]], INKT, 3, '#c9824f', true) + pad([[80, 198], [130, 198], [130, 146], [118, 130], [92, 130], [80, 146]], INKT, 3, '#c9824f', true) + vlak(20, 77, 170, 26, '#b8c4d0', 0) + vlak(20, 103, 170, 26, '#b8c4d0', 0) + (n > .1 ? `<ellipse cx="105" cy="103" rx="${f1(26 * n)}" ry="${f1(14 * n)}" fill="${HEET}" stroke="${INKT}" stroke-width="2"/>` : '') + stroom([[105, 14], [105, 194]], 7, p * 4, TWEE, 4) + tekst(146, 40, 'koper', { a: 'start', b: 1 }) + tekst(206, 108, n > .5 ? 'lasplek' : 'staalplaten', { a: 'start', b: 1, k: n > .5 ? FOUT : INKT }));
    const B = [], O = []; for (let x = 0; x <= 260; x += 10) { const v = [40, 130, 220].reduce((q, c) => q + Math.exp(-(((x - c) / 16) ** 2)), 0); B.push([50 + x, 82 + 20 * v]); O.push([50 + x, 122 - 20 * v]); } return s + schijn(z, `<path d="M50 24H310V82L${B.slice().reverse().map(q => q.map(f1).join(' ')).join('L')}Z" fill="#b8c4d0" stroke="${INKT}" stroke-width="2.5"/><path d="M50 180H310V122L${O.slice().reverse().map(q => q.map(f1).join(' ')).join('L')}Z" fill="#b8c4d0" stroke="${INKT}" stroke-width="2.5"/>` + [90, 180, 270].map(x => (h > .1 ? rond(x, 102, 12 + 7 * h, HEET, TWEE, 4) : '') + stroom([[180 + (x - 180) * .5, 30], [x, 88], [x, 116], [180 + (x - 180) * .5, 176]], 5, p * 4, TWEE, 4)).join('') + tekst(180, 200, h > .5 ? 'hier wordt het heet' : 'maar een paar contactpunten', { b: 1, k: h > .5 ? FOUT : INKT }));
  }
});

export const lasogen = maak({
  duur: 16000, hoogte: 200, naam: 'Een klok en een oog. Overdag kijk je even in de lasboog en voel je niets. In de avond wordt het oog rood en pijnlijk.',
  teksten: ['Het is 2 uur in de middag. Je kijkt heel even in een lasboog, zonder bril.', 'Om 4 uur voel je nog niets. Het lijkt mee te vallen.', 'Om 10 uur in de avond is je oog rood. Het prikt en traant.', 'De schade was er al om 2 uur. Je merkt het pas veel later. Zet dus altijd eerst een scherm neer.'],
  teken(p, k) {
    const uur = op([2, 4, 10, 14], k), sch = k(3), r = k(2) * (1 - sch); let s = klok(70, 78, 48, uur / 12) + [0, 3, 6, 9].map(i => { const a = i * Math.PI / 6; return lijn(70 + 40 * Math.sin(a), 78 - 40 * Math.cos(a), 70 + 46 * Math.sin(a), 78 - 46 * Math.cos(a), INKT, 3); }).join('') + tekst(70, 152, ['14.00 uur', '16.00 uur', '22.00 uur', 'eerst scherm'][Math.round(p)], { b: 1 });
    s += `<path d="M160 88Q220 28 280 88Q220 148 160 88Z" fill="${r > .5 ? '#f4aaa2' : '#fff'}" stroke="${INKT}" stroke-width="4"/>` + schijn(r, pad([[170, 88], [186, 84], [194, 90]], FOUT, 2) + pad([[270, 88], [254, 82], [246, 90]], FOUT, 2) + pad([[214, 118], [220, 124], [226, 116]], FOUT, 2)) + rond(220, 88, 24, KOUD) + rond(220, 88, 10, INKT); if (r > .4 && sch < .5) s += [0, 1].map(i => { const u = (p * 3 + i / 2) % 1; return `<path d="M${200 + i * 44} ${f1(124 + u * 36)}q-6 10 0 14q6 -4 0 -14Z" fill="${KOUD}" stroke="${INKT}" stroke-width="1.5"/>`; }).join('');
    const b = 1 - k(1) + sch; s += schijn(klem(b), rond(334, 88, 9 + 3 * Math.sin(p * 30), '#fff3b0', TWEE, 5) + (sch > .5 ? '' : lijn(318, 88, 290, 88, TWEE, 4, ' stroke-dasharray="6 5"'))); return s + schijn(sch, vlak(294, 34, 14, 110, DONKER, 2)) + tekst(220, 188, ['uv-straling', 'geen pijn', 'lasogen', 'beschermd'][Math.round(p)], { b: 1, k: [DONKER, INKT, FOUT, GOED][Math.round(p)] });
  }
});

registreer({ 'las-velletje': velletje, 'las-contact': contact, 'las-lasogen': lasogen });
