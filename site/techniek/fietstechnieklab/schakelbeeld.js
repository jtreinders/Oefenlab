// Schakelen met de derailleur: achteraanzicht waarin de ketting van kransje wisselt, en een zijaanzicht van de kooi.
import {kettingpad} from './beelden.js';
export const BREED = 460, HOOG = 640;
export const CASSETTE = [12, 14, 16, 18, 21, 24, 28, 32];
export const kransNr = tanden => CASSETTE.reduce((b, z, i) => Math.abs(z - tanden) < Math.abs(CASSETTE[b] - tanden) ? i : b, 0);
const TAU = Math.PI * 2, INK = '#25364a', STAAL = '#8a99a8', GROEN = '#0f7a4d', PAARS = '#6d3fb0';

/* ---------- stand van de schakeling: de derailleur schuift eerst, dan klimt de overgang met de ketting mee omhoog ---------- */
export const begin = nr => ({nr, naar: nr, arm: nr, over: 0, loop: 0});
/** Eén tijdstap. doel = nummer van het gekozen kransje, trappen = loopt de ketting? */
export function schakel(s, doel, trappen, dt) {
  if (trappen) s.loop += dt * 62;
  if (s.naar === s.nr && doel !== s.nr) s.naar = s.nr + Math.sign(doel - s.nr);
  const d = s.naar - s.arm;
  s.arm += Math.sign(d) * Math.min(Math.abs(d), dt * 2.2);
  if (s.naar !== s.nr && Math.abs(s.naar - s.arm) < 0.02 && trappen) {
    s.over += dt / 1.15;
    if (s.over >= 1) { s.nr = s.naar; s.over = 0; }
  }
  return s;
}

/* ---------- zijaanzicht: de kooi draait zo ver dat de ketting overal even lang blijft ---------- */
const S = 1.5, KOOI = 74, KLEIN = 11 * S, AS = [130, 95];
const omtrek = p => p.reduce((som, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return som + Math.hypot(a - x, b - y); }, 0);
function lus(voor, achter, hoek) {
  const leid = [AS[0] + 12, AS[1] + achter * S + KLEIN + 7], span = [leid[0] + KOOI * Math.sin(hoek), leid[1] + KOOI * Math.cos(hoek)];
  return {leid, span, pad: kettingpad([[AS[0] + 304, AS[1], voor * S, 1], [...span, KLEIN, 1], [...leid, KLEIN, -1], [...AS, achter * S, 1]])};
}
const LENGTE = omtrek(lus(50, 34, 0.75).pad);
/** Hoek van de kooi: 0 = recht omlaag, positief = naar voren. */
export function kooihoek(voor, achter) {
  let a = -1.5, b = 0.95;
  for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (omtrek(lus(voor, achter, m).pad) > LENGTE) a = m; else b = m; }
  return (a + b) / 2;
}
export const kettinglengte = (voor, achter) => omtrek(lus(voor, achter, kooihoek(voor, achter)).pad) / LENGTE;

