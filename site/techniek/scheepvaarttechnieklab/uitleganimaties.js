/* Korte animaties bij de hulpknoppen van het lab Schepen (issue #2276, ronde 17). Alleen het rekenen en tekenen, zonder DOM.
   Getest in bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs. */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, klem, f1, tekst, lijn, vlak, rond, pijl, mens, maak, registreer } from '../mechanismenlab/animatiebasis.js';
import { GOED, FOUT, HEET, KOUD, HUID, GROEN, HOUT, op, schijn, draai, zet, pad, stroom, golf, water, hand, vink } from '../mechanismenlab/animatiedelen.js';

/** Bekertje: beker 1, elke munt 1. Het zakt evenveel eenheden diep als het weegt. */
export const diep = munten => 1 + munten;
export const beker = maak({
  duur: 18000, hoogte: 206, naam: 'Een bekertje drijft in een bak. Met munten erin zakt het dieper.',
  teksten: ['Een leeg bekertje drijft. Het duwt een klein beetje water opzij.', 'Je doet er munten in. Het bekertje wordt zwaarder en zakt.', 'Het zakt tot het genoeg water opzij duwt. Dan duwt het water precies even hard terug.', 'Een schip doet hetzelfde: het zakt tot omhoog en omlaag gelijk zijn.'],
  teken(p, k) {
    const m = op([0, 2, 2, 2], k), d = diep(m) * 24, y0 = 86, b = y0 + d + 4 * Math.sin(p * 9) * (k(1) - k(2)); let s = water(20, y0, 320, 104) + pad([[20, 60], [20, 190], [340, 190], [340, 60]], INKT, 4);
    s += pad([[132, b - 90], [140, b], [220, b], [228, b - 90]], INKT, 4, '#fff'); for (let i = 0; i < 2; i++) s += schijn(k(1), vlak(150, b - 14 - i * 13 - 60 * (1 - k(1)), 60, 11, TWEE, 4));
    s += pijl(268, b - 66, 0, 24 * diep(m) * .75, FOUT, 6) + tekst(280, b - 48, 'gewicht', { a: 'start', b: 1, k: FOUT });
    s += pijl(92, 182, 0, -24 * diep(m) * .75, GOED, 6) + tekst(80, 178, 'water', { a: 'end', b: 1, k: GOED });
    return s + schijn(k(3), tekst(180, 24, 'omhoog = omlaag', { b: 1, s: 17, k: GOED }));
  }
});

export const ei = maak({
  duur: 18000, hoogte: 214, naam: 'Twee glazen water met een ei. In het glas met veel zout komt het ei omhoog.',
  teksten: ['Twee glazen met evenveel water. In elk glas ligt een ei op de bodem.', 'In het rechterglas roer je veel zout. Het zout lost op.', 'Hetzelfde ei komt omhoog! Het zoute water is zwaarder en duwt harder terug.', 'Het water maakt dus uit. Voor hetzelfde gewicht hoeft er minder zout water opzij.'],
  teken(p, k) {
    const glas = (x, y0) => water(x, y0, 100, 184 - y0) + pad([[x, 42], [x, 184], [x + 100, 184], [x + 100, 42]], INKT, 4), eitje = (x, y) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="26" ry="19" fill="#f6dfc4" stroke="${INKT}" stroke-width="2.5"/>`;
    let s = glas(40, 70) + glas(220, 70) + eitje(90, 162); const u = k(2); s += eitje(270, 162 - 88 * u + (u > .9 ? 2 * Math.sin(p * 10) : 0));
    if (p > .5) s += Array.from({ length: 14 }, (_, i) => { const v = klem((p - .5) * 1.6 - i * .05), x = 230 + (i * 37) % 80, y = 30 + v * (50 + (i * 23) % 100); return v < 1 ? rond(x, y, 2.6, '#fff', INKT, 1.2) : schijn(1 - k(1) * .4, rond(x, y, 2.2, '#fff', VAK, 1)); }).join('');
    return s + tekst(90, 206, 'zoet', { b: 1 }) + tekst(270, 206, k(1) > .5 ? 'zout' : 'zoet', { b: 1 }) + schijn(k(2), pijl(334, 160, 0, -70, GOED, 6));
  }
});

export const rand = maak({
  duur: 16000, hoogte: 200, naam: 'Een bekertje ligt tot de rand in het water. Nog een munt erbij en het zinkt.',
  teksten: ['Het bekertje is zwaar geladen. Het drijft nog, met de rand net boven water.', 'De rand komt gelijk met het water. Dieper kan het niet zakken om meer water opzij te duwen.', 'Nog één munt erbij. Het gewicht stijgt, maar het duwen van het water niet meer.', 'Het zinkt. Daarom staat er op een schip een merkteken: tot hier mag het zakken.'],
  teken(p, k) {
    const b = op([124, 138, 138, 182], k), y0 = 66, n = 4 + (p > 1.5 ? 1 : 0); let s = water(20, y0, 320, 120) + pad([[20, 40], [20, 186], [340, 186], [340, 40]], INKT, 4);
    s += pad([[134, b - 72], [142, b], [218, b], [226, b - 72]], INKT, 4, k(3) > .3 ? WATER : '#fff'); for (let i = 0; i < n; i++) s += vlak(152, b - 14 - i * 13 - (i === 4 ? 60 * (1 - klem((p - 1.5) * 2.5)) : 0), 56, 11, TWEE, 4);
    s += pijl(272, 82, 0, op([48, 56, 74, 74], k), FOUT, 6) + pijl(88, 176, 0, -op([48, 56, 56, 56], k), GOED, 6) + tekst(288, 118, 'zwaar', { a: 'start', b: 1, k: FOUT }) + tekst(76, 150, 'duwt', { a: 'end', b: 1, k: GOED });
    return s + schijn(k(2), tekst(180, 24, 'omlaag wint', { b: 1, s: 17, k: FOUT }));
  }
});

export const duikelaar = maak({
  duur: 18000, hoogte: 224, naam: 'Een duikelaartje met een zware ronde onderkant wordt scheef geduwd en komt vanzelf rechtop.',
  teksten: ['Een duikelaartje staat rechtop. Zijn gewicht (rood) en de steun van de vloer (groen) staan recht boven elkaar.', 'Je duwt het scheef. Het rolt op zijn ronde buik, dus de steun verschuift naar de lage kant.', 'Nu staan de twee pijlen naast elkaar. De afstand ertussen heet de arm. Samen draaien ze het terug.', 'Het komt vanzelf overeind. Een schip op het water doet dat ook.'],
  teken(p, k) {
    const a = op([0, 34, 34, 0], k) + (p > 2.5 ? 12 * Math.sin((p - 2.5) * 18) * klem((3 - p) * 2) : 0), r = 52, y = 186, cx = 180 + a * Math.PI / 180 * r, cy = y - r, g = [cx - 40 * Math.sin(a * Math.PI / 180), cy + 40 * Math.cos(a * Math.PI / 180)];
    let s = lijn(20, y, 340, y, INKT, 4) + draai(a, cx, cy, rond(cx, cy, r, ZACHT, INKT, 3) + `<path d="M${f1(cx - 48)} ${f1(cy + 20)}A52 52 0 0 0 ${f1(cx + 48)} ${f1(cy + 20)}Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>` + rond(cx, cy - r - 20, 25, HUID, INKT, 3) + rond(cx - 8, cy - r - 24, 2.5, INKT) + rond(cx + 8, cy - r - 24, 2.5, INKT) + pad([[cx - 8, cy - r - 12], [cx, cy - r - 8], [cx + 8, cy - r - 12]], INKT, 2));
    s += rond(g[0], g[1], 5, FOUT) + pijl(g[0], g[1], 0, 44, FOUT, 5) + pijl(cx, y + 30, 0, -46, GOED, 5);
    return s + schijn(k(1) - k(3), lijn(g[0], 60, g[0], 150, FOUT, 1.5, ' stroke-dasharray="4 4"') + lijn(cx, 60, cx, 150, GOED, 1.5, ' stroke-dasharray="4 4"')) + schijn(k(2) - k(3), lijn(g[0], 34, cx, 34, DONKER, 4) + tekst((g[0] + cx) / 2, 24, 'arm', { b: 1, k: DONKER }) + `<path d="M280 100A70 70 0 0 0 262 60" fill="none" stroke="${DONKER}" stroke-width="5"/>` + pijl(266, 66, -14, -14, DONKER, 5));
  }
});

