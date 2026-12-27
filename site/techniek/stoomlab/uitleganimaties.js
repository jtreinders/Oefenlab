/* Animaties bij de hulpknoppen van Stoom en warmte (#2276, ronde 10). */
import { INKT, VAK, ZACHT, TWEE, DONKER, WATER, f1, komma, klem, tekst, lijn, vlak, rond, pijl, maak, registreer } from '../mechanismenlab/animatiebasis.js';

/* Van water naar stoom: dezelfde 25 moleculen, 12 keer zo ver uit elkaar. */
export const KEER = 12;
export const ruimte = maak({
  duur: 20000, hoogte: 290, naam: 'Moleculen water zitten dicht bij elkaar. Als stoom zitten dezelfde moleculen veel verder uit elkaar.',
  teksten: [
    'Dit zijn moleculen in vloeibaar water. Ze zitten tegen elkaar aan.',
    'Het water kookt. De moleculen laten elkaar los en vliegen alle kanten op.',
    'Tel ze na: het zijn er nog steeds 25, en ze zijn even groot. Ze zitten 12 keer zo ver uit elkaar.',
    '12 keer zo breed, 12 keer zo diep en 12 keer zo hoog: 12 × 12 × 12 is ongeveer 1700 keer zo veel ruimte.'
  ],
  teken(p, k) {
    const z = 20 * (1 + (KEER - 1) * (.45 * k(1) + .55 * k(2))), cx = 180, cy = 142, l = cx - z / 2, b = cy - z / 2; let s = vlak(l, b, z, z, '#eef7fc', 2, WATER, 2);
    for (let i = 0; i < 25; i++) { const x = (i % 5 + .5) / 5, y = (Math.floor(i / 5) + .5) / 5, t = z / 20; s += rond(l + x * z + (t - 1) * 1.2 * Math.sin(p * 9 + i * 2.4), b + y * z + (t - 1) * 1.2 * Math.cos(p * 8 + i * 1.7), 2, VAK, INKT, .8); }
    if (k(2) > .98) s += lijn(l, b + z + 9, l + z, b + z + 9, DONKER, 3);
    return s + (k(1) < .02 ? tekst(cx, 180, 'water', { b: 1 }) : k(2) > .98 ? tekst(cx, 288, 'stoom: 12 keer zo breed', { b: 1, k: DONKER }) : '');
  }
});

/* Een dampbel tegen de druk van buiten. */
export const KOOK = [{ bar: 1, t: 90, r: 4 }, { bar: 1, t: 100, r: 24 }, { bar: 2, t: 100, r: 3 }, { bar: 2, t: 120, r: 24 }];
export const dampbel = maak({
  duur: 22000, hoogte: 220, naam: 'Een pan water met een dampbel. Bij meer druk op het water wordt de bel platgedrukt en moet het water heter worden.',
  teksten: [
    'In een open pan duwt de lucht op het water: 1 bar. Onderin wil een bel van damp ontstaan. Hij wordt platgedrukt.',
    'Bij 100 °C duwt de damp in de bel net zo hard terug: 1 bar. De bel groeit. Het water kookt.',
    'Nu zit er een deksel op dat goed sluit, zoals bij een snelkookpan. De druk wordt 2 bar. De bel klapt dicht.',
    'Pas bij ongeveer 120 °C duwt de damp terug met 2 bar. Dan kookt het water weer.'
  ],
  teken(p, k) {
    const w = n => KOOK.reduce((v, x, i) => i ? v + (x[n] - KOOK[i - 1][n]) * k(i) : x[n], 0), bar = w('bar'), r = w('r'), t = w('t'), cx = 128, dk = k(2); let s = '';
    s += vlak(48, 104, 160, 96, WATER, 0, WATER, 0) + `<path d="M48 76V200H208V76" fill="none" stroke="${INKT}" stroke-width="5" stroke-linejoin="round"/>`;
    if (dk > .01) s += `<g opacity="${f1(dk)}">${vlak(42, 64 - 20 * (1 - dk), 172, 12, VAK, 4)}</g>`;
    const n = 3 + Math.round(3 * (bar - 1)), l = 16 + 8 * (bar - 1);
    for (let i = 0; i < n; i++) s += pijl(48 + 160 * (i + .5) / n, 80, 0, l, DONKER, 4);
    const by = 170 - Math.max(0, r - 6) * .6; s += rond(cx, by, r, '#fff', INKT, 2.5);
    if (r > 16) for (const h of [0, 1, 2, 3]) s += pijl(cx, by, (r - 3) * Math.cos(h * Math.PI / 2 + .78), (r - 3) * Math.sin(h * Math.PI / 2 + .78), VAK, 3);
    return s + tekst(230, 76, `druk: ${komma(bar)} bar`, { a: 'start', b: 1, k: DONKER }) + tekst(230, 130, `water: ${Math.round(t)} °C`, { a: 'start', b: 1 }) + tekst(230, 178, r > 16 ? 'kookt' : 'kookt niet', { a: 'start', b: 1, k: VAK });
  }
});

