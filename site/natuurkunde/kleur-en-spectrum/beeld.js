/* Kleur en spectrum – het beeld. Geen DOM. Elke kleur komt uit kern.js. */
import {naam, door, css, delen, SOORT, soort, freq, macht, lengte, lichtkleur, LAMP} from './kern.js';
import {INKT, VAK, GRIJS, ZACHT, TAU, f, klem, tx, lijn, stip, pijl} from '../../gedeeld/tekenbouw.js';
const reeks = (n, fn) => Array.from({length: n}, (_, i) => fn(i)), HOOFD = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], LET = ['R', 'G', 'B'], DONKER = '#1b2130';
const wit = (x, y, t, a = 'middle', m = 16) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="#fff" paint-order="stroke" stroke="${DONKER}" stroke-width="3.5" stroke-linejoin="round">${t}</text>`;
/** Lichtbundel van één hoofdkleur: gekleurde streepjes die in de richting van het licht lopen. */
const bundel = (p, i, t, s = 1) => s < .04 ? '' : lijn(p, INKT, 6) + lijn(p, css(HOOFD[i]), 3.6, `stroke-dasharray="13 9" stroke-dashoffset="${f(-(t * 55) % 22)}" opacity="${f(.25 + .75 * s)}"`);
const lamp = (x, y, c) => `<path d="M${x - 26} ${y - 26}h30l20 -14v80l-20 -14h-30z" fill="${GRIJS}" stroke="${INKT}" stroke-width="2.4" stroke-linejoin="round"/><path d="M${x + 24} ${y - 40}v80" stroke="${css(c)}" stroke-width="7"/><path d="M${x + 29} ${y - 40}v80" stroke="${INKT}" stroke-width="1.6"/>`;
const oog = (x, y, h = 0) => `<g transform="translate(${x} ${y}) rotate(${h})"><path d="M-24 0Q0 -21 24 0Q0 21 -24 0Z" fill="#fff" stroke="${INKT}" stroke-width="2.4"/><circle r="9" fill="#7aa7d9" stroke="${INKT}" stroke-width="2"/><circle r="4" fill="${INKT}"/></g>`;
const VORM = {
  tomaat: (c, x, y) => `<ellipse cx="${x}" cy="${y}" rx="52" ry="44" fill="${c}" stroke="${INKT}" stroke-width="2.6"/><path d="M${x} ${y - 42}l-18 -9 12 14M${x} ${y - 42}l18 -9 -12 14M${x} ${y - 40}v-16" fill="none" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>`,
  blad: (c, x, y) => `<path d="M${x - 54} ${y + 30}Q${x - 40} ${y - 46} ${x + 54} ${y - 40}Q${x + 44} ${y + 42} ${x - 54} ${y + 30}Z" fill="${c}" stroke="${INKT}" stroke-width="2.6"/><path d="M${x - 66} ${y + 40}Q${x - 10} ${y + 4} ${x + 38} ${y - 26}" fill="none" stroke="${INKT}" stroke-width="2"/>`,
  bal: (c, x, y) => `<circle cx="${x}" cy="${y}" r="46" fill="${c}" stroke="${INKT}" stroke-width="2.6"/>`,
  citroen: (c, x, y) => `<path d="M${x - 60} ${y}q8 -4 14 -14Q${x - 24} ${y - 40} ${x} ${y - 40}T${x + 46} ${y - 14}q6 10 14 14q-8 4 -14 14Q${x + 24} ${y + 40} ${x} ${y + 40}T${x - 46} ${y + 14}q-6 -10 -14 -14z" fill="${c}" stroke="${INKT}" stroke-width="2.6"/>`
};
/** Drie cirkels met alle zeven overlappingen, elk vlak met zijn eigen berekende kleur. kl(aan) geeft de kleur bij welke cirkels er liggen. */
function drie(x, y, R, d, kl, id, rand = INKT) {
  const P = [[x, y - d], [x - d * .87, y + d * .5], [x + d * .87, y + d * .5]], cirkel = (i, v) => `<circle cx="${f(P[i][0])}" cy="${f(P[i][1])}" r="${R}" fill="${v}"/>`, A = (...i) => [0, 1, 2].map(j => i.includes(j) ? 1 : 0);
  return `<defs>${P.map((p, i) => `<clipPath id="${id}${i}"><circle cx="${f(p[0])}" cy="${f(p[1])}" r="${R}"/></clipPath>`).join('')}</defs>${[0, 1, 2].map(i => cirkel(i, kl(A(i)))).join('')}${[[0, 1], [0, 2], [1, 2]].map(([a, b]) => `<g clip-path="url(#${id}${a})">${cirkel(b, kl(A(a, b)))}</g>`).join('')}<g clip-path="url(#${id}0)"><g clip-path="url(#${id}1)">${cirkel(2, kl([1, 1, 1]))}</g></g>${P.map(p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${R}" fill="none" stroke="${rand}" stroke-width="1.6"/>`).join('')}`;
}
/** Plaats op de balk van het hele spectrum: λ van 10⁻¹³ tot 10⁴ m. */
const EX0 = 22, EX1 = 458, emX = lam => EX0 + (EX1 - EX0) * (Math.log10(lam) + 13) / 17;
const EMK = {gamma: '#b9a7e6', rontgen: '#a9c5ef', uv: '#8d6be0', ir: '#e8836f', micro: '#f2bf72', radio: '#d9d4c4'};

const S = {
  mengen(B) {
    const c = B.c, geheim = B.geheim, kl = aan => css(aan.map((a, i) => a * c[i])), x = 240, y = 168;
    const uit = c.map(q => q > .5 ? 1 : 0), aantal = uit.reduce((a, b) => a + b, 0), PL = [[240, 52], [118, 246], [362, 246]];
    return {vast: `<rect x="2" y="4" width="476" height="318" rx="4" fill="${DONKER}"/>` + drie(x, y, 92, 58, kl, 'mk', '#5b6472') + PL.map(([a, b], i) => wit(a, b, ['rood', 'groen', 'blauw'][i], 'middle', 15) + (B.stil ? '' : wit(a, b + 18, `${Math.round(100 * c[i])} %`, 'middle', 14))).join('')
        + (geheim ? `<circle cx="${x}" cy="${y}" r="22" fill="${GRIJS}" stroke="#fff" stroke-width="2"/><circle cx="${x - 50}" cy="${y - 29}" r="17" fill="${GRIJS}"/><circle cx="${x + 50}" cy="${y - 29}" r="17" fill="${GRIJS}"/><circle cx="${x}" cy="${y + 58}" r="17" fill="${GRIJS}"/>` + tx(x, y + 8, '?', 'middle', 24) : ''),
      label: geheim ? `Op een donkere muur schijnen gekleurde lampen. ${delen(c)} staat aan. De kleur in het midden is verborgen.` : `Drie lampen op een donkere muur. Aan staat ${delen(c)}. In het midden zie je ${c.every(q => q < .05) ? 'zwart' : aantal ? naam(c) : 'een zwakke kleur'}.`, legenda: []};
  },
  scherm(B) {
    const c = B.c, geheim = B.geheim, x0 = 206, y0 = 40, b = 22, h = 58, g = 5;
    const pix = reeks(3, r => reeks(3, q => { const x = x0 + q * (3 * b + 3 * g + 9), y = y0 + r * (h + 14); return `<rect x="${x - 4}" y="${y - 4}" width="${3 * b + 2 * g + 8}" height="${h + 8}" rx="4" fill="#05070c"/>` + HOOFD.map((H, i) => `<rect x="${x + i * (b + g)}" y="${y}" width="${b}" height="${h}" rx="5" fill="${geheim ? '#4a5568' : css(H.map(v => v * c[i]))}"/>` + (geheim ? wit(x + i * (b + g) + b / 2, y + h / 2 + 5, '?', 'middle', 14) : r ? '' : wit(x + i * (b + g) + b / 2, y + h - 8, LET[i], 'middle', 13))).join(''); }).join('')).join('');
    return {vast: `<rect x="14" y="70" width="150" height="104" rx="8" fill="${INKT}"/><rect x="22" y="78" width="134" height="88" fill="${css(c)}"/><path d="M70 174v18h-22h82h-22v-18" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/><rect x="84" y="116" width="10" height="10" fill="none" stroke="#fff" stroke-width="2"/>` + lijn([[94, 116], [x0 - 8, y0 - 6]], GRIJS, 1.6, stip) + lijn([[94, 126], [x0 - 8, 258]], GRIJS, 1.6, stip) + `<rect x="${x0 - 8}" y="${y0 - 10}" width="${464 - x0 + 14}" height="222" rx="6" fill="#0d111b"/>` + pix + tx(89, 220, 'wat je ziet', 'middle', 15) + tx(338, 278, 'sterk vergroot', 'middle', 15, ZACHT) + (geheim ? '' : tx(240, 312, `R ${Math.round(100 * c[0])} % · G ${Math.round(100 * c[1])} % · B ${Math.round(100 * c[2])} %`, 'middle', 15)),
      label: `Een beeldscherm toont ${c.some(q => q > .5) ? naam(c) : 'een donkere kleur'}. ${geheim ? 'Welke lampjes aan staan is verborgen.' : `De lampjes rood, groen en blauw staan op ${c.map(q => Math.round(100 * q)).join(', ')} procent.`}`, legenda: []};
  },
  voorwerp(B) {
    const {licht, stof, vorm} = B, uit = door(licht, stof), geheim = B.geheim, X = 262, Y = 206, z = css(uit);
    const inn = i => [[96 + i * 13, 74 - i * 16], [X - 34 + i * 16, Y - 40 - i * 2]], terug = i => [[X + 18 + i * 13, Y - 38 + i * 9], [410 + i * 9, 82 + i * 11]];
    return {vast: `<rect x="2" y="4" width="476" height="318" fill="#eef0f5"/>` + `<g transform="rotate(35 70 48)">${lamp(62, 48, licht)}</g>` + (geheim ? `<g opacity=".95">${VORM[vorm](GRIJS, X, Y)}</g>` + tx(X, Y + 9, '?', 'middle', 28) : VORM[vorm](z, X, Y)) + oog(438, 80, -40) + tx(16, 306, `op het voorwerp valt: ${delen(licht)}`, 'start', 15) + (geheim ? '' : tx(464, 306, `je ziet: ${naam(uit)}`, 'end', 16)),
      los: t => reeks(3, i => bundel(inn(i), i, t, licht[i])).join('') + (geheim ? '' : reeks(3, i => bundel(terug(i), i, t, uit[i])).join('')), eind: .2,
      label: `Op een ${vorm} valt licht met ${delen(licht)}.${geheim ? '' : ` Het voorwerp kaatst ${delen(uit)} terug. Je ziet ${naam(uit)}.`}`, legenda: geheim ? [] : [[INKT, uit.some((q, i) => licht[i] > .5 && q < .5) ? 'opgenomen licht stopt bij het voorwerp' : 'al het licht kaatst terug']]};
  },
  filter(B) {
    const {licht, f: F, f2} = B, na = door(licht, F), uit = f2 ? door(na, f2) : na, geheim = B.geheim, x1 = f2 ? 190 : 235, x2 = 300, S1 = 440, ys = [118, 158, 198];
    const plaat = (x, c, n) => `<rect x="${x - 8}" y="78" width="16" height="160" rx="3" fill="${css(c)}" fill-opacity=".8" stroke="${INKT}" stroke-width="2.4"/>` + tx(x, 262, `${n}`, 'middle', 15);
    const stop = (x, y) => `<path d="M${x - 15} ${y - 6}l-10 12M${x - 25} ${y - 6}l10 12" stroke="${INKT}" stroke-width="3"/>`;
    return {vast: `<rect x="2" y="4" width="476" height="318" fill="#eef0f5"/>` + lamp(38, 158, licht) + `<rect x="${S1}" y="62" width="20" height="192" fill="${geheim ? GRIJS : css(uit)}" stroke="${INKT}" stroke-width="2.4"/>` + tx(S1 + 10, 50, 'scherm', 'middle', 14, ZACHT) + (geheim ? tx(S1 + 10, 166, '?', 'middle', 22) : tx(468, 290, naam(uit), 'end', 17)) + plaat(x1, F, `${naam(F)} filter`) + (f2 ? plaat(x2, f2, `${naam(f2)} filter`) : '') + tx(16, 262, naam(licht), 'start', 15),
      los: t => reeks(3, i => { const y = ys[i]; let o = bundel([[72, y], [x1 - 10, y]], i, t, licht[i]); if (geheim) return o; if (licht[i] > .04 && na[i] < .04) o += stop(x1, y); if (f2) { o += bundel([[x1 + 10, y], [x2 - 10, y]], i, t, na[i]); if (na[i] > .04 && uit[i] < .04) o += stop(x2, y); } return o + bundel([[(f2 ? x2 : x1) + 10, y], [S1 - 3, y]], i, t, uit[i]); }).join(''), eind: .2,
      label: `Licht met ${delen(licht)} valt op een filter dat ${delen(F)} doorlaat${f2 ? ` en daarna op een filter dat ${delen(f2)} doorlaat` : ''}.${geheim ? '' : ` Op het scherm zie je ${naam(uit)}.`}`, legenda: []};
  },
  inkt(B) {
    const aan = B.aan, kl = a => css([0, 1, 2].map(i => 1 - (a[i] && aan[i] ? 1 : 0))), uit = aan.map(q => 1 - q), geheim = B.geheim, X = 138, Y = 158;
    const NM = ['cyaan', 'magenta', 'geel'], PL = [[X, 34], [44, 268], [232, 268]], dek = (a, b) => { const P = [[X, Y - 40], [X - 35, Y + 20], [X + 35, Y + 20]]; return [(P[a][0] + P[b][0]) / 2 + (X - P[3 - a - b][0]) * .42, (P[a][1] + P[b][1]) / 2 + (Y - P[3 - a - b][1]) * .42]; };
    const vl = aan.map((q, i) => q ? i : -1).filter(q => q >= 0), m = vl.length === 2 ? dek(...vl) : [X, Y];
    return {vast: `<rect x="6" y="8" width="264" height="284" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + drie(X, Y, 68, 40, kl, 'ik', GRIJS) + PL.map(([x, y], i) => aan[i] ? tx(x, y, NM[i], 'middle', 15) : '').join('') + (geheim ? `<circle cx="${f(m[0])}" cy="${f(m[1])}" r="20" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/>` + tx(m[0], m[1] + 7, '?', 'middle', 20) : '')
        + tx(376, 30, 'waar alle inkt ligt', 'middle', 14, ZACHT) + `<rect x="288" y="250" width="176" height="20" fill="#fff" stroke="${INKT}" stroke-width="2"/>` + tx(376, 290, 'wit papier', 'middle', 14, ZACHT) + vl.map((q, j) => `<rect x="288" y="${238 - 12 * j}" width="176" height="12" fill="${css(uitkleur(q))}" stroke="${INKT}" stroke-width="1.6"/>`).join('') + (geheim ? '' : tx(376, 318, `je ziet: ${naam(uit)}`, 'middle', 16)),
      los: t => { const top = 250 - 12 * vl.length; return reeks(3, i => { const x = 306 + i * 52, laag = vl.indexOf(i), y = laag < 0 ? 250 : 250 - 12 * laag - 6; return bundel([[x, 46], [x, geheim ? top - 2 : y]], i, t, 1) + (geheim ? '' : laag < 0 ? bundel([[x + 4, 250], [x + 26, 60]], i, t, 1) : `<path d="M${x - 6} ${y - 6}l12 12M${x + 6} ${y - 6}l-12 12" stroke="${INKT}" stroke-width="3"/>`); }).join(''); }, eind: .2,
      label: `Inkt op wit papier: ${vl.map(q => NM[q]).join(', ') || 'geen inkt'}.${geheim ? '' : ` Er kaatst ${delen(uit)} terug. Je ziet ${naam(uit)}.`}`, legenda: []};
  },
  lampen(B) {
    const L = LAMP[B.lamp], x0 = 46, x1 = 462, a = 350, b = 900, y0 = 222, H = 170, X = nm => x0 + (x1 - x0) * (nm - a) / (b - a), sch = B.lamp === 'gloei' ? .82 : 1, Y = nm => y0 - H * Math.min(1.02, L.fn(nm) * sch), n = 220, pts = reeks(n + 1, i => { const nm = a + (b - a) * i / n; return [X(nm), Y(nm)]; });
    const stops = reeks(41, i => { const nm = 380 + 400 * i / 40; return `<stop offset="${f(100 * i / 40)}%" stop-color="${css(lichtkleur(nm))}"/>`; }).join('');
    const strook = reeks(100, i => { const nm = 382 + 4 * i, s = klem(L.fn(nm) * sch, 0, 1); return `<rect x="${f(X(nm - 2))}" y="262" width="${f(X(4) - X(0) + .6)}" height="30" fill="${css(lichtkleur(nm).map(q => q * Math.sqrt(s)))}"/>`; }).join('');
    return {vast: `<defs><linearGradient id="lg" gradientUnits="userSpaceOnUse" x1="${f(X(380))}" x2="${f(X(780))}" y1="0" y2="0">${stops}</linearGradient><clipPath id="lk"><rect x="${f(X(380))}" y="0" width="${f(X(780) - X(380))}" height="330"/></clipPath></defs>` + `<path d="M${x0} ${y0}L${pts.map(p => p.map(f).join(' ')).join('L')}L${x1} ${y0}Z" fill="url(#lg)" clip-path="url(#lk)" opacity=".85"/>` + lijn(pts, INKT, 2.6) + lijn([[x0, 30], [x0, y0], [x1 + 6, y0]], INKT, 2)
        + [400, 500, 600, 700, 800].map(q => lijn([[X(q), y0], [X(q), y0 + 6]], INKT, 1.6) + tx(X(q), y0 + 22, q, 'middle', 13, ZACHT)).join('') + tx(x1 + 6, y0 - 8, 'λ (nm)', 'end', 14) + tx(x0 + 8, 34, 'sterkte', 'start', 14) + [380, 780].map(q => lijn([[X(q), 44], [X(q), y0]], GRIJS, 1.4, stip)).join('') + tx(X(780) + 6, 60, 'infra-', 'start', 13, ZACHT) + tx(X(780) + 6, 76, 'rood', 'start', 13, ZACHT) + strook + `<rect x="${f(X(380))}" y="262" width="${f(X(780) - X(380))}" height="30" fill="none" stroke="${INKT}" stroke-width="1.6"/>` + tx(240, 316, B.naamloos ? 'welke lichtbron is dit?' : L.naam, 'middle', 16),
      label: B.naamloos ? 'Het spectrum van een onbekende lichtbron: een grafiek van de sterkte per golflengte.' : `Het spectrum van een ${L.naam}: ${L.zin}.`, legenda: []};
  },
  em(B) {
    const lam = B.lam, s = soort(lam), X = emX(lam), geheim = B.geheim, y = 60, h = 44, stops = reeks(9, i => `<stop offset="${f(12.5 * i)}%" stop-color="${css(lichtkleur(380 + 50 * i))}"/>`).join('');
    const vak = SOORT.map(q => { const a = emX(q.van), b = emX(q.tot); return `<rect x="${f(a)}" y="${y}" width="${f(b - a)}" height="${h}" fill="${q.id === 'licht' ? 'url(#eg)' : EMK[q.id]}" stroke="${INKT}" stroke-width="1.4"/>`; }).join('');
    const NM = {gamma: 'gamma', rontgen: 'röntgen', uv: 'uv', ir: 'infrarood', micro: 'microgolf', radio: 'radio'}, nm = lam * 1e9, zicht = nm >= 380 && nm <= 780, kl = zicht ? css(lichtkleur(nm)) : VAK;
    const L = 40 + 105 * (Math.log10(lam) + 13) / 17, F = 34 / L;   // getekende golf: kort bij gamma, lang bij radio
    return {vast: `<defs><linearGradient id="eg">${stops}</linearGradient></defs>` + vak + SOORT.map((q, i) => q.id === 'licht' ? '' : tx((emX(q.van) + emX(q.tot)) / 2, y + 27, NM[q.id], 'middle', q.id === 'uv' ? 13 : 12.5)).join('') + tx(emX(5.5e-7), y - 24, 'zichtbaar', 'middle', 14) + lijn([[emX(5.5e-7), y - 18], [emX(5.5e-7), y - 3]], INKT, 1.6) + [[1e-12, '1 pm'], [1e-9, '1 nm'], [1e-6, '1 µm'], [1e-3, '1 mm'], [1, '1 m'], [1e3, '1 km']].map(([q, t]) => lijn([[emX(q), y + h], [emX(q), y + h + 7]], INKT, 1.6) + tx(emX(q), y + h + 22, t, 'middle', 13, ZACHT)).join('')
        + tx(22, 158, 'korte golven', 'start', 14, ZACHT) + tx(458, 158, 'lange golven', 'end', 14, ZACHT) + pijl(150, 153, 170, 0, GRIJS, 3)
        + (geheim ? tx(240, 236, 'Waar zit het op de balk?', 'middle', 16, ZACHT) : `<path d="M${f(X)} ${y + h + 2}l-8 14h16z" fill="${INKT}"/>` + lijn([[X, y - 6], [X, y + h + 4]], INKT, 3) + tx(240, 306, s.naam, 'middle', 18) + (B.getallen === false ? '' : tx(22, 326, `λ = ${lengte(lam)}`, 'start', 14) + tx(458, 326, `f = ${macht(freq(lam))} Hz`, 'end', 14))),
      ...(geheim ? {} : {los: t => lijn(reeks(201, i => { const x = 40 + 2 * i; return [x, 232 - 34 * Math.sin(TAU * (x / L - F * t))]; }), kl, 3.4), eind: .2}),
      label: geheim ? 'Een balk met alle soorten straling, van gamma tot radio.' : `Een balk met alle soorten straling. De aanwijzer staat bij ${s.naam}, met een golflengte van ${lengte(lam)}.`, legenda: []};
  }
};
const uitkleur = q => [0, 1, 2].map(i => i === q ? 0 : 1);
export const teken = B => S[B.scene](B);
