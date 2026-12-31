/* Stoffen om je heen – de beelden als SVG-tekst (480 × 330). Geen DOM; getest in bronnen/tests/stoffen-om-je-heen.test.mjs. */
import {INKT, BLAUW, GRIJS, GROEN, ZACHT, f, klem, tx, lijn, pijl} from '../../gedeeld/tekenbouw.js';
import {PROD, ingNaam, groep, HAAR, HAARTEKST, gereageerd, cement, ethyn, BAK, ITEM, WEG, jaren, komma} from './kern.js';
export const VAK = '#6d28d9', PAARS = '#c4b5fd', ZWAK = '#ede9fe';
const RAND = `stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`, ROOD = '#c9463d', WATER = '#9cc2ea', HOUT = '#c79a63';
const vak = (x, y, b, h, k = '#fff', r = 8, e = RAND) => `<rect x="${f(x)}" y="${f(y)}" width="${f(b)}" height="${f(h)}" rx="${r}" fill="${k}" ${e}/>`;
const pad = (d, k = '#fff', e = RAND) => `<path d="${d}" fill="${k}" ${e}/>`, cir = (x, y, r, k = '#fff', e = RAND) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${k}" ${e}/>`;
const g = (x, y, s, w) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">${w}</g>`, mod = (x, m) => (x % m + m) % m, rij = (n, w) => Array.from({length: n}, (_, i) => w(i)).join('');
/** Tekst over meer regels van hoogstens n tekens. */
export const breek = (t, n) => t.split(' ').reduce((a, w) => { const l = a.at(-1); if (l && (l + ' ' + w).length <= n) a[a.length - 1] = l + ' ' + w; else a.push(w); return a; }, []);
const regels = (x, y, t, n, a = 'middle', m = 16, c = INKT) => breek(t, n).map((r, i) => tx(x, y + i * m * 1.25, r, a, m, c)).join('');
/** Vaste, herhaalbare toevalsgetallen. */
const ruis = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- etiket ---------- */
const VERPAK = {
  fris: '<path d="M-20 -96h40v16q22 10 22 34v106q0 12 -12 12h-60q-12 0 -12 -12v-106q0 -24 22 -34z" fill="#f5a742"/><rect x="-22" y="-112" width="44" height="18" rx="4" fill="#fff"/><circle cy="6" r="25" fill="#fff"/><circle cy="6" r="18" fill="#ef7d1a"/><path d="M0 -12V24M-18 6H18M-12 -6L12 18M12 -6L-12 18" stroke="#fff" stroke-width="2"/>',
  worst: '<path d="M-52 40Q-84 -14 -40 -58Q0 -92 40 -58Q84 -14 52 40Q40 60 26 40Q50 -8 22 -34Q0 -50 -22 -34Q-50 -8 -26 40Q-40 60 -52 40z" fill="#b5523b"/>',
  kauwgom: '<path d="M-52 -34h104v68h-104z" fill="#bfe3f0"/><path d="M-52 -34h26v68h-26z" fill="#4d9cba"/><rect x="-14" y="-20" width="56" height="13" rx="6" fill="#fff"/><rect x="-14" y="6" width="56" height="13" rx="6" fill="#fff"/>',
  pudding: '<path d="M-50 -46h100l-13 92q-2 10 -12 10h-50q-10 0 -12 -10z" fill="#fdf0b8"/><path d="M-56 -58h112v13h-112z" fill="#fff"/><path d="M-20 6q20 -34 40 0q-20 22 -40 0z" fill="#fff"/>'
};
const S = {};
S.etiket = B => {
  const P = PROD[B.p], h = 32, y0 = 62, i = B.e ? P.ing.findIndex(q => Array.isArray(q) && q[0] === B.e) : B.mark ?? -1, G = B.e && groep(B.e);
  let s = `<g ${RAND}>${g(82, 130, 1, VERPAK[B.p])}</g>` + regels(82, 236, P.naam, 15, 'middle', 16) + vak(164, 14, 304, 38 + h * P.ing.length + 10, '#fff', 6) + tx(178, 38, 'Ingrediënten', 'start', 17, VAK);
  s += P.ing.map((q, j) => (j === i ? vak(170, y0 + j * h - 14, 292, h - 3, ZWAK, 5, `stroke="${VAK}" stroke-width="2"`) : '') + tx(180, y0 + j * h + 7, B.geheim && j === i ? `… (${q[0]})` : ingNaam(q), 'start', 16)).join('');
  if (G) s += vak(164, 270, 304, 50, ZWAK, 8) + tx(316, 291, B.geheim ? `${B.e}: welke groep?` : `${B.e} = ${P.ing[i][2]}`, 'middle', 17, VAK) + tx(316, 311, B.geheim ? 'E100, E200, E300, E400 of E950' : `E${G[0]} tot E${G[1]}: ${G[2]}`, 'middle', 15);
  else if (!B.open) s += tx(316, 291, 'bovenaan: het meest', 'middle', 16, ZACHT) + tx(316, 311, 'onderaan: het minst', 'middle', 16, ZACHT);
  return {vast: s, label: `Etiket van ${P.naam} met de ingrediënten ${P.ing.map(ingNaam).join(', ')}`};
};

