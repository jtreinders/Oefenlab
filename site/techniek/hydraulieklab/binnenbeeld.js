// Bewegende doorsneden van de onderdelen in het hefplatform, op dezelfde plek en met dezelfde aansluitingen als de symbolen.
// Functioneel en niet op schaal. Het model (kern.js) bepaalt druk, stand en stroming; hier wordt alleen getekend.
import {LEIDINGEN} from './leidingen.js';
const INK = '#16233b', STAAL = '#a9b6c4', LICHT = '#d5dde6', OLIE = '#d97706', DRUK = '#dc2626', RETOUR = '#2563eb';
const f = v => (+v).toFixed(1);
const licht = k => ({[OLIE]: '#fde3bd', [DRUK]: '#fecaca', [RETOUR]: '#cfe0fb'})[k] || '#e5e7eb';
const pad = p => 'M' + p.map(q => q.join(' ')).join('L');

/** Hoe ver de schuif verschoven is. Bij heffen gaat hij naar links, bij zakken naar rechts. */
export const SCHUIF = Object.freeze({uit: -11, midden: 0, in: 11});
/** De poorten langs de boring: twee retourholtes, A, P en B. */
export const BORING = Object.freeze({T1: 150, A: 178, P: 206, B: 234, T2: 262, poort: 4, land: 6});
/** De kanalen in de onderdelen. Begin en eind liggen op de aansluitingen van het schema. */
const P = LEIDINGEN.drukA[0], A = LEIDINGEN.drukA[1], B = LEIDINGEN.drukB[1], T = LEIDINGEN.retourB[1];
export const BINNEN = Object.freeze({
  drukA: [P, [194, 282], [206, 282], [206, 269], [178, 269], [178, 256], [194, 256], A],
  drukB: [P, [194, 282], [206, 282], [206, 269], [234, 269], [234, 256], [218, 256], B],
  retourB: [B, [218, 256], [234, 256], [234, 269], [262, 269], [262, 289], [218, 289], T],
  retourA: [A, [194, 256], [178, 256], [178, 269], [150, 269], [150, 289], [218, 289], T],
  midden: [P, [194, 282], [218, 282], T],
  overdrukDoor: [[160, 318], [160, 323], [169, 330], [169, 339], [160, 345], [160, 348]]
});

