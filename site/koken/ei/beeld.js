/* Het ei – de beelden. Geen DOM. Temperatuur, toestand en schuim komen uit kern.js. */
import {EI, schillen, stevigWit, stevigGeel, ontvouwen, EIWIT, toestandWit, toestandGeel, rand, schuim} from './kern.js';
import {f, klem, tx, lijn, pijl, bol, stip, reeks, mod, toeval, g, glad, meng, raadsel, kader, keten, ketenPunten, afkeer, scheefGlas, zacht, INKT, VAK, BLAUW, VET, NAT, WATER, GRIJS, RAND, TAU} from '../keuken.js';

const KETENLEGENDA = [[VET, 'stukje dat water afstoot'], [NAT, 'stukje dat graag bij water zit']];
const WITKLEUR = s => meng('#eef0dc', '#ffffff', s), GEELKLEUR = s => meng('#f59e0b', '#f6d568', s);
const water = (n, x, y, b, h, t, zaad = 0) => reeks(n, i => `<circle cx="${f(x + 8 + (b - 16) * toeval(i + zaad) + 3 * Math.sin(t * 2 + i))}" cy="${f(y + 8 + (h - 16) * toeval(i + zaad + 60) + 3 * Math.cos(t * 1.7 + i))}" r="2.6" fill="${BLAUW}" opacity=".45"/>`).join('');
const thermometer = (x, y, T) => { const h = 150, Y = q => y + h - h * q / 100; return `<rect x="${x - 7}" y="${y - 10}" width="14" height="${h + 16}" rx="7" fill="#fff" ${RAND}/><circle cx="${x}" cy="${y + h + 14}" r="13" fill="${VAK}" ${RAND}/><rect x="${x - 3.5}" y="${f(Y(T))}" width="7" height="${f(y + h + 8 - Y(T))}" fill="${VAK}"/>` + [0, 20, 40, 60, 80, 100].map(q => lijn([[x + 8, Y(q)], [x + 14, Y(q)]], INKT, 1.6) + tx(x + 18, Y(q) + 5, q, 'start', 14)).join(''); };

/* Zeven eiwitten in het vergrote beeld. Drie rollen al rond 61 °C uit (ovotransferrine), vier pas bij 84 °C. */
const PLEK = [[300, 86, 1], [388, 124, 1], [312, 164, 0], [416, 196, 1], [330, 232, 0], [420, 258, 0], [392, 62, 0]];
function netwerk(T, t) {
  const deel = PLEK.map(([, , o], i) => klem(1.6 * ontvouwen(T, (o ? EIWIT.ovotransferrine : EIWIT.ovalbumine).T + (i % 3 - 1)) - .3, 0, 1)), tril = .5 + T / 45;
  const brug = PLEK.flatMap((p, i) => PLEK.slice(i + 1).map((q, j) => [p, q, Math.min(deel[i], deel[i + 1 + j])])).filter(([p, q, u]) => u > .6 && Math.hypot(p[0] - q[0], p[1] - q[1]) < 118);
  return brug.map(([p, q]) => lijn([p.slice(0, 2), [(p[0] + q[0]) / 2 + 9, (p[1] + q[1]) / 2 - 7], q.slice(0, 2)], VAK, 4)).join('') + PLEK.map(([x, y], i) => keten(x, y, {u: deel[i], maat: 5.4, zaad: i, r: 25 * (i % 5) - 50, tril: tril * (1 - .6 * deel[i]), t})).join('');
}