/* ---------- haar ---------- */
const HOEK = [-70, -50, -30, -10, 10, 30, 50, 70].map(a => a * Math.PI / 180), KET = (straal, k, u) => HOEK.map((a, i) => { const b = a * k, r = [118 + (straal === 90 ? 0 : 62), 62 + 30 * i], c = [62 + straal * Math.cos(b) * 1.25, 167 + straal * Math.sin(b) * 1.15]; return [r[0] + (c[0] - r[0]) * u, r[1] + (c[1] - r[1]) * u]; });
S.haar = B => B.soort === 'perm' ? permanent(B) : verven(B);
function permanent(B) {
  const u = B.s ? 1 : 0, A = KET(90, 1, u), C = KET(150, B.s ? .6 : 1, u), brug = B.s < 2 ? HOEK.map((_, i) => [i, i]) : B.s === 3 ? [[1, 0], [2, 1], [3, 3], [4, 4], [5, 6], [6, 7]] : [];
  let s = vak(10, 40, 262, 252, '#fff8ec', 12, `stroke="${GRIJS}" stroke-width="1.5"`) + tx(141, 28, 'ingezoomd: ketens in het haar', 'middle', 15, ZACHT);
  s += brug.map(([a, b]) => lijn([A[a], C[b]], VAK, 5)).join('');
  if (B.s === 2) s += [A, C].map((K, q) => K.map(([x, y]) => lijn([[x, y], [x + (q ? -13 : 13), y]], VAK, 5)).join('')).join('');
  s += [A, C].map(K => lijn(K, INKT, 3) + K.map(([x, y]) => cir(x, y, 7, HOUT)).join('')).join('');
  const lok = B.s === 0 ? 'M0 -70V70' : B.s === 1 ? 'M0 -70V-34' : 'M0 -70V-40', krul = 'M0 -74q-34 14 0 28q34 14 0 28q-34 14 0 28q34 14 0 28q-34 14 0 28';
  s += g(376, 136, 1, B.s === 3 ? rij(3, i => `<path transform="translate(${(i - 1) * 12})" d="${krul}" fill="none" stroke="${HOUT}" stroke-width="9" stroke-linecap="round"/>`) : B.s === 0 ? rij(5, i => `<path transform="translate(${(i - 2) * 12})" d="${lok}" fill="none" stroke="${HOUT}" stroke-width="9" stroke-linecap="round"/>`)
    : rij(5, i => `<path transform="translate(${(i - 2) * 12})" d="${lok}" fill="none" stroke="${HOUT}" stroke-width="9" stroke-linecap="round"/>`) + vak(-52, -34, 104, 62, '#dbe7fb', 18) + rij(6, i => `<path d="M${-30 + i * 12} -32q8 30 0 58" fill="none" stroke="${HOUT}" stroke-width="8"/>`) + (B.s === 2 ? `<path d="M-14 56q-9 14 0 20q9 -6 0 -20M16 62q-9 14 0 20q9 -6 0 -20" fill="${WATER}" ${RAND}/>` : ''));
  s += tx(376, 262, HAAR.perm[B.s], 'middle', 17, VAK) + tx(376, 284, ['met bruggen', 'oude bruggen', 'bruggen verbroken', 'nieuwe bruggen'][B.s], 'middle', 16);
  return {vast: s, label: `Twee ketens in een haar. ${HAARTEKST.perm[B.s]}`, legenda: [[HOUT, 'keten'], [VAK, 'brug']]};
}
function verven(B) {
  const st = B.s, open = st === 1 || st === 2, cx = 240, los = t => {
    let s = ''; const n = 12;
    if (st === 1) s = rij(n, i => { const u = mod(t * .16 + i / n, 1), y = 72 + 192 * ruis(i + 3), kant = i % 2 ? 1 : -1, x = cx + kant * (200 - 170 * Math.min(1, u * 1.25)); return cir(x, y, 6, '#fff'); });
    if (st >= 2) { const v = st === 2 ? klem(mod(t, 6) / 2.4, 0, 1) : 1; s = rij(6, i => { const x = cx + (i % 2 ? 1 : -1) * (24 + 26 * ruis(i + 9)), y = 86 + 32 * i, d = 18 * (1 - v), tril = 2 * Math.sin(t * 3 + i); return v < 1 ? cir(x - d + tril, y, 6) + cir(x + d - tril, y, 6) + cir(x, y - d, 6) : g(x + tril, y, 1, `<path d="M-13 6a10 10 0 1 1 6 -14a10 10 0 0 1 14 0a10 10 0 1 1 6 14q-13 14 -26 0z" fill="${VAK}" ${RAND}/>`); }); }
    if (st === 3) s += rij(7, i => { const u = mod(t * .3 + i / 7, 1); return pad(`M${70 + (i % 2) * 330} ${60 + 220 * u}q-7 12 0 17q7 -5 0 -17z`, WATER); });
    return s;
  };
  const schub = k => rij(7, i => { const y = 62 + i * 32, q = open ? 16 : 3; return pad(`M${cx + k * 82} ${y}L${cx + k * (96 + q)} ${y + 24}L${cx + k * 82} ${y + 30}z`, '#e4c08e'); });
  const s = tx(cx, 28, 'ingezoomd: een stukje van één haar', 'middle', 15, ZACHT) + schub(-1) + schub(1) + vak(cx - 84, 46, 168, 246, st >= 2 ? '#efe3fb' : '#f8ead2', 4) + tx(cx, 316, HAAR.verf[st], 'middle', 17, VAK) + (st === 1 ? tx(62, 52, 'verf', 'middle', 16) + tx(418, 52, 'verf', 'middle', 16) : '');
  return {vast: s, los, eind: 5, label: `Een haar van dichtbij. ${HAARTEKST.verf[st]}`, legenda: [['#fff', 'kleine stof zonder kleur'], [VAK, 'groot deeltje met kleur']]};
}

