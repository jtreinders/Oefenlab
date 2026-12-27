// Animaties bij vergelijkingen in de hulpteksten van Energietransitie (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, toeval, boom, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, hand, zie, maak, mens, munt, bak, kop } from '../beeldspraak-basis.js';
const C = (x, y, r = 11, k = '#2b2f36') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${k}" stroke="#fff" stroke-width="2"/><text x="${f(x)}" y="${f(y + r * .42)}" text-anchor="middle" style="font-size:${r * 1.2}px;font-weight:700;fill:#fff">C</text>`;
const bliksem = (x, y, s = 1) => `<path transform="translate(${f(x)} ${f(y)}) scale(${s})" d="M8 -34L-18 6H-2L-8 34L18 -8H2Z" fill="#f2c230" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/>`;

/* sinaasappel persen: bron en sap */
function sap(t) {
  const d = t < .5 ? deel(t, .08, .3) : 1, v = deel(t, .16, .5), b = deel(t, .54, .9); let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/><path d="M40 316H420" stroke="#b98f62" stroke-width="10"/>';
  s += bak(225, 308, 130, 100, v * .85, '#f59a23') + `<path d="M150 196H300L262 214H188Z" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/><ellipse cx="225" cy="${f(156 + d * 18)}" rx="${f(48 + d * 12)}" ry="${f(46 - d * 22)}" fill="#f59a23" stroke="${INKT}" stroke-width="4"/>` + zie(t < .5, `<path d="M225 ${f(108 + d * 40)}V20M165 ${f(108 + d * 42)}H285" stroke="#6b7683" stroke-width="16" stroke-linecap="round"/>`);
  if (t > .16 && t < .5) s += `<path d="M225 214V${f(306 - v * 80)}" stroke="#f59a23" stroke-width="9" stroke-dasharray="14 7" stroke-dashoffset="${f(-t * 400)}"/>`;
  s += kop(110, 170, 'bron', 25) + kop(350, 270, 'sap', 25);
  s += `<g transform="translate(540 190)"><path d="M-5 110L-3 0H3L5 110Z" fill="#fff" stroke="${INKT}" stroke-width="3"/><g transform="rotate(${f(t * 900)})">${[0, 120, 240].map(h => `<path transform="rotate(${h})" d="M-4 0L0 -62L5 0Z" fill="#fff" stroke="${INKT}" stroke-width="2.5"/>`).join('')}</g></g><circle cx="650" cy="82" r="26" fill="#f6b73c" stroke="${INKT}" stroke-width="3"/><path d="M612 176L630 126H704L686 176Z" fill="#2f5d8a" stroke="${INKT}" stroke-width="3"/><path d="M632 300Q624 250 654 222Q656 252 672 240Q694 262 686 300Z" fill="#4a90d0" stroke="${INKT}" stroke-width="3"/>` + bliksem(820, 190, 1.4);
  if (b > 0) for (const [x, y] of [[596, 190], [710, 150], [700, 270]]) s += pijl(x, y, (770 - x) * b, (190 - y) * b, '#8a6a10', 6);
  s += kop(630, 344, 'wind, zon, gas: bronnen', 23) + kop(820, 270, 'stroom', 25);
  return { svg: doek(s), tekst: t < .5 ? 'De sinaasappel is de bron. Het sap pers je eruit.' : 'Gas, wind en zon zijn de bronnen. Stroom maak je daarvan, zoals sap.' };
}
/* blikje: vol en dicht, daarna leeg */
function blikje(t) {
  const u = deel(t, .5, .86), gas = 1 - deel(t, .34, .56), blik = (x, d) => `<path d="M${x - 62} 90H${x + 62}Q${f(x + 62 - d * 44)} 180 ${x + 62} 290H${x - 62}Q${f(x - 62 + d * 44)} 180 ${x - 62} 90Z" fill="#c4473a" stroke="${INKT}" stroke-width="5"/><ellipse cx="${x}" cy="90" rx="62" ry="13" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/>`; let s = '<path d="M0 304H440" stroke="#b98f62" stroke-width="12"/><path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>';
  s += blik(225, u * .9); for (let i = 0; i < 16 * gas; i++) s += `<circle cx="${f(180 + toeval(i, 1) * 90)}" cy="${f(120 + toeval(i, 2) * 150)}" r="7" fill="#fff" opacity=".9"/>`; if (t > .32 && t < .58) for (let i = 0; i < 7; i++) { const w = (t * 9 + i / 7) % 1; s += `<circle cx="${f(225 + (i - 3) * 8 * (1 + w))}" cy="${f(84 - w * 74)}" r="7" fill="#e6edf3" stroke="#8d99a8" stroke-width="2"/>`; }
  s += hand(156 + u * 32, 190, 1) + hand(294 - u * 32, 190, -1); if (t < .32) s += pijl(196, 236, -30, 0, '#fff', 6) + pijl(254, 236, 30, 0, '#fff', 6);
  const z = u * 26; s += `<path d="M470 ${f(110)}Q675 ${f(110 + z * 1.6)} 880 110V190Q675 ${f(190 + z * 1.6)} 470 190Z" fill="#c9a873" stroke="${INKT}" stroke-width="3"/><path d="M470 190Q675 ${f(190 + z * 1.6)} 880 190V${270}H470Z" fill="#e2c27a" stroke="${INKT}" stroke-width="3"/><path d="M470 270H880V320H470Z" fill="#8a7a66" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < 34 * (.12 + gas * .88); i++) s += `<circle cx="${f(490 + toeval(i, 3) * 370)}" cy="${f(226 + toeval(i, 4) * 36)}" r="6" fill="#4a90d0"/>`;
  s += `<g transform="translate(675 ${f(112 + z * .8)}) rotate(${f(u * -5)})">${huisje(0, 0, 1)}</g>` + `<path d="M800 60V${230}" stroke="#4a5568" stroke-width="11"/>` + kop(225, 44, t < .32 ? 'vol' : t < .58 ? 'gas eruit' : 'leeg', 27) + kop(640, 44, 'Groningen', 27) + kop(675, 346, 'gas in het gesteente', 22);
  return { svg: doek(s), tekst: t < .32 ? 'Een vol, dicht blikje knijp je bijna niet in. De druk duwt terug.' : t < .58 ? 'Het gas gaat eruit.' : 'Nu geeft het mee. Zo werd het gesteente samengedrukt en zakte de bodem.' };
}
/* twee vragen, drie soorten energie */
function vakjes(t) {
  const R = [['kolen', 1, 1], ['wind', 0, 0], ['kernenergie', 0, 1]]; let s = kop(500, 50, 'CO₂ bij het maken?', 23) + kop(765, 50, 'raakt het op?', 23);
  R.forEach(([n, a, b], i) => { const y = 78 + i * 92; s += `<rect x="30" y="${y}" width="850" height="78" rx="12" fill="${i === 2 && t > .8 ? '#fff3c4' : '#fff'}" stroke="#cbd5e1" stroke-width="3"/>` + kop(190, y + 50, n, 27); [[500, a, .1 + i * .24], [765, b, .2 + i * .24]].forEach(([x, w, m]) => { const o = deel(t, m, m + .07); if (o > 0) s += `<g opacity="${f(o)}"><circle cx="${x}" cy="${y + 39}" r="30" fill="${w ? '#b3261e' : '#4f8f3d'}" stroke="${INKT}" stroke-width="3"/>${kop(x, y + 49, w ? 'ja' : 'nee', 24)}</g>`; }); });
  return { svg: doek(s), tekst: t < .3 ? 'Kolen: ja en ja.' : t < .56 ? 'Wind: nee en nee.' : 'Kernenergie: nee en ja. Die past in geen van de twee vakjes.' };
}
/* honderd blokjes energie */
function blokjes(t) {
  let s = ''; const a = deel(t, .22, .42), b = deel(t, .46, .62), wissel = t > .78; for (let i = 0; i < 100; i++) { const k = i % 20, r = Math.floor(i / 20), stroom = i >= 80, groen = i >= 90, x = 90 + k * 36, y = 66 + r * 36 + (stroom ? a * 46 : 0); s += `<rect x="${x}" y="${f(y)}" width="32" height="32" fill="${groen && b > .5 ? '#4f9f3d' : stroom && a > .3 ? '#f2c230' : '#c3c9d1'}" stroke="${INKT}" stroke-width="2"/>`; }
  s += kop(450, 40, 'alle energie: 100 blokjes', 24) + zie(a > .8, kop(270, 324, 'stroom: 20', 24)) + zie(b > .8, kop(630, 324, 'groene stroom: 10', 24)); if (t > .66) s += wissel ? '<rect x="82" y="58" width="732" height="234" fill="none" stroke="#b3261e" stroke-width="6"/>' : '<rect x="82" y="248" width="732" height="46" fill="none" stroke="#b3261e" stroke-width="6"/>';
  return { svg: doek(s), tekst: t < .44 ? '20 van de 100 blokjes zijn stroom.' : t < .66 ? 'De helft daarvan is groen: 10 blokjes.' : !wissel ? 'Kijk je alleen naar de stroom: 10 van de 20 is 50%.' : 'Kijk je naar alle energie: 10 van de 100 is 10%. Allebei waar.' };
}
/* koelkast en warmtepomp */
function pomp(t) {
  let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/><path d="M0 310H900" stroke="#b98f62" stroke-width="10"/>'; const v = (x, y, k = '#e8552b') => `<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="${k}" stroke="${INKT}" stroke-width="2"/>`;
  s += `<rect x="70" y="80" width="180" height="224" rx="10" fill="#dcebf5" stroke="${INKT}" stroke-width="6"/><path d="M70 170H250M84 230H236" stroke="${INKT}" stroke-width="4"/><path d="M110 226v-26h20v26ZM160 226v-34h26v34Z" fill="#6fae55" stroke="${INKT}" stroke-width="2"/><rect x="262" y="96" width="16" height="190" fill="#6b7683"/>`;
  s += `<path d="M600 304V160L710 80L820 160V304Z" fill="#fdf3dc" stroke="${INKT}" stroke-width="6"/><rect x="524" y="236" width="62" height="66" rx="6" fill="#cbd5e1" stroke="${INKT}" stroke-width="4"/><circle cx="555" cy="269" r="22" fill="#fff" stroke="${INKT}" stroke-width="3"/><path transform="rotate(${f(t * 2200)} 555 269)" d="M555 251V287M537 269H573" stroke="${INKT}" stroke-width="5"/>`;
  for (let i = 0; i < 9; i++) { const u = (t * 3.4 + i / 9) % 1, y = 120 + toeval(i, 1) * 160; s += v(110 + u * 300, y) + zie(t > .4, v(470 + u * 330, u < .28 ? 200 + toeval(i, 2) * 80 : 180 + toeval(i, 2) * 100)); }
  s += kop(160, 60, 'binnen koud', 23) + kop(362, 60, 'warm', 23) + kop(520, 60, 'buiten', 23) + kop(710, 60, 'binnen warm', 23) + kop(200, 346, 'koelkast', 25) + kop(710, 346, 'warmtepomp', 25);
  return { svg: doek(s), tekst: t < .4 ? 'De koelkast haalt warmte van binnen en brengt die naar buiten.' : 'De warmtepomp doet het andersom: warmte van buiten naar binnen. De stroom is alleen voor het pompen.' };
}
/* emmer met grote kraan: snel, maar zo leeg */
function emmer(t) {
  const u = t * 7, a = 1 - klem(u / .6), b = 1 - t * .92, dag = Math.min(7, Math.floor(u) + 1); let s = `<path d="M0 330H900" stroke="#b98f62" stroke-width="10"/>` + bak(210, 230, 120, 90, a, '#f2c230') + bak(650, 230, 380, 180, b, '#f2c230');
  s += `<path d="M210 234V262" stroke="#6b7683" stroke-width="40"/><path d="M650 234V262" stroke="#6b7683" stroke-width="40"/>` + zie(a > 0, '<path d="M210 262V326" stroke="#f2c230" stroke-width="32"/>') + zie(b > .05 && t < .99, '<path d="M650 262V326" stroke="#f2c230" stroke-width="32"/>');
  s += `<rect x="380" y="16" width="140" height="46" rx="8" fill="#fff" stroke="${INKT}" stroke-width="3"/>` + kop(450, 48, 'dag ' + dag, 26) + kop(180, 110, 'batterij', 25) + zie(a <= 0, kop(210, 300, 'leeg', 27)) + kop(774, 300, 'grote voorraad', 24);
  return { svg: doek(s), tekst: a > 0 ? 'Allebei hebben ze dezelfde grote kraan: evenveel vermogen.' : t < .95 ? 'De kleine emmer is na een paar uur leeg. De grote kan door.' : 'Voor zeven donkere dagen heb je een grotere emmer nodig: meer voorraad.' };
}
/* één koolstofatoom gaat rond */
function rond(t) {
  const P = [[450, 60], [170, 250], [482, 236], [610, 216], [482, 236], [400, 60]], u = klem(t / .96) * 5, i = Math.min(4, Math.floor(u)), w = deel(u - i, .1, .9), a = P[i], b = P[i + 1], x = a[0] + (b[0] - a[0]) * w, y = a[1] + (b[1] - a[1]) * w - Math.sin(Math.PI * w) * (i === 1 ? 50 : 20); let s = `<path d="M0 290H900V360H0Z" fill="#8fbf6a"/>`;
  for (let k = 0; k < 9; k++) s += `<path d="M${130 + k * 11} 292q${k % 2 ? 9 : -9} -40 ${k % 2 ? 2 : -2} -64" stroke="#4f8f3d" stroke-width="6" fill="none"/>`;
  s += `<g transform="translate(610 284)"><path d="M-80 -78Q-80 -106 -46 -106H52Q80 -106 80 -78V-34H-80Z" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M-50 -102Q-26 -64 0 -102ZM24 -44q22 -28 46 0v10H24Z" fill="${INKT}"/><path d="M-66 -34V6M-38 -34V6M42 -34V6M66 -34V6" stroke="${INKT}" stroke-width="10"/><path d="M-80 -82Q-132 -70 -136 -44Q-124 -26 -80 -52Z" fill="#f3c9a8" stroke="${INKT}" stroke-width="4"/></g>`;
  for (let k = 0; k < 7; k++) s += C(120 + toeval(k, 1) * 660, 40 + toeval(k, 2) * 60, 9, '#a3abb5'); s += C(x, y, 19, '#b3261e') + kop(170, 338, 'gras', 25) + kop(610, 338, 'koe', 25) + kop(826, 66, 'lucht', 25);
  return { svg: doek(s, 360, '#dcebf5'), tekst: ['Eén koolstofatoom zweeft in de lucht. Het gras neemt het op.', 'De koe eet het gras.', 'Het atoom zit nu in de koe.', 'De koe ademt uit…', '… en het atoom zweeft weer in de lucht. Er is er geen bij gekomen.'][i] };
}
/* geld gaat rond, dan wordt een schat opgegraven */
function schat(t) {
  const g = deel(t, .5, .8); let s = `<path d="M0 250H900V360H0Z" fill="#b98f62"/><path d="M0 250H900" stroke="#6f8f4a" stroke-width="12"/>`; const N = [150, 290, 430, 570]; N.forEach((x, i) => { s += mens(x, 246, 1, ['#4a7fb0', '#d9772b', '#6fae55', '#a9b6c9'][i]); });
  const baan = u => { u = ((u % 1) + 1) % 1; return u < .5 ? [130 + u * 2 * 460, 118 - Math.sin(u * 2 * Math.PI) * 40] : [590 - (u - .5) * 2 * 460, 118 + Math.sin((u - .5) * 2 * Math.PI) * 22]; };
  for (let i = 0; i < 6; i++) { const [x, y] = baan(t * 1.6 + i / 6); s += munt(x, y, 15); } const extra = Math.floor(g * 6.01); for (let i = 0; i < extra; i++) { const [x, y] = baan(t * 1.6 + i / 6 + .083); s += munt(x, y, 15, '#e8552b'); }
  s += mens(790, 246, 1, '#8a5a2b') + `<path d="M700 252H760V${f(252 + deel(t, .3, .48) * 50)}H700Z" fill="#7a5a38"/><rect x="694" y="296" width="72" height="42" rx="5" fill="#8a5a2b" stroke="${INKT}" stroke-width="4"/>` + zie(t > .46, `<path d="M694 296L706 270H778L766 296Z" fill="#a9713f" stroke="${INKT}" stroke-width="4"/>${[0, 1, 2].slice(0, Math.max(0, 3 - Math.floor(extra / 2))).map(i => munt(712 + i * 18, 294, 9, '#e8552b')).join('')}`);
  s += kop(360, 40, `in de klas: ${6 + extra} munten`, 26) + zie(t > .46, kop(560, 330, 'schat = fossiel', 25));
  return { svg: doek(s), tekst: t < .3 ? 'Het geld gaat rond. Het totaal blijft gelijk.' : t < .5 ? 'Iemand graaft een oude schat op…' : t < .82 ? '… en geeft die uit.' : 'Nu gaat er ineens meer rond. Zo komt fossiele koolstof er bij in de lucht.' };
}
/* bos als spaarpot */
function bosspaar(t) {
  const g = deel(t, .04, .42), k = deel(t, .7, .78), v = g * (1 - deel(t, .72, .94)); let s = `<path d="M0 306H900" stroke="#6f8f4a" stroke-width="12"/>`; for (let i = 0; i < 5; i++) { const x = 80 + i * 78; s += k > .5 ? `<path d="M${x - 9} 302V284H${x + 9}V302Z" fill="#8a5a2b" stroke="${INKT}" stroke-width="3"/>` : boom(x, 302, .6 + g * 1.6); }
  s += `<path d="M560 304V130H820V304Z" fill="#f7e4ea" stroke="${INKT}" stroke-width="5"/><path d="M660 130H720" stroke="${INKT}" stroke-width="12"/>`; const n = Math.round(v * 24); for (let i = 0; i < n; i++) s += C(585 + i % 6 * 42, 284 - Math.floor(i / 6) * 40, 16);
  if (t < .42) for (let i = 0; i < 3; i++) { const u = (t * 7 + i / 3) % 1; s += C(690 + (i - 1) * 30 * (1 - u), 30 + u * 96, 12, '#6b7683'); } if (t > .46 && t < .68) for (let i = 0; i < 2; i++) { const u = (t * 7 + i / 2) % 1; s += C(690 + (u < .5 ? 0 : (u - .5) * 220), 30 + (u < .5 ? u * 180 : 90 - (u - .5) * 60), 12, '#6b7683'); } if (t > .74 && t < .97) for (let i = 0; i < 7; i++) { const u = (t * 6 + i / 7) % 1; s += C(690 + (i - 3) * 24 * u, 124 - u * 110, 12, '#b3261e'); }
  s += kop(240, 344, t < .42 ? 'groeiend bos' : t < .7 ? 'volgroeid bos' : 'gekapt en verbrand', 25) + kop(690, 344, 'koolstof in het hout', 24);
  return { svg: doek(s), tekst: t < .43 ? 'Een groeiend bos is een spaarpot die voller wordt.' : t < .7 ? 'Een volgroeid bos is een volle spaarpot. Er past niets meer bij.' : 'Kap en brand je het bos, dan gaat de spaarpot open. De koolstof gaat naar de lucht.' };
}
/* trein op rails, schip kiest een haven */
function route(t) {
  const draai = deel(t, .5, .62), u = klem((t - .04) / .92); let s = `<path d="M0 0H900V150H0Z" fill="#dfe8cf"/><path d="M0 150H900V360H0Z" fill="#9ccbe2"/><path d="M40 92H860" stroke="#6b4a2d" stroke-width="22" stroke-dasharray="8 14"/><path d="M40 84H860M40 100H860" stroke="#4a5568" stroke-width="5"/>`;
  const tx = 60 + u * 620; s += `<g transform="translate(${f(tx)} 92)">${[0, 1].map(i => `<rect x="${i * 74}" y="-26" width="66" height="32" rx="14" fill="#c9d4de" stroke="${INKT}" stroke-width="3"/>`).join('')}<rect x="148" y="-34" width="46" height="40" rx="5" fill="#b3261e" stroke="${INKT}" stroke-width="3"/></g>`;
  const y1 = 205, y2 = 310, p = x => x, sx = 70 + u * 600, sy = 255 + (sx > 360 ? klem((sx - 360) / 240) * ((draai ? y2 : y1) - 255) : 0), mik = t > .42; const doel = t < .42 ? 0 : 1; const yy = 255 + klem((sx - 370) / 260) * 55 * doel - klem((sx - 200) / 90) * 14 * (1 - deel(t, .42, .52));
  s += `<path d="M90 255Q400 255 780 ${y1}" stroke="#fff" stroke-width="4" stroke-dasharray="12 10" fill="none" opacity="${doel ? .4 : 1}"/><path d="M90 255Q400 255 780 ${y2}" stroke="#fff" stroke-width="4" stroke-dasharray="12 10" fill="none" opacity="${doel ? 1 : .4}"/><g transform="translate(${f(sx)} ${f(yy)})"><path d="M-54 0H62L44 24H-40Z" fill="#b4553a" stroke="${INKT}" stroke-width="3"/>${[-26, 4, 34].map(x => `<path d="M${x - 14} 0a14 14 0 0 1 28 0Z" fill="#fff" stroke="${INKT}" stroke-width="3"/>`).join('')}</g>`;
  s += `<path d="M790 170H900V240H790ZM790 275H900V345H790Z" fill="#dfe8cf" stroke="${INKT}" stroke-width="3"/>` + munt(818, 205, 15) + [0, 1, 2].slice(0, doel ? 3 : 1).map(i => munt(812 + i * 30, 310, 15)).join('') + kop(140, 40, 'buis = spoor', 24) + kop(150, 334, 'lng = schip', 24);
  return { svg: doek(s), tekst: t < .42 ? 'De trein kan alleen waar rails ligt. Het schip kan nog kiezen.' : 'De onderste haven betaalt nu meer. Het schip draait bij. De trein kan dat niet.' };
}
export const BEELDSPRAAK = maak('energie', {
  sap: [sap, 11000, 'Een sinaasappel wordt sap, wind en zon en gas worden stroom'],
  blikje: [blikje, 11000, 'Een vol blikje en een leeg blikje worden ingeknepen'],
  vakjes: [vakjes, 11000, 'Twee vragen over kolen, wind en kernenergie'],
  blokjes: [blokjes, 13000, 'Honderd blokjes energie, waarvan twintig stroom en tien groen'],
  pomp: [pomp, 10000, 'Een koelkast en een warmtepomp verplaatsen warmte'],
  emmer: [emmer, 11000, 'Een kleine en een grote emmer met dezelfde grote kraan'],
  rond: [rond, 13000, 'Eén koolstofatoom gaat van lucht naar gras naar koe naar lucht'],
  schat: [schat, 12000, 'Geld gaat rond in een klas en er komt een opgegraven schat bij'],
  bosspaar: [bosspaar, 13000, 'Een bos als spaarpot die vol raakt en opengaat'],
  route: [route, 11000, 'Een trein op rails en een schip dat van haven wisselt'],
});
