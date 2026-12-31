/* Slavernij en kolonisatie – beelden: wereldkaart met jaren, routes, aantallen, plantage, bronnen met plekken, mensen, tijdbalk, afschaffing en sporen van nu.
   Op de plantage tekenen we geen mensen: de tekening laat de plek zien, de tekst vertelt over de mensen. */
import {tx, lijn, pijl, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto, regels, BRUIN, BLAUW, LICHTBRUIN, GEEL} from '../labbouw.js';
import land from '../land.js';
import {FOTO} from './fotos.js';
import {KOL, actief, ROUTE, AANTAL, rond, PLANT, BRON, MENS, VORM, KAART, AFSCHAF, SPOOR, WOORD} from './kern.js';

const f1 = x => (+x).toFixed(1), GROEN = '#17703f', ZEE = '#dcebf0', PAPIER = '#f6f1e5';
const klikbaar = (id, naam, inhoud, aan, extra = '') => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}" ${extra}>${inhoud}</g>` : inhoud;
const pad = (d, vul = 'none', b = 1.6, r = INKT, e = '') => `<path d="${d}" fill="${vul}" stroke="${r}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const doos = (x, y, b, h, vul = '#fff', d = 1.6, rx = 3, r = INKT) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${rx}" fill="${vul}" stroke="${r}" stroke-width="${d}"/>`;
const kader = (x, y, b, h, aan) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="9" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .45 : 0}" stroke="${aan ? BRUIN : 'none'}" stroke-width="3.5"/>`;