/* ---------- cement ---------- */
S.cement = B => {
  const p = cement(B.d, B.droog), nat = B.droog ? klem(1 - B.d, 0, 1) : 1, X = d => 292 + 168 * d / 28, Y = q => 262 - 190 * q, korrel = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) korrel.push([46 + c * 58 + (r % 2) * 14, 84 + r * 56, 13 + 5 * ruis(r * 4 + c), r * 4 + c]);
  let s = tx(134, 28, 'ingezoomd: cement en zand', 'middle', 15, ZACHT) + `<rect x="12" y="46" width="246" height="246" rx="10" fill="${nat > .5 ? '#d3e4f7' : '#f6f1e6'}" ${RAND}/>`;
  s += korrel.map(([x, y, r, i]) => i % 3 ? rij(11, q => { const h = q * 2 * Math.PI / 11 + ruis(i) * 2, L = r + 3 + 22 * p * (.7 + .5 * ruis(i * 13 + q)), bx = klem(x + L * Math.cos(h), 17, 253), by = klem(y + L * Math.sin(h), 51, 287); return p > .02 ? lijn([[x, y], [bx, by]], VAK, 2.4) : ''; }) : '').join('');
  s += korrel.map(([x, y, r, i]) => i % 3 ? cir(x, y, r * (1 - .3 * p), '#8b95a5') : cir(x, y, r + 5, '#ecd9a5')).join('');
  s += tx(376, 28, 'gereageerd cement', 'middle', 15, ZACHT) + [0, 50, 100].map(q => lijn([[X(0), Y(q / 100)], [X(28), Y(q / 100)]], '#d5dbe4', 1.4) + tx(X(0) - 5, Y(q / 100) + 5, String(q), 'end', 14)).join('') + [25, 75].map(q => lijn([[X(0), Y(q / 100)], [X(28), Y(q / 100)]], '#e9edf2', 1.2)).join('') + tx(X(0) - 4, 58, '%', 'end', 14);
  s += lijn([[X(0), Y(1) - 8], [X(0), Y(0)], [X(28) + 4, Y(0)]], INKT, 2) + [0, 7, 14, 21, 28].map(d => lijn([[X(d), Y(0)], [X(d), Y(0) + 5]], INKT, 1.6) + tx(X(d), Y(0) + 21, String(d), 'middle', 14)).join('') + tx(X(14), Y(0) + 42, 'dagen', 'middle', 15);
  const lijnP = (droog, tot) => Array.from({length: 57}, (_, i) => i / 2).filter(d => d <= tot).concat(tot).map(d => [X(d), Y(cement(d, droog))]);
  if (B.droog) s += lijn(lijnP(false, 28), GRIJS, 2, 'stroke-dasharray="5 6"');
  s += lijn(lijnP(B.droog, B.geheim === undefined ? B.d : 28), VAK, 3.4) + cir(X(B.d), Y(p), 6, VAK) + (B.geheim ? '' : tx(B.d > 20 ? X(B.d) - 8 : X(B.d) + 10, Y(p) + 24, `${Math.round(100 * p)} %`, B.d > 20 ? 'end' : 'start', 17, VAK));
  return {vast: s, label: B.geheim ? `Grafiek van cement dat gereageerd heeft, met een stip op dag ${B.d}` : `Op dag ${komma(B.d)} heeft ${Math.round(100 * p)} procent van het cement gereageerd`, legenda: [['#8b95a5', 'cementkorrel'], ['#ecd9a5', 'zand'], [VAK, 'nieuwe kristallen']]};
};

