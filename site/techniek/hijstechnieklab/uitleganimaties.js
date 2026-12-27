/* Animaties bij de hulpknoppen van Kranen, takels en liften: tas aan je arm, schaduw van een plank, drie kabeldelen en twee wc-rollen. */
import { INKT, VAK, ZACHT, TWEE, DONKER, f1, komma, tekst, lijn, vlak, rond, pijl, maat, maak, mens, registreer } from '../mechanismenlab/animatiebasis.js';

/** Moment = kracht × arm, in N·m. */
export const TAS = { kracht: 50, dichtbij: 0.2, gestrekt: 0.6 };
export const moment = arm => TAS.kracht * arm;
/* De pijl begint op de tas. Schaal: 40 px = 50 N. */
export const tas = maak({
  hoogte: 246, naam: 'Iemand strekt zijn arm met een tas. De tas blijft even zwaar, de draaikracht in de schouder wordt drie keer zo groot.',
  teksten: [
    'Je houdt een tas van 50 N vast, 20 cm van je schouder.',
    'Strek je arm. De tas is nog even zwaar, maar hangt nu 60 cm van je schouder.',
    'De draaikracht in je schouder is drie keer zo groot. Bij de kraan is de giek jouw arm en de last de tas.'
  ],
  teken(p, k) {
    const arm = TAS.dichtbij + (TAS.gestrekt - TAS.dichtbij) * k(1), m = 170, sx = 92, sy = 113, hx = sx + arm * m, hy = sy + 6, L = 53;
    const dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, L * L - d * d / 4)), ex = sx + dx / 2 - dy / d * h, ey = sy + dy / 2 + dx / d * h;
    let s = lijn(0, 215, 360, 215, INKT, 3) + `<g transform="translate(${sx} 213) scale(1.5)">${mens(0, 0)}</g>`;
    s += lijn(sx, sy, ex, ey, '#e0ac85', 11) + lijn(ex, ey, hx, hy, '#e0ac85', 11) + rond(sx, sy, 5, INKT);
    s += `<path d="M${f1(hx - 11)} ${f1(hy + 22)}Q${f1(hx)} ${f1(hy - 12)} ${f1(hx + 11)} ${f1(hy + 22)}" fill="none" stroke="${INKT}" stroke-width="3"/>` + vlak(hx - 17, hy + 22, 34, 24, TWEE, 4) + pijl(hx, hy + 34, 0, 40, INKT) + tekst(hx + 12, hy + 70, '50 N', { a: 'start', b: 1 }) + lijn(262, 196, 302, 196, INKT, 3) + tekst(309, 201, '= 50 N', { a: 'start' });
    s += maat(sx, hx, 50, `arm ${komma(arm * 100, 0)} cm`);
    return s + tekst(12, 20, `draaikracht: 50 N × ${komma(arm, 2)} m = ${komma(moment(arm), 0)} N·m`, { a: 'start', b: 1, k: DONKER }) + (k(2) > .01 ? `<g opacity="${f1(k(2))}">${tekst(12, 238, 'arm = giek · tas = last · schouder = mast', { a: 'start', b: 1, k: VAK })}</g>` : '');
  }
});

/** De schaduw van een schuine plank bij zon recht erboven: lengte × cos(hoek). */
export const PLANK = { lengte: 10, vlak: 40, steil: 70 };
export const schaduwlengte = graden => PLANK.lengte * Math.cos(graden * Math.PI / 180);
export const schaduw = maak({
  hoogte: 232, naam: 'De zon staat recht boven een schuine plank. Zet je de plank steiler, dan wordt de schaduw korter.',
  teksten: [
    'Een plank van 10 m staat schuin: 40° met de grond. De zon staat er recht boven.',
    'De schaduw op de grond is 10 × cos(40°) = 7,7 m. Die schaduw is het bereik.',
    'Zet de plank steiler, op 70°. De plank blijft 10 m, maar de schaduw is nog maar 10 × cos(70°) = 3,4 m.'
  ],
  teken(p, k) {
    const g = PLANK.vlak + (PLANK.steil - PLANK.vlak) * k(2), a = g * Math.PI / 180, m = 17, x0 = 92, y0 = 188, x = x0 + PLANK.lengte * m * Math.cos(a), y = y0 - PLANK.lengte * m * Math.sin(a), sch = schaduwlengte(g);
    let s = lijn(0, y0, 360, y0, INKT, 3);
    for (let i = 0; i < 6; i++) { const zx = x0 + (x - x0) * i / 5, zy = y0 + (y - y0) * i / 5; s += lijn(zx, 12, zx, zy - 7, TWEE, 2.5, ' stroke-dasharray="6 5"') + (k(1) > .5 ? lijn(zx, zy + 7, zx, y0 - 3, ZACHT, 1.5, ' stroke-dasharray="2 5"') : ''); }
    s += `<path d="M${x0 + 34} ${y0}A34 34 0 0 0 ${f1(x0 + 34 * Math.cos(a))} ${f1(y0 - 34 * Math.sin(a))}" fill="none" stroke="${INKT}" stroke-width="2"/>` + tekst(x0 - 8, y0 - 10, `${komma(g, 0)}°`, { a: 'end', b: 1 });
    s += lijn(x0, y0, x, y, INKT, 11) + lijn(x0, y0, x, y, VAK, 7) + tekst(344, 26, 'plank: 10 m', { a: 'end', b: 1, k: VAK });
    if (k(1) > .01) s += vlak(x0, y0 + 2, sch * m * k(1), 9, TWEE, 2) + (k(1) > .9 ? tekst(x0, y0 + 33, `schaduw: ${komma(sch)} m`, { a: 'start', b: 1, k: DONKER }) : '');
    return s;
  }
});

