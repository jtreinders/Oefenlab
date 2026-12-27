// Animaties bij vergelijkingen in de hulpteksten van Ecologische voetafdruk (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, plant, boom, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, drup, kop } from '../beeldspraak-basis.js';
const VOET = 'M0 100C-26 100 -34 74 -30 50C-26 30 -40 10 -42 -16C-44 -50 -18 -64 8 -60C38 -56 48 -28 42 0C38 22 30 36 32 58C34 82 24 100 0 100Z';
const tenen = [[-34, -78, 15], [-8, -88, 12], [14, -86, 10], [32, -76, 9], [46, -62, 8]].map(([x, y, r]) => `M${x - r} ${y}a${r} ${r * 1.15} 0 1 0 ${2 * r} 0a${r} ${r * 1.15} 0 1 0 ${-2 * r} 0Z`).join('');

/* voet in het zand, daarna een hele manier van leven */
function zandvoet(t) {
  const u = deel(t, .3, .62), S = 1 + u * .95, op = deel(t, 0, .1) * (1 - deel(t, .14, .24)), v = i => deel(t, .6 + i * .07, .67 + i * .07); let s = `<path d="M0 0H900V360H0Z" fill="#ead29a"/>${[...Array(60)].map((_, i) => `<circle cx="${f(toeval(i, 1) * 900)}" cy="${f(toeval(i, 2) * 360)}" r="2.5" fill="#c9a24e"/>`).join('')}`;
  const g = `translate(450 ${f(190 - u * 12)}) rotate(${f(u * 90)}) scale(${f(S * 10)}) scale(.1)`; s += `<g transform="${g}"><path d="${VOET}${tenen}" fill="${u > .5 ? '#a9cf8a' : '#c9a24e'}" stroke="#8a6a2c" stroke-width="3" opacity="${f(t < .12 ? 0 : 1)}"/></g>` + zie(op > .02, `<g transform="translate(450 ${f(190 - (1 - deel(t, 0, .1)) * 60 - deel(t, .14, .24) * 160)})" opacity="${f(op)}"><path d="${VOET}${tenen}" fill="#e0ac85" stroke="${INKT}" stroke-width="4"/></g>`);
  [[300, 'eten'], [400, 'huis'], [490, 'kleren'], [566, 'reizen']].forEach(([x, n], i) => { const o = v(i); if (o > 0) s += `<g opacity="${f(o)}">${[plant(x, 214, .8), huisje(x, 206, 1), `<path d="M${x - 26} 172l14 -12h24l14 12l-10 14l-6 -4v28h-20v-28l-6 4Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>`, `<rect x="${x - 26}" y="172" width="52" height="26" rx="6" fill="#4a7fb0" stroke="${INKT}" stroke-width="3"/><circle cx="${x - 14}" cy="200" r="7"/><circle cx="${x + 14}" cy="200" r="7"/>`][i]}${kop([290, 385, 490, 590][i], i % 2 ? 338 : 44, n, 26)}</g>`; });
  return { svg: doek(s, 360, '#ead29a'), tekst: t < .3 ? 'Een voet in het zand neemt een beetje plek in.' : t < .62 ? 'Reken je hele manier van leven mee, dan wordt de afdruk veel groter.' : 'Voor je eten, huis, kleren en reizen is ergens op aarde land nodig.' };
}
/* gebruiken tegenover leveren op een weegschaal */
function weeg(t) {
  const a = Math.min(6, Math.round(deel(t, .05, .4) * 6)), b = Math.min(4, Math.round(deel(t, .42, .7) * 4)), h = klem((a - b) * 2.4, -12, 14) * (t < .02 ? 0 : 1), r = h * Math.PI / 180, ax = 450 - Math.cos(r) * 230, ay = 110 + Math.sin(r) * 230, bx = 450 + Math.cos(r) * 230, by = 110 - Math.sin(r) * 230; let s = `<path d="M450 110V310M380 316H520" stroke="${INKT}" stroke-width="12" stroke-linecap="round"/><path d="M${f(ax)} ${f(ay)}L${f(bx)} ${f(by)}" stroke="#8a5a2b" stroke-width="13" stroke-linecap="round"/><circle cx="450" cy="110" r="13" fill="#f2c230" stroke="${INKT}" stroke-width="3"/>`;
  for (const [x, y, n, k] of [[ax, ay, a, '#d9772b'], [bx, by, b, '#6fae55']]) { s += `<path d="M${f(x)} ${f(y)}L${f(x - 84)} ${f(y + 104)}H${f(x + 84)}Z" fill="none" stroke="${INKT}" stroke-width="3"/><path d="M${f(x - 92)} ${f(y + 104)}H${f(x + 92)}L${f(x + 70)} ${f(y + 120)}H${f(x - 70)}Z" fill="#cbd5e1" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < n; i++) s += `<rect x="${f(x - 50 + i % 3 * 34)}" y="${f(y + 72 - Math.floor(i / 3) * 32)}" width="32" height="30" fill="${k}" stroke="${INKT}" stroke-width="2.5"/>`; }
  s += kop(180, 48, 'gebruiken', 27) + kop(720, 48, 'leveren', 27);
  return { svg: doek(s), tekst: t < .42 ? 'Links: hoeveel land mensen gebruiken. Dat is de voetafdruk.' : t < .74 ? 'Rechts: hoeveel land de natuur kan leveren. Dat is de biocapaciteit.' : 'Allebei in dezelfde blokjes: hectaren. Daarom kun je ze op één weegschaal leggen.' };
}
/* het water achter een T-shirt */
function shirt(t) {
  const g = deel(t, .04, .5), w = deel(t, .5, .72), d = deel(t, .74, .95); let s = `<path d="M0 310H420V360H0Z" fill="#b98f62"/>`; [80, 170, 260].forEach((x, i) => { s += plant(x, 312, .6 + g * 1.1); if (g > .75) s += [[-22, -88], [20, -104], [0, -128]].map(([a, b]) => `<circle cx="${x + a}" cy="${312 + b}" r="${f(13 * deel(g, .75, 1))}" fill="#fff" stroke="${INKT}" stroke-width="2"/>`).join(''); });
  if (t < .52) for (let i = 0; i < 18; i++) { const u = (t * 7 + toeval(i, 1)) % 1; s += drup(40 + toeval(i, 2) * 280, 20 + u * 280, 8); }
  if (t > .5) { s += `<rect x="430" y="214" width="170" height="100" rx="10" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/><path d="M438 240q20 -10 40 0t40 0t40 0t34 0V306H438Z" fill="${w < 1 ? '#6b8fc9' : '#8fb9c9'}"/>`; for (let i = 0; i < 4; i++) { const u = (t * 7 + i / 4) % 1; if (t < .76) s += drup(470 + i * 30, 100 + u * 100, 8); } }
  s += `<g opacity="${f(.15 + d * .85)}"><path d="M690 150l44 -34q26 24 52 0l44 34l-26 42l-20 -14v124h-88V178l-20 14Z" fill="#4a7fb0" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/></g>`;
  s += zie(t > .3, kop(170, 46, 'katoen laten groeien', 23)) + zie(t > .55, kop(515, 346, 'verven, wassen', 22)) + zie(t > .85, kop(760, 330, 'droog!', 26));
  return { svg: doek(s), tekst: t < .5 ? 'De katoenplant groeit maandenlang. Daar gaat het meeste water heen.' : t < .75 ? 'Verven en wassen kosten ook water.' : 'Het T-shirt is droog. Het water zit er niet in, maar is wel gebruikt.' };
}
/* bonen: zelf eten of eerst aan een dier geven */
function bonen(t) {
  const u = deel(t, .55, .9), boon = (x, y, o = 1) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="13" ry="8" fill="#7d9a3a" stroke="${INKT}" stroke-width="2" opacity="${f(o)}"/>`, koe = `<g transform="translate(430 270)"><path d="M-70 -70Q-70 -96 -40 -96H40Q66 -96 66 -70V-30H-70Z" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M-50 -92Q-30 -60 -10 -92ZM20 -40q20 -26 40 0v10H20Z" fill="${INKT}"/><path d="M-60 -30V6M-34 -30V6M34 -30V6M56 -30V6" stroke="${INKT}" stroke-width="10"/><path d="M-70 -78Q-116 -92 -120 -60Q-112 -42 -72 -52Z" fill="#f3c9a8" stroke="${INKT}" stroke-width="4"/></g>`; let s = '<path d="M20 172H880" stroke="#cbd5e1" stroke-width="4"/>';
  const a = deel(t, .05, .32); for (let i = 0; i < 10; i++) s += boon(90 + i % 5 * 30 + a * 560, 90 + Math.floor(i / 5) * 24); s += mens(850, 150, 1.1, '#4a7fb0') + koe + mens(850, 340, 1.1, '#4a7fb0');
  const b = deel(t, .38, .55); for (let i = 0; i < 10; i++) { const x0 = 60 + i % 5 * 30, y0 = 240 + Math.floor(i / 5) * 24; if (b < 1) s += boon(x0 + b * (330 - x0), y0 + b * (214 - y0)); }
  if (t > .55) { for (let i = 0; i < 8; i++) { const w = klem(u * 1.4 - i * .05); if (w > 0 && w < 1) s += `<path d="M${f(400 + i * 14 + (i - 4) * w * 16)} ${f(176 - w * 50)}q8 -10 0 -20t0 -20" stroke="#e8552b" stroke-width="5" fill="none" opacity="${f(1 - w)}"/>`; } s += `<g transform="translate(${f(540 + u * 190)} 270)"><path d="M-30 0Q-34 -30 0 -30T34 0Q20 22 0 18T-30 0Z" fill="#c4473a" stroke="${INKT}" stroke-width="4"/><circle cx="12" cy="-10" r="7" fill="#fff"/></g>`; }
  s += kop(150, 46, 'tien bonen', 24) + kop(140, 330, 'tien bonen', 24) + zie(t > .62, kop(440, 116, 'warmte, beweging', 21)) + zie(t > .88, kop(710, 336, 'weinig over', 23));
  return { svg: doek(s), tekst: t < .36 ? 'Je kunt de bonen zelf opeten. Dan krijg je alles binnen.' : t < .6 ? 'Of je geeft ze eerst aan een dier.' : 'Het dier gebruikt het meeste zelf, voor warmte en beweging. Er blijft weinig over als vlees.' };
}
/* gemiddelde verbergt de uitschieters */
function cijfer(t) {
  const C = [['Engels', 9], ['biologie', 7], ['wiskunde', 4], ['gym', 7.2]], u = deel(t, .5, .8), gem = 6.8; let s = `<path d="M110 300H790" stroke="${INKT}" stroke-width="5"/>`;
  C.forEach(([n, c], i) => { const g = deel(t, .02 + i * .07, .12 + i * .07), h = (c + (gem - c) * u) * 24 * g, x = 200 + i * 165; s += `<rect x="${x - 48}" y="${f(300 - h)}" width="96" height="${f(h)}" fill="${u > .5 ? '#a9b6c9' : c < 5.5 ? '#b3261e' : '#6fae55'}" stroke="${INKT}" stroke-width="4"/>` + zie(u > .02 && u <= 1, `<path d="M${x - 48} ${f(300 - c * 24)}H${x + 48}" stroke="${INKT}" stroke-width="3" stroke-dasharray="7 6" opacity="${f(u)}"/>`) + zie(u < .3 && g > .9, kop(x, 292 - c * 24, String(c).replace('.', ','), 28)) + kop(x, 336, n, 23); });
  s += zie(u > .9, `<path d="M110 ${300 - gem * 24}H790" stroke="#b3261e" stroke-width="6"/>` + kop(450, 50, 'gemiddeld 6,8', 34));
  return { svg: doek(s), tekst: t < .48 ? 'Vier cijfers. Je ziet meteen waar het goed gaat en waar niet.' : t < .82 ? 'Nu maak je er één gemiddelde van.' : 'Handig, maar de 9 en de 4 zie je niet meer. De voetafdruk is ook zo’n optelsom.' };
}
/* tussen onderkant en bovenkant */
function tussen(t) {
  const y = t < .33 ? 190 + deel(t, .02, .26) * 88 : t < .7 ? 278 - deel(t, .34, .62) * 220 : 58 + deel(t, .72, .94) * 125; let s = `<path d="M0 0H900V110H0Z" fill="#f3c9b8"/><path d="M0 110H900V250H0Z" fill="#cfe0b4"/><path d="M0 250H900V360H0Z" fill="#f3e0b0"/><path d="M0 110H900M0 250H900" stroke="${INKT}" stroke-width="6" stroke-dasharray="20 12"/>`;
  s += `<g transform="translate(700 ${f(y)})"><circle r="38" fill="${y > 250 || y < 110 ? '#b3261e' : '#4f8f3d'}" stroke="${INKT}" stroke-width="5"/><circle cx="-13" cy="-8" r="5"/><circle cx="13" cy="-8" r="5"/><path d="M-16 ${y > 250 || y < 110 ? 18 : 10}q16 ${y > 250 || y < 110 ? -14 : 14} 32 0" stroke="${INKT}" stroke-width="5" fill="none"/></g>`;
  s += kop(300, 62, 'meer dan de aarde aankan', 26) + kop(300, 190, 'goed leven binnen één aarde', 26) + kop(300, 315, 'te weinig om goed te leven', 26);
  return { svg: doek(s), tekst: t < .33 ? 'Onder de onderkant hebben mensen te weinig: eten, een huis, school.' : t < .7 ? 'Boven de bovenkant gebruiken we meer dan de aarde aankan.' : 'Duurzaam leven zit ertussenin.' };
}
export const BEELDSPRAAK = maak('voet', {
  zandvoet: [zandvoet, 11000, 'Een voetafdruk in het zand groeit uit tot een hele manier van leven'],
  weeg: [weeg, 11000, 'Een weegschaal met wat mensen gebruiken en wat de natuur levert'],
  shirt: [shirt, 11000, 'Water voor katoen, verven en wassen van een T-shirt'],
  bonen: [bonen, 12000, 'Tien bonen zelf eten of eerst aan een koe geven'],
  cijfer: [cijfer, 10000, 'Vier cijfers worden één gemiddelde'],
  tussen: [tussen, 11000, 'Leven tussen een onderkant en een bovenkant'],
});
