/* Ontdekkers, Opstand en Republiek – alle beelden als svg-tekst. Kaartvlakken: kaartdata.js; schepen en huizen komen uit De tien tijdvakken. */
import {tx, lijn, pijl, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto as fotoBeeld, regels, BRUIN, BLAUW, LICHTBRUIN, LICHTBLAUW, GEEL} from '../labbouw.js';
import land from '../land.js';
import {DING} from '../tijdvakken/dingen.js';
import {LAND, WATER, RIJK, KX, KY} from './kaartdata.js';
import {FOTO} from './fotos.js';
import {REIS, PLEK, stops, plekOp, VER, haalt, RUIL, kopie, KERK, STAD, DIJK, PEIL, ontzet, STEDEN, metOranje, bijJaar, GEWEST, ZAAK, besluit, opbrengst, TIJD} from './kern.js';

const f1 = x => (+x).toFixed(1), ZEE = '#dcebf0', AARDE = '#f6f1e5', KUST = '#a9987d', GRAS = '#b7cf98', WATERK = '#8fbfe0';
const g = (x, y, m, s, extra = '') => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${m})" ${extra}>${s}</g>`;
export const ding = (k, x, y, m = 1) => g(x, y, m, DING[k].s);
const p = (d, k = 'none', b = 1.6, r = INKT) => `<path d="${d}" fill="${k}" stroke="${r}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"/>`;
const c = (x, y, r, k = '#fff', b = 1.6, s = INKT) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${k}" stroke="${s}" stroke-width="${b}"/>`;
const r = (x, y, b, h, k = '#fff', d = 1.6, rx = 0, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(b)}" height="${f1(h)}" rx="${rx}" fill="${k}" stroke="${INKT}" stroke-width="${d}" ${e}/>`;
const rij = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
const klikbaar = (id, naam, inhoud, aan, extra = '') => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}" ${extra}>${inhoud}</g>` : inhoud;
const kaal = s => `<g pointer-events="none">${s}</g>`;
const klemX = (x, m = 60) => Math.max(m, Math.min(480 - m, x));

/* ---------- wereldkaart en reizen ---------- */
const WX = l => (l + 105) * 480 / 260, WY = b => (80 - b) * 2.08 + 34;
const kaartVan = (X, Y, q0) => `<rect width="480" height="330" fill="${ZEE}"/><path d="${land.flat().filter(q => q.some(q0)).map(q => 'M' + q.map(([l, b]) => `${f1(X(l))} ${f1(Y(Math.max(-62, Math.min(83, b))))}`).join('L') + 'Z').join('')}" fill="${AARDE}" stroke="${KUST}" stroke-width=".8"/>`;
const wereld = kaartVan(WX, WY, a => a[1] > -58 && a[0] > -120 && a[0] < 160), punt = ([l, b]) => [WX(l), WY(b)];
/* Voor Barentsz: alleen het noorden, vergroot. */
const NX = l => (l + 25) * 480 / 115, NY = b => (83 - b) * 8.4 + 34, noord = kaartVan(NX, NY, a => a[1] > 44 && a[0] > -60 && a[0] < 120), puntN = ([l, b]) => [NX(l), NY(b)];
function reis(B) {
  const R = REIS[B.id], d = B.d ?? 100, P = plekOp(B.id, d), st = stops(B.id), nu = st.findLast(s => s.bij <= d + .5), N = B.id === 'barentsz', pt = N ? puntN : punt, [x, y] = pt(P.punt);
  const heel = R.route.map(q => lijn(q.map(pt), KUST, 2, 'stroke-dasharray="4 6"')).join(''), af = R.route.map((q, s) => s > P.s ? '' : lijn([...(s < P.s ? q : q.slice(0, P.i)), ...(s === P.s ? [P.punt] : [])].map(pt), BRUIN, 3.5)).join('');
  return {vast: (N ? noord : wereld) + heel + af + `<rect width="480" height="32" fill="#fff"/>` + tx(240, 22, R.naam, 'middle', 16),
    los: t => ding('karveel', x, y - 5 + 1.5 * Math.sin(2 * t), .36),
    boven: st.map((s, i) => [s === nu, s, i]).sort((a, b) => a[0] - b[0]).map(([, s, i]) => { const [a, b] = pt(s.punt), er = s.bij <= d + .5, aan = s === nu; return klikbaar(`s${i}`, `${s.plaats}, ${s.jaar}`, `<circle cx="${f1(a)}" cy="${f1(b)}" r="20" fill="#fff" fill-opacity="0"/>` + c(a, b, aan ? 8 : 6, er ? GEEL : '#fff', 2) + (aan ? tx(a > 300 ? a - 13 : a + 13, b + 9, s.plaats, a > 300 ? 'end' : 'start', 14) : ''), B.klik); }).join(''),
    label: `Wereldkaart met de reis van ${R.wie}. Het schip is bij ${nu.plaats}, ${nu.jaar}.`};
}
function plekken(B) {
  return {vast: wereld, boven: Object.entries(PLEK).map(([k, [n, l, b]], i) => { const [x, y] = punt([l, b]), aan = B.kies === k; return klikbaar(k, `Plek ${i + 1}`, `<circle cx="${f1(x)}" cy="${f1(y)}" r="24" fill="#fff" fill-opacity="0"/>` + c(x, y, 12, aan ? BRUIN : GEEL, 2.2) + tx(x, y + 5, i + 1, 'middle', 14) + (aan ? tx(klemX(x, 80), y + 30, n, 'middle', 14) : ''), B.klik); }).join(''),
    label: `Wereldkaart met zes genummerde plekken. ${Object.values(PLEK).map(([, l, b], i) => `Plek ${i + 1}: ${l < -30 ? 'bij Amerika' : l < 40 ? 'bij Afrika' : 'bij Azië'}, ${b > 60 ? 'hoog in het noorden' : b < -30 ? 'in het zuiden' : 'in het midden'}`).join('; ')}.${B.kies ? ` Gekozen: ${PLEK[B.kies][0]}.` : ''}`};
}