export const bakje = maak({
  duur: 18000, hoogte: 206, naam: 'Een dienblad met een grote lage bak water. Bij een klein beetje scheef stroomt al het water naar de lage kant.',
  teksten: ['Je draagt een dienblad met een brede bak water. Alles staat recht.', 'Het blad gaat een beetje scheef. Het water stroomt meteen naar de lage kant.', 'Nu is de lage kant ook nog de zwaarste kant. Het blad wil verder kantelen.', 'Met schotjes in de bak kan het water niet ver weg. Daarom hebben schepen schotten in hun tanks.'],
  teken(p, k) {
    const a = op([0, 9, 15, 5], k), cx = 180, cy = 124, r = a * Math.PI / 180, n = k(3) > .5 ? 4 : 1, L = 220; let vak = '';
    for (let i = 0; i < n; i++) { const b = L / n, x = -L / 2 + i * b, d = Math.tan(r) * b / 2, h = 18; let l = h - d, q = h + d; if (l < 0) { const w = Math.sqrt(h * b * 2 / Math.tan(r)); vak += pad([[x + b - w, 0], [x + b, 0], [x + b, -w * Math.tan(r)]], KOUD, 1.5, WATER, true); } else vak += pad([[x, 0], [x + b, 0], [x + b, -q], [x, -l]], KOUD, 1.5, WATER, true); if (i) vak += lijn(x, 0, x, -46, INKT, 3); }
    let s = zet(cx, cy, `<g transform="rotate(${f1(a)})">` + vak + pad([[-L / 2, -48], [-L / 2, 0], [L / 2, 0], [L / 2, -48]], INKT, 4) + vlak(-140, 2, 280, 8, HOUT, 3) + '</g>');
    s += pad([[cx, 200], [cx, 162], [cx - 12, 140]], VAK, 16) + pad([[cx - 26, 140], [cx + 26, 140]], HUID, 13);
    return s + schijn(k(1) - k(3), pijl(150, 40, 70, 0, KOUD, 6)) + schijn(k(2) - k(3), pijl(306, 168, 0, 34, FOUT, 7)) + schijn(k(3), tekst(180, 34, 'schotten', { b: 1 }));
  }
});

export const tas = maak({
  duur: 16000, hoogte: 200, naam: 'Iemand staat in een smal bootje. Met een zware tas in één hand gaat het bootje scheef.',
  teksten: ['Je staat midden in een bootje. Links en rechts is het even zwaar.', 'Je pakt een zware tas in je rechterhand. Het zwaartepunt schuift mee naar rechts.', 'Het bootje gaat meteen scheef, zonder golf of wind.', 'Het blijft scheef hangen zolang de tas daar is. Lading in een ruim moet daarom goed vastzitten.'],
  teken(p, k) {
    const a = op([0, 2, 13, 13], k) + (k(3) > .5 ? 1.5 * Math.sin(p * 14) : 0), cx = 180, cy = 142; let s = '';
    const x = 30 * k(1);
    s += draai(a, cx, cy, `<path d="M96 120H264Q250 172 180 172Q110 172 96 120Z" fill="${HOUT}" stroke="${INKT}" stroke-width="3"/>` + zet(cx, 122, mens(0, 0, lijn(-8, -66, -26, -36, INKT, 6) + lijn(8, -66, 28, -36, INKT, 6)) + schijn(k(1), vlak(16, -36, 30, 28, DONKER, 4) + pad([[22, -36], [28, -44], [38, -36]], INKT, 3)), 1));
    const w = a * Math.PI / 180, gx = cx + x * .5 * Math.cos(w) + 52 * Math.sin(w), gy = cy + x * .5 * Math.sin(w) - 52 * Math.cos(w); s += lijn(gx, gy, gx, 190, FOUT, 2, ' stroke-dasharray="5 5"') + rond(gx, gy, 6, FOUT);
    s += `<path d="M10 148H100Q120 168 180 172Q240 168 260 148H350V196H10Z" fill="${WATER}" opacity=".55"/>` + golf(10, 350, 148, 3, 50, p * 6, KOUD);
    return s + tekst(40, 30, 'zwaartepunt', { a: 'start', b: 1, k: FOUT }) + rond(26, 25, 6, FOUT);
  }
});

