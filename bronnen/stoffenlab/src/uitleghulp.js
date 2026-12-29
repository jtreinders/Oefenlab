/* Hulpteksten bij Uitleg van Stoffen, Scheidingsmethoden, Meten en eenheden, Atomen en ionen en Materiaaleigenschappen (site/gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a).
   Kort: alleen bij een echt struikelpunt. De sleutel is de uid van de stap (walks.js, rekenen.js, concentratie.js, onderbouw.js, deeltjes.js, deel3d.js, isotopen.js).
   build.py zet dit bestand alleen in de labs hierboven. Voorbeelden hebben eigen getallen: die komen niet in Oefenen voor.
   De animaties van Stoffen (st-…) staan in site/scheikunde/stoffen-hulpbeelden.js.
   Er is geen blok vervolg: onder de laatste stap staan al links naar verwante labs. */
(function () {
const NOEMT = 'noemt en toont één ding; het beeld is genoeg', EEN = 'één duidelijke regel of handeling', ZELFDE = 'volgt uit de vorige stap';
const DICHTHEID = { naar: '../natuurkunde/dichtheid/index.html', tekst: 'Dichtheid', waarom: 'Daar begin je met kubusjes van 1 cm³, zonder formule.' };
const AFLEZEN = { naar: '../natuurkunde/meetinstrumenten/index.html', tekst: 'Meetinstrumenten aflezen', waarom: 'Daar leer je stap voor stap een schaal aflezen.' };

/* Animatie: hoeveel cm³ passen er in 1 dm³? Eerst een rij van 10, dan een laag van 100, dan 10 lagen. Schuine projectie; het aantal wordt geteld. */
const INKT = '#16233b', VAK = '#6d28d9', V1 = '#ede9fe', V2 = '#c4b5fd', V3 = '#a78bfa', E = 13;
const FASE = [[1, 1, 1], [10, 1, 1], [10, 10, 1], [10, 10, 5], [10, 10, 10]];
const KZIN = ['Eén kubusje van 1 cm³.', 'Een rij: 10 kubusjes. Dat is 10 cm lang.', 'Tien rijen naast elkaar: één laag van 100 kubusjes.', 'Stapel de lagen. Na 5 lagen heb je 500 kubusjes.', '10 lagen van 100: samen 1000 kubusjes. 1 dm³ = 1000 cm³.'];
function kubusTeken(t) {
  const f = Math.max(0, Math.min(4, Math.round(t * 4 - .001))), n = Math.max(0, Math.min(1, t)) * 4, A = FASE[Math.max(0, f - 1)], B = FASE[f], d = Math.max(0, Math.min(1, (n - f + .5) / .5));   // eerst wisselt de zin, dan telt het beeld door tot het getal in die zin en wacht daar
  const [x, y, z] = A.map((a, k) => Math.round(a + (B[k] - a) * d));
  const p = (a, b, c) => `${(40 + a * E + b * E * .5).toFixed(1)},${(212 - c * E - b * E * .38).toFixed(1)}`;
  const vlak = (P, k) => `<polygon points="${P.join(' ')}" fill="${k}" stroke="${INKT}" stroke-width="1.6"/>`, lijn = (a, b) => `<polyline points="${a} ${b}" fill="none" stroke="${INKT}" stroke-width=".6"/>`;
  let s = vlak([p(0, 0, 0), p(x, 0, 0), p(x, 0, z), p(0, 0, z)], V2) + vlak([p(x, 0, 0), p(x, y, 0), p(x, y, z), p(x, 0, z)], V3) + vlak([p(0, 0, z), p(x, 0, z), p(x, y, z), p(0, y, z)], V1);
  for (let k = 1; k < x; k++) s += lijn(p(k, 0, 0), p(k, 0, z)) + lijn(p(k, 0, z), p(k, y, z));
  for (let k = 1; k < z; k++) s += lijn(p(0, 0, k), p(x, 0, k)) + lijn(p(x, 0, k), p(x, y, k));
  for (let k = 1; k < y; k++) s += lijn(p(x, k, 0), p(x, k, z)) + lijn(p(0, k, z), p(x, k, z));
  return { svg: `<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700">${s}<text x="296" y="120" text-anchor="middle" font-size="30" fill="${VAK}">${x * y * z}</text><text x="296" y="144" text-anchor="middle" font-size="16" fill="${INKT}">cm³</text></svg>`, tekst: KZIN[f] };
}
if (window.UitlegHulp) window.UitlegHulp.animaties.kubus = { duur: 9000, fasen: 5, naam: 'Kubusjes van 1 cm³ vullen een kubus van 1 dm³', teken: kubusTeken };

/* ---------- Animaties bij Atomen en ionen en Materiaaleigenschappen (tekenmotor: site/scheikunde/uitlegbeeld.js) ---------- */
if (window.UitlegBeeld) {
  const { maak, zet } = window.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
  /* Scheiden of ontleden: torentjes van twee blokjes en losse blokjes. */
  const T = (px, py, los) => Object.assign(rij(3, i => [`o${i}`, ['blok', los ? 40 + i * 32 : px[i], los ? 150 : py[i], { b: 26, h: 22, k: 2 }]]), rij(3, i => [`p${i}`, ['blok', los ? 154 + i * 32 : px[i], los ? 150 : py[i] + 22, { b: 26, h: 22, k: 1 }]]));
  const R = (px, py) => rij(3, i => [`r${i}`, ['blok', px[i], py[i], { b: 26, h: 22, k: 3 }]]);
  zet('sv-bouwsels', maak({ naam: 'Een doos met torentjes en losse blokjes wordt eerst gesorteerd. Daarna gaan de torentjes uit elkaar.', hoog: 200, scenes: [
    { tekst: 'Een doos met twee soorten dingen: torentjes en losse blokjes. Dit is het mengsel.', items: { doos: ['blok', 180, 110, { b: 250, h: 140, k: 'wit' }], ...T([90, 180, 250], [70, 126, 74]), ...R([134, 232, 108], [80, 146, 150]) } },
    { tekst: 'Scheiden: je sorteert. De torentjes gaan links, de losse blokjes rechts. Alle torentjes zijn nog heel.', items: { ...T([50, 90, 130], [139, 139, 139]), ...R([240, 280, 320], [161, 161, 161]), n1: ['tekst', 90, 30, { t: 'torentjes' }], n2: ['tekst', 280, 30, { t: 'blokjes' }] } },
    { tekst: 'Ontleden: je haalt de torentjes zelf uit elkaar. Nu heb je twee nieuwe soorten: oranje en paarse blokjes.', items: { ...T(0, 0, 1), ...R([262, 294, 326], [150, 150, 150]), n1: ['tekst', 72, 30, { t: 'oranje' }], n3: ['tekst', 186, 30, { t: 'paars' }] } }
  ] }));
  /* Kalender: een kolom hoort bij elkaar, een rij is de volgende ronde. */
  const D = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'], cel = kies => ({ ...rij(7, i => ['d' + i, ['tekst', 54 + i * 42, 28, { t: D[i] }]]), ...rij(21, i => ['c' + i, ['blok', 54 + (i % 7) * 42, 56 + Math.floor(i / 7) * 42, { b: 38, h: 36, k: kies(i % 7, Math.floor(i / 7)) ? 2 : 'wit', t: String(i + 1) }]]) });
  zet('ps-kalender', maak({ naam: 'Een kalender met drie weken. Eerst kleurt een kolom, daarna een rij.', hoog: 176, scenes: [
    { tekst: 'Een kalender loopt door van links naar rechts, net als het periodiek systeem.', items: cel(() => 0) },
    { tekst: 'Een kolom: alle dinsdagen. Je hebt dan steeds hetzelfde rooster. Zo lijken ook de elementen in een groep op elkaar.', items: cel(k => k === 1) },
    { tekst: 'Een rij: één week. Alle dagen zijn anders. Dat is een periode.', items: cel((k, r) => r === 1) }
  ] }));
  /* Uitzoomen van een knikker van 1 cm tot een atoom van 1 km. z = de macht van tien van de breedte van het beeld in meter. */
  const Z = [-1.2, .9, 2.15, 3.27], ZT = ['Stel: de kern is een knikker van 1 cm.', 'We zoomen uit. Naast een deur van 2 meter hoog is de knikker nog maar een stipje.', 'Verder uitzoomen: een voetbalveld van 100 meter. De knikker ligt op de middenstip. Je ziet hem niet meer.', 'Pas hier houdt het atoom op: 1 kilometer breed. Dat zijn 10 voetbalvelden achter elkaar. Alles ertussen is leeg.'];
  const zoom = t => { const p = Math.max(0, Math.min(1, t)) * 3, i = Math.min(3, Math.floor(p + .5)), u = i ? Math.min(1, (p - i + .5) / .44) : 1, g = u * u * (3 - 2 * u); return { i, z: Z[Math.max(0, i - 1)] + (Z[i] - Z[Math.max(0, i - 1)]) * g }; };
  const zoomBeeld = t => { const { i, z } = zoom(t), px = m => m * 360 / 10 ** z, X = 180, Y = 104, I = '#16233b'; let s = '<svg viewBox="0 0 360 236" xmlns="http://www.w3.org/2000/svg" font-family="inherit">';
    const label = (y, l) => `<text x="180" y="${y}" font-size="16" font-weight="700" text-anchor="middle" fill="${I}" stroke="#fff" stroke-width="4" paint-order="stroke">${l}</text>`, r = px(500), v = px(100), d = px(2), k = px(.005);
    if (r < 900) s += `<circle data-maat="atoom" cx="${X}" cy="${Y}" r="${r.toFixed(2)}" fill="#ede9fe" stroke="#6d28d9" stroke-width="2" stroke-dasharray="6 5"/>`;
    if (v < 2000) s += `<rect data-maat="veld" x="${(X - v / 2).toFixed(2)}" y="${(Y - v * .33).toFixed(2)}" width="${v.toFixed(2)}" height="${(v * .66).toFixed(2)}" fill="#cfe3c4" stroke="${I}" stroke-width="1.4"/>${v > 60 ? `<path d="M${X} ${(Y - v * .33).toFixed(1)}V${(Y + v * .33).toFixed(1)}" stroke="${I}"/><circle cx="${X}" cy="${Y}" r="${(v * .09).toFixed(1)}" fill="none" stroke="${I}"/>` : ''}`;
    if (d < 900 && d > 5) s += `<rect data-maat="deur" x="${(X + d * .22).toFixed(2)}" y="${(Y + k - d).toFixed(2)}" width="${(d * .45).toFixed(2)}" height="${d.toFixed(2)}" fill="#f4b03c" stroke="${I}" stroke-width="1.6"/>`;
    if (i < 2) s += `<circle data-maat="kern" cx="${X}" cy="${Y}" r="${Math.max(1.5, k).toFixed(2)}" fill="${k < 1.5 ? I : '#7aa3d8'}" stroke="${I}" stroke-width="${Math.min(1.6, k).toFixed(2)}"/>`;
    if (i === 1 && k < 3) s += `<path d="M${X - 46} ${Y}H${X - 8}m-8 -5l8 5l-8 5" fill="none" stroke="#8a5a00" stroke-width="2.5"/><text x="${X - 52}" y="${Y + 5}" font-size="15" font-weight="700" text-anchor="end" fill="#8a5a00">knikker</text>`;
    return { svg: s + label(226, ['kern: 1 cm', 'deur: 2 meter', 'voetbalveld: 100 meter', 'atoom: 1 kilometer'][i]) + '</svg>', tekst: ZT[i] }; };
  window.UitlegHulp.animaties['at-zoom'] = { duur: 22000, fasen: 4, naam: 'Uitzoomen van een knikker naar een deur, een voetbalveld en een cirkel van 1 kilometer', teken: zoomBeeld };
  /* Theater: elf bezoekers vullen de rijen van voren naar achteren. */
  const RIJ = [2, 8, 8], stoel = n => { const r = n < 2 ? 0 : n < 10 ? 1 : 2, k = n - [0, 2, 10][r]; return [180 + (k - (RIJ[r] - 1) / 2) * 34, 66 + r * 46]; };
  const zaal = n => ({ toneel: ['blok', 180, 20, { b: 150, h: 22, k: 'grijs', t: 'toneel (de kern)' }], ...rij(18, i => ['s' + i, ['blok', ...stoel(i), { b: 28, h: 28, k: 'wit' }]]), ...rij(n, i => ['m' + i, ['bol', ...stoel(i), { r: 10, k: 2 }]]) });
  zet('at-theater', maak({ naam: 'Een zaal met rijen van 2, 8 en 8 stoelen. Elf bezoekers gaan van voren naar achteren zitten.', hoog: 180, scenes: [
    { tekst: 'Een zaal met 2 stoelen op de eerste rij. Op de tweede en derde rij staan er 8.', items: zaal(0) },
    { tekst: 'De eerste 2 bezoekers gaan vooraan zitten. Die rij is vol.', items: zaal(2) },
    { tekst: 'De volgende 8 vullen de tweede rij.', items: zaal(10) },
    { tekst: 'Bezoeker 11 zit alleen op de derde rij. Dat is het ene elektron in de buitenste ring.', items: zaal(11) }
  ] }));
  /* Wip: het gewogen gemiddelde is het punt waar de wip in balans is. */
  const X = c => 180 + (c - 6) * 52, wip = (n8, steun, k) => { const y = c => 110 + (X(c) - X(steun)) * k; return {
    ...rij(5, i => ['t' + i, ['tekst', X(i + 4), 190, { t: String(i + 4) }]]), balk: ['lijn', X(3.6), y(3.6), { dx: X(8.4) - X(3.6), dy: y(8.4) - y(3.6), d: 5 }], steun: ['steun', X(steun), 113, {}],
    vier: ['blok', X(4), y(4) - 16, { b: 30, h: 26, k: 2, t: '4' }], ...rij(n8, i => ['a' + i, ['blok', X(8), y(8) - 16 - i * 28, { b: 30, h: 26, k: 1, t: '8' }]]) }; };
  zet('gam-wip', maak({ naam: 'Een wip met cijfers als blokken. Het steunpunt schuift naar het gemiddelde.', hoog: 200, soorten: { steun: () => '<path d="M0 0L16 52H-16Z" fill="#e5e8ee" stroke="#16233b" stroke-width="1.6"/>' }, scenes: [
    { tekst: 'Eén 8 en één 4: de wip is in balans in het midden, bij 6.', items: wip(1, 6, 0) },
    { tekst: 'Nu heb je drie keer een 8 en één keer een 4. Met het steunpunt op 6 zakt de kant van de 8.', items: wip(3, 6, .2) },
    { tekst: 'Schuif het steunpunt naar 7. Nu is het in balans. Het gemiddelde ligt dichter bij het cijfer dat vaker voorkomt.', items: wip(3, 7, 0) }
  ] }));
  /* Plus en min strepen elkaar weg. Verzonnen atoom met 5 protonen. */
  const fiche = (n, zicht) => ({ ...rij(5, i => ['p' + i, ['bol', 60 + i * 60, 60, { r: 19, k: 4, t: '+', m: 20 }]]), ...rij(5, i => ['m' + i, ['bol', 60 + i * 60, i < n ? 104 : 176, { r: 19, k: 2, t: '−', m: 20, o: i < n ? 1 : zicht }]]) });
  zet('io-fiches', maak({ naam: 'Vijf plussen en vijf minnen in paren. Twee minnen gaan weg.', hoog: 206, scenes: [
    { tekst: '5 protonen (+) en 5 elektronen (−). Elke plus heeft een min: samen 0.', items: { ...fiche(5, 1), t: ['tekst', 180, 26, { t: 'lading: 0' }] } },
    { tekst: 'Twee elektronen gaan weg. De protonen blijven zitten.', items: { ...fiche(3, 1), t: ['tekst', 180, 26, { t: '5 plus, 3 min' }] } },
    { tekst: 'Twee plussen hebben geen min meer. De lading is dus 2+. Er is min weggegaan, dus er blijft plus over.', items: { ...fiche(3, 0), k: ['blok', 270, 60, { b: 108, h: 50, k: 'none', streep: 1, rond: 12 }], t: ['tekst', 180, 26, { t: 'lading: 2+' }] } }
  ] }));
  /* Trap met 8 treden: de kortste weg naar 0 of 8. */
  const tree = n => [38 + n * 36, 186 - n * 18], trap = (n, extra = {}) => ({ ...rij(9, i => ['b' + i, ['blok', tree(i)[0], (tree(i)[1] + 200) / 2, { b: 36, h: 200 - tree(i)[1], k: i === 0 || i === 8 ? 1 : 'grijs', rond: 0 }]]), ...rij(9, i => ['n' + i, ['tekst', tree(i)[0], 218, { t: String(i) }]]), man: ['mens', ...tree(n), { k: 2 }], ...extra });
  zet('io-trap', maak({ naam: 'Een trap met treden van 0 tot 8. Een poppetje kiest de kortste weg.', hoog: 226, scenes: [
    { tekst: 'Een trap met 8 treden. Alleen helemaal onderaan (0) of bovenaan (8) sta je goed. Je staat op tree 2.', items: trap(2) },
    { tekst: 'Omlaag is 2 stappen, omhoog 6. Je gaat omlaag: 2 elektronen weg.', items: trap(0) },
    { tekst: 'Een ander atoom begint op tree 6.', items: trap(6) },
    { tekst: 'Nu is omhoog korter: 2 stappen. Er komen 2 elektronen bij.', items: trap(8) }
  ] }));
  /* Een zout breekt: na één plek schuiven staan gelijke ladingen tegenover elkaar. */
  const laag = (r, dx, y) => rij(6, i => { const plus = (i + r) % 2 === 0; return [`i${r}${i}`, ['bol', 80 + i * 40 + dx, y, { r: plus ? 14 : 19, k: plus ? 4 : 2, t: plus ? '+' : '−', m: 18 }]]; });
  zet('sz-barst', maak({ naam: 'Twee lagen ionen. De bovenste laag schuift één plek op en springt dan weg.', hoog: 200, scenes: [
    { tekst: 'Twee lagen van een zout. Boven elke plus zit een min. Alles trekt elkaar aan.', items: { ...laag(0, 0, 90), ...laag(1, 0, 130) } },
    { tekst: 'Iemand slaat ertegen. De bovenste laag schuift één plek op. Nu zit plus boven plus en min boven min.', items: { slag: ['pijl', 14, 90, { dx: 40, dy: 0 }], ...laag(0, 40, 90), ...laag(1, 0, 130) } },
    { tekst: 'Gelijke ladingen duwen elkaar weg. De lagen laten los: het zout breekt.', items: { ...laag(0, 44, 46), ...laag(1, 0, 150) } }
  ] }));
  /* Capillair: de voorste pakt de wand, de rest komt mee. */
  const keten = P => ({ wand: ['blok', 70, 110, { b: 24, h: 200, k: 'grijs', rond: 0 }], glas: ['tekst', 28, 112, { t: 'glas' }], ...rij(4, i => ['l' + i, ['lijn', P[i][0], P[i][1], { dx: P[i + 1][0] - P[i][0], dy: P[i + 1][1] - P[i][1], d: 4 }]]), ...rij(5, i => ['w' + i, ['bol', ...P[i], { r: 14, k: i ? 4 : 2, t: i ? '' : '1' }]]) });
  zet('co-keten', maak({ naam: 'Vijf watermoleculen houden elkaar vast. De voorste klimt langs het glas en trekt de rest mee.', hoog: 220, scenes: [
    { tekst: 'Watermoleculen houden elkaar vast, als kinderen hand in hand. Nummer 1 staat bij het glas.', items: keten([[97, 190], [135, 194], [173, 194], [211, 194], [249, 194]]) },
    { tekst: 'Het glas trekt aan nummer 1. Die klimt een stukje omhoog. Dat is adhesie.', items: keten([[97, 146], [118, 176], [153, 190], [190, 194], [228, 194]]) },
    { tekst: 'Nummer 1 laat de anderen niet los. De rest komt mee. Dat is cohesie.', items: keten([[97, 100], [100, 136], [116, 169], [147, 188], [184, 194]]) },
    { tekst: 'Zo gaat het steeds verder, tot het water te zwaar wordt.', items: keten([[97, 40], [97, 77], [98, 114], [104, 151], [126, 181]]) }
  ] }));
  /* Spanning: dezelfde kracht op minder touwtjes. */
  const TX = [150, 210, 90, 270], touw = n => ({ balk: ['blok', 180, 16, { b: 260, h: 16, k: 'grijs' }], ...rij(4, i => ['t' + i, ['lijn', TX[i], 24, { dx: 0, dy: i < n ? 106 : 34, d: 4 }]]), ...rij(n, i => ['f' + i, ['tekst', TX[i] + 6, 84, { t: 200 / n + ' N', a: 'start' }]]), last: ['blok', 180, 160, { b: 230, h: 60, k: 2, t: 'trekt met 200 N', m: 17 }] });
  zet('spa-touwtjes', maak({ naam: 'Een blok hangt aan vier touwtjes, dan aan twee en dan aan één.', hoog: 200, scenes: [
    { tekst: 'Een blok trekt met 200 N. Vier even dikke touwtjes verdelen dat: elk 50 N.', items: touw(4) },
    { tekst: 'Twee touwtjes zijn door. De kracht is nog 200 N, maar elk touwtje krijgt nu 100 N.', items: touw(2) },
    { tekst: 'Eén touwtje draagt alles: 200 N. Een draad met een kleine doorsnede heeft het dus zwaarder. De spanning is groter.', items: touw(1) }
  ] }));
}

window.HULP_STOFFEN = {
  /* ---------- Stoffen: veilig werken ---------- */
  'vw-gevaar': { geen: 'overzicht; de symbolen komen hierna één voor één' },
  'vw-ontvlambaar': { geen: NOEMT }, 'vw-explosief': { geen: NOEMT }, 'vw-corrosief': { geen: NOEMT }, 'vw-schadelijk': { geen: NOEMT },
  'vw-giftig': {
    snap: `<p>Wat is het verschil met <i>schadelijk</i>? Kijk naar de <b>hoeveelheid</b> en naar hoe erg het is.</p>
<ul><li><b>Schadelijk:</b> je kunt er last van krijgen, zoals een rode huid of hoofdpijn.</li><li><b>Giftig:</b> een klein beetje kan je al heel ziek maken of doden.</li></ul><div data-uh-anim="st-giftig"></div>`
  },
  'vw-binas': {
    meer: `<p>Waarom geen water op brandend magnesium? Water blust meestal, omdat het afkoelt. Magnesium brandt zo heet dat het zelfs <b>met water reageert</b>. Daarbij ontstaat waterstof. Dat gas brandt ook.</p>
<p>Het vuur wordt dan juist groter. Zand dekt het af, zodat er geen zuurstof meer bij kan.</p><div data-uh-anim="st-magnesiumbrand"></div>`
  },
  'vw-chemiekaart': { geen: 'zegt alleen wat erop staat; het beeld laat het zien' },
  'vw-veilig': {
    snap: `<p>Waarom houd je het etiket naar je <b>handpalm</b>? Bij het schenken loopt er vaak een druppel langs de fles naar beneden. Zit het etiket aan die kant, dan wordt het nat en onleesbaar.</p>
<p>Een fles zonder leesbaar etiket is gevaarlijk: niemand weet dan nog wat erin zit.</p><div data-uh-anim="st-etiket"></div>`
  },
  'vw-borden': {
    snap: `<p>Groen en rood vierkant lijken allebei op <i>hulp</i>. Zo houd je ze uit elkaar:</p>
<ul><li><b>Groen</b> gaat over <b>mensen</b>: waar kun je heen, waar vind je hulp?</li><li><b>Rood vierkant</b> gaat over <b>vuur</b>: waar hangt iets om te blussen?</li></ul>
<p>Rood en <b>rond</b> is weer iets anders: dat verbiedt iets.</p><div data-uh-anim="st-borden"></div>`
  },
  'vw-materiaal': { geen: NOEMT },
  'vw-geel': {
    snap: `<p>Waarom is geel de <b>pauzevlam</b>? Een blauwe vlam zie je bijna niet. Je kunt er zo met je mouw in komen. Een gele vlam valt meteen op.</p>
<p>Je verwarmt er niet mee, want hij maakt je glas zwart van het roet.</p><div data-uh-anim="st-pauzevlam"></div>`
  },
  'vw-blauw': { geen: NOEMT },
  'vw-ruisend': {
    meer: `<p>Waarom is de vlam niet in de blauwe kern het heetst? Daar is het gas nog <b>niet verbrand</b>. Het stroomt nog omhoog en mengt met lucht.</p>
<p>Net boven de kern verbrandt het gas. Daar komt de meeste warmte vrij. Houd je glas dus niet te laag in de vlam.</p><div data-uh-anim="st-ruisend"></div>`
  },
  /* ---------- Stoffen: stofeigenschappen ---------- */
  'eig-scheikundige': { geen: 'zegt alleen waar het vak over gaat' },
  'eig-wat': { geen: 'het verschil met geen stofeigenschap komt verderop' },
  'eig-kleur': { geen: NOEMT }, 'eig-geur': { geen: NOEMT }, 'eig-brandbaar': { geen: NOEMT }, 'eig-stroom': { geen: NOEMT },
  'eig-magnetisch': {
    meer: `<p>Houd een magneet bij je kleingeld. Een munt van 5 cent plakt eraan vast, maar een munt van 50 cent niet. Toch ziet 5 cent eruit als <b>koper</b>.</p>
<p>Het is een munt van staal met een heel dun laagje koper. In staal zit ijzer. De magneet vertelt je dus wat er <b>binnenin</b> zit.</p><div data-uh-anim="st-munten"></div>`
  },
  'eig-oplosbaar': {
    snap: `<p>Is de opgeloste stof weg? Nee, je ziet hem alleen niet meer. Dat kun je <b>wegen</b>. Doe 5 g suiker in 100 g water en roer. Samen weegt het 105 g.</p>
<p>De suiker is dus nog helemaal aanwezig. Hij is verdeeld in stukjes die te klein zijn om te zien.</p><div data-uh-anim="st-suikerweging"></div>`
  },
  'eig-smeltpunt': { geen: 'noemt ze alleen; ze komen terug in eigen onderdelen' },
  'eig-geen': {
    snap: `<p>Doe in gedachten deze test: <b>breek het ding in tweeën</b>. Neem een krijtje.</p>
<ul><li>Het halve krijtje is kleiner en lichter. Grootte en gewicht horen dus bij het <b>voorwerp</b>.</li><li>Het is nog steeds wit en lost nog steeds niet op. Dat hoort bij de <b>stof</b>.</li></ul><div data-uh-anim="st-krijtje"></div>`
  },
  'eig-herkennen': {
    snap: `<p>Het werkt als het spel <i>Wie is het?</i>. Met elke eigenschap <b>streep je stoffen weg</b>. Lost het op? Dan vallen alle stoffen af die niet oplossen.</p>
<p>Eén vraag is bijna nooit genoeg. Ga door tot er één stof over is.</p><div data-uh-anim="st-wie-is-het"></div>`
  },
  /* ---------- Stoffen: dichtheid ---------- */
  'rho-wat': {
    snap: `<p>De formule zegt: neem de massa en deel door het volume. Je krijgt dan de massa van <b>één kubusje van 1 cm³</b>.</p>
<p>Verzonnen stof: 24 g en 6 cm³. Eén kubusje weegt dan 24 : 6 = 4 g. De dichtheid is 4 g/cm³. De letter ρ spreek je uit als <i>ro</i>.</p><div data-uh-anim="st-kubusjes"></div>`,
    voorkennis: [DICHTHEID]
  },
  'rho-wegen': { geen: EEN },
  'rho-begin': { geen: 'het waarom staat bij de volgende stap' },
  'rho-steen': {
    snap: `<p>Denk aan een vol bad. Stap je erin, dan stijgt het water. Jij neemt plaats in, en het water moet <b>opzij</b>.</p>
<p>Bij de steen is het net zo. Het water stijgt precies zoveel als de steen ruimte inneemt. Daarom heb je twee getallen nodig: vóór en na.</p><div data-uh-anim="st-bad-steen"></div>`
  },
  'rho-berekenen': {
    snap: `<p>Weet je niet wat je door wat deelt? Kijk naar de <b>eenheid</b>: g/cm³. De streep betekent <i>gedeeld door</i>. Er staat dus: gram gedeeld door cm³.</p>
<p>Het getal met gram gaat voorop. Het getal met cm³ komt erachter.</p><div data-uh-anim="st-eenheid"></div>`
  },
  'rho-opzoeken': {
    snap: `<p>Je antwoord staat vaak <b>niet precies</b> in de tabel. Dat is niet erg. Elke meting zit er een klein beetje naast.</p>
<p>Kies de stof die het dichtst in de buurt ligt. Vind je 4,2 en staan er 4,1 en 5,3 in de tabel? Dan kies je 4,1.</p><div data-uh-anim="st-dichtstbij"></div>`
  },
  'rho-blok': { geen: 'zelfde stof als bij Volume bepalen; het beeld laat de maten zien' },
  'rho-blok-rekenen': { geen: 'herhaalt stap 4 en 5 met andere getallen' },
  'rho-drijft': {
    snap: `<p>Let niet op hoe zwaar het hele ding is. Een boomstam is zwaar en drijft toch. Een muntje is licht en zinkt.</p>
<p>Vergelijk <b>één kubusje van de stof</b> met <b>één kubusje van de vloeistof</b>. Het lichtste komt boven.</p><div data-uh-anim="st-boomstam"></div>`,
    voorkennis: [DICHTHEID]
  },
  /* ---------- Stoffen: fasen ---------- */
  'fa-model': {
    snap: `<p><i>Zit er dan geen lucht tussen de moleculen?</i> Nee. Lucht bestaat zelf ook uit moleculen. Die zijn ongeveer even groot als die van water.</p>
<p>Tussen de moleculen is dus <b>echt niets</b>: een lege ruimte. Dat voelt gek, maar zo is het in elke stof.</p><div data-uh-anim="st-tussenruimte"></div>`
  },
  'fa-vast': { geen: 'het beeld laat het zien; de vergelijking staat bij Gas' },
  'fa-vloeibaar': { geen: 'het beeld laat het zien; de vergelijking staat bij Gas' },
  'fa-gas': {
    snap: `<p>Vergelijk de drie fasen met je klas:</p>
<ul><li><b>Vast:</b> iedereen zit op zijn eigen stoel en wiebelt een beetje.</li><li><b>Vloeibaar:</b> iedereen loopt dicht langs elkaar door het lokaal.</li><li><b>Gas:</b> iedereen rent los over een groot plein.</li></ul>
<p>Het zijn steeds dezelfde leerlingen.</p><div data-uh-anim="st-klas"></div>`
  },
  'fa-snelheid': {
    snap: `<p>Denk aan twee magneetjes die aan elkaar plakken. Schud je zacht, dan blijven ze bij elkaar. Schud je hard, dan schieten ze los.</p>
<p>Zo is het ook met moleculen. Een hogere temperatuur betekent: <b>harder schudden</b>. De aantrekking is er nog wel, maar wint het niet meer.</p><div data-uh-anim="st-magneetjes"></div>`
  },
  'fa-aanduiding': {
    snap: `<p>Haal <b>(l)</b> en <b>(aq)</b> niet door elkaar. Neem keukenzout:</p>
<ul><li>Zout <b>(l)</b> is gesmolten zout. Er is geen water bij. Dat lukt pas boven 800 °C.</li><li>Zout <b>(aq)</b> is opgelost in water. Dat kan in een glas op tafel.</li></ul>
<p>Het is allebei vloeibaar om te zien, maar bij (aq) zijn het twee stoffen samen.</p><div data-uh-anim="st-zout-l-aq"></div>`
  },
  'fa-smelten': {
    snap: `<p>Twee namen voor <b>dezelfde temperatuur</b>? Zie het als een deur. Je kunt er naar binnen en naar buiten, maar het is één deur.</p>
<p>Gaat er warmte bij, dan smelt de stof. Gaat er warmte af, dan stolt hij. De temperatuur waarbij het gebeurt, is gelijk.</p><div data-uh-anim="st-deur"></div>`
  },
  'fa-stollen': { geen: ZELFDE },
  'fa-verdampen': {
    snap: `<p>Een vloeistof hoeft <b>niet te koken</b> om te verdampen. Een plas op straat is na een paar uur weg. Toch werd hij nooit 100 °C.</p>
<p>Aan het oppervlak ontsnappen steeds een paar snelle moleculen. Hoe warmer het is, hoe sneller dat gaat.</p><div data-uh-anim="st-plas"></div>`
  },
  'fa-condenseren': { geen: ZELFDE },
  'fa-sublimeren': {
    snap: `<p>De naam <b>droogijs</b> helpt je. Een gewoon ijsblokje laat een plasje water achter. Droogijs laat niets achter: de tafel blijft droog.</p>
<p>Er is nooit vloeistof geweest. De vaste stof werd meteen gas. Vervluchtigen is een ander woord voor sublimeren.</p><div data-uh-anim="st-droogijs"></div>`
  },
  'fa-rijpen': { geen: ZELFDE },
  'fa-mist': {
    snap: `<p>Kijk goed naar een fluitketel die kookt. Vlak bij de tuit zie je <b>niets</b>. Een stukje verder begint het witte wolkje.</p>
<p>In dat lege stukje zit de waterdamp. Die is onzichtbaar. Daarna koelt hij af tot kleine druppeltjes, en die zie je wel.</p><div data-uh-anim="st-fluitketel"></div>`
  },
  /* ---------- Stoffen: zuivere stof of mengsel ---------- */
  'zm-water': { geen: 'het beeld laat het zien; de volgende stap maakt het verschil duidelijk' },
  'zm-suiker': {
    snap: `<p>Tel de <b>soorten</b>, niet de deeltjes. Een bak met honderd witte knikkers heeft één soort. Dat is zuiver. Leg je er één rode bij, dan zijn er twee soorten. Nu is het een mengsel.</p>
<p>Ook als er maar heel weinig van de tweede soort in zit.</p><div data-uh-anim="st-knikkers"></div>`
  },
  'zm-homogeen': {
    snap: `<p>Neem in gedachten een slokje van boven en een slokje van onderen. Smaken ze <b>precies hetzelfde</b>? Dan is het mengsel homogeen.</p>
<p>Homo betekent <i>gelijk</i>. Hetero betekent <i>verschillend</i>. Bij een heterogeen mengsel is niet elk slokje gelijk.</p><div data-uh-anim="st-slokjes"></div>`
  },
  'zm-krijt': { geen: 'het tegendeel van de vorige stap; het beeld laat het zien' },
  'zm-kraanwater': {
    snap: `<p>Hoe weet je dat er iets in zit, als je het niet ziet? Kijk in een oude waterkoker. Op de bodem zit een witte laag: <b>kalk</b>.</p>
<p>Het water is verdampt, maar de kalk bleef achter. Die zat dus al die tijd in het heldere water.</p><div data-uh-anim="st-waterkoker"></div>`
  },
  'zm-winkel': { geen: 'legt het verschil met gewone taal al uit' },
  /* ---------- Stoffen: kookpunt en kooktraject ---------- */
  'kt-ijs': { geen: 'begin van de proef' }, 'kt-opwarmen': { geen: 'het beeld laat het zien' },
  'kt-smelten': {
    snap: `<p>De brander staat aan. Waarom stijgt de temperatuur dan niet? De warmte wordt ergens anders voor gebruikt: om de moleculen van hun <b>vaste plek los te maken</b>.</p>
<p>Pas als het laatste stukje ijs weg is, gaat de warmte weer naar sneller bewegen. Dan stijgt de lijn weer.</p><div data-uh-anim="st-warmte-los"></div>`
  },
  'kt-vloeibaar': { geen: ZELFDE },
  'kt-koken': {
    snap: `<p>Zet je het gas hoger, dan wordt kokend water <b>niet heter</b>. Het blijft 100 °C. Het verdampt alleen sneller.</p>
<p>Aardappels worden dus niet sneller gaar van een hoge vlam. Als het water maar blijft koken, is een lage vlam genoeg.</p><div data-uh-anim="st-aardappels"></div>`
  },
  'kt-damp': { geen: 'het beeld laat het zien' },
  'kt-mengsel': {
    snap: `<p>Waarom loopt de lijn schuin? Kook zout water. Het water verdampt, het zout blijft. Wat overblijft, wordt <b>steeds zouter</b>. Zouter water kookt pas bij een hogere temperatuur.</p>
<p>Het mengsel verandert dus tijdens het koken. Daarom verandert ook de temperatuur.</p><div data-uh-anim="st-zouter"></div>`
  },
  'kt-conclusie': { geen: 'samenvatting; het beeld zet de twee grafieken naast elkaar' },
  /* ---------- Stoffen: soorten mengsels ---------- */
  'mg-oplossing': {
    snap: `<p><b>Helder</b> is niet hetzelfde als <b>kleurloos</b>. Blauw mondwater heeft een kleur, maar je kijkt er zo doorheen. Dat is helder.</p>
<p>Houd er in gedachten een krant achter. Kun je de letters lezen? Dan is het helder. Zie je alleen een waas? Dan is het troebel.</p><div data-uh-anim="st-krant"></div>`
  },
  'mg-suspensie': {
    snap: `<p>Op sommige flesjes medicijn staat: <i>schudden voor gebruik</i>. Dat is een suspensie. Het medicijn is niet opgelost. Het zakt naar de bodem.</p>
<p>Schud je niet, dan krijg je eerst bijna niets binnen en later veel te veel. Bij een <b>oplossing</b> hoeft schudden niet.</p><div data-uh-anim="st-schudden"></div>`
  },
  'mg-emulsie': { geen: 'de volgende stap gaat verder op hetzelfde voorbeeld' },
  'mg-emulgator': {
    snap: `<p>Zie een emulgator als iemand met <b>twee handen</b>. De ene hand houdt water vast, de andere hand houdt olie vast.</p>
<p>Rond elk druppeltje olie staan heel veel van die deeltjes. Zo kunnen de druppeltjes niet meer samenvloeien tot één laag.</p><div data-uh-anim="st-twee-handen"></div>`
  },
  'mg-schuim': { geen: NOEMT }, 'mg-rook': { geen: NOEMT },
  'mg-nevel': {
    snap: `<p>Rook en nevel zweven allebei in de lucht. Vraag je af: wat blijft er achter op een koud raam?</p>
<ul><li>Zijn het natte druppeltjes? Dan was het <b>nevel</b>.</li><li>Is het een droog, zwart laagje? Dan was het <b>rook</b>.</li></ul><div data-uh-anim="st-raam"></div>`
  },
  'mg-overzicht': {
    snap: `<p>Je hoeft de namen niet los te leren. Stel steeds twee vragen:</p>
<ol><li><b>Wat</b> is er verdeeld: een vaste stof, een vloeistof of een gas?</li><li><b>Waarin</b> zit het: in een vloeistof of in een gas?</li></ol>
<p>Met die twee antwoorden vind je de naam in het overzicht.</p><div data-uh-anim="st-twee-vragen"></div>`
  },
  /* ---------- Stoffen: chemische reacties ---------- */
  're-nieuw': { geen: 'een voorbeeld als begin; de volgende stap legt het uit' },
  're-wat': {
    snap: `<p><i>Verdwijnen</i> klinkt alsof er iets weg is. Dat is niet zo. Denk aan een huisje van bouwblokjes. Je haalt het uit elkaar en maakt er een auto van.</p>
<p>Het huisje is weg. Alle <b>blokjes</b> zijn er nog. Bij een reactie zijn de blokjes de atomen.</p><div data-uh-anim="st-bouwblokjes"></div>`
  },
  're-fase': { geen: 'het beeld zet de twee gevallen naast elkaar' },
  're-schema': {
    snap: `<p>Lees het als een recept: bloem + ei + melk → pannenkoek. Links staat wat je <b>erin stopt</b>. Rechts staat wat je <b>krijgt</b>.</p>
<p>De pijl is geen =-teken. Links en rechts staan juist verschillende stoffen. De pijl betekent dat er iets gebeurt.</p><div data-uh-anim="st-recept"></div>`
  },
  're-toestand': { geen: 'staat bij Fasen; hier alleen toegepast' },
  're-papier': {
    snap: `<p>Bij verbranden vergeet je snel een beginstof, want je ziet hem niet: <b>zuurstof</b> uit de lucht. Schrijf die dus altijd links.</p>
<p>Rechts vergeet je snel de gassen. Er blijft maar een beetje as over. De rest van het papier is als gas de lucht in gegaan.</p><div data-uh-anim="st-papier"></div>`
  },
  're-gisting': {
    meer: `<p>In brooddeeg ontstaat ook <b>alcohol</b>, net als in wijn. Word je dan dronken van brood? Nee. In de hete oven verdampt bijna alle alcohol.</p>
<p>De belletjes koolstofdioxide zie je nog wel terug. Dat zijn de gaatjes in je boterham.</p><div data-uh-anim="st-brood"></div>`
  },
  're-roesten': {
    meer: `<p>Aluminium reageert ook met zuurstof. Waarom zie je dan nooit een doorgeroest blikje? Op aluminium ontstaat een heel dun, hard laagje. Dat sluit het metaal af, zodat er <b>geen zuurstof meer bij kan</b>.</p>
<p>Roest op ijzer is brokkelig. Daar komt steeds weer zuurstof doorheen.</p><div data-uh-anim="st-laagje"></div>`
  },
  're-zelf': {
    snap: `<p>Oefen het met een voorbeeld. Een zinken dakgoot wordt dof. Het zink reageert met zuurstof tot zinkoxide.</p>
<ol><li>Wat had je eerst? Zink en zuurstof.</li><li>Wat is er nieuw? Zinkoxide.</li></ol>
<p class="uh-som">zink (s) + zuurstof (g) → zinkoxide (s)</p><div data-uh-anim="st-dakgoot"></div>`
  },
  /* ---------- Stoffen onderbouw: oplossen en filteren ---------- */
  'oopl-mengsel': { geen: 'stelt alleen de vraag' }, 'oopl-oplossen': { geen: EEN },
  'oopl-filtreren': {
    snap: `<p>Haal je de twee woorden door elkaar? Denk aan koffiezetten.</p>
<ul><li><b>Residu</b> lijkt op <i>rest</i>. Dat is de koffiedik in het filter.</li><li><b>Filtraat</b> is wat door het <i>filter</i> gaat. Dat is de koffie in de kan.</li></ul><div data-uh-anim="st-koffie"></div>`
  },
  'oopl-indampen': { geen: EEN },
  'oopl-alcohol': {
    meer: `<p>Heb je per ongeluk met een watervaste stift op het whiteboard geschreven? Met water krijg je het er niet af. De inkt lost niet op in water. Met <b>alcohol</b> wel.</p>
<p>Zo kies je altijd een oplosmiddel dat bij de vlek past. Een schilder gebruikt om die reden terpentine.</p><div data-uh-anim="st-whiteboard"></div>`
  },
  /* ---------- Stoffen onderbouw: massa meten ---------- */
  'omas-weegschaal': { geen: EEN }, 'omas-leeg': { geen: 'het waarom staat bij de volgende stap' },
  'omas-inhoud': {
    snap: `<p>Hoe weeg je een kat die niet stil blijft zitten? Je gaat zelf op de weegschaal staan <b>met</b> de kat: 58 kg. Daarna <b>zonder</b> de kat: 54 kg.</p>
<p>Het verschil is de kat: 58 − 54 = 4 kg. Met een glas en water werkt het net zo.</p><div data-uh-anim="st-kat"></div>`
  },
  'omas-tarra': { geen: 'zelfde idee als de vorige stap; de weegschaal trekt het nu zelf af' },
  /* ---------- Volume bepalen (Stoffen onderbouw en Meten en eenheden) ---------- */
  'ev-liter': { geen: 'het beeld van de trap laat het zien' },
  'ev-ml': {
    snap: `<p>Eén milliliter is heel klein: ongeveer 20 druppels. Je hebt er dus <b>veel</b> van nodig om een liter te vullen. Daarom wordt het getal groter.</p>
<p>Op een grote fles frisdrank staat 1,5 L. Dat is 1,5 × 1000 = 1500 mL.</p><div data-uh-anim="st-milliliter"></div>`
  },
  'ev-cm3': {
    snap: `<p>1 dm is 10 cm. Waarom is 1 dm³ dan geen 10 cm³, maar <b>1000</b>? Een kubus is lang, breed én hoog. Je hebt dus drie keer een factor 10.</p><div data-uh-anim="kubus"></div>`
  },
  'ev-aflezen': {
    snap: `<p>Het water kruipt langs het glas een beetje omhoog. Dat randje is heel dun. Bijna al het water staat lager, in het midden. Daarom lees je <b>onderaan</b> de holle lijn af.</p><div data-uh-anim="st-holle-lijn"></div>`,
    voorkennis: [AFLEZEN]
  },
  'ev-blok': {
    snap: `<p>Vul het blok in gedachten met kubusjes van 1 cm³. Neem een blok van 6 cm lang, 3 cm breed en 4 cm hoog.</p>
<ol><li>Onderste laag: 6 × 3 = 18 kubusjes.</li><li>Er passen 4 lagen op elkaar: 18 × 4 = 72.</li></ol>
<p>Het volume is dus 72 cm³.</p><div data-uh-anim="st-lagen"></div>`
  },
  'ev-onderdompelen': {
    snap: `<p>Stap je in een vol bad, dan stijgt het water. Het gaat <b>opzij</b> voor jou. Het stijgt precies zoveel als jij ruimte inneemt.</p>
<p>De eindstand is dus water én voorwerp samen. Trek het water eraf, dan houd je het voorwerp over.</p><div data-uh-anim="st-bad-verschil"></div>`
  },
  /* ---------- Stoffen onderbouw: eerlijk vergelijken ---------- */
  'over-zwaarder': { geen: 'stelt alleen de vraag' }, 'over-eerlijk': { geen: 'het beeld laat het verschil zien' },
  'over-cm3': {
    snap: `<p>Het gaat net als een <b>prijs per stuk</b>. Zes broodjes kosten 12 euro. Eén broodje kost dan 12 : 6 = 2 euro.</p>
<p>Verzonnen stof: 12 cm³ weegt 60 g. Eén cm³ weegt dan 60 : 12 = 5 g. Deel dus de gram door het aantal cm³.</p><div data-uh-anim="st-per-stuk"></div>`,
    voorkennis: [DICHTHEID]
  },
  'over-eigenschap': { geen: ZELFDE },
  /* ---------- Stoffen onderbouw: uitzetten ---------- */
  'ouit-kogel': { geen: 'begin van de proef' },
  'ouit-uitzetten': {
    snap: `<p>Worden de deeltjes zelf groter? <b>Nee.</b> De deeltjes blijven even groot. Er komt alleen meer ruimte tussen.</p>
<p>Denk aan mensen op een dansvloer. Staan ze stil, dan passen ze dicht op elkaar. Gaan ze wild dansen, dan heeft iedereen meer ruimte nodig.</p><div data-uh-anim="st-dansvloer"></div>`
  },
  'ouit-massa': {
    snap: `<p>Je klas verhuist naar een groter lokaal. Er zijn nog evenveel leerlingen. Maar het is er <b>minder vol</b>.</p>
<p>Zo is het ook hier. Het aantal deeltjes blijft gelijk, dus de massa ook. In elke cm³ zitten er nu minder. Eén cm³ weegt dus minder.</p><div data-uh-anim="st-groter-lokaal"></div>`
  },
  'ouit-praktijk': {
    meer: `<p>Krijg je een pot jam niet open? Houd het metalen deksel even onder de warme kraan. Metaal zet bij dezelfde verwarming <b>meer uit</b> dan glas. Het deksel wordt een heel klein beetje ruimer.</p>
<p>Dat is minder dan een millimeter, maar vaak net genoeg.</p><div data-uh-anim="st-jampot"></div>`
  },
  /* ---------- Scheidingsmethoden ---------- */
  'sf-sorteren': {
    snap: `<p>Je hebt een bak met knikkers en rijst door elkaar. Een zeef laat de rijst door en houdt de knikkers tegen. Ze verschillen in <b>grootte</b>.</p>
<p>Zijn alle korrels even groot? Dan helpt een zeef niet. Je zoekt dan een ander verschil. Zoek dus eerst: <b>waarin verschillen de stoffen?</b></p>`
  },
  'sf-filtreren': {
    snap: `<p>Haal je de twee woorden door elkaar? Denk aan koffiezetten.</p>
<ul><li><b>Residu</b> lijkt op <i>rest</i>: de koffiedik die in het filter blijft.</li><li><b>Filtraat</b> gaat door het <i>filter</i>: de koffie in de kan.</li></ul>`
  },
  'sf-oplossing': { voorkennis: [{ naar: 'stoffenlab.html', tekst: 'Stoffen', waarom: 'Daar leer je het verschil tussen een oplossing en een ander mengsel.' }],
    snap: `<p>Een voetbaldoel heeft een net. Een bal blijft erin hangen. Gooi je een hand zand, dan vliegt die er zo doorheen.</p>
<p>Een korrel krijt is de bal: miljarden deeltjes aan elkaar. Een opgeloste stof is het zand: <b>losse deeltjes</b>, veel te klein voor het filter.</p>`
  },
  'sf-bezinken': { geen: 'het beeld laat het zien' },
  'sf-centrifuge': {
    snap: `<p>Een slacentrifuge werkt ook zo. Je draait de natte sla snel rond. Het water vliegt naar de <b>buitenkant</b>.</p>
<p>In een centrifuge wijst de bodem van de buis naar buiten. De korrels worden daar heen gedrukt. Dat gaat veel sterker dan alleen door de zwaartekracht, en dus sneller.</p>`
  },
  'se-eruit': { geen: 'noemt alleen de twee methoden die komen' },
  'se-extraheren': {
    snap: `<p>Het gaat om de keuze van het <b>oplosmiddel</b>. Het moet de stof die je wilt wél oplossen, en de rest niet.</p>
<p>Voorbeeld: vanillestokjes liggen weken in alcohol. De geurstof lost op in de alcohol. Het stokje zelf lost niet op. Zo maak je vanille-extract. Daar komt het woord <i>extraheren</i> vandaan.</p>`
  },
  'se-adsorberen': {
    snap: `<p>Let op de letter <b>d</b>. A<b>d</b>sorberen is niet hetzelfde als absorberen.</p>
<ul><li>Bij <b>absorberen</b> trekt iets naar binnen, zoals water in een spons.</li><li>Bij <b>adsorberen</b> blijft iets aan de buitenkant plakken, zoals pluisjes aan klittenband.</li></ul>`,
    meer: `<p>Actieve kool zit vol heel kleine gaatjes en gangetjes. Al die wandjes tellen mee als buitenkant. In één gram kool zit daardoor een oppervlak dat groter is dan een <b>tennisbaan</b>.</p>
<p>Daarom kan een klein beetje kool heel veel kleurstof vasthouden. Is alles bezet, dan werkt de kool niet meer.</p>`
  },
  'se-samen': { geen: 'zet de twee stappen achter elkaar; het beeld laat het zien' },
  'sk-kookpunt': { geen: 'de twee methoden worden hierna uitgelegd' },
  'sk-indampen': {
    meer: `<p>In warme landen doet de <b>zon</b> dit werk. Zeewater stroomt in grote, ondiepe bakken. Het water verdampt langzaam. Na weken ligt er een laag wit zout.</p>
<p>Het water hoeft dus niet te koken. Verdampen kan ook bij een gewone temperatuur. Het duurt alleen langer.</p>`
  },
  'sk-destilleren': { voorkennis: [{ naar: '../natuurkunde/waterlab/index.html', tekst: 'Water', waarom: 'Daar zie je hoe water verdampt en condenseert.' }],
    snap: `<p>Het lijkt moeilijk, maar je kent het van een pan met een deksel. Water verdampt, raakt het koude deksel en wordt weer druppels.</p>
<ol><li><b>Verwarmen:</b> er ontstaat damp.</li><li><b>Koelen:</b> de damp wordt weer vloeistof.</li><li><b>Opvangen:</b> de druppels komen in een ander glas.</li></ol>
<p>De stof met het laagste kookpunt gaat vooral als eerste over.</p>`
  },
  'sk-kiezen': { geen: 'vat het verschil al kort samen' },
  'sch-vragen': { geen: 'de vragen worden hierna uitgewerkt' },
  'sch-niet-opgelost': {
    snap: `<p>Hoe zie je of iets is opgelost? Kijk door het glas en laat het even staan.</p>
<ul><li>Is het <b>troebel</b>, of ligt er na een tijdje iets op de bodem? Dan is het niet opgelost.</li><li>Is het <b>helder</b> en blijft het zo? Dan is het opgelost. Een kleur mag wel.</li></ul>`
  },
  'sch-opgelost': { geen: 'de keuze staat er al in één zin' },
  'sch-filtreren': { geen: 'de leerling voorspelt hier zelf; hulp zou het antwoord verklappen' },
  'sch-indampen': { geen: 'de leerling voorspelt hier zelf; hulp zou het antwoord verklappen' },
  /* ---------- Meten en eenheden: grootheden ---------- */
  'gr-meten': { geen: 'één begrip met voorbeelden' },
  'gr-eenheid': {
    snap: `<p>Iemand zegt: <i>mijn tas is 6</i>. Dan vraag je: 6 wat? Kilo? Liter? Jaar oud? Zonder <b>eenheid</b> zegt een getal niets.</p>
<p>Schrijf daarom na elk meetresultaat de eenheid op. Zo zie je ook meteen wélke grootheid het is: 6 kg is een massa, 6 L is een volume.</p>`
  },
  'gr-symbolen': {
    snap: `<p>De letter <b>m</b> komt twee keer voor. Kijk waar hij staat:</p>
<ul><li>Vóór het =-teken is het een <b>grootheid</b>: m = 5 g. Hier is m de massa.</li><li>Achter een getal is het een <b>eenheid</b>: 5 m. Hier is m de meter.</li></ul>
<p>In boeken staat de grootheid vaak schuin gedrukt.</p>`
  },
  'gr-binas': { geen: 'laat alleen zien waar het staat' },
  /* ---------- Meten en eenheden: massa ---------- */
  'em-trap': { geen: 'het beeld van de trap laat het zien' },
  'em-naar-g': {
    snap: `<p>Het getal wordt groter, maar er komt niets bij. Vergelijk het met geld. 3 euro is evenveel als 300 cent. Een cent is <b>kleiner</b>, dus heb je er <b>meer</b> nodig.</p>
<p>Zo is 4 kg evenveel als 4000 g.</p>`
  },
  'em-weg': { geen: 'laat alleen stappen weg; het beeld toont het' }, 'em-duizend': { geen: ZELFDE },
  'em-omhoog': {
    snap: `<p>Twijfel je tussen keer en delen? Vraag: heb ik er straks <b>meer of minder</b> van nodig? Een kilogram is groot. Daarvan heb je er minder nodig. Het getal wordt dus kleiner: delen.</p>
<p>Voorbeeld: 4600 g : 1000 = 4,6 kg. Een kat van 4600 kg zou niet kunnen.</p>`
  },
  /* ---------- Meten en eenheden: voorvoegsels ---------- */
  'vv-wat': {
    snap: `<p>Een voorvoegsel is een <b>getal in woordvorm</b>. Kilo betekent altijd duizend, wat er ook achter staat:</p>
<ul><li>1 kilometer = 1000 meter</li><li>1 kilogram = 1000 gram</li><li>1 kilojoule = 1000 joule</li></ul>
<p>Je hoeft het dus maar één keer te leren.</p>`
  },
  'vv-milli': {
    snap: `<p>Kijk naar één streepje op je liniaal: 1 mm. Verdeel dat in duizend stukjes. Eén stukje is 1 µm: een <b>micrometer</b>.</p>
<p>Een haar op je hoofd is ongeveer 70 µm dik. Van mm naar µm is dus ook weer een stap van 1000.</p>`
  },
  'vv-boogjes': { geen: 'het beeld telt de boogjes mee' },
  'vv-omhoog': { geen: 'zelfde manier, de andere kant op' },
  'vv-komma': {
    snap: `<p>Zie je geen komma? Dan staat hij <b>achter het laatste cijfer</b>. Neem 45 mg naar g: drie plaatsen naar links.</p>
<ol><li>45 is hetzelfde als 45,0.</li><li>Schuif: 4,50 → 0,450 → 0,0450.</li><li>Lege plaatsen vul je met een nul. Dus 45 mg = 0,045 g.</li></ol>`
  },
  /* ---------- Meten en eenheden: machten van tien ---------- */
  'mt-groot': { geen: 'zegt alleen waarom je machten gebruikt' },
  'mt-nullen': {
    snap: `<p>De macht zegt <b>hoe vaak je met 10 vermenigvuldigt</b>: 10⁴ = 10 × 10 × 10 × 10 = 10 000.</p>
<p>Waarom is 10⁰ dan 1 en niet 0? Volg de rij: 1000, 100, 10. Bij elke stap deel je door 10. Na 10 komt dus 10 : 10 = 1.</p>`
  },
  'mt-klein': {
    snap: `<p>Een negatieve macht geeft <b>geen negatief getal</b>. Je deelt gewoon verder door 10: 1, dan 0,1, dan 0,01.</p>
<p>10⁻² betekent: begin bij 1 en deel twee keer door 10. Je krijgt 0,01. Dat is klein, maar nog steeds groter dan nul.</p>`
  },
  'mt-macht': { geen: 'de volgende stap legt dezelfde manier uit' },
  'mt-notatie': {
    snap: `<p>Doe het in twee stappen:</p>
<ol><li>Zet de komma achter het <b>eerste cijfer</b> dat geen nul is.</li><li>Tel hoeveel plaatsen je bent opgeschoven. Dat is de macht.</li></ol>
<p>Een groot getal krijgt een positieve macht: 56 000 = 5,6 · 10⁴. Een getal kleiner dan 1 krijgt een negatieve: 0,0071 = 7,1 · 10⁻³.</p>`
  },
  'mt-rij': { geen: 'overzicht van de vorige stappen' },
  /* ---------- Meten en eenheden: significante cijfers ---------- */
  'sc-precies': { geen: 'het beeld laat het zien' }, 'sc-duizend': { geen: 'stelt alleen de vraag' },
  'sc-telwaarde': {
    snap: `<p>Vraag je af: <b>kan er een half bij?</b></p>
<ul><li>In de klas zitten 24 leerlingen. 24,3 leerlingen kan niet. Je telt ze: een <b>telwaarde</b>.</li><li>Een potlood is 17,2 cm. Het kan ook 17,24 cm zijn. Je meet het: een <b>meetwaarde</b>.</li></ul>`
  },
  'sc-twee': { geen: 'past de vorige stap toe' },
  'sc-tellen': {
    snap: `<p>Waarom tellen nullen vooraan niet mee? Je meet een pasje: 0,086 m. In centimeters is dat 8,6 cm. Het is <b>dezelfde meting</b>, maar de nullen zijn weg.</p>
<p>Ze zeggen dus niets over hoe precies je meet. Ze houden alleen de plaats van de komma vast.</p>`
  },
  'sc-keer': {
    snap: `<p>Een ketting is zo sterk als de <b>zwakste schakel</b>. Je antwoord is zo precies als je slechtste meting.</p>
<p>Meet je de lengte heel precies, maar schat je de breedte? Dan weet je de oppervlakte ook maar ongeveer. Extra cijfers in je antwoord zijn dan nep.</p>`
  },
  'sc-macht': {
    snap: `<p>Iemand schrijft: 600 g. Is dat op de gram precies, of ongeveer 600? Dat kun je niet zien. Met een macht van tien wel:</p>
<ul><li>6 · 10² g: één cijfer is zeker.</li><li>6,0 · 10² g: twee cijfers zijn zeker.</li><li>6,00 · 10² g: alle drie zijn zeker.</li></ul>`
  },
  'sc-plus': {
    snap: `<p>Zet de getallen onder elkaar. Schrijf een vraagteken waar je niets weet:</p>
<p class="uh-som">12,4? + 0,53 = 12,9?</p>
<p>Bij de honderdsten tel je een vraagteken op bij 3. Dat weet je dus niet. Je antwoord <b>stopt</b> bij de tienden: 12,9.</p>`
  },
  'sc-regels': { geen: 'samenvatting van de vorige stappen' },
  /* ---------- Meten en eenheden: percentages ---------- */
  'pc-etiket': { geen: 'stelt alleen de vraag' },
  'pc-mengsel': {
    snap: `<p>De meeste fouten ontstaan hier: het mengsel is <b>alles samen</b>, dus ook de stof zelf.</p>
<p>Je lost 20 g zout op in 180 g water. Hoe zwaar is het mengsel? Niet 180 g, maar 20 + 180 = 200 g. Staat er op een pak <i>200 g</i>, dan is dat al alles samen.</p>`
  },
  'pc-formule': {
    snap: `<p>Procent betekent: hoeveel van elke honderd. Je deelt het <b>deel</b> door het <b>geheel</b>. Het geheel is het grootste getal.</p>
<p>Controleer jezelf: een deel van een mengsel is altijd minder dan 100%. Komt er meer dan 100% uit? Dan heb je de getallen omgedraaid.</p>`,
    voorkennis: [{ naar: '../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je procenten zonder scheikunde.' }]
  },
  'pc-invullen': { geen: ZELFDE }, 'pc-volume': { geen: 'zelfde struikelpunt als bij Stof en mengsel' }, 'pc-volume-rekenen': { geen: ZELFDE },
  'pc-gegevens': {
    meer: `<p>Waarom zijn de twee percentages niet gelijk? Alcohol is <b>lichter</b> dan water. Eén milliliter alcohol weegt ongeveer 0,8 g. Eén milliliter water weegt 1,0 g.</p>
<p>Alcohol neemt dus veel ruimte in, maar weegt weinig. Daarom is het volumepercentage groter dan het massapercentage.</p>`
  },
  'pc-massa': { geen: ZELFDE },
  'pc-andersom': {
    snap: `<p>Reken eerst uit hoeveel <b>1%</b> is. Een flesje is 200 mL en bevat 12% siroop:</p>
<ol><li>1% is 200 : 100 = 2 mL.</li><li>12% is 12 × 2 = 24 mL.</li></ol>
<p>Kijk of het kan: 24 mL is een klein deel van 200 mL. Dat past bij 12%.</p>`
  },
  /* ---------- Meten en eenheden: verhoudingstabel ---------- */
  'vt-water': { geen: 'stelt de vraag en zoekt twee getallen op' },
  'vt-massas': {
    snap: `<p>Het kleine cijfer hoort bij het atoom dat er <b>vóór</b> staat. In H₂O hoort de 2 bij H, niet bij O. Staat er geen cijfer achter een atoom, dan is het er één.</p>
<p>Tel dus eerst de atomen. Vermenigvuldig pas daarna met de massa uit de tabel.</p>`
  },
  'vt-tabel': { geen: 'het beeld laat zien wat waar komt' },
  'vt-rekenen': {
    snap: `<p>Waarom ga je eerst naar <b>1</b>? Vanaf 1 kun je naar elk getal. In een pak zitten 20 koekjes. Dat is 100%.</p>
<ol><li>1 koekje is 100 : 20 = 5%.</li><li>3 koekjes is 3 × 5 = 15%.</li></ol>
<p>Wat je boven in de tabel doet, doe je onder ook.</p>`
  },
  'vt-mengsel': { geen: 'zelfde manier met andere getallen' },
  /* ---------- Meten en eenheden: concentratie ---------- */
  'cn-sterk': { geen: 'het beeld laat het verschil zien' },
  'cn-wat': {
    snap: `<p>Concentratie is iets anders dan <b>hoeveelheid</b>. Schenk een glas limonade uit een volle kan. In het glas zit veel minder siroop dan in de kan.</p>
<p>Toch smaakt het glas <b>even sterk</b>. De concentratie is dus gelijk. Het maakt niet uit hoeveel je ervan neemt.</p>`
  },
  'cn-druk': { geen: 'is zelf al de vergelijking' }, 'cn-ruimte': { geen: ZELFDE }, 'cn-lichaam': { geen: 'een toepassing; het beeld laat het zien' },
  'cn-formule': {
    snap: `<p>Weet je niet wat je door wat deelt? De <b>eenheid</b> vertelt het: g/L. De streep betekent <i>gedeeld door</i>. Dus gram gedeeld door liter.</p>
<p>Het antwoord zegt hoeveel gram er in één volle liter zit.</p>`
  },
  'cn-voorbeeld': {
    snap: `<p>Je deelt en het antwoord wordt toch <b>groter</b>. Kan dat? Ja, als je minder dan één liter hebt.</p>
<p>In een half litertje zit 3 g zout. In een hele liter past dat twee keer, dus 6 g. En 3 : 0,5 = 6 g/L. Dat klopt.</p>`
  },
  'cn-liter': {
    snap: `<p>In een liter gaan 1000 mL. Een bekertje van 200 mL is dus een klein deel van een liter: 200 : 1000 = <b>0,2 L</b>.</p>
<p>Controleer: heb je minder dan 1000 mL? Dan komt er een getal onder de 1 uit. Vijf van die bekertjes vullen samen precies een liter.</p>`
  },
  'cn-andersom': { geen: 'het voorbeeld staat al uitgewerkt in de stap' },
  'cn-verdunnen': {
    snap: `<p>Er is 4 g zout opgelost in 1 L water. De concentratie is 4 g/L. Je giet er 1 L water bij.</p>
<ul><li>Zout: nog steeds <b>4 g</b>. Er kwam alleen water bij.</li><li>Volume: nu <b>2 L</b>.</li><li>Concentratie: 4 : 2 = 2 g/L.</li></ul>`
  },
  /* ---------- Atomen en ionen: elementen en verbindingen ---------- */
  'sv-groepen': { geen: 'noemt de indeling; het verschil zelf staat bij Stoffen' },
  'sv-scheiden': { geen: 'het verschil met ontleden komt bij de volgende stap' },
  'sv-verbinding': { voorkennis: [{ naar: 'stoffenlab.html', tekst: 'Stoffen', waarom: 'Daar leer je wat een zuivere stof en wat een mengsel is.' }],
    snap: `<p>Scheiden en ontleden lijken op elkaar. Denk aan een doos met torentjes en losse blokjes.</p>
<ul><li><b>Scheiden</b> is sorteren. De torentjes blijven heel.</li><li><b>Ontleden</b> is een torentje zelf uit elkaar halen. Dan krijg je iets nieuws.</li></ul><div data-uh-anim="sv-bouwsels"></div>`
  },
  'sv-element': {
    snap: `<p>Tel de <b>soorten</b> atomen, niet het aantal. Een nieuwe hoofdletter is een nieuwe soort.</p>
<ul><li>P₄: vier atomen, maar alleen P. Eén soort, dus een element.</li><li>C₃H₈O: C, H en O. Drie soorten, dus een verbinding.</li></ul>`
  },
  'sv-symbolen': { geen: 'één duidelijke regel met voorbeelden' }, 'sv-verder': { geen: 'overzicht van wat nog komt' },
  /* ---------- Atomen en ionen: periodiek systeem ---------- */
  'ps-systeem': { geen: NOEMT },
  'ps-groepen': {
    snap: `<p>Haal je groep en periode door elkaar? Denk aan een kalender.</p>
<ul><li>Alle dinsdagen staan <b>onder elkaar</b>. Ze lijken op elkaar. Dat is een <b>groep</b>.</li><li>Een week loopt <b>van links naar rechts</b>. Dat is een <b>periode</b>.</li></ul><div data-uh-anim="ps-kalender"></div>`
  },
  'ps-metalen': { geen: NOEMT }, 'ps-eigenschappen-metaal': { geen: 'noemt drie eigenschappen; het beeld laat ze zien' },
  'ps-eigenschappen-niet-metaal': {
    meer: `<p>Er is één bekende uitzondering, en die zit in je etui. De stift van een potlood is van <b>grafiet</b>. Dat is koolstof, een niet-metaal. Toch geleidt grafiet stroom.</p>
<p>In grafiet liggen de atomen in laagjes. Tussen die laagjes kunnen elektronen bewegen, bijna zoals in een metaal.</p>`
  },
  'ps-edelgassen': { geen: 'benoemt twee groepen; het beeld wijst ze aan' },
  'ps-tweeatomig': {
    snap: `<p>Zeven formules onthouden is lastig. Een zin helpt. De eerste letters zijn de symbolen:</p>
<p><b>Cl</b>ara <b>F</b>ietst <b>N</b>ooit <b>I</b>n <b>H</b>aar <b>O</b>ude <b>Br</b>oek.</p>
<p>Achter elk symbool hoort een kleine 2: Cl₂, F₂, N₂, I₂, H₂, O₂ en Br₂.</p>`,
    meer: `<p>Zuurstof kan ook anders. Hoog in de lucht zit <b>ozon</b>: O₃, een molecuul van drie zuurstofatomen. Dat is een andere stof dan de zuurstof die je inademt. Ozon houdt daar schadelijke straling van de zon tegen.</p>`
  },
  /* ---------- Atomen en ionen: atoommodel ---------- */
  'at-kern': { geen: NOEMT }, 'at-wolk': { geen: 'één duidelijke regel; het tellen van ladingen komt terug bij Ionen' },
  'at-leeg': {
    snap: `<p>100 000 keer zo groot: hoeveel is dat? Maak in gedachten de kern zo groot als een <b>knikker</b> van 1 cm. Dan is het hele atoom <b>1 kilometer</b> breed.</p>
<p>Reken maar na: 100 000 × 1 cm = 1 km.</p><div data-uh-anim="at-zoom"></div>`
  },
  'at-massa': { geen: 'de tabel zet de deeltjes al naast elkaar' },
  'at-massagetal': {
    snap: `<p>Er zijn twee getallen. Neem een atoom met 40 protonen en 50 neutronen.</p>
<ul><li><b>Atoomnummer</b>: alleen de protonen. Dus 40.</li><li><b>Massagetal</b>: alles in de kern. Dus 40 + 50 = 90.</li></ul>
<p>De 40 elektronen tel je bij geen van beide mee. Ze wegen bijna niets.</p>`
  },
  'at-neutronen': {
    snap: `<p>Het is dezelfde som als deze: in een klas zitten 28 leerlingen. 13 zijn jongens. Hoeveel meisjes zijn er? 28 − 13 = 15.</p>
<p>Het massagetal is de hele klas. Het atoomnummer is het aantal protonen. Wat overblijft, zijn de neutronen.</p>`,
    voorkennis: [{ stap: 'at-massagetal', tekst: 'Het massagetal', waarom: 'Daar zie je wat je bij elkaar optelt.' }]
  },
  'at-atoommassa': {
    snap: `<p>Denk aan een doos eieren. Er zitten er 12 in: dat is een <b>aantal</b>. De doos weegt 700 gram: dat is een <b>massa</b>.</p>
<p>Zo is het ook bij een atoom. Het massagetal telt de deeltjes. De atoommassa zegt hoe zwaar ze samen zijn, in u.</p>`
  },
  'at-ringen': {
    snap: `<p>De ringen vullen zich als een zaal met stoelen. Iedereen gaat zo ver mogelijk <b>vooraan</b> zitten. Op de eerste rij staan maar 2 stoelen, op de rijen erna 8.</p>
<p>Pas als een rij vol is, begint de volgende.</p><div data-uh-anim="at-theater"></div>`
  },
  'at-argon': { geen: ZELFDE }, 'at-vol': { geen: 'één duidelijke regel; bij Ionen zie je wat ermee gebeurt' },
  'at-3d': {
    meer: `<p>Elektronen draaien niet echt in <b>rondjes</b>, zoals planeten om de zon. Je kunt nooit precies zeggen waar een elektron is. Je kunt alleen zeggen waar je het de meeste kans hebt om het te vinden.</p>
<p>Daarom teken je soms ringen en soms een wolk. De ringen zijn handig om te tellen. De wolk lijkt meer op het echte atoom.</p>`
  },
  /* ---------- Atomen en ionen: isotopen ---------- */
  'iso-wat': {
    snap: `<p>Zet twee dezelfde fietsen naast elkaar. Aan één fiets hangt een volle tas. Het is nog steeds dezelfde <b>soort</b> fiets. Hij is alleen zwaarder.</p>
<p>Die tas is als de extra neutronen. Het aantal protonen bepaalt welk element het is. Neutronen veranderen alleen de massa.</p>`
  },
  'iso-notatie': {
    snap: `<p>Weet je niet welk getal boven hoort? Boven tel je <b>protonen en neutronen</b> samen. Onder tel je <b>alleen protonen</b>.</p>
<p>Het bovenste getal is dus nooit kleiner dan het onderste. Staat het kleinste getal boven? Dan heb je ze omgedraaid.</p>`
  },
  'iso-neutronen': { geen: 'zelfde som als bij het atoommodel' },
  'iso-chemie': {
    meer: `<p>Hiermee kun je de leeftijd van een mummie meten. Planten nemen een heel klein beetje <b>koolstof-14</b> op, net zo makkelijk als gewone koolstof. Via het eten komt het ook in mensen.</p>
<p>Na de dood komt er niets meer bij. Koolstof-14 valt langzaam uit elkaar: na ongeveer 5700 jaar is de helft weg. Hoe minder er over is, hoe ouder de mummie.</p>`
  },
  'iso-ander-element': { geen: 'de stap legt zelf het verschil uit' },
  /* ---------- Atomen en ionen: gemiddelde atoommassa (havo/vwo) ---------- */
  'gam-isotopenmassa': {
    meer: `<p>Waar is die massa gebleven? Los van elkaar wegen 17 protonen, 18 neutronen en 17 elektronen samen ongeveer 35,29 u. Een atoom chloor-35 weegt 34,97 u. Dat is bijna 1% minder.</p>
<p>Toen de kern ontstond, kwam er energie vrij. Volgens E = m · c² hoort daar massa bij. Dit heet het <b>massadefect</b>. Kerncentrales en de zon gebruiken dit verschil.</p>`
  },
  'gam-mengsel': { geen: 'het spectrum in beeld laat het zien' },
  'gam-gewogen': {
    snap: `<p>Je doet dit ook met je cijfers. Je haalt drie keer een 8 en één keer een 4. Je gemiddelde is dan niet 6, het midden van 8 en 4.</p>
<p class="uh-som">0,75 × 8 + 0,25 × 4 = 7</p><p>De 8 komt vaker voor en trekt het gemiddelde naar zich toe.</p><div data-uh-anim="gam-wip"></div>`
  },
  'gam-piek': { geen: ZELFDE },
  'gam-terug': {
    snap: `<p>Kijk <b>hoe ver</b> het gemiddelde van de lichtste isotoop af ligt. Verzonnen element: isotopen van 20,0 u en 22,0 u, gemiddeld 20,5 u.</p>
<ol><li>Tussen de isotopen zit 2,0 u.</li><li>Het gemiddelde ligt 0,5 u boven de lichtste.</li><li>0,5 : 2,0 = 0,25. Dus 25% is de zware en 75% de lichte isotoop.</li></ol>`,
    voorkennis: [{ stap: 'gam-gewogen', tekst: 'Een gewogen gemiddelde', waarom: 'Daar reken je dezelfde som de andere kant op.' }]
  },
  /* ---------- Atomen en ionen: ionen ---------- */
  'io-elektronen': { geen: 'het beeld laat het zien; het tellen komt bij de volgende stap' },
  'io-positief': {
    snap: `<p>Er gaat iets <b>weg</b>, en toch wordt het <b>plus</b>. Hoe kan dat? Een elektron is negatief. Haal je min weg, dan blijft er plus over.</p>
<p>Streep in gedachten elke plus weg tegen een min. Wat overblijft, is de lading.</p><div data-uh-anim="io-fiches"></div>`
  },
  'io-negatief': { geen: 'zelfde telling als de vorige stap, de andere kant op' },
  'io-groep': {
    snap: `<p>Je hoeft de ladingen niet los te leren. Een atoom wil een volle buitenste ring en kiest de <b>kortste weg</b>: een paar elektronen weg, of een paar erbij tot 8.</p>
<p>De groep vertelt hoeveel elektronen er in de buitenste ring zitten.</p><div data-uh-anim="io-trap"></div>`,
    voorkennis: [{ stap: 'at-vol', tekst: 'De buitenste ring wil vol', waarom: 'Daar lees je waarom 8 zo belangrijk is.' }]
  },
  'io-romeins': {
    snap: `<p>Het Romeinse cijfer zegt <b>niet</b> hoeveel ionen er zijn. Het zegt welke <b>lading</b> één ion heeft.</p>
<p>Neem kobalt(III). Dat is één kobaltion met lading 3+: Co³⁺. Het zijn dus geen drie kobaltionen.</p>`
  },
  'io-samengesteld': {
    snap: `<p>Kijk goed waar een cijfer staat. Een klein cijfer <b>onder</b> telt atomen. Het cijfer <b>rechtsboven</b> is de lading.</p>
<p>Die lading hoort bij het hele groepje. Het is als de punten van een voetbalteam. Die zijn van het team, niet van één speler.</p>`
  },
  'io-zout': { geen: 'het beeld laat het elektron overspringen' },
  /* ---------- Atomen en ionen: soorten stoffen ---------- */
  'sz-drie': { geen: NOEMT }, 'sz-kleuren': { geen: EEN },
  'sz-zout': {
    snap: `<p>Waarom is NH₄Cl een zout? Er zit geen metaal in. Het groepje NH₄ heeft samen een <b>pluslading</b>: NH₄⁺. Het neemt de plaats in van een metaalion.</p>
<p>Zoek dus niet alleen naar een metaal. Begint de formule met NH₄, dan is het ook een zout.</p>`,
    voorkennis: [{ stap: 'io-samengesteld', tekst: 'Samengestelde ionen', waarom: 'Daar zie je welke groepjes samen een lading hebben.' }]
  },
  'sz-moleculair': { geen: EEN }, 'sz-metaal': { geen: EEN }, 'sz-vrije-elektronen': { geen: 'het 3D-beeld laat de vrije elektronen zien' },
  'sz-delen': {
    snap: `<p>Hoe kan één elektron voor <b>twee</b> atomen meetellen? Denk aan twee huisgenoten met samen één televisie. Vraag je het aan de een, dan zegt hij: <i>ik heb een tv</i>. De ander zegt dat ook.</p>
<p>Er is maar één tv, maar allebei hebben ze er wat aan. Zo telt een gedeeld paar bij beide atomen mee.</p>`
  },
  'sz-water-chloor': { geen: ZELFDE }, 'sz-moleculen-3d': { geen: 'het 3D-beeld laat het zien' }, 'sz-geven': { geen: 'zelfde overgang als bij Ionen; het beeld laat het zien' }, 'sz-twee-elektronen': { geen: ZELFDE },
  'sz-rooster': {
    meer: `<p>Een lepel kun je buigen. Een korrel zout <b>breekt</b>. Toch zitten in allebei de deeltjes stevig vast.</p>
<p>In een metaal kunnen de lagen langs elkaar schuiven; de vrije elektronen houden alles bij elkaar. Schuift een laag in een zout één plek op, dan komt plus naast plus. Die duwen elkaar weg.</p><div data-uh-anim="sz-barst"></div>`
  },
  'sz-verschil': { geen: 'overzicht in een tabel' }, 'sz-naam': { geen: 'verwijst naar Formules en namen; daar staat de uitleg' },
  /* ---------- Materiaaleigenschappen: cohesie en adhesie ---------- */
  'co-aantrekken': { geen: 'twee begrippen met een ezelsbruggetje; de voorbeelden volgen' },
  'co-druppels': {
    meer: `<p>Leg een paperclip heel voorzichtig <b>plat</b> op water. Hij blijft liggen, terwijl metaal zou moeten zinken.</p>
<p>De watermoleculen aan het oppervlak trekken elkaar aan. Samen vormen ze een soort strak vel. De paperclip maakt er een kuiltje in, maar komt er niet doorheen. Met een druppel afwasmiddel zinkt hij meteen.</p>
<div data-uh-anim="ma-paperclip"></div>`
  },
  'co-hol': {
    snap: `<p>Zie het als <b>touwtrekken</b> om de watermoleculen aan de rand. Aan de ene kant trekt het glas. Aan de andere kant trekt de rest van het water.</p>
<p>Wint de wand, dan kruipt de rand omhoog. Winnen de eigen moleculen, dan trekt de vloeistof zich juist terug.</p>
<div data-uh-anim="ma-touwtrekken"></div>`
  },
  'co-kwik': { geen: 'het tegendeel van de vorige stap; het beeld laat het zien' },
  'co-capillair': {
    snap: `<p>Water dat vanzelf omhoog gaat, lijkt vreemd. Er zijn twee helpers. Het <b>glas</b> trekt de voorste moleculen omhoog. Die laten hun <b>buren</b> niet los.</p>
<p>In een dun buisje zit weinig water. Er hoeft dus minder gewicht mee omhoog.</p><div data-uh-anim="co-keten"></div>`,
    meer: `<p>Een hoge boom redt het hier niet mee. In zijn dunne vaten komt het water zo nog geen <b>meter</b> hoog. De top zit soms op 30 meter.</p>
<p>De bladeren doen de rest. Daar verdampt water. Door de cohesie trekt elk molecuul dat verdwijnt het volgende omhoog. Zo hangt er één lange draad water van de wortel tot het blad.</p>
<div data-uh-anim="ma-boom"></div>`
  },
  /* ---------- Materiaaleigenschappen: rek (havo/vwo) ---------- */
  'rek-verlenging': { geen: 'één aftreksom' },
  'rek-relatief': { voorkennis: [{ naar: '../rekenen/procenten.html', tekst: 'Procenten', waarom: 'De relatieve rek is een deel van de beginlengte. Daar oefen je met deel en geheel.' }],
    snap: `<p>Waarom deel je door de beginlengte? Twee elastieken worden allebei 10 cm langer.</p>
<ul><li>Het ene was 20 cm: 10 / 20 = 0,50. Dat is flink uitgerekt.</li><li>Het andere was 200 cm: 10 / 200 = 0,050. Dat merk je amper.</li></ul>
<p>Met de rek kun je ze eerlijk vergelijken.</p>
<div data-uh-anim="ma-rek"></div>`
  },
  'rek-procent': { geen: EEN },
  'rek-andersom': {
    snap: `<p>Het gaat vaak mis bij kleine percentages. Procent betekent <b>gedeeld door 100</b>, ook als het getal al kleiner is dan 1.</p>
<ul><li>3% = 3 / 100 = 0,03</li><li>0,3% = 0,3 / 100 = 0,003</li></ul>
<p>Vul in de formule altijd dit decimale getal in, nooit het percentage.</p>
<div data-uh-anim="ma-procent"></div>`
  },
  /* ---------- Materiaaleigenschappen: spanning (havo/vwo) ---------- */
  'spa-draad': { geen: 'stelt de vraag en noemt de gegevens' }, 'spa-kracht': { geen: EEN },
  'spa-doorsnede': { voorkennis: [{ naar: '../rekenen/cirkel.html', tekst: 'Cirkel', waarom: 'Daar oefen je de oppervlakte van een cirkel.' }],
    snap: `<p>Doe het in een vaste volgorde. Voorbeeld: d = 4,0 mm.</p>
<ol><li>Halveer: r = 2,0 mm.</li><li>Reken om naar meter: r = 2,0·10⁻³ m.</li><li>Kwadrateer en doe × π: A = π · (2,0·10⁻³)² = 1,3·10⁻⁵ m².</li></ol>
<p>Reken je pas na het kwadraat om, dan moet je delen door 1000², niet door 1000.</p>
<div data-uh-anim="ma-doorsnede"></div>`
  },
  'spa-spanning': { voorkennis: [{ naar: 'druk.html', tekst: 'Druk', waarom: 'Ook daar deel je een kracht door een oppervlakte.' }],
    snap: `<p>De kracht zegt niet genoeg. Het gaat erom hoeveel materiaal die kracht moet <b>dragen</b>. Zie een draad als een bundel dunne touwtjes. Een dikke draad heeft er veel. Dan krijgt elk touwtje maar een klein deel.</p><div data-uh-anim="spa-touwtjes"></div>`
  },
  'spa-breekt': { geen: 'vergelijkt alleen twee getallen' },
  /* ---------- Materiaaleigenschappen: elasticiteitsmodulus (havo/vwo) ---------- */
  'emod-wat': {
    snap: `<p>Stijf is niet hetzelfde als <b>sterk</b>.</p>
<ul><li><b>Stijf</b> (grote E): het rekt bijna niet uit.</li><li><b>Sterk</b> (grote treksterkte): het breekt niet snel.</li></ul>
<p>Een elastiek is niet stijf: E is klein. Glas is wel stijf, maar het breekt snel. E vertelt je dus niets over breken.</p>
<div data-uh-anim="ma-stijf"></div>`
  },
  'emod-draad': { geen: 'stelt de vraag en noemt de gegevens' },
  'emod-rek': {
    snap: `<p>Twijfel je bij het ombouwen? Probeer het eerst met <b>makkelijke getallen</b>. Neem 3 = 12 / 4. Dan geldt ook 4 = 12 / 3.</p>
<p>De 3 en de 4 wisselen van plaats. De 12 blijft boven staan. Bij E = σ / ε gaat het precies zo: E en ε wisselen, σ blijft boven.</p>
<div data-uh-anim="ma-driehoek"></div>`
  },
  'emod-verlenging': { geen: 'zelfde formule als bij Rek' }, 'emod-welk-metaal': { geen: 'één keer invullen en opzoeken' }
};
})();

