/* Structuur van het staal naast de las. Rekenkern (geen DOM) en doorsnede.
   Warmte: bewegende lijnbron volgens Rosenthal op een plaat met eindige dikte. De koude onderkant laat geen warmte door;
   dat zit in het model als spiegelbronnen op 2·n·d. Hardheid: gepubliceerde formules van Kasuya e.a. (Nippon Steel
   Technical Report 65, 1995), zonder de kleine termen voor boor en korrelgrootte. Het blijft een lesmodel. */
import {les, choice, range, metric, begrens} from '../productietechniek/les.js';
import {getalStap, keuzeStap} from '../oefenen/motor.js';
import {c, lijn, metLabels, pad, r, repeat, text, werkvloer} from '../productietechniek/beeld.js';

const LAMBDA = .028, RHOC = .005, A = LAMBDA / RHOC;   // W/(mm·K), J/(mm³·K), mm²/s
export const SMELT = 1500, GROF = 1100;
export const STALEN = {
  'Constructiestaal S235': {C:.12, Mn:.8, Si:.2, ac1:720, ac3:860},
  'Sterker constructiestaal S355': {C:.18, Mn:1.4, Si:.4, ac1:720, ac3:840},
  'Koolstofstaal C45': {C:.45, Mn:.65, Si:.25, ac1:720, ac3:780}
};
const namen = Object.keys(STALEN);

/** Temperatuur (°C) op afstand x en diepte z (mm), t seconden nadat de toorts voorbij is. Q in J/mm. */
export function temperatuur(x, z, t, Q, d, T0) {
  if (t <= 0) return T0;
  const N = Math.min(6, Math.ceil(Math.sqrt(20 * A * t) / d));   // verder weg telt een spiegelbron niet meer mee
  let som = 0;
  for (let n = -N; n <= N; n++) som += Math.exp(-(x * x + (z - 2 * n * d) ** 2) / (4 * A * t));
  return T0 + Q / (2 * Math.PI * LAMBDA * t) * som;
}
const TIJDEN = Array.from({length: 90}, (_, i) => .04 * 1.115 ** i);
/** Hoogste temperatuur op een punt. Zonder onderkant valt de piek op r²/4a; door de onderkant kan hij later komen. */
export function piek(x, z, Q, d, T0) {
  let hoogst = T0, t = Math.max(1e-4, (x * x + z * z) / (4 * A)) * .95;
  for (let i = 0; i < 32; i++, t *= 1.1) hoogst = Math.max(hoogst, temperatuur(x, z, t, Q, d, T0));
  return hoogst;
}

/** Afstand langs een straal (hoek vanaf het oppervlak) waar de piektemperatuur T is. */
function straal(hoek, T, Q, d, T0) {
  let a = .2, b = 40;
  const co = Math.cos(hoek), si = Math.sin(hoek);
  if (si > .01) b = Math.min(b, d / si);
  if (piek(b * co, b * si, Q, d, T0) > T) return b;
  for (let i = 0; i < 11; i++) { const m = (a + b) / 2; piek(m * co, m * si, Q, d, T0) > T ? a = m : b = m; }
  return (a + b) / 2;
}
export function afkoeltijd(x, Q, d, T0) {
  // Laatste moment boven 800 °C en boven 500 °C op dit punt.
  const laatst = T => {
    let hoog = -1;
    TIJDEN.forEach((t, i) => { if (temperatuur(x, 0, t, Q, d, T0) >= T) hoog = i; });
    if (hoog < 0) return NaN;
    let a = TIJDEN[hoog], b = TIJDEN[Math.min(hoog + 1, TIJDEN.length - 1)];
    for (let i = 0; i < 24; i++) { const m = (a + b) / 2; temperatuur(x, 0, m, Q, d, T0) >= T ? a = m : b = m; }
    return a;
  };
  return laatst(500) - laatst(800);
}

