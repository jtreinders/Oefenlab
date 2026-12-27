/* Animaties onder de hulpknoppen van Sluizen, dijken en polders. Bouwstenen: ../../biologie/hulpbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-13.test.mjs. */
const { INKT, ORANJE, GRIJS, klem, glad, meng, tekst, vak, bol, lijn, pijl, mens, maak } = window.HulpBeeld;
const WATER = '#8fc3de', BLAUW = '#24678c', BRUIN = '#c9a27a', AARDE = '#7a5a12', nl = v => String(Math.round(v * 10) / 10).replace('.', ',');
const druppel = (x, y, r = 6) => lijn(`M${x} ${y - r * 1.8}Q${x + r * 1.4} ${y} ${x} ${y + r}Q${x - r * 1.4} ${y} ${x} ${y - r * 1.8}Z`, INKT, 1.3, { vul: WATER });
const emmer = (x, y, s = 1) => lijn(`M${x - 14 * s} ${y - 24 * s}L${x - 10 * s} ${y}H${x + 10 * s}L${x + 14 * s} ${y - 24 * s}Z`, INKT, 2, { vul: WATER });

/* Twee emmers met een slang: het water wordt vanzelf even hoog. */
const SLANG = { links: [30, 70], rechts: [110, 70] };
maak('waterbouw-slang', { naam: 'Twee emmers zijn onderaan verbonden met een slang. Het water stroomt van de volle naar de lege emmer', h: 210, model: SLANG,
  teksten: ['Twee emmers met een slang ertussen. Rechts staat het water hoger.', 'Je maakt de slang open. Het water stroomt vanzelf van hoog naar laag, zonder pomp.', 'Nu staat het aan beide kanten even hoog. Er stroomt niets meer.'],
  teken: p => {
    const k = klem(p), a = meng(...SLANG.links, k), b = meng(...SLANG.rechts, k); let s = '';
    s += lijn('M110 172V192H250V172', INKT, 17) + lijn('M110 168V192H250V168', WATER, 11);
    for (const [x, h] of [[90, a], [270, b]]) s += vak(x - 48, 170 - h, 96, h, WATER, { dik: 0, r: 0 }) + lijn(`M${x - 50} 42V170H${x + 50}V42`, '#5b6675', 6);
    if (k > .05 && k < .97) s += pijl(222, 192, 140, 192, '#fff', 4) + pijl(270, 60, 270, 84, BLAUW, 4) + pijl(90, 126, 90, 102, BLAUW, 4);
    return s + tekst(180, 28, k > .97 ? 'even hoog' : 'hoog → laag', { px: 19 });
  } });

/* Olifanten tegen de sluisdeur: kracht = ½ρg(h1² − h2²) × breedte. */
const DEUR = { hoog: 5, laag: 4, breed: 10, olifant: 5000 };
DEUR.kilo = .5 * 1000 * (DEUR.hoog ** 2 - DEUR.laag ** 2) * DEUR.breed; DEUR.aantal = DEUR.kilo / DEUR.olifant;
const olifant = (x, y) => `<g transform="translate(${x} ${y})">${vak(-14, -22, 28, 17, '#9aa7b4', { r: 8, dik: 1.4 }) + vak(-11, -8, 6, 9, '#9aa7b4', { r: 1, dik: 1.2 }) + vak(5, -8, 6, 9, '#9aa7b4', { r: 1, dik: 1.2 }) + bol(-15, -18, 8, '#9aa7b4', { dik: 1.4 }) + lijn('M-21 -16q-6 4 -4 12', '#7b8798', 4) + bol(-17, -20, 1.2, INKT, { dik: 0 })}</g>`;
maak('waterbouw-olifanten', { naam: 'Water duwt tegen een sluisdeur. De kracht is zo groot als het gewicht van negen olifanten', h: 215, model: DEUR,
  teksten: ['Een sluisdeur van 10 meter breed. Rechts is het water 5 meter diep, links 4 meter.', 'Het water duwt met ongeveer 45.000 kilo extra tegen de deur. Dat zijn negen olifanten.', 'Staat het water gelijk, dan duwt het aan beide kanten even hard. Nu kan de deur open.'],
  teken: p => {
    const zak = klem(p - 1), o = klem(p) * (1 - klem((p - 1) * 2)), top = 176 - 22 * DEUR.hoog, links = 176 - 22 * meng(DEUR.laag, DEUR.hoog, zak), open = klem((p - 1.6) / .4); let s = vak(0, links, 171, 176 - links, WATER, { dik: 0, r: 0 }) + vak(170, top, 190, 176 - top, WATER, { dik: 0, r: 0 }) + vak(0, 176, 360, 14, BRUIN, { dik: 0, r: 0 });
    s += vak(164, meng(44, -96, open), 12, 132, '#5b6675');
    if (o > .02) for (let i = 0; i < DEUR.aantal; i++) s += `<g opacity="${o.toFixed(2)}">${olifant(212 + (i % 3) * 48, 104 + Math.floor(i / 3) * 34)}</g>`;
    return s + tekst(80, links - 8, `${nl(meng(DEUR.laag, DEUR.hoog, zak))} m`) + tekst(270, top - 8, '5 m') + (o > .5 ? tekst(82, 206, '9 olifanten', { px: 18 }) : '') + (open > .9 ? tekst(80, 206, 'deur open', { px: 18 }) : '');
  } });