/* ---------- carbidlamp ---------- */
S.carbid = B => {
  const v = B.v, h = Math.min(1.5, .35 + v / 9), vast = vak(60, 46, 150, 84, '#fff', 8) + `<path d="M62 74h146v46q0 8 -8 8h-130q-8 0 -8 -8z" fill="${WATER}"/>` + tx(135, 106, 'water', 'middle', 17) + vak(60, 160, 150, 128, '#eef1f5', 8) + vak(126, 128, 18, 46, '#cbd5e1', 2) + `<g transform="translate(135 145) rotate(${f(90 - Math.min(90, v * 9))})">${vak(-22, -5, 44, 10, VAK, 5)}</g>`
    + pad('M80 284v-26l18 -16l22 10l18 -14l26 12l20 -4l8 20v18z', '#8b8f98') + tx(136, 276, 'carbid', 'middle', 16) + pad('M210 188H276V152', 'none', `stroke="${INKT}" stroke-width="15" stroke-linejoin="round" stroke-linecap="butt"`) + pad('M208 188H276V150', 'none', 'stroke="#dfe5ec" stroke-width="10" stroke-linejoin="round"')
    + tx(320, 194, 'ethyn', 'middle', 17, VAK) + tx(320, 214, '(brandbaar gas)', 'middle', 14) + vak(228, 232, 240, 62, ZWAK, 8) + tx(348, 256, 'CaC₂ + 2 H₂O →', 'middle', 17) + tx(348, 280, 'C₂H₂ + Ca(OH)₂', 'middle', 17);
  const los = t => {
    let s = ''; if (!v) return tx(348, 110, 'geen water, geen gas', 'middle', 16, ZACHT);
    const u = mod(t * v / 6, 1); s += pad(`M135 ${f(176 + 62 * u * u)}q-6 10 0 15q6 -5 0 -15z`, WATER);
    const n = Math.max(2, Math.round(v)); s += rij(n, i => { const q = mod(t * .22 + i / n, 1), P = q < .45 ? [150 + 60 * q / .45 - 12 * Math.sin(i), 236 - 48 * q / .45] : q < .8 ? [210 + 66 * (q - .45) / .35, 188] : [276, 188 - 40 * (q - .8) / .2]; return cir(P[0], P[1], 4, VAK, 'stroke="#fff" stroke-width="1"'); });
    const w = 4 * Math.sin(t * 9); return s + g(276, 148, h, `<path d="M0 0C-24 -14 ${f(-16 + w)} -44 ${f(w)} -68C${f(16 + w)} -44 24 -14 0 0z" fill="#f4b03c" stroke="#b45309" stroke-width="2"/><path d="M0 -4C-10 -14 -7 -26 0 -36C7 -26 10 -14 0 -4z" fill="#fff6d6"/>`);
  };
  return {vast, los, eind: 1.3, label: v ? `Een carbidlamp. Er vallen ${v} druppels water per minuut op het carbid. Er ontstaat ethyn dat bovenaan brandt.` : 'Een carbidlamp met een dichte kraan. Er ontstaat geen gas.', legenda: [[WATER, 'water'], [VAK, 'ethyn']]};
};