/* ---------- wereldkaart van 100 graden west tot 150 graden oost ---------- */
const WX = l => (l + 100) * 1.92, WY = b => 42 + (66 - b) * 2.42;
const VORMEN = land.flat().filter(q => q.some(p => p[1] > -52 && p[0] > -105 && p[0] < 155)).map(q => 'M' + q.map(([l, b]) => `${f1(WX(l))} ${f1(WY(b))}`).join('L') + 'Z').join('');
const wereld = `<rect width="480" height="330" fill="${ZEE}"/><svg x="0" y="42" width="480" height="288" viewBox="0 42 480 288"><path d="${VORMEN}" fill="${PAPIER}" stroke="#a9987d" stroke-width=".8"/></svg><rect width="480" height="42" fill="#fff"/>`;
const stip = (l, b, t, a = 'middle', dx = 0, dy = -9) => `<circle cx="${f1(WX(l))}" cy="${f1(WY(b))}" r="4.5" fill="${BLAUW}" stroke="#fff" stroke-width="1.4"/>` + tx(WX(l) + dx, WY(b) + dy, t, a, 13, BLAUW);
const PLEK = {nn: ['start', 15, 5], car: ['start', 15, -4], sur: ['start', 15, 5], bra: ['start', 15, 5], elm: ['start', 14, -2], kaap: ['middle', 0, 28], cey: ['middle', 0, 28], jav: ['middle', -4, 28], ban: ['middle', -2, -16], des: ['middle', -8, -16]};
function kolonie(B) {
  const zicht = KOL.filter(k => k.van <= B.jaar), nu = zicht.filter(k => actief(k, B.jaar));
  const punt = k => { const x = WX(k.l), y = WY(k.b), a = actief(k, B.jaar), aan = B.kies === k.id, [an, dx, dy] = PLEK[k.id];
    return klikbaar(k.id, B.kaal ? `punt op ${k.streek}` : `${k.naam}${a ? '' : ', voorbij'}`, `<circle cx="${f1(x)}" cy="${f1(y)}" r="17" fill="#fff" fill-opacity="0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${aan ? 12 : 9}" fill="${a ? (k.post ? '#fff' : aan ? BRUIN : GEEL) : '#e3e2df'}" stroke="${a ? (k.post ? BLAUW : INKT) : '#8b95a5'}" stroke-width="${k.post && a ? 3.5 : 2.2}" ${a ? '' : 'stroke-dasharray="3 3"'}/>` + (B.kaal || !a && !aan ? '' : tx(x + dx, y + dy, k.naam, an, 13.5, aan ? BRUIN : INKT)), B.klik); };
  return {vast: wereld + tx(240, 28, B.kaal ? 'Klik de goede plek aan' : `Nederlandse gebieden in ${B.jaar}`, 'middle', 17) + stip(5, 52, 'Nederland'), boven: zicht.map(punt).join(''),
    label: `Wereldkaart in ${B.jaar}. ${B.kaal ? `Punten op: ${zicht.map(k => k.streek).join(', ')}.` : `Nederlandse gebieden: ${nu.map(k => k.naam).join(', ') || 'nog geen'}.`}`,
    legenda: B.kaal ? [] : [[GEEL, 'kolonie of bezet gebied'], ['#2f6db0', 'handelspost'], ['#c9ced6', 'niet meer Nederlands']]};
}
function route(B) {
  const P = {r1: [[2, 49], [-14, 35], [-20, 18], [-9, 5]], r2: [[-3, 2], [-20, -2], [-38, 4], [-53, 7]], r3: [[-55, 11], [-48, 30], [-28, 43], [-6, 49]]}, MID = {r1: [-19, 22], r2: [-27, 0], r3: [-42, 35], r4: [92, -14]};
  const boog = (id, p) => { const q = p.map(([l, b]) => [WX(l), WY(b)]), aan = B.kies === id, k = aan ? BRUIN : INKT, [a, b] = q.slice(-2);
    return `<path d="M${q.map(s => s.map(f1).join(' ')).join('L')}" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="26"/>` + lijn(q.slice(0, -1), k, aan ? 6 : 4) + pijl(...a, b[0] - a[0], b[1] - a[1], k, aan ? 6 : 4); };
  const nr = (id, n) => { const [l, b] = MID[id], x = WX(l), y = WY(b); return `<circle cx="${f1(x)}" cy="${f1(y)}" r="13" fill="${B.kies === id ? BRUIN : GEEL}" stroke="${INKT}" stroke-width="2"/>` + `<text x="${f1(x)}" y="${f1(y + 5.5)}" font-size="16" font-weight="700" text-anchor="middle" fill="${B.kies === id ? '#fff' : INKT}">${n}</text>`; };
  const azie = boog('r4', [[76, 9], [90, 0], [102, -5]]) + boog('r4', [[50, -17], [78, -14], [102, -8]]) + boog('r4', [[119, -8], [114, -5], [110, -5]]);
  return {vast: wereld + tx(240, 28, 'Klik een pijl aan', 'middle', 17) + stip(5, 52, 'Nederland') + stip(-1, 6, 'Elmina', 'start', 9, 5) + stip(-56, 4, 'Suriname', 'middle', -2, 21) + stip(107, -6, 'Batavia', 'middle', 6, 24),
    boven: ROUTE.map((q, i) => klikbaar(q.id, `Pijl ${i + 1}: ${q.naam}`, (q.id === 'r4' ? azie : boog(q.id, P[q.id])) + nr(q.id, i + 1), B.klik)).join(''),
    label: `Wereldkaart met vier genummerde routes. ${ROUTE.map((q, i) => `${i + 1}: ${q.naam}`).join('; ')}.${B.kies ? ` Gekozen: ${ROUTE.find(q => q.id === B.kies).naam}.` : ''}`};
}