export function tekenSchakelen(c, {s, voor, achter}, t) {
  const lijn = (p, k = INK, w = 2) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = k; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
  const vak = (x, y, w, h, r, vul, rand = INK, d = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = d; c.stroke(); } };
  const rond = (x, y, r, vul, rand = INK, w = 2) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = w; c.stroke(); } };
  const tekst = (z, x, y, g = 15, k = INK, a = 'left') => { c.font = `700 ${g}px "Atkinson Hyperlegible", sans-serif`; c.fillStyle = k; c.textAlign = a; c.fillText(z, x, y); c.textAlign = 'left'; };
  const punt = (x, y, h, k, r = 9) => { c.beginPath(); c.moveTo(x + r * Math.cos(h), y + r * Math.sin(h)); c.lineTo(x + r * Math.cos(h + 2.5), y + r * Math.sin(h + 2.5)); c.lineTo(x + r * Math.cos(h - 2.5), y + r * Math.sin(h - 2.5)); c.closePath(); c.fillStyle = k; c.fill(); };
  c.fillStyle = '#f8fafc'; c.fillRect(0, 0, BREED, HOOG);

  /* ---------- achteraanzicht: groot kransje links bij de spaken, klein kransje rechts ---------- */
  const X = i => 318 - i * 24, R = i => CASSETTE[i] * 3.1, Y = 154;
  tekst('Van achteren gezien', 12, 24, 17);
  // naaf en spaken
  lijn([[96, Y - 20], [30, 40]], '#a9b6c2', 3); lijn([[96, Y + 20], [30, 244]], '#a9b6c2', 3); lijn([[78, Y - 20], [30, 74]], '#a9b6c2', 3); lijn([[78, Y + 20], [30, 210]], '#a9b6c2', 3);
  vak(20, Y - 9, 356, 18, 6, '#c3ced8'); vak(74, Y - 24, 28, 48, 5, '#c3ced8');
  tekst('spaken', 14, 268, 15);
  CASSETTE.forEach((z, i) => {
    const op = i === s.nr || i === s.naar, r = R(i);
    vak(X(i) - 4, Y - r, 8, 2 * r, 3, op ? '#d5dfe7' : '#b7c4cf', op ? INK : STAAL, 1.6);
    // tanden aan de achterkant bewegen omhoog
    c.save(); c.beginPath(); c.rect(X(i) - 7, Y - r, 14, 2 * r); c.clip();
    for (let k = -13; k < 14; k++) { const h = (k + (s.loop / 13 * 0.8 % 1)) * 0.24; if (Math.abs(h) < 1.5) lijn([[X(i) - 3, Y - r * Math.sin(h)], [X(i) + 3, Y - r * Math.sin(h)]], STAAL, 1.6); }
    c.restore();
    tekst(String(z), X(i), Y - r - 8, 14, op ? GROEN : '#4f5f70', 'center');
  });
  // Derailleur: vaste kant aan het frame, twee evenwijdige armen, kooi met leid- en spanwieltje.
  const ax = X(s.arm), rMax = R(CASSETTE.length - 1), yl = Y + rMax + 42, ys = yl + 78;
  const vast = [404, 208];
  vak(vast[0] - 9, vast[1] - 14, 26, 56, 6, '#5a6978'); tekst('frame', vast[0] + 4, vast[1] - 24, 14, INK, 'center');
  lijn([[vast[0], vast[1]], [ax + 28, yl - 14]], '#3f4e5d', 7); lijn([[vast[0], vast[1] + 30], [ax + 28, yl + 16]], '#3f4e5d', 7);
  vak(ax + 18, yl - 22, 18, 48, 5, '#5a6978');
  [[vast[0], vast[1]], [vast[0], vast[1] + 30], [ax + 28, yl - 14], [ax + 28, yl + 16]].forEach(p => rond(...p, 4, '#fff', INK, 1.6));
  // ketting: onder bij de kooi, boven op het oude kransje, daartussen de overgang die meeloopt
  const x0 = X(s.nr), x1 = X(s.naar), wissel = s.naar !== s.nr;
  const onderOud = Y + R(s.nr), onderNieuw = Y + R(s.naar), top = Y - Math.max(R(s.nr), R(s.naar));
  const pad = [];
  for (let y = ys + 18; y > Y - R(s.nr); y -= 2) {
    let x;
    if (y > yl - 8) x = ax;
    else if (!wissel || !s.over) { const f = Math.min(1, Math.max(0, (yl - 8 - y) / Math.max(20, yl - 8 - onderOud))); x = ax + (x0 - ax) * f; }
    else { const midden = onderNieuw + 6 - s.over * (onderNieuw + 6 - top + 40), f = 1 / (1 + Math.exp((y - midden) / 9)); x = x1 + (x0 - x1) * f; }
    pad.push([x, y]);
  }
  // kooiplaten achter de ketting
  vak(ax - 15, yl - 16, 5, ys - yl + 32, 2, '#3f4e5d', null); vak(ax + 10, yl - 16, 5, ys - yl + 32, 2, '#3f4e5d', null);
  [[yl, 'leidwieltje'], [ys, 'spanwieltje']].forEach(([y]) => vak(ax - 5, y - 17, 10, 34, 4, '#e8eef3', INK, 1.6));
  let lang = 0;
  pad.forEach(([x, y], i) => { if (i) lang += Math.hypot(x - pad[i - 1][0], y - pad[i - 1][1]); pad[i][2] = lang; });
  for (let k = Math.floor(-s.loop / 13); k * 13 + s.loop < lang; k++) {
    const m = k * 13 + s.loop; if (m < 0) continue;
    const i = pad.findIndex(q => q[2] >= m); if (i < 1) continue;
    const [x, y] = pad[i], [a, b] = pad[Math.max(0, i - 3)], breed = k % 2 ? 6.5 : 4.2;
    c.save(); c.translate(x, y); c.rotate(Math.atan2(y - b, x - a) + Math.PI / 2);
    vak(-breed, -6, 2 * breed, 12, 2, k % 2 ? '#e0a63a' : '#f3d08a', '#6b4a10', 1.3); c.restore();
  }
  // schakelrichting
  if (Math.abs(s.naar - s.arm) > 0.02) { const h = s.naar > s.arm ? -1 : 1; lijn([[ax - h * 4, ys + 34], [ax + h * 26, ys + 34]], PAARS, 5); punt(ax + h * 32, ys + 34, h > 0 ? 0 : Math.PI, PAARS, 11); }
  tekst('derailleur', 446, ys - 4, 15, INK, 'right'); tekst('schuift opzij', 446, ys + 14, 15, INK, 'right');
  tekst('kooi met', 14, ys - 22, 15); tekst('twee wieltjes', 14, ys - 4, 15); lijn([[112, ys - 10], [ax - 18, ys - 10]], INK, 1.4);

  /* ---------- zijaanzicht ---------- */
  c.save(); c.translate(0, 412);
  vak(6, 0, 448, 222, 8, '#ffffff', '#b9c6d1', 1.2); tekst('Van opzij gezien', 14, 22, 17);
  c.beginPath(); c.rect(8, 2, 444, 218); c.clip(); c.translate(18, 12); c.scale(.82, .82);
  const hoek = kooihoek(voor, achter), {leid, span, pad: rand} = lus(voor, achter, hoek);
  const tandwiel = (x, y, z, h, vul) => { c.beginPath(); const n = Math.round(z), r = z * S; for (let i = 0; i <= n * 4; i++) { const a = h + i / (n * 4) * TAU, q = r + (i % 4 < 2 ? 2 : -3); c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } c.closePath(); c.fillStyle = vul; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.5; c.stroke(); };
  const stap = s.loop / 13 * TAU * S * 0.8;
  tandwiel(...AS, 32, stap / (achter * S), '#eef2f5'); tandwiel(...AS, achter, stap / (achter * S), '#c3ced8'); rond(...AS, 7, '#fff');
  const ring = [AS[0] + 304, AS[1]]; tandwiel(...ring, voor, stap / (voor * S), '#c3ced8'); rond(...ring, 7, '#fff');
  tandwiel(...leid, 10, -stap / KLEIN, '#e8eef3'); tandwiel(...span, 10, stap / KLEIN, '#e8eef3');
  c.beginPath(); rand.forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.lineJoin = 'round'; c.setLineDash([]); c.strokeStyle = '#6b4a10'; c.lineWidth = 7; c.stroke();
  c.setLineDash([5.6, 3.8]); c.lineDashOffset = -stap; c.lineCap = 'butt'; c.strokeStyle = '#f0b84a'; c.lineWidth = 4; c.stroke(); c.setLineDash([]);
  lijn([leid, span], '#3f4e5d', 8); rond(...leid, 3.5, '#fff', INK, 1.2); rond(...span, 3.5, '#fff', INK, 1.2);
  tekst('voorblad', ring[0] - 34, ring[1] + 34, 17); tekst('kooi', span[0] - 34, span[1] + 6, 17, INK, 'right');
  c.restore();
}

export function schakeltekst({s, doel, trappen, tanden}) {
  if (!trappen) return s.nr === doel ? 'Je trapt niet. De ketting staat stil.' : 'Je trapt niet. De derailleur staat al onder het nieuwe kransje, maar de ketting loopt niet. Hij kan dus niet wisselen. Trap door.';
  if (doel > s.nr) return 'Naar een groter kransje: de derailleur duwt de ketting naar de spaken toe. De tanden van het grotere kransje pakken de ketting en tillen hem op. De kooi draait naar voren en geeft ketting vrij.';
  if (doel < s.nr) return 'Naar een kleiner kransje: de derailleur trekt de ketting van de spaken af. De ketting valt op het kleinere kransje. De kooi draait naar achteren en neemt de losse ketting op.';
  return `De ketting loopt over het kransje met ${CASSETTE[s.nr]} tanden${CASSETTE[s.nr] === tanden ? '' : ' (het dichtst bij ' + tanden + ')'}. Verschuif Tanden achter en kijk hoe hij wisselt. In het echt staan de kransjes dichter op elkaar en rekken de armen niet uit.`;
}