/** Takel met drie dragende kabeldelen: elk deel wordt de hijshoogte korter. */
export const TAKEL = { delen: 3, hoogte: 20 };
export const kabelweg = (delen, cm) => delen * cm;
export const kabels = maak({
  duur: 18000, hoogte: 240, naam: 'Een last hangt aan drie kabeldelen. Hijs je 20 cm, dan wordt elk deel 20 cm korter: samen 60 cm kabel.',
  teksten: [
    'Drie kabeldelen dragen de last. We hijsen de last 20 cm.',
    'Elk kabeldeel wordt dan 20 cm korter.',
    'Die drie stukken kabel moeten er allemaal uit. Achter elkaar is dat 3 × 20 = 60 cm.',
    'Je trekt dus drie keer zo ver, maar zonder verlies met een derde van de kracht. Kracht × weg blijft gelijk.'
  ],
  teken(p, k) {
    const h = 40, top = 26, lang = 120, op = h * k(1), onder = top + lang - op;
    let s = vlak(28, 12, 130, 14, ZACHT) ;
    s += vlak(46, onder, 94, 12, ZACHT, 3) + vlak(56, onder + 54, 74, 34, VAK, 4) + lijn(66, onder + 13, 66, onder + 53) + lijn(120, onder + 13, 120, onder + 53) + tekst(93, onder + 76, 'last', { b: 1, k: '#fff' });
    for (let i = 0; i < 3; i++) { const x = 58 + i * 35; s += lijn(x, top, x, onder, VAK, 5) + `<g data-stuk="${i}">` + (() => {
      const u = k(2), bx = x + (236 - x) * u, by = onder + 12 * (1 - u) + (206 - (i + 1) * h - onder) * u;
      return k(1) > .02 ? lijn(bx, by + 3, bx, by + op - 3, TWEE, 7) : '';
    })() + '</g>'; }
    if (k(1) > .5 && k(2) < .05) s += tekst(152, onder + op / 2 + 17, '← 20 cm korter', { a: 'start', b: 1, k: DONKER });
    if (k(2) > .95) { s += lijn(256, 86, 256, 206, INKT, 2) + lijn(251, 86, 261, 86, INKT, 2) + lijn(251, 206, 261, 206, INKT, 2) + tekst(268, 151, '60 cm', { a: 'start', b: 1 }); for (let i = 0; i < 3; i++) s += tekst(226, 191 - i * h, '20', { a: 'end', k: DONKER, b: 1 }); }
    if (k(3) > .01) s += `<g opacity="${f1(k(3))}">${tekst(180, 40, 'kracht: 3 × zo klein', { a: 'start', b: 1 })}${tekst(180, 62, 'weg: 3 × zo lang', { a: 'start', b: 1, k: DONKER })}</g>`;
    return s;
  }
});

/** Eén omwenteling haalt één omtrek aan papier (of kabel) binnen: 2πr. */
export const ROLLEN = { leeg: 2, vol: 5 };
export const perRondje = r => 2 * Math.PI * r;
export const wcrol = maak({
  hoogte: 212, naam: 'Een bijna lege en een volle wc-rol draaien één keer rond. Van de volle rol komt meer papier.',
  teksten: [
    'Een bijna lege wc-rol met een straal van 2 cm en een volle met een straal van 5 cm.',
    'Draai ze allebei één keer rond. Van de lege rol komt 13 cm papier, van de volle rol 31 cm.',
    'Een trommel doet hetzelfde met kabel: volle trommel, meer kabel per rondje. Maar de kabel trekt dan ook aan een langere arm: 5 cm in plaats van 2 cm.'
  ],
  teken(p, k) {
    const cm = 7; let s = '';
    [[ROLLEN.leeg, 46, 'bijna leeg'], [ROLLEN.vol, 138, 'vol']].forEach(([r, y, naam]) => {
      const x = 62, R = r * cm, u = k(1), l = perRondje(r) * cm * u, a = u * 2 * Math.PI;
      s += (u > .02 ? vlak(x, y + R - 2, l, 6, TWEE, 0) : '') + rond(x, y, R, '#fff', INKT, 2.5) + (r > 3 ? rond(x, y, R - 9, 'none', ZACHT, 2) + rond(x, y, R - 17, 'none', ZACHT, 2) : '') + rond(x, y, 7, ZACHT) + lijn(x + 7 * Math.sin(a), y - 7 * Math.cos(a), x + R * Math.sin(a), y - R * Math.cos(a), VAK, 3);
      s += tekst(112, y - 6, `${naam}, straal ${r} cm`, { a: 'start', b: 1 });
      if (u > .95) s += tekst(x + l, y + R + 21, `${komma(perRondje(r), 0)} cm`, { b: 1, k: DONKER });
      if (k(2) > .01) s += `<g opacity="${f1(k(2))}">${lijn(x, y, x, y + R, DONKER, 5)}${tekst(286, y - 6, `= arm`, { a: 'start', b: 1, k: DONKER })}</g>`;
    });
    return s;
  }
});
registreer({ 'hijs-tas': tas, 'hijs-schaduw': schaduw, 'hijs-kabels': kabels, 'hijs-wcrol': wcrol });
