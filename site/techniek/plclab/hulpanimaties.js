/* Meer animaties bij de hulpknoppen van PLC (issue #2276, ronde 18), naast uitleganimaties.js. Alleen het rekenen en tekenen.
   Getest in bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, klem, f1, tekst, lijn, vlak, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, schijn, draai, stroom, wiel, hand, kruis } from '../mechanismenlab/animatiedelen.js';

export const machinedeur = maak({
  duur: 16000, hoogte: 206, naam: 'Een machinedeur met een schakelaar. Deur dicht geeft een 1, deur open een 0, en een kapotte draad ook een 0. Dan stopt de machine.',
  teksten: ['De deur is dicht. De schakelaar laat stroom door: de ingang is 1. De machine mag draaien.', 'De deur gaat open. De stroom stopt: de ingang is 0. De machine staat stil.', 'De deur is weer dicht: ingang 1, de machine mag weer.', 'De draad breekt. Ook dat geeft een 0. Voor de PLC lijkt het op een open deur, en dat is veilig.'],
  teken(p, k) {
    const o = k(1) - k(2), stuk = k(3) > .5, aan = o < .1 && !stuk, a = p * 900; let s = vlak(14, 40, 130, 130, '#eef6fb', 4, INKT, 4) + wiel(80, 105, 34, aan ? a : 40, ZACHT, 3); s += `<path d="M144 40L${f1(144 - 124 * (1 - o) + 40 * o)} ${f1(40 + 22 * o)}V${f1(170 + 22 * o)}L144 170Z" fill="#8cc8e6" fill-opacity=".35" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
    s += tekst(80, 26, ['deur dicht', 'deur open', 'deur dicht', 'deur dicht'][Math.round(p)], { b: 1 }); const D = [[150, 60], [252, 60]]; s += vlak(140, 50, 18, 20, TWEE, 3) + (stuk ? lijn(158, 60, 192, 60, INKT, 4) + lijn(214, 60, 252, 60, INKT, 4) + kruis(203, 60, 7) + tekst(203, 40, 'draad stuk', { b: 1, k: FOUT, s: 14 }) : lijn(158, 60, 252, 60, INKT, 4) + (aan ? stroom(D, 4, p * 4, TWEE, 5) : '')); s += vlak(252, 36, 94, 134, VAK, 5) + tekst(299, 54, 'PLC', { b: 1, k: '#fff' }) + tekst(299, 76, 'ingang', { k: '#fff', s: 14 }) + vlak(276, 86, 46, 46, aan ? '#fff3b0' : '#fff', 4) + tekst(299, 119, aan ? '1' : '0', { b: 1, s: 28, k: aan ? GOED : FOUT });
    return s + tekst(299, 156, aan ? 'draaien' : 'stoppen', { b: 1, k: '#fff' }) + tekst(80, 196, aan ? 'machine draait' : 'machine staat stil', { b: 1, k: aan ? GOED : FOUT });
  }
});

export const vastgezet = maak({
  duur: 18000, hoogte: 206, naam: 'Een pers met twee knoppen. Eén knop is met tape vastgezet. De tijd is al om als de tweede knop komt, dus de pers start niet.',
  teksten: ['Zo hoort het: twee handen drukken bijna tegelijk. De pers gaat omlaag.', 'Iemand plakt knop 1 vast met tape. De tijd begint meteen te lopen.', 'De tijd is om. Het contact in het programma gaat open en blijft open.', 'Nu komt de tweede knop. Te laat: de pers start niet. Vals spelen lukt dus niet.'],
  teken(p, k) {
    const f = Math.round(p), goed = 1 - k(1), tijd = f === 0 ? .15 : klem((p - .6) / 1.2), pers = goed * (.7 + .3 * Math.cos(p * 25)), later = k(3); const d1 = 1, d2 = f === 0 ? 1 : later; let s = vlak(18, 18, 104, 14, VAK, 2) + lijn(28, 32, 28, 156, INKT, 6) + lijn(112, 32, 112, 156, INKT, 6) + vlak(12, 152, 116, 18, VAK, 2) + lijn(70, 32, 70, 60 + 46 * pers, INKT, 10) + vlak(44, 56 + 50 * pers, 52, 40, '#a9b4c0', 2) + vlak(52, 144, 36, 8, TWEE, 1);
    const knop = (x, d, n) => vlak(x - 26, 142, 52, 26, '#fff', 4) + vlak(x - 17, 128 + 9 * d, 34, 16, d > .5 ? GOED : ZACHT, 5) + tekst(x, 190, `knop ${n}`, { b: 1, s: 14 }); s += knop(200, d1, 1) + knop(300, d2, 2); s += schijn(goed, draai(90, 200, 128, hand(200 - 0, 128, .9)) + draai(90, 300, 128, hand(300, 128, .9))) + schijn(k(1), lijn(172, 131, 228, 147, TWEE, 11) + tekst(200, 118, 'tape', { b: 1, k: DONKER })) + (later > .05 ? draai(90, 300, 128 - 30 * (1 - later), hand(300, 128 - 30 * (1 - later), .9)) : '');
    s += goed < .5 ? tekst(150, 34, 'tijd', { a: 'start', b: 1 }) + vlak(188, 20, 110, 18, '#fff', 3) + vlak(188, 20, 110 * tijd, 18, tijd > .98 ? FOUT : TWEE, 3) + (tijd > .98 ? tekst(306, 34, 'om!', { a: 'start', b: 1, k: FOUT }) : '') : ''; return s + tekst(70, 194, f === 0 ? 'pers gaat' : 'pers staat stil', { b: 1, k: f ? FOUT : GOED });
  }
});

registreer({ 'plc-machinedeur': machinedeur, 'plc-vastgezet': vastgezet });
