/* Animaties onder de hulpknoppen van Rivier, kust, gletsjer en bodem (en de drie andere thema's op deze pagina).
   Bouwstenen: ../../biologie/hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-13.test.mjs. */
const { INKT, ORANJE, GRIJS, klem, glad, meng, tekst, vak, bol, lijn, pijl, mens, maak } = window.HulpBeeld;
const WATER = '#8fc3de', BLAUW = '#24678c', ROOD = '#b3261e', ZAND = '#ecd9a0', IJS = '#d6ecf7';
const los = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

/* Het bad: de kraan is geboorte, de afvoer is sterfte. */
const BAD = { erin: 4, eruit: [4, 2] };
maak('verdieping-bad', { naam: 'Een bad met een kraan en een afvoer. De afvoer wordt kleiner en het bad loopt vol', h: 215, model: BAD,
  teksten: ['De kraan is geboorte, de afvoer is sterfte. Er gaat evenveel in als uit. Het bad blijft even vol.', 'De afvoer gaat voor een deel dicht: er sterven minder mensen. De kraan loopt nog even hard.', 'Er komt nu meer bij dan er weggaat. Het bad loopt vol: de bevolking groeit snel.'],
  teken: p => {
    const uit = meng(...BAD.eruit, klem(p)), h = meng(36, 88, klem(p - 1)); let s = vak(76, 160 - h, 208, h, WATER, { dik: 0, r: 0 }) + lijn('M72 62V152Q72 162 84 162H276Q288 162 288 152V62', '#5b6675', 7) + lijn('M120 22H180V42', '#5b6675', 12);
    s += lijn(`M180 48V${160 - h}`, '#5aa9cf', BAD.erin * 3) + lijn('M210 166V206', '#5aa9cf', uit * 3) + vak(194, 160, 32, 9, '#5b6675');
    return s + tekst(200, 30, 'geboorte', { anker: 'start' }) + tekst(232, 200, 'sterfte', { anker: 'start' });
  } });

/* Duwen en trekken. */
maak('verdieping-duwtrek', { naam: 'Iemand wordt uit het dorp geduwd en naar de stad getrokken', h: 205,
  teksten: ['Iemand woont in een dorp. Er is weinig werk.', 'Dat duwt hem weg uit het dorp: push betekent duwen.', 'In de stad zijn veel banen. Die trekken hem aan: pull betekent trekken.'],
  teken: p => {
    const x = p <= 1 ? meng(84, 156, p) : meng(156, 228, p - 1); let s = vak(0, 162, 360, 12, '#9db36f', { dik: 0, r: 0 }) + lijn('M10 162V130L32 112L54 130V162Z', INKT, 2.5, { vul: '#e8d3b8' });
    for (const [a, h] of [[292, 78], [318, 112], [342, 62]]) { s += vak(a - 12, 162 - h, 25, h, '#b9c6d6'); for (let j = 0; j * 18 < h - 20; j++) s += vak(a - 6, 170 - h + j * 18, 12, 8, '#fff6c9', { dik: 1, r: 1 }); }
    s += mens(x, 162, .8, ORANJE);
    if (p > .15 && p < 1.3) s += pijl(x - 66, 122, x - 20, 122, ROOD, 7) + tekst(x - 44, 104, 'push'); if (p > 1.15) s += pijl(x + 14, 92, Math.max(x + 34, 276), 92, BLAUW, 7) + tekst(254, 74, 'pull');
    return s + tekst(38, 194, 'dorp') + tekst(314, 194, 'stad');
  } });