/* ---------- aantallen per 25 jaar ---------- */
function aantal(B) {
  const top = B.nl ? 150000 : 2100000, H = 196, y0 = 278, W = 28.6, X = i => 46 + W * i, h = n => H * n / top, stappen = B.nl ? [50000, 100000, 150000] : [500000, 1000000, 1500000, 2000000], s = AANTAL[B.i];
  const raster = stappen.map(n => `<path d="M42 ${f1(y0 - h(n))}H476" stroke="#d9dee6" stroke-width="1.4"/>` + tx(40, y0 - h(n) + 5, B.nl ? n / 1000 : `${n / 1e6}`.replace('.', ','), 'end', 13, ZACHT)).join('');
  const staaf = ([j, a, nl], i) => { const n = B.nl ? nl : a, aan = i === B.i; return klikbaar(`a${i}`, `${j} tot en met ${j + 24}`, `<rect x="${f1(X(i))}" y="${y0 - H - 8}" width="${W}" height="${H + 26}" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .35 : 0}"/><rect x="${f1(X(i) + 4)}" y="${f1(y0 - h(n))}" width="${f1(W - 8)}" height="${f1(h(n))}" fill="${B.nl ? BLAUW : LICHTBRUIN}" stroke="${INKT}" stroke-width="${aan ? 2.6 : 1.1}"/>` + (B.nl ? '' : `<rect x="${f1(X(i) + 4)}" y="${f1(y0 - h(nl))}" width="${f1(W - 8)}" height="${f1(h(nl))}" fill="${BLAUW}"/>`), B.klik); };
  return {vast: tx(240, 20, `${s[0]} – ${s[0] + 24}: ${rond(B.nl ? s[2] : s[1])} mensen`.replace('minder dan duizend mensen', s[2] || !B.nl ? 'enkele honderden mensen' : 'geen gegevens'), 'middle', 17) + tx(240, 42, B.nl ? 'aan boord van Nederlandse schepen, in duizenden' : 'aan boord gedwongen, alle landen samen, in miljoenen', 'middle', 13.5, ZACHT) + raster,
    boven: AANTAL.map(staaf).join('') + `<path d="M42 ${y0}H476" stroke="${INKT}" stroke-width="2"/>` + [0, 4, 8, 12].map(i => tx(X(i) + 2, y0 + 18, AANTAL[i][0], 'start', 13)).join('') + tx(240, 320, 'Achter elk getal staan mensen met een naam en een familie.', 'middle', 13.5, ZACHT),
    label: `Staafdiagram per 25 jaar van 1501 tot 1875. Gekozen: ${s[0]} tot en met ${s[0] + 24}, ongeveer ${rond(s[1])} mensen in totaal, op Nederlandse schepen ongeveer ${s[2] ? rond(s[2]) : 'nul'}.`, legenda: B.nl ? [['#2f6db0', 'Nederlandse schepen']] : [[LICHTBRUIN, 'alle landen'], ['#2f6db0', 'waarvan Nederlandse schepen']]};
}

