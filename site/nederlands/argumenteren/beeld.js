/* Argumenteren – de beelden. Geen DOM. Elk beeld is 480 bij 330; bouwstenen uit gedeeld/scenebeeld.js.
   Het hoofdbeeld is een standpunt dat op argumenten rust: valt er een argument weg, dan zie je of het standpunt blijft staan. */
import '../../gedeeld/scenebeeld.js';
import {valt, ROL, FOTO} from './kern.js';
const {T, P, L, R, C, G, pijl, vink, kruis, mens, klem, glad, n1, INKT} = globalThis.SceneBeeld;
const VAK = '#9f1239', ZACHT = '#fce7ec', ORANJE = '#f4b03c', GEEL = '#fdf0d5', BLAUW = '#dbe7f5', STIL = '#5b6779', LIJN = '#b8c2d0', M = 16;
const t0 = (x, y, t, o = {}) => T(x, y, t, {m: M, halo: false, ...o});
/** Verdeelt tekst over regels van hoogstens n tekens. */
export const regels = (t, n) => t.split(' ').reduce((a, w) => { const l = a.at(-1); (l + ' ' + w).trim().length <= n ? a[a.length - 1] = (l + ' ' + w).trim() : a.push(w); return a; }, ['']);
const loopt = (t, a, b) => glad(klem((t - a) / (b - a)));
/** Een kaart met tekst die in het midden staat. */
function kaart(x, y, b, h, tekst, {k = '#fff', r = INKT, d = 2, kop, m = 15, a = 'middle', dash} = {}) {
  const L1 = regels(tekst, Math.floor((b - 12) / (m * .53))), H = m + 4, top = kop ? 20 : 0, y0 = y + top + (h - top - L1.length * H) / 2 + m * .85;
  return R(x, y, b, h, {k, r, d, rx: 7, s: dash}) + (kop ? t0(x + b / 2, y + 17, kop, {m: 15, k: STIL}) : '') + L1.map((l, i) => t0(a === 'start' ? x + 10 : x + b / 2, y0 + i * H, l, {m, a})).join('');
}
const klikvak = (naam, x, y, b, h, label, aan) => `<g data-klik="${naam}" role="button" tabindex="0"${aan === undefined ? '' : ` aria-pressed="${aan}"`} aria-label="${label}"><rect x="${x}" y="${y}" width="${b}" height="${h}" rx="8" fill="#fff" fill-opacity="0"/></g>`;

/* ---------- het standpunt rust op argumenten ----------
   args: [{t, zwak?}]; vorm: enkel | los | samen | onder | dicht (kaartjes zonder verband); weg: nummers van argumenten die niet kloppen */
