/* Korte animaties bij de hulpknoppen van het lab Storingzoeken (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, TWEE, DONKER, WATER, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HOUT, op, schijn, pad, stroom, vink, kruis, lamp } from '../mechanismenlab/animatiedelen.js';

const NAMEN = ['stopcontact', 'snoer', 'schakelaar', 'lamp'], KX = [48, 136, 224, 312];
export const keten = maak({
  duur: 16000, hoogte: 200, naam: 'Een bureaulamp als keten: stopcontact, snoer, schakelaar en lamp. Eén kapotte schakel is genoeg om de lamp uit te laten.',
  teksten: ['Een bureaulamp doet het niet. Teken eerst wat er nodig is om hem te laten branden.', 'De stroom gaat van het stopcontact door het snoer en de schakelaar naar de lamp.', 'Is er ergens één schakel kapot, dan stopt alles wat erna komt.', 'Daarom volg je eerst de weg. Dan weet je op welke plekken je kunt meten.'],
  teken(p, k) {
    const goed = p < 1.5, U = p < .5 ? 0 : 1; let s = lijn(KX[0], 92, KX[3], 92, INKT, 9) + lijn(KX[0], 92, KX[3], 92, VAK, 4); const P = [[KX[0], 92], [goed ? KX[3] : 158, 92]];
    if (U) s += stroom(P, goed ? 9 : 4, p * 3, TWEE, 4.5); const stuk = klem(k(2)); if (stuk > .02) s += vlak(166, 82, 18, 20, '#fff', 0, '#fff', 0) + kruis(175, 92, 9);
    s += vlak(KX[0] - 26, 66, 52, 52, '#fff', 8) + rond(KX[0] - 9, 92, 4.5, INKT) + rond(KX[0] + 9, 92, 4.5, INKT) + rond(KX[1], 92, 8, VAK) + vlak(KX[2] - 22, 76, 44, 32, '#fff', 6) + lijn(KX[2] - 9, 92, KX[2] + 9, 84, INKT, 5) + lamp(KX[3], 84, goed ? k(1) : 0, 20);
    NAMEN.forEach((n, i) => { s += tekst(KX[i], 146, n, { b: 1, s: 14, k: p > 1.6 && i > 1 ? FOUT : INKT }); }); return s + schijn(k(3), [KX[0], KX[1] + 12, KX[2], KX[3]].map((x, i) => pijl(x, 192, 0, -34, i > 1 ? FOUT : GOED, 4)).join('') + tekst(180, 28, 'mogelijke meetplekken', { b: 1 }));
  }
});

/** Zoekgebied na n metingen in het midden, bij 8 onderdelen. */
export const rest = n => 8 / 2 ** n;
export const halveren = maak({
  duur: 18000, hoogte: 204, naam: 'Een rij van acht onderdelen. Door steeds in het midden te meten, halveer je het zoekgebied.',
  teksten: ['Acht onderdelen op een rij. Eén ervan is kapot. Vooraan beginnen kan zeven metingen kosten.', 'Meet liever in het midden. Daar is het signaal nog goed. De fout zit dus rechts.', 'Meet weer in het midden van wat over is. Hier is het signaal weg. De fout zit ervoor.', 'Nog één meting en je weet het. Kies dus een meting die het meeste uitsluit.'],
  teken(p, k) {
    const X = i => 28 + i * 43.5, af = [k(1), k(1), k(1), k(1), k(3), 0, k(2), k(2)]; let s = lijn(10, 92, 350, 92, INKT, 4); for (let i = 0; i < 8; i++) s += vlak(X(i) - 15, 74, 30, 36, '#fff', 4) + `<g opacity="${(1 - .72 * af[i]).toFixed(2)}">` + vlak(X(i) - 15, 74, 30, 36, i === 5 && k(3) > .6 ? '#f3b5ae' : WATER, 4) + '</g>' + tekst(X(i), 98, `${i + 1}`, { b: 1 });
    const M = [[3.5, 1], [5.5, 0], [4.5, 1]]; M.forEach(([m, ok], i) => { const u = k(i + 1); s += schijn(u * (i + 1 < Math.round(p) ? .4 : 1), lijn(X(m), 92, X(m), 50, ok ? GOED : FOUT, 4) + (ok ? vink(X(m), 34) : kruis(X(m), 36, 8))); });
    const l = op([0, 4, 4, 5], k), r = op([8, 8, 6, 6], k); s += lijn(X(l) - 17, 130, X(r - 1) + 17, 130, DONKER, 5) + tekst((X(l) + X(r - 1)) / 2, 154, 'hier zoeken', { b: 1, k: DONKER }); return s + tekst(180, 192, `nog ${Math.round(op([8, 4, 2, 1], k))} mogelijk`, { b: 1, s: 18 });
  }
});

export const band = maak({
  duur: 18000, hoogte: 206, naam: 'Een lekke fietsband. Na het plakken gaat de band opnieuw in het water om te controleren of er geen bellen meer komen.',
  teksten: ['Je fietsband loopt leeg. Je denkt: er zit een gaatje in.', 'Je houdt de band in een teil water. Bellen! Dat is je bewijs.', 'Je plakt het gaatje. Maar ben je dan klaar?', 'Pas als je hem opnieuw in het water houdt en er geen bellen komen, weet je het zeker.'],
  teken(p, k) {
    const y = op([66, 112, 66, 112], k), plak = k(2), bel = p > .8 && p < 1.5; const gat = [180, y + 52]; let s = rond(180, y, 52, 'none', INKT, 19) + rond(180, y, 52, 'none', VAK, 14) + `<path d="M56 134H304L286 196H74Z" fill="${WATER}" fill-opacity=".62" stroke="none"/>` + pad([[48, 112], [74, 196], [286, 196], [312, 112]], INKT, 4);
    s += rond(gat[0], gat[1], 4, FOUT) + schijn(plak, vlak(gat[0] - 15, gat[1] - 8, 30, 16, HOUT, 5)); if (bel) s += [0, 1, 2, 3, 4].map(i => { const u = (p * 5 + i / 5) % 1; return rond(gat[0] + 16 + 7 * Math.sin(i * 2 + u * 6), gat[1] - 4 - u * 26, 3 + u * 2.5, '#fff', INKT, 1.5); }).join('');
    if (p < .5) s += tekst(292, 70, 'lek?', { b: 1, s: 18 }); return s + schijn(k(1) - k(2), tekst(300, 70, 'bellen!', { b: 1, s: 18, k: FOUT })) + schijn(k(3), tekst(300, 98, 'dicht', { b: 1, s: 17, k: GOED }) + vink(300, 66));
  }
});

registreer({ 'diag-keten': keten, 'diag-halveren': halveren, 'diag-band': band });