/* Vervolg bij de laatste uitlegstap van dit lab. */
window.HULP_VERVOLG = Object.assign(window.HULP_VERVOLG || {}, { materialenlab: [
  { naar: 'constructielab/index.html', tekst: 'Bruggen en constructies', waarom: 'Daar zie je welke delen van een brug trek en druk te verduren krijgen.' },
  { naar: '../scheikunde/materialen/index.html', tekst: 'Materialen', waarom: 'Voor havo en vwo: daar verklaar je de eigenschappen van een materiaal uit de bouw.' }
] });
window.HULP_VERVOLG = Object.assign(window.HULP_VERVOLG || {}, {
  stoffenlab: [
    { naar: 'scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar haal je de stoffen in een mengsel weer uit elkaar.' },
    { naar: 'deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar kijk je waar een stof uit bestaat.' }
  ],
  scheidingslab: [
    { naar: 'koolstof/index.html', tekst: 'Aardolie en kunststoffen', waarom: 'Daar scheid je aardolie in een destillatiekolom.' },
    { naar: 'analyse/index.html', tekst: 'Analysetechnieken', waarom: 'Voor havo en vwo: daar zoek je uit welke stof het is en hoeveel het is.' }
  ],
  meetlab: [
    { naar: 'massalab.html', tekst: 'Massa en massapercentage', waarom: 'Daar reken je met de massa van stoffen.' },
    { naar: '../natuurkunde/rekenen-met-formules/index.html', tekst: 'Rekenen met formules', waarom: 'Daar gebruik je grootheden en eenheden in een formule.' }
  ],
  deeltjeslab: [
    { naar: 'formulelab.html', tekst: 'Formules en namen', waarom: 'Daar maak je formules van zouten en moleculaire stoffen.' },
    { naar: '../natuurkunde/radioactief-verval/index.html', tekst: 'Radioactief verval', waarom: 'Daar zie je wat er gebeurt als een atoomkern niet stabiel is.' },
    { naar: 'periodiek-systeem/index.html', tekst: 'Periodiek systeem: ontstaan en grenzen', waarom: 'Voor havo en vwo: daar zie je waarom elk element op zijn plek staat.' }
  ]
});