function bouw(B) {
  const A = B.args || [], n = A.length, dicht = B.vorm === 'dicht', vorm = B.vorm && !dicht ? B.vorm : n > 1 ? 'los' : 'enkel', onder = vorm === 'onder', na = dicht ? {weg: [], staat: true} : valt(vorm, n, B.weg || []);
  const grond = 318, br = n > 2 ? 148 : 196, plek = onder ? [[142, 108, 196, 72], [142, 224, 196, 72]] : A.map((_, i) => [n === 1 ? 142 : n === 2 ? 26 + i * 232 : 8 + i * 158, 140, br, 108]);
  const val = (t, i) => na.weg.includes(i) ? loopt(t, onder && i === 0 ? .7 : .2, onder && i === 0 ? 1.4 : 1) : 0;
  /* Valt alles weg, dan landt het standpunt boven op de gevallen kaarten, zodat je alles kunt blijven lezen. Blijft er steun over, dan zakt het aan de kant van het gat. */
  const mid = plek.filter((_, i) => !na.weg.includes(i)).map(p => p[0] + p[2] / 2), spil = mid.length ? mid.reduce((x, y) => x + y) / mid.length : 240, scheef = onder || !na.staat || !na.weg.length || Math.abs(spil - 240) < 5 ? 0 : spil > 240 ? -2.6 : 2.6, diep = n ? (onder ? 146 : 112) : 236;
  const stand = t => { const u = na.staat ? 0 : loopt(t, onder ? 1.2 : .8, onder ? 2 : 1.6); return G(1, kaart(14, 18, 452, 58, B.st, {k: ZACHT, r: VAK, d: 3, m: 17}), `translate(0 ${n1(u * diep)}) rotate(${n1(scheef * loopt(t, .8, 1.5))} ${n1(spil)} 78) rotate(${n1(u * 2)} 240 47)`); };
  const arg = (t, i) => { const [x, y, b, h] = plek[i], u = val(t, i), a = A[i], k = a.zwak ? '#eef1f5' : GEEL, r = a.zwak ? STIL : '#b7791f', zk = {k: a.zwak ? '#d5dbe3' : ORANJE, s: a.zwak}, m = x + b / 2 - 9;
    const zuil = dicht ? '' : onder ? (i ? R(m, 182, 18, 42, zk) + R(m, 296, 18, 22, zk) : R(m, 78, 18, 30, zk)) : R(m, 78, 18, 62, zk) + R(m, 248, 18, 70, zk);
    return G(1 - u, zuil) + G(1, kaart(x, y, b, h, a.t, {k, r, d: 2.5, dash: a.zwak, kop: a.kop}), u ? `translate(${n1(onder ? (i ? -112 : 112) * u : 0)} ${n1(u * (grond - y - h - 4))}) rotate(${n1((i % 2 ? 2 : -2) * u)} ${x + b / 2} ${y + h / 2})` : undefined) + (u > .95 && (B.weg || []).includes(i) ? kruis(x + b - 14 + (onder ? (i ? -112 : 112) : 0), grond - 14, 1, 1.2) : ''); };
  const koppel = t => vorm === 'samen' && !dicht && n === 2 ? G(1 - loopt(t, .2, .8) * (na.weg.length ? 1 : 0), R(222, 184, 36, 20, {k: ORANJE}) + t0(240, 199, '+', {m: 18})) : '';
  const los = t => A.map((_, i) => arg(t, i)).join('') + koppel(t) + stand(t);
  const boven = B.klik ? A.map((a, i) => klikvak('a' + i, ...(na.weg.includes(i) ? [plek[i][0] + (onder ? (i ? -112 : 112) : 0), grond - plek[i][3] - 4, ...plek[i].slice(2)] : plek[i]), `${a.t} ${na.weg.includes(i) ? 'Zet terug' : 'Haal weg'}`, na.weg.includes(i))).join('') : '';
  const over = A.filter((_, i) => !na.weg.includes(i)).map(a => a.t).join(' ');
  return {vast: L(8, grond, 472, grond, {d: 3}) + (n ? '' : t0(240, 150, 'Nog geen argumenten', {k: STIL})) + (B.ok ? vink(450, 92, 1, 1.4) : ''), los, boven, eind: 4,
    label: `Standpunt: ${B.st} ${dicht ? 'Losse kaartjes' : 'Het standpunt rust op pijlers'}: ${A.map(a => a.t).join(' ')} ${B.weg?.length ? (na.staat ? `Het standpunt staat nog, op: ${over}` : 'Het standpunt is gevallen.') : ''}`,
    legenda: [[VAK, 'standpunt'], [ORANJE, 'argument']]};
}

/* ---------- een tekst met zinnen en hun rol ---------- */
const ROLKLEUR = {S: [ZACHT, VAK], A: [GEEL, '#b7791f'], V: [GEEL, '#b7791f'], T: [BLAUW, '#215f9c'], W: [GEEL, '#b7791f'], I: ['#fff', STIL]};
function tekst(B) {
  const n = B.z.length, h = Math.min(66, 314 / n - 8), stap = 314 / n; let s = '', boven = '';
  B.z.forEach(([t, rol], i) => { const y = 8 + i * stap, aan = B.rollen?.includes(i), [k, r] = aan ? ROLKLEUR[rol] : ['#fff', LIJN], L1 = t ? regels(t, 37) : ['…'];
    s += R(8, y, 464, h, {k, r, d: aan ? 3 : 2, rx: 7}) + L1.map((l, j) => t0(20, y + h / 2 + 6 + (j - (L1.length - 1) / 2) * 20, l, {a: 'start', m: L1.length > 2 ? 15 : 16})).join('') + (aan ? t0(464, y + h / 2 + 6, rol === 'S' && i && B.z[0][1] === 'S' ? 'conclusie' : ROL[rol], {a: 'end', m: 15, k: rol === 'S' ? VAK : rol === 'T' ? '#215f9c' : INKT}) : '');
    if (B.klik) boven += klikvak('z' + i, 8, y, 464, h, t); });
  return {vast: s, boven, label: `Een tekst van ${n} zinnen. ${B.z.map(([t, r], i) => `${t}${B.rollen?.includes(i) ? ` (${ROL[r]})` : ''}`).join(' ')}`, legenda: []};
}