export const rubberboot = maak({
  duur: 16000, hoogte: 180, naam: 'Iemand loopt in een rubberboot van het midden naar voren. De voorkant zakt en de achterkant komt omhoog.',
  teksten: ['Je zit midden in een rubberboot. De boot ligt vlak.', 'Je schuift naar de voorkant. Die wordt zwaarder.', 'De boeg zakt en de achterkant komt omhoog. Dat scheefliggen in de lengte heet trim.', 'De boot is niet zwaarder geworden. Alleen de plek van het gewicht is anders.'],
  teken(p, k) {
    const x = op([0, 78, 78, 78], k), a = op([0, 5, 9, 9], k), cx = 176, cy = 118; let s = draai(a, cx, cy, `<path d="M50 96H268Q318 94 324 78Q326 124 280 126H60Q42 126 42 111Q42 96 50 96Z" fill="${TWEE}" stroke="${INKT}" stroke-width="3"/>` + zet(cx + x, 98, lijn(0, -4, 22, -4, INKT, 8) + vlak(-11, -42, 22, 40, VAK, 9) + rond(0, -56, 13, HUID)));
    s += `<path d="M6 114H354V176H6Z" fill="${WATER}" opacity=".55"/>` + golf(6, 354, 114, 3, 46, p * 6, KOUD);
    return s + schijn(k(2), pijl(334, 40, 0, 40, FOUT, 6) + tekst(334, 30, 'boeg', { b: 1 }) + pijl(26, 90, 0, -40, GOED, 6)) + tekst(180, 168, 'trim', { b: 1, k: k(2) > .5 ? INKT : 'none' });
  }
});

export const ober = maak({
  duur: 18000, hoogte: 206, naam: 'Een ober houdt een dienblad recht. Hij voelt dat het zakt en stuurt bij.',
  teksten: ['Een ober houdt een dienblad met twee glazen recht. Dat is zijn doel.', 'Er komt links een glas bij. Het blad zakt aan die kant: het klopt niet meer.', 'Hij voelt dat en duwt links wat harder omhoog.', 'Het blad is weer recht, maar hij blijft opletten. Meten, vergelijken, bijsturen: dat is terugkoppeling.'],
  teken(p, k) {
    const a = op([0, -11, -4, 0], k) + (k(3) > .8 ? .8 * Math.sin(p * 20) : 0), cx = 180, cy = 110, gl = x => pad([[x - 12, -40], [x - 9, -5], [x + 9, -5], [x + 12, -40]], INKT, 2.5, '#fff') + vlak(x - 9, -26, 18, 21, TWEE, 0, TWEE, 0);
    let s = zet(cx, cy, `<g transform="rotate(${f1(a)})">` + vlak(-130, -4, 260, 8, VAK, 4) + gl(-34) + gl(34) + schijn(k(1), gl(-104)) + '</g>');
    s += [[-50, 1], [50, 0]].map(([d, l]) => { const y = cy + 8 - Math.tan(-a * Math.PI / 180) * d * 1; return pad([[cx + d * .5, 204], [cx + d * 1.3, 168], [cx + d, y + 8]], VAK, 13) + rond(cx + d, y + 8, 9, HUID) + (l ? schijn(k(2), pijl(cx + d - 34, 180, 0, -44, GOED, 7)) : ''); }).join('');
    return s + lijn(40, 110, 320, 110, GOED, 1.5, ' stroke-dasharray="5 5"') + tekst(338, 96, 'doel', { a: 'end', b: 1, k: GOED });
  }
});

/** Hoe ver een schroef vooruitgaat: spoed × omwentelingen. */
export const vooruit = (spoed, n) => spoed * n;
export const houtschroef = maak({
  duur: 18000, hoogte: 210, naam: 'Twee schroeven draaien drie keer rond in hout. De schroef met de steile draad komt dieper.',
  teksten: ['Twee schroeven staan klaar. Links loopt de draad flauw, rechts steil.', 'Je draait ze allebei één keer rond. De steile komt dieper.', 'Na drie rondjes is het verschil groot. Hoe ver hij per rondje komt, heet de spoed.', 'Een scheepsschroef schroeft zich zo door het water. Water geeft wel mee, dus in het echt komt hij minder ver.'],
  teken(p, k) {
    const n = op([0, 1, 3, 3], k); let s = `<path d="M10 96H350V206H10Z" fill="${HOUT}" stroke="${INKT}" stroke-width="3"/>`;
    [[100, 12, 'flauw'], [260, 24, 'steil']].forEach(([x, sp, t]) => { const y = 96 + vooruit(sp, n) - 78; let d = ''; for (let i = 0; i < 80 / sp * 1; i++) { const q = y + 12 + ((i + n) % (Math.ceil(78 / sp))) * sp; if (q < y + 72 && q > y + 6) d += lijn(x - 13, q + sp * .3, x + 13, q - sp * .3, INKT, 3); }
      s += pad([[x - 9, y], [x - 9, y + 66], [x, y + 78], [x + 9, y + 66], [x + 9, y]], INKT, 2.5, ZACHT, true) + d + vlak(x - 20, y - 9, 40, 10, VAK, 3) + tekst(x, 200, t, { b: 1 }) + (n > .15 ? lijn(x + 34, 96, x + 34, 96 + vooruit(sp, n), FOUT, 3) + pijl(x + 34, 96, 0, vooruit(sp, n), FOUT, 3) : ''); });
    return s + tekst(180, 34, `${Math.floor(n + .02)}×`, { b: 1, s: 20, k: DONKER }) + tekst(180, 54, 'rond', { b: 1, k: DONKER });
  }
});