/* ---------- plantage: [x, y, breed, hoog] van het klikvlak en de tekening ---------- */
const hut = (x, y, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})">` + doos(-15, -16, 30, 16, '#c9a57a', 1.4, 0) + pad('M-20 -15L0 -33L20 -15Z', '#a98a55', 1.4) + doos(-4, -11, 8, 11, '#5a432c', 1, 0) + '</g>';
const palm = (x, y, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})">` + pad('M0 0Q3 -18 0 -34', 'none', 4, '#7a5a35') + [[-20, -30], [20, -30], [-14, -46], [14, -46], [0, -52]].map(([a, b]) => pad(`M0 -34Q${a / 2} ${b - 6} ${a} ${b}`, 'none', 4, '#4f7440')).join('') + '</g>';
const boom = (x, y, r) => pad(`M${x} ${y + r + 12}V${y}`, 'none', 5, '#6b4a2b') + `<circle cx="${x}" cy="${y}" r="${r}" fill="${r > 20 ? '#4f7d49' : '#5f9156'}" stroke="#35592f" stroke-width="1.4"/>`;
const TERREIN = {
  bos: [4, 4, 472, 70, () => Array.from({length: 14}, (_, i) => boom(18 + 34 * i, 32 + 12 * (i % 2), 18 + 5 * (i % 3))).join('')],
  veld: [6, 84, 158, 108, () => doos(12, 90, 146, 96, '#cfe0a0', 1.6, 4) + Array.from({length: 27}, (_, i) => { const x = 24 + 15.4 * (i % 9), y = 118 + 30 * Math.floor(i / 9); return pad(`M${f1(x)} ${y}V${y - 20}M${f1(x)} ${y - 12}l-6 -8M${f1(x)} ${y - 14}l6 -8`, 'none', 2, '#5f8a2f'); }).join('')],
  kost: [172, 84, 100, 74, () => [[178, 92], [224, 92], [178, 126], [224, 126]].map(([x, y], i) => doos(x, y, 42, 26, '#b98f5e', 1.3, 3) + Array.from({length: 6}, (_, k) => `<circle cx="${x + 8 + 13 * (k % 3)}" cy="${y + 8 + 11 * Math.floor(k / 3)}" r="${i % 2 ? 3.4 : 4.4}" fill="${['#5f9156', '#7fae4e', '#5f9156', '#d98f3a'][i]}"/>`).join('')).join('')],
  dorp: [280, 84, 194, 80, () => [[302, 122], [346, 122], [390, 122], [434, 122], [324, 158], [368, 158], [412, 158], [452, 158]].map(([x, y]) => hut(x, y, .86)).join('')],
  molen: [6, 200, 116, 76, () => doos(20, 226, 66, 44, '#e9d9bd', 1.6, 0) + pad('M12 228L53 204L94 228Z', '#a8553a') + `<circle cx="96" cy="254" r="20" fill="#d7b98c" stroke="${INKT}" stroke-width="1.8"/>` + pad('M96 234V274M76 254H116M82 240L110 268M110 240L82 268', 'none', 2) + doos(40, 240, 10, 24, '#8b95a5', 1.3, 2) + doos(52, 240, 10, 24, '#8b95a5', 1.3, 2)],
  kook: [128, 176, 92, 100, () => doos(140, 230, 68, 40, '#d9b9a0', 1.6, 0) + pad('M134 232L174 212L214 232Z', '#a8553a') + doos(184, 194, 13, 30, '#a8553a', 1.6, 0) + pad('M190 190q-9 -7 0 -12', 'none', 4, '#aab3c0') + [152, 170].map(x => pad(`M${x - 7} 250h14q0 12 -7 12t-7 -12Z`, '#4a5568', 1.3) + `<path d="M${x - 4} 269l4 -7 4 7Z" fill="#e2602c"/>`).join('')],
  huis: [232, 170, 148, 106, () => doos(248, 206, 116, 64, '#c97f5c', 1.8, 0) + pad('M240 208L262 182H350L372 208Z', '#7d4a36', 1.8) + [258, 282, 320, 344].map(x => doos(x, 214, 13, 17, '#fff', 1.4, 0) + doos(x, 242, 13, 17, '#fff', 1.4, 0)).join('') + doos(299, 240, 16, 30, '#5a432c', 1.4, 0) + doos(320, 172, 12, 18, '#a8553a', 1.4, 0)],
  rivier: [4, 282, 472, 46, () => `<rect x="0" y="284" width="480" height="46" fill="#9cc6de"/>` + pad('M20 300h30M90 316h34M330 318h30M430 298h26', 'none', 2.2, '#fff') + pad('M180 302Q230 326 282 302L272 316Q230 324 190 316Z', '#7a5a35') + [212, 232, 252].map(x => doos(x - 8, 296, 15, 14, '#b98a52', 1.3, 3)).join('')]
};
function plantage(B) {
  const P = Object.entries(TERREIN).map(([id, [x, y, b, h, s]]) => klikbaar(id, PLANT[id][0], (id === 'rivier' ? s() : '') + kader(x, y, b, h, B.kies === id) + (id === 'rivier' ? '' : s()), B.klik)).join('');
  return {vast: `<rect width="480" height="330" fill="#cfe0b4"/><path d="M220 282V176H300V160M0 78H480" fill="none" stroke="#e8d9b5" stroke-width="9"/><rect width="480" height="62" fill="#9dbd84"/>`, boven: P + `<g pointer-events="none">${palm(396, 274, 1.1)}${palm(450, 272, 1.25)}${palm(420, 220, .8)}</g>`,
    label: `Tekening van een suikerplantage in Suriname. Je kunt aanklikken: ${Object.values(PLANT).map(q => q[0].toLowerCase()).join(', ')}.${B.kies ? ` Gekozen: ${PLANT[B.kies][0].toLowerCase()}.` : ''}`};
}

/* ---------- echte bronnen met genummerde plekken ---------- */
function bron(B) {
  const F = FOTO[B.f], T = foto(F), s = Math.min(468 / F.breed, 296 / F.hoog), x0 = (480 - F.breed * s) / 2, y0 = 4 + (296 - F.hoog * s) / 2;
  if (!B.klik) return T;
  return {...T, label: `${T.label}. Er staan ${BRON[B.f].punten.length} genummerde plekken in.`, boven: BRON[B.f].punten.map(([x, y, kop], i) => { const X = x0 + x * F.breed * s, Y = y0 + y * F.hoog * s, aan = B.kies === `p${i}`;
    return klikbaar(`p${i}`, `Plek ${i + 1}: ${kop}`, `<circle cx="${f1(X)}" cy="${f1(Y)}" r="22" fill="#fff" fill-opacity="0"/><circle cx="${f1(X)}" cy="${f1(Y)}" r="${aan ? 16 : 13}" fill="${aan ? BRUIN : GEEL}" stroke="#fff" stroke-width="2.5"/><text x="${f1(X)}" y="${f1(Y + 5.5)}" font-size="16" font-weight="700" text-anchor="middle" fill="${aan ? '#fff' : INKT}">${i + 1}</text>`, true); }).join('')};
}

