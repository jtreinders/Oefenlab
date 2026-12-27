// Animaties bij vergelijkingen in de hulpteksten van De stad (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, bak, kop } from '../beeldspraak-basis.js';

/* jaarringen naast stadsringen */
function ringen(t) {
  const n = 5, K = ['#8a5a2b', '#c99a62', '#a9713f', '#d9b98a', '#b98f62'], S = ['#b4553a', '#c97b5a', '#d9a583', '#c9c5b8', '#b8cfa0'], nieuw = deel(t, .8, .95); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>', a = '', b = '';
  for (let i = n - 1; i >= 0; i--) { const g = i ? deel(t, .03 + i * .13, .13 + i * .13) : 1, r = (24 + i * 25) * g; if (g > 0) { a += `<circle cx="225" cy="190" r="${f(r)}" fill="${K[i]}" stroke="${INKT}" stroke-width="2.5"/>`; b += `<circle cx="675" cy="190" r="${f(r)}" fill="${S[i]}" stroke="${INKT}" stroke-width="2.5"/>`; } }
  for (let i = 1; i < n; i++) if (t > .13 + i * .13) for (let k = 0; k < 4 + i * 3; k++) { const h = k / (4 + i * 3) * 6.283 + i, r = 12 + i * 25; b += `<rect x="${f(675 + Math.cos(h) * r - 5)}" y="${f(190 + Math.sin(h) * r - 5)}" width="10" height="10" fill="#fff" stroke="${INKT}" stroke-width="1.5"/>`; }
  s += a + b + zie(nieuw > 0, `<g opacity="${f(nieuw)}"><path d="M661 200V166H674V200ZM676 200V152H690V200Z" fill="#8fc1dc" stroke="${INKT}" stroke-width="2.5"/></g>` + kop(675, 348, 'midden vernieuwd', 23)) + kop(225, 40, 'boom') + kop(675, 40, 'stad');
  return { svg: doek(s), tekst: t < .2 ? 'In het midden zit het oudste deel.' : t < .78 ? 'Er komt steeds buitenom een ring bij.' : 'Eén verschil: het midden van een stad kun je vernieuwen, dat van een boom niet.' };
}
/* graad = hoe vol, tempo = hoe snel */
function badvol(t) {
  const a = .85 + t * .07, b = .25 + deel(t, 0, 1) * .4, p = v => Math.round(v * 100); let s = '';
  for (const [x, v, br, naam] of [[225, a, 5, 'bijna vol'], [675, b, 22, 'nog leeg']]) s += bak(x, 296, 280, 170, v) + `<path d="M${x - 50} 40H${x}V66" fill="none" stroke="#6b7683" stroke-width="20"/><path d="M${x} 68V${f(296 - v * 162)}" stroke="${WATER}" stroke-width="${br}"/><rect x="${x + 52}" y="66" width="96" height="42" rx="8" fill="#fff" stroke="${INKT}" stroke-width="3"/><text x="${x + 100}" y="97" text-anchor="middle" style="font-size:28px;font-weight:700">${p(v)}%</text>` + kop(x, 338, x < 450 ? 'graad hoog, tempo laag' : 'graad laag, tempo hoog', 23);
  return { svg: doek(s), tekst: t < .4 ? 'Het percentage zegt hoe vol het bad nu is: de <b>graad</b>.' : t < .8 ? 'De straal zegt hoe snel het water stijgt: het <b>tempo</b>.' : 'Een bijna vol bad kan niet snel verder stijgen. Een leeg bad wel.' };
}
/* vergelijk de grootste stad met nummer twee */
function twee(t) {
  const een = t < .5, u = een ? klem(t * 2.4) : klem((t - .5) * 2.4), L = [['1', 150, 150], ['2', 26, 104], ['3', 20, 76], ['4', 16, 60]]; let s = '<path d="M60 300H840" stroke="#6f8f4a" stroke-width="10"/>';
  L.forEach(([n, h, g], i) => { const w = deel(u, i * .12, .45 + i * .12), H = 1.4 * (een ? h * (i ? w : 1) : h + (g - h) * w), x = 170 + i * 185; s += `<path d="M${x - 52} 296V${f(296 - H)}H${x + 52}V296Z" fill="${i ? '#a9b6c9' : '#d9772b'}" stroke="${INKT}" stroke-width="4"/>`; for (let r = 0; r < Math.floor((H - 8) / 26); r++) for (let k = 0; k < 4; k++) s += `<rect x="${x - 42 + k * 23}" y="${f(270 - r * 26)}" width="13" height="14" fill="#fff6d8" stroke="${INKT}" stroke-width="1"/>`; s += kop(x, 338, 'stad ' + n, 24); });
  if (u > .8) s += een ? pijl(355, 250, 0, -150, '#b3261e') + kop(560, 130, 'vele malen groter') : kop(620, 60, 'niet zo veel verschil');
  return { svg: doek(s), tekst: een ? 'De grootste stad is vele malen groter dan nummer twee: een primate city.' : 'Even groot, maar nummer twee en drie zijn ook heel groot. Dit is geen primate city.' };
}
/* volgorde bij ons en in een zelfbouwwijk */
function volgorde(t) {
  const L = ['plan', 'leiding en weg', 'huizen', 'mensen'], Z = ['mensen', 'huizen', 'leiding en weg'], beeld = (w, x, y) => w === 'plan' ? `<path d="M${x - 38} ${y - 56}H${x + 38}V${y}H${x - 38}Z" fill="#dcebf5" stroke="${INKT}" stroke-width="3"/><path d="M${x - 26} ${y - 40}h22v26h-22ZM${x + 6} ${y - 40}h20M${x + 6} ${y - 26}h20" fill="none" stroke="#2f5d8a" stroke-width="4"/>` : w === 'mensen' ? mens(x - 20, y, .62, '#d08a5a') + mens(x + 20, y, .62, '#7d93b8') : w === 'huizen' ? huisje(x - 24, y, .95) + huisje(x + 26, y, .95, '#c9c5b8') : `<path d="M${x - 50} ${y - 14}H${x + 50}" stroke="#6b7683" stroke-width="24"/><path d="M${x - 44} ${y - 14}H${x + 44}" stroke="#fff" stroke-width="3" stroke-dasharray="12 9"/><path d="M${x - 50} ${y - 44}H${x + 50}" stroke="${WATER}" stroke-width="9"/>`; let s = '<path d="M20 184H880" stroke="#cbd5e1" stroke-width="4"/>';
  L.forEach((w, i) => { const o = deel(t, i * .1, .07 + i * .1), x = 260 + i * 175; s += `<g opacity="${f(i ? o : 1)}">${beeld(w, x, 118)}${kop(x, 156, w, 21)}</g>` + zie(i && o > .5, pijl(x - 112, 84, 42, 0, INKT, 6)); });
  Z.forEach((w, i) => { const o = deel(t, .5 + i * .15, .58 + i * .15), x = 260 + i * 175; s += `<g opacity="${f(o)}">${beeld(w, x, 288)}${kop(x, 326, i === 2 ? 'later de weg' : w, 21)}</g>` + zie(i && o > .5, pijl(x - 112, 254, 42, 0, INKT, 6)); });
  s += kop(92, 96, 'bij ons', 25) + kop(92, 266, 'zelfbouw', 25);
  return { svg: doek(s), tekst: t < .48 ? 'Bij ons komen de mensen als laatste. Alles ligt dan al klaar.' : 'In een zelfbouwwijk komen de mensen als eerste. Leidingen en wegen volgen pas later.' };
}
/* tien huizen met tuin worden één flat */
function stapelen(t) {
  let s = '<path d="M0 0H900V360H0Z" fill="#cfe0b4"/>'; const g = k => deel(t, .3 + k * .035, .46 + k * .035);
  for (let i = 0; i < 10; i++) { const x0 = 70 + i % 5 * 118, y0 = 130 + Math.floor(i / 5) * 140, o = deel(t, .75, .9); s += `<rect x="${x0 - 52}" y="${y0 - 74}" width="104" height="112" fill="${o > .5 ? '#a9cf8a' : '#b9d99a'}" stroke="#7d9a5a" stroke-width="3" stroke-dasharray="${g(i) > .5 ? '8 8' : ''}"/>`; }
  for (let i = 0; i < 10; i++) { const u = g(i), x0 = 70 + i % 5 * 118, y0 = 130 + Math.floor(i / 5) * 140, x1 = 730 + i % 2 * 60, y1 = 300 - Math.floor(i / 2) * 46, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - Math.sin(Math.PI * u) * 40; s += u < .6 ? huisje(x, y, 1.1) : `<rect x="${f(x - 30)}" y="${f(y - 40)}" width="60" height="46" fill="#d9a583" stroke="${INKT}" stroke-width="3"/><rect x="${f(x - 12)}" y="${f(y - 28)}" width="24" height="20" fill="#fff6d8" stroke="${INKT}" stroke-width="2"/>`; }
  s += kop(300, 348, t > .85 ? 'grond die overblijft' : 'elk huis met een tuin', 24) + zie(t > .85, kop(760, 348, 'tien woningen', 24));
  return { svg: doek(s), tekst: t < .3 ? 'Tien huizen naast elkaar, elk met een tuin.' : t < .85 ? 'Nu stapel je dezelfde tien woningen op elkaar.' : 'Evenveel mensen, veel minder grond. En alles is dichterbij.' };
}
export const BEELDSPRAAK = maak('stad', {
  ringen: [ringen, 11000, 'Jaarringen van een boom naast ringen van een stad'],
  badvol: [badvol, 11000, 'Een bijna vol bad met een kleine straal en een leeg bad met een grote straal'],
  twee: [twee, 11000, 'De grootste stad vergeleken met nummer twee'],
  volgorde: [volgorde, 12000, 'De volgorde van bouwen bij ons en in een zelfbouwwijk'],
  stapelen: [stapelen, 10000, 'Tien huizen met tuin worden gestapeld tot één flat'],
});
