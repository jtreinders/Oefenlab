// Drie bewegende tekeningen: akker in doorsnede, waterbalans van een gebied en een stuwdam. De cijfers komen uit model.js.
import { INKT, WATER, DIEP, lijnpad, opLijn, lengte, stip, stroom, toeval, tekst, plant, wortels, huisje, boom, wolk } from '../beweging.js';
import { METHODEN, VERLIES, RIVIER, dam, stuwmeer } from './model.js';
const nl = x => Math.round(x).toLocaleString('nl-NL');
export const KL = { plant: '#1f6f8b', damp: '#ffffff', diep: '#7a3f98' };

/* ---------- akker: waar blijft elke emmer? ---------- */
const PX = [130, 290, 450, 610, 770], GROND = 210;
// de weg van één druppel: waar hij begint, hangt af van de manier; waar hij eindigt, van zijn lot
function weg(hoe, j, lot, a, b) {
  const x = PX[j], kant = a < .5 ? -1 : 1, geul = x + kant * 80; let l;
  if (hoe === 'voor') l = [[geul + (b - .5) * 50, GROND + 14]];
  else if (hoe === 'sproei') l = [[x, 74], [x + (a - .5) * 150, 100], [x + (a - .5) * 170, GROND - 2]];
  else l = [[x + 12, GROND - 8], [x + 12, GROND + 4]];
  const [sx, sy] = l.at(-1);
  if (lot === 'plant') return [...l, [sx + (x - sx) * .6, GROND + 40 + b * 25], [x, GROND + 34], [x, GROND - 50 - b * 20]];
  if (lot === 'diep') return [...l, [sx, GROND + 60], [sx + (b - .5) * 20, 412]];
  return hoe === 'sproei' ? [l[0], [x + (a - .5) * 150, 100], [x + (a - .5) * 150 + 70, 60], [x + (a - .5) * 150 + 130, 6]] : [...l, [sx + (b - .5) * 20, GROND - 60], [sx + 24, 6]];
}
export function akker(hoe, t) {
  const v = VERLIES[hoe], geef = 100 / METHODEN[hoe][1], N = Math.round(geef * 1.05), D = 5.5; let s = '', druppels = '';
  for (let i = 0; i < N; i++) { const z = (i * .618 + .3) % 1, lot = z < METHODEN[hoe][1] ? 'plant' : z < METHODEN[hoe][1] + v.damp ? 'damp' : 'diep', l = weg(hoe, i % 5, lot, toeval(i, 2), toeval(i, 3)), k = (t / D + i / N) % 1, [x, y] = opLijn(l, k * lengte(l)); druppels += stip(x, y, 5, KL[lot], lot === 'damp' ? .9 : 1); }
  s += `<rect width="900" height="${GROND}" fill="#dcebf5"/><circle cx="820" cy="56" r="30" fill="#ffd23f" stroke="#e0a800" stroke-width="3"/><rect y="${GROND}" width="900" height="100" fill="#a07848"/><rect y="${GROND + 100}" width="900" height="110" fill="#7f5c37"/><path d="M0 ${GROND + 100}H900" stroke="#fff" stroke-width="2" stroke-dasharray="10 8" opacity=".7"/>`;
  if (hoe === 'voor') for (const x of [50, 210, 370, 530, 690, 850]) s += `<path d="M${x - 42} ${GROND}Q${x} ${GROND + 52} ${x + 42} ${GROND}Z" fill="${WATER}" stroke="${INKT}" stroke-width="2"/>`;
  if (hoe === 'sproei') s += `<path d="M0 66H900" stroke="#6b7683" stroke-width="10"/>${PX.map(x => `<path d="M${x} 66V78M${x - 12} 80H${x + 12}" stroke="#3d4650" stroke-width="7"/>`).join('')}`;
  if (hoe === 'druppel') s += `<path d="M0 ${GROND - 12}H900" stroke="#23272c" stroke-width="11"/>${PX.map(x => `<circle cx="${x + 12}" cy="${GROND - 7}" r="5" fill="#8fd0ec" stroke="${INKT}"/>`).join('')}`;
  s += PX.map(x => wortels(x, GROND, 1) + plant(x, GROND, 1.25)).join('') + druppels;
  return s + tekst(14, GROND + 92, 'hier zitten de wortels', { m: 19 }) + tekst(14, 408, 'te diep voor de wortels', { m: 19 }) + tekst(14, 30, 'lucht', { m: 19 });
}