/* ---------- een gesprek ---------- */
const kop = (x, y, k, naam) => C(x, y, 15, {k: '#f0c9a4'}) + P(`M${x - 15} ${y - 2}A15 15 0 0 1 ${x + 15} ${y - 2}Q${x} ${y - 13} ${x - 15} ${y - 2}Z`, {k, d: 1.5}) + t0(x, y + 34, naam, {m: 15});
function gesprek(B) {
  const hoogte = t => regels(t, 42).length * 20 + 16, som = B.r.reduce((a, [, t]) => a + hoogte(t) + 16, 0) + (B.naam ? 40 : 0); let y = Math.max(10, (322 - som) / 2);
  const delen = B.r.map(([w, t], i) => { const h = Math.max(50, hoogte(t)), x = w ? 48 : 62, b = 370, L1 = regels(t, 42), mis = B.mis === i, goed = B.goed === i;
    const s = (w ? kop(446, y + 20, '#4a3426', 'B') : kop(34, y + 20, '#b07a3c', 'A')) + P(w ? `M418 ${y + 14}L428 ${y + 20}L418 ${y + 28}Z` : `M62 ${y + 14}L52 ${y + 20}L62 ${y + 28}Z`, {k: INKT, d: 1}) + R(x, y, b, h, {k: mis ? ZACHT : w ? '#fff' : BLAUW, r: mis ? VAK : INKT, d: mis ? 3 : 2, rx: 12})
      + L1.map((l, j) => t0(x + 14, y + h / 2 + 6 + (j - (L1.length - 1) / 2) * 20, l, {a: 'start'})).join('') + (mis ? kruis(x + 4, y + 2, 1, 1.2) : goed ? vink(x + 4, y + 2, 1, 1.2) : '');
    const uit = [s, B.klik ? klikvak('r' + i, x, y, b, h, t) : '']; y += h + 16; return uit; });
  const naam = B.naam ? R(48, y, 370, 34, {k: VAK, r: false, rx: 17}) + t0(233, y + 23, B.naam, {k: '#fff', m: 16}) : '';
  const los = t => delen.map(([s], i) => G(B.r.length > 1 && !B.stil ? klem((t - i * .9) / .4) : 1, s)).join('') + naam;
  return {vast: '', los, boven: delen.map(d => d[1]).join(''), eind: 5, label: `Een gesprek. ${B.r.map(([w, t]) => `${w ? 'B' : 'A'} zegt: ${t}`).join(' ')} ${B.naam || ''}`, legenda: []};
}