/* Een munt op een spijker: de excentriek. */
export const MUNT = { r: 42, e: 18, stang: 150 };
export function munt(p) {
  const k = i => { const u = klem((p - i + .5) * 2); return u * u * (3 - 2 * u); }, e = MUNT.e * klem(k(2) * 3), a = 2 * Math.PI * (k(1) + k(2) + k(3));
  return { e, a, dx: e * Math.cos(a), dy: e * Math.sin(a), eind: e * Math.cos(a) + Math.sqrt(MUNT.stang ** 2 - (e * Math.sin(a)) ** 2) };
}
export const muntje = maak({
  duur: 22000, hoogte: 200, naam: 'Een munt draait om een spijker. Zit de spijker naast het midden, dan zwaait de munt heen en weer en neemt een stang mee.',
  teksten: [
    'Prik een spijker precies door het midden van een munt.',
    'Draai de munt. De rand blijft op zijn plek. Er gaat niets heen en weer.',
    'Prik de spijker nu naast het midden en draai weer. De munt zwaait heen en weer.',
    'Leg een ring met een stang om de munt. De stang gaat mee, heen en weer. Zo beweegt de excentriek de schuif.'
  ],
  teken(p, k) {
    const m = munt(p), px = 92, py = 104, cx = px + m.dx, cy = py + m.dy, st = k(3); let s = '';
    if (st > .01) { const ex = px + m.eind; s += `<g opacity="${f1(klem(st * 4))}">${lijn(cx + MUNT.r * .9, cy, ex, py, INKT, 7)}${rond(cx, cy, MUNT.r + 6, '#fff', INKT, 5)}${vlak(ex, py - 16, 58, 32, VAK, 3)}${lijn(px + MUNT.stang - 24, py + 20, px + MUNT.stang + 82, py + 20, INKT, 3)}${tekst(px + MUNT.stang + 29, py + 42, 'schuif', { b: 1 })}</g>`; }
    s += rond(cx, cy, MUNT.r, TWEE, INKT, 3) + lijn(cx, cy, cx + (MUNT.r - 6) * Math.cos(m.a + 2), cy + (MUNT.r - 6) * Math.sin(m.a + 2), DONKER, 4) + rond(px, py, 6, INKT);
    s += tekst(px, 188, 'spijker = as', { b: 1 }) + lijn(px, 170, px, py + 10, INKT, 1.5, ' stroke-dasharray="4 4"');
    return s;
  }
});