/* Duiken: hoe dieper, hoe harder het water drukt. */
maak('waterbouw-duik', { naam: 'Iemand duikt naar de bodem van een zwembad. De pijlen van het water worden langer', h: 210,
  teksten: ['Je zwemt vlak onder het water. Je voelt bijna niets.', 'Je duikt dieper. Er zit meer water boven je. Je voelt het aan je oren.', 'Op de bodem drukt het water het hardst. Tegen een dijk is dat ook zo.'],
  teken: p => {
    const X = 130, y = meng(66, 164, p / 2), L = meng(8, 34, p / 2); let s = vak(20, 34, 320, 150, WATER, { r: 2, dik: 4 }); s += bol(X, y, 13, '#f3d3b8') + lijn(`M${X + 13} ${y}H${X + 56}M${X + 32} ${y}L${X + 18} ${y + 13}M${X + 56} ${y}l20 -7M${X + 56} ${y}l20 7`, INKT, 6);
    s += pijl(X - 17 - L, y, X - 17, y, '#b3261e', 4) + pijl(X, y - 17 - L * .8, X, y - 16, '#b3261e', 4);
    return s + lijn(`M322 40V${y}`, BLAUW, 3) + tekst(312, meng(56, 104, p / 2), p < .6 ? 'ondiep' : 'diep', { anker: 'end' }) + tekst(180, 24, 'zwembad');
  } });

/* Glijbanen: evenveel hoogteverschil, een langere weg is minder steil. */
const BAAN = { hoogte: 2, wegen: [4, 8] };
maak('waterbouw-glijbaan', { naam: 'Twee glijbanen zijn even hoog. De lange is minder steil en je glijdt er langzamer vanaf', h: 215, duur: 9000, model: BAAN,
  teksten: ['Twee glijbanen van 2 meter hoog. De ene is 4 meter lang, de andere 8 meter.', 'Op de korte ga je snel. Op de lange ga je langzamer: die is minder steil.', 'Deel de hoogte door de lengte: 2 : 4 = 0,5 en 2 : 8 = 0,25. Dat getal heet het verhang.'],
  teken: p => {
    let s = ''; BAAN.wegen.forEach((L, i) => {
      const u = 33, h = BAAN.hoogte * u, b = Math.sqrt(L * L - BAAN.hoogte ** 2) * u, y = 94 + i * 102, x = 34, g = klem(p * (i ? .5 : 1)) ** (i ? 1 : 1.4);
      s += lijn(`M${x} ${y}V${y - h}L${(x + b).toFixed(1)} ${y}`, INKT, 3) + lijn(`M${x} ${y - h}L${(x + b).toFixed(1)} ${y}`, ORANJE, 7) + bol(x + b * g, y - h * (1 - g) - 13, 10, '#e0ac85') + tekst(16, y - h / 2 + 5, '2 m', { px: 15 });
      s += i ? tekst(244, y - 48, 'weg 8 m') : tekst(120, y - 58, 'weg 4 m', { anker: 'start' }); if (p > 1.2) s += i ? tekst(262, y - 70, '2 : 8 = 0,25', { px: 19 }) : tekst(270, y - 34, '2 : 4 = 0,5', { px: 19 });
    }); return s;
  } });

