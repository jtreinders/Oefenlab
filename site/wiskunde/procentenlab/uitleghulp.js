/* Procenten — hulpteksten bij de uitlegstappen (uitrol #2276, regels in LABSTIJL.md §7a), met acht animaties.
   Sleutel = de vaste stap-ID uit VOORBEELDEN in index.html; de ID's kaart-… horen bij de vaste blokken eronder.
   `geen` = waarom een stap geen knop heeft. Gewoon script: zet window.HULP_PROCENTEN. De knoppen komen uit gedeeld/uitleghulp.js,
   de tekenhulp uit wiskunde/uitlegbeeld.js. Getest in bronnen/tests/uitleghulp-ronde-12.test.mjs */
(function () {
  const { maak, zet, T, L, V, R, C, lijnpad, boog, pijl, mens, rij, nl, klem, BRUIN, VAK, INKT } = window.WisBeeld;
  const ROOD = '#c2410c', D = window.PROCENTENHULP = {};

  /* € 1 erbij bij een broodje van € 2 en bij een fiets van € 200. */
  D.euro = [[2, 1], [200, 1]];
  zet('pr-euro', maak({ naam: 'Een broodje en een fiets worden allebei 1 euro duurder', hoog: 200, scenes: [
    ['Een broodje van € 2 en een fiets van € 200. Allebei worden ze € 1 duurder.', { a: 0, p: 0 }],
    ['Bij het broodje komt er de helft bij. Dat merk je! Bij de fiets zie je het haast niet.', { a: 1 }],
    ['Het verschil is even groot, maar je begon anders. Daarom deel je door OUD: 1 : 2 = 50% en 1 : 200 = 0,5%.', { p: 1 }]],
  teken: s => [['broodje', 36, '€ 2', '€ 3', .5, '+ 50%'], ['fiets', 116, '€ 200', '€ 201', .005, '+ 0,5%']].map(([n, y, oud, nieuw, d, p]) => T(66, y + 26, n, { a: 'end', m: 15 }) + R(76, y, 140, 38, { k: 'licht' }) + (s.a > .01 ? R(216, y, Math.max(1.5, 140 * d * s.a), 38, { k: 2, d: d < .1 ? 1 : 2 }) : '') + T(146, y + 25, s.a > .9 ? nieuw : oud, { m: 17 }) + (s.p > .5 ? T(326, y + 25, p, { m: 16, k: ROOD }) : '')).join('') }));

  /* Honderd hokjes: 4 erbij is × 1,04 en 40 erbij is × 1,4. */
  zet('pr-honderd', maak({ naam: 'Bij een vierkant van honderd hokjes komen eerst 4 en dan 40 hokjes', hoog: 218, scenes: [
    ['OUD is 100%. Zie het als 100 hokjes.', { n: 0 }],
    ['4% erbij: 4 hokjes erbij. Je hebt 104 van de 100. Dat is 104 : 100 = 1,04.', { n: 4 }],
    ['Voor × 1,4 heb je 40 hokjes erbij nodig. Dat is 40%, tien keer zo veel.', { n: 40 }]],
  teken: (s, i) => rij(100, k => R(24 + 16 * Math.floor(k / 10), 20 + 16 * (k % 10), 16, 16, { k: 1, d: 1 })) + rij(40, k => s.n > k + .5 ? R(190 + 16 * Math.floor(k / 10), 20 + 16 * (k % 10), 16, 16, { k: 2, d: 1 }) : '') + T(104, 204, '100%', { m: 16 }) + (i ? T(222, 204, `+ ${Math.round(s.n)}%`, { m: 16, k: ROOD }) + (s.n > 3.9 && s.n < 4.1 ? T(306, 106, '× 1,04', { m: 20, k: VAK }) : s.n > 39.9 ? T(306, 106, '× 1,4', { m: 20, k: VAK }) : '') : '') }));

  /* Een reep van tien stukken: 3 op, 7 over. */
  zet('pr-reep', maak({ naam: 'Van een reep met tien stukken worden er drie opgegeten', hoog: 176, scenes: [
    ['Een reep van 10 stukken. Elk stuk is 10%.', { v: 0 }],
    ['30% eraf: 3 stukken op.', { v: 3 }],
    ['De factor zegt wat je overhoudt, niet wat eraf gaat: 7 van de 10 stukken is × 0,7.', { v: 3 }]],
  teken: (s, i) => rij(10, k => { const w = klem(s.v - (9 - k)); return R(30 + 30 * k, 60, 30, 48, { k: '#fff', d: 1.4, s: 1 }) + (w < .99 ? R(30 + 30 * k, 60 - 50 * w, 30, 48, { k: '#a9744f', o: 1 - w }) : ''); }) + (s.v > 2.9 ? T(285, 90, 'op', { m: 15 }) + T(135, 36, i === 2 ? 'over: 70% → × 0,7' : 'over: 70%', { m: 17, k: VAK }) + L(32, 124, 238, 124, { k: VAK, d: 4 }) + L(242, 124, 328, 124, { k: ROOD, d: 4 }) + T(135, 148, '7 stukken', { m: 15, k: VAK }) + T(285, 148, '3 stukken', { m: 15, k: ROOD }) : T(180, 36, '100%', { m: 17, k: VAK })) }));

  /* 50 + 20% = 60, maar 60 − 20% = 48. */
  D.terug = { oud: 50, p: .2 };
  zet('pr-terug', maak({ naam: 'Een prijs van 50 euro gaat 20 procent omhoog en daarna 20 procent omlaag', hoog: 216, scenes: [
    ['OUD is € 50. Er komt 20% bij. 20% van 50 is 10, dus NIEUW is € 60.', { a: 1, b: 0 }],
    ['Nu haal je er 20% van 60 af. Dat is geen 10 maar 12, want 60 is groter dan 50.', { b: 1 }],
    ['Je komt op € 48 uit en niet op € 50. Delen klopt wel: 60 : 1,2 = 50.', { b: 1 }]],
  teken: (s, i) => { const m = 4, x = 92; return T(82, 47, 'OUD', { a: 'end', m: 15 }) + R(x, 24, 50 * m, 34, { k: 'licht' }) + T(x + 100, 47, '€ 50') + T(82, 105, 'NIEUW', { a: 'end', m: 15 }) + R(x, 82, 50 * m, 34, { k: 'licht' }) + R(x + 200, 82, 40, 34, { k: 2 }) + T(x + 100, 105, '€ 60') + T(x + 220, 74, '+ 10', { m: 15, k: BRUIN }) + L(x + 200, 16, x + 200, 188, { k: BRUIN, d: 1.5, s: 1 }) + (i ? T(82, 163, '− 20%', { a: 'end', m: 15 }) + R(x, 140, (60 - 12 * s.b) * m, 34, { k: 1 }) + (s.b > .9 ? R(x + 192, 140, 48, 34, { k: '#fff', s: 1 }) + T(x + 96, 163, '€ 48') + T(x + 220, 194, '− 12', { m: 15, k: ROOD }) : '') : ''); } }));

  /* Een plant: 10 cm op dag 2 en 22 cm op dag 6. Elke dag 3 cm. Dag 5: 19 cm. */
  D.plant = { dag: [2, 6], cm: [10, 22], op: d => 10 + 3 * (d - 2) };
  zet('pr-plant', maak({ naam: 'Een plant groeit tussen dag 2 en dag 6 elke dag evenveel', hoog: 236, scenes: [
    ['Een plant is 10 cm op dag 2 en 22 cm op dag 6. Hoe hoog was hij op dag 5? Dat heb je niet gemeten.', { t: 2, z: 0 }],
    ['In 4 dagen kwam er 22 − 10 = 12 cm bij. Doe alsof hij elke dag evenveel groeide: 12 : 4 = 3 cm per dag.', { z: 1 }],
    ['Dag 5 is 3 dagen na dag 2. Dus 10 + 3 × 3 = 19 cm.', { t: 5 }]],
  teken: (s, i) => { const x = d => 40 + 46 * d, y = c => 200 - 7 * c, pl = (d, c, k) => L(x(d), 200, x(d), y(c), { k: '#3f8f3a', d: 5 }) + rij(Math.floor(c / 5), n => `<ellipse cx="${x(d) + (n % 2 ? 8 : -8)}" cy="${y(5 * n + 4)}" rx="8" ry="4" fill="#7cc36f" stroke="#2f6b2b"/>`) + C(x(d), y(c), 5, { k });
    return L(24, 200, 346, 200) + rij(5, k => T(x(k + 2), 222, `dag ${k + 2}`, { m: 14 })) + pl(2, 10, 1) + pl(6, 22, 1) + T(x(2) - 10, y(10) - 12, '10 cm', { m: 15 }) + T(x(6) - 4, y(22) - 12, '22 cm', { m: 15 }) + (i ? lijnpad(Array.from({ length: 5 }, (_, k) => [[x(2 + k), y(D.plant.op(2 + k))], ...(k < 4 ? [[x(3 + k), y(D.plant.op(2 + k))]] : [])]).flat(), { k: BRUIN, d: 2, o: s.z }) + (i === 1 ? T(x(4) + 6, y(13) + 20, 'steeds + 3', { m: 15, k: BRUIN, o: s.z, a: 'start' }) : '') : '') + (s.t > 2.02 ? pl(s.t, D.plant.op(s.t), 2) : '') + (s.t > 4.98 ? T(x(5) - 6, y(19) - 14, '19 cm', { m: 16, k: ROOD, a: 'end' }) : T(x(5), 190, '?', { m: 20, k: ROOD })); } }));

  /* Een baby groeit in het eerste jaar 25 cm. Doortrekken tot 18 jaar geeft 5 m. */
  D.baby = { nul: 50, een: 75, op: j => 50 + 25 * j };
  zet('pr-baby', maak({ naam: 'De lijn van een groeiende baby wordt doorgetrokken tot 18 jaar', hoog: 240, scenes: [
    ['Een baby is 50 cm bij de geboorte. Na 1 jaar is hij 75 cm: 25 cm erbij.', { j: 1, e: 0 }],
    ['Trek die lijn door tot 18 jaar. Je schat 50 + 18 × 25 = 500 cm. Dat is 5 meter!', { j: 18 }],
    ['In het echt word je steeds langzamer langer, tot ongeveer 180 cm. Doortrekken is dus een gok.', { e: 1 }]],
  teken: s => { const x = j => 56 + 15 * j, y = c => 206 - .36 * c, echt = j => 50 + 130 * (1 - Math.exp(-j / 4.7)) / (1 - Math.exp(-18 / 4.7));
    return L(50, 206, 346, 206) + L(56, 212, 56, 16) + [100, 300, 500].map(c => L(52, y(c), 60, y(c)) + T(46, y(c) + 5, `${c / 100} m`, { m: 14, a: 'end' })).join('') + [0, 6, 12, 18].map(j => T(x(j), 228, `${j} jaar`, { m: 14 })).join('') + L(x(0), y(50), x(s.j), y(D.baby.op(s.j)), { k: ROOD, d: 4, s: s.j > 1.5 }) + C(x(0), y(50), 5, { k: 1 }) + C(x(1), y(75), 5, { k: 1 }) + (s.j > 17.9 ? C(x(18), y(500), 7, { k: 2 }) + T(x(18) - 14, y(500) + 5, '5 m?', { m: 17, k: ROOD, a: 'end' }) : '') + (s.e > .01 ? lijnpad(Array.from({ length: 37 }, (_, k) => k / 2).filter(j => j <= 18 * s.e).map(j => [x(j), y(echt(j))]), { k: VAK, d: 4 }) + (s.e > .95 ? T(x(18), y(180) - 12, 'echt', { m: 16, k: VAK, a: 'end' }) : '') : ''); } }));

  /* Van 10 naar 15 mensen op de 100: 5 procentpunt, maar 50% meer. */
  D.punt = [10, 15];
  zet('pr-punt', maak({ naam: 'In een groep van honderd mensen gaan niet 10 maar 15 mensen met de fiets', hoog: 236, scenes: [
    ['100 mensen. Vorig jaar kwamen er 10 met de fiets (blauw). Dat is 10%.', { n: 10, f: 1 }],
    ['Nu zijn het er 15. Van de hele groep zijn dat er 5 op de 100 meer: 5 procentpunt.', { n: 15 }],
    ['Kijk alleen naar de fietsers. Het waren er 10, er komen er 5 bij. Dat is de helft erbij: 50%.', { f: .15 }]],
  teken: (s, i) => rij(100, k => { const v = k < 10 ? 1 : s.n > k + .5 ? 2 : 0; return C(38 + 20 * (k % 10), 200 - 20 * Math.floor(k / 10), 7.5, { k: v, d: 1.5, o: v ? 1 : s.f }); }) + T(290, 70, i ? '10 + 5' : '10', { m: 22, k: VAK }) + T(290, 104, i === 0 ? '10%' : i === 1 ? '5 procent-' : '5 : 10', { m: 17, k: ROOD }) + (i === 1 ? T(290, 124, 'punt', { m: 17, k: ROOD }) : i === 2 ? T(290, 126, '= 50%', { m: 17, k: ROOD }) : '') }));

  /* 35 snoepjes verdelen in de verhouding 3 : 4. Elke ronde 7. */
  D.snoep = { n: 35, v: [3, 4], rondes: 35 / 7 };
  zet('pr-snoep', maak({ naam: 'Vijfendertig snoepjes worden in rondes verdeeld: steeds drie links en vier rechts', hoog: 232, scenes: [
    ['35 snoepjes verdelen in de verhouding 3 : 4. Elke ronde krijgt Sam er 3 en Noor er 4.', { r: 0 }],
    ['Eén ronde kost 3 + 4 = 7 snoepjes.', { r: 1 }],
    ['35 : 7 = 5 rondes. Sam heeft 5 × 3 = 15 en Noor 5 × 4 = 20 snoepjes.', { r: 5 }]],
  teken: s => { let o = T(84, 22, 'Sam', { m: 16 }) + T(276, 22, 'Noor', { m: 16 }); for (let k = 0; k < 35; k++) { const r = Math.floor(k / 7), p = k % 7, u = klem(s.r - r), a = [180 + ((k * 37) % 9 - 4) * 5, 196 + ((k * 23) % 7 - 3) * 5], b = p < 3 ? [58 + 26 * p, 46 + 25 * r] : [237 + 26 * (p - 3), 46 + 25 * r]; o += C(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 8, { k: p < 3 ? 1 : 2, d: 1.6 }); } const n = Math.floor(s.r + .01); return o + T(84, 190, 3 * n, { m: 20, k: VAK }) + T(276, 190, 4 * n, { m: 20, k: BRUIN }); } }));

  window.HULP_PROCENTEN = {
    'oud-100': { geen: 'spreekt af wat OUD en NIEUW heten' },
    'verschil': { geen: 'één aftreksom; het beeld toont het verschil' },
    'delen-oud': {
      snap: `<p>Waarom door <b>OUD</b>? Omdat het uitmaakt waar je begon. € 1 erbij is soms veel en soms bijna niets.</p><div data-uh-anim="pr-euro"></div><p>Vraag je dus steeds af: waar begon het mee?</p>` },
    'maal-100': { geen: 'maakt van het kommagetal een percentage en zet de som op één regel' },
    'afname': { geen: 'zelfde som als bij een toename; het minteken staat uitgelegd' },
    'naar-factor': {
      snap: `<p>Bij een klein percentage gaat het vaak mis. 4% erbij is niet × 1,4 maar × <b>1,04</b>. Kijk naar honderd hokjes.</p><div data-uh-anim="pr-honderd"></div><p>Twijfel je? Tel eerst op bij 100 en deel dan door 100.</p>`,
      voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je van procent naar kommagetal.' }] },
    'nieuw': { geen: 'gebruikt de factor in één keersom' },
    'factor-afname': {
      snap: `<p>Gaat er 30% af? Dan is de factor <b>niet</b> 0,3. Vraag je af: hoeveel houd ik over?</p><div data-uh-anim="pr-reep"></div><p>Reken bij korting dus eerst uit hoeveel procent je nog betaalt.</p>` },
    'terug-oud': {
      snap: `<p>20% erbij en daarna 20% eraf: ben je dan terug bij het begin? Nee! De tweede 20% is van een <b>ander</b> bedrag.</p><div data-uh-anim="pr-terug"></div><p>Wil je terug naar OUD, deel dan door de factor.</p>` },
    'twee-veranderingen': { geen: 'het beeld toont beide factoren; dat het tweede percentage bij een ander bedrag hoort, staat in de hulp bij de vorige stap' },
    'tabel': { geen: 'stelt alleen de vraag' },
    'waarnemingen': { geen: 'de hulp staat bij de volgende stap, waar je de schatting uitrekent' },
    'interpoleren': {
      snap: `<p>Je doet alsof het <b>elke stap evenveel</b> groeit. Dan kun je tellen hoeveel er per stap bij komt. Neem een plant.</p><div data-uh-anim="pr-plant"></div><p>Het blijft een schatting: je hebt op die dag niet gemeten.</p>` },
    'extrapoleren': { geen: 'zelfde rekenwijze als interpoleren; waar het misgaat, staat bij de volgende stap' },
    'voorzichtig': {
      meer: `<p>Hoe gek kan het worden als je een lijn blijft <b>doortrekken</b>? Kijk naar een baby die groeit.</p><div data-uh-anim="pr-baby"></div><p>Vlak bij je metingen gaat het vaak goed. Ver erbuiten niet.</p>` },
    'kaart-procentpunt': {
      snap: `<p>Twee antwoorden op bijna dezelfde vraag. Kijk je naar de <b>hele groep</b>? Dan tel je procentpunten. Kijk je naar <b>waar je begon</b>? Dan reken je in procenten.</p><div data-uh-anim="pr-punt"></div>` },
    'kaart-verhouding': {
      snap: `<p>Bij 3 : 4 deel je niet door 3 of door 4. Je deelt in <b>rondes</b>. Tel dus eerst hoeveel er in één ronde weggaat.</p><div data-uh-anim="pr-snoep"></div>` },
    vervolg: [
      { naar: '../statistieklab.html', tekst: 'Statistiek', waarom: 'Daar lees en teken je diagrammen, ook met procenten.' },
      { naar: '../groeilab.html', tekst: 'Groei', waarom: 'Daar gebruik je de factor steeds opnieuw, jaar na jaar. Dit is stof voor havo en vwo.' }]
  };
})();