/* De trapper: duwen naar de as toe draait niets. */
export const trapper = maak({
  duur: 22000, hoogte: 220, naam: 'Een trapper staat recht boven de as. Omlaag duwen draait hem niet. Als het wiel al draait, gaat hij er vanzelf voorbij.',
  teksten: [
    'Deze trapper staat precies boven de as. Je voet duwt recht omlaag.',
    'Hoe hard je ook duwt, er draait niets. Je duwt precies naar de as toe. Dat is een dode punt.',
    'Staat de trapper iets verder, dan duw je naast de as. Nu draait hij wel.',
    'Een zwaar wiel dat al draait, stopt niet meteen. Het neemt de trapper mee, ook over het dode punt. Dat doet het vliegwiel.'
  ],
  teken(p, k) {
    const h = stand(p), cx = 118, cy = 118, r = 62, x = cx + r * Math.sin(h), y = cy - r * Math.cos(h), w = k(3), duw = 26 + 14 * k(1); let s = '';
    if (w > .01) s += `<g opacity="${f1(w)}"><circle cx="${cx}" cy="${cy}" r="86" fill="none" stroke="${VAK}" stroke-width="15"/>${lijn(cx - 78 * Math.sin(h + .8), cy + 78 * Math.cos(h + .8), cx + 78 * Math.sin(h + .8), cy - 78 * Math.cos(h + .8), VAK, 5)}${lijn(cx - 78 * Math.sin(h - .8), cy + 78 * Math.cos(h - .8), cx + 78 * Math.sin(h - .8), cy - 78 * Math.cos(h - .8), VAK, 5)}</g>`;
    s += lijn(cx, cy, x, y, INKT, 10) + rond(cx, cy, 10, ZACHT, INKT, 3) + vlak(x - 20, y - 6, 40, 12, TWEE, 4);
    if (p < 2.5) s += pijl(x, y - 8 - duw < 4 ? 4 : y - 8 - duw, 0, Math.min(duw, y - 12), DONKER, 5) + (p < 1.5 ? tekst(x + 14, 30, 'duwen', { a: 'start', b: 1, k: DONKER }) : '');
    return s + tekst(232, 100, p < .5 ? '' : p < 1.5 ? 'draait niet' : p < 2.5 ? 'draait' : 'draait door', { a: 'start', b: 1, s: 17 }) + (w > .5 ? tekst(232, 124, 'vliegwiel', { a: 'start', k: VAK, b: 1 }) : '');
  }
});
/** Hoek van de trapper vanaf recht boven. Bij beeld 1 en 2 staat hij stil in het dode punt. */
export function stand(p) { const k = i => { const u = klem((p - i + .5) * 2); return u * u * (3 - 2 * u); }; return .9 * k(2) + (2 * Math.PI) * k(3); }

/* Druk vóór en achter de zuiger. */
export const TEGEN = { voor: 5, buiten: 1, condensor: .2 };
export const tegendruk = maak({
  duur: 20000, hoogte: 190, naam: 'Een zuiger met stoom van 5 bar links. Rechts duwt eerst 1 bar terug, met een condensor nog maar 0,2 bar.',
  teksten: [
    'Links duwt stoom van 5 bar tegen de zuiger.',
    'Rechts duwt de buitenlucht terug met 1 bar. Er blijft 5 − 1 = 4 bar over.',
    'Met een condensor is het rechts nog maar 0,2 bar. Er blijft 5 − 0,2 = 4,8 bar over.',
    'De stoom links is niet veranderd. De zuiger krijgt toch een grotere duw, want er duwt bijna niets meer terug.'
  ],
  teken(p, k) {
    const terug = TEGEN.buiten * k(1) - (TEGEN.buiten - TEGEN.condensor) * k(2), per = 17, zx = 170, over = TEGEN.voor - terug; let s = '';
    s += vlak(30, 34, zx - 30, 76, WATER, 0, WATER, 0) + (terug > .02 ? `<g opacity="${f1(klem(terug, .12, 1))}">${vlak(zx + 16, 34, 330 - zx - 16, 76, WATER, 0, WATER, 0)}</g>` : '') + `<path d="M330 34H30V110H330" fill="none" stroke="${INKT}" stroke-width="4"/>` + vlak(zx, 36, 16, 72, VAK);
    s += pijl(zx - 4 - per * 5, 86, per * 5, 0, DONKER, 7) + tekst(zx - 50, 64, '5 bar', { b: 1 });
    if (k(1) > .02) s += (per * terug >= 8 ? pijl(zx + 20 + per * terug, 86, -per * terug, 0, DONKER, 5) : lijn(zx + 20, 86, zx + 20 + per * terug, 86, DONKER, 5)) + tekst(zx + 78, 64, `${komma(terug)} bar`, { b: 1 });
    if (k(1) > .98) s += tekst(30, 146, 'over:', { a: 'start', b: 1 }) + vlak(76, 132, per * over * 2, 18, TWEE, 3) + tekst(84 + per * over * 2, 146, `${komma(over)} bar`, { a: 'start', b: 1, k: DONKER });
    return s + (k(2) > .5 ? tekst(zx + 90, 176, 'condensor', { b: 1, k: VAK }) : k(1) > .5 ? tekst(zx + 90, 176, 'buitenlucht', { b: 1, k: VAK }) : '');
  }
});

