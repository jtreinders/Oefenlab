/* Middeleeuwen – beelden: domein, stad, leenstelsel, oogst, akkers, standen, kaarten, loon, tijdlijn en bronnen. */
import {tx, lijn, pijl, INKT, ZACHT} from '../../gedeeld/tekenbouw.js';
import {foto, regels, BRUIN, GEEL, LICHTBRUIN} from '../labbouw.js';
import land from '../land-europa.js';
import {DING, DOMEIN, STAD, BOUWPLEK} from './dingen.js';
import {KAART} from './kaarten.js';
import {FOTO} from './fotos.js';
import {OOGST, oogst, leen, akkers, BOUW, STAND, GEBEURD, loon, inwoners} from './kern.js';

const f1 = x => (+x).toFixed(1), rij = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
const hoofd = t => t[0].toUpperCase() + t.slice(1);
export const ding = (k, x, y, m = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(${m})">${DING[k].s}</g>`;
const klikbaar = (id, naam, inhoud, aan) => aan ? `<g data-klik="${id}" role="button" tabindex="0" aria-label="${naam}">${inhoud}</g>` : inhoud;
const icoon = (k, x, y, b, h) => { const d = DING[k]; return ding(k, x, y, +Math.min(b / d.b, h / d.h).toFixed(2)); };
const plaat = (rijen, B) => rijen.map(([k, x, y]) => { const d = DING[k], aan = B.kies === k; return klikbaar(k, d.naam, `<rect x="${f1(x - d.b / 2 - 3)}" y="${y - d.h - 3}" width="${d.b + 6}" height="${d.h + 6}" rx="8" fill="${aan ? GEEL : '#fff'}" fill-opacity="${aan ? .55 : 0}" stroke="${aan ? BRUIN : 'none'}" stroke-width="3"/>` + ding(k, x, y), B.klik); }).join('');
const bord = (t, b, x = 6) => `<g pointer-events="none"><rect x="${x}" y="6" width="${b}" height="28" rx="8" fill="#fff" stroke="${INKT}" stroke-width="1.8"/>${tx(x + 10, 26, t, 'start', 15)}</g>`;

/* Het land van een heer, rond het jaar 900 */
function domein(B) {
  return {vast: `<rect width="480" height="330" fill="#d8ecf7"/><path d="M0 118Q110 92 230 114T480 104V330H0Z" fill="#bdd39b"/><path d="M236 150Q228 210 240 250T236 324" fill="none" stroke="#e6d7b4" stroke-width="13"/>`, boven: plaat(DOMEIN, B),
    label: `Het land van een heer. Je ziet: ${DOMEIN.map(([k]) => DING[k].naam).join(', ')}.${B.kies ? ` Gekozen: ${DING[B.kies].naam}.` : ''}`};
}
/* Een stad rond 1400 */
function stad(B) {
  return {vast: `<rect width="480" height="330" fill="#d8ecf7"/><path d="M0 130Q110 112 230 126T480 118V330H0Z" fill="#cfd8b4"/><path d="M0 182Q120 164 240 180T480 172V232Q360 240 240 228T0 232Z" fill="#a8cfe6" stroke="#5f93b5" stroke-width="1.6"/><path d="M0 250Q200 240 480 252V330H0Z" fill="#e2d6bd"/>`, boven: plaat(STAD, B),
    label: `Een stad aan een rivier rond 1400. Je ziet: ${STAD.map(([k]) => DING[k].naam).join(', ')}.${B.kies ? ` Gekozen: ${DING[B.kies].naam}.` : ''}`};
}
/* Zelf een stad bouwen: acht kaartjes; elk kaartje heeft iets anders nodig. */
export const TRAY = i => [4 + 119 * (i % 4), 236 + 47 * Math.floor(i / 4)];
function bouw(B) {
  const n = B.klaar || [];
  const kaart = (k, i) => { const sl = B.sleep?.k === k, [x, y] = sl ? [B.sleep.x - 57, B.sleep.y - 20] : TRAY(i), mag = BOUW[k].nodig.every(q => n.includes(q));
    return [sl, `<g data-sleep="${k}" data-klik="${k}" role="button" tabindex="0" aria-label="Bouw: ${BOUW[k].naam}"><g transform="translate(${f1(x)} ${f1(y)})"><rect width="115" height="43" rx="7" fill="${mag ? '#fff' : '#e8ebf0'}" stroke="${INKT}" stroke-width="1.8" ${mag ? '' : 'stroke-dasharray="5 4"'}/>${icoon(k, 19, 40, 30, 36)}${tx(74, 27, BOUW[k].kort, 'middle', 13)}</g></g>`]; };
  return {vast: `<rect width="480" height="330" fill="#f6f1e5"/><rect width="480" height="228" fill="#d8ecf7"/><path d="M0 84Q110 70 230 80T480 74V228H0Z" fill="#bdd39b"/><path d="M0 128Q120 116 240 126T480 122V160Q360 166 240 158T0 162Z" fill="#a8cfe6" stroke="#5f93b5" stroke-width="1.5"/>` + [[24, 200], [140, 196], [250, 190], [330, 206], [446, 190]].map(([x, y]) => ding('hut', x, y, .42)).join('')
      + rij(Math.max(0, n.length * 2 - 1), i => ding('hut', [120, 270, 450, 20, 300, 350, 225, 115, 455, 355, 24, 118, 226, 340, 470][i], [110, 226, 224, 226, 200, 112, 108, 180, 112, 180, 180, 226, 184, 226, 180][i], .42)) + n.map(k => ding(k, ...BOUWPLEK[k], .78)).join(''),
    boven: bord(`${inwoners(n).toLocaleString('nl-NL')} inwoners`, 148, 326) + Object.keys(BOUW).map((k, i) => n.includes(k) ? null : kaart(k, i)).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') + (n.length === 8 ? tx(240, 282, '✓ Je stad is klaar!', 'middle', 22, '#17703f') : ''),
    label: `Een dorp aan een rivier groeit uit tot een stad. ${n.length ? `Gebouwd: ${n.map(k => BOUW[k].naam).join(', ')}.` : 'Er is nog niets gebouwd.'}`};
}

/* Leenstelsel: twaalf stukken land. uit: per stuk 1 = uitgeleend; tijd: aantal generaties; erf: zonen erven. */
function leenbeeld(B) {
  const L = leen(B), vak = (i) => { const x = 178 + 74 * (i % 4), y = 40 + 62 * Math.floor(i / 4), s = L.stuk[i], kl = {koning: '#f0c48a', trouw: '#a9c8ea', eigen: '#dcdfe6', ambt: '#b9d0a4'}[s];
    return klikbaar(`l${i}`, `Stuk land ${i + 1}: ${{koning: 'van de koning', trouw: 'uitgeleend', eigen: 'de familie ziet het als eigen land', ambt: 'bestuurd door een ambtenaar'}[s]}`, `<rect x="${x}" y="${y}" width="68" height="56" rx="6" fill="${kl}" stroke="${INKT}" stroke-width="1.8" ${s === 'eigen' ? 'stroke-dasharray="6 4"' : ''}/>` + (s === 'koning' ? `<path d="M${x + 24} ${y + 38}V${y + 20}L${x + 29} ${y + 27}L${x + 34} ${y + 17}L${x + 39} ${y + 27}L${x + 44} ${y + 20}V${y + 38}Z" fill="${GEEL}" stroke="${INKT}" stroke-width="1.5"/>` : s === 'ambt' ? `<path d="M${x + 22} ${y + 12}h24v32h-24zM${x + 27} ${y + 20}h14M${x + 27} ${y + 27}h14M${x + 27} ${y + 34}h9" fill="#fff" stroke="${INKT}" stroke-width="1.5"/>` : icoon('graaf', x + 34, y + 52, 40, 44)), B.klik); };
  return {vast: ding('koning', 82, 150, 1.45) + tx(82, 172, 'de koning', 'middle', 15) + tx(323, 26, 'zijn land, in 12 stukken', 'middle', 14, ZACHT) + tx(12, 252, L.ridders ? `Dit leger komt opdagen: ${L.ridders} ridders` : 'Er komt niemand opdagen', 'start', 15)
      + rij(L.ridders, i => ding('ridderman', 20 + 25.5 * (i % 18), 324 - (i > 17 ? 34 : 0), .46)), boven: rij(12, vak),
    legenda: [['#f0c48a', 'land van de koning zelf'], ...(L.telling.trouw || !B.ambt ? [['#a9c8ea', 'te leen, leenman is trouw']] : []), ...(L.telling.eigen ? [['#dcdfe6', 'de familie doet wat ze zelf wil']] : []), ...(B.ambt ? [['#b9d0a4', 'ambtenaar van de koning']] : [])],
    label: `Een koning met twaalf stukken land. ${L.telling.koning} zijn van hemzelf, ${L.telling.trouw} zijn te leen aan trouwe leenmannen${L.telling.eigen ? `, bij ${L.telling.eigen} doet de familie wat ze zelf wil` : ''}${L.telling.ambt ? `, ${L.telling.ambt} bestuurt een ambtenaar` : ''}. Er komen ${L.ridders} ridders.`};
}

/* Van koning tot boer: land gaat naar beneden, trouw gaat naar boven. */
const TRAP = [['koning', 'de koning', 'geeft land te leen'], ['graaf', 'hertogen en graven', 'leenmannen van de koning'], ['ridderman', 'ridders', 'leenmannen van een graaf'], ['boer', 'horige boeren', 'geen leenman: zij werken op het land']];
export const TRAPTEKST = {t0: ['De koning: leenheer', 'Hij geeft stukken land te leen. In ruil krijgt hij trouw, advies en soldaten.'], t1: ['Hertogen en graven: leenmannen', 'Zij besturen een groot gebied. Een deel daarvan lenen ze weer uit.'], t2: ['Ridders: achterleenmannen', 'Zij krijgen een klein stuk land van een graaf of hertog. Daarvoor vechten ze te paard.'], t3: ['Horige boeren', 'Zij krijgen geen leen. Zij horen bij het land en zorgen voor het eten.']};
function trap(B) {
  const h = 76, y = i => 8 + 80 * i;
  return {vast: '', boven: TRAP.map(([k, a, b], i) => klikbaar(`t${i}`, a, `<rect x="${96 - 22 * i}" y="${y(i)}" width="${288 + 44 * i}" height="${h}" rx="10" fill="${i === 3 ? '#e8e2d2' : B.kies === `t${i}` ? GEEL : '#fff'}" stroke="${i === 3 ? ZACHT : INKT}" stroke-width="2"/>` + icoon(k, 130 - 22 * i, y(i) + 71, 46, 62) + tx(258, y(i) + 32, hoofd(a), 'middle', 16) + tx(258, y(i) + 54, b, 'middle', 13, ZACHT), B.klik)).join(''),
    los: t => [0, 1].map(i => { const u = (t * .45 + i * .5) % 1, van = 8 + 80 * i + 58, d = 44; return `<g transform="translate(${360 + 12 * i} ${f1(van + d * u)})"><rect x="-17" y="-11" width="34" height="22" rx="4" fill="#8fb56c" stroke="${INKT}" stroke-width="1.6"/><path d="M-11 5v-9M-4 5v-9M4 5v-9M11 5v-9" stroke="#fff" stroke-width="2"/></g><g transform="translate(${400 + 12 * i} ${f1(van + d * (1 - u))})"><path d="M0 -13L11 -8V2Q11 10 0 14Q-11 10 -11 2V-8Z" fill="#2f6db0" stroke="${INKT}" stroke-width="1.6"/><path d="M0 -10V11M-9 -1H9" stroke="#fff" stroke-width="2"/></g>`; }).join(''), eind: .8,
    legenda: [['#8fb56c', 'land te leen, naar beneden'], ['#2f6db0', 'trouw en soldaten, naar boven']], label: 'Vier lagen: bovenaan de koning, dan hertogen en graven, dan ridders, onderaan horige boeren. Land te leen gaat naar beneden. Trouw en soldaten gaan naar boven.'};
}

/* De oogst van een horige boer. dagen: dagen herendienst per week; weer: 0 slecht, 1 gewoon, 2 goed. */
const DEEL = [['zaad', '#c9b27a', 'zaaigoed voor volgend jaar'], ['tiende', '#a9c8ea', 'tiende voor de kerk'], ['pacht', '#d3a0a0', 'voor de heer'], ['eten', '#b9d0a4', 'eten voor het gezin']];
const zak = (x, y, k, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})"><path d="M-11 0Q-15 -16 -6 -23L-8 -29H8L6 -23Q15 -16 11 0Z" fill="${k}" stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 -23H6" stroke="${INKT}" stroke-width="1.6"/></g>`;
function oogstbeeld(B) {
  const O = oogst(B.dagen, B.weer), lijst = B.dicht ? Array(O.totaal).fill('#e3d3ae') : DEEL.flatMap(([k, kl]) => Array(O[k]).fill(kl));
  return {vast: tx(8, 20, 'Zo ziet je werkweek eruit:', 'start', 14, ZACHT) + ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'].map((d, i) => { const h = i < B.dagen, z = i === 6; return `<rect x="${8 + 67 * i}" y="28" width="62" height="40" rx="6" fill="${z ? '#fff' : h ? '#d3a0a0' : '#cfe0a8'}" stroke="${INKT}" stroke-width="1.6"/>` + tx(39 + 67 * i, 45, d, 'middle', 13) + tx(39 + 67 * i, 61, z ? 'rust' : h ? 'heer' : 'zelf', 'middle', 13); }).join('')
      + tx(8, 92, `Oogst van je eigen land: ${O.totaal} zakken graan`, 'start', 15) + lijst.map((k, i) => zak(20 + 29.3 * (i % 16), 134 + 38 * Math.floor(i / 16), k)).join('')
      + (B.dicht ? '' : `<rect x="8" y="262" width="464" height="58" rx="10" fill="#fff" stroke="${INKT}" stroke-width="1.8"/>` + tx(240, 286, `Je gezin heeft ${OOGST.nodig} zakken nodig en houdt er ${O.eten} over.`, 'middle', 15) + tx(240, 309, O.eten < OOGST.nodig ? `✗ ${OOGST.nodig - O.eten} te weinig: jullie lijden honger.` : O.eten === OOGST.nodig ? '! Precies genoeg. Er mag niets misgaan.' : `✓ ${O.eten - OOGST.nodig} over om te bewaren of te verkopen.`, 'middle', 16, O.eten < OOGST.nodig ? '#b3261e' : O.eten === OOGST.nodig ? '#8a5a00' : '#17703f')),
    legenda: B.dicht ? [] : DEEL.map(([k, kl, n]) => [kl, `${O[k]} ${n}`]),
    label: `Een boer werkt ${B.dagen} dagen per week voor de heer en ${6 - B.dagen} dagen voor zichzelf. Zijn oogst is ${O.totaal} zakken.${B.dicht ? '' : ` Daarvan gaan er ${O.zaad} naar zaaigoed, ${O.tiende} naar de kerk en ${O.pacht} naar de heer. Er blijven er ${O.eten} over om te eten.`}`};
}

/* Tweeslag en drieslag naast elkaar. */
function akker(B) {
  const A = akkers(B.jaar), kl = {wintergraan: '#e3b94f', zomergraan: '#b9d27e', graan: '#e3b94f', braak: '#b9a07c'};
  const veld = (soort, x, y, b, h) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="6" fill="${kl[soort]}" stroke="${INKT}" stroke-width="1.8"/>` + (soort === 'braak' ? `<path d="M${x + b / 2 - 19} ${y + 34}q3 -13 18 -12l10 -5 8 3 -3 7 -7 2v6m-4 -5v6m-14 -6v6m-5 -7v7" fill="#fff" stroke="${INKT}" stroke-width="1.7" stroke-linejoin="round"/>` : rij(Math.floor(b / 16) - 1, i => `<path d="M${x + 16 + 16 * i} ${y + 40}v-18m0 5l-4 -5m4 5l4 -5m-4 11l-4 -5m4 5l4 -5" stroke="#6b5a1e" stroke-width="1.8" fill="none"/>`)) + tx(x + b / 2, y + h - 12, soort, 'middle', 14);
  const deel = (y, naam, V, tot, per) => tx(8, y, naam, 'start', 16) + tx(472, y, `${per} van de 12 stukken bebouwd`, 'end', 13, ZACHT) + V.map((s, i) => veld(s, 8 + i * (464 / V.length), y + 8, 464 / V.length - 6, 74)).join('') + tx(8, y + 108, `Oogst tot nu toe: ${tot}`, 'start', 14) + `<rect x="168" y="${y + 94}" width="${f1(300 * tot / 48)}" height="18" rx="4" fill="${LICHTBRUIN}" stroke="${INKT}" stroke-width="1.6"/>`;
  return {vast: tx(240, 20, `Jaar ${B.jaar}`, 'middle', 18) + deel(48, 'Tweeslagstelsel', A.twee, 6 * B.jaar, 6) + deel(200, 'Drieslagstelsel', A.drie, 8 * B.jaar, 8),
    legenda: [['#e3b94f', 'graan, in het najaar gezaaid'], ['#b9d27e', 'graan, in het voorjaar gezaaid'], ['#b9a07c', 'braak: de grond rust, dieren zorgen voor mest']],
    label: `Jaar ${B.jaar}. Tweeslagstelsel: ${A.twee.join(' en ')}. Drieslagstelsel: ${A.drie.join(', ')}. Oogst tot nu toe: ${6 * B.jaar} tegen ${8 * B.jaar}.`};
}