/* De ballon: lucht stroomt van hoge naar lage druk. */
maak('verdieping-ballon', { naam: 'Lucht stroomt uit een opgeblazen ballon. Eerst hard, daarna zwakker', h: 210,
  teksten: ['In een opgeblazen ballon zit de lucht dicht op elkaar: hoge druk. Buiten is de druk lager.', 'Je laat het tuitje los. De lucht stroomt van hoge naar lage druk. Dat voel je als wind.', 'De ballon is bijna leeg. Het verschil in druk is klein: er komt nog maar een zuchtje uit.'],
  teken: p => {
    const r = p <= 1 ? meng(76, 60, p) : meng(60, 32, p - 1), kracht = p < .1 ? 0 : p <= 1 ? 1 : meng(1, .25, p - 1); let s = bol(100, 104, r, '#f7c7bd', { dik: 3 }) + lijn(`M${100 + r - 2} 96L${100 + r + 18} 90V118L${100 + r - 2} 112`, INKT, 2.5, { vul: '#e39a8c' });
    const n = Math.round(meng(34, 14, p / 2)); for (let i = 0; i < n; i++) { const a = los(i, 1) * 6.28, q = Math.sqrt(los(i, 2)) * (r - 9); s += bol(100 + q * Math.cos(a), 104 + q * Math.sin(a), 3.6, BLAUW, { dik: 0 }); }
    for (let i = 0; i < 6; i++) s += bol(214 + los(i, 3) * 138, 22 + los(i, 4) * 150, 3.6, BLAUW, { dik: 0 });
    if (kracht) for (const d of [-20, 0, 20]) s += pijl(126 + r, 104 + d * .5, 126 + r + 100 * kracht, 104 + d, BLAUW, 2 + 5 * kracht);
    return s + tekst(100, 202, p < 1.5 ? 'hoge druk' : 'druk bijna gelijk') + tekst(282, 202, 'lage druk');
  } });

/* De draaimolen: de bal gaat rechtdoor, de vloer draait. */
const MOLEN = { straal: 78, hoek: 50 };
maak('verdieping-draaimolen', { naam: 'Op een draaimolen wordt een bal van het midden naar de rand gegooid. De vriend op de rand is intussen weggedraaid', h: 220, model: MOLEN,
  teksten: ['Je kijkt van boven op een draaimolen. Jij staat in het midden en gooit een bal naar je vriend op de rand.', 'De bal vliegt rechtdoor. Intussen draait je vriend verder.', 'De bal komt rechts van je vriend aan. Voor jullie lijkt het of hij naar rechts is afgebogen.'],
  teken: p => {
    const k = klem(p), a = MOLEN.hoek * k, R = MOLEN.straal, h = a * Math.PI / 180, cx = 180, cy = 120; let s = `<g transform="rotate(${(-a).toFixed(1)} ${cx} ${cy})">${bol(cx, cy, R + 12, '#f3e6cc', { dik: 3 })}${[0, 45, 90, 135].map(d => `<path d="M${cx - R - 12} ${cy}H${cx + R + 12}" stroke="#d3bd90" stroke-width="2" transform="rotate(${d} ${cx} ${cy})"/>`).join('')}</g>`;
    const vx = cx - R * Math.sin(h), vy = cy - R * Math.cos(h); s += bol(vx, vy, 11, '#7d93b8') + bol(cx, cy, 11, ORANJE); s += k > .03 ? lijn(`M${cx} ${cy - 14}V${(cy - Math.max(16, R * k)).toFixed(1)}`, ROOD, 3, { stippel: true }) : ''; s += bol(cx, cy - Math.max(18, R * k), 7, ROOD);
    s += lijn(`M292 160Q312 112 292 64M285 75L291 62L302 71`, '#5b6675', 4) + tekst(cx + 20, cy + 28, 'jij', { px: 16 }) + tekst(vx - 16, vy - (k > .4 ? 4 : -4), 'vriend', { px: 16, anker: 'end' });
    return s + (p > 1.4 ? pijl(cx - 34, 16, cx - 6, 16, ROOD, 4) + tekst(cx + 8, 21, 'rechts van hem', { anker: 'start', px: 16 }) : '');
  } });