/* ---------- afval ---------- */
const DING = {
  banaan: '<path d="M-6 -44q-8 -4 -4 -12h10l2 14q30 24 46 60q-24 -2 -38 -22q2 26 -8 46q-16 -18 -12 -46q-14 20 -38 22q12 -40 42 -62z" fill="#f2cf4a"/>',
  krant: '<path d="M-50 -40h84v80h-76q-8 0 -8 -8z" fill="#fff"/><path d="M34 -28h14v58q0 10 -8 10h-6z" fill="#e5e8ee"/><path d="M-40 -26h64M-40 -8h28M-40 4h28M-40 16h28M-40 28h64" fill="none"/><rect x="-4" y="-12" width="28" height="30" fill="#c9d3df"/>',
  jampot: '<path d="M-28 -34h56q8 6 8 18v48q0 12 -12 12h-48q-12 0 -12 -12v-48q0 -12 8 -18z" fill="#dff0f7"/><rect x="-32" y="-52" width="64" height="18" rx="4" fill="#c9463d"/><rect x="-22" y="-10" width="44" height="32" rx="3" fill="#fff"/>',
  melkpak: '<path d="M-30 -28L-18 -56H18L30 -28V48H-30z" fill="#fff"/><path d="M-30 -28H30M-18 -56V-66H18V-56" fill="#fff"/><path d="M-30 6H30V34H-30z" fill="#3d7cc9"/>',
  shampoo: '<path d="M-26 -26q0 -10 10 -10h32q10 0 10 10v66q0 10 -10 10h-32q-10 0 -10 -10z" fill="#8fd0c4"/><rect x="-14" y="-56" width="28" height="20" rx="3" fill="#fff"/><rect x="-17" y="-10" width="34" height="34" rx="4" fill="#fff"/>',
  batterij: '<rect x="-46" y="-20" width="84" height="40" rx="4" fill="#4a5568"/><rect x="-46" y="-20" width="26" height="40" rx="4" fill="#d9a514"/><rect x="38" y="-8" width="9" height="16" fill="#cbd5e1"/><path d="M12 0h16M20 -8v16" stroke="#fff" stroke-width="3"/>',
  kopje: '<path d="M-36 -26L-14 -14L-4 -30L10 -12L28 -26V14q0 22 -22 22h-20q-22 0 -22 -22z" fill="#fff"/><path d="M28 -14q22 0 18 18q-4 12 -18 10" fill="none"/><path d="M-26 -50l18 6l12 -14l10 18l-20 8z" fill="#fff"/>',
  luier: '<path d="M-52 -34h104v24q-26 4 -26 32q0 20 -26 20t-26 -20q0 -28 -26 -32z" fill="#fff"/><path d="M-52 -26h18v12h-18zM34 -26h18v12h-18z" fill="#9cc2ea"/><path d="M-10 12q10 14 22 0" fill="#d9b26a"/>',
  pizza: '<path d="M-50 -6L-40 -52H40L50 -6z" fill="#e3c398"/><path d="M-50 -6H50V44H-50z" fill="#eed7b3"/><ellipse cx="-14" cy="18" rx="18" ry="9" fill="#c98f3f"/><ellipse cx="22" cy="26" rx="11" ry="6" fill="#c98f3f"/>',
  shirt: '<path d="M-20 -46q20 14 40 0l34 20l-14 24l-14 -6v56h-52v-56l-14 6l-14 -24z" fill="#e58a7b"/><path d="M-6 14l8 8l-6 8l10 6" fill="none"/>',
  telefoon: '<rect x="-28" y="-54" width="56" height="106" rx="9" fill="#2f3a4d"/><rect x="-22" y="-44" width="44" height="78" fill="#a9c6e8"/><path d="M-8 -44L4 -20L-10 -2L10 12L2 34M4 -20L22 -30" fill="none" stroke="#fff"/><circle cy="43" r="4" fill="#fff"/>'
};
S.afval = B => {
  const I = ITEM[B.id], b = BAK[I.bak], dicht = B.geheim, k = dicht ? '#aab3c0' : b.kleur, n = b.kort || b.naam;
  const vast = `<g ${RAND}>${g(104, 142, 1.25, DING[B.id])}</g>` + tx(104, 246, I.naam, 'middle', 18) + pad('M296 116H442L430 262H308z', k) + (dicht ? tx(369, 212, '?', 'middle', 52) : tx(369, 200, n, 'middle', 20)) + regels(369, 290, dicht ? 'welke bak?' : `wordt ${b.wordt}`, 26, 'middle', 15, ZACHT);
  const los = t => { const u = dicht ? 0 : klem(mod(t, 4) / 1.2, 0, 1), h = -30 * Math.sin(Math.PI * u); return `<g transform="rotate(${f(dicht ? 0 : -26 * Math.sin(Math.PI * Math.min(1, mod(t, 4) / 2.4)))} 296 112)">${vak(286, 98, 166, 18, k, 6)}</g>` + (dicht ? pijl(188, 150, 76, 0, INKT, 5) : pijl(188 + 14 * u, 150 + h * .1, 76, 0, VAK, 5)); };
  return {vast, los, eind: 3.9, label: dicht ? `${I.de} en een bak met een vraagteken` : `${I.de} gaat in de bak voor ${b.naam}`};
};

