// Animaties bij vergelijkingen in de hulpteksten van Continenten op drift (LABSTIJL §7a: woorden die een beeld oproepen).
// Elke tekening volgt de zin in de hulptekst en laat zien waar de vergelijking voor staat. t loopt van 0 tot 1.
import { INKT, WATER, stip, tekst, toeval, boom } from '../beweging.js';
import { klem, glad, deel, f, M, doek, pijl, hand, zie, maak } from '../beeldspraak-basis.js';

/* krant: scheuren, uit elkaar, terugleggen; randen en regels passen */
function krant(t) {
  const uit = deel(t, .12, .38) * (1 - deel(t, .55, .8)) * 150, rand = [[0, 0], [16, 34], [-12, 66], [20, 104], [2, 140], [-16, 176], [14, 214], [0, 250]], r = rand.map(p => [450 + p[0], 60 + p[1]]), lijn = r.map(p => p.join(' ')).join('L');
  const regels = [...Array(9)].map((_, i) => `<path d="M250 ${140 + i * 18}H650" stroke="#8a919c" stroke-width="5" stroke-dasharray="${40 + (i * 23) % 60} 9 ${70 - (i * 17) % 40} 9"/>`).join('') + '<rect x="250" y="80" width="400" height="34" fill="#4a5568"/>' + `<path d="M250 268L360 225L450 250L560 215L650 240" stroke="#7a3b1d" stroke-width="13" fill="none"/>`;
  const helft = (kant, dx, hoek) => `<g transform="translate(${f(dx)} 0) rotate(${f(hoek)} 450 185)"><clipPath id="kr${kant}"><path d="M${kant ? 670 : 230} 60L${lijn}L${kant ? 670 : 230} 310Z"/></clipPath><g clip-path="url(#kr${kant})"><rect x="230" y="60" width="440" height="250" fill="#fffdf5"/>${regels}</g><path d="M${kant ? 670 : 230} 60L${lijn}L${kant ? 670 : 230} 310Z" fill="none" stroke="${INKT}" stroke-width="${uit > 1 ? 3 : 1.5}"/></g>`;
  const heel = `<rect x="230" y="60" width="440" height="250" fill="#fffdf5"/>${regels}<rect x="230" y="60" width="440" height="250" fill="none" stroke="${INKT}" stroke-width="3"/>`;
  return { svg: doek((t < .12 ? heel : helft(0, -uit, -uit * .05) + helft(1, uit, uit * .05)) + zie(t < .42, hand(180 - uit, 190) + hand(720 + uit, 190, -1)) + zie(t > .82, tekst(450, 344, 'randen én regels lopen door', { ...M, m: 25 }))), tekst: t < .12 ? 'Een krant met regels tekst en een bruine lijn.' : t < .5 ? 'Je scheurt hem in tweeën. Dit zijn de continenten.' : t < .82 ? 'Je legt de stukken terug.' : 'De randen passen: dat zijn de kusten. De regels en de bruine lijn lopen door: dat zijn fossielen en gebergten.' };
}
/* boot meet met geluid de bodem; precies op de top van de rug zit een dal */
function sonar(t) {
  const u = klem(t / .82), bodem = x => 290 - 120 * Math.exp(-(((x - 450) / 170) ** 2)) + 46 * Math.exp(-(((x - 450) / 24) ** 2)) + Math.sin(x / 23) * 5, x = 60 + u * 780, p = (t * 9) % 1; let pad = '', s = `<rect y="70" width="900" height="290" fill="${WATER}"/>`;
  for (let q = 60; q <= x; q += 6) pad += `${pad ? 'L' : 'M'}${q} ${f(bodem(q))}`;
  s += `<path d="${pad}V360H60Z" fill="#8a7a68"/><path d="${pad}" fill="none" stroke="${INKT}" stroke-width="5"/>`;
  const y = bodem(x); if (u < 1) for (const k of [0, .5]) { const v = (p + k) % 1, z = v < .5 ? 84 + (y - 84) * v * 2 : y - (y - 84) * (v - .5) * 2; s += `<path d="M${f(x - 20)} ${f(z)}q20 ${v < .5 ? 12 : -12} 40 0" fill="none" stroke="#fff" stroke-width="5"/>`; }
  s += `<path d="M${f(x - 46)} 54H${f(x + 46)}L${f(x + 30)} 78H${f(x - 32)}Z" fill="#b3261e" stroke="${INKT}" stroke-width="3"/><rect x="${f(x - 16)}" y="32" width="30" height="22" fill="#fff" stroke="${INKT}" stroke-width="3"/>`;
  if (t > .84) s += `<circle cx="450" cy="196" r="46" fill="none" stroke="#ffd23f" stroke-width="7"/>` + tekst(470, 150, 'een dal, precies op de top', { m: 24 });
  return { svg: doek(s), tekst: t < .3 ? 'Een schip stuurt geluid naar beneden en vangt de echo op.' : t < .84 ? 'Hoe eerder de echo terug is, hoe ondieper het is. Zo ontstaat een lijn.' : 'Op de top van de rug zit een diep dal. Daar wordt de bodem uit elkaar getrokken.' };
}
/* twee lopende banden met cijfers */
function banden(t) {
  const n = t * 7; let s = `<path d="M430 300Q440 190 450 170Q460 190 470 300Z" fill="#e8552b"/><rect x="40" y="172" width="405" height="16" rx="8" fill="#4a5568"/><rect x="455" y="172" width="405" height="16" rx="8" fill="#4a5568"/>`;
  for (let i = 0; i < 6; i++) for (const k of [-1, 1]) s += `<circle cx="${450 + k * (38 + i * 70)}" cy="204" r="14" fill="#cbd5e1" stroke="${INKT}" stroke-width="3"/><path d="M${450 + k * (38 + i * 70)} 204l${f(Math.cos(t * 30 * k) * 13)} ${f(Math.sin(t * 30 * k) * 13)}" stroke="${INKT}" stroke-width="3"/>`;
  for (let i = 0; i < 7; i++) { const d = n - i; if (d <= 0) continue; const b = Math.min(1, d) * 56; for (const k of [-1, 1]) { const x = 450 + k * (d * 56 - b / 2); if (Math.abs(x - 450) < 400) s += `<rect x="${f(x - b / 2)}" y="112" width="${f(b)}" height="60" fill="${i % 2 ? '#fff' : '#5f6b70'}" stroke="${INKT}" stroke-width="3"/>` + zie(b > 40, `<text x="${f(x)}" y="152" text-anchor="middle" style="font-size:30px;font-weight:800;fill:${i % 2 ? INKT : '#fff'}">${i + 1}</text>`); } }
  s += pijl(360, 84, -80, 0) + pijl(540, 84, 80, 0) + tekst(450, 334, 'midoceanische rug', { ...M, m: 24 }) + zie(t > .75, tekst(100, 50, 'oudst', M) + tekst(800, 50, 'oudst', M) + tekst(450, 50, 'jongst', M));
  return { svg: doek(s), tekst: t < .3 ? 'In het midden komt er aan beide kanten tegelijk een nieuw stukje bij.' : t < .75 ? 'Alles schuift naar buiten. De cijfers zijn de momenten waarop een stukje ontstond.' : 'Links en rechts staat dezelfde rij, als een spiegelbeeld. De oudste stukken liggen het verst weg.' };
}
/* kloppen op een holle en een massieve muur */
function kloppen(t) {
  const hol = t >= .5, u = (hol ? t - .5 : t) * 2, slag = Math.abs(Math.sin(u * Math.PI * 4)) * 34 * (u < .8), a = 330, b = 690; let s = `<rect x="${a}" y="60" width="${b - a}" height="240" fill="#c98f6b" stroke="${INKT}" stroke-width="4"/>`; for (let y = 0; y < 6; y++) for (let x = 0; x < 5; x++) s += `<path d="M${a} ${60 + y * 40}H${b}M${a + 36 + x * 72 + (y % 2) * 36} ${60 + y * 40}v40" stroke="#8a5a3c" stroke-width="2.5" opacity="${a + 36 + x * 72 + (y % 2) * 36 < b ? 1 : 0}"/>`;
  if (hol) s += `<rect x="430" y="110" width="180" height="140" rx="16" fill="#26323d" stroke="${INKT}" stroke-width="4"/>` + tekst(520, 188, 'lucht', { ...M, m: 24 });
  for (let i = 0; i < 3; i++) { const v = (u * 2.4 + i / 3) % 1, x = a + v * (b - a), stop = hol && x > 430; if (!stop) s += `<path d="M${f(x)} 130q26 50 0 100" fill="none" stroke="#ffd23f" stroke-width="8"/>`; else s += `<path d="M${f(860 - x)} 130q-26 50 0 100" fill="none" stroke="#ffd23f" stroke-width="8" opacity=".6"/>`; }
  s += `<circle cx="780" cy="180" r="44" fill="#fff" stroke="${INKT}" stroke-width="4"/><path d="M752 180h16l8 ${hol ? 0 : -26}l10 ${hol ? 0 : 50}l8 ${hol ? 0 : -24}h14" fill="none" stroke="#b3261e" stroke-width="5"/>` + hand(258 + slag, 180) + tekst(780, 256, 'ontvanger', { ...M, m: 21 });
  return { svg: doek(s), tekst: hol ? 'Er zit een holte in. De trilling komt niet aan. Je weet het zonder te kijken.' : 'Je klopt op een massieve muur. De trilling komt aan de andere kant aan.' };
}
/* dezelfde taart, twee vragen */
function taart(t) {
  const L = [[70, '#7a4a2b', 'korst', 'lithosfeer'], [44, '#e9cf9f', 'mantel', 'lithosfeer'], [52, '#f3dfb8', 'mantel', 'asthenosfeer'], [78, '#c0392b', 'kern', 'kern']], twee = t > .5, u = twee ? deel(t, .5, .62) : 0; let y = 60, s = '';
  L.forEach(([h, k]) => { s += `<path d="M300 ${y}H600V${y + h}H300Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>`; y += h; });
  const haak = (kant, a, b, q) => { const x = kant ? 622 : 278, d = kant ? 18 : -18; return `<path d="M${x} ${a + 5}h${d}V${b - 5}h${-d}" fill="none" stroke="#b3261e" stroke-width="5"/>` + tekst(x + d * 1.8, (a + b) / 2 + 8, q, { a: kant ? 'start' : 'end', m: 25 }); };
  if (t > .1) s += haak(0, 60, 130, 'korst') + haak(0, 130, 226, 'mantel') + haak(0, 226, 304, 'kern') + tekst(170, 36, 'waarvan gemaakt?', { ...M, m: 25 });
  if (twee) s += `<g opacity="${f(u)}">` + haak(1, 60, 174, 'lithosfeer') + haak(1, 174, 226, 'asthenosfeer') + tekst(730, 36, 'hoe hard?', { ...M, m: 25 }) + '</g>';
  if (t > .75) s += `<path d="M150 130H600" stroke="#1d4fd8" stroke-width="5" stroke-dasharray="12 8"/><path d="M300 174H760" stroke="#1d4fd8" stroke-width="5" stroke-dasharray="12 8"/>`;
  return { svg: doek(s), tekst: t < .5 ? 'Vraag 1: waarvan is elke laag gemaakt? Korst, mantel, kern.' : t < .75 ? 'Dezelfde taart. Vraag 2: hoe hard is het? De harde bovenkant is de lithosfeer.' : 'De blauwe lijnen liggen niet op dezelfde plek. De lithosfeer is korst plus een stukje mantel.' };
}
/* eikenhouten plank en piepschuim in water */
function drijven(t) {
  const val = deel(t, .05, .25), dein = t > .25 ? Math.sin((t - .25) * 34) * 12 * Math.exp(-(t - .25) * 9) : 0, W = 170; let s = `<rect y="${W}" width="900" height="190" fill="${WATER}"/>`;
  const y1 = -70 + val * (W - 38 + 70 - 22) + dein, y2 = -30 + val * (W + 30) - dein * .6; // piepschuim steekt uit, plank ligt bijna helemaal onder
  s = `<g>${`<rect x="150" y="${f(y1)}" width="250" height="120" rx="8" fill="#fff" stroke="${INKT}" stroke-width="4"/>`}${[...Array(26)].map((_, i) => `<circle cx="${f(165 + toeval(i, 1) * 220)}" cy="${f(y1 + 14 + toeval(i, 2) * 92)}" r="7" fill="#e6ebf2"/>`).join('')}<rect x="500" y="${f(y2)}" width="270" height="34" fill="#a9713f" stroke="${INKT}" stroke-width="4"/><path d="M515 ${f(y2 + 12)}h230M530 ${f(y2 + 23)}h200" stroke="#7a4a2b" stroke-width="3"/></g><rect y="${W}" width="900" height="190" fill="${WATER}" opacity=".55"/><path d="M0 ${W}H900" stroke="#2f7da6" stroke-width="4"/>`;
  if (t > .55) s += tekst(245, 330, 'dik, licht: continent', { ...M, m: 23 }) + tekst(655, 330, 'dun, zwaar: oceaanbodem', { ...M, m: 23 });
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .25 ? 'Een blok piepschuim en een plank van eikenhout vallen in het water.' : t < .55 ? 'Het piepschuim steekt hoog uit. De plank ligt bijna helemaal onder.' : 'Zo drijft lichte, dikke korst hoog en ligt zware, dunne korst laag.' };
}
/* ketting die van een tafel glijdt */
function ketting(t) {
  const til = deel(t, .68, .8) * 7, u = t < .2 ? 0 : t < .68 ? ((t - .2) / .48) ** 2 * .72 : .72 + (t - .68) / .32 * .28, n = 17, st = 34, uit = u * 9.4 * st; let s = `<g transform="rotate(${f(til)} 640 150)"><path d="M90 150H640V172H90Z" fill="#b98f62" stroke="${INKT}" stroke-width="4"/><path d="M600 172V340M130 172V340" stroke="#8a5a3c" stroke-width="16"/></g>`;
  for (let i = 0; i < n; i++) { const d = 640 - 24 - (n - 1 - i) * st + 60 + uit - 20; let x, y, h; if (d <= 640) { const q = 640 - d; x = 640 - q * Math.cos(til * Math.PI / 180); y = 138 - q * Math.sin(til * Math.PI / 180); h = til; } else { x = 652; y = 138 + (d - 640); h = 90; } if (y < 350) s += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="21" ry="11" fill="${i % 2 ? '#8d99a8' : '#5f6b70'}" stroke="${INKT}" stroke-width="3.5" transform="rotate(${f(h)} ${f(x)} ${f(y)})"/>`; }
  s += zie(t > .15, pijl(712, 190, 0, 40 + 60 * u, '#b3261e', 6 + 8 * u) + tekst(735, 236, 'slab pull', { m: 26 })) + zie(t > .7, pijl(150, 60, 90, 11) + tekst(120, 40, 'ridge push', { m: 26 }));
  return { svg: doek(s), tekst: t < .2 ? 'Er hangt een klein stukje ketting over de rand.' : t < .68 ? 'Hoe meer er hangt, hoe harder het de rest meetrekt. Dat is slab pull.' : 'Til je de tafel links op, dan glijdt hij nog makkelijker. Dat is ridge push.' };
}
/* rits: eerst midden, dan zuid, dan noord */
function rits(t) {
  const m = deel(t, .08, .35), z = deel(t, .38, .65), n = deel(t, .68, .95), P = (y, a, b) => glad((y - a) / 45) * glad((b - y) / 45), O = y => Math.max(m * 72 * P(y, 95, 265), z * 84 * P(y, 200, 460), n * 66 * P(y, -100, 160));
  const Y = [...Array(35)].map((_, i) => 10 + i * 10), l = Y.map(y => `${f(450 - O(y))} ${y}`).join('L'), r = Y.map(y => `${f(450 + O(y))} ${y}`).join('L');
  let s = `<rect width="900" height="360" fill="${WATER}"/><path d="M0 0H450L${l}L450 360H0Z" fill="#d9a05b"/><path d="M900 0H450L${r}L450 360H900Z" fill="#c98f86"/>`; Y.forEach((y, i) => { const o = O(y); s += `<rect x="${f(450 - o - (i % 2 ? 4 : 18))}" y="${y - 4}" width="${i % 2 ? 6 : 20}" height="8" rx="2" fill="#f5d76e" stroke="${INKT}" stroke-width="1.8"/><rect x="${f(450 + o - (i % 2 ? 2 : 2))}" y="${y - 4}" width="${i % 2 ? 20 : 6}" height="8" rx="2" fill="#f5d76e" stroke="${INKT}" stroke-width="1.8"/>`; });
  s += tekst(180, 90, 'Noord-Amerika', { ...M, m: 25 }) + tekst(180, 290, 'Zuid-Amerika', { ...M, m: 25 }) + tekst(710, 70, 'Europa', { ...M, m: 25 }) + tekst(710, 200, 'Afrika', { ...M, m: 25 });
  s += zie(t > .2, tekst(330, 186, '1', { ...M, m: 40 })) + zie(t > .5, tekst(330, 306, '2', { ...M, m: 40 })) + zie(t > .8, tekst(330, 66, '3', { ...M, m: 40 }));
  return { svg: doek(s), tekst: t < .37 ? '<b>1.</b> Eerst gaat het midden open, tussen Noord-Amerika en Afrika.' : t < .67 ? '<b>2.</b> Dan het zuiden, tussen Zuid-Amerika en Afrika.' : '<b>3.</b> Het noorden komt het laatst. De rits is de Atlantische Oceaan.' };
}
/* continent als deken op een warme mantel; daarna basaltstromen */
function deken(t) {
  const heet = deel(t, .15, .6), scheur = deel(t, .66, .8), lava = deel(t, .74, 1), k = (a, b) => Math.round(a + (b - a) * heet); let s = `<rect y="196" width="900" height="164" fill="#c96a4a"/><path d="M190 360Q200 208 450 206Q700 208 710 360Z" fill="rgb(${k(201, 255)} ${k(106, 150)} ${k(74, 40)})"/>`;
  for (let i = 0; i < 15; i++) { const x = 40 + i * 58, onder = x > 200 && x < 700, u = (t * 3.4 + toeval(i, 1)) % 1, y = 340 - u * 260; if (onder && y < 214) { if (scheur < .5) continue; } if (!onder || y > 214) s += `<path d="M${x} ${f(y)}q10 -10 0 -20t0 -20" stroke="${onder ? '#ffd23f' : '#e8552b'}" stroke-width="6" fill="none" opacity="${f(klem(1.3 - u))}"/>`; }
  const o = scheur * 34, wol = (a, b) => { let p = `M${f(a)} 204V168`; const m = Math.round((b - a) / 32); for (let i = 0; i < m; i++) p += `q${f((b - a) / m / 2)} -20 ${f((b - a) / m)} 0`; return p + `V204Z`; };
  s += scheur < .01 ? `<path d="${wol(190, 710)}" fill="#7a9a5a" stroke="${INKT}" stroke-width="4"/>` : `<path d="${wol(190 - o, 450 - o)}" fill="#7a9a5a" stroke="${INKT}" stroke-width="4"/><path d="${wol(450 + o, 710 + o)}" fill="#7a9a5a" stroke="${INKT}" stroke-width="4"/>`; for (const x of [220, 280, 340, 400]) s += `<path d="M${f(x - o)} 174v26M${f(x + 280 + o)} 174v26" stroke="#4f6b38" stroke-width="4" stroke-dasharray="6 5"/>`;
  if (scheur > .05) { s += `<rect x="${f(450 - o)}" y="176" width="${f(o * 2)}" height="30" fill="#e8552b"/><path d="M${f(450 - o * .6)} 214L450 ${f(210 - lava * 50)}L${f(450 + o * .6)} 214Z" fill="#e8552b"/><path d="M${f(450 - o)} 158Q${f(450 - o - lava * 150)} ${f(158 - 10 * lava)} ${f(450 - o - lava * 190)} 164H${f(450 + o + lava * 190)}Q${f(450 + o + lava * 150)} ${f(158 - 10 * lava)} ${f(450 + o)} 158Q450 ${f(158 - lava * 74)} ${f(450 - o)} 158Z" fill="#e8552b" stroke="${INKT}" stroke-width="3"/>`; for (let i = 0; i < 8; i++) { const u = (t * 7 + i / 8) % 1; s += stip(450 + (i - 3.5) * 16 * u, 150 - 90 * Math.sin(Math.PI * u) * lava, 5, '#ffd23f'); } }
  s += tekst(450, 44, t < .66 ? 'Pangea, het enorme continent' : 'basaltstromen', { ...M, m: 27 }) + tekst(450, 344, heet > .6 ? 'extra heet' : 'mantel', { ...M, m: 25 }) + zie(t < .66, tekst(124, 180, 'warmte kan weg', { ...M, m: 21 }));
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .2 ? 'Het continent ligt als een deken op de warme mantel.' : t < .66 ? 'Ernaast kan de warmte weg. Onder de deken blijft ze hangen en wordt het steeds heter.' : 'De deken scheurt. Er stroomt enorm veel basalt naar buiten.' };
}
/* twee drijvende matrassen */
function matrassen(t) {
  const een = t < .45, u = een ? t / .45 : (t - .45) / .55, W = 210; let s = `<rect y="${W}" width="900" height="150" fill="${WATER}"/>`;
  if (een) { const x = 60 + deel(u, .05, 1) * 330; let p = '', q = []; for (let i = 0; i <= 20; i++) { const a = x + i * 17, d = Math.max(0, a - 500); q.push([a, W - 4 + d * .62 + (d > 0 ? d * d * .0008 : 0)]); } p = q.map(z => `${f(z[0])} ${f(z[1])}`).join('L'); s += `<path d="M${p}" fill="none" stroke="${INKT}" stroke-width="24" stroke-linecap="round"/><path d="M${p}" fill="none" stroke="#5f6b70" stroke-width="17" stroke-linecap="round"/><path d="M500 170H880V${W + 30}H530Z" fill="#6fa287" stroke="${INKT}" stroke-width="4"/>` + tekst(690, 206, 'Azië', { ...M, m: 27 }) + tekst(Math.min(x + 90, 330), 170, 'oceaanbodem', { ...M, m: 25 }) + pijl(x + 30, 128, 90, 0); }
  else { const k = deel(u, .1, .85), x1 = 180 + k * 110, mat = (a, b, kl, kant) => { const n = 5; let boven = '', onder = ''; for (let i = 0; i <= 40; i++) { const f0 = i / 40, x = a + (b - a) * f0, dicht = kant ? 1 - f0 : f0, g = k * dicht ** 1.6 * 74, r = Math.sin(f0 * Math.PI * 2 * n) * (5 + 13 * k * dicht); boven += `${i ? 'L' : 'M'}${f(x)} ${f(170 - g + r)}`; onder = `L${f(x)} ${f(W + 24 + g * .9)}` + onder; } return `<path d="${boven}${onder}Z" fill="${kl}" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/>`; };
    s += mat(x1 - 160, 500, '#d97b5f', 0) + mat(500, 880, '#6fa287', 1) + tekst(x1, 210, 'India', { ...M, m: 27 }) + tekst(740, 210, 'Azië', { ...M, m: 27 }) + pijl(x1 - 140, 112, 90, 0) + zie(u > .7, tekst(500, 66, 'Himalaya', { ...M, m: 27 })); }
  return { svg: doek(s, 360, '#dcebf5'), tekst: een ? '<b>Eerst:</b> de zware oceaanbodem komt aan en duikt weg.' : u < .3 ? '<b>Daarna:</b> het lichte continent India komt aan. Het drijft, als een matras.' : 'Geen van beide matrassen zinkt. Ze kreukelen en stapelen op: de Himalaya.' };
}
/* stapel crackers: breekt en schuift over elkaar */
function crackers(t) {
  const d = deel(t, .1, .4) * 26, br = deel(t, .42, .85), over = br * 170; let s = `<rect y="290" width="900" height="70" fill="#d9c3a0"/>`; const K = ['#e8c98a', '#d9b36b', '#e8c98a', '#d9b36b'], stapel = (a, b, y, h) => K.map((k, i) => `<path d="M${f(a + i * 9 * h)} ${f(y + i * 30)}H${f(b + i * 9 * h)}l${9 * h} 27H${f(a + i * 9 * h + 9 * h)}Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + [...Array(Math.floor((b - a) / 40))].map((_, j) => `<circle cx="${f(a + 24 + j * 40 + i * 9 * h)}" cy="${f(y + i * 30 + 14)}" r="3.5" fill="#8a6a3c"/>`).join('')).join('');
  s += br < .01 ? stapel(170 + d, 730 - d, 170, 0) : stapel(170 + d + over * .25, 450 + over * .25, 170, br > .01 ? -1 : 0) + `<g transform="translate(${f(-over * .75 - d)} ${f(-br * 72)}) rotate(${f(-br * 7)} 460 200)">${stapel(450 + (br > .01 ? 8 : 0), 730, 170, br > .01 ? -1 : 0)}</g>`;
  s += hand(110 + d + over * .25, 230) + hand(790 - d - over * .75, 230 - br * 118, -1) + zie(t > .42 && t < .55, `<path d="M430 120l20 26l20 -22M400 140l22 14M500 140l-22 14" stroke="#b3261e" stroke-width="7" fill="none"/>`) + tekst(450, 40, t < .42 ? 'droog en bros' : br < .9 ? 'krak!' : 'dubbel zo dik', { ...M, m: 27 });
  return { svg: doek(s), tekst: t < .42 ? 'Je duwt tegen een stapel droge crackers. Ze buigen niet.' : t < .86 ? 'Ze breken. De ene helft schuift over de andere.' : 'Zo gaat het met koud gesteente: een overschuiving. De korst is korter en dikker.' };
}
/* reep chocola met karamel uit elkaar */
function reep(t) {
  const u = deel(t, .15, .8), X = u * 58, z = [0, 34, 74, 34, 0], b = 116; let s = `<path d="M${f(150 - X)} 236H${f(750 + X)}V300H${f(150 - X)}Z" fill="#d99a3c" stroke="${INKT}" stroke-width="4"/>`;
  for (let i = 0; i < 5; i++) { const x = 160 + i * b + (i - 2) * X * .5, y = 150 + z[i] * u, h = 88; s += `<path d="M${f(x)} ${f(y)}H${f(x + b)}l${i < 2 ? 10 * u : i > 2 ? 10 * u : -10 * u} ${h}H${f(x + (i < 3 ? 10 : 10) * u)}Z" fill="#6b3f22" stroke="${INKT}" stroke-width="4"/><path d="M${f(x + 14)} ${f(y + 14)}H${f(x + b - 14)}" stroke="#8f5a36" stroke-width="8"/>`; }
  for (let i = 0; i < 4; i++) { const x = 160 + (i + 1) * b + (i - 1.5) * X * .5; if (u > .1) s += `<path d="M${f(x - 8)} ${f(238)}q8 -${f(16 * u)} 16 0" fill="#e8b45c"/>`; }
  s += hand(96 - X, 230) + hand(804 + X, 230, -1) + pijl(104, 120, -56, 0) + pijl(796, 120, 56, 0) + zie(t > .7, tekst(450, 200, 'slenk', { ...M, m: 27 }) + tekst(218 - X, 132, 'horst', { ...M, m: 27 }) + tekst(690 + X, 132, 'horst', { ...M, m: 27 }));
  return { svg: doek(s), tekst: t < .18 ? 'Harde chocola boven, zachte karamel onder.' : t < .7 ? 'Je trekt. De chocola breekt en stukken zakken in de karamel.' : 'Wat gezonken is, is een slenk. Wat hoog bleef, is een horst.' };
}
/* Groningen: kolenmoeras, woestijn, zout, dan gas */
function gasveld(t) {
  const L = [[.02, .2, 62, '#3a3330', 'steenkool'], [.22, .42, 74, '#d9b36b', 'zandsteen'], [.44, .62, 58, '#eef0f2', 'zout']]; let y = 340, s = ''; const pos = [];
  L.forEach(([a, b, h, k, n]) => { const g = deel(t, a, b) * h; y -= g; pos.push(y); if (g > 2) s += `<path d="M120 ${f(y)}H780V${f(y + g)}H120Z" fill="${k}" stroke="${INKT}" stroke-width="3"/>` + zie(g > h * .8, `<text x="140" y="${f(y + g / 2 + 9)}" style="font-size:calc(var(--bs,1)*25px);font-weight:700;fill:${k === '#3a3330' ? '#fff' : INKT}">${n}</text>`); });
  if (t < .22) for (let i = 0; i < 7; i++) s += boom(190 + i * 86, y + 2, .9); else if (t < .44) s += `<circle cx="760" cy="70" r="34" fill="#ffd23f"/><path d="M160 ${f(y)}q80 -50 170 0q90 -46 190 0q90 -40 200 0Z" fill="#e8c98a" stroke="${INKT}" stroke-width="3"/>`; else if (t < .64) { const w = 1 - deel(t, .44, .62); s += `<rect x="120" y="${f(y - 46 * w)}" width="660" height="${f(46 * w)}" fill="${WATER}"/><circle cx="760" cy="60" r="34" fill="#ffd23f"/>`; for (let i = 0; i < 5; i++) s += `<path d="M${220 + i * 110} ${f(y - 60 - ((t * 300 + i * 20) % 50))}q8 -9 0 -18t0 -18" stroke="#8fb6cc" stroke-width="5" fill="none"/>`; }
  if (t > .66) for (let i = 0; i < 26; i++) { const u = klem((t - .66) / .3 * 1.7 - toeval(i, 1) * .7), x = 340 + toeval(i, 2) * 400, a = 325 - toeval(i, 3) * 40, b = pos[1] + 12 + toeval(i, 4) * 44; s += stip(x + Math.sin(t * 40 + i) * 3, a + (b - a) * glad(u), 7, '#7fd6c2'); }
  if (t > .9) s += tekst(450, 112, 'het zout houdt het gas tegen', { ...M, m: 25 }); s += tekst(450, 40, ['tropisch moeras', 'woestijn', 'zee die verdampt', 'veel later: gas'][t < .22 ? 0 : t < .44 ? 1 : t < .66 ? 2 : 3], { ...M, m: 27 });
  return { svg: doek(s, 360, '#dcebf5'), tekst: t < .22 ? 'Dode bomen uit het moeras worden steenkool.' : t < .44 ? 'Nederland ligt nu in een droog gebied. Er komt duinzand overheen.' : t < .66 ? 'Een zee verdampt. Er blijft een dikke laag zout achter.' : 'Uit de steenkool stijgt gas op. Het blijft in de zandsteen zitten, onder het zout.' };
}
const D = { krant: [krant, 11000, 'Een krant wordt verscheurd en weer aan elkaar gelegd'], sonar: [sonar, 11000, 'Een schip meet met geluid de zeebodem'], banden: [banden, 12000, 'Twee lopende banden bewegen vanuit het midden naar buiten'], kloppen: [kloppen, 9000, 'Kloppen op een massieve en een holle muur'], taart: [taart, 11000, 'Een taart op twee manieren ingedeeld'], drijven: [drijven, 9000, 'Piepschuim en eikenhout drijven in water'], ketting: [ketting, 11000, 'Een ketting glijdt van een tafel'], rits: [rits, 11000, 'Een rits gaat in drie stappen open'], deken: [deken, 13000, 'Een continent ligt als een deken op de mantel'], matrassen: [matrassen, 13000, 'Eerst duikt oceaanbodem weg, daarna botsen twee drijvende continenten'], crackers: [crackers, 9000, 'Een stapel crackers breekt en schuift over elkaar'], reep: [reep, 9000, 'Een reep chocola met karamel wordt uit elkaar getrokken'], gasveld: [gasveld, 14000, 'Drie lagen ontstaan na elkaar en houden gas vast'] };
export const BEELDSPRAAK = maak('drift', D);