const S = {
  /* Het ei van binnen, met namen. */
  ei() {
    const vast = `<path d="M240 24C330 24 372 118 372 190A132 118 0 0 1 108 190C108 118 150 24 240 24z" fill="#ecd3b4" ${RAND}/><path d="M240 36C322 36 360 122 360 190A120 106 0 0 1 120 190C120 122 158 36 240 36z" fill="#f4f3e2" ${RAND}/>`
      + `<circle cx="240" cy="190" r="62" fill="#f59e0b" ${RAND}/>` + lijn([[372, 120], [350, 128]], INKT, 2) + tx(378, 116, 'schaal', 'start', 17) + lijn([[330, 176], [394, 176]], INKT, 2) + tx(398, 173, 'eiwit', 'start', 17) + tx(398, 193, '(het wit)', 'start', 15) + tx(240, 196, 'dooier', 'middle', 18)
      + tx(6, 60, 'wit: ongeveer', 'start', 15) + tx(6, 79, '90% water', 'start', 17, VAK) + tx(6, 98, '10% eiwit', 'start', 17, VAK) + tx(6, 252, 'dooier:', 'start', 15) + tx(6, 271, 'half water,', 'start', 15) + tx(6, 290, 'verder vet', 'start', 17, VAK) + tx(6, 309, 'en eiwit', 'start', 17, VAK);
    return {vast, label: 'Een doorgesneden rauw ei. Buiten zit de schaal, dan het wit en in het midden de dooier. Het wit is ongeveer 90 procent water en 10 procent eiwit. De dooier is ongeveer half water en verder vet en eiwit.', legenda: []};
  },
  /* Eén eiwitketen die uitrolt van u0 naar u1. */
  een(B) {
    const u = t => B.u0 + (B.u1 - B.u0) * glad((t - .8) / 2.6), rauw = B.u1 < .5;
    const vast = kader(20, 20, 440, 250) + tx(240, 300, B.oorzaak || (rauw ? 'opgevouwen keten, met water eromheen' : 'warmte: de keten trilt los en rolt uit'), 'middle', 17, VAK);
    return {vast, los: t => water(42, 20, 20, 440, 250, t) + keten(240, 146, {n: 20, u: u(t), maat: 13, zaad: 2, tril: rauw ? 1 : 2.4 - u(t), t}), eind: 4, label: rauw ? 'Een eiwitketen die is opgevouwen tot een propje. De stukjes die water afstoten zitten vooral binnenin.' : 'Een eiwitketen rolt uit van een propje tot een lange, golvende draad.', legenda: [...KETENLEGENDA, [BLAUW, 'water']]};
  },
  /* Twee scheve glazen met wit en dooier, en het wit vergroot. open: wit en geel komen pas na een goed antwoord in beeld. */
  temp(B) {
    const T = B.T, toonW = !B.open || B.wit || B.alleen, toonG = !B.open || B.geel || B.alleen, zien = !B.open || B.wit || B.alleen;
    const wit = stevigWit(T), geel = stevigGeel(T);
    const vast = `<rect x="84" y="30" width="150" height="290" rx="10" fill="#eadfe8"/>` + thermometer(28, 62, T) + tx(28, 34, `${T} °C`, 'middle', 18, VAK)
      + (toonW ? scheefGlas(140, 136, {vast: wit, vul: WITKLEUR(wit), dicht: .35 + .65 * wit}) : raadsel(140, 100)) + tx(132, 168, 'wit', 'middle', 16)
      + (toonG ? scheefGlas(140, 280, {vast: geel, vul: GEELKLEUR(geel)}) : raadsel(140, 246)) + tx(132, 312, 'dooier', 'middle', 16)
      + lijn([[176, 92], [252, 40]], GRIJS, 1.6) + lijn([[176, 122], [252, 290]], GRIJS, 1.6) + kader(252, 30, 218, 266, zien ? meng('#d9ebfb', '#f7f3f6', wit) : WATER) + (zien ? '' : raadsel(361, 178)) + tx(361, 318, 'het wit, sterk vergroot', 'middle', 15);
    return {vast, los: zien ? t => water(26, 252, 30, 218, 266, t, 5) + netwerk(T, t) : null, eind: 1, label: `Een glas met wit en een glas met dooier op ${T} graden.` + (toonW ? ` Het wit is ${toestandWit(T)}.` : '') + (toonG ? ` De dooier is ${toestandGeel(T)}.` : '') + (zien ? (T < 58 ? ' De eiwitten in het wit zijn opgevouwen.' : T < 82 ? ' Een deel van de eiwitten is uitgerold en vormt een netwerk.' : ' Bijna alle eiwitten zijn uitgerold en vormen een dicht netwerk.') : ''), legenda: [...KETENLEGENDA, [VAK, 'ketens haken aan elkaar']]};
  },
  /* Doorgesneden ei in de pan, met de grafiek van de temperatuur. */
  koken(B) {
    const {t, T0 = 4, koel = 'koud', na = 0, geheim} = B, sch = schillen(t, T0, koel, na), k = 88 / EI.R, cx = 108, cy = 150, m = Math.round(sch.T[0]);
    const kleur = i => i > EI.dooier ? WITKLEUR(stevigWit(sch.max[i])) : GEELKLEUR(stevigGeel(sch.max[i]));
    const ring = rand(sch.heet), doos = reeks(EI.R, j => EI.R - j).map(i => `<ellipse cx="${cx}" cy="${cy}" rx="${f(i * k)}" ry="${f(i * k * 1.18)}" fill="${kleur(i)}"/>`).join('') + (ring > .05 ? `<ellipse cx="${cx}" cy="${cy}" rx="${f(EI.dooier * k)}" ry="${f(EI.dooier * k * 1.18)}" fill="none" stroke="#6f7f5c" stroke-width="${f(2 + 5 * ring)}"/>` : `<ellipse cx="${cx}" cy="${cy}" rx="${f(EI.dooier * k)}" ry="${f(EI.dooier * k * 1.18)}" fill="none" stroke="#b7790a" stroke-width="1.4"/>`);
    const vloei = sch.max[0] < 62 ? reeks(EI.dooier + 1, i => i).filter(i => sch.max[i] < 62).at(-1) : 0;
    const X = q => 258 + 204 * q / 15, Y = q => 270 - 220 * q / 100, L = i => reeks(31, j => [X(j / 2), Y(schillen(j / 2, T0).T[i])]);
    const vast = `<ellipse cx="${cx}" cy="${cy}" rx="94" ry="110" fill="#ecd3b4" ${RAND}/>` + (geheim ? raadsel(cx, cy + 14) : doos + (vloei > 3 ? tx(cx, cy + 6, 'vloeibaar', 'middle', 15) : ''))
      + tx(cx, 288, na ? (koel === 'pan' ? `${t} min gekookt,` : `${t} min gekookt,`) : `${t} min gekookt`, 'middle', 17, VAK) + (na ? tx(cx, 308, koel === 'pan' ? 'daarna in de hete pan' : 'daarna in koud water', 'middle', 15, VAK) : '')
      + [0, 20, 40, 60, 80, 100].map(q => lijn([[258, Y(q)], [466, Y(q)]], '#dde3ea', 1.2) + tx(252, Y(q) + 5, q, 'end', 14)).join('') + [0, 5, 10, 15].map(q => tx(X(q), 288, q, 'middle', 14)).join('') + lijn([[258, 40], [258, 270], [468, 270]], INKT, 2) + tx(226, 26, 'temperatuur (°C)', 'start', 15) + tx(466, 308, 'kooktijd (min)', 'end', 15)
      + lijn([[258, Y(70)], [466, Y(70)]], '#b7790a', 2, stip) + tx(262, Y(70) - 6, 'stevig 70 °C', 'start', 14, '#7a4f00') + lijn(L(EI.dooier), BLAUW, 3) + lijn(L(0), VAK, 3.4) + tx(X(4.4), Y(94), 'rand dooier', 'middle', 14, BLAUW) + tx(X(15), Y(48), 'midden', 'end', 15, VAK)
      + (geheim ? '' : lijn([[X(t), 270], [X(t), Y(schillen(t, T0).T[0])]], INKT, 1.6, stip) + bol(X(t), Y(schillen(t, T0).T[0]), 6, VAK));
    const warm = !na ? tt => reeks(8, i => { const h = i * TAU / 8, s = mod(tt * .5 + i * .37, 1), a = 128 - 22 * s; return pijl(cx + a * Math.cos(h) * .84, cy + a * Math.sin(h), -10 * Math.cos(h), -10 * Math.sin(h), '#c2410c', 3); }).join('') : null;
    return {vast, los: warm, label: `Een doorgesneden ei na ${t} minuten koken, begonnen bij ${T0} graden. Rechts een grafiek van de temperatuur aan de rand en in het midden van de dooier.` + (geheim ? ' Lees de temperatuur in het midden af.' : ` Het midden is ${m} graden.` + (ring > .05 ? ' Om de dooier zit een grijsgroene rand.' : '')), legenda: [['#c2410c', 'warmte gaat naar binnen'], ...(ring > .05 && !geheim ? [['#6f7f5c', 'grijsgroene rand']] : [])]};
  },
  /* Een kom met schuim en één luchtbel vergroot. */
  schuim(B) {
    const s = schuim(B.m, B.bij === 'boter' ? 'dooier' : B.bij), hoog = 26 * s.volume, open = B.open, slap = B.bij === 'dooier' || B.bij === 'boter', y0 = 262;
    const niets = !B.m, n = niets ? 0 : Math.round(3 + 40 * klem((s.volume - 1) / 6, 0, 1)), grof = 13 - 6 * klem(B.m / 5, 0, 1) + 4 * s.lek;
    const bellen = reeks(n, i => `<circle cx="${f(46 + 128 * toeval(i))}" cy="${f(y0 - 6 - (hoog - 8) * toeval(i + 90))}" r="${f(grof * (.5 + .6 * toeval(i + 30)))}" fill="#fff" stroke="${GRIJS}" stroke-width="1.4"/>`).join('');
    const vast = `<path d="M40 ${f(y0 - hoog)}Q${f(76)} ${f(y0 - hoog - (slap ? 0 : 12))} 110 ${f(y0 - hoog)}T180 ${f(y0 - hoog)}V262H40z" fill="${slap ? '#fbe7b2' : '#fdfdf8'}" stroke="${INKT}" stroke-width="1.6"/>${bellen}` + (s.lek ? `<rect x="40" y="${f(y0 - 22 * s.lek)}" width="140" height="${f(22 * s.lek)}" fill="${BLAUW}" opacity=".45"/>` : '') + `<path d="M36 80V236Q36 266 66 266H154Q184 266 184 236V80" fill="none" ${RAND}/>`
      + (open ? '' : tx(110, 290, niets ? 'vloeibaar' : s.pieken.split(', ')[0], 'middle', 16, VAK) + (!niets && s.pieken.includes(',') ? tx(110, 309, s.pieken.split(', ')[1], 'middle', 14, VAK) : '')) + tx(110, 40, `${String(B.m).replace('.', ',')} min kloppen`, 'middle', 17) + (B.bij && B.bij !== 'niets' ? tx(110, 61, B.bij === 'dooier' ? `met wat ${B.bij}` : 'met citroensap', 'middle', 15) : '')
      + kader(214, 30, 252, 240) + (niets ? '' : `<circle cx="340" cy="150" r="66" fill="#fff" stroke="${INKT}" stroke-width="1.4" stroke-dasharray="4 5"/>` + tx(340, 156, 'lucht', 'middle', 18)) + tx(340, 294, niets ? 'het wit, sterk vergroot' : 'één bel, sterk vergroot', 'middle', 15);
    const rondom = t => { if (niets) return water(40, 214, 30, 252, 240, t, 12) + [[270, 90], [350, 130], [420, 80], [290, 200], [400, 215]].map(([x, y], i) => keten(x, y, {maat: 6, zaad: i, tril: .8, t})).join(''); const aantal = slap ? 3 : Math.round(3 + 4 * klem(B.m / 4, 0, 1)); return water(30, 214, 30, 252, 240, t, 12).replace(/<circle cx="([\d.]+)" cy="([\d.]+)"[^>]*>/g, (h, x, y) => Math.hypot(x - 340, y - 150) < 74 ? '' : h)
      + reeks(aantal, i => { const h0 = i * TAU / 7 + .1 * Math.sin(t), pn = 9, pts = reeks(pn, j => { const h = h0 + (j - 4) * .088, r = 66 + (afkeer(j + i) ? -7 : 8) + 1.2 * Math.sin(t * 4 + j + i); return [340 + r * Math.cos(h), 150 + r * Math.sin(h)]; }); return lijn(pts, INKT, 2.2) + pts.map(([x, y], j) => `<circle cx="${f(x)}" cy="${f(y)}" r="4.6" fill="${afkeer(j + i) ? VET : NAT}" stroke="${INKT}" stroke-width="1.2"/>`).join(''); }).join('')
      + (slap ? reeks(9, i => { const h = 2.7 + i * .4 + .06 * Math.sin(t * 2 + i), r = 69; return `<g transform="translate(${f(340 + r * Math.cos(h))} ${f(150 + r * Math.sin(h))}) rotate(${f(h * 180 / Math.PI)})"><path d="M0 0H-13" stroke="#8a5a00" stroke-width="4" stroke-linecap="round"/><circle r="5.5" fill="#f5b73a" stroke="${INKT}" stroke-width="1.2"/></g>`; }).join('') : ''); };
    return {vast, los: rondom, eind: 1, label: `Eiwit na ${B.m} minuten kloppen${slap ? ` met wat ${B.bij} erbij` : B.bij === 'zuur' ? ' met citroensap erbij' : ''}.` + (open ? '' : ` Toestand: ${niets ? 'vloeibaar' : s.pieken}.`) + (niets ? ' Rechts opgevouwen eiwitten in water.' : ` Rechts een luchtbel met uitgerolde eiwitten eromheen.${slap ? (B.bij === 'boter' ? ' Vet neemt een deel van de rand in.' : ' Stoffen uit de dooier nemen een deel van de rand in.') : ''}`), legenda: [...KETENLEGENDA, ...(slap ? [['#f5b73a', B.bij === 'boter' ? 'vet' : 'stof uit de dooier']] : [])]};
  }
};
export const teken = B => S[B.scene](B);