/* ---------- mensen: acht kaarten met een teken bij hun verhaal ---------- */
const uitsnede = (F, x, y, b, h, licht = 1) => `<svg x="-32" y="-34" width="64" height="68" viewBox="${x} ${y} ${b} ${h}" preserveAspectRatio="xMidYMid slice"><image style="filter:brightness(${licht})" href="${F.bestand}" width="${F.breed}" height="${F.hoog}"/></svg><rect x="-32" y="-34" width="64" height="68" fill="none" stroke="${INKT}" stroke-width="1.4"/>`;
const TEKEN = {
  surapati: () => uitsnede(FOTO.cnoll, 705, 212, 116, 123, 1.8), toussaint: () => uitsnede(FOTO.toussaint, 195, 215, 300, 319),
  mingo: () => pad('M-34 22Q0 8 34 22', 'none', 7, '#d9b98a') + pad('M-28 2Q0 14 28 2Q18 -4 14 -4L10 -24Q0 -30 -10 -24L-14 -4Q-20 -4 -28 2Z', '#8a6a48', 2) + pad('M-13 -8Q0 -2 13 -8', 'none', 4, BRUIN),
  wally: () => doos(-30, -26, 60, 54, '#fff', 2, 5) + `<rect x="-30" y="-26" width="60" height="15" rx="4" fill="${BRUIN}"/>` + Array.from({length: 7}, (_, i) => doos(-25 + 13 * (i % 4), -5 + 15 * Math.floor(i / 4), 10, 11, i > 4 ? GEEL : '#eef1f5', 1.2, 1)).join(''),
  sapali: () => pad('M0 32Q-4 0 6 -26', 'none', 3, '#7d9a3a') + pad('M0 16Q-16 6 -24 10M1 6Q16 -4 24 2', 'none', 3, '#7d9a3a') + Array.from({length: 11}, (_, i) => `<ellipse cx="${f1(6 + (i % 2 ? 7 : -5) + i * .5)}" cy="${-30 + 4.6 * i}" rx="3" ry="5.4" fill="#e6c36a" stroke="${INKT}" stroke-width="1" transform="rotate(${i % 2 ? 30 : -30} ${6 + (i % 2 ? 7 : -5)} ${-30 + 4.6 * i})"/>`).join(''),
  boni: () => boom(-18, -8, 17) + boom(18, -8, 17) + boom(0, -14, 19) + hut(0, 30, .85),
  tula: () => pad('M-26 30V-30', 'none', 4, '#7a5a35') + pad('M-26 -28Q-8 -38 8 -28T34 -28V4Q18 14 4 4T-26 4Z', '#f7e7c4', 2) + tx(4, -8, 'vrij', 'middle', 16, BRUIN),
  dekom: () => pad('M0 -22Q-16 -32 -34 -24V24Q-16 16 0 26Q16 16 34 24V-24Q16 -32 0 -22Z', '#fff', 2) + pad('M0 -22V26', 'none', 2) + [-12, -3, 6].map(y => pad(`M-27 ${y}Q-16 ${y - 5} -6 ${y}M6 ${y}Q16 ${y - 5} 27 ${y}`, 'none', 1.8, ZACHT)).join('')
};
function mensen(B) {
  const kaart = (m, i) => { const x = 4 + 119 * (i % 4), y = 4 + 163 * Math.floor(i / 4), aan = B.kies === m.id, uit = B.vorm && B.vorm !== 'alle' && B.vorm !== m.vorm;
    return klikbaar(m.id, `${m.naam}, ${m.waar}, ${m.wanneer}`, `<g opacity="${uit ? .3 : 1}">` + doos(x, y, 115, 158, aan ? '#fdf1c4' : '#fff', aan ? 4.5 : 1.6, 9, aan ? BRUIN : INKT) + `<g transform="translate(${x + 57.5} ${y + 47})">${TEKEN[m.id]()}</g>` + tx(x + 57.5, y + 104, m.naam, 'middle', 15) + (m.waar.length > 12 ? regels(x + 57.5, y + 121, m.waar, 12, 'middle', 13, ZACHT, 15) : tx(x + 57.5, y + 122, m.waar, 'middle', 13, ZACHT)) + tx(x + 57.5, y + (m.waar.length > 12 ? 152 : 141), m.wanneer, 'middle', 13.5, BRUIN) + '</g>', B.klik); };
  return {vast: '', boven: MENS.map(kaart).join(''), label: `Acht kaarten met mensen die zich verzetten: ${MENS.map(m => `${m.naam} (${m.waar}, ${m.wanneer})`).join(', ')}.${B.kies ? ` Gekozen: ${MENS.find(m => m.id === B.kies).naam}.` : ''}${B.vorm && B.vorm !== 'alle' ? ` Uitgelicht: ${VORM[B.vorm]}.` : ''}`};
}

