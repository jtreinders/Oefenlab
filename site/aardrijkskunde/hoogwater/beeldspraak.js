// Animaties bij vergelijkingen in de hulpteksten van Hoogwater (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, huisje, wolk } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, bak, drup, kop } from '../beeldspraak-basis.js';

/* alle druppels van het dak komen in dezelfde goot */
function dak(t) {
  let s = `<path d="M150 300V120L690 250V300Z" fill="#e8d3b8" stroke="${INKT}" stroke-width="3"/><path d="M130 104L700 240V262L130 126Z" fill="#b4553a" stroke="${INKT}" stroke-width="4"/>${[...Array(9)].map((_, i) => `<path d="M${190 + i * 60} ${118 + i * 14.3}v22" stroke="#7a3424" stroke-width="3"/>`).join('')}<path d="M696 240V276H746V240" fill="${WATER}" stroke="${INKT}" stroke-width="5"/><path d="M734 276V340" stroke="#6b7683" stroke-width="14"/>`;
  for (let i = 0; i < 15; i++) { const u = (t * 2.4 + toeval(i, 1)) % 1, x0 = 160 + toeval(i, 2) * 500, ds = 100 + (x0 - 130) * .2386, k = i < 2 ? '#b3261e' : WATER, val = .25; const x = u < val ? x0 : x0 + (720 - x0) * (u - val) / (1 - val), y = u < val ? -10 + (ds + 4) * u / val : ds + (x - x0) * .2386 - 4; s += drup(x, y, 8, k); }
  s += wolk(300, 34, .8) + wolk(560, 40, .9) + kop(370, 244, 'dak = stroomgebied') + kop(790, 226, 'goot = rivier', 22);
  return { svg: doek(s, 360, '#eaf2f7'), tekst: t < .5 ? 'Het regent op het dak. Volg een rode druppel naar beneden.' : 'Dichtbij of ver weg: alles komt in dezelfde goot. Zo is het ook met een rivier.' };
}
/* spons en bord */
function spons(t) {
  const g = deel(t, .08, .5), vol = deel(t, .55, .95), peil = 46 * klem((t - .06) / .87), kan = (x, a) => `<g transform="translate(${x} 74) rotate(${a})"><path d="M-46 -44H34L28 46H-40Z" fill="#dcebf5" stroke="${INKT}" stroke-width="4"/><path d="M${f(-42 + peil * .07)} ${f(peil - 8)}H${f(32 - peil * .07)}L28 44H-38Z" fill="${WATER}"/><path d="M34 -30Q70 -20 32 22" fill="none" stroke="${INKT}" stroke-width="6"/></g>`, giet = t > .06 && t < .93; let s = '<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/>';
  const mix = (a, b) => Math.round(a + (b - a) * g); s += `<rect x="130" y="206" width="240" height="96" rx="18" fill="rgb(${mix(242, 120)},${mix(201, 170)},${mix(76, 150)})" stroke="${INKT}" stroke-width="4"/>${[...Array(18)].map((_, i) => `<ellipse cx="${f(150 + toeval(i, 1) * 200)}" cy="${f(220 + toeval(i, 2) * 68)}" rx="8" ry="6" fill="${toeval(i, 3) < g ? WATER : '#c99a1c'}"/>`).join('')}<path d="M540 276Q650 318 760 276" fill="#fff" stroke="${INKT}" stroke-width="6"/><path d="M532 274H768" stroke="${INKT}" stroke-width="4"/>`;
  s += kan(200, giet ? -38 : 0) + kan(600, giet ? -38 : 0); if (giet) s += `<path d="M160 104Q154 130 160 208" stroke="${WATER}" stroke-width="13" fill="none"/><path d="M560 104Q554 150 566 280" stroke="${WATER}" stroke-width="13" fill="none"/>`;
  for (let i = 0; i < 14; i++) { const u = (t * 5 + i / 14) % 1, k = i % 2 ? 1 : -1; if (t > .12 && t < .97) s += drup(650 + k * (110 + u * 55), 280 + u * 30, 7); if (vol > .1 && t < .99) s += drup(250 + k * (122 + u * 50), 250 + u * 58, 7); }
  s += kop(330, 60, 'bosgrond', 24) + kop(740, 60, 'stenen', 24);
  return { svg: doek(s), tekst: t < .5 ? 'De spons houdt het water vast. Van het bord loopt het er meteen af.' : t < .6 ? 'De spons raakt vol.' : 'Een volle spons laat ook alles weglopen. Dan helpt het bos niet meer.' };
}
/* daardoor-ketting */
function daardoor(t) {
  const L = ['winkel onder water', 'maanden dicht', 'personeel zonder loon', 'andere winkels verkopen minder'], K = ['#b3261e', '#d9772b', '#e0a33a', '#e8c96a']; let s = '';
  L.forEach((w, i) => { const o = i ? deel(t, .04 + i * .22, .14 + i * .22) : 1, x = 30 + i * 215; s += `<g opacity="${f(o)}"><rect x="${x}" y="${f(120 + (1 - o) * 30)}" width="190" height="130" rx="14" fill="#fff" stroke="${K[i]}" stroke-width="7"/>${[[`<path d="M${x + 50} 200V150H${x + 140}V200Z" fill="#e8d3b8" stroke="${INKT}" stroke-width="3"/><path d="M${x + 42} 150H${x + 148}V164H${x + 42}Z" fill="#b4553a"/><path d="M${x + 12} 192q22 -12 42 0t42 0t42 0t28 0V238H${x + 12}Z" fill="${WATER}" opacity=".9"/>`], [`<rect x="${x + 50}" y="146" width="90" height="70" fill="#8a7a66" stroke="${INKT}" stroke-width="3"/><path d="M${x + 44} 156L${x + 146} 206M${x + 44} 206L${x + 146} 156" stroke="#d9b98a" stroke-width="12"/>`], [mens(x + 62, 236, .85) + `<rect x="${x + 96}" y="172" width="72" height="42" rx="6" fill="#8a5a2b" stroke="${INKT}" stroke-width="3"/><path d="M${x + 106} 172l10 -18h44l8 18" fill="none" stroke="${INKT}" stroke-width="3"/>`], [`<path d="M${x + 40} 156h18l14 52h70l12 -38H${x + 62}" fill="none" stroke="${INKT}" stroke-width="6"/><circle cx="${x + 80}" cy="226" r="8"/><circle cx="${x + 132}" cy="226" r="8"/>`]][i][0]}</g>`; if (i) s += `<g opacity="${f(o)}">${pijl(x - 26, 185, 24, 0, INKT, 7)}${kop(x - 12, 96, 'daardoor', 23)}</g>`; });
  s += kop(125, 290, 'direct', 26) + zie(t > .28, `<path d="M250 276H868" stroke="#d9772b" stroke-width="5"/>` + kop(560, 312, 'indirect', 26));
  return { svg: doek(s), tekst: ['Een winkel loopt vol water. Dat is een direct gevolg.', '<b>Daardoor</b> is hij maanden dicht.', '<b>Daardoor</b> verdient het personeel niets.', '<b>Daardoor</b> kopen zij minder in andere winkels. Alles na de eerste daardoor is indirect.'][Math.min(3, Math.floor(klem((t + .04) / .22, 0, 3)))] };
}
/* bad in een grotere bak */
function bad(t) {
  const v = .35 + deel(t, .05, .45) * .65, o = deel(t, .45, .85); let s = `<path d="M60 130V310H840V130" fill="none" stroke="#6f8f4a" stroke-width="18" stroke-linejoin="round"/><path d="M69 ${f(301 - o * 60)}H831V301H69Z" fill="${WATER}" opacity="${o > 0 ? 1 : 0}"/><path d="M303 ${f(296 - v * 120)}H597V303H303Z" fill="${WATER}"/><path d="M296 176V300Q296 306 310 306H590Q604 306 604 300V176" fill="none" stroke="${INKT}" stroke-width="16" stroke-linejoin="round"/><path d="M296 176V300Q296 306 310 306H590Q604 306 604 300V176" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`;
  if (t < .88) s += `<path d="M430 40H470V70" fill="none" stroke="#6b7683" stroke-width="16"/><path d="M470 74V${f(296 - v * 120)}" stroke="${WATER}" stroke-width="13"/>`; if (o > 0 && o < 1) s += `<path d="M300 172Q274 176 274 ${f(300 - o * 60)}M600 172Q626 176 626 ${f(300 - o * 60)}" stroke="${WATER}" stroke-width="12" fill="none"/>`;
  s += kop(690, 60, 'bad = rivier', 24) + kop(180, 112, 'dijk', 22) + kop(178, 226, 'uiterwaard', 24) + kop(722, 226, 'uiterwaard', 24);
  return { svg: doek(s), tekst: t < .45 ? 'Meestal blijft het water in het bad: de rivier.' : t < .85 ? 'Het bad loopt over. De grote bak vangt het op.' : 'De uiterwaard staat onder water en de dijk houdt het tegen. Dat is precies de bedoeling.' };
}
/* drie emmers op een rij */
function emmers(t) {
  const a = deel(t, .05, .32), b = deel(t, .38, .64), c = deel(t, .72, .96); let s = '<path d="M0 316H900" stroke="#7d9a5a" stroke-width="10"/><path d="M620 60V330" stroke="#a4713c" stroke-width="10" stroke-dasharray="26 10"/>';
  s += bak(160, 306, 170, 130, a) + bak(430, 306, 170, 130, b) + bak(770, 306, 150, 130, c, '#5aa9cf', '#b3261e'); const x = t < .35 ? 160 : t < .68 ? 430 : 770; if (t < .97) s += `<path d="M${x} 60V${f(306 - [a, b, c][x === 160 ? 0 : x === 430 ? 1 : 2] * 122)}" stroke="${WATER}" stroke-width="13"/>` + wolk(x, 44, .75);
  s += kop(160, 148, '1 vasthouden', 24) + zie(t > .35, kop(430, 148, '2 bergen', 24)) + zie(t > .68, kop(770, 148, '3 afvoeren', 24)) + kop(770, 348, 'de buren', 22);
  return { svg: doek(s), tekst: t < .35 ? 'Eerst vul je je eigen emmer: <b>vasthouden</b>.' : t < .68 ? 'Die is vol. Je pakt een reserve-emmer: <b>bergen</b>.' : 'Pas als die ook vol is, gaat er water naar de buren: <b>afvoeren</b>.' };
}
/* smalle vaas en brede schaal */
function vaas(t) {
  const u = deel(t, .08, .85); let s = '<path d="M0 316H900" stroke="#b98f62" stroke-width="10"/>'; s += bak(230, 306, 110, 230, u * .9) + bak(630, 306, 400, 230, u * .9 * 110 / 400);
  for (const x of [230, 630]) s += `<path d="M${x - 40} 30H${x}V54" fill="none" stroke="#6b7683" stroke-width="16"/>` + zie(t < .86 && t > .06, `<path d="M${x} 56V${f(306 - u * .9 * (x < 300 ? 1 : .275) * 222)}" stroke="${WATER}" stroke-width="11"/>`);
  s += zie(t > .86, `<path d="M300 ${f(306 - 200)}H420" stroke="#b3261e" stroke-width="6"/>` + kop(360, 94, 'hoog', 26) + kop(630, 230, 'laag', 26)) + kop(230, 348, 'smalle rivier', 23) + kop(630, 348, 'met extra geul', 23);
  return { svg: doek(s), tekst: t < .86 ? 'Uit allebei de kranen komt evenveel water.' : 'In de brede schaal staat het veel lager. Een extra geul doet hetzelfde met de rivier.' };
}
/* hogere dijk: het water gaat door naar de volgende plaats */
function doorgeven(t) {
  const hoog = deel(t, .42, .54), g = t < .42 ? deel(t, .06, .34) : 0, v = deel(t, .6, .94); let s = `<path d="M0 0H900V360H0Z" fill="#cfe0b4"/><path d="M0 170H900V240H0Z" fill="${WATER}"/>`;
  s += `<ellipse cx="230" cy="118" rx="${f(150 * g)}" ry="${f(54 * g)}" fill="${WATER}" opacity=".9"/><ellipse cx="690" cy="118" rx="${f(160 * v)}" ry="${f(62 * v)}" fill="${WATER}" opacity=".9"/>`;
  s += [150, 210, 270].map((x, i) => huisje(x, 100 + i % 2 * 14, .9)).join('') + [620, 680, 740].map((x, i) => huisje(x, 100 + i % 2 * 14, .9)).join('');
  s += `<path d="M60 166H420" stroke="#8a6a3c" stroke-width="${f(10 + hoog * 18)}"/><path d="M520 166H860" stroke="#8a6a3c" stroke-width="10"/>`;
  for (let i = 0; i < 9; i++) { const u = (t * 3 + i / 9) % 1; s += `<path d="M${f(u * 900)} ${188 + i % 3 * 17}h36" stroke="#fff" stroke-width="5" opacity=".8"/>`; }
  s += pijl(380, 270, 140, 0, '#1c5f82') + kop(230, 44, t < .42 ? 'lage dijk' : 'hogere dijk') + kop(690, 44, 'volgende plaats') + kop(450, 318, 'de rivier stroomt deze kant op', 23);
  return { svg: doek(s), tekst: t < .42 ? 'Vroeger liep het water over het land bij de stad.' : t < .6 ? 'De dijk wordt hoger. Daar kan het water niet meer heen.' : 'Het verdwijnt niet. Het gaat door en stroomt over bij de volgende plaats.' };
}
/* strand als buffer: afslag en aanvullen */
function buffer(t) {
  const u = t < .5 ? deel(t, .05, .48) : 1 - deel(t, .55, .82) + deel(t, .88, 1) * .25, x = 560 - u * 230; let s = `<path d="M0 316V190Q90 60 200 160Q260 200 ${f(x)} 236L${f(x + 170)} 316Z" fill="#ead29a" stroke="${INKT}" stroke-width="3"/><path d="M0 330V316H900V360H0Z" fill="#d9b36b"/><path d="M${f(x + 20)} 246H900V318H${f(x + 172)}Z" fill="${WATER}"/>` + huisje(52, 164, 1);
  for (let i = 0; i < 4; i++) { const w = (t * 7 + i / 4) % 1, X = 900 - w * (900 - x - 40); s += `<path d="M${f(X)} 250q-30 -34 -46 0" fill="#fff" stroke="#2f7da6" stroke-width="4"/>`; }
  if (t < .5) for (let i = 0; i < 8; i++) { const w = (t * 5 + i / 8) % 1; s += `<circle cx="${f(x + 50 + w * 230)}" cy="${f(262 + i % 3 * 14)}" r="5" fill="#d9b36b" stroke="${INKT}" stroke-width="1"/>`; }
  if (t > .52 && t < .86) { s += `<path d="M660 236H850L826 262H684Z" fill="#b4553a" stroke="${INKT}" stroke-width="4"/><rect x="780" y="200" width="42" height="36" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M670 226Q600 130 ${f(x + 30)} 222" fill="none" stroke="#d9a94f" stroke-width="15" stroke-dasharray="14 7" stroke-dashoffset="${f(-t * 900)}"/>`; }
  return { svg: doek(s, 360, '#eaf2f7'), tekst: t < .5 ? 'Golven halen zand weg. De buffer voor het duin wordt smaller.' : t < .86 ? 'Een schip spuit nieuw zand op het strand.' : 'De golven gaan door. Over een paar jaar moet het dus opnieuw.' };
}
export const BEELDSPRAAK = maak('hoogwater', {
  dak: [dak, 10000, 'Regen op een schuin dak loopt naar één goot'],
  spons: [spons, 11000, 'Water gieten op een spons en op een bord'],
  daardoor: [daardoor, 11000, 'Een ketting van gevolgen met het woord daardoor'],
  bad: [bad, 11000, 'Een bad loopt over in een grotere bak'],
  emmers: [emmers, 12000, 'Drie emmers worden na elkaar gevuld'],
  vaas: [vaas, 9000, 'Evenveel water in een smalle vaas en een brede schaal'],
  doorgeven: [doorgeven, 12000, 'Na een dijkverhoging overstroomt de volgende plaats'],
  buffer: [buffer, 12000, 'Golven halen zand weg en een schip vult het strand aan'],
});