export const blad = maak({
  duur: 18000, hoogte: 206, naam: 'Een schuine peddel beweegt steeds omlaag. Staat hij de andere kant op schuin, dan gaat het water de andere kant op.',
  teksten: ['Je kijkt tegen één blad van een schroef. Door het draaien gaat het steeds omlaag.', 'Het blad staat schuin. Daardoor duwt het het water naar links. Het schip gaat naar rechts.', 'Je draait het blad recht. Het snijdt door het water en duwt niets opzij.', 'Je draait het verder door. Het blad gaat nog steeds omlaag, maar duwt het water nu naar rechts.'],
  teken(p, k) {
    const a = op([38, 38, 0, -38], k), y = 20 + ((p * 1.9) % 1) * 150, w = Math.sin(a * Math.PI / 180) / Math.sin(38 * Math.PI / 180); let s = vlak(6, 6, 348, 194, '#e6f3fa', 6, '#cfe4ef', 2);
    for (let i = 0; i < 18; i++) { const bx = 30 + (i * 61) % 300, by = 24 + (i * 47) % 160, dicht = klem(1 - Math.abs(by - y) / 60); s += rond(bx - w * 22 * ((p * 2 + i / 18) % 1) * (.4 + dicht), by, 4, KOUD, '#fff', 1); }
    s += draai(-a, 180, y, `<ellipse cx="180" cy="${f1(y)}" rx="7" ry="34" fill="${VAK}" stroke="${INKT}" stroke-width="2.5"/>`) + pijl(214, y - 20, 0, 42, DONKER, 5);
    const v = Math.abs(w) > .35 ? 1 : 0; if (v && k(1) > .3) s += pijl(180 - Math.sign(w) * 70, 104, -Math.sign(w) * 70 * Math.abs(w), 0, KOUD, 8) + tekst(180 - Math.sign(w) * 110, 88, 'water', { b: 1 });
    return s + tekst(332, 190, k(2) > .5 && k(3) < .5 ? 'geen duw' : '', { a: 'end', b: 1 });
  }
});

export const muur = maak({
  duur: 16000, hoogte: 190, naam: 'Iemand duwt tegen een muur en daarna tegen een kar. Alleen de kar komt vooruit.',
  teksten: ['Je duwt zo hard als je kunt tegen een muur. Er is veel kracht, maar niets beweegt.', 'Je wordt er moe van, maar de muur komt geen stap verder. Er is dus geen nuttig werk.', 'Duw je even hard tegen een kar, dan komt hij in beweging.', 'Nu pas doet je kracht nuttig werk. Een schip aan de kade duwt tegen de muur, een varend schip tegen de kar.'],
  teken(p, k) {
    const c = k(2), x = op([0, 0, 0, 62], k), duw = lijn(6, -62, 36, -58, INKT, 7) + lijn(4, -54, 36, -48, INKT, 7); let s = lijn(6, 170, 354, 170, INKT, 4);
    const pers = X => zet(X, 170, `<g transform="rotate(12)">` + mens(0, 0) + '</g>' + duw);
    s += schijn(1 - c, pers(154) + Array.from({ length: 5 }, (_, i) => vlak(194, 42 + i * 26, 44, 24, i % 2 ? '#d99a7c' : '#c98566', 0)).join('') + pijl(258, 110, 60, 0, HEET, 7) + tekst(290, 94, 'kracht', { b: 1 }) + tekst(290, 150, 'weg: 0', { b: 1, s: 17, k: FOUT }));
    s += schijn(c, pers(74 + x) + vlak(114 + x, 104, 86, 46, HOUT, 3) + rond(134 + x, 158, 11, '#fff', INKT, 4) + rond(180 + x, 158, 11, '#fff', INKT, 4) + pijl(210 + x, 122, 56, 0, HEET, 7) + tekst(300, 60, 'weg', { b: 1 }) + (x > 14 ? pijl(256, 74, 24 + x, 0, GOED, 6) : ''));
    return s;
  }
});

export const spuit = maak({
  duur: 18000, hoogte: 194, naam: 'Een spuit met water. Met een vinger op de opening trek je de zuiger terug. Er komen bellen in het koude water.',
  teksten: ['Een spuit is vol koud water. Er zit geen lucht in.', 'Je houdt je vinger op de opening en trekt hard aan de zuiger. De druk in de spuit wordt heel laag.', 'Er verschijnen bellen, zonder dat het water heet is. Bij heel lage druk wordt water al damp.', 'Laat je los, dan stijgt de druk en zijn de bellen meteen weg. Bij een schroefblad gebeurt dat ook.'],
  teken(p, k) {
    const z = op([214, 219, 272, 214], k), laag = op([.75, .2, .05, .75], k), bel = klem(k(2) - k(3) * 1.6); let s = vlak(94, 66, z - 94, 56, WATER, 0, WATER, 0);
    s += pad([[300, 62], [92, 62], [92, 84], [66, 84], [66, 104], [92, 104], [92, 126], [300, 126]], INKT, 4) + vlak(z, 65, 12, 58, INKT, 2) + vlak(z + 12, 88, 58, 12, VAK, 2) + vlak(Math.min(z + 68, 338), 72, 10, 44, VAK, 3);
    for (let i = 0; i < 13; i++) { const r = (3 + i % 4 * 2) * bel; if (r > .5) s += rond(108 + (i * 53) % Math.max(30, z - 124), 78 + (i * 31) % 36, r, '#fff', KOUD, 2); }
    s += schijn(klem(k(1) - k(3)), zet(64, 94, `<path d="M-60 -11H-6Q3 -11 3 0Q3 11 -6 11H-60Z" fill="${HUID}" stroke="${INKT}" stroke-width="2.5"/>`));
    s += tekst(118, 176, 'druk', { b: 1, a: 'end' }) + vlak(130, 162, 190, 18, '#fff', 3) + vlak(130, 162, 190 * laag, 18, laag < .25 ? FOUT : GOED, 3) + tekst(180, 30, 'koud water: 20 °C', { b: 1 });
    return s;
  }
});