/* Een extra deken: warmer tot er weer evenveel weggaat. */
const DEKEN = { erbij: 4, eraf: [4, 2, 3, 4], graden: [28, 28, 31, 34] };
maak('verdieping-deken', { naam: 'Iemand in bed krijgt een extra deken. Het wordt warmer tot er weer evenveel warmte weggaat', h: 215, duur: 12000, model: DEKEN,
  teksten: ['Je ligt in bed. Je lichaam maakt warmte en er gaat evenveel weg.', 'Je krijgt een extra deken. Er gaat nu minder warmte weg dan er bij komt.', 'Onder de deken wordt het warmer. Daardoor gaat er ook weer meer warmte weg.', 'Er gaat weer evenveel weg als er bij komt. Het wordt niet nóg warmer, maar het is wel warmer dan eerst.'],
  teken: p => {
    const i = Math.min(2, Math.floor(p)), T = meng(DEKEN.graden[i], DEKEN.graden[i + 1], p - i), n = DEKEN.eraf[Math.round(p)], extra = klem(p * 1.6); let s = vak(16, 150, 250, 18, '#8a5a34') + vak(24, 118, 236, 32, '#fff') + bol(52, 108, 17, '#f3d3b8') + lijn('M78 128V112Q160 78 254 116V128Z', INKT, 2.5, { vul: '#9cc0dc' });
    if (extra > .05) s += `<g transform="translate(0 ${meng(-60, 0, extra).toFixed(1)})">${lijn('M74 114Q160 62 260 104V116Q160 76 78 120Z', INKT, 2.5, { vul: ORANJE })}</g>`;
    for (let j = 0; j < n; j++) s += pijl(104 + j * 40, 74, 104 + j * 40, 34, ROOD, 5); for (let j = 0; j < DEKEN.erbij; j++) s += bol(112 + j * 34, 122, 6, ROOD, { dik: 0 });
    return s + vak(306, 40, 16, 110, '#fff', { r: 8 }) + vak(309, 148 - (T - 24) * 9.5, 10, (T - 24) * 9.5, ROOD, { dik: 0, r: 2 }) + bol(314, 158, 14, ROOD) + tekst(314, 26, p < 1.2 ? 'warm' : 'warmer', { px: 16 }) + tekst(140, 200, `erbij ${DEKEN.erbij} · eraf ${n}`, { px: 19 });
  } });

/* Kopje en grote pan op hetzelfde vuur. */
const PAN = { kopje: [20, 60, 90], pan: [20, 27, 34] };
maak('verdieping-pan', { naam: 'Een klein pannetje en een grote pan staan op even hard vuur. De grote pan warmt langzaam op', h: 215, model: PAN,
  teksten: ['Een klein pannetje en een grote pan met koud water. Het vuur is even hard.', 'Het pannetje is al warm. In de grote pan merk je nog bijna niets.', 'Het pannetje kookt bijna. De grote pan is nog lang niet klaar. De zee is zo’n heel grote pan.'],
  teken: p => {
    const i = Math.min(1, Math.floor(p)), T = r => Math.round(meng(r[i], r[i + 1], p - i)), kleur = v => `rgb(${Math.round(meng(143, 226, (v - 20) / 75))},${Math.round(meng(195, 110, (v - 20) / 75))},${Math.round(meng(222, 90, (v - 20) / 75))})`; let s = '';
    for (const [x, b, h, r] of [[76, 58, 40, PAN.kopje], [244, 178, 112, PAN.pan]]) { const v = T(r); s += vak(x - b / 2, 166 - h, b, h, kleur(v), { dik: 0, r: 4 }) + lijn(`M${x - b / 2} ${160 - h}V166H${x + b / 2}V${160 - h}`, '#5b6675', 6) + [-14, 0, 14].map(d => lijn(`M${x + d} 194q-8 -8 0 -18q8 10 0 18Z`, ORANJE, 2, { vul: ORANJE })).join('') + tekst(x, r === PAN.kopje ? 112 : 112, `${v} °C`, { px: 20 }); }
    return s + tekst(76, 212, 'pannetje', { px: 16 }) + tekst(244, 211, 'grote pan', { px: 16 });
  } });