/* De sjaal: warmte bewaren tussen uitademen en inademen. */
export const sjaal = maak({
  duur: 20000, hoogte: 200, naam: 'Iemand met een sjaal voor zijn mond. Uitademen verwarmt de sjaal, inademen haalt die warmte er weer uit.',
  teksten: [
    'Het vriest. Je hebt een sjaal voor je mond.',
    'Je ademt uit. De warme lucht gaat door de sjaal. De sjaal wordt warm en de lucht komt koud naar buiten.',
    'Je ademt in. De koude lucht gaat door de warme sjaal en neemt die warmte weer mee.',
    'De regenerator is de sjaal van de Stirlingmotor. Hij bewaart warmte tot het gas terugkomt. De brander hoeft dan minder te doen.'
  ],
  teken(p, k) {
    const uit = klem((p - .5) * 2), inn = klem((p - 1.5) * 2), warm = k(1) - k(2), sx = 166; let s = '';
    s += rond(96, 100, 62, '#e0ac85', INKT, 3) + rond(118, 84, 5, INKT) + `<path d="M36 82Q48 28 100 36Q142 40 150 66Q100 58 36 82Z" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`;
    const stroom = (u, van, naar, k1, k2) => { for (let i = 0; i < 7; i++) { const v = u * 1.7 - i * .1; if (v <= 0 || v >= 1) continue; const x = van + (naar - van) * v; s += rond(x, 122 + (i % 3 - 1) * 11, 5, (x < sx) === (van < naar) ? k1 : k2, INKT, 1.5); } };
    if (uit > 0 && uit < 1) stroom(uit, 62, 330, TWEE, WATER);
    if (inn > 0 && inn < 1) stroom(inn, 330, 62, WATER, TWEE);
    s += vlak(sx - 26, 96, 34, 58, '#fff', 8, INKT, 3) + `<g opacity="${f1(klem(warm))}">${vlak(sx - 26, 96, 34, 58, TWEE, 8, INKT, 3)}</g>` + lijn(sx - 20, 112, sx + 2, 112, INKT, 1.5) + lijn(sx - 20, 126, sx + 2, 126, INKT, 1.5) + lijn(sx - 20, 140, sx + 2, 140, INKT, 1.5);
    s += tekst(sx - 8, 182, `${k(3) > .5 ? 'regenerator' : 'sjaal'}: ${warm > .5 ? 'warm' : 'koud'}`, { b: 1, k: DONKER });
    s += rond(240, 24, 6, TWEE, INKT, 1.5) + tekst(252, 29, 'warme lucht', { a: 'start' }) + rond(240, 46, 6, WATER, INKT, 1.5) + tekst(252, 51, 'koude lucht', { a: 'start' });
    return s;
  }
});
registreer({ 'stoom-ruimte': ruimte, 'stoom-dampbel': dampbel, 'stoom-munt': muntje, 'stoom-trapper': trapper, 'stoom-tegendruk': tegendruk, 'stoom-sjaal': sjaal });