/* ---------- waar mikt de reactie op? ---------- */
const DOEL = {
  argument: ['Het argument', 'B gaat in op wat A zegt.'], persoon: ['De persoon', 'B mikt op A zelf. Het argument blijft onbesproken.'], pop: ['Een verdraaid standpunt', 'B mikt op iets wat A niet heeft gezegd.'],
  publiek: ['Het publiek', 'B draait zich om naar het publiek.'], cirkel: ['Zijn eigen standpunt', 'De redenering komt weer uit bij het begin.'], bal: ['De ander', 'B geeft geen reden en schuift de vraag terug.']
};
function doel(B) {
  const d = B.d, y = 268, vast = L(8, y, 472, y, {d: 3}) + mens({x: 62, y, k: '#215f9c', m: 1.35}) + mens({x: 418, y, k: VAK, m: 1.35, arm: [-12, d === 'publiek' ? -120 : -75]}) + t0(62, 290, 'A') + t0(418, 290, 'B') + t0(240, 316, DOEL[d][1], {m: 16})
    + (d === 'pop' ? G(1, P('M170 268L170 180M140 205L200 205M170 205L150 268M170 205L190 268', {r: '#b7791f', d: 9}) + C(170, 168, 17, {k: GEEL, r: '#b7791f'}) + t0(170, 128, 'verdraaid', {m: 15}) + t0(170, 146, 'standpunt', {m: 15})) : '')
    + (d === 'publiek' ? [180, 222, 264, 306].map(x => C(x, 252, 13, {k: '#f0c9a4'}) + P(`M${x - 16} 268q16 -14 32 0z`, {k: STIL, d: 1.5})).join('') : '');
  const kaartA = kaart(96, 30, 128, 52, d === 'bal' ? 'Waarom?' : 'argument', {k: GEEL, r: '#b7791f'}), kaartB = d === 'cirkel' ? kaart(300, 30, 160, 52, 'standpunt', {k: ZACHT, r: VAK}) : '';
  const los = t => { const u = loopt(t % 4, .4, 1.8), naar = {argument: [228, 62], persoon: [86, 190], pop: [206, 196], publiek: [250, 226], bal: [90, 196]}[d];
    if (d === 'cirkel') { const h = Math.PI * 2 * loopt(t % 4, .3, 3.2) * .92; return kaartA.replace('argument', 'andere woorden') + kaartB + P('M238 46Q264 28 296 46', {r: VAK, d: 4}) + P('M296 66Q264 86 238 66', {r: VAK, d: 4}) + C(267 - 29 * Math.cos(h), 56 - 14 * Math.sin(h), 7, {k: ORANJE}); }
    const [nx, ny] = naar, x = 384 + (nx - 384) * u, yy = 190 + (ny - 190) * u - 40 * Math.sin(Math.PI * u);
    return kaartA + L(384, 190, nx, ny, {r: LIJN, d: 2.5, s: true}) + C(x, yy, 10, {k: ORANJE}) + (d === 'argument' ? vink(226, 32, u > .95 ? 1 : 0) : u > .95 ? kruis(nx, ny, 1, 1.1) : ''); };
  return {vast, los, eind: 1.9, label: `Twee mensen praten. B reageert op A en mikt op: ${DOEL[d][0].toLowerCase()}. ${DOEL[d][1]}`, legenda: []};
}

/* ---------- argument, verband en standpunt als brug ---------- */
function schema(B) {
  const mis = B.mis, heel = B.n || '?', vast = kaart(8, 28, 180, 118, B.arg, {k: GEEL, r: '#b7791f', kop: 'argument', d: 2.5}) + kaart(292, 28, 180, 118, B.st, {k: ZACHT, r: VAK, kop: 'standpunt', d: 2.5})
    + (B.n ? R(90, 172, 300, 34, {k: VAK, r: false, rx: 17}) + t0(240, 194, heel, {k: '#fff', m: 17}) + L(240, 112, 240, 172, {r: LIJN, d: 2, s: true}) : t0(240, 200, 'Welk verband zit hiertussen?', {k: STIL}))
    + (B.vraag ? kaart(30, 224, 420, 66, B.vraag, {k: '#fff', r: STIL, kop: 'Controlevraag', m: 17}) : '') + (mis ? t0(240, 316, mis, {k: '#b3261e', m: 16}) : '');
  const los = t => { const u = mis ? loopt(t, .8, 1.5) : 0, x = 188 + 104 * loopt(t % 3.4, .2, 1.8);
    return G(1, R(188, 88, 52, 14, {k: ORANJE, rx: 1}), `rotate(${n1(38 * u)} 188 95)`) + G(1, R(240, 88, 52, 14, {k: ORANJE, rx: 1}), `rotate(${n1(-38 * u)} 292 95)`) + (mis ? (u > .9 ? kruis(240, 76, 1, 1.2) : '') : C(x, 79, 8, {k: VAK})); };
  return {vast, los, eind: 1.9, label: `Argument: ${B.arg} Standpunt: ${B.st} ${B.n ? `Verband: ${B.n}.` : ''} ${B.vraag || ''} ${mis ? `De brug breekt: ${mis}` : ''}`, legenda: []};
}