/* ---------- balans van een gebied ---------- */
const staat = { peil: 0, saldo: null };
export function gebied(b, regen, gebruik, t, dt) {
  if (staat.saldo !== b.saldo) { staat.saldo = b.saldo; } staat.peil = Math.max(-70, Math.min(70, staat.peil + b.saldo * dt * .06));
  const g = 345 - staat.peil, dik = mm => Math.max(3, mm * .09), W = 236, wel = [[640, 430], [640, 214], [700, 206]];
  const inn = [[0, 176], [90, 205], [200, 226], [330, W]], uit = [[560, W], [760, 240], [900, 250]];
  let regenS = ''; for (let i = 0; i < regen / 12; i++) { const x = 300 + toeval(i, 1) * 270, k = (t * 1.1 + toeval(i, 2)) % 1, y = 88 + k * 142; regenS += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l-3 12" stroke="${DIEP}" stroke-width="3" stroke-linecap="round"/>`; }
  let damp = ''; for (let i = 0; i < b.damp / 14; i++) { const x = 60 + toeval(i, 3) * 200, k = (t * .28 + toeval(i, 4)) % 1; damp += stip(x + Math.sin(k * 7 + i) * 8, 222 - k * 190, 5, '#fff', (1 - k * .7).toFixed(2)); }
  let zak = ''; for (let i = 0; i < 12; i++) { const k = (t * .3 + i / 12) % 1; zak += stip(330 + toeval(i, 5) * 230, 262 + k * Math.max(10, g - 268), 4, WATER); }
  const label = (x, y, n, mm, a) => tekst(x, y, n, { m: 21, a }) + tekst(x, y + 25, `${nl(mm)} mm`, { m: 21, a, k: '#7a3b00' });
  return `<rect width="900" height="460" fill="#dcebf5"/><path d="M0 150L60 90L130 150L190 200L330 250H900V460H0Z" fill="#8fae6a" stroke="${INKT}" stroke-width="2"/><path d="M60 90L38 112L58 108L74 118L82 109Z" fill="#fff"/><path d="M0 268H900V460H0Z" fill="#b08a58"/>
    <path d="M0 ${g}Q225 ${g - 12} 450 ${g}T900 ${g}V460H0Z" fill="#4f7f97"/><path d="M0 ${g}Q225 ${g - 12} 450 ${g}T900 ${g}" fill="none" stroke="#cfeaf6" stroke-width="3"/><path d="M0 345H900" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>
    <path d="${lijnpad(inn)}" fill="none" stroke="${INKT}" stroke-width="${dik(b.rivierIn) + 5}"/><path d="${lijnpad(uit)}" fill="none" stroke="${INKT}" stroke-width="${dik(b.rivierUit) + 5}"/><path d="M300 ${W - 4}Q450 ${W + 40} 600 ${W - 4}Z" fill="${WATER}" stroke="${INKT}" stroke-width="2"/><path d="${lijnpad(inn)}" fill="none" stroke="${WATER}" stroke-width="${dik(b.rivierIn)}"/><path d="${lijnpad(uit)}" fill="none" stroke="${WATER}" stroke-width="${dik(b.rivierUit)}"/>
    ${stroom(inn, 9, t, { v: 70, r: 3.5 })}${stroom(uit, 6, t, { v: 70, r: 3.5 })}${boom(240, 232, .9)}${boom(290, 246, .7)}
    <path d="${lijnpad(wel)}" fill="none" stroke="${INKT}" stroke-width="${dik(gebruik) + 7}"/><path d="${lijnpad(wel)}" fill="none" stroke="#cfe8f3" stroke-width="${dik(gebruik) + 2}"/>${gebruik ? stroom(wel, gebruik / 22 + 1, t, { v: 60, r: 4, kleur: DIEP }) : ''}${[715, 768, 820].map((x, i) => huisje(x, 232, .95, ['#d9a583', '#c9a27a', '#b9c2cc'][i])).join('')}
    ${wolk(430, 56, 1.5)}${regenS}${damp}${zak}
    ${label(610, 70, 'neerslag', regen)}${label(14, 262, 'rivier erin', b.rivierIn)}${label(886, 284, 'rivier eruit', b.rivierUit, 'end')}${label(14, 30, 'verdamping', b.damp)}${label(886, 140, 'gebruik', gebruik, 'end')}
    ${tekst(450, 440, 'grondwater', { m: 22, a: 'middle', k: '#fff', rand: '#2b5468' })}`;
}

/* ---------- stuwdam ---------- */
export const MAAND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
export const maandNu = t => (t * .8) % 12;
export function stuwbeeld(spreiden, aftap, t) {
  const m = maandNu(t), i = Math.floor(m), f = m - i, tus = r => r[i] + (r[(i + 1) % 12] - r[i]) * f, uit = dam(spreiden, aftap), vol = stuwmeer(spreiden, aftap), q = tus(uit), inn = tus(RIVIER), zelf = tus(RIVIER) * aftap / 100, v = tus(vol);
  const y = 318 - v * 170, vloer = [[0, 96], [150, 196], [300, 300], [470, 372]], opVloer = yy => { for (let k = 1; k < vloer.length; k++) if (yy <= vloer[k][1]) { const [a, b] = vloer[k - 1], [c, d] = vloer[k]; return a + (c - a) * (yy - b) / (d - b); } return 470; };
  const kant = opVloer(y), beek = [...vloer.filter(p => p[0] < kant), [kant, y]], hoog = Math.max(4, q * .34), rb = [[520, 366], [600, 380 - hoog / 2], [900, 386 - hoog / 2]], kan = [[436, 356], [436, 176], [580, 176], [850, 176]], genoeg = q >= 20;
  return `<rect width="900" height="430" fill="#dcebf5"/><path d="M470 430V150Q620 70 760 110T900 90V430Z" fill="#a9b98a" stroke="${INKT}" stroke-width="2"/><path d="M570 184H880L890 228H560Z" fill="${aftap ? '#6faa4e' : '#cdb77c'}" stroke="${INKT}" stroke-width="2"/>${[610, 670, 730, 790, 850].map(x => `<path d="M${x} 226L${x + 2} 186" stroke="${aftap ? '#3f7a2f' : '#a18a4e'}" stroke-width="5"/>`).join('')}
    <path d="M0 96L150 196L300 300L470 372H900V430H0Z" fill="#9b8a6a" stroke="${INKT}" stroke-width="2"/>
    <path d="${lijnpad([[kant, y], ...vloer.filter(p => p[0] > kant), [470, y]])}Z" fill="${WATER}"/><path d="M${kant} ${y}H470" stroke="#e6f6fd" stroke-width="3"/>
    <path d="${lijnpad(beek)}" transform="translate(0 -${(inn * .1 + 2).toFixed(1)})" fill="none" stroke="${WATER}" stroke-width="${(inn * .2 + 4).toFixed(1)}"/>${stroom(beek.map(p => [p[0], p[1] - inn * .1 - 2]), 4 + inn / 9, t, { v: 90, r: 3.5 })}
    ${aftap ? `<path d="${lijnpad(kan)}" fill="none" stroke="${INKT}" stroke-width="15"/><path d="${lijnpad(kan)}" fill="none" stroke="#cfe8f3" stroke-width="10"/>${stroom(kan, 2 + zelf / 4, t, { v: 60, r: 4, kleur: DIEP })}` : ''}
    <path d="M466 372L478 118H508L540 372Z" fill="#b9c0c7" stroke="${INKT}" stroke-width="3"/><path d="M462 350H548" stroke="${INKT}" stroke-width="24"/><path d="M460 350H550" stroke="${WATER}" stroke-width="17"/><rect x="494" y="${338 - q * .16}" width="9" height="24" fill="#c65f46" stroke="${INKT}" stroke-width="2"/><path d="M498 118V338" stroke="#c65f46" stroke-width="3"/>
    <path d="M546 341Q568 346 580 ${386 - hoog}H900V386H546Z" fill="${WATER}"/>${stroom([[440, 350], [548, 350], ...rb.slice(1)], 5 + q / 6, t, { v: 60 + q, r: 3.5 })}
    <path d="M600 386H900V430H600Z" fill="#9b8a6a"/><path d="M700 414H890" stroke="${genoeg ? '#6faa4e' : '#d9b54a'}" stroke-width="22"/>${[720, 760, 800, 840, 876].map(x => plant(x, 412, .42, genoeg ? '#4f8f3d' : '#b08a2a')).join('')}
    ${tekst(14, 408, `In ${MAAND[i]}`, { m: 26 })}${tekst(250, 180, 'stuwmeer', { a: 'middle' })}${tekst(886, 166, aftap ? `eigen akkers: ${nl(zelf)}` : 'eigen akkers: niets', { a: 'end', m: 21 })}${tekst(886, 330, `naar beneden: ${nl(q)}`, { a: 'end', m: 21, k: genoeg ? INKT : '#b3261e' })}${tekst(886, 296, genoeg ? 'genoeg water' : 'te droog', { a: 'end', m: 21, k: genoeg ? '#2f6b1f' : '#b3261e' })}`;
}