/* ---------- wat er met afval gebeurt ---------- */
const WEGBEELD = {
  composteren: '<path d="M-62 34Q-44 -34 0 -40Q44 -34 62 34z" fill="#7a5233"/><path d="M-26 6l8 -10l8 8M10 18l10 -8l6 10M4 -14l10 -6" fill="none" stroke="#a6d08a"/>',
  vergisten: '<path d="M-54 34V-14Q-54 -46 0 -46Q54 -46 54 -14V34z" fill="#9fc58f"/><path d="M-54 -12H54" fill="none"/>',
  verbranden: '<path d="M-60 34V-22H18V-62H38V-22H60V34z" fill="#8b95a5"/><rect x="-44" y="-10" width="56" height="34" fill="#fff"/>',
  storten: '<path d="M-68 34Q-40 -30 0 -34Q44 -30 68 34z" fill="#8a8f7a"/><path d="M-68 34Q-40 -30 0 -34Q44 -30 68 34" fill="none" stroke="#5f8f4e" stroke-width="7"/><path d="M-26 14h14v10h-14zM4 0l12 6l-8 10zM24 18h12v8h-12z" fill="#fff"/>',
  recyclen: '<rect x="-60" y="-34" width="120" height="68" rx="6" fill="#dbe7fb"/>'
};
S.weg = B => {
  const W = WEG[B.id], n = W.eruit.length, Y = i => 176 + (i - (n - 1) / 2) * 66, label = (x, y, t, k) => { const r = breek(t, 13); return vak(x - 62, y - 10 - 10 * r.length, 124, 14 + 21 * r.length, k, 8) + r.map((q, i) => tx(x, y - 10 * r.length + 13 + i * 20, q, 'middle', 15)).join(''); }, m = W.erin.length, Yi = i => 176 + (i - (m - 1) / 2) * 84;
  const vast = tx(240, 34, B.geheim ? 'welke manier is dit?' : W.naam, 'middle', 21, VAK) + tx(70, 66, 'erin', 'middle', 16, ZACHT) + tx(410, 66, 'eruit', 'middle', 16, ZACHT) + W.erin.map((q, i) => label(70, Yi(i), q, '#fff')).join('') + W.eruit.map((q, i) => label(410, Y(i), q, ZWAK)).join('')
    + (B.geheim ? vak(180, 128, 120, 92, '#eef1f5') + tx(240, 192, '?', 'middle', 46) : `<g ${RAND}>${g(240, 182, .92, WEGBEELD[B.id])}</g>` + regels(240, 244, W.doet, 17, 'middle', 15, ZACHT));
  const los = t => { const gaat = W.erin.map((q, i) => q.startsWith('geen') ? '' : rij(2, j => { const u = mod(t * .35 + j / 2 + i * .2, 1); return cir(136 + 42 * u, Yi(i) + (176 - Yi(i)) * u, 5, HOUT); })).join('') + W.eruit.map((q, i) => rij(2, j => { const u = mod(t * .35 + j / 2 + i * .3, 1); return cir(302 + 42 * u, 176 + (Y(i) - 176) * u, 5, VAK); })).join('');
    const w = 3 * Math.sin(t * 8), actie = B.geheim ? '' : B.id === 'verbranden' ? pad(`M208 202C196 190 202 178 ${f(208 + w)} 168C${f(216 + w)} 178 222 190 208 202z`, '#f4b03c') + rij(3, i => { const u = mod(t * .3 + i / 3, 1); return `<circle cx="${f(266 + 8 * u)}" cy="${f(120 - 44 * u)}" r="${f(5 + 6 * u)}" fill="#cbd2dc" opacity="${f(1 - u)}"/>`; }) : B.id === 'recyclen' ? `<g transform="translate(240 182) rotate(${f(mod(t * 40, 360))})">${rij(3, i => `<g transform="rotate(${i * 120})">${pijl(-14, -20, 30, 0, GROEN, 6)}</g>`)}</g>` : rij(5, i => { const u = mod(t * .3 + i / 5, 1); return cir(206 + 16 * i, 208 - 40 * u, 3 + (i % 2), '#fff', `stroke="${INKT}" stroke-width="1.2" opacity="${f(1 - u * .8)}"`); });
    return gaat + actie; };
  return {vast, los, eind: 1, label: B.geheim ? `Een manier om afval te verwerken. Erin: ${W.erin.join(', ')}. Eruit: ${W.eruit.join(', ')}.` : `${W.naam}: erin ${W.erin.join(', ')}, eruit ${W.eruit.join(', ')}`};
};