export const inklap = maak({
  duur: 16000, hoogte: 200, naam: 'Een dampbel vlak bij een schroefblad klapt in. Het water schiet naar het metaal en slaat er een putje in.',
  teksten: ['Een dampbel drijft vlak bij het metaal van een blad. De bel is bijna leeg.', 'De bel komt in water met hogere druk. Van alle kanten schiet het water naar binnen.', 'De bel klapt dicht. Een scherp straaltje water raakt het metaal met een tik.', 'Eén tik doet bijna niets. Miljoenen tikken slaan putjes in het blad.'],
  teken(p, k) {
    const r = op([44, 30, 5, 0], k), cx = 180, cy = 84; let s = vlak(6, 6, 348, 142, '#d6ecf6', 0, '#d6ecf6', 0) + (r > 1 ? rond(cx, cy, r, '#fff', KOUD, 3) : '');
    s += schijn(k(1) - k(2), Array.from({ length: 6 }, (_, i) => { const a = i * 60 * Math.PI / 180 + .3; return pijl(cx + 78 * Math.cos(a), cy + 66 * Math.sin(a) * .9, -34 * Math.cos(a), -30 * Math.sin(a), KOUD, 5); }).join(''));
    s += schijn(k(2) - k(3), pijl(cx, 74, 0, 70, FOUT, 6) + [-1, 1].map(q => lijn(cx + q * 14, 138, cx + q * 28, 126, FOUT, 3)).join('') + tekst(238, 124, 'tik!', { b: 1, s: 18, k: FOUT }));
    const d = 12 * k(3); s += `<path d="M6 148H100L112 ${f1(148 + d * .7)}L124 148H${f1(cx - 18)}L${f1(cx - 4)} ${f1(148 + d * 1.4)}L${f1(cx + 16)} 148H236L250 ${f1(148 + d)}L262 148H354V194H6Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>`;
    return s + tekst(60, 180, 'metaal', { b: 1, k: '#fff' }) + schijn(k(3), tekst(180, 90, 'na miljoenen tikken', { b: 1 }));
  }
});

/** Kracht op een schuin vlak: groeit met het kwadraat van de snelheid. */
export const stoot = v => v * v;
export const peddel = maak({
  duur: 18000, hoogte: 204, naam: 'Een hand steekt vanuit een bootje in het water. Vaar je twee keer zo snel, dan is de duw vier keer zo groot.',
  teksten: ['Je vaart en steekt je hand in het water. Het water duwt tegen je hand.', 'Vaar je twee keer zo snel, dan komt er per seconde twee keer zo veel water langs.', 'Elk beetje water komt ook nog twee keer zo hard aan.', 'Twee keer zo veel en twee keer zo hard: samen vier keer zo veel duw.'],
  teken(p, k) {
    const v = op([1, 2, 2, 2], k), f = p < 1 ? p * 1.4 : 1.4 + (p - 1) * 2.8; let s = vlak(6, 60, 348, 100, '#d6ecf6', 0, '#d6ecf6', 0) + golf(6, 354, 60, 3, 46, p * 10, KOUD);
    const n = Math.round(5 * v); for (let j = 0; j < 3; j++) s += Array.from({ length: n }, (_, i) => { const x = 350 - ((i / n + f + j * .13) % 1) * 344; return x > 196 || x < 150 ? pijl(x, 92 + j * 26, k(2) > .5 ? -24 : -13, 0, KOUD, 4) : ''; }).join('');
    s += pad([[150, 18], [158, 60]], VAK, 16) + pad([[158, 58], [172, 146]], HUID, 17) + lijn(150, 8, 150, 24, VAK, 18);
    const F = stoot(v); s += tekst(16, 190, 'duw', { a: 'start', b: 1 }); for (let i = 0; i < 4; i++) s += schijn(klem(i ? k(3) : 1), vlak(58 + i * 44, 174, 38, 22, HEET, 3)); 
    return s + tekst(250, 192, k(3) > .5 ? `${F.toFixed(0)}×` : '1×', { b: 1, s: 18 }) + tekst(300, 34, k(1) > .5 ? '2× zo snel' : 'rustig', { b: 1, k: DONKER });
  }
});

export const driehoek = maak({
  duur: 18000, hoogte: 214, naam: 'Snelheid tegen tijd bij het remmen. Bij de dubbele snelheid passen er vier keer zo veel driehoeken onder de lijn.',
  teksten: ['Een schip remt steeds even sterk. De snelheid zakt langs een rechte lijn naar nul.', 'Start het twee keer zo snel, dan duurt het stoppen ook twee keer zo lang.', 'Het vlak onder de lijn is de afgelegde weg. Leg de kleine driehoek er een paar keer in.', 'Hij past er vier keer in. Twee keer zo snel is dus vier keer zo ver.'],
  teken(p, k) {
    const x = 50, y = 180, b = 66, h = 66, B = k(1); let s = pad([[x, 24], [x, y], [x + 200, y]], INKT, 2.5) + tekst(x + 210, y + 20, 'tijd', { a: 'end' }) + tekst(x + 8, 24, 'snelheid', { a: 'start' });
    const dr = (px, py, om, u, kl) => schijn(u, pad(om ? [[px, py - h], [px + b, py - h], [px + b, py]].map(q => q) : [[px, py - h], [px, py], [px + b, py]], INKT, 2, kl, true));
    s += dr(x, y, 0, 1, TWEE); const u = i => klem((p - 1.5) * 4 - i * .5); s += dr(x + b, y, 0, u(0), WATER) + dr(x, y - h, 0, u(1), WATER);
    s += schijn(u(2), pad([[x, y - h], [x + b, y - h], [x + b, y]], INKT, 2, WATER, true));
    s += schijn(B, lijn(x, y - 2 * h, x + 2 * b * 1, y, FOUT, 4)) + schijn(1 - B, lijn(x, y - h, x + b, y, FOUT, 4));
    s += tekst(300, 84, 'afstand', { b: 1 }) + tekst(300, 114, k(3) > .5 ? '4×' : k(1) > .5 ? '?' : '1×', { b: 1, s: 24, k: DONKER });
    return s;
  }
});