/* ---------- feit of mening: kun je het nagaan? ---------- */
function feit(B) {
  const s = B.soort, kl = (aan, x, y, b, h, t, k) => kaart(x, y, b, h, t, {k: aan ? k : '#fff', r: aan ? VAK : LIJN, d: aan ? 3.5 : 2, m: 16});
  const weg = (aan, ...p) => pijl(...p, {r: aan ? VAK : LIJN, d: aan ? 4.5 : 2.5}), nagaan = s === 'waar' || s === 'onwaar';
  const vast = (B.t ? kaart(8, 8, 464, 54, B.t, {k: BLAUW, m: 17}) + pijl(240, 64, 240, 84, {r: STIL}) : '') + kl(!!s, 120, 88, 240, 46, 'Kun je het nagaan?', GEEL) + weg(nagaan, 170, 136, 128, 172) + weg(s === 'mening', 310, 136, 380, 236) + t0(126, 156, 'ja', {m: 17}) + t0(372, 190, 'nee', {m: 17})
    + kl(nagaan, 26, 176, 200, 42, 'Klopt het?', GEEL) + weg(s === 'waar', 84, 220, 66, 262) + weg(s === 'onwaar', 168, 220, 222, 262) + t0(56, 246, 'ja', {m: 17}) + t0(222, 244, 'nee', {m: 17})
    + kl(s === 'waar', 8, 266, 120, 50, 'feit', ZACHT) + kl(s === 'onwaar', 142, 266, 168, 50, 'bewering die niet klopt', ZACHT) + kl(s === 'mening', 326, 240, 146, 76, 'mening', ZACHT);
  return {vast, label: `${B.t || 'Een schema.'} Eerste vraag: kun je het nagaan? Nee: mening. Ja, en het klopt: feit. Ja, maar het klopt niet: een bewering die niet klopt. ${s ? 'De weg naar het antwoord is gekleurd.' : ''}`, legenda: []};
}

/* ---------- tegenargument en weerlegging ---------- */
function tegen(B) {
  const {x, stand} = B, raak = stand === 'raak', weer = stand === 'weer';
  const vast = L(8, 322, 472, 322, {d: 3}) + (weer ? kaart(168, 232, 300, 84, x.weer, {k: GEEL, r: '#b7791f', kop: 'weerlegging', d: 2.5}) : '');
  const los = t => { const u = raak ? loopt(t, .9, 1.5) : 0, a = raak || weer ? loopt(t, .2, .9) : 0;
    return G(1, R(99, 76, 18, 30, {k: ORANJE}) + R(99, 206, 18, 116, {k: ORANJE}) + kaart(20, 106, 186, 100, x.arg, {k: GEEL, r: '#b7791f', kop: 'argument', d: 2.5}), u ? `rotate(${n1(-3 * u)} 108 322)` : undefined) + G(1, kaart(10, 14, 460, 60, x.st, {k: ZACHT, r: VAK, d: 3, m: 17}), u ? `rotate(${n1(2 * u)} 108 78)` : undefined)
      + (stand ? G(klem(t / .3), kaart(276, 106, 194, 100, x.tegen, {k: BLAUW, r: '#215f9c', kop: 'tegenargument', d: 2.5})) + pijl(274, 150, 274 - (weer ? 26 : 62) * Math.max(.2, a), 150, {r: '#215f9c', d: 5}) : '') + (weer ? pijl(238, 230, 238, 230 - 60 * loopt(t, .9, 1.5), {r: '#b7791f', d: 5}) + (t > 1.5 ? R(228, 126, 12, 48, {k: ORANJE}) : '') : ''); };
  return {vast, los, eind: 3, label: `Standpunt: ${x.st} Argument: ${x.arg} ${stand ? `Tegenargument: ${x.tegen}` : ''} ${weer ? `Weerlegging: ${x.weer} Het argument staat weer stevig.` : raak ? 'Het argument wankelt.' : ''}`, legenda: []};
}