/* ---------- hoe ver is Azië? ---------- */
function ver(B) {
  const am = B.amerika ?? true, H = haalt(B.dagen, B.kaart, am), X = km => 34 + km * 412 / 20000, sx = X(H.km), col = B.kaart === 'columbus', AZ = col ? VER.columbus : VER.echt, op = !H.lukt;
  const eiland = (km, naam, k) => p(`M${f1(X(km) - 18)} 214q4 -26 18 -24q16 -4 18 24Z`, k) + tx(klemX(X(km), 50), 252, naam, 'middle', 14);
  return {vast: `<rect width="480" height="330" fill="#eaf4f8"/><rect y="206" width="480" height="124" fill="${WATERK}"/>` + tx(240, 26, col ? 'Zo dacht Columbus dat het was' : 'Zo is het echt', 'middle', 18) + tx(240, 46, 'Naar het westen, 160 km per dag', 'middle', 13, ZACHT)
    + eiland(0, 'Canarische', '#cdb98a') + tx(50, 268, 'Eilanden', 'middle', 14) + eiland(AZ, 'Azië', '#cdb98a') + (!col && am ? eiland(VER.amerika, 'Amerika', '#a9c08a') : '')
    + lijn([[34, 292], [446, 292]], INKT, 2) + [0, 5000, 10000, 15000, 20000].map(q => lijn([[X(q), 287], [X(q), 297]], INKT, 2) + tx(klemX(X(q), 34), 314, q ? `${q / 1000}.000` : '0 km', 'middle', 13)).join('')
    + tx(240, 84, H.lukt ? `✓ Na ${H.nodig} dagen is er land` : '✗ Eten en water zijn op', 'middle', 17) + regels(240, 106, H.lukt ? (H.doel === VER.amerika && !col ? 'Alleen is het niet Azië, maar Amerika.' : 'Dit is Azië.') : `Het schip is pas ${H.km.toLocaleString('nl-NL')} km ver.`, 52, 'middle', 14, ZACHT) + lijn([[34, 224], [sx, 224]], BRUIN, 4),
    los: t => ding('karveel', Math.max(40, sx - (H.lukt ? 36 : 0)), 216 + 2 * Math.sin(2 * t), .5),
    label: `Doorsnede van de oceaan ten westen van de Canarische Eilanden. ${col ? 'Azië ligt volgens Columbus op 4.500 km.' : `Azië ligt in het echt op ongeveer 20.000 km${am ? ', met Amerika ertussen op 5.800 km' : ''}.`} Met eten voor ${B.dagen} dagen komt het schip ${H.km} km ver. ${op ? 'Dat is te weinig.' : 'Het bereikt land.'}`};
}