/* Een muurtje op het strand: het water spoelt er een tunneltje onderdoor, van de droge kant terug naar de plas. */
maak('waterbouw-tunneltje', { naam: 'Water stroomt onder een muurtje op het strand door en neemt zand mee. Het muurtje zakt in', h: 210, duur: 11000,
  teksten: ['Een muurtje op het strand. Links staat een plas, rechts is het droog.', 'Het water zoekt een weg onder het muurtje door. Rechts komt het omhoog en neemt het zand mee.', 'Het tunneltje groeit terug naar de plas. Er spoelt steeds meer zand weg.', 'Het muurtje heeft geen steun meer en zakt in. Het zand kwam van onderen, niet uit het muurtje.'],
  teken: p => {
    const lang = p <= 1 ? 40 * klem(p) : meng(40, 176, klem(p - 1)), zak = 20 * klem(p - 2), hoop = 15 * klem(p / 2); let s = vak(0, 126, 360, 84, '#ecd9a0', { dik: 0, r: 0 }) + vak(0, 86, 116, 40, WATER, { dik: 0, r: 0 });
    if (lang > 1) s += lijn(`M284 128Q282 144 268 144H${(284 - lang).toFixed(1)}`, BLAUW, 13) + lijn(`M284 128Q282 144 268 144H${(284 - lang).toFixed(1)}`, WATER, 9);
    if (lang > 170) s += lijn('M100 126Q102 144 116 144', WATER, 9);
    s += lijn(`M104 126L132 ${50 + zak}H226L254 126L${226 - zak * .4} ${126 + zak * .5}H${132 + zak * .4}Z`, INKT, 2.5, { vul: '#a4713c' }) + tekst(180, 98 + zak * .4, 'muurtje', { kleur: '#fff' });
    if (hoop > 1) s += lijn(`M${288 - hoop} 126Q290 ${126 - hoop} ${306 + hoop} 126Z`, INKT, 1.6, { vul: '#d9bd72' });
    if (p > .3 && p < 2.95) for (let i = 0; i < 6; i++) { const u = (p * 2.2 + i / 6) % 1, x = 284 - lang + u * lang; s += bol(x, u > .93 ? 134 : 144, 3, AARDE, { dik: 0 }); }
    if (p > .5) s += pijl(284, 120, 284, 94, BLAUW, 4);
    return s + tekst(52, 76, 'plas') + tekst(300, 76, 'droog') + (p > .7 ? tekst(180, 180, p < 2.5 ? 'zand spoelt weg' : 'ingezakt') : '');
  } });

/* Een lekke boot: hozen helpt tot er meer bij komt dan je weg kunt scheppen. */
const BOOT = { schep: 4, lek: [3, 7] };
maak('waterbouw-boot', { naam: 'Een lekke boot wordt leeggeschept. Als het lek groter wordt, stijgt het water toch', h: 210, duur: 11000, model: BOOT,
  teksten: ['Door een lek komen elke minuut 3 emmers water in de boot. Jij kunt er 4 per minuut uitscheppen.', 'Je schept meer weg dan er binnenkomt. Zo houd je de boot droog.', 'Het lek wordt groter: 7 emmers per minuut. Jij schept nog steeds 4.', 'Elke minuut blijven er 3 emmers achter. Het water stijgt, ook al schep je door.'],
  teken: p => {
    const peil = p <= 1 ? meng(22, 5, p) : p <= 2 ? 5 : meng(5, 33, p - 2), erin = p < 1.5 ? BOOT.lek[0] : BOOT.lek[1]; let s = vak(0, 128, 360, 60, WATER, { dik: 0, r: 0 }) + lijn('M58 84L96 164H264L302 84', INKT, 5, { vul: '#fff' });
    const b = peil * .475; s += lijn(`M${96 - b} ${164 - peil}H${264 + b}L264 162H96Z`, WATER, 1, { vul: '#5aa9cf' }) + lijn('M58 84L96 164H264L302 84', '#8a5a34', 7) + pijl(190, 200, 190, 168, BLAUW, erin * 1.6) + mens(136, 152, .62, ORANJE);
    const u = (p * 4) % 1; s += p > .05 ? emmer(meng(120, 40, u), 96 - 44 * Math.sin(Math.PI * u) - 6, .8) : '';
    return s + tekst(196, 24, `erin ${erin} · eruit ${BOOT.schep}`, { px: 19 }) + tekst(238, 60, p < 2.4 ? '' : `${erin} − ${BOOT.schep} = ${erin - BOOT.schep} blijft`, { px: 17 });
  } });