function tandwiel(x, y, hoek, n = 9, R = 13, r = 9) {
  const p = [];
  for (let i = 0; i < n; i++) for (const [d, s] of [[-.36, r], [-.17, R], [.17, R], [.36, r]]) { const a = hoek + (i + d) * 2 * Math.PI / n; p.push(f(x + s * Math.cos(a)) + ' ' + f(y + s * Math.sin(a))); }
  return `<path d="M${p.join('L')}Z" fill="${STAAL}" stroke="${INK}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="3.4" fill="${LICHT}" stroke="${INK}"/><path d="M${x} ${y}L${f(x + 7 * Math.cos(hoek))} ${f(y + 7 * Math.sin(hoek))}" stroke="${INK}" stroke-width="1.4"/>`;
}
/** Tandwielpomp: de olie reist in de tandholtes langs de buitenwand van onder (zuigkant) naar boven (perskant). */
export function pomp(tijd, kP) {
  const a = tijd * 2.4, L = [99, 330], R = [121, 330]; let s = '';
  s += `<path d="M105 313H115V317H126Q138 317 138 330T126 343H115V348H105V343H94Q82 343 82 330T94 317H105Z" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`;
  s += `<path d="M106 312H114V318H125Q136.50 318 136.50 330H83.50Q83.50 318 95 318H106Z" fill="${licht(kP)}"/><path d="M106 349H114V342H125Q136.50 342 136.50 330H83.50Q83.50 342 95 342H106Z" fill="${licht(OLIE)}"/>`;
  s += tandwiel(...L, a) + tandwiel(...R, -a);
  for (let i = 0; i < 9; i++) for (const [c, teken] of [[L, 1], [R, -1]]) {
    const h = teken * a + (i + .5) * 2 * Math.PI / 9, x = Math.cos(h), y = Math.sin(h);
    if (teken * x > .35) continue; // in het midden grijpen de tanden in elkaar: daar past geen olie
    s += `<circle cx="${f(c[0] + 11.30 * x)}" cy="${f(c[1] + 11.30 * y)}" r="1.90" fill="${y > -.35 ? OLIE : kP}"/>`;
  }
  return `<g data-deel="pomp">${s}</g>`;
}
/** Elektromotor van opzij: de rotor draait tussen de spoelen en drijft de as van de pomp aan. */
export function motor(tijd) {
  let s = `<path d="M70 330H92" stroke="${INK}" stroke-width="6"/><path d="M70 330H92" stroke="${LICHT}" stroke-width="3"/><rect x="32" y="311" width="40" height="38" rx="4" fill="#dce4ec" stroke="${INK}" stroke-width="2.2"/>`;
  for (const y of [314, 339]) s += `<rect x="38" y="${y}" width="28" height="7" rx="3" fill="#c8793a" stroke="${INK}"/><path d="M43 ${y}v7m5-7v7m5-7v7m5-7v7" stroke="#7c3f14" stroke-width="1"/>`;
  s += `<rect x="40" y="322.50" width="24" height="15" fill="${STAAL}" stroke="${INK}" stroke-width="1.2"/><path d="M34 330H40M64 330H72" stroke="${INK}" stroke-width="3.50"/>`;
  for (let i = 0; i < 6; i++) { const h = tijd * 2.4 + i * Math.PI / 3; if (Math.cos(h) > 0) s += `<path d="M41 ${f(330 - 7 * Math.sin(h))}H63" stroke="${INK}" stroke-width="${f(.6 + 1.2 * Math.cos(h))}"/>`; }
  return `<g data-deel="motor">${s}</g>`;
}
const veer = (x, y0, y1, b = 5, n = 8) => { let d = `M${x} ${f(y0)}`; for (let i = 1; i < n; i++) d += `L${x + (i % 2 ? b : -b)} ${f(y0 + (y1 - y0) * i / n)}`; return d + `L${x} ${f(y1)}`; };
/** Overdrukventiel: de veer drukt de kogel op de zitting; is de druk te hoog, dan gaat de kogel omlaag en stroomt olie erlangs. */
export function overdruk(open, kP) {
  const y = open ? 335 : 328.5, k = open ? DRUK : kP;
  return `<g data-deel="overdruk"><rect x="143" y="313" width="34" height="42" rx="3" fill="${LICHT}" stroke="${INK}" stroke-width="2"/>
    <path d="M156 313V324L148 329V347L156 351V355H164V351L172 347V329L164 324V313Z" fill="${open ? '#cfe0fb' : '#eef2f7'}" stroke="${INK}" stroke-width="1.4"/><path d="M156.70 313V324H163.30V313Z" fill="${licht(k)}"/>
    <path d="${veer(160, y + 5, 350)}" fill="none" stroke="${INK}" stroke-width="1.50"/><path d="M153 350H167" stroke="${INK}" stroke-width="2"/>
    <circle data-kogel="${open ? 'open' : 'dicht'}" cx="160" cy="${y}" r="5.60" fill="${STAAL}" stroke="${INK}" stroke-width="1.50"/></g>`;
}
/** Retourfilter: olie gaat door het gaas, vuil blijft erop liggen. */
export function filter(tijd, stroomt) {
  let s = `<rect x="204" y="312" width="28" height="34" rx="5" fill="${LICHT}" stroke="${INK}" stroke-width="2"/><rect x="207" y="315" width="22" height="28" rx="3" fill="#cfe0fb"/><path d="M207 333l2.75-5l2.75 5l2.75-5l2.75 5l2.75-5l2.75 5l2.75-5l2.75 5" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round" stroke-dasharray=".8 .3"/>`;
  s += [[210, 328], [213.50, 326.50], [221, 327], [226, 328]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.50" fill="#4a3b2a"/>`).join('');
  if (stroomt) for (let i = 0; i < 3; i++) { const u = (tijd * .35 + i / 3) % 1; s += `<circle cx="${212 + i * 6}" cy="${f(316 + Math.min(1, u * 1.6) * 11)}" r="1.50" fill="#4a3b2a"/>`; }
  return `<g data-deel="filter">${s}</g>`;
}
/** Manometer met bourdonbuis: onder druk strekt de gebogen buis zich een beetje en trekt hij de wijzer mee. */
export function manometer(deel) {
  const u = Math.max(0, Math.min(1, deel)), h = Math.PI * (.1 + .8 * u), k = u > .02 ? DRUK : RETOUR;
  const X = f(29.50 - 3 * u), Y = f(221 - 4 * u);
  const buis = `M40 235V229Q52 228 52 217Q52 ${f(205 - u)} 40 ${f(205 - u)}Q${f(29 - 2 * u)} ${f(205 - u)} ${X} ${Y}`;
  let s = `<circle cx="40" cy="217" r="18" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="${buis}" fill="none" stroke="${INK}" stroke-width="5"/><path d="${buis}" fill="none" stroke="${licht(k)}" stroke-width="2.80"/>`;
  s += `<path d="M${X} ${Y}L40 217" stroke="#64748b" stroke-width="1.20"/><path d="M40 217L${f(40 - 13 * Math.cos(h))} ${f(217 - 13 * Math.sin(h))}" stroke="${DRUK}" stroke-width="2.50"/><circle cx="40" cy="217" r="2.50" fill="${INK}"/>`;
  return `<g data-deel="manometer">${s}</g>`;
}
/** 4/3-stuurventiel: een schuif met twee afdichtranden verbindt P en T met A en B. De spoel die aan staat trekt de schuif. */
export function stuurventiel(stand) {
  const d = SCHUIF[stand], mid = stand === 'midden', kan = (p, k) => `<path d="${pad(p)}" fill="none" stroke="${INK}" stroke-width="7.40" stroke-linejoin="round"/><path d="${pad(p)}" fill="none" stroke="${licht(k)}" stroke-width="5" stroke-linejoin="round"/>`;
  const G = '#9ca3af', kA = stand === 'uit' ? DRUK : stand === 'in' ? RETOUR : G, kB = stand === 'in' ? DRUK : stand === 'uit' ? RETOUR : G, kP = mid ? RETOUR : DRUK;
  let s = '';
  for (const [x, aan] of [[108, stand === 'uit'], [286, stand === 'in']]) s += `<rect x="${x}" y="258" width="18" height="22" rx="2" fill="${aan ? '#f5b942' : '#e5e7eb'}" stroke="${INK}" stroke-width="1.50"/><path d="M${x + 4} 258v22m5-22v22m5-22v22" stroke="${aan ? '#8a4b0b' : '#94a3b8'}" stroke-width="1.50"/>`;
  s += `<rect x="124" y="247" width="164" height="50" rx="4" fill="${LICHT}" stroke="${INK}" stroke-width="2"/>`;
  s += kan([[150, 275], [150, 289], [262, 289], [262, 275]], RETOUR) + kan([[194, 282], [218, 282], [218, 296]], mid ? RETOUR : G) + kan([[218, 286], [218, 296]], RETOUR);
  s += kan([[194, 296], [194, 282], [206, 282], [206, 275]], kP) + kan([[178, 264], [178, 256], [194, 256], [194, 248]], kA) + kan([[234, 264], [234, 256], [218, 256], [218, 248]], kB);
  // De boring: tussen de twee afdichtranden staat de pompdruk, aan de buitenkant de retour.
  s += `<rect x="130" y="262" width="152" height="14" fill="#cfe0fb" stroke="${INK}" stroke-width="1.50"/><rect x="${178 + d}" y="262.70" width="56" height="12.60" fill="${licht(kP)}"/>`;
  for (const [x, y] of [[178, 260], [234, 260], [206, 274], [150, 274], [262, 274]]) s += `<path d="M${x - 2.50} ${y + 2}h5" stroke="#fff" stroke-width="2.50"/>`;
  const v = (a, b) => { let p = `M${a} 269`; for (let i = 1; i < 8; i++) p += `L${f(a + (b - a) * i / 8)} ${i % 2 ? 264.50 : 273.50}`; return p + `L${b} 269`; };
  s += `<path d="${v(131, 144 + d)}${v(268 + d, 281)}" fill="none" stroke="${INK}" stroke-width="1.30"/>`;
  s += `<g data-schuif="${stand}" transform="translate(${d} 0)"><rect x="144" y="266" width="124" height="6" rx="1" fill="${STAAL}" stroke="${INK}" stroke-width="1.20"/>${[178, 234].map(x => `<rect x="${x - 6}" y="262.50" width="12" height="13" fill="#7f8fa1" stroke="${INK}" stroke-width="1.40"/>`).join('')}</g>`;
  // Het klepje in de doorgang van P naar T beweegt mee met de schuif en is alleen in de middenstand open.
  if (!mid) s += `<rect x="209.50" y="278.50" width="5" height="7" fill="#7f8fa1" stroke="${INK}" stroke-width="1.20"/>`;
  return `<g data-deel="ventiel">${s}</g>`;
}
/** Uitsnede (viewBox) voor de loep per onderdeel. */
export const LOEP = Object.freeze({
  ventiel: '100 236 212 76', pomp: '76 300 68 56', overdruk: '132 302 56 60', filter: '194 302 48 52', manometer: '14 192 52 50', motor: '26 304 70 52'
});
/** Wat je op dit moment in het onderdeel ziet gebeuren. */
export function uitlegBinnen(deel, stand, r) {
  if (deel === 'motor') return 'Stroom door de spoelen laat de rotor draaien. De as drijft een tandwiel van de pomp aan.';
  if (deel === 'pomp') return 'De tandwielen draaien tegen elkaar in. Olie gaat in de holtes tussen de tanden langs de buitenwand omhoog. In het midden grijpen de tanden in elkaar, dus de olie kan daar bijna niet terug. Zet het debiet hoger: dan draait de pomp sneller.';
  if (deel === 'overdruk') return r.overdruk ? 'De druk is hoog genoeg om de kogel weg te duwen. De veer wordt ingedrukt en de olie stroomt langs de kogel naar de tank.' : 'De veer drukt de kogel op de zitting. Het ventiel is dicht: er gaat geen olie doorheen.';
  if (deel === 'filter') return r.overdruk ? 'Er komt nu geen olie door het filter: alle olie gaat via het overdrukventiel naar de tank.' : 'De olie gaat door het gaas terug naar de tank. Vuil blijft op het gaas liggen.';
  if (deel === 'manometer') return r.p > 0 ? 'De olie duwt van binnen tegen de gebogen buis. Die strekt zich een beetje en trekt de wijzer mee.' : 'Er is bijna geen druk. De gebogen buis staat in rust en de wijzer wijst nul aan.';
  if (stand === 'midden') return 'De veren houden de schuif in het midden. De twee dikke randen sluiten A en B af, dus de last blijft hangen. De olie van de pomp gaat van P direct naar T.';
  const [waar, druk, terug] = stand === 'uit' ? ['links', 'A', 'B'] : ['rechts', 'B', 'A'];
  return `De spoel ${waar} trekt de schuif naar ${waar}. Nu is P verbonden met ${druk} en ${terug} met T.` + (r.overdruk ? ' De olie gaat nu toch niet verder: hij loopt via het overdrukventiel weg.' : '');
}