export const snoer = maak({
  duur: 18000, hoogte: 206, naam: 'Links gaat het vermogen door een lange rechte as. Rechts door een kabel die om hoeken buigt.',
  teksten: ['Een as moet recht zijn. De motor moet dus precies in één lijn staan met de schroef.', 'Een kabel buigt om elke hoek. Denk aan een verlengsnoer thuis.', 'Zo kan de diesel met zijn generator hoog en voorin staan. Achterin zit alleen een elektromotor.', 'Er zijn wel meer stappen. In elke stap gaat een beetje energie verloren als warmte.'],
  teken(p, k) {
    const schip = (y, i) => `<path d="M34 ${y}H344L322 ${y + 56}H52Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + `<ellipse cx="22" cy="${y + 38}" rx="5" ry="${f1(10 + 8 * Math.abs(Math.cos(p * 14 + i)))}" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`;
    let s = schip(30, 0) + lijn(28, 68, 196, 68, INKT, 6) + vlak(196, 52, 62, 32, TWEE, 4) + tekst(227, 73, 'motor', { b: 1 });
    const pt = [[96, 168], [142, 168], [142, 150], [226, 150], [226, 134], [250, 134]], u = k(1), w = k(2); s += schijn(u, schip(126, 1) + lijn(28, 164, 58, 164, INKT, 6) + vlak(56, 151, 42, 27, KOUD, 4) + pad(pt, DONKER, 5) + stroom(pt.slice().reverse(), 6, p * 1.3, TWEE, 5));
    s += schijn(w, vlak(250, 116, 78, 32, TWEE, 4) + tekst(289, 137, 'diesel', { b: 1 }));
    return s + schijn(k(3), [[77, 148], [186, 144], [262, 112]].map(([x, y], i) => pad([0, 1, 2, 3].map(j => [x + (j % 2 ? 4 : -4), y - j * 7 - 3 * Math.sin(p * 12 + i)]), HEET, 3)).join(''));
  }
});

/** Vraag en bron bij de hybride: de generator geeft steeds 6, de accu vult aan of laadt op. */
export const GEN = 6, VRAAG = [6, 9, 3, 6];
export const kranen = maak({
  duur: 18000, hoogte: 210, naam: 'Een generator levert steeds evenveel. Een accu vult aan als er veel nodig is en laadt op als er weinig nodig is.',
  teksten: ['De generator levert rustig 6 blokjes. Het schip heeft er 6 nodig. De accu doet niets.', 'Het schip moet hard varen en vraagt 9 blokjes. De accu legt er 3 bij.', 'Nu heeft het schip er maar 3 nodig. De 3 blokjes die over zijn, gaan in de accu.', 'Zo kan de generator gelijkmatig blijven draaien. De accu vangt de pieken op.'],
  teken(p, k) {
    const v = op(VRAAG, k), blok = (x, y, kl) => vlak(x, y, 24, 16, kl, 3); let s = tekst(62, 196, 'generator', { b: 1 }) + tekst(180, 196, 'accu', { b: 1 }) + tekst(300, 196, 'schip', { b: 1 }) + lijn(16, 176, 344, 176, INKT, 3);
    for (let i = 0; i < GEN; i++) s += blok(50, 156 - i * 17.5, TWEE); const n = op([4, 1, 4, 4], k); s += vlak(156, 72, 48, 104, '#fff', 4) + vlak(172, 64, 16, 8, INKT, 2); for (let i = 0; i < 4; i++) s += schijn(klem(n - i), blok(168, 154 - i * 21, GROEN));
    for (let i = 0; i < 9; i++) s += schijn(klem(v - i), blok(288, 156 - i * 17.5, i < GEN ? TWEE : GROEN));
    const l = Math.round(p) === 1, r = Math.round(p) === 2; if (l) s += pijl(212, 110, 62, 0, GROEN, 8); if (r) s += pijl(86, 110, 60, 0, TWEE, 8);
    return s + tekst(62, 34, '6', { b: 1, s: 18 }) + tekst(334, 34, Math.round(v), { b: 1, s: 18 });
  }
});

export const kaarten = maak({
  duur: 16000, hoogte: 196, naam: 'Een hand schuift over een stapel kaarten. De bovenste gaat mee, de onderste blijft liggen.',
  teksten: ['Leg je hand op een stapel kaarten. De stapel is het water, je hand is de romp.', 'Schuif je hand opzij. De bovenste kaart plakt aan je hand en gaat mee.', 'Elke kaart sleept de kaart eronder een beetje mee. Hoe dieper, hoe minder.', 'Meeslepen kost kracht. Een schip sleept zo een dun laagje water mee langs zijn hele natte huid.'],
  teken(p, k) {
    const v = op([0, 40, 96, 96], k); let s = lijn(6, 172, 354, 172, INKT, 4); const n = 8;
    for (let i = 0; i < n; i++) { const q = i / (n - 1), dx = p < 1.5 ? (i === n - 1 ? v : v * q * q * .4) : v * (q * q * (1 - k(2)) * .4 + q * k(2)); s += vlak(56 + dx, 156 - i * 12, 150, 11, i % 2 ? '#fff' : '#d6ecf6', 2); }
    s += `<path d="M${f1(66 + v)} 66Q${f1(80 + v)} 38 ${f1(130 + v)} 40Q${f1(186 + v)} 42 ${f1(200 + v)} 60Q${f1(204 + v)} 70 ${f1(190 + v)} 70H${f1(72 + v)}Z" fill="${HUID}" stroke="${INKT}" stroke-width="2.5"/>`;
    s += v > 8 ? pijl(100 + v, 24, 70, 0, HEET, 6) : ''; return s + schijn(k(2), tekst(344, 82, 'mee', { a: 'end', b: 1 }) + tekst(344, 164, 'stil', { a: 'end', b: 1 }));
  }
});

export const badgolf = maak({
  duur: 16000, hoogte: 190, naam: 'Een hand beweegt door een bad. Langzaam blijft het water vlak, snel ontstaan er hoge golven.',
  teksten: ['Je beweegt je hand langzaam door het badwater. Het water blijft bijna vlak.', 'Je gaat sneller. Voor je hand komt een bult water, daarachter lopen golven weg.', 'Nog sneller geeft nog hogere golven. Je voelt dat het zwaarder wordt.', 'Water optillen kost energie. Die energie komt uit jouw arm, of uit de motor van het schip.'],
  teken(p, k) {
    const a = op([1, 7, 16, 16], k), x = 200, y0 = 100, P = []; for (let i = 0; i <= 80; i++) { const X = 14 + i * 332 / 80, d = X - x; const y = d > 0 ? -a * 1.3 * Math.exp(-(((d - 26) / 18) ** 2)) : a * Math.cos(d / 15 + 1.5) * Math.exp(d / 160) * klem(-d / 20); P.push([X, y0 + y]); }
    let s = pad([...P, [346, 172], [14, 172]], KOUD, 3, WATER, true) + pad([[14, 60], [14, 174], [346, 174], [346, 60]], INKT, 5);
    s += pad([[x - 40, 10], [x - 6, 60]], VAK, 16) + pad([[x - 8, 58], [x + 6, 130]], HUID, 18) + pijl(x + 30, 38, op([24, 48, 78, 78], k), 0, DONKER, 6);
    return s + schijn(k(3), pijl(98, 86, 0, -40, HEET, 6) + tekst(98, 34, 'optillen', { b: 1 }));
  }
});

export const waterski = maak({
  duur: 16000, hoogte: 196, naam: 'Een waterskiër ligt eerst diep in het water en komt bij hogere snelheid bovenop te staan.',
  teksten: ['Een waterskiër hangt stil in het water. Alleen drijven helpt.', 'De boot trekt. De schuine ski’s duwen water omlaag, en het water duwt de skiër omhoog.', 'Bij genoeg snelheid staat de skiër bovenop het water. Bijna alles is droog.', 'Sta je stil, dan zak je weer weg. Een planerende speedboot werkt precies zo.'],
  teken(p, k) {
    const h = op([54, 24, 0, 44], k), v = op([0, .5, 1, .05], k), y0 = 134, x = 130; let s = zet(x, y0 + h, `<g transform="rotate(-14)">` + mens(0, -4, lijn(6, -66, 46, -52, INKT, 6)) + '</g>' + draai(-10, 0, 0, lijn(-34, 0, 40, 0, HEET, 6)));
    s += lijn(x + 36, y0 + h - 66, 354, 70, VAK, 2.5) + `<path d="M6 ${y0}H354V192H6Z" fill="${WATER}" opacity=".6"/>` + golf(6, 354, y0, 2 + 2 * v, 40, p * 14, KOUD);
    if (v > .2) s += [0, 1, 2].map(i => rond(x - 44 - i * 18 - 8 * ((p * 5 + i * .3) % 1), y0 - 6 - i * 6 * v, 4, '#fff', KOUD, 2)).join('') + pijl(x + 6, y0 + 48, 0, -34 * v - 6, GOED, 6);
    return s + (v > .2 ? pijl(270, 40, 24 + 46 * v, 0, DONKER, 6) : tekst(300, 40, 'stil', { b: 1 }));
  }
});

export const flesje = maak({
  duur: 16000, hoogte: 206, naam: 'Een flesje met lucht drijft. Loopt er water in, dan zakt het.',
  teksten: ['Een dicht flesje vol lucht drijft hoog op het water.', 'Je laat er water in lopen. De lucht gaat eruit en het flesje wordt zwaarder.', 'Van buiten is het flesje even groot. Het water duwt dus even hard, maar het gewicht wint nu.', 'Blaas je er lucht in, dan gaat het water eruit en komt het weer omhoog. Zo komt een onderzeeër boven.'],
  teken(p, k) {
    const w = op([0, .55, 1, .1], k), y = op([72, 100, 158, 72], k); let s = water(14, 84, 332, 114) + pad([[14, 50], [14, 198], [346, 198], [346, 50]], INKT, 4);
    s += vlak(110, y - 24, 118, 48, '#fff', 12, INKT, 3) + vlak(228, y - 10, 20, 20, VAK, 3) + (w > .03 ? vlak(113, y + 21 - 42 * w, 112, 42 * w, '#5b9fd0', 8, '#5b9fd0', 0) : '');
    if (k(1) > .1 && k(2) < .6) s += [0, 1, 2, 3].map(i => rond(256 + i % 2 * 9, y - 12 - ((p * 2 + i / 4) % 1) * (y - 40) * .8, 5, '#fff', KOUD, 2)).join('');
    s += tekst(168, y + 5, w > .8 ? 'water' : w < .2 ? 'lucht' : '', { b: 1, k: w > .8 ? '#fff' : INKT });
    return s + (k(2) > .5 && k(3) < .4 ? pijl(300, 110, 0, 56, FOUT, 7) : k(3) > .4 ? pijl(300, 176, 0, -60, GOED, 7) : '');
  }
});

export const ballon = maak({
  duur: 18000, hoogte: 214, naam: 'Een heliumballon met paperclips. Met precies genoeg paperclips blijft hij zweven.',
  teksten: ['Een heliumballon wil omhoog. Hij trekt aan het touwtje.', 'Je hangt er veel paperclips aan. Nu is hij te zwaar en zakt hij.', 'Haal er een paar af tot het precies klopt. De ballon blijft hangen waar je hem laat.', 'Dat is neutraal: hij stijgt niet en zakt niet. Een klein duwtje is genoeg om hem te verplaatsen.'],
  teken(p, k) {
    const n = Math.round(op([0, 6, 4, 4], k)), y = op([46, 112, 88, 88], k) + 2 * Math.sin(p * 8), x = 180 + op([0, 0, 0, 60], k); let s = lijn(20, 208, 340, 208, INKT, 4) + lijn(20, 6, 340, 6, INKT, 4);
    s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="30" ry="36" fill="${HEET}" stroke="${INKT}" stroke-width="3"/>` + pad([[x - 5, y + 42], [x, y + 35], [x + 5, y + 42]], INKT, 2.5, HEET, true) + lijn(x, y + 42, x, y + 66, INKT, 2);
    for (let i = 0; i < n; i++) s += vlak(x - 13 + (i % 3) * 9, y + 64 + Math.floor(i / 3) * 17, 7, 15, 'none', 3, VAK, 2.5);
    const st = Math.round(p); s += st === 0 ? pijl(250, 92, 0, -50, GOED, 7) : st === 1 ? pijl(250, 90, 0, 50, FOUT, 7) : tekst(70, 94, 'neutraal', { b: 1, k: GOED }) + vink(70, 116);
    return s + schijn(k(3), hand(x - 36, y, .8));
  }
});

