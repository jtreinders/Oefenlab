// Animaties bij vergelijkingen in de hulpteksten van Globalisering (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, toeval, huisje } from '../beweging.js';
import { klem, deel, f, doek, pijl, zie, maak, mens, munt, bak, kop } from '../beeldspraak-basis.js';

/* spinnenweb: trek aan één draad */
function web(t) {
  const a = klem((t - .22) / .7), tril = t > .22 ? Math.exp(-a * 2.4) : 0, P = (i, r) => { const h = i / 10 * 6.283 + .2, x0 = 450 + Math.cos(h) * r * 1.5, y0 = 180 + Math.sin(h) * r, d = Math.hypot(x0 - 120, y0 - 180) / 400, g = Math.sin(t * 110 - d * 7) * tril * 13 * (t > .22 + d * .1 ? 1 : 0); return [x0 + g, y0 + g * .7]; }; let s = '';
  for (let i = 0; i < 10; i++) { const e = P(i, 158); s += `<path d="M450 180L${f(e[0])} ${f(e[1])}" stroke="#6b7683" stroke-width="3"/>`; } for (const r of [42, 82, 122, 156]) s += `<path d="M${[...Array(10)].map((_, i) => P(i, r).map(f).join(' ')).join('L')}Z" fill="none" stroke="#6b7683" stroke-width="3"/>`;
  [[4, 'koffie', '#8a5a2b'], [8, 'telefoon', '#2f6db0'], [1, 'winkel', '#4f8f3d'], [6, 'bank', '#e0a33a']].forEach(([i, n, k]) => { const [x, y] = P(i, 122); s += `<circle cx="${f(x)}" cy="${f(y)}" r="17" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + kop(x, y + (y < 180 ? -26 : 44), n, 21); }); const w = t < .22 ? deel(t, .06, .2) * 40 : 0, p = P(5, 158); s += pijl(p[0] - 10, p[1], -60 - w, 0, '#b3261e');
  return { svg: doek(s), tekst: t < .22 ? 'Je trekt aan één draad van het web.' : t < .75 ? 'Het hele web trilt mee, ook aan de andere kant.' : 'Zo raakt een gebeurtenis ver weg ook jouw winkel.' };
}
/* elastiek met twee steden */
function elastiek(t) {
  const u = deel(t, .22, .8), L = 660 - u * 540, a = 450 - L / 2, b = 450 + L / 2, h = 12 + u * 22; let s = `<path d="M0 262H900V360H0Z" fill="#a9d3e6"/><path d="M120 300H780" stroke="${INKT}" stroke-width="5"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${120 + i * 110} 290V310" stroke="${INKT}" stroke-width="4"/>`).join('')}` + kop(450, 344, 'kilometers: blijven gelijk', 24);
  s += `<path d="M${f(a)} 170H${f(b)}" stroke="#d9772b" stroke-width="${f(h)}" stroke-linecap="round"/>` + [a, b].map(x => `<circle cx="${f(x)}" cy="170" r="24" fill="#b3261e" stroke="${INKT}" stroke-width="4"/>`).join('') + kop(a - (u > .8 ? 70 : 0), u > .8 ? 124 : 120, 'Amsterdam', 23) + kop(b + (u > .8 ? 60 : 0), u > .8 ? 124 : 120, 'Jakarta', 23) + kop(450, 50, u < .1 ? 'reistijd: 8 maanden' : u > .95 ? 'reistijd: 16 uur' : 'reistijd…', 28);
  return { svg: doek(s), tekst: t < .22 ? 'De reistijd is een uitgerekt elastiek tussen twee steden.' : t < .82 ? 'Sneller vervoer laat het elastiek terugveren.' : 'In tijd liggen ze nu dicht bij elkaar. In kilometers is er niets veranderd.' };
}
/* winkel aan een stille weg, dan komt er een snelweg */
function weg(t) {
  const u = deel(t, .36, .58); let s = `<path d="M0 0H900V360H0Z" fill="#cfe0b4"/><path d="M0 312H900" stroke="#b9ab8c" stroke-width="18"/><path d="M0 220H${f(900 * u)}" stroke="#6b7683" stroke-width="58"/><path d="M0 220H${f(900 * u)}" stroke="#fff" stroke-width="4" stroke-dasharray="26 20"/>`;
  const auto = (x, y, k) => `<rect x="${f(x - 24)}" y="${y - 14}" width="48" height="17" rx="6" fill="${k}" stroke="${INKT}" stroke-width="2.5"/><path d="M${f(x - 13)} ${y - 14}q3 -13 13 -13t14 13Z" fill="#dcebf5" stroke="${INKT}" stroke-width="2.5"/><circle cx="${f(x - 13)}" cy="${y + 4}" r="6"/><circle cx="${f(x + 13)}" cy="${y + 4}" r="6"/>`; s += auto((t * 1500) % 1400 - 60, 310, '#a9b6c9'); if (u > .95) for (let i = 0; i < 7; i++) s += auto((t * 2600 + i * 150) % 1050 - 70, i % 2 ? 214 : 240, ['#c4473a', '#2f6db0', '#e0a33a'][i % 3]);
  s += `<g transform="translate(450 184)"><path d="M-70 0V-84H70V0Z" fill="#f3e0b0" stroke="${INKT}" stroke-width="4"/><path d="M-82 -84H82L70 -112H-70Z" fill="#c4473a" stroke="${INKT}" stroke-width="4"/><rect x="-54" y="-62" width="50" height="38" fill="#bfe0f0" stroke="${INKT}" stroke-width="3"/><rect x="16" y="-60" width="34" height="60" fill="#8a5a2b" stroke="${INKT}" stroke-width="3"/></g>`; const n = u > .95 ? 6 : 1; for (let i = 0; i < n; i++) s += mens(570 + i * 44, 184, .62, ['#4a7fb0', '#d9772b', '#6fae55'][i % 3]);
  s += kop(200, 60, 'dezelfde plek', 26) + zie(u > .95, kop(715, 60, 'veel meer klanten', 26));
  return { svg: doek(s), tekst: t < .36 ? 'Een winkel aan een stil weggetje. Er komt bijna niemand.' : t < .6 ? 'Er wordt een grote weg langs gelegd.' : 'De winkel is niet verplaatst, maar ligt nu veel beter. Dat is relatieve ligging.' };
}
/* lunch ruilen */
function lunch(t) {
  const u = deel(t, .14, .44), k = t > .58, w = deel(t, .66, .92), appel = (x, y) => `<path d="M${f(x)} ${f(y - 12)}q-26 -10 -24 14q2 24 24 20q22 4 24 -20q2 -24 -24 -14Z" fill="#c4473a" stroke="${INKT}" stroke-width="3"/><path d="M${f(x)} ${f(y - 12)}q2 -12 10 -14" stroke="#6b4a2d" stroke-width="4" fill="none"/>`, brood = (x, y) => `<path d="M${f(x - 28)} ${f(y + 14)}V${f(y - 4)}Q${f(x - 30)} ${f(y - 20)} ${f(x)} ${f(y - 20)}T${f(x + 28)} ${f(y - 4)}V${f(y + 14)}Z" fill="#e0a95c" stroke="${INKT}" stroke-width="3"/>`; let s = '<path d="M0 312H900" stroke="#b98f62" stroke-width="10"/>' + mens(130, 308, 1.4, '#4a7fb0') + mens(780, 308, 1.4, '#d9772b') + zie(k, mens(360, 308, 1.4, '#6fae55'));
  if (!k) s += appel(190 + u * 530, 200 - Math.sin(Math.PI * u) * 70) + brood(720 - u * 530, 200 + Math.sin(Math.PI * u) * 50); else s += appel(190 + w * 110, 200 - Math.sin(Math.PI * w) * 30) + brood(300 - w * 110, 200 + Math.sin(Math.PI * w) * 30) + brood(720, 200) + zie(w > .9, `<path d="M480 130L560 210M560 130L480 210" stroke="#b3261e" stroke-width="12"/>`);
  s += kop(130, 346, 'heeft appels', 22) + kop(770, 346, 'heeft brood', 22) + zie(k, kop(372, 346, 'ook brood', 22));
  return { svg: doek(s), tekst: t < .5 ? 'De een heeft een appel, de ander brood. Ze willen allebei ruilen: complementariteit.' : t < .66 ? 'Er komt iemand bij die dichterbij zit en ook brood heeft.' : 'Dan ruil je daarmee. Dat is de tussenliggende mogelijkheid.' };
}
/* estafette van leidende staten */
function estafette(t) {
  const N = ['Portugal', 'Nederland', 'Engeland', 'VS'], K = ['#4f8f3d', '#d9772b', '#b3261e', '#2f6db0'], u = klem(t / .92) * 4, i = Math.min(3, Math.floor(u)), w = klem(u - i), x0 = 60 + i * 190, x = x0 + w * 190; let s = `<path d="M0 262H900V330H0Z" fill="#d08a5a"/><path d="M0 296H900" stroke="#fff" stroke-width="4" stroke-dasharray="30 18"/>`; N.forEach((n, k) => { if (k !== i) s += `<g opacity="${k < i ? .45 : 1}">${mens(60 + k * 190 + (k < i ? 160 : 0), 292, 1.05, K[k])}</g>`; s += kop(130 + k * 190, 60, n, 23) + kop(130 + k * 190, 92, ['1500', '1650', '1850', '1950'][k], 21); });
  const b = Math.sin(t * 150) * 9; s += `<g transform="translate(${f(x)} 292)"><path d="M0 -34L${f(b * 1.6)} 0M0 -34L${f(-b * 1.6)} 0" stroke="${INKT}" stroke-width="9" stroke-linecap="round"/></g><g transform="translate(${f(x)} ${f(288 - Math.abs(b) * .4)})"><path d="M-20 -34V-66Q-20 -82 0 -82T20 -66V-34Z" fill="${K[i]}" stroke="${INKT}" stroke-width="3"/><circle cy="-98" r="16" fill="#e0ac85" stroke="${INKT}" stroke-width="3"/><path d="M16 -56L46 -62" stroke="#e0ac85" stroke-width="8" stroke-linecap="round"/><path d="M34 -52L64 -76" stroke="#f2c230" stroke-width="11" stroke-linecap="round"/></g>`;
  return { svg: doek(s), tekst: t < .9 ? 'Het stokje is de leidende rol in de wereld. Het gaat van land naar land.' : 'Een land blijft bestaan als het stokje weg is. Het is alleen niet meer de leider.' };
}
/* pizza: één kok of een lijn door de stad */
function pizza(t) {
  const u = klem((t - .34) / .6) * 3, i = Math.min(2, Math.floor(u)), w = klem(u - i), taart = (x, y, n, s = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><ellipse rx="42" ry="16" fill="#e8c274" stroke="${INKT}" stroke-width="3"/>${n > 0 ? '<ellipse cy="-2" rx="34" ry="11" fill="#c4473a"/>' : ''}${n > 1 ? [-18, 2, 18].map((x, k) => `<circle cx="${x}" cy="${k % 2 ? 2 : -5}" r="5" fill="#fff6d8"/>`).join('') : ''}</g>`; let s = '<path d="M20 160H880" stroke="#cbd5e1" stroke-width="4"/>';
  s += mens(150, 140, 1.05, '#7d93b8') + taart(260, 118, t < .1 ? 0 : t < .2 ? 1 : 2) + kop(560, 90, 'alles op één plek', 26); ['deeg', 'saus', 'oven'].forEach((n, k) => { s += huisje(150 + k * 250, 272, 1.35, ['#d9a583', '#c9c5b8', '#e8c274'][k]) + kop(150 + k * 250, 340, n, 25); }); if (t > .34) s += taart(190 + (i + w) * 212, 296 - Math.sin(Math.PI * w) * 34, i === 0 ? 0 : i, .8);
  return { svg: doek(s), tekst: t < .34 ? 'Eerst maakt één kok de hele pizza.' : t < .92 ? 'Nu maakt elke plek één onderdeel. De pizza reist steeds verder.' : 'Goedkoper, maar valt er één plek uit, dan heb je geen pizza.' };
}
/* knikker rolt naar de laagste kuil */
function kuil(t) {
  const d1 = 150 - deel(t, .4, .66) * 105, X = [170, 450, 730], D = [40, d1, 125], vorm = x => { let y = 140; X.forEach((c, i) => { y += D[i] * Math.max(0, Math.cos(klem((x - c) / 130, -1, 1) * Math.PI / 2)) ** 1.6; }); return y; }; let s = `<path d="M0 360V${f(vorm(0))}${[...Array(91)].map((_, i) => `L${i * 10} ${f(vorm(i * 10))}`).join('')}V360Z" fill="#b9d08f" stroke="${INKT}" stroke-width="4"/>`;
  const x = t < .12 ? 170 : t < .36 ? 170 + deel(t, .12, .34) * 280 : t < .7 ? 450 : 450 + deel(t, .7, .92) * 280; s += `<circle cx="${f(x)}" cy="${f(vorm(x) - 20)}" r="19" fill="#c4473a" stroke="${INKT}" stroke-width="4"/>` + kop(170, 60, 'thuisland', 23) + kop(450, 60, t > .5 ? 'loon stijgt' : 'laag loon', 23) + kop(730, 60, 'nog lager', 23) + zie(t > .4 && t < .68, pijl(450, 340, 0, -50, '#b3261e'));
  return { svg: doek(s), tekst: t < .38 ? 'De knikker is het werk. Hij rolt naar de kuil met de laagste kosten: uitschuiven.' : t < .7 ? 'De lonen stijgen. De kuil wordt ondieper.' : 'De knikker rolt verder naar de volgende kuil: doorschuiven.' };
}
/* knikkers ruilen voor een bal */
function knikkers(t) {
  const n = 10 + Math.round(deel(t, .4, .8) * 10); let s = '<path d="M0 306H900" stroke="#b98f62" stroke-width="10"/>'; for (let i = 0; i < n; i++) s += `<circle cx="${100 + i % 5 * 54}" cy="${276 - Math.floor(i / 5) * 48}" r="21" fill="${['#2f6db0', '#4f8f3d', '#e0a33a', '#c4473a'][i % 4]}" stroke="${INKT}" stroke-width="3"/><circle cx="${94 + i % 5 * 54}" cy="${270 - Math.floor(i / 5) * 48}" r="5" fill="#fff"/>`;
  s += `<circle cx="690" cy="226" r="74" fill="#fff" stroke="${INKT}" stroke-width="5"/><path d="M690 196L718 216L708 250H672L662 216ZM690 196V154M718 216L758 200M708 250L734 286M672 250L646 286M662 216L622 200" fill="${INKT}" stroke="${INKT}" stroke-width="5"/>` + kop(460, 220, '=', 60) + kop(210, 344, `${n} knikkers`, 27) + kop(690, 344, 'dezelfde bal', 27);
  return { svg: doek(s), tekst: t < .4 ? 'Vorig jaar kreeg je de bal voor tien knikkers.' : t < .82 ? 'Knikkers worden minder waard. Je moet er steeds meer geven.' : 'Nu kost dezelfde bal twintig knikkers. Jouw ruilvoet is slechter geworden.' };
}
/* taart van de macht */
function machttaart(t) {
  const a = deel(t, .16, .4), b = deel(t, .46, .7), punt = (h0, h1, dx, dy, k) => `<path transform="translate(${f(dx)} ${f(dy)})" d="M450 190L${f(450 + Math.cos(h0) * 105)} ${f(190 + Math.sin(h0) * 105)}A105 105 0 ${h1 - h0 > Math.PI ? 1 : 0} 1 ${f(450 + Math.cos(h1) * 105)} ${f(190 + Math.sin(h1) * 105)}Z" fill="${k}" stroke="${INKT}" stroke-width="4"/>`; let s = '';
  s += punt(-1.05, -.05, 0, 0, a > .02 ? '#eef1f5' : '#e0a33a') + punt(.05, 1.05, 0, 0, b > .02 ? '#eef1f5' : '#e0a33a') + punt(1.05, 5.23, 0, 0, '#e0a33a') + punt(-1.05, -.05, a * 210, a * -50, '#2f6db0') + punt(.05, 1.05, b * 210, b * 40, '#4f8f3d'); s = s.replace(t < .16 ? /#2f6db0/g : /#nooit/g, '#e0a33a').replace(t < .46 ? /#4f8f3d/g : /#nooit/g, '#e0a33a');
  s += kop(210, 196, 'de staat', 28) + zie(a > .8, kop(690, 46, 'omhoog: EU, VN', 24)) + zie(b > .8, kop(690, 346, 'omlaag: stad, regio', 24));
  return { svg: doek(s), tekst: t < .16 ? 'Alle macht is één taart. Eerst had de staat hem bijna helemaal.' : t < .44 ? 'Een stuk gaat omhoog, naar internationale organisaties.' : t < .74 ? 'Een ander stuk gaat omlaag, naar steden en regio’s.' : 'De staat houdt het grootste stuk, maar niet meer alles.' };
}
/* smoothie en fruitsalade */
function fruit(t) {
  const u = deel(t, .16, .5), v = deel(t, .54, .86), K = ['#c4473a', '#e0a33a', '#4f8f3d', '#7d6aa8', '#f2c230']; let s = '<path d="M450 20V340" stroke="#cbd5e1" stroke-width="4"/>' + bak(225, 300, 170, 200, u * .85, u > .9 ? '#d98a6a' : '#e6b08a');
  if (u < .98) for (let i = 0; i < 12; i++) { const y = 70 + toeval(i, 1) * 90 + deel(t, 0, .16) * 120 + u * 30, h = t * 60 + i, r = u * 50; s += `<circle cx="${f(225 + (toeval(i, 2) - .5) * 100 + Math.cos(h) * r * .5)}" cy="${f(Math.min(282, y + Math.sin(h) * r * .3))}" r="${f(17 * (1 - u))}" fill="${K[i % 5]}" stroke="${INKT}" stroke-width="2.5"/>`; }
  s += `<path d="M540 200H810Q800 306 675 306T540 200Z" fill="#dcebf5" stroke="${INKT}" stroke-width="5"/>`; for (let i = 0; i < 15; i++) { const w = klem(v * 15 - i); if (w > 0) s += `<circle cx="${f(588 + i % 5 * 44 + Math.floor(i / 5) * 6)}" cy="${f(-20 + w * (220 + Math.floor(i / 5) * 30 - (i % 5 === 0 || i % 5 === 4 ? 16 : 0)))}" r="18" fill="${K[(i * 2) % 5]}" stroke="${INKT}" stroke-width="2.5"/>`; }
  s += kop(225, 44, 'uniformiteit', 26) + kop(675, 44, 'diversiteit', 26) + kop(225, 340, 'smoothie', 24) + kop(675, 340, 'fruitsalade', 24);
  return { svg: doek(s), tekst: t < .52 ? 'In een smoothie wordt alles hetzelfde. Zo gaan winkelstraten op elkaar lijken.' : 'In een fruitsalade liggen verschillende stukken naast elkaar. Zo is een wijk met eten uit tien landen.' };
}
/* magneet: trekt weg en geeft iets terug */
function magneet(t) {
  let s = `<path d="M0 306H900V360H0Z" fill="#cfe0b4"/>` + [130, 210].map(x => huisje(x, 306, 1.1)).join('') + [610, 670, 730, 790].map((x, i) => `<path d="M${x} 306V${196 - i % 2 * 46}H${x + 48}V306Z" fill="#a9b6c9" stroke="${INKT}" stroke-width="4"/>`).join('') + `<g transform="translate(540 170) rotate(-90) scale(1 -1)"><path d="M-46 0V-34A46 46 0 0 1 46 -34V0H20V-34A20 20 0 0 0 -20 -34V0Z" fill="#c4473a" stroke="${INKT}" stroke-width="4"/><path d="M-46 0V-16H-20V0ZM20 0V-16H46V0Z" fill="#fff" stroke="${INKT}" stroke-width="4"/></g>`;
  for (let i = 0; i < 4; i++) { const u = (t * 3 + i / 4) % 1; s += i % 2 ? munt(180 + u * 340, 150 + Math.sin(u * 3) * 14, 15) : mens(180 + u * 340, 232 - Math.sin(u * 3) * 10, .62, '#4a7fb0'); } if (t > .5) for (let i = 0; i < 2; i++) { const u = (t * 3 + i / 2) % 1; s += munt(600 - u * 380, 284 - Math.sin(u * 3) * 8, 13, '#8fd07a'); }
  s += kop(170, 346, 'periferie', 24) + kop(700, 346, 'centrum', 24) + kop(330, 90, 'backwash: weg', 25) + zie(t > .5, kop(400, 346, 'spread: terug', 25));
  return { svg: doek(s), tekst: t < .5 ? 'De stad is een magneet. Hij trekt jonge mensen, geld en grondstoffen aan.' : 'Er komt ook iets terug, zoals geld en kennis. Hier is dat minder dan er weggaat.' };
}
/* wip: het zwaartepunt verschuift */
function wip(t) {
  const n = Math.round(deel(t, .15, .85) * 6), a = 4, h = klem((n - a) * 4.2, -15, 9), r = h * Math.PI / 180, p = d => [450 + Math.cos(r) * d, 216 + Math.sin(r) * d]; let s = `<path d="M400 316L450 222L500 316Z" fill="#6b7683" stroke="${INKT}" stroke-width="4"/><path d="M0 318H900" stroke="#6f8f4a" stroke-width="8"/><path d="M${p(-320).map(f).join(' ')}L${p(320).map(f).join(' ')}" stroke="#a9713f" stroke-width="16" stroke-linecap="round"/>`;
  const doos = (d, j, k) => { const [x, y] = p(d); return `<rect x="${f(x - 24)}" y="${f(y - 52 - j * 44)}" width="48" height="42" fill="${k}" stroke="${INKT}" stroke-width="3" transform="rotate(${f(h)} ${f(x)} ${f(y)})"/>`; }; for (let i = 0; i < a; i++) s += doos(-250 + i % 2 * 52, Math.floor(i / 2), '#2f6db0'); for (let i = 0; i < n; i++) s += doos(250 - i % 3 * 52, Math.floor(i / 3), '#c4473a');
  s += kop(190, 44, 'Atlantische Oceaan', 23) + kop(720, 44, 'Stille Oceaan', 23) + kop(450, 348, 'economisch gewicht', 23);
  return { svg: doek(s), tekst: t < .3 ? 'Eerst ligt het meeste economische gewicht rond de Atlantische Oceaan.' : t < .8 ? 'Azië groeit. Er komt gewicht bij aan de andere kant.' : 'Het evenwicht slaat om, ook al is er links niets weggehaald. Dat is de global shift.' };
}
export const BEELDSPRAAK = maak('glob', {
  web: [web, 10000, 'Een spinnenweb trilt helemaal mee als je aan één draad trekt'], elastiek: [elastiek, 9000, 'Een elastiek tussen twee steden veert terug'], weg: [weg, 11000, 'Een winkel aan een stil weggetje krijgt een grote weg langs de deur'],
  lunch: [lunch, 12000, 'Twee mensen ruilen lunch en dan komt er een derde bij'], estafette: [estafette, 12000, 'Een estafettestokje gaat van land naar land'], pizza: [pizza, 12000, 'Een pizza van één kok en een pizza die langs drie plekken reist'],
  kuil: [kuil, 12000, 'Een knikker rolt naar de diepste kuil en later naar de volgende'], knikkers: [knikkers, 9000, 'Voor dezelfde bal zijn steeds meer knikkers nodig'], taart: [machttaart, 11000, 'Van de taart van de macht gaan twee stukken weg'],
  fruit: [fruit, 12000, 'Een smoothie naast een fruitsalade'], magneet: [magneet, 12000, 'Een stad trekt als een magneet mensen en geld aan'], wip: [wip, 11000, 'Een wip slaat om als er rechts gewicht bij komt'],
});