/** Hardheid (HV) en martensietaandeel van staal dat austeniet was en in t85 seconden van 800 naar 500 °C koelt. */
export function harding(staal, t85) {
  const {C, Mn, Si} = staal;
  const tM = Math.exp(10.6 * (C + Si / 24 + Mn / 6) - 4.8), tB = Math.exp(6.2 * (C + Mn / 3.6) + .87);
  const tF = Math.exp(8.74 * (C + .28 * Mn) - .19), tA = Math.exp(.99 * (C + 1.14 * Mn) + 4.5);
  const ce = C + Si / 24 + Mn / 5;
  const m = begrens(.5 - .455 * Math.atan(4 * Math.log(t85 / tM) / Math.log(tB / tM) - 2));
  const f = tA > tF ? Math.min(1 - m, begrens(.5 + .455 * Math.atan(4 * Math.log(t85 / tF) / Math.log(tA / tF) - 2))) : 0;
  const zacht = 90.9 * ce + 114;
  return {martensiet: m, zacht, hv: m * (884 * C * (1 - .3 * C * C) + 294) + f * zacht + (1 - m - f) * (197 * ce + 117)};
}

const bewaard = new Map();
function basis(p) {
  const sleutel = [p.staal, p.warmte, p.dikte, p.voorwarm].join('|');
  if (!bewaard.has(sleutel)) {
    const s = STALEN[p.staal], Q = p.warmte * 1000, d = p.dikte, T0 = p.voorwarm;
    const lijnen = [SMELT, GROF, s.ac3, s.ac1].map(T => repeatHoek(h => straal(h, T, Q, d, T0)));
    const smeltrand = lijnen[0][0], t85 = afkoeltijd(smeltrand, Q, d, T0);
    if (bewaard.size > 300) bewaard.clear();
    bewaard.set(sleutel, {s, Q, d, T0, lijnen, smeltrand, rand: lijnen[3][0], t85, ...harding(s, t85)});
  }
  return bewaard.get(sleutel);
}
const HOEKEN = 11;
const repeatHoek = f => Array.from({length: HOEKEN}, (_, i) => f(i / (HOEKEN - 1) * Math.PI / 2));

export const ZONES = ['Gesmolten en gestold', 'Grofkorrelige zone', 'Fijnkorrelige zone', 'Gedeeltelijk omgezet', 'Onveranderd basismetaal'];
export const zoneBij = (T, s) => T >= SMELT ? 0 : T >= GROF ? 1 : T >= s.ac3 ? 2 : T >= s.ac1 ? 3 : 4;
const hardheidBij = (T, b) => {
  const z = zoneBij(T, b.s);
  if (z === 4) return b.zacht;
  if (z === 3) return b.zacht + (b.hv - b.zacht) * .6 * (T - b.s.ac1) / (b.s.ac3 - b.s.ac1);
  return b.zacht + (b.hv - b.zacht) * (.6 + .4 * begrens((T - b.s.ac3) / (GROF - b.s.ac3)));
};

const DUUR = 12;
export function structuurModel(p, t) {
  const b = basis(p), x = b.smeltrand + .05 + p.afstand;
  const Tp = piek(x, 0, b.Q, b.d, b.T0);
  const as = [20, 40, 60, 100, 200, 400, 800].find(m => m >= 3.2 * b.t85) ?? 800;
  const klok = t % DUUR, echt = as * begrens((klok - .5) / 9) ** 2;
  const nu = temperatuur(x, 0, echt, b.Q, b.d, b.T0);
  let top = 0; for (let i = 0; i <= 40; i++) top = Math.max(top, temperatuur(x, 0, echt * i / 40, b.Q, b.d, b.T0));
  const zone = zoneBij(Tp, b.s);
  return {...b, x, Tp, as, klok, echt, nu, top, zone, zoneNaam: ZONES[zone], breedte: b.rand - b.smeltrand,
    hardheid: hardheidBij(Tp, b), austeniet: zone < 4 && top >= b.s.ac1 && nu > 480};
}
export const scheurkans = hv => hv >= 450 ? 'Hoog' : hv >= 350 ? 'Verhoogd' : 'Laag';