/** Druk in 'stapels' van ongeveer 100 kPa: één van de lucht en één per 10 m water. */
export const stapels = diepte => 1 + diepte / 10;
export const lagen = maak({
  duur: 18000, hoogte: 220, naam: 'Een duiker gaat steeds 10 meter dieper. Elke 10 meter komt er een blok water bovenop.',
  teksten: ['Aan de oppervlakte duwt alleen de lucht op je. Noem dat één blok.', 'Op 10 meter diepte ligt er 10 meter water boven je. Dat duwt met nog zo’n blok.', 'Op 20 meter zijn het drie blokken: één van de lucht en twee van het water.', 'Elke 10 meter komt er een blok bij. Een onderzeeër heeft daarom een sterke, ronde drukromp.'],
  teken(p, k) {
    const d = op([0, 10, 20, 30], k), y0 = 60, y = y0 + d * 4.4; let s = vlak(6, y0, 210, 154, WATER, 0, WATER, 0) + golf(6, 216, y0, 3, 44, p * 6, KOUD);
    for (let i = 1; i < 4; i++) s += lijn(6, y0 + i * 44, 22, y0 + i * 44, INKT, 2) + tekst(28, y0 + i * 44 + 5, `${i * 10} m`, { a: 'start' });
    s += zet(140, y, vlak(-36, -8, 34, 15, VAK, 7) + rond(8, 0, 11, HUID) + lijn(-36, 0, -58, 8 * Math.sin(p * 16), INKT, 5) + vlak(6, -5, 12, 8, '#fff', 3) + [0, 1].map(i => rond(18 + i * 6, -16 - ((p * 3 + i / 2) % 1) * 24, 3.5, '#fff', KOUD, 1.5)).join(''));
    const n = stapels(d); for (let i = 0; i < 4; i++) s += schijn(klem(n - i), vlak(250, 178 - i * 40, 84, 36, i ? KOUD : '#fff', 3) + tekst(292, 201 - i * 40, i ? 'water' : 'lucht', { b: 1 }));
    return s;
  }
});