/* ---------- voorraad ---------- */
S.voorraad = B => {
  const j = jaren(B.r), L = 420 * Math.min(1, j / 500), p = Math.round(100 * B.r);
  const vast = pad('M16 196L62 104H118L164 196z', '#b98a5a') + tx(90, 176, 'mijn', 'middle', 17) + vak(300, 118, 130, 78, ZWAK, 8) + tx(365, 152, 'spullen', 'middle', 18) + tx(365, 176, 'in gebruik', 'middle', 15, ZACHT) + tx(232, 192, `nieuw: ${100 - p} %`, 'middle', 15) + lijn([[404, 114], [404, 62], [328, 62], [328, 106]], GROEN, B.r ? 3 + 9 * B.r : 1.5, B.r ? '' : 'stroke-dasharray="4 6"') + (B.r ? pad('M317 100h22l-11 15z', GROEN, '') : '') + tx(366, 46, `recyclen: ${p} %`, 'middle', 16, GROEN)
    + tx(30, 238, B.geheim ? 'hoelang gaat de voorraad mee?' : `de voorraad is op na ${komma(j)} jaar`, 'start', 17, VAK) + vak(30, 250, 420, 24, '#fff', 4) + (B.geheim ? '' : `<rect x="30" y="250" width="${f(L)}" height="24" rx="4" fill="${VAK}"/>`) + [0, 100, 200, 300, 400, 500].map(q => lijn([[30 + .84 * q, 274], [30 + .84 * q, 281]], INKT, 1.6) + tx(30 + .84 * q, 299, String(q), 'middle', 14)).join('') + tx(240, 320, 'jaar', 'middle', 15);
  const los = t => rij(Math.round(8 * (1 - B.r)), i => { const n = Math.round(8 * (1 - B.r)), u = mod(t * .25 + i / n, 1); return cir(160 + 134 * u, 158, 6, '#d98f4e'); }) + rij(Math.round(8 * B.r), i => { const n = Math.round(8 * B.r), u = mod(t * .25 + i / n, 1) * 172, P = u < 52 ? [404, 114 - u] : u < 128 ? [404 - (u - 52), 62] : [328, 62 + u - 128]; return cir(P[0], P[1], 6, '#d98f4e'); });
  return {vast, los, eind: 1, label: B.geheim ? `Van de grondstof komt ${p} procent uit recycling` : `Met ${p} procent recycling gaat de voorraad ${komma(j)} jaar mee`, legenda: [['#d98f4e', 'grondstof']]};
};
export const teken = B => S[B.scene](B);