/* ---------- tekenen ---------- */
const KLEUR = ['#d9a47e', '#8f6aa3', '#6f9cc4', '#b7cfa8', '#dde3e9'];
const SCHAAL = 10, MIDDEN = 172, BOVEN = 92;
const omtrek = (straling, sch, mx, my) => {
  const p = straling.map((s, i) => { const h = i / (HOEKEN - 1) * Math.PI / 2; return [s * Math.cos(h) * sch, s * Math.sin(h) * sch]; });
  const rechts = p.map(([x, y]) => `${(mx + x).toFixed(1)} ${(my + y).toFixed(1)}`), links = [...p].reverse().map(([x, y]) => `${(mx - x).toFixed(1)} ${(my + y).toFixed(1)}`);
  return `M${rechts.join('L')}L${links.join('L')}Z`;
};
/** Vaste korrelkaart: verspringende zeshoeken met kleine, vaste afwijkingen. */
function korrels(cx, cy, straalPx, maat, teken) {
  const uit = [], ruis = (i, j, k) => { const v = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v) - .5; };
  const punt = (i, j) => [cx + (i + (j & 1) / 2) * maat, cy + j * maat * .866];
  const n = Math.ceil(straalPx / maat) + 1;
  // Hoekpunt = midden van drie buurkorrels, met een vaste verschuiving per hoekpunt.
  const hoek = (a, b2, d) => { const [x, y] = [0, 1].map(k => (a[k] + b2[k] + d[k]) / 3); const i = Math.round(x * 7), j = Math.round(y * 7); return [x + ruis(i, j, 1) * maat * .3, y + ruis(i, j, 2) * maat * .3]; };
  for (let j = -n - 1; j <= n + 1; j++) for (let i = -n - 1; i <= n + 1; i++) {
    const m = punt(i, j); if (Math.hypot(m[0] - cx, m[1] - cy) > straalPx + maat) continue;
    const o = j & 1 ? 1 : 0;
    const buren = [[i + 1, j], [i + o, j + 1], [i + o - 1, j + 1], [i - 1, j], [i + o - 1, j - 1], [i + o, j - 1]].map(q => punt(...q));
    const h = buren.map((q, k) => hoek(m, q, buren[(k + 1) % 6]));
    uit.push(teken(h.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L'), m, Math.abs(ruis(i, j, 3)) * 2, i, j));
  }
  return uit.join('');
}
function micro(s, cx, cy, R, id) {
  const warmNu = s.austeniet, klaar = s.top >= s.s.ac1 && !warmNu;
  const z = klaar || warmNu ? s.zone : 4;
  const groei = begrens((s.top - s.s.ac3) / 520);
  const maat = z === 4 || z === 3 ? 21 : z === 0 ? 34 : warmNu ? 9 + 25 * groei : z === 1 ? 33 : 11;
  const mart = klaar && z <= 2 ? s.martensiet : 0;
  const inhoud = z === 0 && s.nu > SMELT ? r(cx - R, cy - R, 2 * R, 2 * R, '#ffbf4c', 0) :
    korrels(cx, cy, R, maat, (h, m, w, i, j) => {
      const deelsNieuw = z === 3 && w > .55;
      const vul = warmNu && (z < 3 || deelsNieuw) ? ['#f3b06b', '#eea25a', '#f6bd80'][(i * i + j * j) % 3] : w > .72 && z > 1 && !deelsNieuw ? '#6f7680' : ['#e8ebee', '#dfe4e8', '#f1f3f5'][(i * i + 2 * j * j) % 3];
      let q = `<path d="M${h}Z" fill="${vul}" stroke="#48566a" stroke-width="1.1"/>`;
      if (w > .72 && z > 1 && !warmNu && !deelsNieuw) q += repeat(3, k => lijn(`M${(m[0] - maat * .28).toFixed(1)} ${(m[1] - 4 + k * 4).toFixed(1)}l${(maat * .56).toFixed(1)} -2`, '#d5dade', .9));
      if (deelsNieuw) q += `<path d="M${h}Z" fill="none" stroke="#48566a" stroke-width="1.1"/>` + c(m[0] - 4, m[1] - 3, 4, 'none', '#6b7a8d') + c(m[0] + 4, m[1] + 3, 4.5, 'none', '#6b7a8d');
      if (mart > .12) q += repeat(Math.round(7 * mart), k => { const a = (w * 3 + (k % 2) * 1.05), l = maat * .34, o = (k - 3 * mart) * maat * .1; return lijn(`M${(m[0] - Math.cos(a) * l - Math.sin(a) * o).toFixed(1)} ${(m[1] - Math.sin(a) * l + Math.cos(a) * o).toFixed(1)}L${(m[0] + Math.cos(a) * l - Math.sin(a) * o).toFixed(1)} ${(m[1] + Math.sin(a) * l + Math.cos(a) * o).toFixed(1)}`, '#4d3b63', 1.5); });
      return q;
    });
  return `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath><g clip-path="url(#${id})">${inhoud}</g><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#283e50" stroke-width="3"/>`;
}
const microNaam = s => s.zone === 0 && s.nu > SMELT ? 'Vloeibaar' : s.austeniet ? 'Heet: austeniet' : s.top >= s.s.ac1 && s.zone < 4 ? s.zone < 3 && s.martensiet > .5 ? 'Koud: veel martensiet' : s.zone === 1 ? 'Koud: grove korrels' : s.zone === 2 ? 'Koud: fijne korrels' : 'Koud: oud en nieuw' : 'Ferriet en perliet';

function plaat(s) {
  const dPx = Math.min(s.d * SCHAAL, 168), onder = BOVEN + dPx, meer = s.d * SCHAAL > 168;
  const klaar = begrens((s.klok - .3) / 1.2);
  return r(20, BOVEN, 304, dPx, '#dde3e9', 0) +
    `<clipPath id="structuurplaat"><rect x="20" y="${BOVEN}" width="304" height="${dPx}"/></clipPath><g clip-path="url(#structuurplaat)" opacity="${klaar.toFixed(2)}">` +
    [3, 2, 1, 0].map(i => pad(omtrek(s.lijnen[i], SCHAAL, MIDDEN, BOVEN), KLEUR[i], '#4b5a6c', .9)).join('') +
    repeat(9, i => { const h = (i + .5) / 9 * Math.PI, k = Math.min(HOEKEN - 1, Math.round(Math.min(h, Math.PI - h) / (Math.PI / 2) * (HOEKEN - 1))), l = s.lijnen[0][k] * SCHAAL; return lijn(`M${(MIDDEN + Math.cos(h) * l).toFixed(1)} ${(BOVEN + Math.sin(h) * l).toFixed(1)}Q${(MIDDEN + Math.cos(h) * l * .55).toFixed(1)} ${(BOVEN + Math.sin(h) * l * .75).toFixed(1)} ${(MIDDEN + Math.cos(h) * l * .2).toFixed(1)} ${(BOVEN + 4).toFixed(1)}`, '#9a6a49', 1); }) + '</g>' +
    pad(`M${MIDDEN - s.smeltrand * SCHAAL} ${BOVEN}Q${MIDDEN} ${BOVEN - 34 * klaar} ${MIDDEN + s.smeltrand * SCHAAL} ${BOVEN}Z`, KLEUR[0], '#4b5a6c', 1) +
    (meer ? pad(`M20 ${onder}q19 -9 38 0t38 0t38 0t38 0t38 0t38 0t38 0t38 0`, 'none', '#526982', 1.6) : '') +
    lijn(`M224 ${onder + 16}h100m-100 -4v8m100 -8v8`, '#314760', 1.5) + text('10 mm', 274, onder + 32);
}
function grafiek(s, x0, y0, b, h) {
  const X = t => x0 + b * t / s.as, Y = T => y0 + h - h * begrens(T / 1600), n = 120;
  const punten = Array.from({length: n + 1}, (_, i) => s.as * (i / n) ** 2);
  const tot = lijst => lijst.map(t => `${X(t).toFixed(1)},${Y(temperatuur(s.x, 0, t, s.Q, s.d, s.T0)).toFixed(1)}`).join(' ');
  return r(x0, y0, b, h, '#fff', 0) + `<rect x="${x0}" y="${Y(800)}" width="${b}" height="${Y(500) - Y(800)}" fill="#f4b03c" opacity=".28"/>` +
    [s.s.ac3, 1100, 1500].map((T, i) => `<path d="M${x0} ${Y(T).toFixed(1)}H${x0 + b}" stroke="${KLEUR[[2, 1, 0][i]]}" stroke-width="2" stroke-dasharray="5 4"/>`).join('') +
    `<polyline points="${tot(punten)}" fill="none" stroke="#9db0c2" stroke-width="2"/><polyline points="${tot(punten.filter(t => t <= s.echt))}" fill="none" stroke="#b54e24" stroke-width="3"/>` +
    c(X(s.echt), Y(s.nu), 5, '#b54e24') + [0, 500, 1000, 1500].map(T => `<text x="${x0 - 6}" y="${Y(T) + 4}" text-anchor="end" style="font-size:12px">${T}</text>`).join('') +
    `<text x="${x0}" y="${y0 + h + 15}" text-anchor="middle" style="font-size:12px">0</text><text x="${x0 + b}" y="${y0 + h + 15}" text-anchor="end" style="font-size:12px">${s.as} s</text><text x="${x0 + b / 2}" y="${y0 + h + 15}" text-anchor="middle" style="font-size:12px">tijd</text><text x="${x0 - 30}" y="${y0 - 6}" style="font-size:12px">°C</text>`;
}
function hardheidslijn(s) {
  const x0 = 70, b = 520, y0 = 40, h = 236, X = x => x0 + b * (x + 14) / 28, Y = v => y0 + h - h * (v - 100) / 700;
  const zijde = kant => Array.from({length: 60}, (_, i) => s.smeltrand + .05 + i * (14 - s.smeltrand) / 59).filter(x => x <= 14).map(x => `${X(kant * x).toFixed(1)},${Y(hardheidBij(piek(x, 0, s.Q, s.d, s.T0), s)).toFixed(1)}`).join(' ');
  const band = (a, z, k) => [-1, 1].map(q => { const p = X(q * Math.min(14, a)), o = X(q * Math.min(14, z)); return `<rect x="${Math.min(p, o).toFixed(1)}" y="${y0}" width="${Math.abs(p - o).toFixed(1)}" height="${h}" fill="${k}" opacity=".38"/>`; }).join('');
  return werkvloer() + r(x0, y0, b, h, '#fff', 0) + band(0, s.lijnen[0][0], KLEUR[0]) + band(s.lijnen[0][0], s.lijnen[1][0], KLEUR[1]) + band(s.lijnen[1][0], s.lijnen[2][0], KLEUR[2]) + band(s.lijnen[2][0], s.lijnen[3][0], KLEUR[3]) +
    `<path d="M${x0} ${Y(350)}h${b}" stroke="#b3261e" stroke-width="2" stroke-dasharray="7 5"/>` + text('350 HV', x0 + b - 6, Y(350) - 6, 'end') +
    [1, -1].map(k => `<polyline points="${zijde(k)}" fill="none" stroke="#3f2f5c" stroke-width="3.5"/>`).join('') +
    c(X(Math.min(14, s.x)), Y(s.hardheid), 6, '#b54e24') + [200, 400, 600, 800].map(v => text(v, x0 - 8, Y(v) + 5, 'end')).join('') + [-10, -5, 0, 5, 10].map(v => text(Math.abs(v), X(v), y0 + h + 20)).join('') +
    text('afstand tot het midden van de las (mm)', 330, y0 + h + 42) + text('hardheid (HV)', 20, 26, 'start') + text('las', X(0), y0 + 20);
}
function structuur(p, s, t, v) {
  if (v.overlay === 'Hardheid over de las') return hardheidslijn(s);
  const mx = MIDDEN + s.x * SCHAAL, tekening = werkvloer() + plaat(s);
  if (v.overlay === 'Korrels vergroot') return werkvloer() + micro(s, 216, 170, 138, 'korrelgroot') + text(microNaam(s), 216, 336) + grafiek(s, 424, 70, 190, 190) + text('temperatuur van dit punt', 520, 46);
  return tekening + lijn(`M${mx.toFixed(1)} ${BOVEN}L404 88`, '#314760', 1.4) + c(mx, BOVEN + 3, 5, '#fff', '#283e50') + micro(s, 474, 92, 70, 'korrelklein') + text(microNaam(s), 474, 186) + grafiek(s, 398, 212, 216, 112) +
    metLabels([['Gestolde las', 30, 36, MIDDEN - 10, BOVEN + 8], ['Smeltlijn', 30, 62, MIDDEN - s.smeltrand * SCHAAL, BOVEN + 3],
      ['Warmte-beïnvloede zone', 24, 340, MIDDEN - (s.smeltrand + s.rand) / 2 * SCHAAL * .75, BOVEN + Math.min(s.d * SCHAAL - 6, (s.smeltrand + s.rand) / 2 * SCHAAL * .66)], ['Meetpunt', 262, 36, mx, BOVEN + 3]]);
}

const vast = {staal: namen[1], warmte: 1.2, dikte: 20, voorwarm: 20, afstand: .5};
export const structuurModule = les({
  id: 'lasstructuur', title: 'Staal naast de las', summary: 'Meet hoe heet een punt naast de las wordt. Kijk wat dat doet met de korrels en de hardheid.',
  overlays: ['Overzicht', 'Korrels vergroot', 'Hardheid over de las'],
  inputs: [choice('staal', 'Staalsoort', namen), range('warmte', 'Warmte-inbreng', 'kJ/mm', 1.2, .6, 2, .1), range('dikte', 'Plaatdikte', 'mm', 20, 10, 40, 2),
    range('voorwarm', 'Voorverwarmen tot', '°C', 20, 20, 220, 20), range('afstand', 'Meetpunt, afstand tot de smeltlijn', 'mm', .5, 0, 8, .25)],
  model: structuurModel, draw: structuur,
  metrics: s => [metric('Zone van het meetpunt', s.zoneNaam), metric('Hoogste temperatuur', s.Tp, '°C', 0), metric('Afkoeltijd van 800 naar 500 °C', s.t85, 's', 1),
    metric('Geschatte hardheid', s.hardheid, 'HV', 0), metric('Breedte warmtezone', s.breedte, 'mm', 1), metric('Kans op koudscheuren', scheurkans(s.hv))],
  steps: [
    ['Drie gebieden', 'In het midden is het metaal gesmolten en weer gestold. Daarnaast ligt de <b>warmte-beïnvloede zone</b>: het staal smolt niet, maar werd wel zo heet dat de structuur veranderde. Verder weg is het staal onveranderd.', 11, 'Overzicht', vast],
    ['Vlak naast de smeltlijn', 'Hier wordt het staal heter dan ongeveer 1100 °C. Alle korrels veranderen in <b>austeniet</b> en groeien. Na het afkoelen blijven de korrels grof. Dit is vaak de brosste plek naast de las.', 3.2, 'Korrels vergroot', vast],
    ['Iets verder weg', 'Hier wordt het staal net heet genoeg om helemaal om te zetten. De korrels krijgen geen tijd om te groeien. Je houdt juist <b>fijne korrels</b> over. Dat is taai staal.', 11, 'Korrels vergroot', {...vast, afstand: 2}],
    ['Snel of langzaam afkoelen', 'De koude plaat trekt de warmte weg. Koelt het staal heel snel af van 800 naar 500 °C, dan ontstaat <b>martensiet</b>: hard en bros. Hoe meer koolstof, hoe harder het wordt.', 11, 'Korrels vergroot', {...vast, staal: namen[2]}],
    ['Voorverwarmen helpt', 'Een warme plaat voert de warmte langzamer af. De afkoeltijd wordt langer en er ontstaat minder martensiet. Zo verklein je de kans op <b>koudscheuren</b>. Die ontstaan door hard staal, waterstof en spanning samen.', 11, 'Hardheid over de las', {...vast, staal: namen[2], voorwarm: 200}]
  ],
  stapIds: ['structuur-gebieden', 'structuur-grof', 'structuur-fijn', 'structuur-martensiet', 'structuur-voorverwarmen'],
  oefenen: {
    tijd: 11, uitsluiten: [], meetniveaus: {'Afkoeltijd van 800 naar 500 °C': 1, 'Geschatte hardheid': 1},
    waarom: {
      'voorwarm:Afkoeltijd van 800 naar 500 °C': 'Een warme plaat trekt minder snel warmte weg uit de las.',
      'warmte:Breedte warmtezone': 'Meer warmte per millimeter maakt een breder gebied heet genoeg om te veranderen.',
      'afstand:Hoogste temperatuur': 'De warmte verspreidt zich. Verder weg komt de temperatuur minder hoog.',
      'dikte:Afkoeltijd van 800 naar 500 °C': 'In een dikke plaat kan de warmte ook naar onderen weg. De las koelt dan sneller af.'
    },
    vragen: [{
      id: 'aflezen-t85', stap: 'reken', soort: 'eigen', niveau: 1,
      maak: rng => {
        const t8 = 3 + Math.floor(rng() * 5), duur = 4 + Math.floor(rng() * 9);
        return {tag: 'lees de meting', vraag: `Een thermokoppel naast de las meet het afkoelen. Na ${t8} s is het staal 800 °C. Na ${t8 + duur} s is het 500 °C.`, groot: 'Hoe lang is de afkoeltijd van 800 naar 500 °C?', params: vast, t: 11, dek: ['Afkoeltijd van 800 naar 500 °C'],
          stappen: [getalStap('Reken de afkoeltijd uit', 'Neem het verschil tussen de twee tijden.', duur, 's', {tol: .01, fouten: [{waarde: t8 + duur, tekst: 'Dat is het tijdstip waarop het staal 500 °C is. Trek het tijdstip bij 800 °C eraf.'}]})]};
      }
    }, {
      id: 'keuze-voorwarm', stap: 'voorspel', soort: 'eigen', niveau: 1,
      maak: () => ({tag: 'los het op', vraag: 'Je last dik koolstofstaal C45. De hardheid naast de las is veel te hoog.', groot: 'Welke aanpak past het best?', params: {...vast, staal: namen[2], dikte: 30}, t: 11, dek: [],
        na: {params: {...vast, staal: namen[2], dikte: 30, voorwarm: 220}, t: 11, tekst: 'Getest met het model: met voorverwarmen duurt het afkoelen langer en daalt de hardheid.', markeer: 'Geschatte hardheid'},
        stappen: [keuzeStap('Kies een aanpak', 'Denk aan de afkoeltijd.', 'De plaat voorverwarmen', [['De las met water koelen', 'Dan koelt het staal nog sneller af. Er ontstaat meer martensiet.'], ['Veel sneller lassen met dezelfde stroom', 'Dan komt er minder warmte in per millimeter. De las koelt sneller af.']])]})
    }]
  }
}, `
Wat is de warmte-beïnvloede zone?|Staal dat niet smolt maar wel veranderde door de hitte|Het gestolde metaal van de draad|De laag slak op de las|De zone ligt naast de smeltlijn. De temperatuur bleef onder het smeltpunt, maar de korrels veranderden wel.
Waar vind je de grofste korrels naast de las?|Vlak naast de smeltlijn|Ver weg in de plaat|Aan de rand waar het staal net veranderde|Vlak naast de las was het staal het heetst. Daar konden de korrels groeien.
Hoe heet de harde, brosse structuur na snel afkoelen?|Martensiet|Ferriet|Slak|Bij snel afkoelen krijgt koolstof geen tijd om zich te verplaatsen. Zo ontstaat martensiet.
Waarom hardt C45 sterker op dan S235?|C45 bevat meer koolstof|C45 smelt bij kamertemperatuur|S235 bevat geen ijzer|De hardheid van martensiet hangt vooral af van de hoeveelheid koolstof.
Welke drie dingen samen geven kans op koudscheuren?|Harde structuur, waterstof en spanning|Zuurstof, licht en slak|Dunne plaat, zacht staal en argon|Neem je één van de drie weg, dan daalt de kans. Voorverwarmen verlaagt de hardheid en laat waterstof ontsnappen.
Waarom heeft de fijnkorrelige zone goede eigenschappen?|De korrels zijn vernieuwd en kregen geen tijd om te groeien|Het staal is daar gesmolten geweest|Er zit extra toevoegmateriaal|De korte tijd boven de omzettingstemperatuur werkt als normaalgloeien.
Waarom is de berekende hardheid geen keuring?|Echte lassen hebben meer lagen, andere elementen en andere randvoorwaarden|Hardheid kun je niet meten|De formule geldt alleen voor aluminium|Een lasprocedure wordt met een echt proefstuk en gemeten hardheid beoordeeld.
Je last op een plaat van 10 mm en op een plaat van 40 mm met dezelfde warmte-inbreng. Welke koelt sneller af?|De plaat van 40 mm|De plaat van 10 mm|Ze koelen altijd even snel af|In de dikke plaat stroomt de warmte ook naar beneden weg.
`);
