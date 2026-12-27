/* Procentenlab – rekenkern: opgaven maken en antwoorden nakijken.
   Geen DOM. Werkt in de browser (window.ProcentenKern) en in Node (tests in bronnen/procentenlab/). */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.ProcentenKern = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

/* ---------- toeval (met vaste start voor tests) ---------- */
function maakRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const kies = (r, lijst) => lijst[int(r, 0, lijst.length - 1)];
const een = (r, a, b) => int(r, Math.round(a * 10), Math.round(b * 10)) / 10;
function schud(r, lijst) {
  const x = lijst.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = int(r, 0, i); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

/* ---------- getallen tonen en lezen ---------- */
const rond = (x, d) => { const m = Math.pow(10, d); return Math.round((x + Math.sign(x) * 1e-9) * m) / m; };
function fmt(x, d) {
  if (!Number.isFinite(x)) return '?';
  let s = d === undefined ? String(rond(x, 4)) : rond(x, d).toFixed(d);
  const neg = s.startsWith('-'); if (neg) s = s.slice(1);
  let [heel, deel] = s.split('.');
  if (heel.length >= 5) heel = heel.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (neg ? '−' : '') + heel + (deel ? ',' + deel : '');
}
const euro = x => '€ ' + fmt(x, Number.isInteger(rond(x, 2)) ? 0 : 2);
function lees(raw) {
  let s = String(raw).trim().replace(/[\s  ]/g, '').replace(/[−–]/g, '-')
    .replace(/^€/, '').replace(/(%|‰|procentpunt|promille|procent|euro)$/i, '');
  if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^[+-]?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}

/* ---------- soorten antwoorden ---------- */
const PCT = { eenheid: '%', tol: 0.05, bijna: 0.6, afrond: 'Rond af op één decimaal. Rond tussendoor niet af.', opdracht: 'Rond af op één decimaal' };
const HEEL = { eenheid: '', tol: 0.5, bijna: 1.5, afrond: 'Rond af op gehelen. Rond tussendoor niet af.', opdracht: 'Rond af op gehelen' };
const pctTekst = p => fmt(p) + '%';

/* ---------- contexten (eigen voorbeelden) ---------- */
const DINGEN = [
  { een: 'een jas', de: 'de jas', min: 40, max: 160, stap: 5 },
  { een: 'een fiets', de: 'de fiets', min: 300, max: 900, stap: 10 },
  { een: 'een telefoon', de: 'de telefoon', min: 200, max: 800, stap: 10 },
  { een: 'een koptelefoon', de: 'de koptelefoon', min: 30, max: 120, stap: 5 },
  { een: 'een paar sneakers', de: 'het paar sneakers', min: 60, max: 140, stap: 5 },
  { een: 'een spelcomputer', de: 'de spelcomputer', min: 250, max: 550, stap: 10 }
];
const AANTALLEN = [
  { waar: 'een zwemclub', wat: 'leden', had: 'had', min: 200, max: 1800 },
  { waar: 'een dorp', wat: 'inwoners', had: 'had', min: 2000, max: 9000 },
  { waar: 'een festival', wat: 'bezoekers', had: 'trok', min: 8000, max: 45000 },
  { waar: 'een school', wat: 'leerlingen', had: 'had', min: 600, max: 1900 },
  { waar: 'een videokanaal', wat: 'abonnees', had: 'had', min: 1200, max: 9500 }
];
const prijs = (r, d) => d.stap * int(r, d.min / d.stap, d.max / d.stap);

function strook(rijen, extra) { return Object.assign({ type: 'strook', rijen, ref: 0 }, extra || {}); }

/* ---------- 1. Deel en geheel ---------- */
function g1(r) {
  if (r() < 0.5) {
    const p = r() < 0.6 ? int(r, 4, 95) : een(r, 1.1, 49.9);
    const c = kies(r, [
      n => [`Op een school zitten ${fmt(n)} leerlingen. Van hen zit ${pctTekst(p)} op een sportclub.`, 'Hoeveel leerlingen zitten op een sportclub?', 'leerlingen'],
      n => [`Een dorp heeft ${fmt(n)} inwoners. Van hen is ${pctTekst(p)} jonger dan 18 jaar.`, 'Hoeveel inwoners zijn jonger dan 18 jaar?', 'inwoners'],
      n => [`In een bos staan ${fmt(n)} bomen. Van die bomen is ${pctTekst(p)} een eik.`, 'Hoeveel eiken staan er in het bos?', 'bomen']
    ]);
    const n = r() < 0.5 ? 10 * int(r, 12, 95) : int(r, 150, 4800);
    const [ask, big] = c(n), a = p / 100 * n;
    return Object.assign({ tag: 'deel uitrekenen', ask, big, answer: a,
      stap1: { titel: 'Kies het getal', vraag: 'Met welk getal vermenigvuldig je?', hint: 'Procent betekent: per honderd. Deel het percentage door 100.',
        opties: [{ t: fmt(p / 100), ok: true }, { t: fmt(p), fb: 'Dat is het percentage zelf. Deel het eerst door 100.' },
          { t: fmt(1 + p / 100), fb: 'Dat is de factor bij een toename. Hier zoek je alleen het deel.' }] },
      hint2: `Reken uit: ${fmt(p / 100)} × ${fmt(n)}.`,
      fouten: [{ v: p * n, msg: 'Je vermenigvuldigt met het percentage zelf. Deel het percentage eerst door 100.' },
        { v: n + a, msg: 'Je hebt het deel bij het geheel opgeteld. De vraag is alleen het deel.' }],
      uit: `${pctTekst(p)} van ${fmt(n)} = ${fmt(p / 100)} × ${fmt(n)} = ${fmt(a, 2)} ≈ ${fmt(a, 0)}`,
      kort: `${pctTekst(p)} van ${fmt(n)}`,
      beeld: strook([{ naam: 'geheel', waarde: n }, { naam: 'deel', waarde: null }], { noot: `het deel is ${pctTekst(p)} van het geheel` }),
      beeldNa: strook([{ naam: 'geheel', waarde: n }, { naam: 'deel', waarde: a, tekst: fmt(a, 0) }], { noot: `${pctTekst(p)} van ${fmt(n)}` })
    }, HEEL);
  }
  const soort = kies(r, ['gewoon', 'gewoon', 'miljoen', 'miljard']);
  let g, d, gT, dT, ask, fouten = [], schaal = 1;
  if (soort === 'gewoon') {
    g = int(r, 120, 4800); d = Math.max(3, Math.round(g * een(r, 3, 88) / 100)); gT = fmt(g); dT = fmt(d);
    ask = kies(r, [`Een school heeft ${gT} leerlingen. Daarvan komen ${dT} leerlingen met de fiets.`,
      `Een parkeerplaats heeft ${gT} plekken. Daarvan zijn ${dT} plekken bezet.`,
      `Aan een hardloopwedstrijd doen ${gT} lopers mee. Daarvan halen ${dT} lopers de finish binnen een uur.`]);
  } else if (soort === 'miljoen') {
    g = een(r, 4, 60); d = een(r, g * 0.12, g * 0.8); gT = fmt(g) + ' miljoen'; dT = fmt(d) + ' miljoen';
    ask = `In een land wonen ${gT} mensen. Daarvan wonen ${dT} mensen in een stad.`;
  } else {
    g = een(r, 1.2, 9.5); d = int(r, 150, 950); gT = fmt(g) + ' miljard'; dT = fmt(d) + ' miljoen'; schaal = 1000;
    ask = `Een bedrijf heeft een omzet van ${gT} euro. Daarvan komt ${dT} euro uit het buitenland.`;
    fouten.push({ v: d / g * 100, msg: 'Let op de eenheden. 1 miljard = 1000 miljoen. Schrijf beide getallen in miljoenen.' });
  }
  const G = g * schaal, a = d / G * 100;
  fouten.push({ v: G / d * 100, msg: 'Je deelt door het deel. Deel door het geheel.' }, { v: d / G, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' });
  return Object.assign({ tag: 'hoeveel procent', ask, big: 'Hoeveel procent is dat?', answer: a,
    stap1: { titel: 'Zoek het geheel', vraag: 'Welk getal is het geheel? Dat is 100%.', hint: 'Het geheel is alles bij elkaar. Het deel is een stuk daarvan.',
      opties: [{ t: gT, ok: true }, { t: dT, fb: 'Dat is het deel. Het geheel is waar je een stuk van neemt.' }] },
    hint2: (schaal > 1 ? `${gT} = ${fmt(G)} miljoen. ` : '') + 'Reken uit: deel : geheel × 100%.',
    fouten,
    uit: `${fmt(d)} : ${fmt(G)} × 100% ≈ ${fmt(a, 1)}%`,
    kort: `${dT} van ${gT}`,
    beeld: strook([{ naam: 'geheel', waarde: G, tekst: gT }, { naam: 'deel', waarde: d, tekst: dT }], { noot: 'het deel is ?% van het geheel' }),
    beeldNa: strook([{ naam: 'geheel', waarde: G, tekst: gT }, { naam: 'deel', waarde: d, tekst: dT }], { noot: `het deel is ${fmt(a, 1)}% van het geheel` })
  }, PCT);
}

/* ---------- 2. Procentuele verandering ---------- */
function g2(r) {
  const op = r() < 0.55, doel = een(r, 2, 45) * (op ? 1 : -1);
  let oud, nieuw, ask, big, eenh = '', namen;
  if (r() < 0.5) {
    const d = kies(r, DINGEN); oud = prijs(r, d); nieuw = Math.round(oud * (1 + doel / 100));
    if (nieuw === oud) nieuw += op ? 2 : -2;
    ask = `Vorig jaar kostte ${d.een} ${euro(oud)}. Nu kost ${d.de} ${euro(nieuw)}.`;
    big = `Met hoeveel procent is de prijs ${op ? 'gestegen' : 'gedaald'}?`; eenh = '€'; namen = ['vorig jaar', 'nu'];
  } else {
    const c = kies(r, AANTALLEN), j = int(r, 2012, 2019), k = j + int(r, 2, 6);
    oud = int(r, c.min, c.max); nieuw = Math.round(oud * (1 + doel / 100)); if (nieuw === oud) nieuw += op ? 3 : -3;
    ask = `In ${j} ${c.had} ${c.waar} ${fmt(oud)} ${c.wat}. In ${k} waren dat er ${fmt(nieuw)}.`;
    big = `Met hoeveel procent is het aantal ${c.wat} ${op ? 'toegenomen' : 'afgenomen'}?`; namen = [String(j), String(k)];
  }
  const v = nieuw - oud, a = Math.abs(v) / oud * 100, T = x => eenh ? euro(x) : fmt(x);
  const rijen = [{ naam: namen[0], waarde: oud, tekst: T(oud) }, { naam: namen[1], waarde: nieuw, tekst: T(nieuw) }];
  return Object.assign({ tag: op ? 'toename' : 'afname', ask, big, answer: a,
    stap1: { titel: 'Kies OUD', vraag: 'Door welk getal deel je het verschil?', hint: 'Je vergelijkt met het begin. Het begin heet OUD. OUD is 100%.',
      opties: [{ t: T(oud), ok: true }, { t: T(nieuw), fb: 'Dat is NIEUW. Je vergelijkt met het begin, dus met OUD.' },
        { t: T(Math.abs(v)), fb: 'Dat is het verschil zelf. Dat deel je door OUD.' }] },
    hint2: `Reken uit: (NIEUW − OUD) : OUD × 100%. Het verschil is ${T(Math.abs(v))}.`,
    fouten: [{ v: Math.abs(v) / nieuw * 100, msg: 'Je hebt gedeeld door NIEUW. Deel door OUD: daarmee vergelijk je.' },
      { v: Math.abs(v) / oud, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' },
      { v: nieuw / oud * 100, msg: 'Dit is hoeveel procent NIEUW van OUD is. Neem eerst het verschil: NIEUW − OUD.' },
      { v: Math.abs(v), msg: 'Dit is het verschil in getallen. Deel het door OUD en vermenigvuldig met 100.' }],
    uit: `(${fmt(nieuw)} − ${fmt(oud)}) : ${fmt(oud)} × 100% ≈ ${fmt(v / oud * 100, 1)}%, dus een ${op ? 'toename' : 'afname'} van ${fmt(a, 1)}%`,
    kort: `${T(oud)} → ${T(nieuw)}`,
    beeld: strook(rijen, { verschil: (op ? '+ ' : '− ') + '?%' }),
    beeldNa: strook(rijen, { verschil: (op ? '+ ' : '− ') + fmt(a, 1) + '%' })
  }, PCT);
}

/* ---------- 2b. Korting en prijsverhoging: de nieuwe prijs in euro's ---------- */
function gK(r) {
  const d = kies(r, DINGEN), op = r() < 0.4, p = op ? kies(r, [2.6, 3, 4.5, 5, 8, 12, 15, 21]) : kies(r, [10, 15, 20, 24, 25, 30, 35, 40, 60]);
  const oud = rond(prijs(r, d) - kies(r, [0, 0, 0.05, 0.01, 0.5]), 2), f = op ? 1 + p / 100 : 1 - p / 100, nieuw = rond(oud * f, 2), np = op ? 100 + p : 100 - p;
  const D = d.een[0].toUpperCase() + d.een.slice(1), woord = op ? 'verhoging' : 'korting';
  return { tag: woord, ask: op ? `${D} kost ${euro(oud)}. De prijs gaat met ${pctTekst(p)} omhoog.` : `${D} kost ${euro(oud)}. Je krijgt ${pctTekst(p)} korting.`,
    big: op ? 'Wat is de nieuwe prijs?' : 'Hoeveel betaal je?', answer: nieuw, eenheid: '€', tol: 0.005, bijna: 0.05,
    afrond: 'Bij geld rond je af op hele centen: twee decimalen.', opdracht: 'Antwoord in euro’s, op centen',
    stap1: { titel: 'Het nieuwe percentage', vraag: 'Hoeveel procent van de oude prijs betaal je nu?', hint: `De oude prijs is 100%. Bij korting gaat er iets af. Bij een verhoging komt er iets bij.`,
      opties: schud(r, [{ t: pctTekst(np), ok: true }, { t: pctTekst(p), fb: `Dat is alleen de ${woord}. Je begon met 100%.` },
        { t: pctTekst(op ? 100 - p : 100 + p), fb: op ? 'Dat hoort bij korting. Bij een verhoging komt er iets bij.' : 'Dat hoort bij een verhoging. Bij korting gaat er iets af.' }]) },
    hint2: `Reken uit: ${fmt(np / 100)} × ${euro(oud)}. Of reken eerst ${pctTekst(p)} van ${euro(oud)} uit en ${op ? 'tel het erbij op' : 'trek het eraf'}.`,
    fouten: [{ v: rond(oud * p / 100, 2), msg: `Dit is alleen de ${woord} in euro’s. ${op ? 'Tel die op bij' : 'Trek die af van'} de oude prijs.` },
      { v: rond(oud * (op ? 1 - p / 100 : 1 + p / 100), 2), msg: op ? 'Je hebt de verhoging eraf gehaald. Bij een verhoging komt er iets bij.' : 'Je hebt de korting erbij opgeteld. Bij korting gaat er iets af.' },
      { v: rond(oud * np, 2), msg: 'Deel het percentage eerst door 100. Dan krijg je de factor.' },
      ...(Math.abs(rond(nieuw, 1) - nieuw) > 0.004 ? [{ v: rond(nieuw, 1), msg: 'Bij geld rond je af op hele centen: twee decimalen.' }] : [])],
    uit: `${pctTekst(np)} van ${euro(oud)} = ${fmt(np / 100)} × ${fmt(oud)} ` + (Math.abs(oud * f - nieuw) < 1e-9 ? `= ${euro(nieuw)}` : `= ${fmt(rond(oud * f, 4))} ≈ ${euro(nieuw)}`),
    kort: `${euro(oud)} ${op ? '+' : '−'} ${pctTekst(p)}`,
    beeld: strook([{ naam: 'eerst', waarde: oud, tekst: euro(oud) }, { naam: 'nu', waarde: null }], { factor: '× ?' }),
    beeldNa: strook([{ naam: 'eerst', waarde: oud, tekst: euro(oud) }, { naam: 'nu', waarde: nieuw, tekst: euro(nieuw) }], { factor: '× ' + fmt(f) }) };
}

/* ---------- 3. Meer of minder dan ---------- */
function g3(r) {
  const c = kies(r, [
    { a: 'klas 3A', b: 'klas 3B', zin: (x, y) => `${x.n[0].toUpperCase() + x.n.slice(1)} haalde ${euro(x.v)} op voor het goede doel. ${y.n[0].toUpperCase() + y.n.slice(1)} haalde ${euro(y.v)} op.`,
      vraag: (w, x, y) => `Hoeveel procent ${w} haalde ${x.n} op dan ${y.n}?`, min: 180, max: 950, eenh: '€' },
    { a: 'zwembad De Golf', b: 'zwembad Het Baken', zin: (x, y) => `Vorige week had ${x.n} ${fmt(x.v)} bezoekers. In ${y.n} kwamen ${fmt(y.v)} bezoekers.`,
      vraag: (w, x, y) => `Hoeveel procent ${w} bezoekers had ${x.n} dan ${y.n}?`, min: 900, max: 6400 },
    { a: 'Oostwijk', b: 'Westerveen', zin: (x, y) => `Het dorp ${x.n} heeft ${fmt(x.v)} inwoners. Het dorp ${y.n} heeft ${fmt(y.v)} inwoners.`,
      vraag: (w, x, y) => `Hoeveel procent ${w} inwoners heeft ${x.n} dan ${y.n}?`, min: 2100, max: 9800 },
    { a: 'Mila', b: 'Daan', zin: (x, y) => `${x.n} fietste deze maand ${fmt(x.v)} km. ${y.n} fietste ${fmt(y.v)} km.`,
      vraag: (w, x, y) => `Hoeveel procent ${w} fietste ${x.n} dan ${y.n}?`, min: 85, max: 640 }
  ]);
  let va = int(r, c.min, c.max), vb = Math.round(va * (1 + een(r, 6, 55) / 100));
  if (r() < 0.5) [va, vb] = [vb, va];
  const A = { n: c.a, v: va }, B = { n: c.b, v: vb };
  const [X, Y] = r() < 0.5 ? [A, B] : [B, A], meer = X.v > Y.v;      // vraag: X vergeleken met Y, dus Y = 100%
  const a = Math.abs(X.v - Y.v) / Y.v * 100, T = x => c.eenh ? euro(x) : fmt(x);
  const rijen = [{ naam: Y.n, waarde: Y.v, tekst: T(Y.v) }, { naam: X.n, waarde: X.v, tekst: T(X.v) }];
  return Object.assign({ tag: meer ? 'meer dan' : 'minder dan', ask: c.zin(A, B), big: c.vraag(meer ? 'meer' : 'minder', X, Y), answer: a,
    stap1: { titel: 'Waarmee vergelijk je?', vraag: 'Welk getal is 100%?', hint: 'Kijk naar het woord “dan”. Wat daarna staat, is 100%. Daar deel je door.',
      opties: schud(r, [{ t: `${Y.n}: ${T(Y.v)}`, ok: true }, { t: `${X.n}: ${T(X.v)}`, fb: `Je vergelijkt met ${Y.n}. Dat staat na “dan”.` }]) },
    hint2: `Reken uit: verschil : ${T(Y.v)} × 100%.`,
    fouten: [{ v: Math.abs(X.v - Y.v) / X.v * 100, msg: `Je hebt gedeeld door het getal van ${X.n}. Je vergelijkt met ${Y.n}: deel door ${T(Y.v)}.` },
      { v: Math.abs(X.v - Y.v) / Y.v, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' },
      { v: X.v / Y.v * 100, msg: 'Neem eerst het verschil tussen de twee getallen.' }],
    uit: `(${fmt(X.v)} − ${fmt(Y.v)}) : ${fmt(Y.v)} × 100% ≈ ${fmt((X.v - Y.v) / Y.v * 100, 1)}%, dus ${fmt(a, 1)}% ${meer ? 'meer' : 'minder'}`,
    kort: `${X.n} vergeleken met ${Y.n}`,
    beeld: strook([A, B].map(z => ({ naam: z.n, waarde: z.v, tekst: T(z.v) })), { verschil: '?%', refNaam: false }),   // volgorde van de tekst: verklapt niet welk getal 100% is
    beeldNa: strook(rijen, { verschil: (meer ? '+ ' : '− ') + fmt(a, 1) + '%' })
  }, PCT);
}

/* ---------- 4. Vermenigvuldigingsfactor ---------- */
function procent4(r) { return kies(r, [int(r, 2, 95), int(r, 2, 95), een(r, 0.2, 9.9), een(r, 10.1, 60.9), kies(r, [100, 125, 150, 200, 300])]); }
function factorOpties(r, p, op) {
  const f = op ? 1 + p / 100 : 1 - p / 100, lijst = [{ t: '× ' + fmt(f), ok: true }];
  const voeg = (v, fb) => { if (v > 0 && Math.abs(v - f) > 1e-9 && !lijst.some(o => o.t === '× ' + fmt(v))) lijst.push({ t: '× ' + fmt(v), fb }); };
  voeg(p / 100, 'Dat is alleen het deel dat erbij komt of eraf gaat. De oude 100% hoort er ook bij.');
  voeg(op ? 1 - p / 100 : 1 + p / 100, op ? 'Deze factor is kleiner dan 1. Dat hoort bij een afname.' : 'Deze factor is groter dan 1. Dat hoort bij een toename.');
  if (p < 10) voeg(op ? 1 + p / 10 : 1 - p / 10, 'Deel het percentage door 100, niet door 10.');
  return schud(r, lijst.slice(0, 4));
}
function g4(r) {
  const soort = kies(r, ['factor', 'factor', 'terug', 'nieuw', 'nieuw']);
  let p = procent4(r), op = r() < 0.5;
  if (!op && p >= 100) p = int(r, 5, 85);
  const f = op ? 1 + p / 100 : 1 - p / 100, woord = op ? 'toename' : 'afname';
  if (soort === 'factor') {
    return { tag: 'procent → factor', ask: `Een hoeveelheid krijgt een ${woord} van ${pctTekst(p)}.`, big: 'Welke vermenigvuldigingsfactor hoort daarbij?',
      answer: f, eenheid: '', tol: 0.00005, bijna: 0, afrond: '', opdracht: 'Niet afronden',
      stap1: { titel: 'Tel de procenten', vraag: 'Hoeveel procent heb je na de verandering?', hint: 'Je begint met 100%. Bij een toename komt er iets bij. Bij een afname gaat er iets af.',
        opties: schud(r, [{ t: pctTekst(op ? 100 + p : 100 - p), ok: true }, { t: pctTekst(p), fb: 'Dat is alleen de verandering. Je begon met 100%.' },
          { t: pctTekst(op ? 100 - p : 100 + p), fb: op ? 'Dit hoort bij een afname.' : 'Dit hoort bij een toename.' }].filter(o => !o.t.startsWith('−'))) },
      hint2: `Deel ${pctTekst(op ? 100 + p : 100 - p)} door 100.`,
      fouten: [{ v: p / 100, msg: 'Dat is alleen het deel dat verandert. De oude 100% hoort er ook bij.' },
        { v: op ? 1 - p / 100 : 1 + p / 100, msg: op ? 'Bij een toename is de factor groter dan 1.' : 'Bij een afname is de factor kleiner dan 1.' },
        { v: op ? 100 + p : 100 - p, msg: 'Dat is het percentage. Deel het door 100.' },
        { v: op ? 1 + p / 10 : 1 - p / 10, msg: 'Deel het percentage door 100, niet door 10.' }],
      uit: `100% ${op ? '+' : '−'} ${pctTekst(p)} = ${pctTekst(op ? 100 + p : 100 - p)}, dus × ${fmt(f)}`,
      kort: `${woord} van ${pctTekst(p)} → factor`,
      beeld: strook([{ naam: 'OUD', waarde: 100, tekst: '100%' }, { naam: 'NIEUW', waarde: null }], { factor: '× ?', noot: `${woord} van ${pctTekst(p)}` }),
      beeldNa: strook([{ naam: 'OUD', waarde: 100, tekst: '100%' }, { naam: 'NIEUW', waarde: f * 100, tekst: pctTekst(f * 100) }], { factor: '× ' + fmt(f) }) };
  }
  if (soort === 'terug') {
    return Object.assign({ tag: 'factor → procent', ask: `Een hoeveelheid wordt vermenigvuldigd met ${fmt(f)}.`, big: `Hoeveel procent is de ${woord}?`, answer: p,
      stap1: { titel: 'Toename of afname?', vraag: `Wat doet de factor ${fmt(f)}?`, hint: 'Een factor groter dan 1 maakt iets groter. Een factor kleiner dan 1 maakt iets kleiner.',
        opties: [{ t: 'toename', ok: op, fb: 'De factor is kleiner dan 1. Dan wordt het minder.' }, { t: 'afname', ok: !op, fb: 'De factor is groter dan 1. Dan wordt het meer.' }] },
      hint2: `× ${fmt(f)} betekent: je houdt ${pctTekst(f * 100)} over. Vergelijk dat met 100%.`,
      fouten: [{ v: f * 100, msg: 'Dat is hoeveel procent je overhoudt. Wat is het verschil met 100%?' },
        { v: p / 10, msg: 'Vermenigvuldig de factor met 100 om procenten te krijgen.' }, { v: p / 100, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' }],
      uit: `× ${fmt(f)} is ${pctTekst(f * 100)}. Verschil met 100%: ${pctTekst(p)} ${woord}`,
      kort: `factor ${fmt(f)} → procent`,
      beeld: strook([{ naam: 'OUD', waarde: 100, tekst: '100%' }, { naam: 'NIEUW', waarde: f * 100, tekst: '?%' }], { factor: '× ' + fmt(f) }),
      beeldNa: strook([{ naam: 'OUD', waarde: 100, tekst: '100%' }, { naam: 'NIEUW', waarde: f * 100, tekst: pctTekst(f * 100) }], { factor: '× ' + fmt(f), verschil: (op ? '+ ' : '− ') + pctTekst(p) })
    }, PCT, { tol: 0.005, bijna: 0, opdracht: 'Niet afronden' });
  }
  if (p > 60) p = een(r, 2, 48);
  const f2 = op ? 1 + p / 100 : 1 - p / 100, c = kies(r, AANTALLEN), oud = int(r, c.min, c.max), a = oud * f2, j = int(r, 2014, 2022);
  return Object.assign({ tag: 'NIEUW uitrekenen', ask: `In ${j} ${c.had} ${c.waar} ${fmt(oud)} ${c.wat}. Een jaar later was dat aantal met ${pctTekst(p)} ${op ? 'toegenomen' : 'afgenomen'}.`,
    big: `Hoeveel ${c.wat} waren er in ${j + 1}?`, answer: a,
    stap1: { titel: 'Kies de factor', vraag: 'Welke vermenigvuldigingsfactor hoort erbij?', hint: op ? 'Toename: 100% plus het percentage. Deel daarna door 100.' : 'Afname: 100% min het percentage. Deel daarna door 100.',
      opties: factorOpties(r, p, op) },
    hint2: `Reken uit: NIEUW = ${fmt(f2)} × ${fmt(oud)}.`,
    fouten: [{ v: oud * p / 100, msg: 'Dit is alleen de verandering. Vermenigvuldig OUD met de factor.' },
      { v: oud * (op ? 1 - p / 100 : 1 + p / 100), msg: op ? 'Het is een toename. De factor is groter dan 1.' : 'Het is een afname. De factor is kleiner dan 1.' },
      { v: oud / f2, msg: 'Je hebt gedeeld door de factor. Je weet OUD, dus je vermenigvuldigt.' }],
    uit: `NIEUW = ${fmt(f2)} × ${fmt(oud)} = ${fmt(a, 2)} ≈ ${fmt(a, 0)}`,
    kort: `${fmt(oud)} met ${pctTekst(p)} ${woord}`,
    beeld: strook([{ naam: String(j), waarde: oud, tekst: fmt(oud) }, { naam: String(j + 1), waarde: null }], { factor: '× ?', noot: `${woord} van ${pctTekst(p)}` }),
    beeldNa: strook([{ naam: String(j), waarde: oud, tekst: fmt(oud) }, { naam: String(j + 1), waarde: a, tekst: fmt(a, 0) }], { factor: '× ' + fmt(f2) })
  }, HEEL);
}

/* ---------- 5. Twee veranderingen na elkaar ---------- */
function g5(r) {
  const p1 = een(r, 3, 45), p2 = een(r, 3, 45), s1 = r() < 0.65 ? 1 : -1, s2 = r() < 0.55 ? 1 : -1;
  const f1 = 1 + s1 * p1 / 100, f2 = 1 + s2 * p2 / 100, f = f1 * f2, j = int(r, 2008, 2014), k = j + int(r, 3, 5), l = k + int(r, 3, 5);
  const w = s => s > 0 ? 'toe' : 'af', zin = (wat, kortweg) => `In de periode ${j}–${k} nam ${wat} met ${pctTekst(p1)} ${w(s1)}. In de periode ${k}–${l} nam ${kortweg} met ${pctTekst(p2)} ${w(s2)}.`;
  const stap1 = { titel: 'Kies de aanpak', vraag: 'Hoe reken je twee veranderingen na elkaar uit?', hint: 'De tweede verandering hoort bij de tussenwaarde, niet bij het begin.',
    opties: schud(r, [{ t: 'De factoren vermenigvuldigen', ok: true }, { t: 'De percentages optellen', fb: 'De tweede verandering hoort bij de tussenwaarde. Optellen klopt daarom niet.' },
      { t: 'De percentages vermenigvuldigen', fb: 'Maak eerst van elk percentage een factor. Vermenigvuldig dan de factoren.' }]) };
  const som = s1 * p1 + s2 * p2, tot = (f - 1) * 100;
  if (r() < 0.65) {
    return Object.assign({ tag: 'totale verandering', ask: zin('de prijs van een artikel', 'de prijs'), big: `Hoeveel procent is de verandering in de periode ${j}–${l}?`, answer: tot, teken: true,
      stap1, hint2: `De factoren zijn ${fmt(f1)} en ${fmt(f2)}. Vermenigvuldig ze. Vergelijk de uitkomst met 1.`,
      fouten: [{ v: som, msg: 'Je hebt de percentages opgeteld. De tweede verandering hoort bij de tussenwaarde. Vermenigvuldig de factoren.' },
        { v: f * 100, msg: 'Dat is hoeveel procent je overhoudt. Wat is het verschil met 100%?' }, { v: f, msg: 'Dat is de factor. Maak er een percentage van: vergelijk met 1.' }],
      uit: `${fmt(f1)} × ${fmt(f2)} = ${fmt(f)}. Dat is een ${tot >= 0 ? 'toename' : 'afname'} van ${fmt(Math.abs(tot), 1)}%`,
      kort: `${s1 > 0 ? '+' : '−'}${pctTekst(p1)} en ${s2 > 0 ? '+' : '−'}${pctTekst(p2)}`,
      beeld: strook([{ naam: String(j), waarde: 100, tekst: '100%' }, { naam: String(k), waarde: null }, { naam: String(l), waarde: null }], { stappen: ['× ' + fmt(f1), '× ' + fmt(f2)] }),
      beeldNa: strook([{ naam: String(j), waarde: 100, tekst: '100%' }, { naam: String(k), waarde: f1 * 100, tekst: pctTekst(f1 * 100) }, { naam: String(l), waarde: f * 100, tekst: fmt(f * 100, 1) + '%' }], { stappen: ['× ' + fmt(f1), '× ' + fmt(f2)], factor: '× ' + fmt(f) })
    }, PCT, { opdracht: 'Rond af op één decimaal · zet een min voor een afname' });
  }
  const c = kies(r, AANTALLEN), oud = int(r, c.min, c.max), a = oud * f;
  return Object.assign({ tag: 'eindwaarde', ask: `In ${j} ${c.had} ${c.waar} ${fmt(oud)} ${c.wat}. ${zin('dat aantal', 'het aantal')}`, big: `Hoeveel ${c.wat} waren er in ${l}?`, answer: a,
    stap1, hint2: `Reken uit: ${fmt(f1)} × ${fmt(f2)} × ${fmt(oud)}.`,
    fouten: [{ v: oud * (1 + som / 100), msg: 'Je hebt de percentages opgeteld. Vermenigvuldig de factoren.' }, { v: oud * f1, msg: 'Dit is de tussenwaarde. Er komt nog een verandering.' }],
    uit: `${fmt(f1)} × ${fmt(f2)} × ${fmt(oud)} = ${fmt(a, 2)} ≈ ${fmt(a, 0)}`,
    kort: `${fmt(oud)}, dan ${s1 > 0 ? '+' : '−'}${pctTekst(p1)} en ${s2 > 0 ? '+' : '−'}${pctTekst(p2)}`,
    beeld: strook([{ naam: String(j), waarde: oud, tekst: fmt(oud) }, { naam: String(k), waarde: null }, { naam: String(l), waarde: null }], { stappen: ['× ' + fmt(f1), '× ' + fmt(f2)] }),
    beeldNa: strook([{ naam: String(j), waarde: oud, tekst: fmt(oud) }, { naam: String(k), waarde: oud * f1, tekst: fmt(oud * f1, 0) }, { naam: String(l), waarde: a, tekst: fmt(a, 0) }], { stappen: ['× ' + fmt(f1), '× ' + fmt(f2)], factor: '× ' + fmt(f) })
  }, HEEL);
}

/* ---------- 6. Terugrekenen naar OUD ---------- */
function g6(r) {
  const soort = kies(r, ['btw', 'korting', 'duurder', 'aantal']);
  let p, op, oud, ask, big, eenh = '€', tol = 0.005, opdracht = 'Antwoord in euro’s', namen = ['OUD', 'NIEUW'];
  if (soort === 'btw') { const d = kies(r, DINGEN); p = kies(r, [21, 21, 9]); op = true; oud = prijs(r, d);
    ask = `${d.een[0].toUpperCase() + d.een.slice(1)} kost ${euro(oud * (1 + p / 100))} inclusief ${p}% btw.`; big = 'Wat is de prijs zonder btw?'; namen = ['zonder btw', 'met btw']; }
  else if (soort === 'korting') { const d = kies(r, DINGEN); p = kies(r, [10, 15, 20, 25, 30, 35, 40, 60]); op = false; oud = 20 * Math.round(prijs(r, d) / 20);
    ask = `In de uitverkoop kost ${d.een} ${euro(oud * (1 - p / 100))}. Dat is de prijs met ${p}% korting.`; big = `Wat kostte ${d.de} eerst?`; namen = ['eerst', 'uitverkoop']; }
  else if (soort === 'duurder') { const d = kies(r, DINGEN); p = int(r, 3, 28); op = true; oud = prijs(r, d);
    ask = `${d.een[0].toUpperCase() + d.een.slice(1)} is ${p}% duurder geworden. De nieuwe prijs is ${euro(oud * (1 + p / 100))}.`; big = 'Wat was de oude prijs?'; }
  else { const c = kies(r, AANTALLEN); p = int(r, 4, 38); op = r() < 0.5; oud = 100 * int(r, Math.ceil(c.min / 100), Math.floor(c.max / 100)); eenh = ''; tol = 0.5; opdracht = 'Rond af op gehelen';
    ask = `Het aantal ${c.wat} van ${c.waar} is met ${p}% ${op ? 'toegenomen' : 'afgenomen'} tot ${fmt(oud * (op ? 1 + p / 100 : 1 - p / 100))}.`; big = `Hoeveel ${c.wat} waren er eerst?`; namen = ['eerst', 'nu']; }
  const f = op ? 1 + p / 100 : 1 - p / 100, nieuw = rond(oud * f, 2), T = x => eenh ? euro(x) : fmt(x);
  return { tag: 'OUD uitrekenen', ask, big, answer: oud, eenheid: eenh, tol, bijna: eenh ? 0.5 : 1.5, afrond: 'Kijk naar het afronden. Rond tussendoor niet af.', opdracht,
    stap1: { titel: 'Kies de berekening', vraag: `De factor is ${fmt(f)}. Hoe vind je OUD?`, hint: 'NIEUW = factor × OUD. Je weet NIEUW. Dan reken je terug.',
      opties: schud(r, [{ t: `${T(nieuw)} : ${fmt(f)}`, ok: true }, { t: `${T(nieuw)} × ${fmt(f)}`, fb: 'Zo reken je van OUD naar NIEUW. Je moet terug: delen.' },
        { t: `${T(nieuw)} ${op ? '−' : '+'} ${p}% van ${T(nieuw)}`, fb: `De ${p}% hoort bij de oude waarde, niet bij de nieuwe. Deel door de factor.` }]) },
    hint2: `Reken uit: ${fmt(nieuw)} : ${fmt(f)}.`,
    fouten: [{ v: nieuw * (op ? 1 - p / 100 : 1 + p / 100), msg: `Je hebt ${p}% van de nieuwe waarde genomen. Het percentage hoort bij de oude waarde. Deel de nieuwe waarde door de factor ${fmt(f)}.` },
      { v: nieuw * f, msg: 'Je hebt vermenigvuldigd met de factor. Zo ga je van OUD naar NIEUW. Deel door de factor.' },
      { v: nieuw * p / 100, msg: 'Dit is een percentage van de nieuwe waarde. Deel de nieuwe waarde door de factor.' }],
    uit: `OUD = NIEUW : factor = ${fmt(nieuw)} : ${fmt(f)} = ${fmt(oud)}`,
    kort: `${T(nieuw)} na ${op ? '+' : '−'}${p}%`,
    beeld: strook([{ naam: namen[0], waarde: null }, { naam: namen[1], waarde: nieuw, tekst: T(nieuw) }], { factor: '× ' + fmt(f) }),
    beeldNa: strook([{ naam: namen[0], waarde: oud, tekst: T(oud) }, { naam: namen[1], waarde: nieuw, tekst: T(nieuw) }], { factor: '× ' + fmt(f) }) };
}

/* ---------- 7. Van deel naar totaal ---------- */
function g7(r) {
  const p = r() < 0.5 ? int(r, 6, 78) : een(r, 4.5, 62.5), c = kies(r, [
    { zin: d => `Op een school komen ${fmt(d)} leerlingen met de bus. Dat is ${pctTekst(p)} van alle leerlingen.`, big: 'Hoeveel leerlingen heeft de school?', min: 500, max: 2100 },
    { zin: d => `Bij een wedstrijd zijn ${fmt(d)} kaartjes online verkocht. Dat is ${pctTekst(p)} van alle kaartjes.`, big: 'Hoeveel kaartjes zijn er in totaal verkocht?', min: 2000, max: 38000 },
    { zin: d => `Een bibliotheek heeft ${fmt(d)} stripboeken. Dat is ${pctTekst(p)} van alle boeken.`, big: 'Hoeveel boeken heeft de bibliotheek?', min: 3000, max: 26000 },
    { zin: d => `In een gemeente fietsen ${fmt(d)} inwoners naar hun werk. Dat is ${pctTekst(p)} van alle werkende inwoners.`, big: 'Hoeveel werkende inwoners heeft de gemeente?', min: 4000, max: 52000 }
  ]);
  const d = Math.round(p / 100 * int(r, c.min, c.max)), a = d / (p / 100);
  return Object.assign({ tag: 'deel → totaal', ask: c.zin(d), big: c.big, answer: a,
    stap1: { titel: 'Kies de berekening', vraag: 'Hoe vind je het totaal?', hint: `${pctTekst(p)} van het TOTAAL is ${fmt(d)}. Dus ${fmt(p / 100)} × TOTAAL = ${fmt(d)}.`,
      opties: schud(r, [{ t: `${fmt(d)} : ${fmt(p / 100)}`, ok: true }, { t: `${fmt(d)} × ${fmt(p / 100)}`, fb: 'Dan krijg je een deel van het deel. Het totaal is juist groter.' },
        { t: `${fmt(d)} × ${fmt(1 + p / 100)}`, fb: 'Dat hoort bij een toename. Hier is het deel een stuk van het totaal.' }]) },
    hint2: `Reken uit: ${fmt(d)} : ${fmt(p / 100)}.`,
    fouten: [{ v: d * p / 100, msg: 'Het totaal is groter dan het deel. Deel het deel door het percentage (als kommagetal).' },
      { v: d * (1 + p / 100), msg: 'Je hebt het percentage erbij geteld. Deel het deel door het percentage (als kommagetal).' },
      { v: d / p, msg: 'Schrijf het percentage eerst als kommagetal: deel het door 100.' }],
    uit: `TOTAAL = DEEL : ${fmt(p / 100)} = ${fmt(d)} : ${fmt(p / 100)} ≈ ${fmt(a, 0)}`,
    kort: `${fmt(d)} is ${pctTekst(p)}`,
    beeld: strook([{ naam: 'TOTAAL', waarde: null }, { naam: 'DEEL', waarde: d, tekst: fmt(d) }], { noot: `het deel is ${pctTekst(p)} van het totaal` }),
    beeldNa: strook([{ naam: 'TOTAAL', waarde: a, tekst: fmt(a, 0) }, { naam: 'DEEL', waarde: d, tekst: fmt(d) }], { noot: `het deel is ${pctTekst(p)} van het totaal` })
  }, HEEL);
}

/* ---------- 8. Procent of procentpunt ---------- */
function g8(r) {
  const a0 = een(r, 6, 48); let b0 = a0 + (r() < 0.6 ? 1 : -1) * een(r, 1.5, 12); if (b0 < 2) b0 = a0 + een(r, 2, 9); b0 = rond(b0, 1);
  const op = b0 > a0, j = int(r, 2015, 2021), c = kies(r, [
    `Bij de verkiezing van de leerlingenraad kreeg lijst Groen in ${j} ${pctTekst(a0)} van de stemmen. In ${j + 1} was dat ${pctTekst(b0)}.`,
    `In ${j} kwam ${pctTekst(a0)} van de leerlingen met de fiets naar school. In ${j + 2} was dat ${pctTekst(b0)}.`,
    `In ${j} had ${pctTekst(a0)} van de huizen in een dorp zonnepanelen. In ${j + 3} was dat ${pctTekst(b0)}.`]);
  const pp = Math.abs(b0 - a0), rel = pp / a0 * 100, vraagPp = r() < 0.5, w = op ? 'gestegen' : 'gedaald';
  const rijen = [{ naam: 'eerst', pct: a0 }, { naam: 'later', pct: b0 }];
  return Object.assign({ tag: vraagPp ? 'procentpunt' : 'procent', ask: c,
    big: vraagPp ? `Met hoeveel procentpunt is het aandeel ${w}?` : `Met hoeveel procent is het aandeel ${w}?`, answer: vraagPp ? pp : rel,
    stap1: { titel: 'Wat wordt gevraagd?', vraag: vraagPp ? 'Hoe reken je procentpunten uit?' : 'Hoe reken je de procentuele verandering uit?',
      hint: 'Procentpunt = het ene percentage min het andere. Procent = dat verschil gedeeld door het oude percentage.',
      opties: schud(r, [{ t: 'Het verschil tussen de twee percentages', ok: vraagPp, fb: 'Dat zijn procentpunten. Voor procenten deel je het verschil door het oude percentage.' },
        { t: 'Het verschil gedeeld door het oude percentage, × 100%', ok: !vraagPp, fb: 'Dat is de procentuele verandering. Procentpunten zijn alleen het verschil.' }]) },
    hint2: vraagPp ? `Reken uit: het verschil tussen ${pctTekst(b0)} en ${pctTekst(a0)}.` : `Reken uit: ${fmt(pp)} : ${fmt(a0)} × 100%.`,
    fouten: vraagPp ? [{ v: rel, msg: 'Dit is de verandering in procenten. Procentpunten zijn het verschil tussen de twee percentages.' }]
      : [{ v: pp, msg: 'Dit zijn procentpunten. Voor procenten deel je het verschil door het oude percentage.' },
        { v: pp / b0 * 100, msg: 'Je hebt gedeeld door het nieuwe percentage. Deel door het oude.' }],
    uit: vraagPp ? `${fmt(Math.max(a0, b0))} − ${fmt(Math.min(a0, b0))} = ${fmt(pp, 1)} procentpunt` : `${fmt(pp)} : ${fmt(a0)} × 100% ≈ ${fmt(rel, 1)}%`,
    kort: `${pctTekst(a0)} → ${pctTekst(b0)} (${vraagPp ? 'procentpunt' : 'procent'})`,
    beeld: { type: 'pp', rijen, verschil: '?' },
    beeldNa: { type: 'pp', rijen, verschil: `${fmt(pp, 1)} procentpunt${vraagPp ? '' : ` = ${fmt(rel, 1)}%`}` }
  }, PCT, vraagPp ? { eenheid: 'procentpunt' } : {});
}

/* ---------- 9. Interpoleren en extrapoleren ---------- */
const REEKSEN = [
  { titel: 'Bezoekers van een museum (× 1000)', wat: 'het aantal bezoekers (× 1000)', dec: 0, start: [40, 160], stap: [4, 22] },
  { titel: 'Omzet van een bedrijf in miljoenen euro’s', wat: 'de omzet in miljoenen euro’s', dec: 1, start: [4, 30], stap: [0.6, 3.5] },
  { titel: 'Leden van een vereniging', wat: 'het aantal leden', dec: 0, start: [300, 1500], stap: [30, 160] },
  { titel: 'Waterverbruik per persoon per dag in liter', wat: 'het waterverbruik in liter', dec: 0, start: [110, 150], stap: [3, 9] }
];
function maakReeks(r) {
  const c = kies(r, REEKSEN), n = int(r, 4, 5), richting = r() < 0.75 ? 1 : -1, punten = [];
  let j = int(r, 1992, 2004), v = c.start[0] + r() * (c.start[1] - c.start[0]);
  for (let i = 0; i < n; i++) {
    punten.push([j, rond(v, c.dec)]);
    j += int(r, 3, 8);
    v += (r() < 0.82 ? richting : -richting) * (c.stap[0] + r() * (c.stap[1] - c.stap[0]));
    if (v < c.start[0] * 0.4) v = c.start[0] * 0.4 + c.stap[1];
  }
  return { c, punten };
}
function schat(punten, i, k, jaar) { const [j1, v1] = punten[i], [j2, v2] = punten[k]; return v1 + (jaar - j1) * (v2 - v1) / (j2 - j1); }
const perJaar = (d, dj) => (Math.abs(rond(d / dj, 3) - d / dj) < 1e-9 ? '= ' : '≈ ') + fmt(rond(Math.abs(d / dj), 3)) + (d < 0 ? ' eraf' : ' erbij');
function g9(r) {
  const { c, punten } = maakReeks(r), n = punten.length, soort = r() < 0.5 ? 'inter' : 'extra';
  let i, k, jaar;
  if (soort === 'inter') { i = int(r, 0, n - 2); k = i + 1; jaar = int(r, punten[i][0] + 1, punten[k][0] - 1); }
  else { i = n - 2; k = n - 1; jaar = punten[k][0] + int(r, 3, 9); }
  const a = schat(punten, i, k, jaar);
  if (a <= 0) return g9(r);
  const tol = 0.5 * Math.pow(10, -c.dec), paarT = (x, y) => `${punten[x][0]} en ${punten[y][0]}`;
  const opties = [{ t: paarT(i, k), ok: true }];
  if (soort === 'inter') {
    if (i > 0) opties.push({ t: paarT(i - 1, i), fb: `${jaar} ligt niet tussen deze jaren.` });
    if (k < n - 1) opties.push({ t: paarT(k, k + 1), fb: `${jaar} ligt niet tussen deze jaren.` });
    if (!(i === 0 && k === n - 1)) opties.push({ t: paarT(0, n - 1), fb: 'Gebruik de twee jaren die er het dichtst omheen liggen.' });
  } else {
    opties.push({ t: paarT(0, n - 1), fb: 'Bij extrapoleren gebruik je de laatste twee waarnemingen.' }, { t: paarT(n - 3, n - 2), fb: 'Gebruik de laatste twee waarnemingen.' });
  }
  const d = punten[k][1] - punten[i][1], dj = punten[k][0] - punten[i][0], n1 = jaar - punten[soort === 'inter' ? i : k][0], basis = punten[soort === 'inter' ? i : k];
  return { tag: soort === 'inter' ? 'interpoleren' : 'extrapoleren', ask: `De tabel gaat over ${c.wat}. Het jaar ${jaar} staat er niet in.`, tabel: { punten, dec: c.dec },
    big: `Schat ${c.wat.replace(/ \(.*| in .*/, '')} in ${jaar}.`, answer: a, eenheid: '', tol, bijna: tol * 4,
    afrond: `Rond af op ${c.dec ? 'één decimaal' : 'gehelen'}, net als de getallen in de tabel.`, opdracht: `Rond af op ${c.dec ? 'één decimaal' : 'gehelen'}`,
    stap1: { titel: 'Kies twee waarnemingen', vraag: 'Welke twee jaren gebruik je?',
      hint: soort === 'inter' ? 'Het jaar ligt binnen de tabel. Gebruik de twee jaren eromheen.' : 'Het jaar ligt buiten de tabel. Gebruik de laatste twee waarnemingen.', opties: schud(r, opties.slice(0, 3)) },
    hint2: `In ${dj} jaar is de verandering ${fmt(d)}. Reken uit hoeveel dat per jaar is. ${jaar} is ${n1} jaar na ${basis[0]}.`,
    fouten: [{ v: schat(punten, 0, n - 1, jaar), msg: soort === 'inter' ? 'Je hebt het eerste en het laatste jaar gebruikt. Gebruik de twee jaren om het gevraagde jaar heen.' : 'Je hebt het eerste en het laatste jaar gebruikt. Gebruik de laatste twee waarnemingen.' },
      { v: basis[1] + d, msg: 'Je hebt de hele verandering erbij geteld. Reken eerst uit hoeveel het per jaar is.' },
      { v: basis[1] + n1 * d, msg: 'Deel de verandering eerst door het aantal jaren.' }, { v: d / dj, msg: 'Dit is de verandering per jaar. Reken nu de waarde in het gevraagde jaar uit.' }],
    uit: `Per jaar: ${fmt(Math.abs(d))} : ${dj} ${perJaar(d, dj)}. Schatting: ${fmt(basis[1])} ${d < 0 ? '−' : '+'} ${n1} × ${fmt(rond(Math.abs(d / dj), 3))} ≈ ${fmt(a, c.dec)}`,
    kort: `${soort === 'inter' ? 'interpoleren' : 'extrapoleren'}: ${jaar}`,
    beeld: { type: 'lijn', titel: c.titel, punten, doel: jaar, dec: c.dec },
    beeldNa: { type: 'lijn', titel: c.titel, punten, doel: jaar, dec: c.dec, paar: [i, k], schatting: a } };
}

/* ---------- 10. Misleidende diagrammen ---------- */
function g10(r) {
  const c = kies(r, [
    { titel: 'Verkochte kaartjes', a: 'zaterdag', b: 'vrijdag', zin: 'Het diagram laat zien hoeveel kaartjes een theater op twee dagen verkocht.' },
    { titel: 'Leerlingen per school', a: 'het Lorentz', b: 'het Huygens', zin: 'Het diagram laat zien hoeveel leerlingen twee scholen hebben.' },
    { titel: 'Winst in duizenden euro’s', a: 'dit jaar', b: 'vorig jaar', zin: 'Het diagram laat de winst van een bedrijf in twee jaren zien.' }]);
  const start = 100 * int(r, 3, 18), lb = int(r, 8, 35), keer = kies(r, [2, 2.5, 3, 4, 5]), vb = start + lb, va = start + lb * keer;
  const echt = (va - vb) / vb * 100, staven = [{ naam: c.b, waarde: vb }, { naam: c.a, waarde: va }];
  const basis = { ask: `${c.zin} Bij ${c.b} hoort ${fmt(vb)} en bij ${c.a} hoort ${fmt(va)}. Kijk goed naar de verticale as.`, fb: 'Kijk naar de getallen bij de staven en naar het begin van de as.',
    beeld: { type: 'staaf', titel: c.titel, staven, start }, beeldNa: { type: 'staaf', titel: c.titel, staven, start, toonNul: true } };
  if (r() < 0.6) {
    return Object.assign(basis, { tag: 'echt verschil', big: `Hoeveel procent is het getal van ${c.a} hoger dan dat van ${c.b}?`, answer: echt,
      stap1: { titel: 'Kijk naar de as', vraag: `De staaf van ${c.a} is veel hoger. Waardoor lijkt het verschil zo groot?`, hint: 'Kijk waar de verticale as begint.',
        opties: schud(r, [{ t: 'De verticale as begint niet bij 0', ok: true }, { t: 'De staven zijn te breed', fb: 'De breedte is voor beide staven gelijk. Kijk naar de as.' },
          { t: 'De getallen bij de staven kloppen niet', fb: 'De getallen kloppen. Kijk waar de as begint.' }]) },
      hint2: `Reken met de echte getallen: (${fmt(va)} − ${fmt(vb)}) : ${fmt(vb)} × 100%.`,
      fouten: [{ v: (keer - 1) * 100, msg: 'Je rekent met de hoogte van de staven. Reken met de echte getallen bij de staven.' },
        { v: (va - vb) / va * 100, msg: `Je vergelijkt met ${c.b}. Deel dus door ${fmt(vb)}.` }, { v: (va - vb) / vb, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' }],
      uit: `(${fmt(va)} − ${fmt(vb)}) : ${fmt(vb)} × 100% ≈ ${fmt(echt, 1)}%. De staaf is wel ${fmt(keer)} keer zo hoog, omdat de as bij ${fmt(start)} begint`,
      kort: `echt verschil: ${fmt(vb)} en ${fmt(va)}` }, PCT);
  }
  return Object.assign(basis, { tag: 'hoogte van de staven', big: `Hoeveel keer zo hoog is de staaf van ${c.a} als de staaf van ${c.b}?`, answer: keer,
    eenheid: 'keer', tol: 0.05, bijna: 0.3, afrond: 'Rond af op één decimaal.', opdracht: 'Rond af op één decimaal',
    stap1: { titel: 'Meet de staven', vraag: 'Hoe hoog is een staaf in dit diagram?', hint: `De as begint bij ${fmt(start)}. De staaf begint dus ook daar.`,
      opties: schud(r, [{ t: `het getal min ${fmt(start)}`, ok: true }, { t: 'het getal zelf', fb: `De as begint bij ${fmt(start)}. Het stuk onder ${fmt(start)} is niet getekend.` }]) },
    hint2: `De staven zijn ${fmt(va - start)} en ${fmt(vb - start)} hoog. Deel die door elkaar.`,
    fouten: [{ v: va / vb, msg: `Dit is de verhouding van de echte getallen. De staven beginnen bij ${fmt(start)}: trek dat er eerst af.` }],
    uit: `(${fmt(va)} − ${fmt(start)}) : (${fmt(vb)} − ${fmt(start)}) = ${fmt(va - start)} : ${fmt(vb - start)} = ${fmt(keer)}. In het echt is het maar ${fmt(echt, 1)}% meer`,
    kort: `staven: ${fmt(vb)} en ${fmt(va)}, as vanaf ${fmt(start)}` });
}


/* ---------- 13. Gegevens uit een artikel ---------- */
function g13(r) {
  if (r() < 0.5) {
    const c = kies(r, [{ wat: 'het festival', wie: 'bezoekers', min: 20000, max: 60000 }, { wat: 'het zwembad', wie: 'bezoekers', min: 40000, max: 90000 }, { wat: 'de bibliotheek', wie: 'leden', min: 3000, max: 9000 }]);
    const oud = 50 * int(r, c.min / 50, c.max / 50), p = een(r, 3, 24) * kies(r, [1, 1, -1]), nieuw = Math.round(oud * (1 + p / 100)), echt = (nieuw - oud) / oud * 100, jaar = kies(r, [2024, 2025]);
    return Object.assign({ tag: 'artikel: verandering', ask: `Uit de krant: “In ${jaar} had ${c.wat} ${fmt(oud)} ${c.wie}. Een jaar later waren het er ${fmt(nieuw)}.”`, big: `Hoeveel procent is het aantal ${c.wie} ${nieuw > oud ? 'gestegen' : 'gedaald'}?`, answer: echt,
      stap1: { titel: 'Zoek OUD en NIEUW', vraag: 'Welk getal is OUD (100%)?', hint: 'OUD is het getal van het eerste jaar.',
        opties: schud(r, [{ t: fmt(oud), ok: true }, { t: fmt(nieuw), fb: 'Dat is het getal van later: NIEUW.' }, { t: fmt(Math.abs(nieuw - oud)), fb: 'Dat is het verschil, niet het begin.' }]) },
      hint2: `(${fmt(nieuw)} − ${fmt(oud)}) : ${fmt(oud)} × 100%`,
      fouten: [{ v: (nieuw - oud) / nieuw * 100, msg: 'Je deelt door NIEUW. Deel door OUD: het getal van het eerste jaar.' }, { v: (nieuw - oud) / oud, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' }, { v: nieuw - oud, msg: 'Dat is het verschil in aantallen. Reken het om naar procenten.' }],
      uit: `(${fmt(nieuw)} − ${fmt(oud)}) : ${fmt(oud)} × 100% ≈ ${fmt(echt, 1)}%`, kort: `artikel: ${fmt(oud)} → ${fmt(nieuw)}`,
      beeld: strook([{ naam: String(jaar), waarde: oud, tekst: fmt(oud) }, { naam: String(jaar + 1), waarde: nieuw, tekst: fmt(nieuw) }], { noot: 'OUD is 100%' }),
      beeldNa: strook([{ naam: String(jaar), waarde: oud, tekst: fmt(oud) }, { naam: String(jaar + 1), waarde: nieuw, tekst: fmt(nieuw) }], { noot: `verandering ${fmt(echt, 1)}%` }) }, PCT);
  }
  const tot = 25 * int(r, 30, 80), a = 5 * int(r, Math.ceil(tot / 20), Math.floor(tot / 10)), b = 5 * int(r, Math.ceil(tot / 25), Math.floor(tot / 12)), rest = tot - a - b, echt = rest / tot * 100;
  return Object.assign({ tag: 'artikel: de rest', ask: `Uit de schoolkrant: “Onze school heeft ${fmt(tot)} leerlingen. ${fmt(a)} leerlingen komen op de fiets en ${fmt(b)} met de bus. De rest komt lopend.”`, big: 'Hoeveel procent van de leerlingen komt lopend?', answer: echt,
    stap1: { titel: 'Wat reken je eerst uit?', vraag: 'Het aantal lopers staat niet in het artikel. Hoe vind je het?', hint: 'De rest is alles min de fietsers en de busleerlingen.',
      opties: schud(r, [{ t: `${fmt(tot)} − ${fmt(a)} − ${fmt(b)}`, ok: true }, { t: `${fmt(a)} − ${fmt(b)}`, fb: 'Dat is het verschil tussen fiets en bus. Begin bij alle leerlingen.' }, { t: `${fmt(a)} + ${fmt(b)}`, fb: 'Dat zijn de leerlingen die níet lopen.' }]) },
    hint2: `${fmt(rest)} : ${fmt(tot)} × 100%`,
    fouten: [{ v: (a + b) / tot * 100, msg: 'Dat is het percentage dat níet loopt. Reken met de rest.' }, { v: rest / tot, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' }, { v: rest, msg: 'Dat is het aantal lopers. Reken het om naar procenten.' }],
    uit: `${fmt(tot)} − ${fmt(a)} − ${fmt(b)} = ${fmt(rest)}; ${fmt(rest)} : ${fmt(tot)} × 100% ≈ ${fmt(echt, 1)}%`, kort: `artikel: ${fmt(rest)} van ${fmt(tot)}`,
    beeld: strook([{ naam: 'alle leerlingen', waarde: tot, tekst: fmt(tot) }, { naam: 'fiets', waarde: a, tekst: fmt(a) }, { naam: 'bus', waarde: b, tekst: fmt(b) }, { naam: 'lopend', waarde: null, tekst: '?' }]),
    beeldNa: strook([{ naam: 'alle leerlingen', waarde: tot, tekst: fmt(tot) }, { naam: 'fiets', waarde: a, tekst: fmt(a) }, { naam: 'bus', waarde: b, tekst: fmt(b) }, { naam: 'lopend', waarde: rest, tekst: fmt(rest) }]) }, PCT);
}

/* ---------- 14. Misleidende gegevens: absoluut of relatief ---------- */
function g14(r) {
  const c = kies(r, [{ A: 'school A', B: 'school B', wie: 'leerlingen', wat: 'zakten voor het examen', kop: 'gezakt' }, { A: 'Groningen', B: 'Zwolle', wie: 'inwoners', wat: 'fietsen dagelijks naar hun werk', kop: 'fietsers' }, { A: 'supermarkt A', B: 'supermarkt B', wie: 'klanten', wat: 'gaven een klacht', kop: 'klachten' }]);
  let ta, na, tb, nb;
  do { ta = 50 * int(r, 6, 20); tb = 50 * int(r, 2, 6); na = int(r, 4, 25) * ta / 100; nb = int(r, 4, 30) * tb / 100; } while (!(na > nb && na / ta < nb / tb) || !Number.isInteger(na) || !Number.isInteger(nb));
  const echt = nb / tb * 100;
  return Object.assign({ tag: 'absoluut of relatief', ask: `Van de ${fmt(ta)} ${c.wie} van ${c.A} ${c.wat}: ${fmt(na)}. Van de ${fmt(tb)} ${c.wie} van ${c.B}: ${fmt(nb)}. Een krant kopt: “${c.A} heeft de meeste ${c.kop}.”`, big: `Hoeveel procent van de ${c.wie} van ${c.B} ${c.wat}?`, answer: echt,
    stap1: { titel: 'Absoluut of relatief?', vraag: `Waar is het aandeel ${c.kop} (in procent) het grootst?`, hint: 'Vergelijk niet de aantallen, maar het deel van het totaal.',
      opties: schud(r, [{ t: c.B, ok: true }, { t: c.A, fb: `${c.A} heeft absoluut meer, maar ook veel meer ${c.wie}. Reken de percentages uit.` }, { t: 'even groot', fb: 'Reken beide percentages uit en vergelijk ze.' }]) },
    hint2: `${fmt(nb)} : ${fmt(tb)} × 100%`,
    fouten: [{ v: na / ta * 100, msg: `Dat is het percentage van ${c.A}. De vraag gaat over ${c.B}.` }, { v: nb / ta * 100, msg: `Deel door het aantal ${c.wie} van ${c.B}.` }, { v: nb / tb, msg: 'Vermenigvuldig nog met 100. Dan heb je procenten.' }],
    uit: `${c.B}: ${fmt(nb)} : ${fmt(tb)} × 100% = ${fmt(echt, 1)}%. ${c.A}: ${fmt(na / ta * 100, 1)}%. De kop is misleidend: absoluut meer, relatief minder`, kort: `${fmt(na)}/${fmt(ta)} tegen ${fmt(nb)}/${fmt(tb)}`,
    beeld: { type: 'staaf', titel: `Aantal ${c.kop}`, staven: [{ naam: c.A, waarde: na }, { naam: c.B, waarde: nb }], start: 0 },
    beeldNa: { type: 'staaf', titel: `Aantal ${c.kop}`, staven: [{ naam: c.A, waarde: na }, { naam: c.B, waarde: nb }], start: 0, toonNul: true } }, PCT);
}

/* ---------- 15. Promille en verhoudingen ---------- */
const PROM = { eenheid: '‰', tol: 0.05, bijna: 0.6, afrond: 'Rond af op één decimaal. Rond tussendoor niet af.', opdracht: 'Rond af op één decimaal' };
function g15(r) {
  const soort = kies(r, ['deel', 'hoeveel', 'verdeel', 'schaal']);
  if (soort === 'deel') {
    const p = kies(r, [0.5, 1.5, 2, 2.5, 3, 4, 8, 12]), n = kies(r, [12000, 24000, 4500, 80000, 150000]), a = p / 1000 * n;
    const ask = kies(r, [`Een gemeente heeft ${fmt(n)} inwoners. Van hen is ${fmt(p)}‰ ouder dan 95 jaar.`, `Een fabriek maakt ${fmt(n)} lampen. Van de lampen is ${fmt(p)}‰ kapot.`]);
    return Object.assign({ tag: 'promille', ask, big: 'Hoeveel is dat?', answer: a,
      stap1: { titel: 'Kies het getal', vraag: 'Met welk getal vermenigvuldig je?', hint: 'Promille (‰) betekent: per duizend. Deel door 1000.',
        opties: [{ t: fmt(p / 1000), ok: true }, { t: fmt(p / 100), fb: 'Dat is procent: per honderd. Promille is per duizend.' }, { t: fmt(p), fb: 'Deel het promillage eerst door 1000.' }] },
      hint2: `Reken uit: ${fmt(p / 1000)} × ${fmt(n)}.`,
      fouten: [{ v: p / 100 * n, msg: 'Je rekent met procent. Promille is per duizend: deel door 1000.' }, { v: p * n, msg: 'Deel het promillage eerst door 1000.' }],
      uit: `${fmt(p)}‰ van ${fmt(n)} = ${fmt(p / 1000)} × ${fmt(n)} = ${fmt(a, 1)}`, kort: `${fmt(p)}‰ van ${fmt(n)}`,
      beeld: strook([{ naam: 'geheel', waarde: n }, { naam: 'deel', waarde: null }], { noot: `het deel is ${fmt(p)}‰ van het geheel`, refTekst: '1000‰' }),
      beeldNa: strook([{ naam: 'geheel', waarde: n }, { naam: 'deel', waarde: a, tekst: fmt(a, 0) }], { noot: `${fmt(p)}‰ van ${fmt(n)}`, refTekst: '1000‰' }) }, HEEL);
  }
  if (soort === 'hoeveel') {
    const g = kies(r, [1000, 2500, 4000, 8000, 20000]), d = int(r, 2, 40), a = d / g * 1000;
    return Object.assign({ tag: 'hoeveel promille', ask: `Bij een controle worden ${fmt(g)} auto’s gecontroleerd. ${fmt(d)} bestuurders hebben te veel gedronken.`, big: 'Hoeveel promille is dat?', answer: a,
      stap1: { titel: 'Zoek het geheel', vraag: 'Welk getal is het geheel?', hint: 'Het geheel is alles wat gecontroleerd is.',
        opties: [{ t: fmt(g), ok: true }, { t: fmt(d), fb: 'Dat is het deel.' }] },
      hint2: 'Reken uit: deel : geheel × 1000‰.',
      fouten: [{ v: d / g * 100, msg: 'Dat is in procent. Vermenigvuldig met 1000 voor promille.' }, { v: g / d * 1000, msg: 'Je deelt door het deel. Deel door het geheel.' }],
      uit: `${fmt(d)} : ${fmt(g)} × 1000‰ = ${fmt(a, 1)}‰`, kort: `${fmt(d)} van ${fmt(g)}`,
      beeld: strook([{ naam: 'geheel', waarde: g }, { naam: 'deel', waarde: d }], { noot: 'het deel is ?‰ van het geheel', refTekst: '1000‰' }),
      beeldNa: strook([{ naam: 'geheel', waarde: g }, { naam: 'deel', waarde: d }], { noot: `het deel is ${fmt(a, 1)}‰ van het geheel`, refTekst: '1000‰' }) }, PROM);
  }
  if (soort === 'verdeel') {
    const a = int(r, 1, 5), b = int(r, 2, 7), ab = a + b, tot = ab * kies(r, [12, 15, 20, 25, 30, 40]), x = tot / ab * a;
    if (a === b) return g15(r);
    return Object.assign({ tag: 'verhouding', ask: `Sanne en Jim verdienen samen € ${fmt(tot)} met een klus. Ze verdelen het geld in de verhouding ${a} : ${b}.`, big: 'Hoeveel euro krijgt Sanne?', answer: x, eenheid: '€',
      stap1: { titel: 'Tel de delen', vraag: 'In hoeveel gelijke delen verdeel je het bedrag?', hint: `Tel de getallen van de verhouding op.`,
        opties: [{ t: String(ab), ok: true }, { t: String(a), fb: 'Tel beide getallen van de verhouding op.' }, { t: String(a * b), fb: 'Je moet de delen optellen, niet vermenigvuldigen.' }] },
      hint2: `Eén deel = € ${fmt(tot)} : ${ab}. Sanne krijgt ${a} delen.`,
      fouten: [{ v: tot / a, msg: 'Deel door het totaal aantal delen, niet door het deel van Sanne.' }, { v: tot / ab * b, msg: 'Dat is het bedrag van Jim.' }, { v: tot / ab, msg: 'Dat is één deel. Sanne krijgt er meer.' }],
      uit: `€ ${fmt(tot)} : ${ab} = € ${fmt(tot / ab)} per deel. Sanne: ${a} × € ${fmt(tot / ab)} = € ${fmt(x)}`, kort: `€ ${fmt(tot)} in ${a} : ${b}`,
      beeld: strook([{ naam: 'samen', waarde: tot, tekst: '€ ' + fmt(tot) }, { naam: 'Sanne', waarde: null }], { noot: `verhouding ${a} : ${b}`, refTekst: 'samen' }),
      beeldNa: strook([{ naam: 'samen', waarde: tot, tekst: '€ ' + fmt(tot) }, { naam: 'Sanne', waarde: x, tekst: '€ ' + fmt(x) }], { noot: `${a} van de ${ab} delen`, refTekst: 'samen' }) }, HEEL, { eenheid: '€', tol: 0.005, bijna: 0, opdracht: 'Geef het bedrag in euro' });
  }
  const p = kies(r, [4, 6, 8]), n = kies(r, [3, 10, 12, 14, 18].filter(x => x !== p)), meel = kies(r, [200, 250, 300, 360]), a = meel / p * n;
  return Object.assign({ tag: 'verhouding', ask: `Een recept voor ${p} personen gebruikt ${meel} gram meel. Je kookt voor ${n} personen.`, big: 'Hoeveel gram meel heb je nodig?', answer: a,
    stap1: { titel: 'Per persoon', vraag: 'Wat reken je eerst uit?', hint: 'Reken eerst uit hoeveel meel er voor één persoon nodig is.',
      opties: [{ t: `${meel} : ${p}`, ok: true }, { t: `${meel} × ${p}`, fb: 'Dan krijg je meel voor veel meer mensen. Deel door het aantal personen.' }, { t: `${meel} + ${n - p}`, fb: 'Je moet vermenigvuldigen, niet optellen.' }] },
    hint2: `Per persoon: ${meel} : ${p} = ${fmt(meel / p, 2)} gram. Dan keer ${n}.`,
    fouten: [{ v: meel + (n - p), msg: 'In een verhouding vermenigvuldig je, je telt niet op.' }, { v: meel / n * p, msg: 'Andersom: voor meer personen heb je meer meel nodig.' }],
    uit: `${meel} : ${p} × ${n} = ${fmt(a, 1)} gram`, kort: `${meel} g voor ${p}, voor ${n}`,
    beeld: strook([{ naam: `${p} pers.`, waarde: meel, tekst: meel + ' g' }, { naam: `${n} pers.`, waarde: null }], { noot: 'meel in gram', refTekst: `${p} pers.` }),
    beeldNa: strook([{ naam: `${p} pers.`, waarde: meel, tekst: meel + ' g' }, { naam: `${n} pers.`, waarde: a, tekst: fmt(a, 0) + ' g' }], { noot: 'meel in gram', refTekst: `${p} pers.` }) }, HEEL);
}

/* ---------- leerpad ---------- */
const LEVELS = [
  { id: 1, groep: 'Voorkennis', title: 'Deel en geheel', desc: 'Reken een deel uit met een percentage. Of reken uit hoeveel procent een deel is.', ex: '35% van 240 = 0,35 × 240', maak: g1 },
  { id: 2, groep: 'Rekenen met procenten', title: 'Procentuele verandering', desc: 'Iets wordt meer of minder. Hoeveel procent is dat?', ex: '(NIEUW − OUD) : OUD × 100%', maak: g2 },
  { id: 12, title: 'Korting en prijsverhoging', desc: 'Bereken de nieuwe prijs na korting of een prijsverhoging. Rond af op centen.', ex: '24% korting → 76% → × 0,76', maak: gK },
  { id: 3, title: 'Meer of minder dan', desc: 'Vergelijk twee getallen. Let op welk getal 100% is.', ex: '(A − B) : B × 100%', maak: g3 },
  { id: 4, title: 'Vermenigvuldigingsfactor', desc: 'Van procenten naar een factor en terug.', ex: '8% erbij → × 1,08', maak: g4 },
  { id: 5, title: 'Twee veranderingen na elkaar', desc: 'Eerst de ene verandering, dan de andere. Vermenigvuldig de factoren.', ex: '× 1,2 en × 1,5 → × 1,8', maak: g5 },
  { id: 6, title: 'Terugrekenen naar OUD', desc: 'Je weet de nieuwe waarde. Wat was de oude waarde?', ex: 'OUD = NIEUW : factor', maak: g6 },
  { id: 7, title: 'Van deel naar totaal', desc: 'Je weet een deel en het percentage. Hoe groot is het totaal?', ex: 'TOTAAL = DEEL : 0,4', maak: g7 },
  { id: 15, title: 'Promille en verhoudingen', desc: 'Rekenen per duizend, verdelen in een verhouding en een recept omrekenen.', ex: '3‰ = 0,003 · verdeel 2 : 3', maak: g15 },
  { id: 8, title: 'Procent of procentpunt', desc: 'Een percentage verandert. Hoeveel procentpunt is dat? En hoeveel procent?', ex: 'van 20% naar 25% = 5 procentpunt', maak: g8 },
  { id: 9, groep: 'Tabellen en diagrammen', title: 'Interpoleren en extrapoleren', desc: 'Schat een waarde die niet in de tabel staat.', ex: 'tussen twee jaren, of erbuiten', maak: g9 },
  { id: 10, title: 'Misleidende diagrammen', desc: 'Een diagram kan een verschil groter laten lijken. Reken het echte verschil uit.', ex: 'begint de as bij 0?', maak: g10 },
  { id: 13, title: 'Gegevens uit een artikel', desc: 'Haal de getallen uit een kort artikel en reken met procenten.', ex: 'OUD, NIEUW of de rest', maak: g13 },
  { id: 14, title: 'Misleidende gegevens', desc: 'Meer in aantal is niet altijd meer in procent. Vergelijk relatief.', ex: 'absoluut of relatief?', maak: g14 },
  { id: 11, groep: 'Herhalen', title: 'Alles door elkaar', desc: 'Alle onderdelen door elkaar. Bepaal zelf welke aanpak past.', ex: 'gemengd', maak: null }
];
function maak(id, r) {
  r = r || Math.random;
  // Alles door elkaar (id 11) kiest een ander onderdeel. Onderdelen worden op id gezocht, niet op plaats in de lijst.
  const bron = id === 11 ? kies(r, LEVELS.filter(l => l.maak).map(l => l.id)) : id, q = LEVELS.find(l => l.id === bron).maak(r);
  q.level = bron;
  q.stap1.opties = q.stap1.opties.filter((o, i, alle) => o.ok || !alle.some((x, k) => x.t === o.t && (x.ok || k < i)));
  q.fouten = (q.fouten || []).filter(f => Number.isFinite(f.v) && Math.abs(Math.abs(f.v) - Math.abs(q.answer)) > Math.max(q.tol, q.bijna || 0));
  return q;
}

/* ---------- nakijken ---------- */
function beoordeel(q, raw) {
  if (String(raw).trim() === '') return { status: 'leeg', msg: 'Vul een getal in.' };
  const v = lees(raw);
  if (!Number.isFinite(v)) return { status: 'ongeldig', msg: 'Typ alleen een getal, bijvoorbeeld 12,5.' };
  const w = q.teken ? v : Math.abs(v), doel = q.teken ? q.answer : Math.abs(q.answer), eps = 1e-9;
  if (Math.abs(w - doel) <= q.tol + eps) return { status: 'goed', msg: '' };
  if (q.teken && Math.abs(Math.abs(v) - Math.abs(q.answer)) <= q.tol + eps)
    return { status: 'fout', msg: 'Het getal klopt, maar het teken niet. Is de factor kleiner dan 1? Dan is het een afname: zet er een min voor.' };
  for (const f of q.fouten) {
    const fv = q.teken ? f.v : Math.abs(f.v);
    if (Math.abs(w - fv) <= Math.max(q.tol, Math.abs(fv) * 0.002) + eps) return { status: 'fout', msg: f.msg };
  }
  if (q.bijna && Math.abs(w - doel) <= q.bijna + eps) return { status: 'fout', msg: 'Bijna. ' + q.afrond };
  return { status: 'fout', msg: q.fb || 'Kijk nog eens naar de stap hierboven en reken het opnieuw uit.' };
}

return { LEVELS, maak, beoordeel, fmt, euro, lees, rond, maakRng, schat, perJaar, pctTekst };
});
