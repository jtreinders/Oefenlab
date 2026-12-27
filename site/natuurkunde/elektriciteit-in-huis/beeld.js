/* Elektriciteit in huis – het beeld: huis met meterkast, één groep, aardlekschakelaar en snoer. Geen DOM. */
import {GROEPEN, huis, aardlek, komma as k, U, IMAX, PMAX} from './kern.js';
import {svgIndex} from '../../gedeeld/letterindex.js';
const INKT = '#16233b', LADING = '#f4b03c', BRUIN = '#8a4b1f', BLAUW = '#2563c9', AAN = '#fff1b8', KAST = '#e5e8ee', f = x => (+x).toFixed(1);
const tx = (x, y, t, a = 'middle', m = 16, c = INKT) => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${c}">${svgIndex(t)}</text>`;
const lijn = (d, c = INKT, b = 2.5, e = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const vak = (x, y, b, h, c = '#fff', r = 4) => `<rect x="${f(x)}" y="${f(y)}" width="${f(b)}" height="${f(h)}" rx="${r}" fill="${c}" stroke="${INKT}" stroke-width="2"/>`;
const bol = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.6" fill="${LADING}" stroke="${INKT}" stroke-width="1"/>`;
const flits = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M4 -16L-8 3H0L-5 17L9 -4H1Z" fill="#f4b03c" stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round"/>`;
const aarde = (x, y) => lijn(`M${x} ${y}v8M${x - 14} ${y + 8}h28M${x - 9} ${y + 14}h18M${x - 4} ${y + 20}h8`);
/** Aarddraad: geel met groene streepjes. */
const pe = d => lijn(d, '#2f8f46', 5) + lijn(d, '#f3d53b', 5, 'stroke-dasharray="7 7"');
/** Bolletjes over een lijn van punten: aantal per seconde n, snelheid v. */
function stroom(p, t, n, v = 85) {
  if (!(n > 0)) return ''; const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const T = t + 1000, lang = s.at(-1); let uit = '';
  for (let j = Math.floor(T * n); (T - j / n) * v < lang; j--) { const d = Math.max(0, (T - j / n) * v); let i = 1; while (i < s.length - 1 && s[i] < d) i++; const u = (d - s[i - 1]) / (s[i] - s[i - 1] || 1); uit += bol(p[i - 1][0] + (p[i][0] - p[i - 1][0]) * u, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * u); }
  return uit;
}
/* Pictogram van een apparaat rond (0,0), ongeveer 44 bij 34. */
const PIC = {
  waterkoker: a => `<path d="M-13 15L-9 -13H9L13 15Z" fill="${a ? AAN : '#fff'}" stroke="${INKT}" stroke-width="2"/>` + lijn('M11 -8q12 0 9 15M-9 -9l-8 -3', INKT, 2),
  oven: a => vak(-19, -16, 38, 32) + vak(-13, -5, 26, 16, a ? AAN : KAST, 2) + lijn('M-12 -11h6M0 -11h3M9 -11h3', INKT, 2.5),
  koelkast: a => vak(-12, -18, 24, 35, a ? AAN : '#fff') + lijn('M-12 -6h24M-7 -13v4M-7 -1v7', INKT, 2),
  kachel: a => vak(-20, -13, 40, 25, a ? AAN : '#fff') + lijn('M-13 -7v13M-6 -7v13M1 -7v13M8 -7v13M15 -7v13M-15 12v4M15 12v4', a ? '#c2410c' : INKT, 2.5),
  tv: a => vak(-21, -16, 42, 26, a ? AAN : KAST) + lijn('M0 10v5M-9 16h18', INKT, 2.5),
  lamp: a => `<circle cy="-5" r="11" fill="${a ? AAN : '#fff'}" stroke="${INKT}" stroke-width="2"/>` + vak(-5, 6, 10, 9, KAST, 2) + (a ? lijn('M-19 -5h-4M19 -5h4M-13 -17l-3 -2M13 -17l3 -2', INKT, 2) : ''),
  wasmachine: a => vak(-17, -18, 34, 35) + `<circle cy="3" r="10" fill="${a ? AAN : KAST}" stroke="${INKT}" stroke-width="2"/>` + lijn('M-12 -13h7M7 -13h5', INKT, 2) + lijn('M-7 5q4 -4 7 0t7 0', INKT, 1.6),
  droger: a => vak(-17, -18, 34, 35) + `<circle cy="3" r="10" fill="${a ? AAN : KAST}" stroke="${INKT}" stroke-width="2"/>` + lijn('M-12 -13h12', INKT, 2) + lijn('M-4 8q-3 -4 0 -6M2 8q-3 -4 0 -6', INKT, 1.6),
  'föhn': a => `<path d="M-19 -11H10a9 9 0 0 1 0 18H-19Z" fill="${a ? AAN : '#fff'}" stroke="${INKT}" stroke-width="2"/>` + `<path d="M4 7l3 10h7l-2 -11" fill="${KAST}" stroke="${INKT}" stroke-width="2"/>`
};
const automaat = (x, y, aan) => vak(x, y, 34, 52, '#fff') + `<rect x="${x + 10}" y="${y + (aan ? 8 : 26)}" width="14" height="18" rx="2" fill="${aan ? INKT : '#fff'}" stroke="${INKT}" stroke-width="2"/>`;

/* ---------- huis ---------- */
function huisbeeld(B) {
  const M = huis(B.aan, B.fout), ry = i => 4 + 109 * i, X = [128, 246, 364], tijd = M.uit?.tijd ?? Infinity; let vast = '', boven = '';
  GROEPEN.forEach((g, i) => { const y = ry(i); vast += `<rect x="118" y="${y}" width="358" height="104" rx="8" fill="#f8fafc" stroke="#b8c2d0" stroke-width="1.5"/>` + lijn(`M56 ${y + 14}H${X[2] + 54}`)
    + g.app.map((_, j) => lijn(`M${X[j] + 54} ${y + 14}v10`)).join(''); });
  vast += lijn(`M56 ${ry(0) + 14}V${ry(2) + 14}`) + `<rect x="2" y="4" width="44" height="322" rx="8" fill="${KAST}" stroke="${INKT}" stroke-width="2"/>` + lijn('M46 138H56') + `<g transform="translate(30 316) rotate(-90)">${tx(0, 0, 'aardlekschakelaar', 'start')}</g>`;
  const kant = i => GROEPEN[i].app.map(([n, P], j) => { const x = X[j], y = ry(i) + 24; return {n, P, x, y}; });
  const los = t => { const na = t >= tijd, alles = na && M.uit.wie === 'aardlek'; let s = automaat(7, 112, !alles);
    GROEPEN.forEach((g, i) => { const dood = alles || na && M.uit.groep === i, y = ry(i); s += automaat(72, y + 4, !(na && M.uit.wie === 'groep' && M.uit.groep === i));
      for (const {n, P, x, y: yy} of kant(i)) { const aan = B.aan.includes(n), aanNu = aan && !dood, kort = B.fout === 'kort' && n === 'waterkoker';
        s += `<g transform="translate(${x + 54} ${yy + 23})">${PIC[n](aanNu && !kort)}</g>`;
        const pad = [[46, 138], [56, 138], [56, y + 14], [x + 54, y + 14], [x + 54, yy + 4]];
        if (aanNu || kort && !dood) s += stroom(pad, t, kort ? 9 : .25 + .3 * P / U); if (kort && !dood) s += flits(x + 88, yy + 10, 1);
        if (B.fout === 'lek' && n === 'wasmachine' && !dood) s += flits(x + 88, yy + 10, 1); } });
    return s; };
  GROEPEN.forEach((g, i) => kant(i).forEach(({n, P, x, y}) => { const aan = B.aan.includes(n); vast += `<rect x="${x}" y="${y}" width="108" height="78" rx="6" fill="#fff" stroke="${aan ? '#c2410c' : '#b8c2d0'}" stroke-width="${aan ? 2.5 : 1.5}"/>`;
    boven += tx(x + 54, y + 57, n) + tx(x + 54, y + 73, `${P} W${B.vrij ? aan ? ' · aan' : ' · uit' : ''}`) + (B.vrij ? `<rect data-klik="${n}" tabindex="0" role="button" aria-pressed="${aan}" aria-label="${n}, ${P} watt" x="${x}" y="${y}" width="108" height="78" rx="6" fill="transparent"/>` : ''); }));
  const wat = M.uit ? M.uit.wie === 'aardlek' ? 'De aardlekschakelaar schakelt het hele huis uit.' : `De automaat van de ${GROEPEN[M.uit.groep].naam} schakelt uit.` : 'Alles blijft aan.';
  return {vast, los, boven, eind: 9, label: `Huis met drie groepen: keuken, woonkamer en badkamer. Aan: ${B.aan.join(', ') || 'niets'}. ${wat}`, legenda: [[LADING, 'stroom'], [KAST, 'links: aardlekschakelaar, daarna drie automaten'], [AAN, 'apparaat werkt']]};
}
/* ---------- één groep met een balk tot 3680 W ---------- */
function groep(B) {
  const som = B.app.reduce((s, a) => s + a[1], 0), toonP = B.vrij || !B.open || B.zP, toonI = B.vrij || !B.open || B.zI, te = som > PMAX, n = B.app.length, dood = toonI && te;
  let vast = lijn('M62 66H450') + automaat(28, 40, !dood) + tx(45, 112, `${IMAX} A`);
  B.app.forEach(([naam, P], i) => { const x = 100 + (i + .5) * 360 / n; vast += lijn(`M${x} 66v18`) + vak(x - 54, 84, 108, 62, dood ? '#fff' : AAN) + tx(x, 110, naam.replace('elektrische ', '')) + tx(x, 134, `${P} W`); });
  const sch = 400 / 6900, x0 = 40; vast += tx(x0, 192, 'samen', 'start') + vak(x0, 202, 400, 34, '#fff');
  if (toonP) { let x = x0; B.app.forEach(([, P], i) => { const b = Math.min(P * sch, x0 + 400 - x); vast += vak(x, 202, b, 34, ['#f0a27c', '#9cc2ea', '#fff1b8', '#cbd3de'][i % 4], 0); x += b; }); vast += tx(x0 + 400, 192, `${som} W`, 'end'); }
  vast += lijn(`M${x0 + PMAX * sch} 194V246`, INKT, 3, 'stroke-dasharray="5 5"') + tx(x0 + PMAX * sch, 264, 'grens van de groep') + tx(240, 306, toonI ? `I = ${k(som / U)} A${te ? ' · te veel: automaat uit' : ' · past'}` : 'I = ?', 'middle', 18);
  return {vast, los: dood ? null : t => B.app.map(([, P], i) => { const x = 100 + (i + .5) * 360 / n; return stroom([[62, 66], [x, 66], [x, 82]], t, B.open && !toonI ? .8 : .3 + .3 * P / U); }).join(''),
    label: `Eén groep van 230 volt met een automaat van 16 ampère. Aangesloten: ${B.app.map(a => a.join(' ') + ' watt').join(', ')}.`, legenda: [[LADING, 'stroom']]};
}
/* ---------- aardlekschakelaar ---------- */
const mens = (x, y) => `<circle cx="${x}" cy="${y - 62}" r="11" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + lijn(`M${x} ${y - 51}V${y - 20}L${x - 9} ${y}M${x} ${y - 20}L${x + 9} ${y}M${x} ${y - 42}L${x + 38} ${y - 46}M${x} ${y - 42}L${x - 13} ${y - 26}`, INKT, 3);
function lekbeeld(B) {
  const opg = B.heen != null, M = opg ? {heen: B.heen, terug: B.terug, lek: B.lek, uit: B.lek > .03, via: B.lek ? 'aarddraad' : null} : aardlek(B), A = x => opg && B.mA ? `${k(x * 1000)} mA` : opg ? `${k(x, 4)} A` : `${x.toFixed(2).replace('.', ',')} A`;
  const pad = [[104, 84], [330, 84]], terug = [[330, 150], [104, 150]], aardlijn = opg || B.aarde, stil = opg && B.open && !B.klaar;
  const vast = lijn('M10 84H60M104 84H330', BRUIN, 4) + lijn('M10 150H60M104 150H330', BLAUW, 4) + vak(338, 50, 116, 200, KAST, 8) + `<circle cx="396" cy="134" r="38" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + tx(396, 72, 'machine')
    + (B.lek && !opg ? flits(352, 100, 1) : '') + (aardlijn ? pe('M396 250V276H300') + aarde(300, 276) : '') + (B.raakt && !opg ? mens(296, 282) : '') + lijn('M240 300H470', '#8b95a5', 2)
    + tx(82, 210, 'aardlek-') + tx(82, 228, 'schakelaar');
  const los = t => { const dicht = !(M.uit && t >= 1 && !stil), kast = vak(60, 58, 44, 118) + (dicht ? lijn('M60 84H104', BRUIN, 4) + lijn('M60 150H104', BLAUW, 4) : lijn('M60 84L94 66', BRUIN, 4) + lijn('M60 150L94 132', BLAUW, 4)) + tx(82, 116, dicht ? 'aan' : 'uit') + tx(217, 74, `heen ${dicht ? '' : 'was '}${A(M.heen)}`) + tx(217, 140, `terug ${dicht ? '' : 'was '}${A(M.terug)}`);
    if (!dicht) return kast; const n = 2.2; let s = stroom([[10, 84], [330, 84]], t, n) + stroom([[330, 150], [10, 150]], t, n);
    if (M.lek && !stil) s += M.via === 'aarddraad' ? stroom([[396, 250], [396, 276], [300, 276]], t, 1.2) : stroom([[338, 236], [334, 236], [296, 240], [296, 262], [287, 282]], t, 1.2);
    return kast + s; };
  return {vast, los, eind: 9, label: `Aardlekschakelaar en een machine. Stroom heen ${A(M.heen)}, terug ${A(M.terug)}. ${stil ? '' : M.uit ? 'De schakelaar gaat uit.' : 'De schakelaar blijft aan.'}`, legenda: [[BRUIN, 'fasedraad: heen'], [BLAUW, 'nuldraad: terug'], ...(aardlijn ? [['#2f8f46', 'aarddraad']] : [])]};
}
/* ---------- snoer ---------- */
const DR = {L: [BRUIN, 'fasedraad (L)', 'bruin'], N: [BLAUW, 'nuldraad (N)', 'blauw'], PE: ['#2f8f46', 'aarddraad (PE)', 'geelgroen']};
function snoer(B) {
  if (B.kies === 'ISO') return {vast: `<rect x="160" y="60" width="160" height="160" fill="#fff" stroke="${INKT}" stroke-width="8"/><rect x="200" y="100" width="80" height="80" fill="#fff" stroke="${INKT}" stroke-width="8"/>` + tx(240, 262, 'dubbel geïsoleerd', 'middle', 20) + tx(240, 290, 'geen aarddraad nodig'), label: 'Symbool voor dubbele isolatie: een vierkant in een vierkant.', legenda: []};
  if (B.kies === 'HUIS') return huisbeeld({aan: ['lamp', 'tv', 'koelkast'], fout: null});
  const toon = !B.open, y = {L: 90, N: 165, PE: 240}, ds = {L: `M70 90H352`, N: `M70 165H352`, PE: `M70 240H352`};
  const vast = `<rect x="10" y="50" width="62" height="230" rx="10" fill="${KAST}" stroke="${INKT}" stroke-width="2.5"/>` + `<rect x="350" y="50" width="120" height="230" rx="10" fill="${KAST}" stroke="${INKT}" stroke-width="2.5"/>` + tx(41, 40, 'stekker') + tx(410, 40, 'apparaat') + `<circle cx="410" cy="128" r="34" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>` + tx(410, 134, 'M', 'middle', 22) + lijn('M352 90H410V94M352 165H410V162') + aarde(410, 236) + lijn('M352 240H396', INKT)
    + ['L', 'N', 'PE'].map(n => (B.kies === n ? lijn(ds[n], '#fde68a', 22) : '') + (n === 'PE' ? pe(ds[n]) : lijn(ds[n], DR[n][0], 7)) + (toon || B.kies === n || !B.open ? tx(211, y[n] - 16, `${DR[n][1]}: ${DR[n][2]}`) : '')).join('');
  return {vast, los: t => stroom([[70, 90], [410, 90], [410, 94]], t, 1.4) + stroom([[410, 162], [410, 165], [70, 165]], t, 1.4), label: 'Snoer met drie draden: fasedraad bruin, nuldraad blauw en aarddraad geelgroen. De aarddraad zit aan de kast van het apparaat.', legenda: [[LADING, 'stroom: heen door de fasedraad, terug door de nuldraad']]};
}
const SOORT = {huis: huisbeeld, groep, aardlek: lekbeeld, snoer};
export const teken = B => SOORT[B.scene](B);