/* ---------- hoe geloofwaardig is de spreker? ---------- */
function bron(B) {
  /* V: true = in orde, false = het probleem, undefined = niet bekend */
  const S = B.S, V = B.vink || (!B.klaar ? null : S.s === 'goed' ? {weet: true, belang: true, zelf: true} : {[S.s]: false}), L1 = regels(S.zegt, 34), h = L1.length * 21 + 20;
  const rij = [['weet', 'Weet de spreker hier veel van?', 'ja', 'nee'], ['belang', 'Is er geen eigen voordeel?', 'klopt', 'wel voordeel'], ['zelf', 'Zegt de spreker steeds hetzelfde?', 'ja', 'nee']];
  const vast = mens({x: 56, y: 166, k: VAK, m: 1.6, arm: [-14, 70]}) + L(8, 166, 472, 166, {d: 3}) + P('M128 62L100 66L128 80Z', {k: '#fff'}) + R(126, 14, 344, Math.max(h, 60), {rx: 12}) + P('M128 64L128 78', {r: '#fff', d: 4}) + L1.map((l, i) => t0(142, 14 + Math.max(h, 60) / 2 + 6 + (i - (L1.length - 1) / 2) * 21, l, {a: 'start', m: 17})).join('')
    + regels(S.wie, 38).map((l, i) => t0(126, 130 + i * 20, l, {a: 'start', k: STIL})).join('')
    + rij.map(([k, t, ja, nee], i) => { const y = 196 + i * 46; return R(8, y - 20, 464, 38, {k: V?.[k] === false ? ZACHT : '#fff', r: V?.[k] === false ? VAK : LIJN}) + t0(48, y + 5, t, {a: 'start'}) + (V?.[k] === undefined ? t0(28, y + 7, V ? '–' : '?', {m: 20, k: V ? STIL : VAK}) : (V[k] ? vink : kruis)(28, y, 1) + t0(460, y + 5, V[k] ? ja : nee, {a: 'end'})); }).join('');
  return {vast, label: `${S.wie} zegt: ${S.zegt} Drie vragen: ${rij.map(([k, t, ja, nee]) => `${t}${V?.[k] === undefined ? '' : ` ${V[k] ? ja : nee}.`}`).join(' ')}`, legenda: []};
}

/* ---------- hetzelfde nieuws in andere woorden ---------- */
const GEZICHT = {neutraal: 'M-12 9H12', boos: 'M-12 13Q0 2 12 13', blij: 'M-12 6Q0 19 12 6'};
function krant(B) {
  const f = B.f, k = B.k, een = k !== 'open' && !B.alle, lijst = een ? [[k, f[k]]] : [['boos', f.boos], ['neutraal', f.neutraal], ['blij', f.blij]];
  const blok = ([soort, t], i) => { const h = een ? 300 : 98, y = 12 + i * 106, L1 = regels(t, een ? 24 : 42), m = een ? 28 : 19, aan = soort === k;
    return R(een ? 30 : 8, y, een ? 420 : 464, h, {k: '#fff', r: aan && !een ? VAK : INKT, d: aan && !een ? 4 : 2, rx: 3}) + (een ? t0(240, y + 30, 'De Buurtkrant', {m: 18, k: STIL}) + L(50, y + 42, 430, y + 42, {r: LIJN}) : '') + L1.map((l, j) => t0(een ? 50 : 22, (een ? y + 82 : y + h / 2 + 7 - (L1.length - 1) * 12) + j * (m + 6), l, {a: 'start', m})).join('')
      + (een ? [0, 1, 2].map(j => R(50, y + 220 + j * 20, [250, 230, 250][j], 8, {k: '#dde3ea', r: false})).join('') + C(380, y + 244, 32, {k: GEEL}) + C(369, y + 236, 3.5, {k: INKT}) + C(391, y + 236, 3.5, {k: INKT}) + P(GEZICHT[soort], {d: 3.5}).replace('<path', `<path transform="translate(380 ${y + 246})"`) + (soort === 'boos' ? L(360, y + 222, 374, y + 228, {d: 3}) + L(400, y + 222, 386, y + 228, {d: 3}) : '') : ''); };
  return {vast: lijst.map(blok).join(''), label: `${een ? 'Een krant met de kop' : 'Drie krantenkoppen over hetzelfde nieuws'}: ${lijst.map(x => x[1]).join('. ')}.`, legenda: []};
}

