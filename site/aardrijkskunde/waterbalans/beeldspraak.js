// Animaties bij vergelijkingen in de hulpteksten van Waterbalans en watertekort (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, wolk, plant } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, bak, munt, drup, kop } from '../beeldspraak-basis.js';

/* spaargeld naast grondwater: eerst in evenwicht, dan meer uit dan in */
function geld(t) {
  const laat = t > .45, n = t < .45 ? 12 : 12 - deel(t, .48, .96) * 9; let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>';
  s += '<path d="M120 130V310H330V130" fill="#fff" stroke="#9aa7b4" stroke-width="9" stroke-linejoin="round"/>'; for (let i = 0; i < Math.round(n); i++) s += munt(150 + i % 4 * 50, 286 - Math.floor(i / 4) * 44, 20);
  s += `<path d="M560 130H780V314H560Z" fill="#c9a873" stroke="${INKT}" stroke-width="4"/><path d="M562 ${f(312 - n * 13)}H778V312H562Z" fill="${WATER}"/>${[...Array(40)].map((_, i) => `<circle cx="${f(572 + toeval(i, 1) * 196)}" cy="${f(146 + toeval(i, 2) * 156)}" r="7" fill="#a4834f" opacity=".7"/>`).join('')}`;
  for (let i = 0; i < 2; i++) { const u = (t * 6 + i / 2) % 1; s += munt(60 + u * 120, 60 + u * u * 80, 14) + drup(600 + i * 24, 60 + u * 66, 8); }
  for (let i = 0; i < (laat ? 5 : 2); i++) { const u = (t * 6 + i / (laat ? 5 : 2)) % 1; s += munt(290 + u * 130, 140 - Math.sin(u * 3) * 50 + u * 40, 14) + drup(760 + u * 100, 130 - Math.sin(u * 3) * 50 + u * 40, 8); }
  s += wolk(610, 38, .7) + kop(90, 40, 'zakgeld', 23) + kop(370, 40, 'uitgaven', 23) + kop(500, 60, 'regen', 23) + kop(800, 40, 'gebruik', 23) + kop(225, 346, 'spaargeld', 24) + kop(670, 346, 'grondwater', 24);
  return { svg: doek(s), tekst: laat ? 'Er gaat meer uit dan erin komt. De voorraad slinkt, bij allebei.' : 'Er komt evenveel in als eruit gaat. De voorraad blijft gelijk.' };
}
/* glas met knikkers */
function knikkers(t) {
  const v = deel(t, .28, .78); let s = '<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/>'; s += `<path d="M334 ${f(300 - v * 220)}H566V300H334Z" fill="${WATER}"/>`;
  for (let r = 0; r < 5; r++) for (let i = 0; i < (r % 2 ? 4 : 5); i++) { const x = 361 + i * 45 + (r % 2 ? 22 : 0), eind = 278 - r * 42, val = deel(t, r * .04, .06 + r * .04), y = -40 + (eind + 40) * val; s += `<circle cx="${f(x)}" cy="${f(y)}" r="22" fill="${['#d9b36b', '#c99a4f', '#e2c48a'][(r + i) % 3]}" stroke="${INKT}" stroke-width="3"/>`; }
  s += `<path d="M328 62V306H572V62" fill="none" stroke="#7d8b9a" stroke-width="8" stroke-linejoin="round"/>`; if (t > .26 && t < .78) s += `<path d="M540 0V${f(300 - v * 220)}" stroke="${WATER}" stroke-width="10"/><g transform="translate(590 34) rotate(-35)"><path d="M-40 -34H34L28 40H-34Z" fill="#dcebf5" stroke="${INKT}" stroke-width="4"/></g>`;
  s += zie(t > .4, pijl(690, 200, -116, -8, '#1c5f82') + kop(796, 194, 'water in de gaten', 23) + pijl(210, 200, 130, -10, '#8a6a3c') + kop(140, 194, 'zandkorrel', 23));
  return { svg: doek(s), tekst: t < .28 ? 'Het glas is vol. Er past geen knikker meer bij.' : t < .8 ? 'Water past er nog wel bij, in de gaten tussen de knikkers.' : 'Zo zit grondwater in zand: geen meer, maar water tussen de korrels.' };
}
/* put: jaren niets merken, dan ineens droog */
function put(t) {
  const n = Math.min(40, Math.round(t * 1.12 * 40)), y = 130 + n * 4.6, droog = y > 292; let s = `<path d="M0 90H900V360H0Z" fill="#c9a873"/><path d="M0 ${f(y)}H900V360H0Z" fill="#8fb9c9"/>${[...Array(70)].map((_, i) => `<circle cx="${f(toeval(i, 1) * 900)}" cy="${f(100 + toeval(i, 2) * 255)}" r="5" fill="#8a6a3c" opacity=".5"/>`).join('')}<path d="M0 90H900" stroke="#6f8f4a" stroke-width="12"/>`;
  s += `<path d="M428 60V292H472V60Z" fill="#eef3f7" stroke="${INKT}" stroke-width="4"/>${droog ? '' : `<path d="M431 ${f(y)}H469V290H431Z" fill="${WATER}"/>`}<path d="M412 60H488V42H412Z" fill="#6b7683" stroke="${INKT}" stroke-width="3"/><path d="M488 50H540V70" fill="none" stroke="#6b7683" stroke-width="13"/>` + bak(540, 124, 70, 34, .8) + zie(!droog, `<path d="M540 74V98" stroke="${WATER}" stroke-width="12"/>`);
  s += `<rect x="60" y="14" width="210" height="60" rx="10" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + kop(165, 54, `na ${n} jaar`, 28) + zie(droog, kop(700, 60, 'put droog', 30));
  return { svg: doek(s, 360, '#dcebf5'), tekst: droog ? 'Ineens komt er niets meer. Het grondwater staat dieper dan de put.' : n < 14 ? 'Elk jaar gaat er iets meer uit dan erbij komt. Aan de kraan merk je niets.' : 'Het grondwater zakt verder. Er komt nog steeds gewoon water uit de put.' };
}
/* zeewater verdampt steeds opnieuw */
function zoutglas(t) {
  const r = Math.min(3, Math.floor(t * 4)), u = t >= 1 ? 1 : t * 4 - r, vol = 1 - deel(u, .15, .85), laag = (r + deel(u, .3, .9)) * 11; let s = '<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/>';
  s += `<circle cx="780" cy="80" r="42" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>${[...Array(10)].map((_, i) => { const h = i * .628 + t * 2; return `<path d="M${f(780 + Math.cos(h) * 54)} ${f(80 + Math.sin(h) * 54)}L${f(780 + Math.cos(h) * 74)} ${f(80 + Math.sin(h) * 74)}" stroke="#f6b73c" stroke-width="8"/>`; }).join('')}`;
  s += `<path d="M358 ${f(300 - laag - vol * 170)}H542V${f(300 - laag)}H358Z" fill="${WATER}"/><path d="M358 ${f(300 - laag)}H542V302H358Z" fill="#fff" stroke="#8d99a8" stroke-width="3"/><path d="M352 60V306H548V60" fill="none" stroke="#7d8b9a" stroke-width="8" stroke-linejoin="round"/>`;
  if (u > .15 && u < .85) for (let i = 0; i < 4; i++) s += `<path d="M${385 + i * 44} ${f(110 - ((t * 500 + i * 21) % 60))}q10 -10 0 -20t0 -20" stroke="#7fa8bd" stroke-width="5" fill="none"/>`;
  s += kop(170, 130, `keer ${r + 1}`, 32) + zie(laag > 16, kop(200, 290, 'zout blijft', 25) + pijl(270, 282, 74, 8));
  return { svg: doek(s, 360, '#eef6fb'), tekst: r === 0 ? 'Zeewater in de zon. Het water verdampt, het zout blijft achter.' : r < 3 ? 'Er komt nieuw water bij. Dat verdampt ook. De zoutlaag wordt dikker.' : 'Zo gaat het ook op een akker die steeds water krijgt en niet wordt doorgespoeld.' };
}
/* regenton door het jaar */
function ton(t) {
  const nat = t < .5, v = nat ? .12 + deel(t, .04, .48) * .83 : .95 - deel(t, .54, .98) * .8; let s = `<path d="M0 316H900" stroke="${nat ? '#6f8f4a' : '#c9a24e'}" stroke-width="12"/>`;
  s += `<path d="M324 ${f(306 - v * 180)}H496V306H324Z" fill="${WATER}"/><path d="M320 120V308H500V120" fill="none" stroke="#6b4a2d" stroke-width="13" stroke-linejoin="round"/><path d="M314 180H506M314 250H506" stroke="#6b7683" stroke-width="7"/><path d="M500 282H546V296" stroke="#6b7683" stroke-width="13" fill="none"/>`;
  if (nat) { s += wolk(410, 40, 1.1); for (let i = 0; i < 10; i++) { const u = (t * 9 + toeval(i, 1)) % 1; s += drup(335 + toeval(i, 2) * 150, 66 + u * (230 - v * 180), 7); } } else { s += `<circle cx="140" cy="70" r="40" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < 4; i++) { const u = (t * 9 + i / 4) % 1; if (t < .98) s += drup(546 + u * 90, 300 - Math.sin(u * 3) * 14, 7); } }
  s += [660, 730, 800].map((x, i) => plant(x, 310, nat ? .7 : .7 + deel(t, .55, .95) * .55)).join('') + kop(170, 200, nat ? 'natte tijd' : 'droge tijd', 28);
  return { svg: doek(s, 360, nat ? '#dfe8ef' : '#fdf3dc'), tekst: nat ? 'In de natte tijd vul je de ton.' : 'In de droge tijd tap je eruit. Er is niet meer water, je gebruikt het later.' };
}
/* schaal met eten langs een rij landen */
function schaal(t) {
  const N = 4, u = klem(t / .94) * N, i = Math.min(N - 1, Math.floor(u)), w = u - i, X = k => 95 + k * 200, x = X(i) + (i < N - 1 ? deel(w, .7, 1) * 200 : 0), pak = [7, 5, 3, 1], over = k => 16 - pak.slice(0, k).reduce((a, b) => a + b, 0); let s = '<rect x="30" y="226" width="840" height="92" rx="10" fill="#c9a06c" stroke="#1d211c" stroke-width="3"/><path d="M80 318V350M820 318V350" stroke="#8a6a3c" stroke-width="14"/>';
  for (let k = 0; k < N; k++) { const n = k < i || (k === i && w > .4) || t > .94 ? pak[k] : 0; s += mens(X(k), 224, 1.1, ['#4a7fb0', '#7d93b8', '#a9b6c9', '#c9c5b8'][k]) + `<ellipse cx="${X(k) + 60}" cy="290" rx="40" ry="11" fill="#fff" stroke="${INKT}" stroke-width="3"/>`; for (let m = 0; m < n; m++) s += `<circle cx="${f(X(k) + 38 + m % 4 * 15)}" cy="${f(281 - Math.floor(m / 4) * 13)}" r="8" fill="${WATER}" stroke="${INKT}" stroke-width="1.5"/>`; }
  const rest = over(i) - (w > .4 || t > .94 ? pak[i] : 0); for (let m = 0; m < rest; m++) s += `<circle cx="${f(x + 28 + m % 6 * 14)}" cy="${f(194 - Math.floor(m / 6) * 13)}" r="8" fill="${WATER}" stroke="${INKT}" stroke-width="1.5"/>`;
  s += `<path d="M${f(x + 12)} 196H${f(x + 114)}Q${f(x + 104)} 224 ${f(x + 63)} 224T${f(x + 12)} 196Z" fill="#e8d3b8" stroke="${INKT}" stroke-width="4"/>` + kop(140, 40, 'land bij de bron', 24) + kop(760, 40, 'land bij de zee', 24) + pijl(300, 34, 300, 0, '#1c5f82');
  return { svg: doek(s), tekst: i === 0 ? 'Wie vooraan zit, schept als eerste op.' : i < 3 ? 'De schaal gaat door. Er ligt steeds minder in.' : 'Wie achteraan zit, moet het doen met wat overblijft. Zo is het ook met een rivier.' };
}
/* winkel: lege schappen of geen geld */
function winkel(t) {
  let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>'; const loop = u => 60 + deel(u, .04, .4) * 110;
  for (const k of [0, 1]) { const X = k * 450, u = k ? klem((t - .45) / .55) : klem(t / .5), x = X + loop(u); s += `<rect x="${X + 235}" y="90" width="180" height="220" fill="#e8d3b8" stroke="${INKT}" stroke-width="4"/>${[150, 215, 280].map((y, r) => `<path d="M${X + 235} ${y}H${X + 415}" stroke="${INKT}" stroke-width="5"/>${k ? [0, 1, 2, 3, 4].map(i => `<path d="M${X + 246 + i * 34} ${y - 3}v-28q8 -4 8 -12h8q0 8 8 12v28Z" fill="${WATER}" stroke="${INKT}" stroke-width="2"/>`).join('') : ''}`).join('')}` + mens(x, 318, 1.15, k ? '#b98f62' : '#4a7fb0');
    if (u > .4) s += k ? `<path d="M${f(x + 30)} 236h50v34h-50Z" fill="#8a5a2b" stroke="${INKT}" stroke-width="3"/><path d="M${f(x + 32)} 234q22 -22 46 0" fill="none" stroke="${INKT}" stroke-width="4"/>` + zie(u > .55, kop(x + 20, 176, 'leeg', 22)) : munt(x + 44, 250, 17) + munt(x + 64, 238, 17); }
  s += kop(225, 48, 'fysiek tekort', 27) + kop(675, 48, 'economisch tekort', 27);
  return { svg: doek(s), tekst: t < .5 ? 'De schappen zijn leeg. Met geld kom je ook niet verder: er is te weinig water.' : 'De schappen zijn vol, maar je kunt niet betalen. Er is water, maar geen put of leiding.' };
}
/* balans met twee kanten */
function kant(t) {
  const a = deel(t, .1, .42), b = deel(t, .52, .88), v = .25 + a * .25 + b * .35; let s = bak(450, 310, 260, 190, v); const d1 = 14 + a * 20, d2 = 34 - b * 20;
  s += `<path d="M130 110H350V146" fill="none" stroke="${WATER}" stroke-width="${f(d1)}"/><path d="M580 282H790" stroke="${WATER}" stroke-width="${f(d2)}"/>` + pijl(150, 60, 90, 0, '#1c5f82') + pijl(700, 226, 90, 0, '#1c5f82') + kop(120, 180, 'in', 34) + kop(840, 292, 'uit', 34) + zie(t > .12, kop(154, 220, 'regen opvangen, ontzilten', 22)) + zie(t > .54, kop(735, 340, 'zuinig bevloeien, lek dichten', 22)) + kop(450, 90, 'voorraad', 24);
  return { svg: doek(s), tekst: t < .5 ? 'Je kunt de <b>in</b>-kant groter maken. Dan stijgt de voorraad.' : 'Of je maakt de <b>uit</b>-kant kleiner. Ook dan blijft er meer over.' };
}
export const BEELDSPRAAK = maak('water', {
  geld: [geld, 11000, 'Spaargeld en grondwater slinken als er meer uit gaat dan in'],
  knikkers: [knikkers, 9000, 'Een vol glas knikkers waar nog water bij past'],
  put: [put, 11000, 'Een put geeft jaren water en valt dan ineens droog'],
  zoutglas: [zoutglas, 13000, 'Zeewater verdampt steeds opnieuw en laat zout achter'],
  ton: [ton, 11000, 'Een regenton vult in de natte tijd en leegt in de droge tijd'],
  schaal: [schaal, 12000, 'Een schaal eten gaat langs een rij mensen'],
  winkel: [winkel, 11000, 'Een winkel met lege schappen en een winkel zonder geld in je portemonnee'],
  kant: [kant, 10000, 'De in-kant groter of de uit-kant kleiner maken'],
});