/* De bocht: een bal in een auto, en daarna het water. */
const boog = (r, a) => [180 - r * Math.cos(a), 206 - r * Math.sin(a)];
maak('verdieping-bocht', { naam: 'In een auto in de bocht rolt een bal naar de buitenkant. In een rivier stroomt het water in de buitenbocht het hardst', h: 215,
  teksten: ['Je kijkt van boven. Een auto rijdt een bocht in. Achterin ligt een bal.', 'De bal wil rechtdoor en rolt naar de buitenkant van de bocht.', 'Water in een rivier wil ook rechtdoor. In de buitenbocht stroomt het daardoor het hardst.'],
  teken: p => {
    const weg = (r1, r2, k) => lijn(`M${180 - r1} 215V206A${r1} ${r1} 0 0 1 ${180 + r1} 206V215H${180 + r2}V206A${r2} ${r2} 0 0 0 ${180 - r2} 206V215Z`, INKT, 2, { vul: k }); const rivier = p > 1.35; let s = weg(158, 84, rivier ? WATER : '#d8dee6');
    if (!rivier) { const a = meng(.35, 1.9, p / 1.35), [x, y] = boog(121, a), d = meng(-12, 15, glad(klem(p))); s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 57.3 - 90).toFixed(1)})">${vak(-34, -23, 68, 46, '#a9c9e8', { r: 10 }) + vak(8, -18, 15, 36, '#e4f2f9', { r: 4 }) + bol(-14, -d, 7.5, ROOD)}</g>`; }
    else { for (const [r, L, dik] of [[146, .62, 9], [121, .36, 6], [97, .22, 4]]) for (let i = 0; i < 3; i++) { const a = .35 + i * .95 + (p - 2) * .3, b = a + L * 130 / r * .9, [x1, y1] = boog(r, a), [x2, y2] = boog(r, b); s += lijn(`M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`, BLAUW, dik); const n = b + 1e-3, tx = Math.sin(n), ty = -Math.cos(n), q = 5 + dik; s += lijn(`M${(x2 + tx * q).toFixed(1)} ${(y2 + ty * q).toFixed(1)}L${(x2 - ty * q * .8).toFixed(1)} ${(y2 + tx * q * .8).toFixed(1)}L${(x2 + ty * q * .8).toFixed(1)} ${(y2 - tx * q * .8).toFixed(1)}Z`, BLAUW, 1, { vul: BLAUW }); } }
    return s + tekst(180, 32, 'buitenbocht') + tekst(180, 156, 'binnenbocht');
  } });

/* De sneeuwbol: schudden houdt de vlokjes in beweging, stilstaan laat ze zakken. */
maak('verdieping-sneeuwbol', { naam: 'Een sneeuwbol wordt geschud en daarna neergezet. De vlokjes zakken naar de bodem', h: 215,
  teksten: ['Een sneeuwbol staat stil. Alle vlokjes liggen op de bodem.', 'Je schudt. Het water beweegt snel en neemt de vlokjes mee.', 'Je zet hem neer. Het water komt tot rust en de vlokjes zakken. Zo zakt zand in een rustige rivier.'],
  teken: p => {
    const op = p <= 1 ? klem(p) : 1 - klem((p - 1) * 1.15), schud = p < 1.05 && p > .05 ? Math.sin(p * 40) * 7 * Math.sin(Math.PI * klem(p)) : 0; let s = bol(180, 96, 78, '#e4f2f9', { dik: 3 }) + lijn('M118 144H242Q214 176 180 175Q146 176 118 144Z', '#b98f62', 1, { vul: '#c9a27a' });
    for (let i = 0; i < 46; i++) { const rx = 122 + (i % 23) * 5.2, ry = 141 - Math.floor(i / 23) * 6, a = los(i, 1) * 6.28 + p * 2, q = Math.sqrt(los(i, 2)) * 62; const zx = 180 + q * Math.cos(a), zy = Math.min(138, 92 + q * Math.sin(a)); s += bol(meng(rx, zx, op), meng(ry, zy, op), 3.8, '#fff', { dik: 1.2 }); }
    return `<g transform="translate(${schud.toFixed(1)} 0)">${s + lijn('M124 168H236L250 198H110Z', INKT, 2.5, { vul: '#8a4826' })}</g>`;
  } });