export const handroer = maak({
  duur: 16000, hoogte: 206, naam: 'Een hand in de wind. Vlak gebeurt er niets, schuin wordt de hand opzij geduwd.',
  teksten: ['Je houdt je hand vlak in de wind. De lucht gaat er aan twee kanten langs.', 'Je kantelt je hand een beetje. Hij buigt de lucht naar beneden af.', 'De lucht gaat omlaag, dus je hand wordt omhoog geduwd.', 'Een roer doet dit met water, alleen dan opzij. Het hek van het schip schuift weg.'],
  teken(p, k) {
    const h = 20 * k(1), w = k(3), y = 104 - 26 * k(2) * (1 - w), buig = 58 * k(1); let s = '';
    for (const o of [-46, -22, 22, 46]) { const q = o * (1 - Math.abs(o) / 260), eind = o + buig * (1 - Math.abs(o) / 90); s += `<path d="M16 ${f1(104 + o)}H130C190 ${f1(104 + q)} 210 ${f1(104 + q + buig * .25)} 340 ${f1(104 + eind)}" fill="none" stroke="${KOUD}" stroke-width="3" stroke-dasharray="14 8" stroke-dashoffset="${f1(-p * 90)}"/>`; }
    s += schijn(1 - w, draai(h, 190, y, vlak(150, y - 8, 82, 16, HUID, 8) + vlak(226, y - 11, 40, 22, VAK, 4)));
    s += schijn(w, draai(20, 180, 104, `<path d="M130 104Q136 90 160 90Q200 92 240 104Q200 116 160 118Q136 118 130 104Z" fill="${VAK}" stroke="${INKT}" stroke-width="3"/>` + rond(158, 104, 5, '#fff')));
    if (k(2) > .1) s += pijl(180, y - 16, 0, -56, GOED, 7); return s + schijn(w, tekst(196, 42, 'hek gaat opzij', { a: 'start', b: 1, k: GOED }));
  }
});
export const schans = maak({
  duur: 17000, hoogte: 206, naam: 'Een skateboarder rijdt een flauwe helling af en blijft op de baan. Bij een steile helling schiet hij los.',
  teksten: ['Een skateboarder rijdt op een vlak dak met een flauwe helling erachter.', 'De helling is flauw. De skateboarder blijft op de baan en volgt de vorm.', 'Nu is de helling heel steil. De skateboarder schiet rechtdoor en raakt los.', 'Zo gaat het ook met water langs een roer. Onder de losse stroming ontstaan wervels.'],
  teken(p, k) {
    const st = k(2), d = 44 + 66 * st, pad1 = [[14, 74], [130, 74], [330, 74 + d], [330, 190], [14, 190]];
    let s = pad(pad1, INKT, 3, ZACHT, true); const u = st > .02 ? st : k(1), x = st > .02 ? 70 + 200 * u : 70 + 180 * u, v = x > 130 ? (x - 130) / 200 * (st > .02 ? 30 : d) : 0, los = st > .02 && x > 135;
    s += schijn(1 - k(3), draai(los ? 6 : x > 130 ? 12 : 0, x, 74 + v, lijn(x - 20, 66 + v, x + 20, 66 + v, HOUT, 6) + rond(x - 12, 71 + v, 4, INKT) + rond(x + 12, 71 + v, 4, INKT) + zet(x, 63 + v, mens(0, 0), .5)));
    s += schijn(k(3), `<path d="M14 58H130Q220 62 344 86M14 40H130Q220 42 344 60" fill="none" stroke="${KOUD}" stroke-width="4"/>` + [[226, 98], [272, 118]].map(([a, b], i) => draai(p * 200 + i * 90, a, b, `<path d="M${a - 12} ${b}a12 12 0 1 0 12-12" fill="none" stroke="${FOUT}" stroke-width="3.5"/>`)).join('') + tekst(90, 28, 'water', { b: 1, k: '#2c6f9f' }) + tekst(80, 140, 'roerblad', { b: 1 }));
    return s + (st > .8 && k(3) < .2 ? tekst(300, 58, 'los!', { b: 1, k: FOUT, s: 18 }) : '');
  }
});

registreer({ 'schip-hand': handroer, 'schip-schans': schans, 'schip-beker': beker, 'schip-ei': ei, 'schip-rand': rand, 'schip-duikelaar': duikelaar, 'schip-bakje': bakje, 'schip-tas': tas, 'schip-rubberboot': rubberboot, 'schip-ober': ober, 'schip-houtschroef': houtschroef, 'schip-blad': blad, 'schip-muur': muur,
  'schip-spuit': spuit, 'schip-inklap': inklap, 'schip-peddel': peddel, 'schip-driehoek': driehoek, 'schip-snoer': snoer, 'schip-kranen': kranen, 'schip-kaarten': kaarten, 'schip-badgolf': badgolf, 'schip-waterski': waterski, 'schip-flesje': flesje, 'schip-ballon': ballon, 'schip-lagen': lagen });