/* Drie standen: mensen op hun plek leggen. */
export const KOLOM = i => 5 + 158 * i, MENS = i => [4 + 95 * (i % 5), 202 + 64 * Math.floor(i / 5)];
const KOP = [['geestelijkheid', 'bidden'], ['adel', 'vechten en besturen'], ['derde stand', 'werken']];
function standen(B) {
  const leg = B.leg || {}, in_ = s => Object.keys(leg).filter(k => leg[k] === s);
  const kol = KOP.map(([a, b], s) => klikbaar(`s${s}`, `Vak ${a}`, `<rect x="${KOLOM(s)}" y="4" width="152" height="190" rx="10" fill="${['#e4dcf0', '#dbe7f5', '#eae3cf'][s]}" stroke="${INKT}" stroke-width="1.8"/>` + tx(KOLOM(s) + 76, 24, hoofd(a), 'middle', 16) + tx(KOLOM(s) + 76, 42, b, 'middle', 13, ZACHT) + in_(s).map((k, i) => icoon(k, KOLOM(s) + 22, 94 + 48 * i, 32, 44) + tx(KOLOM(s) + 44, 78 + 48 * i, k === 'ridderman' ? 'ridder' : k, 'start', 14)).join(''), B.klik));
  const los = (B.stapel || []).map((k, i) => { if (k in leg) return ''; const sl = B.sleep?.k === k, [x, y] = sl ? [B.sleep.x - 45, B.sleep.y - 30] : MENS(i); return [sl, `<g data-sleep="${k}" data-klik="${k}" role="button" tabindex="0" aria-pressed="${B.kies === k}" aria-label="${DING[k].naam}"><g transform="translate(${f1(x)} ${f1(y)})"><rect width="91" height="60" rx="8" fill="${B.kies === k ? GEEL : '#fff'}" stroke="${B.kies === k ? BRUIN : INKT}" stroke-width="${B.kies === k ? 4 : 1.8}"/>${icoon(k, 45, 42, 36, 38)}${tx(45.5, 55, DING[k].naam, 'middle', 13)}</g></g>`]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('');
  return {vast: '', boven: kol.join('') + los + (B.stapel && Object.keys(leg).length === 9 ? tx(240, 262, '✓ Iedereen staat op zijn plek', 'middle', 21, '#17703f') : ''),
    label: `Drie vakken: geestelijkheid, adel en derde stand. ${[0, 1, 2].map(s => in_(s).length ? `${hoofd(KOP[s][0])}: ${in_(s).map(k => DING[k].naam).join(', ')}.` : '').join(' ')}`};
}

/* Kaarten */
const cache = {};
function proj(z) { const [lon, a, b] = z, s = 330 / (b - a), as = Math.cos((a + b) * Math.PI / 360); return ([l, br]) => [240 + (l - lon) * s * as, 330 - (br - a) * s]; }
function ondergrond(id) {
  if (cache[id]) return cache[id]; const P = proj(KAART[id].zicht);
  return cache[id] = land.flat().map(q => { const uit = []; let vx = 1e9, vy = 1e9, zicht = false; for (const p of q) { const [x, y] = P(p); if (x > -20 && x < 500 && y > -20 && y < 350) zicht = true; if (Math.hypot(x - vx, y - vy) < 1.1) continue; uit.push(`${f1(Math.max(-900, Math.min(1400, x)))} ${f1(Math.max(-900, Math.min(1200, y)))}`); vx = x; vy = y; } return zicht || q.length > 900 ? uit.length > 2 ? 'M' + uit.join('L') + 'Z' : '' : ''; }).join('');
}
function kaart(B) {
  const K = KAART[B.k], P = proj(K.zicht), n = B.k === 'hanze' ? 99 : B.n ?? 99, nu = B.k === 'hanze' ? -1 : Math.min(n, K.P.length) - 1;
  const zie = K.P.map((q, i) => [q, i]).filter(([, i]) => i < n);
  const tak = B.k === 'hanze' && K.vaart[B.kies] ? K.vaart[B.kies] : null, tocht = B.k === 'kruis' ? K.route.slice(0, n >= 5 ? 11 : n === 4 ? 9 : n >= 3 ? 6 : 1) : tak;
  const lijnen = B.k === 'hanze' ? Object.values(K.vaart).map(v => lijn(v.map(P), K.kleur, v === tak ? 4 : 2, v === tak ? '' : 'stroke-dasharray="3 6" opacity=".7"')).join('') : tocht && tocht.length > 1 ? lijn(tocht.map(P), K.kleur, 4, 'opacity=".75"') : '';
  const punt = zie.map(([[id, naam, l, b, , jt, , pl], i]) => { const [x, y] = P([l, b]), aan = B.kies ? B.kies === id : i === nu && !B.klik, r = aan ? 10 : 7, [tx_, ty, an] = {l: [x - 13, y + 5, 'end'], r: [x + 13, y + 5, 'start'], b: [x, y - 13, 'middle'], o: [x, y + 24, 'middle']}[pl];
    const uit = B.k === 'pest' ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="24" fill="${K.kleur}" opacity=".22"/>` : '';
    return klikbaar(id, B.open && !B.jaren ? naam : `${naam}, ${jt}`, uit + `<circle cx="${f1(x)}" cy="${f1(y)}" r="16" fill="#fff" fill-opacity="0"/><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${aan ? BRUIN : GEEL}" stroke="${INKT}" stroke-width="2"/>` + tx(tx_, ty, naam, an, aan ? 15 : 13), B.klik); }).join('');
  return {vast: `<rect width="480" height="330" fill="#dcebf0"/><svg width="480" height="330" viewBox="0 0 480 330"><path d="${ondergrond(B.k)}" fill="#f6f1e5" stroke="#a9987d" stroke-width=".9"/></svg>` + lijnen, boven: punt + bord(K.naam, K.naam.length * 8.2 + 22),
    ...(tocht && tocht.length > 1 && (!B.klik || B.vrij) || tak ? {los: t => { const Q = tocht.map(P), L = Q.slice(1).map((q, i) => Math.hypot(q[0] - Q[i][0], q[1] - Q[i][1])), tot = L.reduce((a, b) => a + b, 0), heen = t * 42 % (tak ? 2 * tot + 80 : tot + 60); let d = Math.min(tot, tak && heen > tot + 40 ? Math.max(0, 2 * tot + 40 - heen) : heen), i = 0; while (i < L.length - 1 && d > L[i]) d -= L[i++]; const u = Math.min(1, d / L[i]), x = Q[i][0] + (Q[i + 1][0] - Q[i][0]) * u, y = Q[i][1] + (Q[i + 1][1] - Q[i][1]) * u; return ding(tak ? 'haven' : 'ridderman', x, y + 6, tak ? .36 : .5); }, eind: 6} : {}),
    label: `Kaart: ${K.naam}. Je ziet: ${zie.map(([q]) => B.open && !B.jaren ? q[1] : `${q[1]} (${q[5]})`).join(', ')}.`};
}

/* Na de pest: minder mensen, hetzelfde land. */
function loonbeeld(B) {
  const L = loon(B.doden), W = i => i < 12 - B.doden;
  return {vast: tx(8, 22, 'Er is nog net zo veel land: 12 akkers', 'start', 15) + rij(12, i => `<rect x="${8 + 39 * i}" y="32" width="35" height="54" rx="5" fill="${W(i) ? '#e3b94f' : '#cfd3c4'}" stroke="${INKT}" stroke-width="1.6"/>` + (W(i) ? `<path d="M${17 + 39 * i} 78v-26M${26 + 39 * i} 78v-26M${35 + 39 * i} 78v-26" stroke="#6b5a1e" stroke-width="2.4"/>` : tx(25.5 + 39 * i, 66, '?', 'middle', 18, ZACHT)))
      + tx(8, 114, `Er zijn nog ${12 - B.doden} van de 12 arbeiders`, 'start', 15) + rij(12, i => W(i) ? ding(i % 2 ? 'boerin' : 'boer', 26 + 39 * i, 178, .8) : `<path d="M${26 + 39 * i} 176v-34M${17 + 39 * i} 153h18" stroke="${ZACHT}" stroke-width="4" stroke-linecap="round"/>`)
      + `<rect x="8" y="200" width="464" height="120" rx="10" fill="#fff" stroke="${INKT}" stroke-width="1.8"/>` + tx(24, 226, 'Loon voor een dag werk', 'start', 15) + rij(L.munten, i => `<circle cx="${42 + 40 * i}" cy="258" r="15" fill="${GEEL}" stroke="${INKT}" stroke-width="2"/><path d="M${36 + 40 * i} 258h12M${42 + 40 * i} 252v12" stroke="${INKT}" stroke-width="1.8"/>`) + tx(24, 304, L.tekst, 'start', 15, BRUIN),
    label: `Twaalf akkers en ${12 - B.doden} arbeiders. ${B.doden} akkers liggen stil. ${L.tekst}`};
}

/* Tijdlijn van 500 tot 1500 */
const TX = j => 18 + 444 * (j - 500) / 1000;
function tijd(B) {
  const E = GEBEURD.filter(e => !B.alleen || B.alleen.includes(e[0]));
  return {vast: `<rect x="${TX(500)}" y="152" width="222" height="30" fill="#cfe0b8" stroke="${INKT}" stroke-width="1.6"/><rect x="${TX(1000)}" y="152" width="222" height="30" fill="#a9c78f" stroke="${INKT}" stroke-width="1.6"/>` + tx(TX(750), 172, 'Monniken en ridders', 'middle', 14) + tx(TX(1250), 172, 'Steden en staten', 'middle', 14) + [500, 1000, 1500].map(j => tx(TX(j), 200, j, j === 500 ? 'start' : j === 1500 ? 'end' : 'middle', 14)).join('')
      + E.map(([, j, , , p]) => `<path d="M${f1(TX(j))} ${p > 0 ? 152 : 182}V${p > 0 ? 170 - 34 * p : 200 - 34 * p}" stroke="${INKT}" stroke-width="1.4"/>`).join(''),
    boven: E.map(([id, j, kort, , plek]) => { const x = TX(j), boven = plek > 0, y = boven ? 152 - 34 * plek - 8 : 214 + 34 * -plek - 14, b = kort.length * 7 + 16, bx = Math.max(3, Math.min(477 - b, x - b / 2)), aan = B.kies === id;
      return klikbaar(id, `${j}: ${kort}`, `<circle cx="${f1(x)}" cy="${boven ? 152 : 182}" r="4.5" fill="${BRUIN}" stroke="${INKT}" stroke-width="1.3"/><rect x="${f1(bx)}" y="${y}" width="${b}" height="27" rx="6" fill="${aan ? GEEL : '#fff'}" stroke="${aan ? BRUIN : INKT}" stroke-width="${aan ? 3 : 1.5}"/>` + tx(bx + b / 2, y + 18, kort, 'middle', 13), B.klik); }).join(''),
    label: `Tijdlijn van 500 tot 1500 met twee tijdvakken. ${E.map(e => `${e[1]}: ${e[2]}`).join('; ')}.`};
}

/* Gilde: leerling, gezel, meester */
export const GILDE = {g0: ['Leerling', 'Een kind van een jaar of twaalf leert het vak bij een meester. Het woont vaak ook bij hem in huis.'], g1: ['Gezel', 'Een gezel kent het vak en krijgt loon. Hij werkt bij een meester en heeft nog geen eigen zaak.'], g2: ['Meester', 'Wie een meesterproef haalt en genoeg betaalt, wordt meester. Hij mag een eigen werkplaats hebben.']};
function gilde(B) {
  return {vast: lijn([[0, 322], [480, 322]], INKT, 2), boven: ['g0', 'g1', 'g2'].map((k, i) => klikbaar(k, GILDE[k][0], `<rect x="${8 + 157 * i}" y="${222 - 62 * i}" width="150" height="${100 + 62 * i}" fill="${B.kies === k ? GEEL : ['#f4e3d5', '#e9c6aa', '#dba985'][i]}" stroke="${INKT}" stroke-width="2"/>` + tx(83 + 157 * i, 252 - 62 * i, `${i + 1}. ${GILDE[k][0]}`, 'middle', 17) + tx(83 + 157 * i, 274 - 62 * i, ['leert het vak', 'werkt voor loon', 'eigen werkplaats'][i], 'middle', 14, ZACHT) + ding('smid', 83 + 157 * i, 222 - 62 * i, [1, 1.35, 1.6][i]), B.klik)).join(''),
    label: 'Drie treden omhoog: leerling, gezel en meester.'};
}

/* Paus en keizer trekken aan een bisschop */
function strijd() {
  return {vast: tx(76, 30, 'de paus', 'middle', 17) + tx(404, 30, 'de keizer', 'middle', 17) + tx(240, 60, 'de bisschop', 'middle', 17) + regels(86, 262, 'Alleen de kerk mag een bisschop kiezen.', 20) + regels(404, 262, 'Hij bestuurt mijn land, dus ik kies hem.', 20) + ding('bisschop', 76, 236, 2.3) + ding('koning', 404, 236, 2.3),
    los: t => { const d = 16 * Math.sin(t * 1.3); return lijn([[118, 150], [214 + d, 170]], BRUIN, 5) + lijn([[266 + d, 170], [366, 150]], BRUIN, 5) + ding('bisschop', 240 + d, 236, 1.7); }, eind: 0, label: 'Een paus en een keizer trekken allebei aan een touw. Tussen hen in staat een bisschop.'};
}
function bron(B) { const F = FOTO[B.f]; return foto(B.geheim ? {...F, bron: 'Wat vertelt deze bron?'} : F); }

const SCENE = {domein, stad, bouw, leen: leenbeeld, trap, oogst: oogstbeeld, akker, standen, kaart, loon: loonbeeld, tijd, gilde, strijd, foto: bron};
export const teken = (B, niv) => SCENE[B.scene](B, niv);
