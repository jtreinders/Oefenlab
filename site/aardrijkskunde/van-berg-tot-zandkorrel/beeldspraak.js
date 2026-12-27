// Animaties bij vergelijkingen in de hulpteksten van Van berg tot zandkorrel (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval } from '../beweging.js';
import { deel, f, doek, pijl, zie, maak, kop } from '../beeldspraak-basis.js';

/* zandtaart: scheppen tegen de wind in */
function zandtaart(t) {
  const schep = t < .62, h = t < .62 ? 60 + deel(t, .05, .6) * 130 : 190 - deel(t, .64, 1) * 120; let s = `<path d="M0 300H900V360H0Z" fill="#e2c27a"/><path d="M${f(450 - 90 - h * .8)} 302Q${f(450 - 60)} ${f(300 - h * .4)} 420 ${f(300 - h)}Q450 ${f(290 - h)} 480 ${f(300 - h)}Q${f(450 + 60)} ${f(300 - h * .4)} ${f(450 + 90 + h * .8)} 302Z" fill="#d9b36b" stroke="${INKT}" stroke-width="3"/>`;
  if (schep) { const u = (t * 9) % 1, x = 200 + Math.min(1, u * 1.6) * 190, y = Math.max(96, 270 - Math.sin(Math.min(1, u * 1.6) * 1.9) * (h + 20)); s += `<path d="M${f(x - 130)} ${f(y - 26)}L${f(x - 26)} ${f(y - 4)}" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M${f(x - 30)} ${f(y - 16)}h58q8 24 -26 30q-32 0 -32 -30Z" fill="#c4473a" stroke="${INKT}" stroke-width="3"/>${u < .62 ? `<path d="M${f(x - 26)} ${f(y - 14)}q24 -26 50 0Z" fill="#d9b36b" stroke="${INKT}" stroke-width="2"/>` : ''}`; }
  for (let i = 0; i < 16; i++) { const u = (t * 6 + toeval(i, 1)) % 1; s += `<circle cx="${f(460 + u * 420)}" cy="${f(310 - h + toeval(i, 2) * h * .6 + u * 60)}" r="4" fill="#b98f4a" opacity="${f(1 - u * .6)}"/>`; }
  for (let i = 0; i < 3; i++) { const u = (t * 6 + i / 3) % 1; s += `<path d="M${f(320 + u * 420)} ${70 + i * 34}q30 -12 60 0t56 0" stroke="#7d93b8" stroke-width="5" fill="none" opacity="${f(Math.sin(Math.PI * u))}"/>`; }
  s += kop(180, 48, schep ? 'scheppen = optillen' : 'niet meer scheppen') + kop(710, 48, 'wind = afslijten');
  return { svg: doek(s, 360, '#dcebf5'), tekst: schep ? 'Je schept sneller dan de wind blaast. De taart wordt hoger, net als een berg die omhoog wordt geduwd.' : 'Je stopt met scheppen. De wind gaat door en de taart wordt lager.' };
}
/* suikerklontje breekt, fiets roest */
function stof(t) {
  const b = deel(t, .1, .42), r = deel(t, .5, .92); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>';
  for (let i = 0; i < 9; i++) { const x = 170 + (i % 3) * 38, y = 160 + Math.floor(i / 3) * 38; s += `<rect x="${f(x + ((i % 3) - 1) * 46 * b)}" y="${f(y + (300 - 38 - y) * b * .9)}" width="38" height="38" transform="rotate(${f((toeval(i, 1) - .5) * 70 * b)} ${f(x + 19)} ${f(y + 19)})" fill="#fff" stroke="${INKT}" stroke-width="${b > .05 ? 2.5 : 1}"/>`; }
  const mix = (a, c) => Math.round(a + (c - a) * r), k = `rgb(${mix(170, 178)},${mix(182, 86)},${mix(194, 38)})`;
  s += [590, 780].map(x => `<circle cx="${x}" cy="230" r="58" fill="none" stroke="${INKT}" stroke-width="7"/><circle cx="${x}" cy="230" r="7" fill="${INKT}"/>`).join('') + `<path d="M590 230L632 142H742L690 230ZM632 142L690 230M780 230L738 122M620 128H652" fill="none" stroke="${INKT}" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path d="M590 230L632 142H742L690 230ZM632 142L690 230M780 230L738 122" fill="none" stroke="${k}" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (let i = 0; i < 16; i++) if (r > i / 18) s += `<circle cx="${f(595 + toeval(i, 3) * 170)}" cy="${f(292 + toeval(i, 4) * 14)}" r="4" fill="#b25626"/>`;
  s += kop(227, 46, 'mechanisch') + kop(685, 46, 'chemisch') + zie(b > .9, kop(227, 344, 'nog steeds suiker', 24)) + zie(r > .8, kop(685, 344, 'roest: een andere stof', 24));
  return { svg: doek(s), tekst: t < .46 ? 'Het klontje breekt in stukken. Elk stukje is nog suiker.' : 'Het ijzer wordt roest. Dat is geen ijzer meer. Zo verandert ook kalk in water met koolzuur.' };
}
/* rivier zaagt recht omlaag, wanden zakken na */
function zaag(t) {
  const d = 40 + deel(t, .05, .9) * 210, w = Math.max(0, d - 50) * .75; let s = `<path d="M0 60H900V360H0Z" fill="#b99b78"/>${[110, 170, 230, 290].map(y => `<path d="M0 ${y}H900" stroke="#9a7d5c" stroke-width="6"/>`).join('')}<path d="M${f(450 - 22 - w)} 58L436 ${f(60 + d)}H464L${f(450 + 22 + w)} 58Z" fill="#dcebf5" stroke="${INKT}" stroke-width="3"/><path d="M0 0H900V58H0Z" fill="#dcebf5"/><path d="M438 ${f(48 + d)}H462L464 ${f(60 + d)}H436Z" fill="${WATER}" stroke="${WATER}" stroke-width="5"/>`;
  const op = Math.sin(t * 46) * 7; if (t < .97) s += `<g transform="translate(0 ${f(d + 50 + op)})"><path d="M442 0V-190H458V0${[...Array(8)].map((_, i) => `L${i % 2 ? 442 : 458} ${-i * 6}`).join('')}" fill="#e2e8f0" stroke="${INKT}" stroke-width="2.5" opacity=".85"/><rect x="432" y="-226" width="36" height="42" rx="8" fill="#c4473a" stroke="${INKT}" stroke-width="3"/></g>`;
  for (let i = 0; i < 10; i++) { const u = (t * 4 + i / 10) % 1, k = i % 2 ? 1 : -1; if (t > .3 && t < .97) s += `<circle cx="${f(450 + k * (14 + (w + 8) * (1 - u) * .95))}" cy="${f(62 + d * u * .95)}" r="${5 + i % 3 * 2}" fill="#8a6a4a" stroke="${INKT}" stroke-width="1.5"/>`; }
  s += zie(t > .9, `<path d="M${f(450 - 22 - w)} 58L450 ${f(62 + d)}L${f(450 + 22 + w)} 58" fill="none" stroke="#b3261e" stroke-width="9"/>`);
  return { svg: doek(s), tekst: t < .3 ? 'De rivier zaagt op één smalle lijn recht naar beneden.' : t < .9 ? 'De wanden worden te steil en zakken in. De rivier neemt het puin mee.' : 'Twee schuine kanten en een smalle bodem: een V.' };
}
/* groepje hand in hand door de bocht */
function hoek(t) {
  const h = -Math.PI + deel(t * .9 + .05, 0, 1) * Math.PI, cx = 450, cy = 330, R = [120, 170, 220, 270]; let s = `<path d="M${cx - 300} ${cy}A300 300 0 0 1 ${cx + 300} ${cy}H${cx + 90}A90 90 0 0 0 ${cx - 90} ${cy}Z" fill="#a9d3e6" stroke="${INKT}" stroke-width="3"/>`;
  s += [[270, '#b3261e'], [120, '#2f5d8a']].map(([r, k]) => `<path d="M${cx - r} ${cy}A${r} ${r} 0 0 1 ${f(cx + Math.cos(h) * r)} ${f(cy + Math.sin(h) * r)}" fill="none" stroke="${k}" stroke-width="7" stroke-dasharray="4 13" stroke-linecap="round"/>`).join('');
  s += `<path d="M${f(cx + Math.cos(h) * 120)} ${f(cy + Math.sin(h) * 120)}L${f(cx + Math.cos(h) * 270)} ${f(cy + Math.sin(h) * 270)}" stroke="#e0ac85" stroke-width="9"/>` + R.map((r, i) => `<ellipse cx="${f(cx + Math.cos(h) * r)}" cy="${f(cy + Math.sin(h) * r)}" rx="20" ry="20" fill="${['#2f5d8a', '#7d93b8', '#d08a5a', '#b3261e'][i]}" stroke="${INKT}" stroke-width="3"/><circle cx="${f(cx + Math.cos(h) * r)}" cy="${f(cy + Math.sin(h) * r)}" r="10" fill="#6b4a2d"/>`).join('');
  s += kop(cx, 318, 'binnenbocht', 22) + kop(750, 60, 'buitenbocht', 24);
  return { svg: doek(s, 360, '#eef4e6'), tekst: t < .55 ? 'Van boven gezien: vier mensen hand in hand door de bocht. De buitenste moet het hardst lopen.' : 'Zo stroomt water in de buitenbocht snel en neemt het mee. In de binnenbocht is het traag en blijft zand liggen.' };
}
/* rivier raakt één lijn, gletsjer vult het hele dal */
function vuldal(t) {
  const u = deel(t, .25, .92), dal = (x, g) => { const b = 12 + g * 80, w = 150 + g * 10; return `M${x - w} 70Q${f(x - w + 10 * g)} ${f(200 + 60 * g)} ${f(x - b)} 300H${f(x + b)}Q${f(x + w - 10 * g)} ${f(200 + 60 * g)} ${x + w} 70Z`; }, een = 'M75 70L213 300H237L375 70Z'; let s = `<path d="M0 70H900V360H0Z" fill="#a89a88"/><path d="${een}" fill="#eaf2f7" stroke="${INKT}" stroke-width="4"/><path d="M207 290H243L237 300H213Z" fill="${WATER}" stroke="${WATER}" stroke-width="6"/><path d="${dal(675, u)}" fill="#e4f1f8" stroke="${INKT}" stroke-width="4"/>`;
  const p = t > .12 && t < .92; if (p) { s += pijl(225, 262, 0, 44, '#b3261e', 7); for (const k of [-1, 1]) for (const [y, w] of [[130, 112], [200, 78 + u * 34], [262, 36 + u * 62]]) s += pijl(675 + k * (w - 40), y, k * 40, 10, '#b3261e', 7); s += pijl(675, 262, 0, 40, '#b3261e', 7); }
  s += `<path d="M545 110q60 24 130 0t130 0" stroke="#9cc3d8" stroke-width="5" fill="none"/>` + kop(225, 44, 'rivier') + kop(675, 44, 'gletsjer') + zie(t > .92, kop(225, 344, 'V-dal') + kop(675, 344, 'U-dal'));
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .25 ? 'De rivier raakt alleen de bodem. Het ijs raakt de bodem én de wanden.' : t < .92 ? 'Het ijs schuurt overal tegelijk. Het dal wordt breder.' : 'Smal en scherp bij de rivier, breed met een vlakke bodem bij het ijs.' };
}
/* de stroom valt stil in een grote bak, het zand zakt */
function stilbak(t) {
  let s = `<path d="M0 130H330L400 320H900V360H0Z" fill="#c9a873" stroke="${INKT}" stroke-width="3"/><path d="M0 92H900V320H400L330 130H0Z" fill="#8cc3de"/>`; const h = deel(t, .15, 1);
  s += `<path d="M330 130Q${f(380 + h * 200)} ${f(140 - h * 30)} ${f(400 + h * 300)} 320H400Z" fill="#e0bf7d" stroke="#a37d42" stroke-width="3"/>`;
  for (let i = 0; i < 34; i++) { const u = (t * 2.2 + toeval(i, 1)) % 1, x = u < .5 ? u * 2 * 340 : 340 + (1 - (1 - (u - .5) * 2) ** 2) * (90 + h * 260), y = u < .5 ? 102 + toeval(i, 2) * 22 : 110 + toeval(i, 2) * 14 + ((u - .5) * 2) ** 2 * (185 - h * 40); s += `<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="#b98f4a" stroke="${INKT}" stroke-width="1"/>`; }
  s += pijl(60, 70, 170, 0, '#1c5f82') + pijl(480, 70, 46, 0, '#1c5f82') + kop(145, 44, 'rivier: snel', 24) + kop(560, 44, 'zee: bijna stil', 24) + zie(t > .85, kop(480, 262, 'nieuw land', 24));
  return { svg: doek(s, 360, '#eef6fb'), tekst: t < .35 ? 'De rivier komt in een grote, stille bak water: de zee.' : 'De stroom valt bijna weg. Het zand zakt en er groeit een delta.' };
}
/* potlood slijt van scherp naar rond, net als een berg */
function potlood(t) {
  const u = deel(t, .12, .9), top = 60 + u * 130, r = 4 + u * 34, x = 250 + Math.sin(t * 40) * 16 * (t < .9 ? 1 : 0); let s = '<path d="M470 20V340" stroke="#cbd5e1" stroke-width="4"/>';
  s += `<g transform="rotate(180 ${f(x)} 158)"><path d="M${f(x - 42)} 0V${f(190 - u * 20)}H${f(x + 42)}V0Z" fill="#f2c230" stroke="${INKT}" stroke-width="4"/><path d="M${f(x - 14)} 0V${f(190 - u * 20)}M${f(x + 14)} 0V${f(190 - u * 20)}" stroke="#c99a1c" stroke-width="3"/><path d="M${f(x - 42)} ${f(190 - u * 20)}L${f(x - r)} ${f(300 - u * 66)}Q${f(x)} ${f(312 - u * 56)} ${f(x + r)} ${f(300 - u * 66)}L${f(x + 42)} ${f(190 - u * 20)}Z" fill="#efd2a4" stroke="${INKT}" stroke-width="4"/><path d="M${f(x - r * .9)} ${f(296 - u * 64)}Q${f(x)} ${f(312 - u * 56)} ${f(x + r * .9)} ${f(296 - u * 64)}Z" fill="${INKT}" stroke="${INKT}" stroke-width="4"/></g>`;
  s += `<path d="M500 320L${f(640 - u * 20)} ${f(top + 90 - u * 10)}Q${f(690 - r)} ${f(top)} 690 ${f(top - 6)}Q${f(690 + r * 1.6)} ${f(top)} ${f(745 + u * 20)} ${f(top + 100 - u * 10)}L880 320Z" fill="#8f8a80" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`;
  s += zie(u < .5, `<path d="M690 ${f(top - 6)}L${f(664 - r)} ${f(top + 46)}L684 ${f(top + 38)}L700 ${f(top + 50)}L${f(714 + r)} ${f(top + 44)}Z" fill="#fff" stroke="${INKT}" stroke-width="2" opacity="${f(1 - u * 2)}"/>`) + kop(690, 350, t < .3 ? 'jong gebergte' : t > .85 ? 'oud gebergte' : '', 26) + kop(250, 350, t < .3 ? 'nieuw' : t > .85 ? 'veel gebruikt' : '', 26);
  return { svg: doek(s), tekst: t < .3 ? 'Een nieuw potlood heeft een scherpe punt. Een jonge berg ook.' : t < .85 ? 'Bij het gebruiken slijt de punt. Bij de berg doen water, wind en ijs dat.' : 'Rond en laag: dat is juist oud.' };
}
export const BEELDSPRAAK = maak('berg', {
  zandtaart: [zandtaart, 12000, 'Zand scheppen op een taart terwijl de wind er zand afblaast'],
  stof: [stof, 10000, 'Een suikerklontje breekt en een fiets roest'],
  zaag: [zaag, 11000, 'Een zaag gaat recht omlaag en de wanden zakken in tot een V'],
  hoek: [hoek, 9000, 'Vier mensen lopen hand in hand door een bocht'],
  vuldal: [vuldal, 10000, 'Een rivier schuurt op één lijn, een gletsjer langs het hele dal'],
  stilbak: [stilbak, 11000, 'Zand zakt waar de rivier in de stille zee komt'],
  potlood: [potlood, 10000, 'Een potloodpunt en een berg slijten van scherp naar rond'],
});
