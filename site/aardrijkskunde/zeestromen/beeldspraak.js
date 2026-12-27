// Animaties bij vergelijkingen in de hulpteksten van Zeestromen (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, huisje, wolk } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, drup, kop } from '../beeldspraak-basis.js';

/* blazen over thee, van boven gezien */
function thee(t) {
  let s = `<circle cx="470" cy="180" r="168" fill="#fff" stroke="${INKT}" stroke-width="5"/><circle cx="470" cy="180" r="146" fill="#c98a3c" stroke="${INKT}" stroke-width="3"/>`;
  for (let i = 0; i < 26; i++) { const k = i % 2 ? 1 : -1, u = (t * 3 + toeval(i, 1)) % 1, r = .55 + toeval(i, 2) * .4; let x, y; if (u < .5) { x = -118 + u * 2 * 236 * (.75 + r * .25); y = k * (8 + toeval(i, 3) * 26); } else { const h = (u - .5) * 2 * Math.PI; x = Math.cos(h) * 118; y = k * (20 + Math.sin(h) * 100 * r); } s += `<circle cx="${f(470 + x)}" cy="${f(180 + y)}" r="6" fill="#f6dfb4" stroke="#7a4a18" stroke-width="1.5"/>`; }
  s += `<circle cx="72" cy="180" r="52" fill="#e0ac85" stroke="${INKT}" stroke-width="4"/><path d="M122 168q26 12 0 24" fill="#c97b6a" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < 3; i++) { const u = (t * 5 + i / 3) % 1; s += `<path d="M${f(150 + u * 230)} ${156 + i * 24}q20 -10 40 0t38 0" stroke="#5f7f9c" stroke-width="5" fill="none" opacity="${f(Math.sin(Math.PI * u))}"/>`; }
  if (t > .4) s += `<path d="M616 180q-4 -52 -44 -90M616 180q-4 52 -44 90" fill="none" stroke="#b3261e" stroke-width="7"/>` + kop(770, 128, 'rand van kop', 24) + kop(770, 166, '= werelddeel', 24);
  return { svg: doek(s), tekst: t < .4 ? 'Je adem neemt het bovenste laagje mee. Zo duwt de wind het zeewater.' : 'Bij de rand kan het niet verder. Het draait opzij en gaat langs de rand terug.' };
}
/* dezelfde kamer van 18 graden */
function kamer(t) {
  const u = deel(t, .12, .36), v = deel(t, .5, .74), een = t < .47; let s = `<rect x="320" y="60" width="260" height="250" fill="#fdf3dc" stroke="${INKT}" stroke-width="6"/><path d="M0 310H320V60H0Z" fill="#cfe3f0"/><path d="M580 310H900V60H580Z" fill="#fbdca0"/><path d="M0 310H900" stroke="${INKT}" stroke-width="5"/>`;
  for (let i = 0; i < 14; i++) { const y = (toeval(i, 1) + t * 1.6) % 1; s += `<circle cx="${f(12 + toeval(i, 2) * 296)}" cy="${f(66 + y * 236)}" r="6" fill="#fff" stroke="#8fb9c9" stroke-width="1.5"/>`; } s += `<circle cx="810" cy="116" r="34" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>`;
  s += een ? mens(100 + u * 340, 308, 1.3, '#4a7fb0') : mens(800 - v * 340, 308, 1.3, '#d9772b'); s += kop(450, 102, '18 °C', 38) + kop(150, 44, 'sneeuw: 0 °C', 25) + kop(750, 44, 'strand: 35 °C', 25) + zie(een && u > .9, kop(450, 144, 'lekker warm!', 25)) + zie(!een && v > .9, kop(450, 144, 'wat fris…', 25));
  return { svg: doek(s), tekst: een ? 'Kom je uit de sneeuw, dan voelt 18 graden warm.' : 'Kom je van het strand, dan voelt dezelfde kamer koud. Ook bij een zeestroom gaat het om het verschil met de omgeving.' };
}
/* kruik: vullen, brengen, afgeven */
function kruik(t) {
  const v = deel(t, .03, .28), r = deel(t, .34, .66), a = deel(t, .7, .98), x = 150 + r * 560, warm = v * (1 - a * .75), k = `rgb(${Math.round(110 + warm * 110)},${Math.round(150 - warm * 85)},${Math.round(190 - warm * 145)})`; let s = `<path d="M0 0H300V360H0Z" fill="#fde7bd"/><path d="M560 0H900V360H560Z" fill="#d5e6f1"/><path d="M0 300H900V360H0Z" fill="${WATER}"/>`;
  s += `<circle cx="70" cy="70" r="36" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>` + zie(t < .3, `<path d="M${f(x)} 60V150" stroke="#e8552b" stroke-width="12"/>`) + `<rect x="${f(x - 62)}" y="176" width="124" height="116" rx="28" fill="${k}" stroke="${INKT}" stroke-width="5"/><rect x="${f(x - 20)}" y="150" width="40" height="30" rx="6" fill="#4a5568" stroke="${INKT}" stroke-width="4"/>`;
  if (a > 0) for (let i = 0; i < 4; i++) { const u = (t * 6 + i / 4) % 1; s += `<path d="M${f(x + 72 + u * 60)} ${190 + i * 24}q8 -9 16 0t16 0" stroke="#e8552b" stroke-width="5" fill="none" opacity="${f((1 - u) * (1 - a * .5))}"/>`; }
  s += huisje(850, 300, 1) + zie(r > 0 && r < 1, pijl(x + 80, 326, 90, 0, '#fff', 8)) + kop(160, 344, 'evenaar', 24) + kop(700, 344, 'Noordwest-Europa', 24);
  return { svg: doek(s), tekst: t < .32 ? 'De kruik wordt gevuld met warmte. Dat doet de zon bij de evenaar.' : t < .68 ? 'De zeestroom brengt de warmte naar een koude plek.' : 'Daar geeft het water de warmte langzaam af aan de lucht.' };
}
/* kachel en de richting van de lucht */
function kachel(t) {
  const naar = t > .5; let s = `<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/><rect x="390" y="150" width="120" height="156" rx="10" fill="#4a5568" stroke="${INKT}" stroke-width="5"/><path d="M412 200H488V270H412Z" fill="#2a2f38"/><path d="M425 268Q418 232 442 210Q444 236 458 224Q482 246 474 268Z" fill="${Math.sin(t * 90) > 0 ? '#ffb02e' : '#ff9a2e'}" stroke="#e8552b" stroke-width="3"/><path d="M450 150V0" stroke="#4a5568" stroke-width="22"/>`;
  s += mens(740, 308, 1.35, naar ? '#d9772b' : '#4a7fb0'); for (let i = 0; i < 9; i++) { const u = (t * 5 + toeval(i, 1)) % 1, k = naar ? 1 : -1; s += `<path d="M${f(450 + k * (80 + u * 270) - 20)} ${f(170 + i * 14)}q10 -9 20 0t20 0" stroke="#e8552b" stroke-width="5" fill="none" opacity="${f(1 - u * .8)}"/>`; }
  s += pijl(450 + (naar ? 90 : -90), 110, naar ? 170 : -170, 0, '#5f7f9c', 9) + kop(450, 348, 'warme zee', 24) + kop(740, 348, 'land', 24) + kop(740, 144, naar ? 'warm' : 'koud', 28);
  return { svg: doek(s), tekst: naar ? 'De lucht gaat jouw kant op. Nu merk je de kachel. Zo werkt de westenwind bij ons.' : 'De kachel brandt, maar de lucht gaat de andere kant op. Je merkt er weinig van.' };
}
/* warme lucht stijgt, koude blijft liggen */
function lucht(t) {
  let s = `<path d="M0 290H450V360H0Z" fill="#e08a5a"/><path d="M450 290H900V360H450Z" fill="#2f7da6"/><path d="M450 10V350" stroke="#cbd5e1" stroke-width="4"/>`;
  for (let i = 0; i < 16; i++) { const u = (t * 2.4 + toeval(i, 1)) % 1; s += `<circle cx="${f(60 + toeval(i, 2) * 330 + Math.sin(u * 9) * 8)}" cy="${f(280 - u * 190)}" r="9" fill="#f3b08c" stroke="#a4472f" stroke-width="2" opacity="${f(1 - u * .5)}"/><circle cx="${f(480 + ((toeval(i, 3) + t * .5) % 1) * 400)}" cy="${f(278 - toeval(i, 4) * 40)}" r="9" fill="#bfdcec" stroke="#2f5d8a" stroke-width="2"/>`; }
  const w = deel(t, .25, .6); s += `<g opacity="${f(w)}">${wolk(150, 82, 1)}${wolk(310, 74, .9)}</g>`; if (t > .6) for (let i = 0; i < 10; i++) { const u = (t * 7 + toeval(i, 5)) % 1; s += drup(90 + toeval(i, 6) * 280, 108 + u * 170, 7); }
  s += `<circle cx="800" cy="70" r="32" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>` + kop(225, 340, 'warme zee', 25) + kop(675, 340, 'koude zee', 25) + zie(t > .6, kop(640, 150, 'geen wolk, geen regen', 23));
  return { svg: doek(s, 360, '#eaf4fa'), tekst: t < .3 ? 'Warme, vochtige lucht stijgt. Koude lucht blijft laag liggen.' : t < .62 ? 'Boven koelt de stijgende lucht af. Er komen wolken.' : 'Links regent het. Rechts is ook water genoeg, maar het komt niet omhoog.' };
}
/* voedselketen boven opwellend water */
function keten(t) {
  const st = i => deel(t, .08 + i * .18, .2 + i * .18), vis = (x, y, s, k) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-30 0Q0 -24 32 0Q0 24 -30 0ZM-28 0L-50 -16V16Z" fill="${k}" stroke="${INKT}" stroke-width="3"/><circle cx="18" cy="-4" r="3"/></g>`; let s = `<path d="M0 80H900V360H0Z" fill="#8cc3de"/><path d="M0 200H900V360H0Z" fill="#2f6d94" opacity=".55"/>`;
  for (let i = 0; i < 22; i++) { const u = (t * 1.6 + toeval(i, 1)) % 1; s += `<circle cx="${f(50 + toeval(i, 2) * 130)}" cy="${f(350 - u * 240)}" r="5" fill="#f6dfb4" stroke="#7a5a2a" stroke-width="1.5"/>`; } s += pijl(30, 330, 0, -170, '#fff', 8);
  const wieg = Math.sin(t * 30) * 5; s += `<g opacity="${f(st(0))}">${[...Array(14)].map((_, i) => `<circle cx="${f(230 + toeval(i, 3) * 110)}" cy="${f(100 + toeval(i, 4) * 60)}" r="9" fill="#5da04a" stroke="#2f6a2a" stroke-width="2"/>`).join('')}</g><g opacity="${f(st(1))}">${[...Array(7)].map((_, i) => `<path d="M${f(400 + toeval(i, 5) * 90)} ${f(110 + toeval(i, 6) * 60 + wieg)}q12 -10 22 0q-10 10 -22 0Z" fill="#e88a6a" stroke="${INKT}" stroke-width="2"/>`).join('')}</g><g opacity="${f(st(2))}">${vis(590 + wieg, 118, .9, '#c9d4de')}${vis(640 - wieg, 162, .9, '#c9d4de')}</g><g opacity="${f(st(3))}"><path d="M740 ${f(50 + wieg)}q22 -26 44 0q22 -26 44 0q-24 -8 -44 12q-20 -20 -44 -12Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>${mens(850, 96, .7)}</g>`;
  ['algen', 'kleine diertjes', 'vissen', 'vogels, mensen'].forEach((n, i) => { s += zie(st(i) > .5, kop([285, 445, 620, 772][i], [236, 278, 236, 278][i], n, 22)); }); s += kop(130, 60, 'licht van boven', 23) + kop(200, 340, 'voedingsstoffen omhoog', 21);
  return { svg: doek(s, 360, '#eaf4fa'), tekst: t < .26 ? 'Koud water brengt voedingsstoffen omhoog, naar het licht. Algen groeien.' : t < .62 ? 'Kleine diertjes eten de algen. Vissen eten de diertjes.' : 'Zeevogels en mensen vangen de vis. Alles begint bij het water dat omhoog komt.' };
}
/* lopende band met zinkend water als motor */
function band(t) {
  const zoet = deel(t, .45, .7), pos = 1.6 * t - .55 * zoet * Math.max(0, t - .45) * 2, L = 1360; let s = `<path d="M60 100H840V300H60Z" fill="#cfe5f1" stroke="#8fb9c9" stroke-width="3" rx="20"/>`;
  const punt = d => { d = ((d % L) + L) % L; return d < 560 ? [170 + d, 130] : d < 680 ? [730, 130 + (d - 560)] : d < 1240 ? [730 - (d - 680), 250] : [170, 250 - (d - 1240)]; };
  s += `<path d="M170 130H730V250H170Z" fill="none" stroke="#7d8b9a" stroke-width="26" stroke-linejoin="round"/>`; for (let i = 0; i < 17; i++) { const [x, y] = punt(i / 17 * L + pos * L), koud = y > 190 || x > 640; s += `<circle cx="${f(x)}" cy="${f(y)}" r="10" fill="${koud ? '#2f6db0' : '#d9572b'}" stroke="#fff" stroke-width="2"/>`; }
  s += `<g transform="translate(730 190) rotate(${f(pos * 900)})"><circle r="34" fill="#f2c230" stroke="${INKT}" stroke-width="4"/><path d="M0 -30V30M-30 0H30" stroke="${INKT}" stroke-width="5"/></g>` + `<path d="M560 ${f(98 - zoet * 2)}H840V${f(98 + zoet * 20)}H560Z" fill="#eaf8ff" stroke="#8fb9c9" stroke-width="${zoet > .02 ? 2 : 0}" opacity="${f(zoet)}"/>`;
  if (t > .42 && t < .8) for (let i = 0; i < 6; i++) { const u = (t * 7 + i / 6) % 1; s += drup(600 + i * 40, 30 + u * 60, 8, '#dff3fb'); }
  s += kop(300, 84, 'warm, bovenin', 23) + kop(330, 336, 'koud, diep', 23) + kop(730, 336, 'zinken = motor', 23) + zie(zoet > .5, kop(700, 36, 'zoet smeltwater', 23));
  return { svg: doek(s), tekst: t < .45 ? 'Zwaar, koud water zinkt. Dat is de motor van de lopende band.' : t < .75 ? 'Zoet smeltwater drijft als een laagje bovenop. Het water eronder zinkt minder goed.' : 'De motor draait langzamer. De hele band dus ook.' };
}
export const BEELDSPRAAK = maak('zee', {
  thee: [thee, 11000, 'Blazen over een kop thee, van boven gezien'],
  kamer: [kamer, 11000, 'Een kamer van 18 graden voelt warm of koud'],
  kruik: [kruik, 11000, 'Een kruik wordt gevuld, vervoerd en geeft warmte af'],
  kachel: [kachel, 10000, 'Een kachel waarvan de warmte van je af of naar je toe waait'],
  lucht: [lucht, 11000, 'Warme lucht stijgt en geeft regen, koude lucht blijft liggen'],
  keten: [keten, 12000, 'Van voedingsstoffen naar algen, diertjes, vissen, vogels en mensen'],
  band: [band, 13000, 'Een lopende band die langzamer gaat door zoet smeltwater'],
});