/* Plantenresten onder water en in de lucht. */
const HOOP = { water: [80, 80], lucht: [80, 34] };
maak('waterbouw-compost', { naam: 'Plantenresten onder water blijven, plantenresten in de lucht verteren en worden een lage hoop', h: 210, model: HOOP,
  teksten: ['Twee hopen plantenresten. De linker ligt onder water, de rechter in de lucht.', 'In de lucht verteren de resten. Er gaat CO₂ de lucht in.', 'De rechter hoop is veel lager. De linker is bijna niet veranderd. Zo werkt het ook met veen.'],
  teken: p => {
    const k = klem(p); let s = vak(0, 178, 360, 32, BRUIN, { dik: 0, r: 0 }) + vak(14, 66, 152, 112, WATER, { dik: 3 });
    for (const [x, h] of [[90, meng(...HOOP.water, k)], [270, meng(...HOOP.lucht, k)]]) { s += lijn(`M${x - 66} 177Q${x - 40} ${177 - h} ${x} ${177 - h}Q${x + 40} ${177 - h} ${x + 66} 177Z`, INKT, 2.5, { vul: '#8a6a3f' }); for (let i = 0; i < 9; i++) s += lijn(`M${x - 36 + (i * 29) % 70} ${(172 - ((i * 17) % 62) * h / 88).toFixed(1)}l9 -5`, i % 2 ? '#5d7a35' : '#4b3621', 3.5); }
    if (p > .1 && p < 1.6) s += [236, 270, 304].map((x, i) => { const y = 100 - ((p * 60 + i * 13) % 34); return pijl(x, y + 22, x, y, '#5b6675', 3.5); }).join('') + tekst(270, 48, 'CO₂', { px: 19 });
    return s + tekst(90, 52, 'onder water') + tekst(270, 24, 'in de lucht');
  } });

/* Een leeggepompt zwembad: je staat op de bodem, lager dan de rand. */
maak('waterbouw-zwembad', { naam: 'Een zwembad wordt leeggepompt. Daarna staat iemand op de bodem, lager dan de rand', h: 210,
  teksten: ['Een vol zwembad. De bodem ligt diep onder de rand.', 'Je pompt het leeg. De bodem komt droog te liggen, maar blijft op zijn plek.', 'Je kunt op de bodem staan. Alles om je heen is hoger. Zo ligt ook een droogmakerij.'],
  teken: p => {
    const k = klem(p); let s = lijn('M0 74H70V184H290V74H360V210H0Z', INKT, 3, { vul: BRUIN }); if (k < .99) s += vak(71, meng(84, 182, k), 218, meng(99, 1, k), WATER, { dik: 0, r: 0 });
    if (k > .03 && k < .97) s += lijn('M270 172V50H326V68', '#5b6675', 9) + druppel(326, 86, 7) + pijl(252, 150, 252, 112, BLAUW, 4);
    if (p > 1.02) s += mens(150, 182, .8, ORANJE); s += mens(32, 73, .62, '#7d93b8');
    return s + (p > 1.5 ? lijn('M78 74H282', INKT, 2, { stippel: true }) + pijl(226, 80, 226, 178, '#b3261e', 4) + tekst(236, 134, 'lager', { anker: 'start' }) : tekst(180, 60, k < .5 ? 'vol' : ''));
  } });

/* Een kattenluik dat maar naar één kant opengaat. */
const kat = (x, y, r = 1) => `<g transform="translate(${x.toFixed(1)} ${y}) scale(${r} 1)">${lijn('M-30 -22Q-52 -34 -44 -56', '#5b6675', 7) + vak(-32, -34, 54, 25, '#7b8798', { r: 12 }) + vak(-26, -14, 8, 14, '#7b8798', { r: 2 }) + vak(8, -14, 8, 14, '#7b8798', { r: 2 }) + lijn('M14 -52L17 -64L26 -55H32L41 -64L44 -52Z', INKT, 1.8, { vul: '#7b8798' }) + bol(29, -42, 15, '#7b8798') + bol(34, -45, 2, INKT, { dik: 0 })}</g>`;
maak('waterbouw-kattenluik', { naam: 'Een luikje gaat open als de kat van binnen duwt. Van buiten duwt de kat het dicht', h: 205, duur: 11000,
  teksten: ['Een kattenluik dat maar naar één kant opengaat: naar buiten.', 'De kat duwt van binnenuit. Het luikje gaat open. Zo gaat het water weg bij eb.', 'Hij is buiten. Het luikje valt dicht.', 'Nu duwt hij van buitenaf. Daarmee duwt hij het luikje juist dicht. Zo gaat het bij vloed.'],
  teken: p => {
    const open = p < 1 ? glad(p) : 1 - glad((p - 1) / .8), x = p <= 1 ? meng(70, 172, p) : p <= 2 ? meng(172, 290, p - 1) : meng(290, 262, p - 2), a = 62 * open; let s = vak(0, 176, 360, 14, BRUIN, { dik: 0, r: 0 }) + vak(0, 30, 188, 146, '#f7efe2', { dik: 0, r: 0 });
    s += p <= 2 ? kat(x, 176) : kat(x, 176, -1); s += vak(180, 22, 16, 72, '#b4553a') + `<g transform="rotate(${(-a).toFixed(1)} 194 94)">${vak(190, 94, 8, 78, ORANJE)}</g>` + vak(178, 164, 11, 12, '#b4553a', { r: 1 });
    if (p > 2.4) s += pijl(240, 70, 206, 70, '#b3261e', 4) + tekst(276, 60, 'dicht'); if (open > .6) s += tekst(270, 60, 'open');
    return s + tekst(80, 56, 'binnen') + tekst(280, 24, 'buiten');
  } });