/* ---------- tijdlijn 1600 tot nu ---------- */
const LX = j => 14 + 452 * (j - 1600) / 430;
function tijdlijn(B) {
  const y = 176, G = KAART.filter(k => B.toon.includes(k.n)), H = [-128, 60, -92, 92, -56, 124, -128, 60, -92, 92];
  const e = G.map((k, i) => { const x = LX(k.jaar), h = H[(G.length > 5 ? k.n - 1 : i)], links = x > 250, ty = y + h; return [lijn([[x, y], [x, ty + (h < 0 ? 6 : -14)]], ZACHT, 1.6), `<circle cx="${f1(x)}" cy="${y}" r="7" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(x + (links ? 6 : -6), ty, `${k.jaar} ${k.naam}`, links ? 'end' : 'start', 14)]; }), laag = i => e.map(q => q[i]).join('');
  return {vast: `<rect x="${f1(LX(1667))}" y="${y - 15}" width="${f1(LX(1863) - LX(1667))}" height="30" fill="${LICHTBRUIN}"/><rect x="${f1(LX(1863))}" y="${y - 15}" width="${f1(LX(1873) - LX(1863))}" height="30" fill="#a9c8ea"/>` + lijn([[14, y], [470, y]], INKT, 3) + [1600, 1700, 1800, 1900, 2000].map(j => lijn([[LX(j), y - 7], [LX(j), y + 7]], INKT, 2) + tx(LX(j) + (j === 1600 ? 6 : 0), y + 33, j, 'middle', 13, ZACHT)).join(''), boven: laag(0) + laag(1),
    label: `Tijdlijn van 1600 tot nu. ${G.length ? G.map(k => `${k.jaar}: ${k.naam}`).join('; ') : 'De gebeurtenissen staan er nog niet bij'}.`, legenda: [[LICHTBRUIN, 'slavernij in Suriname (Nederlands)'], ['#a9c8ea', 'staatstoezicht']]};
}
/* Zelf leggen: tien plekken boven, tien kaartjes onder. */
export const SLOT = i => [5 + 94.5 * (i % 5), 24 + 72 * Math.floor(i / 5)], KAARTJE = i => [5 + 94.5 * (i % 5), 186 + 72 * Math.floor(i / 5)];
function bouw(B) {
  const kaart = (t, x, y, aan, los) => `<g transform="translate(${f1(x)} ${f1(y)})"><rect width="91" height="66" rx="8" fill="${los ? '#fff' : '#e4eed8'}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 4.5 : 1.8}"/>${los ? regels(45.5, t.naam.length > 23 ? 21 : 28, t.naam, 13, 'middle', 13, INKT, 16) : tx(45.5, 18, t.jaar, 'middle', 15, GROEN) + regels(45.5, 34, t.naam, 13, 'middle', 12.5, INKT, 13.5)}</g>`;
  const slots = B.leg.map((n, i) => { const [x, y] = SLOT(i); return n ? kaart(KAART[n - 1], x, y, false, false) : klikbaar(`plek${i + 1}`, `Plek ${i + 1}, leeg`, `<rect x="${x}" y="${y}" width="91" height="66" rx="8" fill="#eef1f5" stroke="${ZACHT}" stroke-width="1.8" stroke-dasharray="6 5"/>` + tx(x + 45.5, y + 41, i + 1, 'middle', 20, ZACHT), true); }).join('');
  const los = B.stapel.map((n, i) => { if (B.leg[n - 1]) return ''; const [x, y] = B.sleep?.n === n ? [B.sleep.x - 45, B.sleep.y - 33] : KAARTJE(i); return [B.sleep?.n === n, `<g data-sleep="k${n}" data-klik="k${n}" role="button" tabindex="0" aria-pressed="${B.kies === n}" aria-label="${KAART[n - 1].naam}">${kaart(KAART[n - 1], x, y, B.kies === n, true)}</g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  const klaar = B.leg.every(Boolean);
  return {vast: tx(8, 17, 'vroeger', 'start', 13, ZACHT) + tx(472, 17, 'later', 'end', 13, ZACHT) + (klaar ? tx(240, 230, '✓ De tijdbalk is klaar', 'middle', 22, GROEN) : tx(240, 179, 'Leg de kaartjes op hun plek', 'middle', 14, ZACHT)), boven: slots + los,
    label: `Tien genummerde plekken. ${klaar ? 'Alle gebeurtenissen liggen goed.' : `Er liggen ${B.leg.filter(Boolean).length} kaartjes goed.`}`};
}

/* ---------- afschaffing per land ---------- */
const AX = j => 176 + 292 * (j - 1790) / 100;
function afschaf(B) {
  const rij = (q, i) => { const y = 46 + 25 * i, vrij = B.jaar >= q.jaar, x = AX(q.jaar), aan = B.kies === `l${i}`, tot = vrij ? x : AX(Math.max(1790, B.jaar));
    return klikbaar(`l${i}`, `${q.naam}, ${vrij ? `afgeschaft in ${q.jaar}` : 'nog slavernij'}`, `<rect x="2" y="${y - 12}" width="476" height="25" rx="5" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .45 : 0}"/>` + tx(168, y + 5, q.naam, 'end', 14, q.jaar === 1860 || q.jaar === 1863 ? BLAUW : INKT) + `<rect x="176" y="${y - 7}" width="${f1(tot - 176)}" height="14" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="1"/>` + (vrij ? `<circle cx="${f1(x)}" cy="${y}" r="7" fill="${GROEN}" stroke="#fff" stroke-width="2"/>` + (x > 424 ? tx(x - 11, y + 5, q.jaar, 'end', 13.5, GROEN) : tx(x + 11, y + 5, q.jaar, 'start', 13.5, GROEN)) : ''), B.klik); };
  const jx = AX(B.jaar);
  return {vast: tx(240, 20, `In ${B.jaar} is de slavernij op ${AFSCHAF.filter(q => B.jaar >= q.jaar).length} van de ${AFSCHAF.length} plekken afgeschaft`, 'middle', 15), boven: AFSCHAF.map(rij).join('') + `<g pointer-events="none"><path d="M${f1(jx)} 32V292" stroke="${BRUIN}" stroke-width="2.5" stroke-dasharray="6 5"/>` + [1800, 1820, 1840, 1860, 1880].map(j => tx(AX(j), 310, j, 'middle', 13, ZACHT)).join('') + '</g>',
    label: `Balken per land. In ${B.jaar} is de slavernij afgeschaft in: ${AFSCHAF.filter(q => B.jaar >= q.jaar).map(q => `${q.naam} (${q.jaar})`).join(', ') || 'nog geen van deze landen'}.`, legenda: [[LICHTBRUIN, 'slavernij'], [GROEN, 'afgeschaft'], ['#2f6db0', 'Nederlandse koloniën']]};
}

/* ---------- wat slavernij iemand afpakte ---------- */
function woord(B) {
  return {vast: tx(240, 26, 'Dit pakte een eigenaar iemand af', 'middle', 17) + `<g fill="#8b95a5" stroke="${INKT}" stroke-width="2"><path d="M208 236Q208 168 240 168T272 236Z"/><circle cx="240" cy="142" r="22"/></g>` + tx(240, 262, 'een mens', 'middle', 16),
    boven: WOORD.map(([kop], i) => { const x = i % 2 ? 316 : 14, y = 60 + 128 * Math.floor(i / 2), aan = B.kies === `w${i}`; return klikbaar(`w${i}`, kop, doos(x, y, 150, 74, aan ? '#fdf1c4' : '#fff', aan ? 4 : 1.8, 9, aan ? BRUIN : INKT) + regels(x + 75, kop.length > 14 ? y + 34 : y + 43, kop, 14, 'middle', 16), B.klik); }).join(''),
    label: `Een mens met vier kaarten eromheen. Slavernij pakte af: ${WOORD.map(q => q[0]).join(', ')}.`};
}

/* ---------- een straat van nu ---------- */
const raam = (x, y, b = 14, h = 20) => doos(x, y, b, h, '#cfe5f2', 1.4, 1);
const STRAAT = {
  gracht: [6, 36, 86, 178, () => pad('M16 212V84H30V66H38V52H60V66H68V84H82V212Z', '#a8553a', 1.8) + [92, 124, 156].map(y => raam(23, y) + raam(42, y) + raam(61, y)).join('') + doos(42, 184, 15, 28, '#17403a', 1.4, 0)],
  museum: [98, 54, 118, 160, () => pad('M104 104L157 66L210 104Z', '#e9dcc3', 1.8) + doos(108, 104, 98, 14, '#f6f1e5', 1.6, 0) + [114, 136, 168, 190].map(x => doos(x, 118, 9, 94, '#fff', 1.4, 0)).join('') + doos(147, 150, 19, 62, '#5a432c', 1.4, 0) + tx(157, 98, 'museum', 'middle', 14)],
  eten: [222, 92, 96, 122, () => doos(228, 100, 84, 112, '#e7c9a4', 1.8, 0) + pad('M224 132H316L308 150H232Z', '#d98f3a', 1.6) + tx(270, 122, 'roti & pom', 'middle', 13.5) + raam(236, 158, 38, 32) + doos(284, 158, 20, 54, '#7a5a35', 1.4, 0) + pad('M243 184h24M247 184q8 -12 16 0', '#d9b04a', 1.6)],
  naam: [324, 70, 88, 144, () => pad('M330 212V104L368 78L406 104V212Z', '#c9d3de', 1.8) + raam(341, 116, 18, 24) + raam(376, 116, 18, 24) + doos(340, 158, 22, 54, '#2f5d50', 1.4, 0) + doos(364, 164, 47, 20, '#fff', 1.6, 2) + `<text x="387.5" y="178" font-size="11" font-weight="700" text-anchor="middle" fill="${INKT}">Kenswil</text>`],
  straat: [418, 96, 60, 150, () => pad('M448 240V112', 'none', 5, '#4a5568') + doos(421, 112, 54, 34, BLAUW, 1.8, 3) + '<text x="448" y="126" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">J.P. Coen-</text><text x="448" y="140" font-size="11" font-weight="700" text-anchor="middle" fill="#fff">straat</text>'],
  monument: [26, 232, 150, 92, () => doos(44, 300, 114, 16, '#aab3c0', 1.6, 2) + pad('M58 300Q60 262 78 258Q92 262 92 300ZM98 300Q100 250 118 244Q138 250 138 300Z', '#6f7f78', 1.8) + '<circle cx="78" cy="250" r="8" fill="#6f7f78" stroke="#16233b" stroke-width="1.8"/><circle cx="118" cy="236" r="8" fill="#6f7f78" stroke="#16233b" stroke-width="1.8"/>' + [66, 84, 102, 120, 136].map((x, i) => `<circle cx="${x}" cy="312" r="5" fill="${['#d64545', '#e6a93a', '#fff', '#d64545', '#e6a93a'][i]}" stroke="${INKT}" stroke-width="1"/>`).join('')],
  keti: [232, 226, 182, 98, () => pad('M246 316V240M400 316V240', 'none', 4, '#7a5a35') + doos(252, 246, 142, 38, '#fdf1c4', 1.8, 4) + tx(323, 271, 'Keti Koti, 1 juli', 'middle', 16, BRUIN) + pad('M246 240Q323 262 400 240', 'none', 1.8) + Array.from({length: 9}, (_, i) => { const x = 258 + 16 * i, y = 296; return `<circle cx="${x}" cy="${y + 8 * (i % 2)}" r="6.5" fill="${['#d64545', '#3a7d44', '#e6a93a', '#2f6db0'][i % 4]}" stroke="${INKT}" stroke-width="1.2"/>`; }).join('')]
};
function sporen(B) {
  return {vast: `<rect width="480" height="330" fill="#dcebf5"/><rect y="212" width="480" height="118" fill="#d9d5cb"/><path d="M0 212H480" stroke="${INKT}" stroke-width="2"/>`, boven: Object.entries(STRAAT).map(([id, [x, y, b, h, s]]) => klikbaar(id, SPOOR[id][0], kader(x, y, b, h, B.kies === id) + s(), B.klik)).join(''),
    label: `Een verzonnen straat in Nederland van nu met: ${Object.values(SPOOR).map(q => q[0].toLowerCase()).join(', ')}.${B.kies ? ` Gekozen: ${SPOOR[B.kies][0].toLowerCase()}.` : ''}`};
}

const SCENE = {kolonie, route, aantal, plantage, bron, mensen, lijn: tijdlijn, bouw, afschaf, woord, sporen, foto: B => foto(FOTO[B.f])};
export const teken = (B, niv) => SCENE[B.scene](B, niv);