/* ---------- uitruil ---------- */
const ICOON = {
  aardappel: p('M-13 -4Q-15 -18 0 -19T14 -6Q10 3 0 2T-13 -4Z', '#c9a266') + c(-4, -10, 1.2, INKT, 0) + c(5, -7, 1.2, INKT, 0) + c(2, -14, 1.2, INKT, 0), mais: p('M0 -26Q9 -18 7 0H-7Q-9 -18 0 -26Z', GEEL) + p('M-6 -14H6M-7 -8H7M-2 -22V0M3 -22V0', 'none', 1) + p('M-7 2Q-16 -6 -12 -16Q-6 -8 -4 2ZM7 2Q16 -6 12 -16Q6 -8 4 2Z', '#6f9a55'),
  tomaat: c(0, -9, 11, '#d2503a') + p('M0 -20L-6 -17M0 -20L6 -17M0 -20V-25', 'none', 2.4, '#4f7440'), cacao: p('M-15 -8Q0 -26 15 -8Q0 8 -15 -8Z', '#8a4a26') + p('M-11 -9Q0 -18 11 -9M-11 -7Q0 2 11 -7', 'none', 1.2),
  paard: `<g transform="translate(-1 0) scale(.55)">${p('M-16 -22L-17 0M-10 -20L-9 0M12 -20L11 0M18 -22L19 0', 'none', 4, '#8b5a33')}${p('M-20 -34Q0 -40 17 -34L26 -50L36 -44L34 -38L27 -38L22 -18Q0 -14 -18 -18Q-23 -26 -20 -34Z', '#8b5a33', 2)}</g>`, tarwe: rij(3, i => p(`M${-8 + 8 * i} 2V-14`, 'none', 2, '#a8842c') + p(`M${-8 + 8 * i} -25q-5 6 0 12q5 -6 0 -12Z`, '#e3bb45', 1)),
  suikerriet: rij(3, i => p(`M${-8 + 8 * i} 2V-20`, 'none', 4, '#8fae5a') + p(`M${-11 + 8 * i} -6h6M${-11 + 8 * i} -13h6`, 'none', 1)) + p('M-8 -20q-6 -6 -10 -2M8 -20q6 -6 10 -2M0 -20V-28', 'none', 2, '#5c8f4e'), pokken: c(0, -11, 11, '#f0c9a4') + [[-5, -14], [3, -16], [5, -9], [-3, -7], [0, -11]].map(q => c(...q, 2, '#c4502f', 0)).join('')
};
export const RS = i => [4 + 119 * (i % 4), 192 + 68 * Math.floor(i / 4)], RUILVAK = {am: [4, 26, 168, 158], oud: [308, 26, 168, 158]};
function ruil(B) {
  const vak = (k, naam, kl) => { const [x, y, b, h] = RUILVAK[k], in_ = RUIL.filter(q => B.leg[q.id] === k); return klikbaar(`vak-${k}`, naam, r(x, y, b, h, kl, 2, 10) + in_.map((q, i) => g(x + 30 + 36 * (i % 4), y + 70 + 52 * Math.floor(i / 4), 1.05, ICOON[q.id])).join('') + tx(x + b / 2, y + 24, naam.split('|')[0], 'middle', 15) + (naam.includes('|') ? tx(x + b / 2, y + h - 12, naam.split('|')[1], 'middle', 13, ZACHT) : ''), B.speel).replace(/aria-label="([^"|]*)\|([^"]*)"/, 'aria-label="$1, $2"'); };
  const los = B.speel ? RUIL.map((q, i) => { if (B.leg[q.id]) return ''; const S = B.sleep?.id === q.id, [x, y] = S ? [B.sleep.x - 57, B.sleep.y - 31] : RS(i), aan = B.kies === q.id; return [S, `<g data-sleep="r-${q.id}" data-klik="r-${q.id}" role="button" tabindex="0" aria-pressed="${aan}" aria-label="${q.naam}">${g(x, y, 1, r(0, 0, 115, 62, '#fff', aan ? 4 : 1.8, 8).replace(INKT, aan ? BRUIN : INKT) + g(57, 38, .95, ICOON[q.id]) + tx(57, 57, q.naam, 'middle', 13))}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') : '';
  const klaar = B.speel && RUIL.every(q => B.leg[q.id]);
  return {vast: `<rect width="480" height="330" fill="${ZEE}"/>`, los: B.speel && !klaar ? null : t => { const q = RUIL.filter(z => B.leg[z.id]); return q.map((z, i) => { const u = (t * .16 + i / q.length) % 1, x = z.van === 'am' ? 180 + 116 * u : 296 - 116 * u; return `<g opacity="${f1(Math.min(1, 6 * u, 6 - 6 * u))}">${g(x, z.van === 'am' ? 94 : 150, .9, ICOON[z.id])}</g>`; }).join(''); },
    boven: vak('am', 'Amerika', '#dfe9cf') + vak('oud', 'Europa, Azië|en Afrika', '#f3e3cf') + kaal(tx(240, 54, 'oceaan', 'middle', 14, ZACHT) + (B.open && !Object.keys(B.leg).length ? '' : pijl(184, 106, 112, 0, '#5c8f4e', 3) + pijl(296, 162, -112, 0, BRUIN, 3)) + (klaar ? tx(240, 240, '✓ Alles ligt goed', 'middle', 20, '#17703f') + regels(240, 268, 'Kijk hoe alles nu de oceaan over gaat.', 60, 'middle', 14) : !B.speel ? regels(240, 226, B.open && !Object.keys(B.leg).length ? 'Wat kwam waarvandaan?' : 'Planten, dieren en ziekten gingen de oceaan over.', 52, 'middle', 15) : '')) + los,
    label: `Links Amerika, rechts Europa, Azië en Afrika, met de oceaan ertussen. ${RUIL.filter(q => B.leg[q.id]).map(q => `${q.naam} kwam uit ${B.leg[q.id] === 'am' ? 'Amerika' : 'Europa, Azië of Afrika'}`).join('; ') || 'Er ligt nog niets in een vak'}.`};
}

/* ---------- drukpers ---------- */
function druk(B) {
  const n = kopie(B.hoe, B.dagen), pers = B.hoe === 'pers', per = pers ? 100 : 1, aantal = Math.floor(n / per), boekje = (x, y) => p(`M${x} ${y}h11v14h-11ZM${x + 3} ${y + 4}h5M${x + 3} ${y + 8}h5`, '#fff', 1.2);
  return {vast: `<rect width="480" height="330" fill="#f7f3ea"/>` + r(0, 292, 480, 38, '#d9c7a4', 0) + tx(312, 34, `${n.toLocaleString('nl-NL')} ${n === 1 ? 'boekje' : 'boekjes'}`, 'middle', 24) + tx(312, 56, pers ? 'één tekening = 100 boekjes' : 'één tekening = 1 boekje', 'middle', 14, ZACHT) + rij(Math.min(72, aantal), i => boekje(174 + 23 * (i % 12), 76 + 24 * Math.floor(i / 12))) + tx(312, 316, `na ${B.dagen} ${B.dagen === 1 ? 'dag' : 'dagen'}`, 'middle', 16),
    los: t => pers ? ding('drukpers', 82, 294, 1.5) + r(60, 222 + 6 * Math.sin(3 * t), 44, 6, '#5b6472') : ding('monnik', 74, 294, 2) + p(`M${92 + 5 * Math.sin(5 * t)} 236l14 -26`, 'none', 3, BRUIN),
    label: `${pers ? 'Een drukpers' : 'Een schrijver die met de hand overschrijft'}. Na ${B.dagen} dagen zijn er ${n} boekjes klaar.`};
}

/* ---------- kerk ---------- */
const HT = '#5a3a20';
const KP = {
  muur: [92, 34, 62, 96, r(94, 36, 58, 92, '#e9c98c', 1.4) + g(123, 122, 1, p('M-14 0Q-14 -40 0 -40T14 0Z', BLAUW) + c(0, -50, 9, '#f0c9a4') + `<circle cy="-50" r="16" fill="none" stroke="#c98a00" stroke-width="3"/>`)],
  altaar: [186, 92, 108, 128, r(200, 96, 80, 66, '#a8733f', 2) + r(207, 102, 66, 54, '#bcd9ee') + p('M240 108V150M226 122H254', 'none', 4, HT) + r(190, 164, 100, 54, '#fff', 2) + p('M190 176H290', 'none', 2, '#c98a00')],
  beeld: [28, 146, 54, 116, r(36, 226, 38, 34, '#cfc8bb', 2) + p('M43 226Q41 176 55 174T67 226Z', '#cfc8bb', 2) + c(55, 164, 9, '#cfc8bb') + `<circle cx="55" cy="164" r="14" fill="none" stroke="#c98a00" stroke-width="2.5"/>`],
  kaars: [90, 212, 60, 62, r(94, 252, 52, 8, '#5b6472') + rij(4, i => r(98 + 12 * i, 232, 6, 20, '#fff', 1.2) + p(`M${101 + 12 * i} 230q-4 -6 0 -12q4 6 0 12Z`, '#f08a2c', 1)) + p('M120 260V272M108 272H132', 'none', 3)],
  reliek: [300, 218, 66, 54, p('M306 240L316 224H352L362 240Z', GEEL, 2) + r(306, 240, 56, 28, GEEL, 2) + c(334, 254, 6, '#fff')],
  preekstoel: [388, 112, 84, 140, r(412, 118, 38, 60, '#8a5a33', 2) + p('M396 124H466L456 112H406Z', '#8a5a33', 2) + p('M402 170H460L452 212H410Z', '#a8733f', 2) + r(425, 212, 12, 38, '#8a5a33', 2) + p('M460 250L444 200', 'none', 5, '#8a5a33')],
  bijbel: [410, 150, 42, 24, p('M414 168Q424 158 431 166Q438 158 448 168V160Q438 150 431 158Q424 150 414 160Z', '#fff', 1.8)],
  doopvont: [172, 236, 54, 58, p('M178 246H220Q218 264 206 266L208 286H190L192 266Q180 264 178 246Z', '#cfc8bb', 2) + `<ellipse cx="199" cy="246" rx="21" ry="5" fill="${WATERK}" stroke="${INKT}" stroke-width="1.6"/>`]
};

function kerk(B) {
  const weg = B.weg || [], raam = (x, k) => p(`M${x} 76V34Q${x + 13} 10 ${x + 26} 34V76Z`, k, 1.8) + p(`M${x + 13} 22V76M${x} 50H${x + 26}`, 'none', 1.2);
  const tafel = weg.includes('altaar') ? r(196, 186, 88, 8, '#a8733f', 2) + p('M204 194V218M276 194V218', 'none', 4, '#a8733f') + c(240, 181, 5, GEEL) : '';
  return {vast: `<rect width="480" height="330" fill="${weg.includes('muur') ? '#fbfaf6' : '#efe3cb'}"/><path d="M0 262H480V330H0Z" fill="#d9d2c4"/>` + rij(9, i => p(`M${60 * i} 330L${120 + 30 * i} 262`, 'none', 1, '#b7ae9d')) + p('M0 262H480', 'none', 2) + g(0, 8, 1, raam(227, '#cfe4f2')) + p('M166 262V60Q240 -40 314 60V262', 'none', 5, '#b7ae9d') + rij(5, i => p(`M${240 + 38 * i} 318v-22h30v22M${240 + 38 * i} 306h30`, 'none', 3, '#8a5a33')) + tafel,
    boven: Object.entries(KP).filter(([k]) => !weg.includes(k)).map(([k, [x, y, b, h, s]]) => klikbaar(k, KERK[k][0], `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="8" fill="${B.kies === k ? GEEL : '#fff'}" fill-opacity="${B.kies === k ? .6 : 0}" stroke="${B.kies === k ? BRUIN : 'none'}" stroke-width="3"/>` + s, B.klik)).join(''),
    label: `Een kerk van binnen. Je ziet: ${Object.keys(KP).filter(k => !weg.includes(k)).map(k => KERK[k][0]).join(', ')}.${weg.length ? ` Weggehaald: ${weg.map(k => KERK[k][0]).join(', ')}.` : ''}`};
}

/* ---------- jouw stad ---------- */
const VLAG = {oranje: ['#f08a2c', '#fff', BLAUW], koning: ['#fff', '#fff', '#fff']};
const vlag = (x, y, wie, m = 1) => g(x, y, m, p('M0 0V-44', 'none', 3) + rij(3, i => `<rect x="0" y="${-44 + 8 * i}" width="34" height="8" fill="${VLAG[wie][i]}"/>`) + r(0, -44, 34, 24, 'none', 1.6) + (wie === 'koning' ? p('M4 -41L30 -23M30 -41L4 -23', 'none', 4, '#b3432f') : ''));
function stad(B) {
  const w = B.water, grond = w ? WATERK : GRAS, tent = (x, y) => p(`M${x - 20} ${y}L${x} ${y - 28}L${x + 20} ${y}Z`, '#e9dcc4', 2) + p(`M${x - 6} ${y}L${x} ${y - 14}L${x + 6} ${y}Z`, INKT, 1);
  return {vast: `<rect width="480" height="330" fill="${B.brand ? '#e8dccb' : '#d8ecf7'}"/><path d="M0 170Q120 150 240 168T480 160V330H0Z" fill="${grond}"/>` + (w ? rij(9, i => p(`M${20 + 52 * i} ${300 - 14 * (i % 3)}q8 -6 16 0t16 0`, 'none', 2, '#fff')) : '') + p('M330 330Q350 270 480 262V330Z', WATERK, 1.6, '#5f93b5')
    + ding('gotisch', 196, 200, 1.05) + ding('trapgevel', 130, 206, .8) + ding('trapgevel', 268, 206, .85) + ding('trapgevel', 246, 210, .7) + ding('stadspoort', 200, 236, 1.75) + vlag(238, 94, B.vlag)
    + (B.brand ? [[128, 146], [262, 140], [200, 110]].map(([x, y]) => p(`M${x} ${y - 34}Q${x - 16} ${y - 12} ${x - 10} ${y}H${x + 10}Q${x + 17} ${y - 12} ${x + 5} ${y - 20}Z`, '#f08a2c', 1.6)).join('') : '')
    + (B.leger ? tent(36, 280) + tent(84, 296) + tent(400, 214) + ding('kanon', 140, 302, .8) + vlag(56, 262, 'koning', .8) : '') + (B.handel ? ding('kogge', 420, 314, .8) + ding('marktkraam', 90, 300, .8) : '')
    + (B.honger ? r(12, 12, 150, 34, '#fff', 1.8, 8) + tx(87, 35, 'Het eten is op', 'middle', 15) : '') + (w ? tent(40, 262) : ''),
    los: t => (B.geuzen || B.blokkade ? ding('karveel', 410, 312 + 2 * Math.sin(2 * t), .8) + vlag(424, 262 + 2 * Math.sin(2 * t), 'oranje', .55) : '') + (B.geuzen ? ding('gildemeester', 60, 300, .9) + ding('jager', 100, 302, .9) + vlag(124, 304, 'oranje', 1) : '') + (w ? ding('karveel', 130 + 8 * Math.sin(t / 2), 300 + 2 * Math.sin(2 * t), .7) + vlag(140 + 8 * Math.sin(t / 2), 256 + 2 * Math.sin(2 * t), 'oranje', .5) : ''),
    label: `Een ommuurde stad met een kerk. Op de toren hangt de vlag van ${B.vlag === 'oranje' ? 'de Opstand' : 'de koning'}. ${[B.geuzen && 'De Geuzen staan voor de poort.', B.leger && 'Buiten staat het leger van de koning met tenten en een kanon.', B.brand && 'De stad brandt.', B.honger && 'Het eten is op.', w && 'Het land staat onder water en er varen schepen.', B.blokkade && 'Een schip van de Geuzen blokkeert de haven.', B.handel && 'Er is weer handel.'].filter(Boolean).join(' ')}`,
    legenda: [['#f08a2c', 'vlag van de Opstand (oranje, wit, blauw)'], ['#b3432f', 'vlag van de koning (rood kruis)']]};
}

/* ---------- Leidens ontzet: doorsnede van links (Rotterdam) naar rechts (Leiden) ---------- */
const LX = [0, 92, 176, 260, 344, 420], BODEM = PEIL.map(d => 176 + d * 1.05);
function leiden(B) {
  const O = ontzet(B.dijken, B.storm), hoog = 1.05, top = i => BODEM[i] - O.water[i] * hoog;
  const vakken = BODEM.map((b, i) => `<rect x="${LX[i]}" y="${b}" width="${LX[i + 1] - LX[i]}" height="${330 - b}" fill="#a3b878"/>` + (O.water[i] ? `<rect x="${LX[i]}" y="${f1(top(i))}" width="${LX[i + 1] - LX[i]}" height="${f1(b - top(i))}" fill="${WATERK}"/>` + tx((LX[i] + LX[i + 1]) / 2 + (i ? 8 : 0), b + 26, `${O.water[i]} cm`, 'middle', 14) : (i < 4 ? g((LX[i] + LX[i + 1]) / 2, b, .5, DING.akker.s) : ''))).join('');
  const dijk = DIJK.map(([n], i) => { const x = LX[i + 1], open = B.dijken[i], y = Math.max(BODEM[i], BODEM[i + 1]) - 10; return klikbaar(`d${i}`, `Dijk ${i + 1}, ${n}, ${open ? 'doorgestoken' : 'nog dicht'}`, `<rect x="${x - 24}" y="96" width="48" height="190" fill="#fff" fill-opacity="0"/>` + (open ? p(`M${x - 20} ${y + 12}L${x - 13} ${y - 8}L${x - 8} ${y + 12}ZM${x + 20} ${y + 12}L${x + 13} ${y - 8}L${x + 8} ${y + 12}Z`, '#8a6a48', 1.6) : p(`M${x - 20} ${y + 12}L${x - 7} 128H${x + 7}L${x + 20} ${y + 12}Z`, '#8a6a48', 2)) + c(x, 112, 12, open ? '#fff' : GEEL) + tx(x, 117, open ? '✓' : i + 1, 'middle', 15), B.klik); }).join('');
  return {vast: `<rect width="480" height="330" fill="${B.storm ? '#c3cfd8' : '#d8ecf7'}"/>` + vakken + `<rect x="420" y="${BODEM[4]}" width="60" height="120" fill="#a3b878"/>` + ding('gotisch', 452, 214, .72) + tx(446, 128, 'Leiden', 'middle', 14) + tx(10, 24, B.storm ? 'storm uit het zuidwesten' : 'rustig weer', 'start', 15) + tx(10, 44, 'Een schip heeft 60 cm water nodig', 'start', 13.5, ZACHT) + tx(470, 24, O.gelukt ? '✓ Leiden is vrij!' : '', 'end', 17, '#17703f') + (O.gelukt ? '' : p('M392 213L404 191L416 213Z', '#e9dcc4', 2) + vlag(396, 200, 'koning', .5)),
    los: t => (B.storm ? rij(5, i => { const x = (t * 90 + 110 * i) % 560 - 60; return p(`M${f1(x)} ${64 + 9 * i}h34q8 0 6 -7`, 'none', 2, '#5b6472'); }) : '') + ding('karveel', (LX[O.schip] + LX[O.schip + 1]) / 2, top(O.schip) + 5 + 1.5 * Math.sin(2 * t), .5),
    boven: dijk,
    label: `Doorsnede van het land tussen Rotterdam en Leiden, met vier dijken. ${DIJK.map(([n], i) => `Dijk ${i + 1} (${n}) is ${B.dijken[i] ? 'doorgestoken' : 'dicht'}`).join('; ')}. ${B.storm ? 'Het stormt.' : 'Het is rustig weer.'} Het schip ligt in stuk ${O.schip + 1} van de vijf. ${O.gelukt ? 'Het is bij Leiden.' : 'Het kan niet verder.'}`};
}

/* ---------- kaart van de Opstand ---------- */
function kaart(B) {
  const j = B.jaar, J = bijJaar(j), vrede = j >= 1648, D = {l: [-11, 5, 'end'], r: [11, 5, 'start'], b: [11, 0, 'start'], o: [11, 10, 'start']};
  return {vast: `<rect width="480" height="330" fill="${ZEE}"/><defs><clipPath id="oprland"><path d="${LAND}"/></clipPath></defs><path d="${LAND}" fill="${AARDE}" stroke="${KUST}" stroke-width="1"/>` + (vrede ? `<g clip-path="url(#oprland)" opacity=".75"><path d="${RIJK.republiek}" fill="${LICHTBRUIN}"/><path d="${RIJK.spaans}" fill="${LICHTBLAUW}"/></g>` : '') + `<path d="${WATER}" fill="${ZEE}" stroke="${KUST}" stroke-width=".8"/>` + (B.kaal ? '' : r(6, 6, 140, 50, '#fff', 1.8, 8) + tx(76, 28, j, 'middle', 20) + tx(76, 47, B.open || J[1].length > 17 ? '' : J[1], 'middle', 13, ZACHT)) + (vrede ? tx(300, 135, 'Republiek', 'middle', 16, BRUIN) + tx(128, 292, 'Spaanse', 'middle', 13.5, '#1f4f82') + tx(128, 308, 'Nederlanden', 'middle', 13.5, '#1f4f82') : ''),
    boven: Object.entries(STEDEN).map(([k, [n, l, b, , , kant]]) => { const x = KX(l), y = KY(b), O = metOranje(k, j), aan = B.kies === k, [dx, dy, a] = D[kant]; return klikbaar(k, B.kaal ? `Stad op de kaart, ${O ? 'bij de Opstand' : 'bij de koning'}` : `${n}, ${O ? 'bij de Opstand' : 'bij de koning'}`, `<circle cx="${f1(x)}" cy="${f1(y)}" r="13" fill="#fff" fill-opacity="0"/>` + (aan ? c(x, y, 12, GEEL, 2) : '') + (O ? c(x, y, 7, '#f08a2c', 2) : r(x - 6, y - 6, 12, 12, BLAUW, 2)) + (B.kaal && !aan ? '' : tx(x + dx, y + dy, n, a, 12.5)), B.klik); }).join(''),
    label: `Kaart van de Nederlanden in ${j}${B.kaal || B.open ? '' : `: ${J[1]}`}. ${B.kaal ? 'Steden staan er zonder naam op.' : `Bij de Opstand: ${Object.keys(STEDEN).filter(k => metOranje(k, j)).map(k => STEDEN[k][0]).join(', ') || 'nog geen stad'}. De andere steden horen bij de koning.`}${B.kies ? ` Gekozen: ${STEDEN[B.kies][0]}.` : ''}`,
    legenda: [['#f08a2c', 'rondje: bij de Opstand'], [BLAUW, 'vierkant: bij de koning']]};
}

/* ---------- stemmen in de Staten-Generaal, of één vorst ---------- */
function stem(B) {
  const n = B.voor.filter(Boolean).length, ja = besluit(B.zaak, B.voor);
  if (B.land === 'vorst') return {vast: `<rect width="480" height="330" fill="#f7f3ea"/>` + r(0, 268, 480, 62, '#d9c7a4', 0) + tx(240, 30, `Frankrijk: ${ZAAK[B.zaak][0].toLowerCase()}`, 'middle', 17) + r(196, 118, 88, 152, '#b3432f', 2, 10) + ding('pruik', 240, 262, 2) + p('M224 132l4 -20 12 12 12 -12 4 20Z', GEEL, 2) + [70, 126, 354, 410].map(x => ding('pruik', x, 290, 1.1)).join(''),
    boven: klikbaar('vorst', `De koning, ${B.ja ? 'zegt ja' : 'zegt nee'}`, `<rect x="180" y="96" width="120" height="180" fill="#fff" fill-opacity="0"/>` + r(296, 92, 130, 44, '#fff', 2, 10) + tx(361, 120, B.ja ? 'Ja, ik wil het!' : 'Nee, nooit!', 'middle', 16), B.klik) + kaal(tx(240, 316, B.ja ? '✓ Het gaat door. Eén ja is genoeg.' : '✗ Het gaat niet door. Eén nee is genoeg.', 'middle', 17)), label: `Koning Lodewijk XIV op zijn troon. Hij zegt ${B.ja ? 'ja. Het gaat door' : 'nee. Het gaat niet door'}. Hij hoeft niemand te vragen.`};
  return {vast: `<rect width="480" height="330" fill="#f7f3ea"/>` + tx(240, 24, `De Republiek: ${ZAAK[B.zaak][0].toLowerCase()}`, 'middle', 17) + r(20, 176, 440, 20, '#5c8f4e', 2, 6),
    boven: GEWEST.map(([naam, deel], i) => { const x = 36 + 68 * i, v = B.voor[i]; return klikbaar(`g${i}`, `${naam}, stemt ${v ? 'voor' : 'tegen'}`, `<rect x="${x - 33}" y="38" width="66" height="232" fill="#fff" fill-opacity="0"/>` + ding('regent', x, 176, 1.15) + r(x - 31, 44, 62, 36, v ? '#dff0e3' : '#fbe3e0', 2, 8) + tx(x, 68, v ? '✓ voor' : '✗ tegen', 'middle', 13) + `<rect x="${x - 14}" y="${f1(258 - deel * .9)}" width="28" height="${f1(deel * .9)}" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="1.6"/>` + tx(x, deel > 30 ? 236 : 253 - deel * .9, `${deel}%`, 'middle', 13) + tx(x, 275, naam, 'middle', naam.length > 9 ? 11.5 : 12.5), B.klik); }).join('') + kaal(tx(240, 294, 'Blok: zoveel van de kosten betaalt het gewest', 'middle', 12.5, ZACHT) + tx(240, 318, B.geheim ? `${n} van de 7 zijn voor` : ja ? `✓ ${n} van de 7 voor: het gaat door` : `✗ ${n} van de 7 voor: het gaat niet door`, 'middle', 17)),
    label: `Zeven afgevaardigden aan een tafel. ${GEWEST.map(([naam, d], i) => `${naam} is ${B.voor[i] ? 'voor' : 'tegen'} en betaalt ${d}%`).join('; ')}.${B.geheim ? '' : ` Het voorstel gaat ${ja ? 'door' : 'niet door'}.`}`};
}

/* ---------- delen in schepen ---------- */
function voc(B) {
  const U = B.uit, n = B.n, deel = 1000 / n;
  return {vast: `<rect width="480" height="330" fill="#d8ecf7"/><rect y="86" width="480" height="196" fill="${WATERK}"/>` + tx(240, 28, n === 1 ? 'Al je geld in één schip' : `Je geld verdeeld over ${n} schepen`, 'middle', 18) + tx(240, 52, `In elk schip: ${deel} gulden`, 'middle', 15, ZACHT) + tx(240, 312, U ? `Je krijgt ${opbrengst(U).toLocaleString('nl-NL')} gulden terug` : 'Druk op: Laat de schepen uitvaren', 'middle', 18),
    los: t => rij(10, i => { const x = 50 + 95 * (i % 5), y = 170 + 92 * Math.floor(i / 5), mee = i < n, weg = mee && U && U[i] === false; return weg ? p(`M${x - 22} ${y - 8}l12 -22M${x + 4} ${y - 6}l-3 -26`, 'none', 4, '#a8733f') + p(`M${x - 34} ${y - 4}q8 -6 16 0t16 0t16 0`, 'none', 2, '#fff') + tx(x, y + 16, '✗ vergaan', 'middle', 13) : `<g opacity="${mee ? 1 : .22}">${ding('vocschip', x, y + (mee ? 1.5 * Math.sin(2 * t + i) : 0), .62)}</g>` + (mee && U ? tx(x, y + 16, '✓ terug', 'middle', 13) : ''); }),
    label: `Tien schepen op zee. Jij hebt geld in ${n} ${n === 1 ? 'schip' : 'schepen'}. ${U ? `${U.filter(x => x === true).length} daarvan komen terug en ${U.filter(x => x === false).length} vergaan. Je krijgt ${opbrengst(U)} gulden.` : 'Ze zijn nog niet vertrokken.'}`};
}

/* ---------- bron met aanklikbare plekken ---------- */
function foto(B) {
  const F = FOTO[B.f], s = Math.min(468 / F.breed, 296 / F.hoog), b = F.breed * s, h = F.hoog * s, X = (480 - b) / 2, Y = 4 + (296 - h) / 2, U = fotoBeeld(F);
  const st = F.plek.map(([k, x, y, n], i) => { const a = X + x * b, q = Y + y * h, aan = B.kies === k; return !B.klik && !aan ? '' : klikbaar(k, B.vrij || aan ? n : `Punt ${i + 1} in het beeld`, `<circle cx="${f1(a)}" cy="${f1(q)}" r="22" fill="#fff" fill-opacity="0"/><circle cx="${f1(a)}" cy="${f1(q)}" r="${aan ? 21 : 13}" fill="${aan ? 'none' : GEEL}" fill-opacity=".88" stroke="${aan ? GEEL : INKT}" stroke-width="${aan ? 5 : 2}"/>` + (aan ? `<circle cx="${f1(a)}" cy="${f1(q)}" r="24.5" fill="none" stroke="${INKT}" stroke-width="2"/>` : tx(a, q + 5, i + 1, 'middle', 14)), B.klik); }).join('');
  return {vast: U.vast, boven: st, label: U.label + (B.kies ? `. Gekozen: ${F.plek.find(q => q[0] === B.kies)[3]}` : '')};
}

/* ---------- tijdlijn ---------- */
export const SLOT = i => [4 + 119 * (i % 4), 26 + 74 * Math.floor(i / 4)], KAARTJE = i => [4 + 119 * (i % 4), 196 + 66 * Math.floor(i / 4)];
function lijnBeeld(B) {
  const kaartje = (n, x, y, aan, vast) => g(x, y, 1, r(0, 0, 115, 60, vast ? '#f3dfcf' : '#fff', aan ? 4 : 1.8, 8).replace(INKT, aan ? BRUIN : INKT) + (vast ? tx(57, 17, TIJD[n][0], 'middle', 15, BRUIN) + regels(57, 35, TIJD[n][1].replace('Beelden-storm', 'Beeldenstorm'), 17, 'middle', 12.5, INKT, 15) : regels(57, TIJD[n][1].length > 15 ? 27 : 35, TIJD[n][1].replace('Beelden-storm', 'Beeldenstorm'), 15, 'middle', 13.5, INKT, 17)));
  const slots = B.leg.map((n, i) => { const [x, y] = SLOT(i); return n !== null ? kaartje(n, x, y, false, true) : klikbaar(`plek${i}`, `Plek ${i + 1}, leeg`, r(x, y, 115, 60, '#eef1f5', 1.8, 8, 'stroke-dasharray="6 5"') + tx(x + 57, y + 37, i + 1, 'middle', 20, ZACHT), true); }).join('');
  const los = B.stapel.map((n, i) => { if (B.leg.includes(n)) return ''; const S = B.sleep?.n === n, [x, y] = S ? [B.sleep.x - 57, B.sleep.y - 30] : KAARTJE(i); return [S, `<g data-sleep="k${n}" data-klik="k${n}" role="button" tabindex="0" aria-pressed="${B.kies === n}" aria-label="${TIJD[n][1].replace('Beelden-storm', 'Beeldenstorm')}">${kaartje(n, x, y, B.kies === n, false)}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  const klaar = B.leg.every(n => n !== null);
  return {vast: tx(6, 18, 'vroeger', 'start', 13, ZACHT) + tx(474, 18, 'later', 'end', 13, ZACHT) + (klaar ? tx(240, 246, '✓ De tijdlijn is klaar!', 'middle', 22, '#17703f') : tx(240, 187, 'Leg de kaartjes op hun plek', 'middle', 13.5, ZACHT)), boven: slots + los, label: `Acht plekken op een tijdlijn. ${B.leg.filter(n => n !== null).length} kaartjes liggen goed.`};
}
/** Een strook met losse gebeurtenissen, op volgorde of nog door elkaar. */
function strook(B) {
  const R = B.geheim ? [...B.rij].sort((a, b) => a[1].localeCompare(b[1])) : B.rij, h = 290 / R.length;
  return {vast: tx(240, 22, B.geheim ? 'Wat was eerst?' : 'Zo is het gegaan', 'middle', 17) + (B.geheim ? '' : lijn([[70, 44], [70, 316]], BRUIN, 4)) + R.map(([j, t], i) => { const y = 38 + h * i; return (B.geheim ? '' : c(70, y + h / 2 - 4, 7, GEEL, 2)) + r(B.geheim ? 60 : 96, y, 360, h - 10, B.geheim ? '#fff' : '#f3dfcf', 1.8, 8) + tx(B.geheim ? 240 : 276, y + h / 2, (B.geheim ? '' : `${j}: `) + t, 'middle', 15); }).join(''),
    label: B.geheim ? `Kaartjes door elkaar: ${R.map(x => x[1]).join('; ')}.` : `Tijdlijn: ${R.map(([j, t]) => `${j} ${t}`).join('; ')}.`};
}

const SCENE = {reis, plekken, ver, ruil, druk, kerk, stad, leiden, kaart, stem, voc, foto, lijn: lijnBeeld, strook};
export const teken = B => SCENE[B.scene](B);