/* De slacentrifuge: draaien slingert water naar de rand. */
maak('waterbouw-slacentrifuge', { naam: 'Een slacentrifuge draait. De druppels vliegen naar de rand en door de gaatjes naar buiten', h: 215,
  teksten: ['Je kijkt van boven in een slacentrifuge met natte sla.', 'Je draait hard. De druppels vliegen naar de rand.', 'Ze gaan door de gaatjes naar buiten. In een gemaal gaat het water daar de buis in.'],
  teken: p => {
    const a = p * 300; let s = bol(180, 108, 96, '#eef2f7', { dik: 3 }); s += `<g transform="rotate(${a.toFixed(1)} 180 108)">${bol(180, 108, 68, '#fff', { dik: 5, stippel: true })}${[0, 1, 2, 3, 4].map(i => { const h = i * 1.257, x = 180 + 26 * Math.cos(h), y = 108 + 26 * Math.sin(h); return `<g transform="rotate(${(h * 57.3).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})">${lijn(`M${(x - 20).toFixed(1)} ${y.toFixed(1)}q20 -22 40 0q-20 22 -40 0Z`, INKT, 1.6, { vul: '#8cc06a' })}</g>`; }).join('')}</g>`;
    for (let i = 0; i < 10; i++) { const h = i * .628 + p * 2.4, r = p <= 1 ? meng(18 + (i % 3) * 9, 58, p) : meng(58, 86, p - 1); s += bol(180 + r * Math.cos(h), 108 + r * Math.sin(h), 5.5, '#5aa9cf'); }
    return s + (p > .1 && p < 1.95 ? lijn('M268 38Q300 66 304 104M296 94L304 106L312 93', '#b3261e', 4) : '');
  } });

/* De wasstraat: wie sneller rijdt, is korter bij de borstels. */
const AUTO = { vuil: 9, over: [1, 5] };
maak('waterbouw-wasstraat', { naam: 'Een langzame en een snelle auto gaan door een wasstraat. De snelle blijft viezer', h: 215, model: AUTO,
  teksten: ['Twee vieze auto’s bij dezelfde wasstraat.', 'De bovenste rijdt langzaam, de onderste snel. De borstels werken bij allebei even hard.', 'De snelle auto was te kort bij de borstels. Hij is nog vies.'],
  teken: p => {
    let s = ''; [[80, p / 2, AUTO.over[0]], [176, p <= 1 ? .85 * p : .85 + .15 * (p - 1), AUTO.over[1]]].forEach(([y, u, over], i) => {
      s += vak(0, y, 360, 8, GRIJS, { dik: 0, r: 0 }) + vak(118, y - 66, 124, 66, '#dceaf2', { dik: 2 }) + [140, 180, 220].map(x => lijn(`M${x} ${y - 64}v14M${x - 8} ${y - 62}v10M${x + 8} ${y - 62}v10`, BLAUW, 4)).join('');
      const x = meng(50, 306, u), n = Math.round(meng(AUTO.vuil, over, klem((x - 118) / 124))); s += lijn(`M${x - 38} ${y - 12}V${y - 26}H${x - 22}L${x - 12} ${y - 42}H${x + 16}L${x + 26} ${y - 26}H${x + 38}V${y - 12}Z`, INKT, 2, { vul: i ? '#f0a08a' : '#a9c9e8' }) + bol(x - 21, y - 8, 8, '#3b4656') + bol(x + 21, y - 8, 8, '#3b4656');
      for (let j = 0; j < n; j++) s += bol(x - 32 + j * 8, y - 19 - (j % 2) * 5, 3.4, AARDE, { dik: 0 });
    });
    return s + tekst(44, 14, 'langzaam', { px: 16 }) + tekst(34, 112, 'snel', { px: 16 });
  } });