/* ---------- een zin met een open plek ---------- */
function zin(B) { const L1 = regels(B.z.replace('…', B.w || '_____'), 27), y = 165 - (L1.length - 1) * 18; return {vast: R(14, 40, 452, 250, {k: '#fff', r: VAK, d: 3, rx: 12}) + L1.map((l, i) => t0(240, y + 8 + i * 36, B.w ? l.replace(B.w, `<tspan fill="${VAK}" text-decoration="underline">${B.w}</tspan>`) : l, {m: 26})).join(''), label: `Een zin met een open plek: ${B.z.replace('…', B.w || 'stippen')}`, legenda: []}; }

/* ---------- de prent ---------- */
export const PUNT = [
  [.454, .446, 'Het meisje', 'Zij houdt haar vader met twee handen tegen. Je krijgt medelijden met haar.'],
  [.28, .316, 'De vrouw', 'Zij huilt met haar handen voor haar gezicht. Je wilt dat het stopt.'],
  [.888, .337, 'De deur van het café', 'De man heeft de deur al vast. Je ziet de keuze: naar binnen of naar huis.'],
  [.1, .94, 'De zin onder de prent', 'Ach, vader! Niet meer! Dat is een smeekbede, geen argument met redenen.']
];
function foto(B) {
  const s = 330 / FOTO.h, b = FOTO.b * s, x0 = B.punten ? 8 : (480 - b) / 2, nu = PUNT[B.kies];
  const vast = `<image href="img/${FOTO.src}.webp" x="${n1(x0)}" y="0" width="${n1(b)}" height="330"/>` + (B.punten ? PUNT.map((p, i) => C(x0 + p[0] * b, p[1] * 330, 13, {k: B.kies === i ? ORANJE : '#fff', r: VAK, d: 3}) + t0(x0 + p[0] * b, p[1] * 330 + 5, String(i + 1), {m: 15})).join('') + (nu ? t0(264, 60, nu[2], {a: 'start', m: 18, k: VAK}) + regels(nu[3], 25).map((l, i) => t0(264, 92 + i * 22, l, {a: 'start'})).join('') : regels('Klik op een nummer in de prent.', 24).map((l, i) => t0(264, 92 + i * 22, l, {a: 'start', k: STIL})).join('')) : '');
  return {vast, boven: B.punten ? PUNT.map((p, i) => klikvak('p' + i, n1(x0 + p[0] * b - 20), n1(p[1] * 330 - 20), 40, 40, `${i + 1}: ${p[2]}`, B.kies === i)).join('') : '', label: FOTO.alt, legenda: []};
}

/* ---------- vier vragen aan een betoog (havo/vwo) ---------- */
function eisen(B) {
  const E = [['juist', 'Klopt elk argument?', 'aanvaardbaar'], ['relevant', 'Past elk argument bij het standpunt?', 'relevant'], ['consistent', 'Spreken ze elkaar niet tegen?', 'consistent'], ['toereikend', 'Is het samen genoeg?', 'toereikend']];
  return {vast: E.map(([k, v, n], i) => { const y = 10 + i * 80, aan = B.kies === k; return R(8, y, 464, 66, {k: aan ? ZACHT : '#fff', r: aan ? VAK : LIJN, d: aan ? 4 : 2, rx: 9}) + C(40, y + 33, 17, {k: aan ? VAK : '#eef1f5', r: false}) + t0(40, y + 39, String(i + 1), {k: aan ? '#fff' : INKT, m: 18}) + t0(70, y + 28, v, {a: 'start', m: 17}) + t0(70, y + 51, n, {a: 'start', k: aan ? VAK : STIL}); }).join(''), label: `Vier vragen aan een betoog: ${E.map(e => e[1]).join(' ')}`, legenda: []};
}

const S = {bouw, tekst, gesprek, doel, schema, feit, tegen, bron, kop: krant, zin, foto, eisen};
export const teken = B => S[B.s](B);
