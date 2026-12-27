// Animaties bij vergelijkingen in de hulpteksten van Landschapszones en landdegradatie (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, toeval, wolk } from '../beweging.js';
import { klem, deel, f, doek, pijl, hand, zie, maak, mens, munt, bak, drup, kop } from '../beeldspraak-basis.js';

/* mobiel boven een wieg: tik er één aan */
function mobiel(t) {
  const a = Math.max(0, t - .2), uit = t > .2 ? Math.exp(-a * 3) : 0, h = Math.sin(a * 46) * 7 * uit, h2 = Math.sin(a * 46 - 1) * 12 * uit, h3 = Math.sin(a * 46 - 1.7) * 12 * uit, stuk = (x, n, k) => `<path d="M${x} 0V80" stroke="${INKT}" stroke-width="3"/><circle cx="${x}" cy="104" r="26" fill="${k}" stroke="${INKT}" stroke-width="3"/>${kop(x, 158, n, 21)}`; 
  const s = `<path d="M450 0V44" stroke="${INKT}" stroke-width="4"/><g transform="translate(450 44) rotate(${f(h)})"><path d="M-250 0H250" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><g transform="translate(-230 0) rotate(${f(h2 - h)})"><path d="M0 0V46M-100 46H100" stroke="#8a5a2b" stroke-width="7"/><g transform="translate(0 46)">${stuk(-90, 'klimaat', '#5aa9cf')}${stuk(90, 'bodem', '#8a5a3c')}</g></g><g transform="translate(230 0) rotate(${f(h3 - h)})"><path d="M0 0V46M-100 46H100" stroke="#8a5a2b" stroke-width="7"/><g transform="translate(0 46)">${stuk(-90, 'planten', '#4f9f3d')}${stuk(90, 'mens', '#d9772b')}</g></g></g>` + zie(t < .22, hand(50 + deel(t, .02, .19) * 40, 200));
  return { svg: doek(s), tekst: t < .22 ? 'Je tikt één figuur aan: het klimaat.' : t < .8 ? 'Alles gaat bewegen, want het hangt aan elkaar.' : 'Zo verandert een heel landschap als één geofactor verandert.' };
}
/* statiegeldfles gaat rond */
function fles(t) {
  const P = [[450, 70], [740, 210], [450, 300], [160, 210]], u = t * 2.2 * 4, i = Math.floor(u) % 4, w = deel(u % 1, .1, .9), a = P[i], b = P[(i + 1) % 4], x = a[0] + (b[0] - a[0]) * w, y = a[1] + (b[1] - a[1]) * w, vol = i === 0 || i === 3; let s = `<ellipse cx="450" cy="185" rx="290" ry="115" fill="none" stroke="#a9b6c9" stroke-width="10" stroke-dasharray="20 14"/>`;
  s += kop(450, 40, 'winkel = plant', 23) + kop(752, 318, 'leeg = dood blad', 22) + kop(450, 350, 'inleveren = verteren', 22) + kop(148, 318, 'fabriek = bodem', 22) + `<g transform="translate(${f(x)} ${f(y)})"><path d="M-14 40V-6Q-14 -20 -7 -26V-46H7V-26Q14 -20 14 -6V40Z" fill="#dcefe0" stroke="${INKT}" stroke-width="3"/>${vol ? '<path d="M-11 37V-4Q-10 -14 -6 -20H6Q10 -14 11 -4V37Z" fill="#6fae55"/>' : ''}<rect x="-9" y="-52" width="18" height="9" fill="#c4473a" stroke="${INKT}" stroke-width="2"/></g>`;
  return { svg: doek(s), tekst: t < .5 ? 'Een statiegeldfles gaat vol naar de winkel en komt leeg terug.' : 'Dezelfde fles wordt steeds opnieuw gebruikt. Zo gaat ook een voedingsstof van bodem naar plant en terug.' };
}
/* portemonnee of spaarrekening */
function portemonnee(t) {
  const d = deel(t, .4, .66); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>'; const beurs = (x, y) => `<path d="M${f(x - 62)} ${f(y)}Q${f(x)} ${f(y - 22)} ${f(x + 62)} ${f(y)}V${f(y + 66)}H${f(x - 62)}Z" fill="#8a5a2b" stroke="${INKT}" stroke-width="4"/><circle cx="${f(x)}" cy="${f(y + 18)}" r="8" fill="#f2c230" stroke="${INKT}" stroke-width="2"/>`;
  for (const [X, n, m, naam] of [[225, 10, 1, 'regenwoud'], [675, 4, 7, 'loofbos']]) { const y = 120 - d * 220; for (let i = 0; i < n; i++) s += munt(X - 50 + i % 5 * 25, y - 14 - Math.floor(i / 5) * 24, 13); s += beurs(X, y); s += `<rect x="${X - 70}" y="236" width="140" height="82" rx="6" fill="#6b7683" stroke="${INKT}" stroke-width="4"/><rect x="${X - 58}" y="248" width="116" height="58" fill="#dfe5ec" stroke="${INKT}" stroke-width="2"/>`; for (let i = 0; i < m; i++) s += munt(X - 42 + i % 4 * 28, 292 - Math.floor(i / 4) * 26, 12); s += kop(X, 350, naam, 24); }
  s += kop(450, 40, 'planten = portemonnee', 22) + zie(t > .7, kop(225, 200, 'bijna niets over', 24) + kop(675, 200, 'nog een voorraad', 24));
  return { svg: doek(s), tekst: t < .4 ? 'Links zit bijna al het geld in de portemonnee. Rechts staat veel op de bank: de bodem.' : t < .68 ? 'De portemonnee wordt gestolen: het bos wordt gekapt.' : 'Het regenwoud is meteen arm. Onder het loofbos zit nog een voorraad in de bodem.' };
}
/* koffiefilter: water neemt kleur mee */
function filter(t) {
  const u = deel(t, .16, .9), mix = (a, b, w) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * w)).join(',')})`; let s = `<path d="M300 90H600L490 230H410Z" fill="#fff" stroke="${INKT}" stroke-width="5"/><path d="M330 120H570L486 226H414Z" fill="${mix([62, 38, 24], [176, 152, 126], u)}"/>` + bak(450, 330, 170, 86, u * .85, '#5a3420');
  if (t > .1 && t < .92) { for (let i = 0; i < 4; i++) { const w = (t * 9 + i / 4) % 1; s += drup(400 + i * 34, 20 + w * 80, 8); } for (let i = 0; i < 2; i++) { const w = (t * 9 + i / 2) % 1; s += drup(450, 236 + w * (80 - u * 60), 7, '#5a3420'); } }
  s += kop(210, 170, t < .3 ? 'donker' : u > .8 ? 'verbleekt' : '', 26) + kop(710, 60, 'regen', 24) + kop(690, 300, 'humus dieper', 24) + kop(720, 170, 'bovenlaag', 24);
  return { svg: doek(s), tekst: t < .2 ? 'Donkere koffie in een filter: dat is de humus boven in de bodem.' : t < .8 ? 'Water loopt erdoor en neemt de kleur mee naar beneden.' : 'Boven is het bleek, onderin donker. Zo ziet een podzol er ook uit.' };
}
/* twee emmers met evenveel regen, een in de zon */
function emmer(t) {
  const r = deel(t, .04, .45), v = deel(t, .45, .92); let s = '<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/><path d="M450 20V310" stroke="#cbd5e1" stroke-width="4"/>' + bak(225, 306, 190, 170, r * .7 - v * .12) + bak(675, 306, 190, 170, r * .7 - v * .66) + `<circle cx="840" cy="60" r="38" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/>`;
  if (t < .45) for (const X of [225, 675]) { s += wolk(X, 40, .8); for (let i = 0; i < 6; i++) { const w = (t * 9 + toeval(i, 1)) % 1; s += drup(X - 60 + i * 24, 66 + w * 130, 7); } } else for (const [X, n] of [[225, 1], [675, 6]]) for (let i = 0; i < n; i++) { const w = (t * 6 + i / n) % 1; s += `<path d="M${X - 60 + i * 24} ${f(150 - w * 70)}q8 -10 0 -20t0 -20" stroke="#7fa8bd" stroke-width="5" fill="none" opacity="${f(1 - w)}"/>`; }
  s += kop(225, 348, 'Siberië', 25) + kop(675, 348, 'Sahel', 25) + zie(t > .92, kop(225, 110, 'er blijft veel over', 22) + kop(655, 110, 'bijna niets', 22));
  return { svg: doek(s), tekst: t < .46 ? 'In allebei de emmers valt evenveel regen.' : t < .92 ? 'In de hitte verdampt bijna alles, in de kou weinig.' : 'Wat overblijft, is de nuttige neerslag. Daar groeien de planten van.' };
}
/* slot: één sleutel past overal */
function sleutel(t) {
  const n = Math.floor(deel(t, .1, .46) * 4.01), m = t > .54 ? 1 : 0, deur = (x, y, open, k) => `<rect x="${x}" y="${y}" width="76" height="112" fill="#40382a" stroke="${INKT}" stroke-width="3"/><path d="M${x} ${y}H${x + (open ? 24 : 76)}V${y + (open ? 128 : 112)}L${x} ${y + 112}Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>${open ? '' : `<circle cx="${x + 60}" cy="${y + 60}" r="6" fill="#f2c230" stroke="${INKT}" stroke-width="2"/>`}`, sl = (x, y) => `<g transform="translate(${f(x)} ${f(y)})"><circle r="13" fill="none" stroke="#b3261e" stroke-width="8"/><path d="M13 0H52M40 0V12M50 0V12" stroke="#b3261e" stroke-width="8"/></g>`; let s = '<path d="M20 176H880" stroke="#cbd5e1" stroke-width="4"/>';
  for (let i = 0; i < 4; i++) { s += deur(320 + i * 130, 40, i < n, '#e0a33a') + deur(320 + i * 130, 216, i < m, ['#e0a33a', '#4f8f3d', '#2f6db0', '#7d6aa8'][i]); } s += t < .5 ? sl(270 + Math.min(3, n) * 130, 100) : sl(270 + deel(t, .56, .7) * 130, 276) + zie(t > .74, `<path d="M452 236l30 30M482 236l-30 30" stroke="#b3261e" stroke-width="10"/>`);
  s += kop(150, 90, 'monocultuur', 24) + kop(150, 124, 'zelfde slot', 21) + kop(150, 266, 'gemengd', 24) + kop(150, 300, 'elk een slot', 21);
  return { svg: doek(s), tekst: t < .5 ? 'Alle deuren hebben hetzelfde slot. Eén sleutel, de ziekte, opent ze allemaal.' : 'Hier heeft elke deur een ander slot. De ziekte komt niet verder dan één gewas.' };
}
/* zandhoop met en zonder paraplu */
function paraplu(t) {
  const u = deel(t, .12, .92), hoop = (x, h, b) => `<path d="M${f(x - b)} 312Q${f(x - b * .4)} ${f(312 - h * .5)} ${x} ${f(312 - h)}Q${f(x + b * .4)} ${f(312 - h * .5)} ${f(x + b)} 312Z" fill="#d9b36b" stroke="${INKT}" stroke-width="3"/>`; let s = `<path d="M0 312H900V360H0Z" fill="#b98f62"/><path d="M450 20V310" stroke="#fff" stroke-width="5"/>` + hoop(225, 130 - u * 100, 90 + u * 90) + hoop(675, 130, 90) + `<path d="M675 180V60" stroke="${INKT}" stroke-width="6"/><path d="M520 130Q540 30 675 26T830 130Q804 112 778 130Q752 112 727 130Q701 112 675 130Q649 112 623 130Q598 112 572 130Q546 112 520 130Z" fill="#4f9f3d" stroke="${INKT}" stroke-width="4"/>`;
  for (let i = 0; i < 22; i++) { const w = (t * 8 + toeval(i, 1)) % 1, l = i % 2, x = l ? 530 + toeval(i, 2) * 290 : 80 + toeval(i, 2) * 290, eind = l ? 100 : 250; s += drup(x, w * eind, 7); } for (let i = 0; i < 8; i++) { const w = (t * 5 + i / 8) % 1; if (t < .95) s += `<circle cx="${f(225 + (i % 2 ? 1 : -1) * (60 + w * 130))}" cy="${f(286 + w * 22)}" r="5" fill="#8a6a3c"/>`; }
  s += kop(225, 348, 'kale grond', 24) + kop(675, 348, 'planten = paraplu', 24);
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .5 ? 'Twee hopen zand in de regen. Links slaan de druppels het zand los.' : 'Rechts vangt de paraplu de klap op. Dat doen bladeren en stro op een akker ook.' };
}
/* bal van een glijbaan en van een trap */
function baltrap(t) {
  const u = klem(t / .5), v = klem((t - .5) / .46) * 5, i = Math.min(4, Math.floor(v)), w = v - i; let s = `<path d="M40 70L400 300V320H40Z" fill="#c9a873" stroke="${INKT}" stroke-width="4"/><path d="M500 70${[1, 2, 3, 4, 5].map(k => `H${500 + k * 68}V${70 + k * 46}`).join('')}V320H500Z" fill="#c9a873" stroke="${INKT}" stroke-width="4"/><path d="M0 320H900" stroke="#6f8f4a" stroke-width="10"/>`;
  const x1 = 50 + u * u * 350, y1 = 58 + u * u * 224; s += `<circle cx="${f(x1)}" cy="${f(y1)}" r="19" fill="#5aa9cf" stroke="${INKT}" stroke-width="4"/>`; const x2 = 530 + (v > 0 ? (i + deel(w, 0, .6)) * 68 : 0), y2 = 51 + i * 46 + (w > .5 ? ((w - .5) * 2) ** 2 * 46 : 0); s += `<circle cx="${f(Math.min(860, x2))}" cy="${f(Math.min(292, y2))}" r="19" fill="#5aa9cf" stroke="${INKT}" stroke-width="4"/>`;
  s += kop(300, 60, 'helling: steeds sneller', 23) + kop(740, 60, 'terras: telkens rem', 23);
  return { svg: doek(s), tekst: t < .5 ? 'Op een glijbaan gaat de bal steeds sneller. Water op een helling ook.' : 'Op een trap begint hij op elke tree opnieuw. Zo remmen terrassen het water af.' };
}
/* suikerklontje in de koffie */
function klontje(t) {
  const d = deel(t, .04, .2), u = deel(t, .24, .86), y = 40 + d * 74; let s = `<path d="M280 190H620Q616 320 540 320H360Q284 320 280 190Z" fill="#fff" stroke="${INKT}" stroke-width="5"/><path d="M292 206H608Q600 306 536 308H364Q300 306 292 206Z" fill="#6b3f22"/>` + `<rect x="396" y="${f(y)}" width="108" height="108" fill="#fff" stroke="${INKT}" stroke-width="4"/><rect x="398" y="${f(y + 106 - u * 100)}" width="104" height="${f(u * 100)}" fill="#a4734a"/>${[...Array(16)].map((_, i) => `<path d="M${404 + i % 4 * 25} ${f(y + 10 + Math.floor(i / 4) * 25)}h14v14h-14Z" fill="none" stroke="#c9b8a0" stroke-width="2"/>`).join('')}` + hand(388, y + 34);
  s += zie(u > .1, pijl(560, y + 96, 0, -70 * u - 10, '#1c5f82')) + kop(700, 120, 'klontje = grond', 24) + kop(730, 270, 'koffie = grondwater', 22);
  return { svg: doek(s), tekst: t < .24 ? 'Je houdt een suikerklontje net in de koffie.' : t < .86 ? 'De koffie kruipt vanzelf omhoog door de kleine gaatjes.' : 'Zo kruipt grondwater door fijne poriën naar de oppervlakte. Dat is capillaire werking.' };
}
/* kippen en eieren: leven van de rente */
function kippen(t) {
  const een = t < .48, u = een ? t / .48 : (t - .48) / .52, kip = (x, y, o = 1) => `<g transform="translate(${f(x)} ${y})" opacity="${f(o)}"><path d="M-34 -20Q-30 -46 -4 -40Q10 -38 16 -60Q34 -66 34 -46L30 -20Q20 0 -6 0Q-30 0 -34 -20Z" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M34 -54l12 5l-11 5Z" fill="#e0a33a"/><path d="M18 -62q4 -12 10 -3q6 -9 8 5" fill="#c4473a"/><path d="M-6 0V14M6 0V14" stroke="#e0a33a" stroke-width="4"/></g>`, ei = (x, y) => `<ellipse cx="${f(x)}" cy="${y}" rx="11" ry="14" fill="#f6e3c5" stroke="${INKT}" stroke-width="2.5"/>`; let s = '<path d="M0 230H900V360H0Z" fill="#cfe0b4"/>'; const n = een ? 5 : 5 - Math.min(4, Math.floor(u * 4.6));
  for (let i = 0; i < 5; i++) if (i < n) { s += kip(130 + i * 130, 232); const w = (u * 3) % 1; s += ei(120 + i * 130 + (een ? deel(w, .6, 1) * (740 - i * 110) * 0 : 0), 262); } s += mens(810, 330, 1.3, '#4a7fb0') + (een ? ei(764, 270) + ei(748, 282) : `<g transform="translate(748 270)"><ellipse rx="26" ry="16" fill="#c98f4b" stroke="${INKT}" stroke-width="3"/><path d="M20 -8l18 -10" stroke="#fff6d8" stroke-width="8"/></g>`);
  s += kop(330, 60, een ? 'alleen de eieren eten' : 'de kippen opeten', 28) + kop(330, 100, een ? 'elke dag weer nieuwe' : `nog ${n} over`, 24);
  return { svg: doek(s, 360, '#dcebf5'), tekst: een ? 'Eet je alleen de eieren, dan houd je elke dag eten. Het gras dat bijgroeit, is het ei.' : 'Eet je de kippen zelf, dan heb je even veel en daarna niets. Dat is over de draagkracht heen gaan.' };
}
/* vriezer waarvan de stekker eruit gaat */
function vriezer(t) {
  const u = deel(t, .28, .9), uit = t > .24; let s = `<rect x="300" y="50" width="250" height="260" rx="12" fill="#e2e8f0" stroke="${INKT}" stroke-width="6"/><rect x="322" y="72" width="206" height="216" fill="rgb(${Math.round(190 + u * 50)},${Math.round(222 + u * 6)},${Math.round(240 - u * 40)})" stroke="${INKT}" stroke-width="3"/><path d="M322 180H528" stroke="${INKT}" stroke-width="4"/>`; const k = (a, b) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(',')})`;
  s += [[360, 176], [430, 176], [495, 176], [370, 284], [450, 284]].map(([x, y]) => `<path d="M${x - 26} ${y}Q${x - 28} ${f(y - 40 + u * 12)} ${x} ${f(y - 40 + u * 14)}T${x + 26} ${y}Z" fill="${k([79, 159, 61], [122, 98, 50])}" stroke="${INKT}" stroke-width="3"/>`).join('') + zie(u < .5, [...Array(14)].map((_, i) => `<path d="M${f(330 + toeval(i, 1) * 190)} ${f(80 + toeval(i, 2) * 200)}m-6 0h12m-6 -6v12" stroke="#fff" stroke-width="3" opacity="${f(1 - u * 2)}"/>`).join(''));
  if (u > .3) for (let i = 0; i < 7; i++) { const w = (t * 5 + i / 7) % 1; s += `<circle cx="${f(330 + i * 32 + Math.sin(w * 9) * 6)}" cy="${f(48 - w * 50 + 6)}" r="${f(7 + w * 8)}" fill="#c9b8d9" stroke="#6a4a8a" stroke-width="2" opacity="${f(1 - w)}"/>`; } s += `<path d="M550 280Q640 330 ${uit ? 660 : 720} ${uit ? 310 : 210}" fill="none" stroke="${INKT}" stroke-width="7"/><rect x="730" y="180" width="60" height="60" rx="8" fill="#fff" stroke="${INKT}" stroke-width="4"/><circle cx="750" cy="210" r="5"/><circle cx="770" cy="210" r="5"/><rect x="${uit ? 654 : 710}" y="${uit ? 296 : 196}" width="28" height="28" rx="4" fill="#4a5568" stroke="${INKT}" stroke-width="3"/>`;
  s += kop(150, 120, 'permafrost', 24) + kop(150, 164, '= vriezer', 24) + zie(u > .4, kop(690, 60, 'gas komt vrij', 24));
  return { svg: doek(s), tekst: t < .24 ? 'In een vriezer blijven oude planten goed. Permafrost doet dat al duizenden jaren.' : t < .6 ? 'De stekker gaat eruit: het wordt warmer.' : 'Alles begint te rotten. Er komt gas vrij, en dat maakt het nog warmer.' };
}
/* dominostenen */
function domino(t) {
  const N = ['kap', 'erosie', 'slib', 'hoogwater', 'schade'], u = klem((t - .1) / .8) * 5; let s = '<path d="M30 292H880" stroke="#b98f62" stroke-width="12"/>'; N.forEach((n, i) => { const h = deel(u - i, 0, 1) * (i < 4 ? 58 : 90), x = 110 + i * 150; s += `<g transform="rotate(${f(h)} ${x + 26} 286)"><rect x="${x}" y="126" width="26" height="160" rx="4" fill="${['#4f8f3d', '#8a5a2b', '#c99a62', '#5aa9cf', '#b3261e'][i]}" stroke="${INKT}" stroke-width="4"/></g>` + kop(x + 20, i % 2 ? 60 : 96, n, 23); }); s += zie(t < .14, hand(60 + deel(t, 0, .1) * 34, 170));
  return { svg: doek(s), tekst: t < .16 ? 'Je duwt één steen om: het bos op de helling wordt gekapt.' : t < .85 ? 'Elke steen gooit de volgende om.' : 'De laatste steen staat ver weg, in het dal. Zo werkt een kettingreactie.' };
}
/* parasol: de schaduw schuift, de plant kan niet mee */
function schaduw(t) {
  const u = deel(t, .16, .82), zx = 180 + u * 540, sx = 640 - u * 420; let s = `<path d="M0 262H900V360H0Z" fill="#ecd9a0"/><circle cx="${f(zx)}" cy="52" r="34" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/><ellipse cx="${f(sx)}" cy="310" rx="120" ry="24" fill="#8a7a4a" opacity=".55"/><path d="M430 290V120" stroke="${INKT}" stroke-width="8"/><path d="M310 140Q330 74 430 70T550 140Z" fill="#c4473a" stroke="${INKT}" stroke-width="4"/>`; const droog = deel(t, .45, .85);
  s += mens(sx + 30, 318, .95, '#4a7fb0') + `<g transform="translate(610 320)"><path d="M-20 0H20L15 -30H-20Z" fill="#b4553a" stroke="${INKT}" stroke-width="3"/><g transform="translate(0 -28) rotate(${f(droog * 50)})"><path d="M0 0V-46M0 -16Q-20 -20 -24 -38Q-6 -36 0 -22M0 -24Q20 -28 24 -46Q6 -44 0 -30" fill="${droog > .5 ? '#a8863a' : '#4f9f3d'}" stroke="${droog > .5 ? '#8a6a2c' : '#2f6a2a'}" stroke-width="4"/></g></g>`;
  s += kop(450, 352, 'schaduw = klimaat', 23) + zie(droog > .8, kop(740, 250, 'kan niet mee', 23));
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .2 ? 'Een mens en een plant zitten in de schaduw van een parasol.' : t < .82 ? 'De schaduw schuift op. De mens loopt mee.' : 'De plant kan niet lopen. Zo raken bossen en dieren hun geschikte klimaat kwijt.' };
}
export const BEELDSPRAAK = maak('zone', {
  mobiel: [mobiel, 9000, 'Een mobiel beweegt helemaal als je één figuur aantikt'], fles: [fles, 11000, 'Een statiegeldfles gaat steeds opnieuw rond'], portemonnee: [portemonnee, 11000, 'Geld in een portemonnee en geld op de bank'],
  filter: [filter, 10000, 'Water spoelt kleur uit een koffiefilter'], emmer: [emmer, 11000, 'Twee emmers met evenveel regen, een in de kou en een in de hitte'], sleutel: [sleutel, 11000, 'Eén sleutel past op alle gelijke sloten'],
  paraplu: [paraplu, 9000, 'Regen op een hoop zand zonder en met paraplu'], baltrap: [baltrap, 9000, 'Een bal rolt van een glijbaan en van een trap'], klontje: [klontje, 9000, 'Koffie kruipt omhoog in een suikerklontje'],
  kippen: [kippen, 11000, 'Eieren eten of de kippen zelf opeten'], vriezer: [vriezer, 11000, 'Een vriezer waarvan de stekker eruit gaat'], domino: [domino, 10000, 'Een rij dominostenen valt om'], schaduw: [schaduw, 10000, 'De schaduw van een parasol schuift op'],
});