/* Zigzag langs het strand. */
const ZIG = [[60, 128], [104, 74], [104, 128], [236, 128]];
maak('verdieping-zigzag', { naam: 'Een zandkorrel gaat met elke golf schuin het strand op en recht terug. Zo schuift hij langs de kust', h: 210, duur: 12000, model: ZIG,
  teksten: ['Je kijkt van boven op het strand. Let op één zandkorrel.', 'De golf komt schuin aan en duwt de korrel schuin omhoog.', 'Het water loopt recht terug naar zee. De korrel gaat mee.', 'Golf na golf gaat het zo. De korrel is een heel stuk langs de kust verplaatst.'],
  teken: p => {
    const pad = [ZIG[0], ZIG[1], ZIG[2], [148, 74], [148, 128], [192, 74], [192, 128], [236, 74], ZIG[3]], u = p <= 2 ? p : 2 + (p - 2) * 6, i = Math.min(7, Math.floor(u)), r = u - i, x = meng(pad[i][0], pad[i + 1][0], r), y = meng(pad[i][1], pad[i + 1][1], r);
    let s = vak(0, 0, 360, 128, ZAND, { dik: 0, r: 0 }) + vak(0, 128, 360, 82, WATER, { dik: 0, r: 0 }); for (let j = 0; j < 5; j++) s += lijn(`M${-10 + j * 84} 214L${42 + j * 84} 150`, '#fff', 4);
    s += pijl(300, 200, 330, 160, BLAUW, 5) + lijn('M' + pad.slice(0, i + 1).map(q => q.join(' ')).join('L') + `L${x.toFixed(1)} ${y.toFixed(1)}`, '#8a4826', 3, { stippel: true }) + bol(x, y, 9, ROOD);
    return s + tekst(48, 28, 'strand') + tekst(40, 200, 'zee') + tekst(292, 190, 'golven', { anker: 'end', px: 16 }) + (p > 2.8 ? pijl(66, 52, 234, 52, ROOD, 4) : '');
  } });

/* Een sneeuwbal knijpen. */
maak('verdieping-sneeuwbal', { naam: 'Losse sneeuw wordt samengedrukt. De lucht gaat eruit en er blijft ijs over', h: 205,
  teksten: ['Een hand vol verse sneeuw. Tussen de vlokjes zit veel lucht.', 'Je knijpt. De lucht gaat eruit en de sneeuw wordt een harde bal.', 'Knijp je nog veel harder, dan wordt het bijna ijs. Op een gletsjer knijpt de sneeuw die erbovenop ligt.'],
  teken: p => {
    const r = p <= 1 ? meng(74, 52, p) : meng(52, 42, p - 1), lucht = klem(1 - p / 1.9); let s = bol(180, 98, r, p > 1.5 ? '#a9d6ee' : p > .7 ? IJS : '#fff', { dik: 3 });
    for (let i = 0; i < 40; i++) { const a = los(i, 5) * 6.28, q = Math.sqrt(los(i, 6)) * (r - 7), v = i / 40 < lucht; if (v) s += bol(180 + q * Math.cos(a), 98 + q * Math.sin(a), 4.4, '#fff', { dik: 1.2, rand: '#7b8798' }); }
    const g = klem(p * 2) * (p > 1.95 ? .999 : 1); if (g > .1) for (const k of [-1, 1]) s += pijl(180 + k * (r + 52), 98, 180 + k * (r + 8), 98, ROOD, 6 + 3 * klem(p - 1)); if (p > .15 && p < 1.7) s += [-.8, 0, .8].map(a => pijl(180 + (r + 5) * Math.sin(a), 98 - (r + 5) * Math.cos(a), 180 + (r + 26) * Math.sin(a), 98 - (r + 26) * Math.cos(a), BLAUW, 3)).join('');
    return s + tekst(180, 196, p < .5 ? 'verse sneeuw' : p < 1.5 ? 'harde sneeuwbal' : 'bijna ijs', { px: 19 });
  } });

/* De loopband: het ijs gaat vooruit, het eindpunt achteruit. */
const BAND = { eind: p => p <= 1 ? 316 : p <= 2 ? meng(316, 196, p - 1) : 196, schuif: p => p * 118 };
maak('verdieping-loopband', { naam: 'Een loopband voert blokken ijs naar rechts. Als het warmer wordt, smelten ze eerder', h: 205, duur: 12000, model: BAND,
  teksten: ['Een loopband met blokken ijs. Rechts is het warm: daar smelten ze.', 'De band schuift steeds naar rechts. Er komt links nieuw ijs bij.', 'Het wordt warmer. De blokken smelten al eerder. Het eindpunt ligt verder terug.', 'De band schuift nog altijd naar rechts. Alleen het eindpunt schoof naar links. Zo krimpt een gletsjertong.'],
  teken: p => {
    const E = BAND.eind(p), d = BAND.schuif(p) % 44; let s = vak(-10, 128, 380, 20, '#5b6675', { r: 10 }); for (let i = 0; i < 9; i++) s += lijn(`M${((i * 44 + d) % 396 - 14).toFixed(1)} 138h12`, '#fff', 3);
    for (let i = -1; i < 8; i++) { const x = 22 + i * 44 + d, m = 34 * klem((E - x) / 110 + .12); if (x < E - 2) s += vak(x - m / 2, 127 - m, m, m, IJS); }
    s += lijn(`M${E.toFixed(1)} 60V126`, ROOD, 4, { stippel: true }) + tekst(E > 280 ? E + 4 : E, 50, 'eindpunt', { kleur: ROOD, anker: E > 280 ? 'end' : 'middle' }) + pijl(28, 176, 128, 176, BLAUW, 6) + tekst(138, 182, 'het ijs schuift', { anker: 'start' });
    return s + (p > 1.15 ? pijl(310, 86, Math.min(300, E + 14), 86, ROOD, 4) : '');
  } });

/* Knikkers en meel: grote en kleine gaatjes. */
const POT = { knikkers: [0, 0.2, 0.05], meel: [0, .85, .7] };
maak('verdieping-knikkers', { naam: 'Water loopt snel door een pot met knikkers en langzaam door een pot met meel', h: 226, model: POT,
  teksten: ['Twee potten met gaatjes onderin. Links zitten knikkers, rechts fijn meel.', 'Je giet er water op. Tussen de knikkers zijn de gaten groot: het water loopt er snel door.', 'Tussen het meel zijn de gaatjes piepklein. Daar blijft het water veel langer staan.'],
  teken: p => {
    const i = Math.min(1, Math.floor(p)); let s = '';
    for (const [x, r, naam] of [[92, POT.knikkers, 'knikkers = zand'], [268, POT.meel, 'meel = klei']]) {
      const links = x < 180, boven = 34 * meng(r[i], r[i + 1], p - i); if (!links) s += vak(x - 58, 74, 116, 104, '#e6d3ab', { dik: 0, r: 0 }) + Array.from({ length: 90 }, (_, j) => bol(x - 55 + (j % 15) * 7.8, 79 + Math.floor(j / 15) * 17.5 + (j % 2) * 8, 1.7, '#a78649', { dik: 0 })).join(''); else for (let j = 0; j < 20; j++) s += bol(x - 45 + (j % 4) * 30, 88 + Math.floor(j / 4) * 19, 13, ['#f4b03c', '#7fb3d5', '#d98880', '#8cc79b'][(j * 3 + (j >> 2)) % 4], { dik: 1.4 });
      if (boven > .3) s += vak(x - 58, 74 - boven, 116, boven, '#5aa9cf', { dik: 0, r: 0 }); if (!links) s += vak(x - 58, 74, 116, 92 * klem(p / 2.2) + .1, '#5aa9cf', { dik: 0, r: 0, v: .4 });
      s += lijn(`M${x - 60} 34V180H${x + 60}V34`, '#5b6675', 5); const snel = links ? 5 : 1; if (p > .15 && p < 1.98) for (let j = 0; j < snel; j++) s += lijn(`M${x - 44 + (links ? j * 22 : 44)} ${184 + ((p * 60 + j * 7) % 12)}v8`, BLAUW, 4);
      s += tekst(x, 219, naam, { px: 16 }); if (p < .5) s += lijn(`M${x} 6V${meng(20, 60, klem(p * 3))}`, '#5aa9cf', p > .05 ? 9 : 0);
    } return s;
  } });
