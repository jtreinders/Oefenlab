/* =====================================================================
   Bindingen en roosters – model (zonder tekenen, ook te testen met Node)

   STOFFEN: tien stoffen met hun rooster, bindingen en eigenschappen.
   rooster(id): de posities van de deeltjes (in pm) en de bindingen die getekend worden.
   Daarna: databanken en vraaggeneratoren voor Oefenen.
   Smelt- en kookpunten: tabelwaarden bij standaarddruk, afgerond.
   ===================================================================== */
import {getalGoed, leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const NA = 6.022e23;

/* kleuren in de stijl van gedeeld/deeltjes.js; r = getekende straal (pm) */
export const DEELTJES = {
  cu: {naam: 'koperatoom (atoomrest)', f: 'Cu', kleur: '#c97a42', r: 120},
  fe: {naam: 'ijzeratoom (atoomrest)', f: 'Fe', kleur: '#9aa3ad', r: 118},
  zn: {naam: 'zinkatoom (atoomrest)', f: 'Zn', kleur: '#6f7f8f', r: 140},
  na: {naam: 'natriumion', f: 'Na⁺', kleur: '#2d9a48', r: 95},
  cl: {naam: 'chloride-ion', f: 'Cl⁻', kleur: '#7a2d8f', r: 170},
  mg: {naam: 'magnesiumion', f: 'Mg²⁺', kleur: '#b9c6d3', r: 70},
  o2m: {naam: 'oxide-ion', f: 'O²⁻', kleur: '#e8343c', r: 135},
  i: {naam: 'joodatoom', f: 'I', kleur: '#8a4cc4', r: 115},
  c: {naam: 'koolstofatoom', f: 'C', kleur: '#4a4a4a', r: 60},
  o: {naam: 'zuurstofatoom', f: 'O', kleur: '#e8343c', r: 62},
  h: {naam: 'waterstofatoom', f: 'H', kleur: '#ffffff', r: 32},
  si: {naam: 'siliciumatoom', f: 'Si', kleur: '#d9b36a', r: 80},
  e: {naam: 'vrij elektron', f: 'e⁻', kleur: '#1f5fae', r: 18},
  n: {naam: 'stikstofatoom', f: 'N', kleur: '#3050f8', r: 60},
  f: {naam: 'fluooratoom', f: 'F', kleur: '#7cc94a', r: 55},
  b: {naam: 'booratoom', f: 'B', kleur: '#f0a0a0', r: 65},
  s: {naam: 'zwavelatoom', f: 'S', kleur: '#e6c32e', r: 85},
  p: {naam: 'fosforatoom', f: 'P', kleur: '#ff8000', r: 85},
  cla: {naam: 'chlooratoom', f: 'Cl', kleur: '#1fb81f', r: 85},
};

/* binnen: binding binnen de deeltjes · tussen: binding tussen de deeltjes */
export const STOFFEN = [
  {id: 'cu', naam: 'Koper', formule: 'Cu(s)', soort: 'metaal', rooster: 'metaalrooster (fcc)', binnen: '–', tussen: 'metaalbinding', smelt: 1085, kook: 2562,
    geleidVast: 'ja (vrije elektronen)', geleidVloeibaar: 'ja', vervormbaar: 'ja', water: 'lost niet op', schuif: 'metaal'},
  {id: 'fe', naam: 'IJzer', formule: 'Fe(s)', soort: 'metaal', rooster: 'metaalrooster (bcc)', binnen: '–', tussen: 'metaalbinding', smelt: 1538, kook: 2861,
    geleidVast: 'ja (vrije elektronen)', geleidVloeibaar: 'ja', vervormbaar: 'ja', water: 'lost niet op', schuif: 'metaal'},
  {id: 'messing', naam: 'Messing (koper + zink)', formule: 'legering van Cu en Zn', soort: 'legering', rooster: 'metaalrooster met grotere zinkatomen', binnen: '–', tussen: 'metaalbinding', smelt: 'ongeveer 900–940', kook: null,
    geleidVast: 'ja', geleidVloeibaar: 'ja', vervormbaar: 'minder dan koper; harder', water: 'lost niet op', schuif: 'legering'},
  {id: 'nacl', naam: 'Natriumchloride (keukenzout)', formule: 'NaCl(s)', soort: 'zout', rooster: 'ionrooster', binnen: '–', tussen: 'ionbinding', smelt: 801, kook: 1465,
    geleidVast: 'nee (ionen zitten vast)', geleidVloeibaar: 'ja (vrije ionen)', vervormbaar: 'nee, bros', water: 'lost goed op; de oplossing geleidt', schuif: 'zout'},
  {id: 'mgo', naam: 'Magnesiumoxide', formule: 'MgO(s)', soort: 'zout', rooster: 'ionrooster', binnen: '–', tussen: 'ionbinding (sterker: ladingen 2+ en 2−)', smelt: 2852, kook: 3600,
    geleidVast: 'nee', geleidVloeibaar: 'ja', vervormbaar: 'nee, bros', water: 'lost slecht op', schuif: 'zout'},
  {id: 'i2', naam: 'Jood', formule: 'I₂(s)', soort: 'moleculaire stof', rooster: 'molecuulrooster', binnen: 'atoombinding', tussen: 'vanderwaalsbinding', smelt: 114, kook: 184,
    geleidVast: 'nee', geleidVloeibaar: 'nee', vervormbaar: 'nee, bros', water: 'lost slecht op (hydrofoob); goed in wasbenzine'},
  {id: 'co2', naam: 'Koolstofdioxide (droogijs)', formule: 'CO₂(s)', soort: 'moleculaire stof', rooster: 'molecuulrooster', binnen: 'atoombinding', tussen: 'vanderwaalsbinding', smelt: 'sublimeert bij −78', kook: null,
    geleidVast: 'nee', geleidVloeibaar: 'nee', vervormbaar: 'nee', water: 'lost matig op'},
  {id: 'ijs', naam: 'Water (ijs)', formule: 'H₂O(s)', soort: 'moleculaire stof', rooster: 'molecuulrooster', binnen: 'atoombinding (polair)', tussen: 'waterstofbruggen (en vanderwaalsbinding)', smelt: 0, kook: 100,
    geleidVast: 'nee', geleidVloeibaar: 'nauwelijks (zuiver water)', vervormbaar: 'nee, bros', water: '–', hbrug: true},
  {id: 'diamant', naam: 'Diamant (koolstof)', formule: 'C(s)', soort: 'atoomrooster (netwerk)', rooster: 'atoomrooster', binnen: '–', tussen: 'atoombinding in een 3D-netwerk', smelt: 'boven 3500', kook: null,
    geleidVast: 'nee', geleidVloeibaar: '–', vervormbaar: 'nee; heel hard', water: 'lost niet op'},
  {id: 'sio2', naam: 'Siliciumdioxide (zand, kwarts)', formule: 'SiO₂(s)', soort: 'atoomrooster (netwerk)', rooster: 'atoomrooster (hier als cristobaliet)', binnen: '–', tussen: 'atoombinding in een 3D-netwerk', smelt: 1713, kook: 2950,
    geleidVast: 'nee', geleidVloeibaar: 'nee', vervormbaar: 'nee; hard', water: 'lost niet op'},
];
export const stof = id => STOFFEN.find(s => s.id === id);

/* ---------- roosters (posities in pm) ---------- */
const key = p => p.map(v => Math.round(v)).join(',');
function uniek(lijst) { const m = new Map(); for (const d of lijst) m.set(key(d.p) + d.t, d); return [...m.values()]; }
export function fcc(a, n = 2, t = 'cu') {
  const uit = [], basis = [[0, 0, 0], [.5, .5, 0], [.5, 0, .5], [0, .5, .5]];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= n; k++)
    for (const b of basis) { const p = [(i + b[0]) * a, (j + b[1]) * a, (k + b[2]) * a]; if (p.every(v => v <= n * a + 1e-6)) uit.push({t, p}); }
  return uniek(uit);
}
export function bcc(a, n = 2, t = 'fe') {
  const uit = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= n; k++) {
    uit.push({t, p: [i * a, j * a, k * a]});
    if (i < n && j < n && k < n) uit.push({t, p: [(i + .5) * a, (j + .5) * a, (k + .5) * a]});
  }
  return uit;
}
export function steenzout(a, n = 4, kat = 'na', an = 'cl') {
  const uit = [], d = a / 2;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) uit.push({t: (i + j + k) % 2 ? an : kat, p: [i * d, j * d, k * d]});
  return uit;
}
/* diamantrooster: fcc + fcc verschoven over (¼,¼,¼); bindingen tussen buren op a·√3/4 */
export function diamant(a, t = 'c') {
  const pos = [];
  for (const d of fcc(a, 1, t)) { pos.push(d); const q = d.p.map(v => v + a / 4); if (q.every(v => v <= a + 1e-6)) pos.push({t, p: q}); }
  const L = a * Math.sqrt(3) / 4, bind = [];
  for (let i = 0; i < pos.length; i++) for (let j = i + 1; j < pos.length; j++) if (Math.abs(afstand(pos[i].p, pos[j].p) - L) < 1) bind.push([i, j]);
  // hoekatomen zonder binding binnen dit blok weglaten
  const heeft = new Set(bind.flat()), nieuw = new Map(), deeltjes = [];
  pos.forEach((d, i) => { if (heeft.has(i)) { nieuw.set(i, deeltjes.length); deeltjes.push(d); } });
  return {deeltjes, bindingen: bind.map(([i, j]) => [nieuw.get(i), nieuw.get(j)]), buur: L};
}
export const afstand = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);

/* SiO₂ als cristobaliet: Si op diamantplaatsen, O midden tussen twee Si */
export function cristobaliet(a = 716) {
  const d = diamant(a, 'si'), deeltjes = [...d.deeltjes], bind = [];
  for (const [i, j] of d.bindingen) {
    const m = d.deeltjes[i].p.map((v, k) => (v + d.deeltjes[j].p[k]) / 2);
    deeltjes.push({t: 'o', p: m}); const o = deeltjes.length - 1; bind.push([i, o], [o, j]);
  }
  return {deeltjes, bindingen: bind};
}
/* molecuulrooster: moleculen op fcc-plaatsen, gericht langs de lichaamsdiagonalen (zoals in vast CO₂) */
const RICHT = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(x => x / Math.sqrt(3)));
export function molecuulrooster(soort) {
  const a = soort === 'i2' ? 700 : 562, plaatsen = fcc(a, 1, 'x'), deeltjes = [], bind = [];
  const basis = [[0, 0, 0], [.5, .5, 0], [.5, 0, .5], [0, .5, .5]];
  plaatsen.forEach(pl => {
    const f = pl.p.map(v => (v / a) % 1 + 1e-9), idx = basis.findIndex(b => b.every((x, k) => Math.abs(Math.abs(x - f[k]) % 1) < 1e-3 || Math.abs(Math.abs(x - f[k]) - 1) < 1e-3));
    const r = RICHT[Math.max(0, idx)];
    if (soort === 'i2') {
      const h = 133; const a1 = deeltjes.push({t: 'i', p: pl.p.map((v, k) => v + r[k] * h)}) - 1, a2 = deeltjes.push({t: 'i', p: pl.p.map((v, k) => v - r[k] * h)}) - 1; bind.push([a1, a2]);
    } else {
      const h = 116, c = deeltjes.push({t: 'c', p: pl.p}) - 1;
      const o1 = deeltjes.push({t: 'o', p: pl.p.map((v, k) => v + r[k] * h)}) - 1, o2 = deeltjes.push({t: 'o', p: pl.p.map((v, k) => v - r[k] * h)}) - 1; bind.push([c, o1], [c, o2]);
    }
  });
  return {deeltjes, bindingen: bind};
}
/* ijs (kubisch, Ic): O op diamantplaatsen; elk O–O-paar krijgt één H dichtbij één O (ijsregels via een Euler-oriëntatie) */
export function ijs(a = 635) {
  const d = diamant(a, 'o'), n = d.deeltjes.length, adj = Array.from({length: n + 1}, () => []);
  const randen = d.bindingen.map(([i, j], k) => ({i, j, k, rich: null}));
  randen.forEach(e => { adj[e.i].push(e); adj[e.j].push(e); });
  // knopen met oneven graad verbinden met een hulpknoop, zodat er een Euler-kring bestaat
  const extra = [];
  for (let v = 0; v < n; v++) if (adj[v].length % 2) { const e = {i: v, j: n, k: -1, rich: null, hulp: true}; adj[v].push(e); adj[n].push(e); extra.push(e); }
  const gebruikt = new Set();
  for (let s = 0; s <= n; s++) {
    if (!adj[s].some(e => !gebruikt.has(e))) continue;
    const stapel = [s];
    while (stapel.length) {
      const v = stapel.at(-1), e = adj[v].find(x => !gebruikt.has(x));
      if (!e) { stapel.pop(); continue; }
      gebruikt.add(e); const w = e.i === v ? e.j : e.i; e.rich = [v, w]; stapel.push(w);
    }
  }
  const deeltjes = d.deeltjes.map(x => ({...x})), bindingen = [], hbrug = [];
  const hAantal = new Array(n).fill(0);
  for (const e of randen) {
    const [van, naar] = e.rich, p = deeltjes[van].p, q = deeltjes[naar].p, f = 96 / d.buur;
    const h = deeltjes.push({t: 'h', p: p.map((v, k) => v + (q[k] - v) * f)}) - 1;
    bindingen.push([van, h]); hbrug.push([h, naar]); hAantal[van]++;
  }
  // randmoleculen met te weinig H krijgen er een die naar buiten wijst
  const mid = [a / 2, a / 2, a / 2];
  for (let v = 0; v < n; v++) while (hAantal[v] < 2) {
    const p = deeltjes[v].p, uit = p.map((x, k) => x - mid[k]), len = Math.hypot(...uit) || 1;
    const draai = hAantal[v] ? [uit[1], -uit[0], uit[2]] : uit, l2 = Math.hypot(...draai) || 1;
    const h = deeltjes.push({t: 'h', p: p.map((x, k) => x + draai[k] / l2 * 96)}) - 1; bindingen.push([v, h]); hAantal[v]++;
    void len;
  }
  return {deeltjes, bindingen, hbrug};
}
/* messing: koperrooster waarin ongeveer een derde van de atomen zink is (vaste keuze, zodat het beeld niet verspringt) */
export function messing(a = 369) {
  const d = fcc(a, 2, 'cu'); d.forEach((x, i) => { if ((i * 7) % 3 === 0) x.t = 'zn'; }); return d;
}
export function rooster(id) {
  switch (id) {
    case 'cu': return {deeltjes: fcc(361.5, 2, 'cu'), bindingen: [], elektronen: true, a: 361.5};
    case 'fe': return {deeltjes: bcc(286.7, 2, 'fe'), bindingen: [], elektronen: true, a: 286.7};
    case 'messing': return {deeltjes: messing(), bindingen: [], elektronen: true, a: 369};
    case 'nacl': return {deeltjes: steenzout(564.0, 4, 'na', 'cl'), bindingen: [], a: 564.0};
    case 'mgo': return {deeltjes: steenzout(421.2, 4, 'mg', 'o2m'), bindingen: [], a: 421.2};
    case 'i2': return molecuulrooster('i2');
    case 'co2': return molecuulrooster('co2');
    case 'ijs': return ijs();
    case 'diamant': return diamant(356.7, 'c');
    case 'sio2': return cristobaliet();
  }
}

/* =====================================================================
   Databanken voor Oefenen
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const schud = (a, rng) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* 1. Soort stof uit de formule */
export const FORMULES = [
  ['Fe', 'metaal'], ['Cu', 'metaal'], ['Al', 'metaal'], ['Na', 'metaal'], ['Mg', 'metaal'], ['Zn', 'metaal'], ['Ag', 'metaal'],
  ['NaCl', 'zout'], ['CaCl₂', 'zout'], ['K₂O', 'zout'], ['MgO', 'zout'], ['Al₂O₃', 'zout'], ['CuSO₄', 'zout'], ['Na₂CO₃', 'zout'], ['KNO₃', 'zout'], ['NH₄Cl', 'zout'], ['Fe₂O₃', 'zout'],
  ['CH₄', 'moleculaire stof'], ['H₂O', 'moleculaire stof'], ['NH₃', 'moleculaire stof'], ['CO₂', 'moleculaire stof'], ['C₂H₅OH', 'moleculaire stof'], ['C₆H₁₂O₆', 'moleculaire stof'],
  ['I₂', 'moleculaire stof'], ['N₂', 'moleculaire stof'], ['HCl', 'moleculaire stof'], ['SO₂', 'moleculaire stof'], ['S₈', 'moleculaire stof'], ['P₄', 'moleculaire stof'],
];
const SOORT_UITLEG = {
  metaal: 'Er zitten alleen metaalatomen in: een metaal, met metaalbinding.',
  zout: 'Er zitten metaal- en niet-metaalatomen in (of het ammoniumion): een zout, opgebouwd uit ionen.',
  'moleculaire stof': 'Er zitten alleen niet-metaalatomen in: een moleculaire stof, met atoombindingen in de moleculen.',
};
export function genSoort(rng = Math.random) {
  const [f, s] = kies(FORMULES, rng);
  return {soort: 'soort', formule: f, antwoord: s, uitleg: SOORT_UITLEG[s] + (f === 'NH₄Cl' ? ' Let op: NH₄⁺ is een ion van niet-metalen.' : ''), label: 'soort stof'};
}
/* 2. Bindingen in en tussen de deeltjes */
export const BINDINGEN = ['atoombinding', 'vanderwaalsbinding', 'waterstofbrug', 'metaalbinding', 'ionbinding'];
export function genWelkeBinding(rng = Math.random) {
  const v = kies([
    {vraag: 'Welke binding zit tussen de atomen in een watermolecuul?', goed: 'atoombinding'},
    {vraag: 'Welke binding houdt de ionen in vast natriumchloride bij elkaar?', goed: 'ionbinding'},
    {vraag: 'Welke binding houdt de atoomresten in koper bij elkaar?', goed: 'metaalbinding'},
    {vraag: 'Welke binding is er tussen methaanmoleculen (CH₄)?', goed: 'vanderwaalsbinding'},
    {vraag: 'Welke extra binding is er tussen ethanolmoleculen, naast de vanderwaalsbinding?', goed: 'waterstofbrug'},
    {vraag: 'Welke binding zit tussen de twee atomen in een joodmolecuul (I₂)?', goed: 'atoombinding'},
    {vraag: 'Welke binding is er tussen joodmoleculen in vast jood?', goed: 'vanderwaalsbinding'},
    {vraag: 'Welke binding houdt de Mg²⁺- en O²⁻-ionen in magnesiumoxide bij elkaar?', goed: 'ionbinding'},
    {vraag: 'Welke binding houdt de koolstofatomen in diamant bij elkaar?', goed: 'atoombinding'},
    {vraag: 'Welke extra binding is er tussen watermoleculen in ijs, naast de vanderwaalsbinding?', goed: 'waterstofbrug'},
  ], rng);
  return {soort: 'binding', ...v, opties: BINDINGEN, label: 'bindingstype'};
}
/* 3. Waterstofbruggen: tussen eigen moleculen alleen bij een OH- of NH-groep */
export const HBRUG = [
  ['water', 'H₂O', true, 'Water heeft OH-groepen.'], ['ammoniak', 'NH₃', true, 'Ammoniak heeft NH-groepen.'], ['methanol', 'CH₃OH', true, 'Methanol heeft een OH-groep.'],
  ['ethanol', 'C₂H₅OH', true, 'Ethanol heeft een OH-groep.'], ['azijnzuur', 'CH₃COOH', true, 'Azijnzuur heeft een OH-groep.'], ['methylamine', 'CH₃NH₂', true, 'Methylamine heeft een NH-groep.'],
  ['glucose', 'C₆H₁₂O₆', true, 'Glucose heeft vijf OH-groepen.'],
  ['methaan', 'CH₄', false, 'Methaan heeft geen OH- of NH-groep: alleen vanderwaalsbinding.'], ['koolstofdioxide', 'CO₂', false, 'CO₂ heeft geen H-atomen aan O of N.'],
  ['dimethylether', 'CH₃OCH₃', false, 'Dimethylether heeft wel een O-atoom, maar geen OH-groep: de H-atomen zitten aan C.'],
  ['trimethylamine', 'N(CH₃)₃', false, 'Trimethylamine heeft wel een N-atoom, maar geen NH-groep.'], ['propaan', 'C₃H₈', false, 'Propaan heeft geen OH- of NH-groep.'],
  ['propanon (aceton)', 'CH₃COCH₃', false, 'Propanon heeft een C=O-groep maar geen OH- of NH-groep. Met water kan het wel waterstofbruggen vormen, onderling niet.'],
];
export function genHbrug(rng = Math.random) { const [naam, f, ja, u] = kies(HBRUG, rng); return {soort: 'hbrug', naam, formule: f, antwoord: ja, uitleg: u, label: 'waterstofbrug'}; }
/* 4. Smelt- of kookpunt vergelijken: [stof A, stof B, eigenschap, waarde A, waarde B, reden goed, afleiders] */
export const VERGELIJK = [
  ['methaan (CH₄)', 'propaan (C₃H₈)', 'kookpunt', -161, -42, 'Propaan heeft een grotere molecuulmassa: sterkere vanderwaalsbinding.'],
  ['butaan (C₄H₁₀)', 'pentaan (C₅H₁₂)', 'kookpunt', -0.5, 36, 'Pentaan heeft een grotere molecuulmassa en een groter oppervlak: sterkere vanderwaalsbinding.'],
  ['water (H₂O)', 'diwaterstofsulfide (H₂S)', 'kookpunt', 100, -60, 'Tussen watermoleculen zijn waterstofbruggen; H₂S heeft geen OH-groep.'],
  ['ethanol (C₂H₅OH)', 'dimethylether (CH₃OCH₃)', 'kookpunt', 78, -24, 'Ethanol vormt waterstofbruggen (OH-groep); dimethylether niet. De molecuulmassa is gelijk.'],
  ['methanol (CH₃OH)', 'ethaan (C₂H₆)', 'kookpunt', 65, -89, 'Methanol vormt waterstofbruggen, ethaan niet.'],
  ['natriumchloride (NaCl)', 'magnesiumoxide (MgO)', 'smeltpunt', 801, 2852, 'De ionen in MgO hebben een lading van 2+ en 2−: de ionbinding is veel sterker.'],
  ['jood (I₂)', 'broom (Br₂)', 'smeltpunt', 114, -7, 'I₂ heeft een grotere molecuulmassa: sterkere vanderwaalsbinding.'],
  ['natrium (Na)', 'koper (Cu)', 'smeltpunt', 98, 1085, 'De metaalbinding in koper is veel sterker.'],
  ['natriumchloride (NaCl)', 'suiker (C₁₂H₂₂O₁₁)', 'smeltpunt', 801, 186, 'NaCl is een zout met sterke ionbinding; tussen suikermoleculen zitten zwakkere waterstofbruggen en vanderwaalsbinding.'],
];
export const REDEN_AFLEIDERS = ['De atoombindingen in de moleculen zijn sterker.', 'Een kleiner molecuul beweegt langzamer.', 'De stof met het hogere punt heeft minder elektronen.'];
export function genVergelijk(rng = Math.random) {
  const [a, b, wat, va, vb, reden] = kies(VERGELIJK, rng), omgedraaid = rng() < .5;
  const [A, B, VA, VB] = omgedraaid ? [b, a, vb, va] : [a, b, va, vb];
  const hoger = VA > VB ? A : B;
  return {soort: 'vergelijk', A, B, wat, VA, VB, hoger, reden, redenen: schud([reden, ...REDEN_AFLEIDERS], rng), label: 'smelt- en kookpunt'};
}
/* 5. Eigenschappen: juist of onjuist */
export const EIGENSCHAPPEN = [
  ['Koper geleidt stroom in vaste toestand.', true, 'In het metaalrooster bewegen de valentie-elektronen vrij.'],
  ['Vast keukenzout geleidt stroom.', false, 'In het ionrooster zitten de ionen vast. Er zijn geen vrij bewegende geladen deeltjes.'],
  ['Gesmolten keukenzout geleidt stroom.', true, 'In de vloeistof kunnen de ionen vrij bewegen.'],
  ['Een oplossing van keukenzout in water geleidt stroom.', true, 'In de oplossing bewegen de ionen vrij.'],
  ['Een oplossing van suiker in water geleidt stroom.', false, 'Suiker bestaat uit moleculen: er zijn geen geladen deeltjes.'],
  ['Een metaal is vervormbaar, omdat de lagen atoomresten kunnen verschuiven zonder dat het rooster breekt.', true, 'De vrije elektronen houden de atoomresten in elke positie bij elkaar.'],
  ['Een zout is bros, omdat bij verschuiven ionen met dezelfde lading tegenover elkaar komen.', true, 'Gelijke ladingen stoten elkaar af: het rooster breekt.'],
  ['Een legering is meestal zachter dan het zuivere metaal.', false, 'De andere atomen verstoren het rooster: de lagen schuiven minder makkelijk. Een legering is meestal harder.'],
  ['Moleculaire stoffen hebben meestal een lager smeltpunt dan zouten.', true, 'Tussen moleculen zitten zwakke bindingen; tussen ionen een sterke ionbinding.'],
  ['Bij het koken van water worden de atoombindingen in de watermoleculen verbroken.', false, 'Bij koken worden alleen de bindingen tussen de moleculen verbroken (waterstofbruggen en vanderwaalsbinding). De moleculen blijven heel.'],
  ['Diamant heeft een heel hoog smeltpunt, omdat alle atomen met atoombindingen aan elkaar vastzitten.', true, 'Diamant is één groot netwerk van atoombindingen.'],
  ['Hoe groter de lading van de ionen, hoe sterker de ionbinding.', true, 'De aantrekking hangt af van de lading en van de afstand tussen de ionen.'],
  ['Een stof met veel OH-groepen is meestal hydrofoob.', false, 'OH-groepen vormen waterstofbruggen met water: zo’n stof is hydrofiel.'],
];
export function genEigenschap(rng = Math.random) { const [t, j, u] = kies(EIGENSCHAPPEN, rng); return {soort: 'eigenschap', tekst: t, juist: j, uitleg: u, label: 'eigenschappen'}; }
/* 6. Welke binding wordt verbroken? En welke vergelijking hoort erbij? */
export const VERBREKEN = ['atoombindingen in de moleculen', 'bindingen tussen moleculen (vanderwaals, waterstofbruggen)', 'metaalbinding', 'ionbinding'];
export const PROCESSEN = [
  {t: 'IJs smelt.', goed: 1, vgl: 'H₂O(s) → H₂O(l)', fout: ['H₂O(s) → H₂(g) + O₂(g)', 'H₂O(s) → 2 H⁺(aq) + O²⁻(aq)']},
  {t: 'Jood sublimeert.', goed: 1, vgl: 'I₂(s) → I₂(g)', fout: ['I₂(s) → 2 I(g)', 'I₂(s) → 2 I⁻(g)']},
  {t: 'Ethanol verdampt.', goed: 1, vgl: 'C₂H₅OH(l) → C₂H₅OH(g)', fout: ['C₂H₅OH(l) → C₂H₅O⁻(g) + H⁺(g)', 'C₂H₅OH(l) → 2 C(g) + 6 H(g) + O(g)']},
  {t: 'Suiker lost op in water.', goed: 1, vgl: 'C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)', fout: ['C₁₂H₂₂O₁₁(s) → 12 C(aq) + 11 H₂O(l)', 'C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁⁺(aq) + e⁻']},
  {t: 'Keukenzout lost op in water.', goed: 3, vgl: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)', fout: ['NaCl(s) → NaCl(aq)', 'NaCl(s) → Na(s) + Cl₂(g)']},
  {t: 'Calciumchloride lost op in water.', goed: 3, vgl: 'CaCl₂(s) → Ca²⁺(aq) + 2 Cl⁻(aq)', fout: ['CaCl₂(s) → Ca²⁺(aq) + Cl₂²⁻(aq)', 'CaCl₂(s) → CaCl₂(aq)']},
  {t: 'Keukenzout smelt.', goed: 3, vgl: 'NaCl(s) → NaCl(l)', fout: ['NaCl(s) → Na⁺(aq) + Cl⁻(aq)', 'NaCl(s) → Na(l) + Cl(l)']},
  {t: 'Koper smelt.', goed: 2, vgl: 'Cu(s) → Cu(l)', fout: ['Cu(s) → Cu²⁺(l) + 2 e⁻', 'Cu(s) → Cu(g)']},
  {t: 'Water wordt ontleed met elektrolyse.', goed: 0, vgl: '2 H₂O(l) → 2 H₂(g) + O₂(g)', fout: ['H₂O(l) → H₂O(g)', 'H₂O(l) → H₂(g) + O(g)']},
  {t: 'Methaan verbrandt.', goed: 0, vgl: 'CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(g)', fout: ['CH₄(g) → CH₄(l)', 'CH₄(g) + O₂(g) → CO₂(g) + 2 H₂(g)']},
];
export function genVerbreken(rng = Math.random) { const p = kies(PROCESSEN, rng); return {soort: 'verbreken', ...p, vglOpties: schud([p.vgl, ...p.fout], rng), label: 'bindingen verbreken'}; }

/* ---------- hbo/wo ---------- */
/* 7. Eenheidscel: aantal deeltjes per cel (Z) en coördinatiegetal */
export const CELLEN = [
  {naam: 'kubisch ruimtelijk gecentreerd (bcc)', vb: 'ijzer', Z: 2, CN: 8},
  {naam: 'kubisch vlakgecentreerd (fcc)', vb: 'koper', Z: 4, CN: 12},
  {naam: 'steenzoutstructuur', vb: 'NaCl', Z: 4, CN: 6, eenheid: 'formule-eenheden NaCl'},
  {naam: 'enkelvoudig kubisch', vb: 'polonium', Z: 1, CN: 6},
];
export function genCel(rng = Math.random) { const c = kies(CELLEN, rng), wat = rng() < .5 ? 'Z' : 'CN'; return {soort: 'cel', c, wat, antwoord: c[wat], label: 'eenheidscel'}; }
/* 8. Dichtheid uit de eenheidscel: ρ = Z·M / (N_A·a³) */
export const DICHT = [
  {stof: 'koper', f: 'Cu', cel: 'fcc', Z: 4, M: 63.55, a: 361.5}, {stof: 'aluminium', f: 'Al', cel: 'fcc', Z: 4, M: 26.98, a: 404.9},
  {stof: 'zilver', f: 'Ag', cel: 'fcc', Z: 4, M: 107.87, a: 408.6}, {stof: 'goud', f: 'Au', cel: 'fcc', Z: 4, M: 196.97, a: 407.8},
  {stof: 'ijzer', f: 'Fe', cel: 'bcc', Z: 2, M: 55.85, a: 286.7}, {stof: 'natrium', f: 'Na', cel: 'bcc', Z: 2, M: 22.99, a: 429.1},
  {stof: 'natriumchloride', f: 'NaCl', cel: 'steenzout', Z: 4, M: 58.44, a: 564.0}, {stof: 'magnesiumoxide', f: 'MgO', cel: 'steenzout', Z: 4, M: 40.30, a: 421.2},
];
export const dichtheid = d => d.Z * d.M / (NA * (d.a * 1e-10) ** 3);   // g/cm³ (1 pm = 1e-10 cm)
export function genDichtheid(rng = Math.random) { const d = kies(DICHT, rng); return {soort: 'dichtheid', d, antwoord: dichtheid(d), label: 'dichtheid uit de eenheidscel'}; }
/* 9. Roosterenergie: sterker bij grotere ladingen en kleinere afstand (∝ q₊·q₋ / (r₊ + r₋)); ionstralen in pm */
export const IONEN = {
  'Na⁺': [1, 102], 'K⁺': [1, 138], 'Li⁺': [1, 76], 'Mg²⁺': [2, 72], 'Ca²⁺': [2, 100], 'Ba²⁺': [2, 135],
  'F⁻': [1, 133], 'Cl⁻': [1, 181], 'Br⁻': [1, 196], 'O²⁻': [2, 140],
};
export const ZOUTEN = [['NaCl', 'Na⁺', 'Cl⁻'], ['KCl', 'K⁺', 'Cl⁻'], ['LiF', 'Li⁺', 'F⁻'], ['NaF', 'Na⁺', 'F⁻'], ['KBr', 'K⁺', 'Br⁻'], ['MgO', 'Mg²⁺', 'O²⁻'], ['CaO', 'Ca²⁺', 'O²⁻'], ['BaO', 'Ba²⁺', 'O²⁻']];
export const sterkte = ([, k, a]) => IONEN[k][0] * IONEN[a][0] / (IONEN[k][1] + IONEN[a][1]);
export function genRooster(rng = Math.random) {
  for (let poging = 0; poging < 50; poging++) {
    const keus = schud(ZOUTEN, rng).slice(0, 3), s = keus.map(sterkte), max = Math.max(...s);
    const tweede = Math.max(...s.filter(x => x !== max));
    if (max / tweede > 1.04) return {soort: 'roosterenergie', keus, goed: s.indexOf(max), label: 'roosterenergie'};
  }
  const keus = [ZOUTEN[0], ZOUTEN[5], ZOUTEN[1]]; return {soort: 'roosterenergie', keus, goed: 1, label: 'roosterenergie'};
}

/* ---------- getallen lezen en tonen (Nederlandse notatie) ---------- */
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = s => leesGedeeld(s);
// isGoed: een vaste marge, voor het herkennen van een denkfout. 0 is nooit goed bij een antwoord dat niet 0 is.
export const isGoed = (v, juist, marge = 0.02) => Number.isFinite(v) && (juist === 0 ? Math.abs(v) <= 1e-9 : v !== 0 && Math.abs(v - juist) <= Math.abs(juist) * marge);
// antwoordGoed: het nakijken van de leerling. Goed afgerond (minstens twee cijfers) is ook goed.
export const antwoordGoed = (v, juist, marge = 0.02) => getalGoed({antwoord: juist, tol: marge}, v);
export const komma = (x, d = 2) => x.toFixed(d).replace('.', ',').replace('-', '−');
/* Z en CN voor de stoffen in Vrij proberen (hbo/wo) */
export const CEL = {cu: {Z: 4, CN: 12, cel: 'fcc'}, fe: {Z: 2, CN: 8, cel: 'bcc'}, nacl: {Z: 4, CN: 6, cel: 'steenzout'}, mgo: {Z: 4, CN: 6, cel: 'steenzout'}, diamant: {Z: 8, CN: 4, cel: 'diamant'}};

/* =====================================================================
   Polariteit en ruimtelijke bouw (vwo)
   Elektronegativiteit zoals in tabellenboeken (Pauling, één decimaal).
   Vuistregel: ΔEN ≤ 0,4 apolair; tussen niet-metalen altijd een atoombinding (polair als ΔEN > 0,4);
   metaal met niet-metaal en ΔEN ≥ 1,7: ionbinding.
   ===================================================================== */
export const EN = {h: 2.1, li: 1.0, b: 2.0, c: 2.5, n: 3.0, o: 3.5, f: 4.0, na: 0.9, mg: 1.3, al: 1.5, si: 1.8, p: 2.2, s: 2.6, cla: 3.2, k: 0.8, ca: 1.0, br: 3.0, i: 2.7};   // Binas havo/vwo 7e editie, tabel 40A
export const SYMBOOL = {h: 'H', li: 'Li', b: 'B', c: 'C', n: 'N', o: 'O', f: 'F', na: 'Na', mg: 'Mg', al: 'Al', si: 'Si', p: 'P', s: 'S', cla: 'Cl', k: 'K', ca: 'Ca', br: 'Br', i: 'I'};
const METALEN = new Set(['li', 'na', 'mg', 'al', 'k', 'ca']);
export const dEN = (a, b) => Math.round(Math.abs(EN[a] - EN[b]) * 10) / 10;
export function bindingType(a, b) {
  const d = dEN(a, b), metaal = METALEN.has(a) !== METALEN.has(b);
  if (metaal && d >= 1.7) return 'ionbinding';
  return d <= 0.4 ? 'apolaire atoombinding' : 'polaire atoombinding';
}
/* moleculen: centraal atoom c, liganden [soort, bindingslengte in pm, bindingsorde], vrije elektronenparen vp op het centrale atoom */
export const MOLECULEN = [
  {id: 'ch4', naam: 'methaan', f: 'CH₄', c: 'c', lig: [['h', 109, 1], ['h', 109, 1], ['h', 109, 1], ['h', 109, 1]], vp: 0, hoek: '109,5'},
  {id: 'nh3', naam: 'ammoniak', f: 'NH₃', c: 'n', lig: [['h', 101, 1], ['h', 101, 1], ['h', 101, 1]], vp: 1, hoek: 'ongeveer 107'},
  {id: 'h2o', naam: 'water', f: 'H₂O', c: 'o', lig: [['h', 96, 1], ['h', 96, 1]], vp: 2, hoek: 'ongeveer 104,5'},
  {id: 'co2m', naam: 'koolstofdioxide', f: 'CO₂', c: 'c', lig: [['o', 116, 2], ['o', 116, 2]], vp: 0, hoek: '180'},
  {id: 'hcn', naam: 'waterstofcyanide', f: 'HCN', c: 'c', lig: [['n', 116, 3], ['h', 107, 1]], vp: 0, hoek: '180'},
  {id: 'bf3', naam: 'boortrifluoride', f: 'BF₃', c: 'b', lig: [['f', 131, 1], ['f', 131, 1], ['f', 131, 1]], vp: 0, hoek: '120'},
  {id: 'ch2o', naam: 'methanal', f: 'CH₂O', c: 'c', lig: [['o', 121, 2], ['h', 110, 1], ['h', 110, 1]], vp: 0, hoek: 'ongeveer 120'},
  {id: 'so2', naam: 'zwaveldioxide', f: 'SO₂', c: 's', lig: [['o', 143, 2], ['o', 143, 2]], vp: 1, hoek: 'ongeveer 119'},
  {id: 'so3', naam: 'zwaveltrioxide', f: 'SO₃', c: 's', lig: [['o', 142, 2], ['o', 142, 2], ['o', 142, 2]], vp: 0, hoek: '120'},
  {id: 'ccl4', naam: 'tetrachloormethaan', f: 'CCl₄', c: 'c', lig: [['cla', 177, 1], ['cla', 177, 1], ['cla', 177, 1], ['cla', 177, 1]], vp: 0, hoek: '109,5'},
  {id: 'chcl3', naam: 'trichloormethaan (chloroform)', f: 'CHCl₃', c: 'c', lig: [['h', 109, 1], ['cla', 177, 1], ['cla', 177, 1], ['cla', 177, 1]], vp: 0, hoek: 'ongeveer 109,5'},
  {id: 'pcl3', naam: 'fosfortrichloride', f: 'PCl₃', c: 'p', lig: [['cla', 204, 1], ['cla', 204, 1], ['cla', 204, 1]], vp: 1, hoek: 'ongeveer 100'},
  {id: 'of2', naam: 'zuurstofdifluoride', f: 'OF₂', c: 'o', lig: [['f', 141, 1], ['f', 141, 1]], vp: 2, hoek: 'ongeveer 103'},
  {id: 'sih4', naam: 'silaan', f: 'SiH₄', c: 'si', lig: [['h', 148, 1], ['h', 148, 1], ['h', 148, 1], ['h', 148, 1]], vp: 0, hoek: '109,5'},
  {id: 'cs2', naam: 'koolstofdisulfide', f: 'CS₂', c: 'c', lig: [['s', 155, 2], ['s', 155, 2]], vp: 0, hoek: '180'},
];
export const mol = id => MOLECULEN.find(m => m.id === id);
export const omringingsgetal = m => m.lig.length + m.vp;
export const BOUW = {2: 'lineair', 3: 'vlakke driehoek', 4: 'tetraëder'};
export const IDEAAL = {2: '180', 3: '120', 4: '109,5'};
/* richtingen van de elektronenparen; vrije paren nemen de eerste plaatsen in */
const T = 1 / Math.sqrt(3);
export const RICHTINGEN = {
  2: [[0, 0, 1], [0, 0, -1]],
  3: [[0, 0, 1], [Math.sqrt(3) / 2, 0, -.5], [-Math.sqrt(3) / 2, 0, -.5]],
  4: [[0, 0, 1], [Math.sqrt(8 / 9), 0, -1 / 3], [-Math.sqrt(2 / 9), Math.sqrt(2 / 3), -1 / 3], [-Math.sqrt(2 / 9), -Math.sqrt(2 / 3), -1 / 3]],
};
void T;
/* welke plaatsen krijgen de liganden en de vrije paren? Bij twee vrije paren liggen de liganden in het xz-vlak (goed in beeld) */
export function plaatsen(m) {
  const r = RICHTINGEN[omringingsgetal(m)];
  return m.vp === 2 ? {lig: r.slice(0, 2), vp: r.slice(2)} : {lig: r.slice(m.vp), vp: r.slice(0, m.vp)};
}
/* lading per atoom: −1 (δ−), +1 (δ+) of 0, en de som van de bindingsdipolen (van δ+ naar δ−) */
export function polariteit(m) {
  const r = plaatsen(m).lig, lad = [0, ...m.lig.map(() => 0)], som = [0, 0, 0];
  m.lig.forEach(([t], k) => {
    if (bindingType(m.c, t) === 'apolaire atoombinding') return;
    const teken = Math.sign(EN[t] - EN[m.c]);           // + : ligand trekt harder (ligand δ−)
    lad[k + 1] = -teken; lad[0] = teken;
    for (let q = 0; q < 3; q++) som[q] += teken * dEN(m.c, t) * r[k][q];
  });
  const grootte = Math.hypot(...som);
  return {ladingen: lad, som, dipool: grootte > 1e-6, polaireBindingen: lad.some(x => x !== 0)};
}
export function molecuul(id) {
  const m = mol(id), pl = plaatsen(m);
  const deeltjes = [{t: m.c, p: [0, 0, 0]}], bindingen = [];
  m.lig.forEach(([t, l, orde], k) => { const d = pl.lig[k]; deeltjes.push({t, p: d.map(x => x * l)}); bindingen.push([0, k + 1, orde]); });
  const vrijeParen = pl.vp.map(d => d.map(x => x * 70));
  const pol = polariteit(m);
  return {deeltjes, bindingen, vrijeParen, ladingen: pol.ladingen, dipool: pol.dipool ? pol.som : null, molecuul: true};
}

/* ---------- vraaggeneratoren (vwo) ---------- */
export const PAREN = [['h', 'cla'], ['h', 'o'], ['c', 'h'], ['c', 'o'], ['n', 'h'], ['c', 'cla'], ['s', 'o'], ['c', 's'], ['na', 'cla'], ['mg', 'o'], ['k', 'f'], ['ca', 'cla'],
  ['h', 'f'], ['p', 'h'], ['c', 'i'], ['h', 'h'], ['b', 'f'], ['li', 'f'], ['c', 'n'], ['s', 'h'], ['o', 'f'], ['si', 'o']];
export function genPolair(rng = Math.random) {
  const [a, b] = kies(PAREN, rng), type = bindingType(a, b), d = dEN(a, b);
  return {soort: 'polair', a, b, d, type, negatief: type === 'polaire atoombinding' ? (EN[a] > EN[b] ? a : b) : null, label: 'polaire binding'};
}
export function genBouw(rng = Math.random) { const m = kies(MOLECULEN, rng); return {soort: 'bouw', m, n: omringingsgetal(m), label: 'ruimtelijke bouw'}; }
export function genDipool(rng = Math.random) { const m = kies(MOLECULEN, rng), p = polariteit(m); return {soort: 'dipool', m, polaire: p.polaireBindingen, dipool: p.dipool, label: 'dipoolmolecuul'}; }
export function vormNaam(m) {
  const n = omringingsgetal(m);
  if (!m.vp) return BOUW[n];
  return n === 4 && m.vp === 1 ? 'piramide (tetraëder met één vrij elektronenpaar)' : n === 4 ? 'gebogen (tetraëder met twee vrije elektronenparen)' : 'gebogen (vlakke driehoek met één vrij elektronenpaar)';
}
export function dipoolUitleg(m) {
  const p = polariteit(m);
  if (!p.polaireBindingen) return `Alle bindingen in ${m.f} zijn apolair (ΔEN ≤ 0,4). Er zijn geen partiële ladingen: geen dipoolmolecuul.`;
  if (p.dipool) return `${m.f} heeft polaire bindingen, en door de ruimtelijke bouw ligt de δ+-kant tegenover de δ−-kant. Het is een dipoolmolecuul.`;
  return `${m.f} heeft wel polaire bindingen, maar de bouw is symmetrisch: het midden van de δ+ en van de δ− valt samen. Het is geen dipoolmolecuul.`;
}
/* valentie-elektronen van het centrale atoom: vrije paren = (valentie − som bindingsordes) / 2 */
export const VALENTIE = {b: 3, c: 4, si: 4, n: 5, p: 5, o: 6, s: 6};
export const vrijeParenUit = m => (VALENTIE[m.c] - m.lig.reduce((t, l) => t + l[2], 0)) / 2;

/* =====================================================================
   Lewisstructuren en formele lading (vwo)
   Een deeltje heeft een skelet (atomen met 2D-plaats, bindingen). Een structuur = bindingsorde per binding
   + aantal vrije elektronenparen per atoom. Formele lading = valentie-elektronen − 2·vrije paren − aantal bindingen.
   Stabielst: zo min mogelijk formele ladingen; daarna de minlading op het meest elektronegatieve atoom.
   ===================================================================== */
export const VAL = {h: 1, b: 3, c: 4, si: 4, n: 5, p: 5, o: 6, s: 6, f: 7, cla: 7, br: 7};
const a = (t, x, y) => [t, x, y];
export const LEWIS = [
  {id: 'l-h2o', naam: 'water', f: 'H₂O', lading: 0, atomen: [a('h', 0, 1), a('o', 1, 0.3), a('h', 2, 1)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-nh3', naam: 'ammoniak', f: 'NH₃', lading: 0, atomen: [a('n', 1, 0.6), a('h', 0, 1.2), a('h', 1, 1.7), a('h', 2, 1.2)], bindingen: [[0, 1], [0, 2], [0, 3]]},
  {id: 'l-co2', naam: 'koolstofdioxide', f: 'CO₂', lading: 0, atomen: [a('o', 0, 0), a('c', 1, 0), a('o', 2, 0)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-hcn', naam: 'waterstofcyanide', f: 'HCN', lading: 0, atomen: [a('h', 0, 0), a('c', 1, 0), a('n', 2, 0)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-ch2o', naam: 'methanal', f: 'CH₂O', lading: 0, atomen: [a('c', 1, 1), a('o', 1, 0), a('h', 0, 1.6), a('h', 2, 1.6)], bindingen: [[0, 1], [0, 2], [0, 3]]},
  {id: 'l-ch3oh', naam: 'methanol', f: 'CH₃OH', lading: 0, atomen: [a('c', 1, 1), a('h', 1, 0), a('h', 0, 1), a('h', 1, 2), a('o', 2, 1), a('h', 3, 1)], bindingen: [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5]]},
  {id: 'l-h2o2', naam: 'waterstofperoxide', f: 'H₂O₂', lading: 0, atomen: [a('h', 0, 0), a('o', 1, 0), a('o', 2, 0), a('h', 3, 0)], bindingen: [[0, 1], [1, 2], [2, 3]]},
  {id: 'l-n2', naam: 'stikstof', f: 'N₂', lading: 0, atomen: [a('n', 0, 0), a('n', 1, 0)], bindingen: [[0, 1]]},
  {id: 'l-br2', naam: 'broom', f: 'Br₂', lading: 0, atomen: [a('br', 0, 0), a('br', 1, 0)], bindingen: [[0, 1]]},
  {id: 'l-c2h4', naam: 'etheen', f: 'C₂H₄', lading: 0, atomen: [a('c', 1, 0.8), a('c', 2, 0.8), a('h', 0.2, 0.1), a('h', 0.2, 1.5), a('h', 2.8, 0.1), a('h', 2.8, 1.5)], bindingen: [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5]]},
  {id: 'l-c2h2', naam: 'ethyn', f: 'C₂H₂', lading: 0, atomen: [a('h', 0, 0), a('c', 1, 0), a('c', 2, 0), a('h', 3, 0)], bindingen: [[0, 1], [1, 2], [2, 3]]},
  {id: 'l-oh', naam: 'hydroxide-ion', f: 'OH⁻', lading: -1, atomen: [a('o', 0, 0), a('h', 1, 0)], bindingen: [[0, 1]]},
  {id: 'l-nh4', naam: 'ammoniumion', f: 'NH₄⁺', lading: 1, atomen: [a('n', 1, 1), a('h', 1, 0), a('h', 0, 1), a('h', 2, 1), a('h', 1, 2)], bindingen: [[0, 1], [0, 2], [0, 3], [0, 4]]},
  {id: 'l-h3o', naam: 'oxoniumion', f: 'H₃O⁺', lading: 1, atomen: [a('o', 1, 0.6), a('h', 0, 1.2), a('h', 1, 1.7), a('h', 2, 1.2)], bindingen: [[0, 1], [0, 2], [0, 3]]},
  {id: 'l-co', naam: 'koolstofmonoxide', f: 'CO', lading: 0, atomen: [a('c', 0, 0), a('o', 1, 0)], bindingen: [[0, 1]]},
  {id: 'l-cn', naam: 'cyanide-ion', f: 'CN⁻', lading: -1, atomen: [a('c', 0, 0), a('n', 1, 0)], bindingen: [[0, 1]]},
  {id: 'l-o3', naam: 'ozon', f: 'O₃', lading: 0, atomen: [a('o', 0, 1), a('o', 1, 0.3), a('o', 2, 1)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-scn', naam: 'thiocyanaation', f: 'SCN⁻', lading: -1, atomen: [a('s', 0, 0), a('c', 1, 0), a('n', 2, 0)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-no2', naam: 'nitrietion', f: 'NO₂⁻', lading: -1, atomen: [a('o', 0, 1), a('n', 1, 0.3), a('o', 2, 1)], bindingen: [[0, 1], [1, 2]]},
  {id: 'l-co3', naam: 'carbonaation', f: 'CO₃²⁻', lading: -2, atomen: [a('c', 1, 1), a('o', 1, 0), a('o', 0.1, 1.6), a('o', 1.9, 1.6)], bindingen: [[0, 1], [0, 2], [0, 3]]},
  {id: 'l-ch3coo', naam: 'ethanoaation', f: 'CH₃COO⁻', lading: -1, atomen: [a('c', 1, 1), a('h', 1, 0), a('h', 0, 1), a('h', 1, 2), a('c', 2, 1), a('o', 2.7, 0.3), a('o', 2.7, 1.7)], bindingen: [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5], [4, 6]]},
  {id: 'l-hno3', naam: 'salpeterzuur', f: 'HNO₃', lading: 0, atomen: [a('h', 0, 1), a('o', 1, 1), a('n', 2, 1), a('o', 2, 0), a('o', 3, 1.5)], bindingen: [[0, 1], [1, 2], [2, 3], [2, 4]]},
  {id: 'l-ch2n2', naam: 'diazomethaan', f: 'CH₂N₂', lading: 0, atomen: [a('c', 1, 1), a('h', 0.2, 0.4), a('h', 0.2, 1.6), a('n', 2, 1), a('n', 3, 1)], bindingen: [[0, 1], [0, 2], [0, 3], [3, 4]]},
];
export const lewis = id => LEWIS.find(d => d.id === id);
export const valentieTotaal = d => d.atomen.reduce((s, [t]) => s + VAL[t], 0) - d.lading;
export function lewisCheck(d, ord, lp) {
  const som = d.atomen.map(() => 0);
  d.bindingen.forEach(([i, j], k) => { som[i] += ord[k]; som[j] += ord[k]; });
  const rond = d.atomen.map((_, i) => 2 * som[i] + 2 * lp[i]);
  const oktet = d.atomen.map(([t], i) => rond[i] === (t === 'h' ? 2 : 8));
  const fc = d.atomen.map(([t], i) => VAL[t] - 2 * lp[i] - som[i]);
  const nodig = valentieTotaal(d), geplaatst = 2 * ord.reduce((s, x) => s + x, 0) + 2 * lp.reduce((s, x) => s + x, 0);
  return {som, rond, oktet, fc, nodig, geplaatst, somFc: fc.reduce((s, x) => s + x, 0), geldig: nodig === geplaatst && oktet.every(Boolean)};
}
/* stabiliteit: [aantal formele ladingen, −(EN van de atomen met een minlading)] — kleiner is stabieler */
export const lewisScore = (d, fc) => [fc.reduce((s, x) => s + Math.abs(x), 0), -fc.reduce((s, x, i) => s + (x < 0 ? -x * EN[d.atomen[i][0]] : 0), 0)];
const kleiner = (p, q) => p[0] !== q[0] ? p[0] < q[0] : p[1] < q[1] - 1e-9;
/* alle structuren met een oktet (H: duet) en het juiste aantal elektronen; vrije paren volgen uit de bindingsordes */
export function alleStructuren(d) {
  const uit = [], n = d.bindingen.length, ord = new Array(n).fill(1);
  const metH = d.bindingen.map(([i, j]) => d.atomen[i][0] === 'h' || d.atomen[j][0] === 'h');
  const stap = k => {
    if (k === n) {
      const som = d.atomen.map(() => 0); d.bindingen.forEach(([i, j], q) => { som[i] += ord[q]; som[j] += ord[q]; });
      const lp = d.atomen.map(([t], i) => (t === 'h' ? 2 : 8) / 2 - som[i]);
      if (lp.some(x => x < 0)) return;
      const c = lewisCheck(d, ord, lp);
      if (c.geldig) uit.push({ord: [...ord], lp, fc: c.fc, score: lewisScore(d, c.fc)});
      return;
    }
    for (let o = 1; o <= (metH[k] ? 1 : 3); o++) { ord[k] = o; stap(k + 1); }
  };
  stap(0);
  return uit;
}
export function stabielste(d) {
  const alle = alleStructuren(d); if (!alle.length) return [];
  let best = alle[0].score; for (const s of alle) if (kleiner(s.score, best)) best = s.score;
  return alle.filter(s => !kleiner(best, s.score) && !kleiner(s.score, best));
}
export const isStabielst = (d, fc) => { const b = stabielste(d)[0]; return !!b && !kleiner(b.score, lewisScore(d, fc)); };

/* ---------- vraaggeneratoren lewis (vwo) ---------- */
export function genValentie(rng = Math.random) { const d = kies(LEWIS, rng); return {soort: 'valentie', d, antwoord: valentieTotaal(d), label: 'valentie-elektronen'}; }
export function genFormeel(rng = Math.random) {
  for (let p = 0; p < 40; p++) {
    const d = kies(LEWIS, rng), s = kies(stabielste(d), rng), zwaar = d.atomen.map((x, i) => i).filter(i => d.atomen[i][0] !== 'h');
    const metLading = zwaar.filter(i => s.fc[i] !== 0), i = metLading.length && rng() < .7 ? kies(metLading, rng) : kies(zwaar, rng);
    return {soort: 'formeel', d, s, i, antwoord: s.fc[i], label: 'formele lading'};
  }
}
const MET_LADING = ['l-oh', 'l-nh4', 'l-h3o', 'l-co', 'l-cn', 'l-o3', 'l-scn', 'l-no2', 'l-co3', 'l-ch3coo', 'l-hno3', 'l-ch2n2'];
export function genTekenen(rng = Math.random) { const d = lewis(kies(rng() < .5 ? MET_LADING : LEWIS.map(x => x.id), rng)); return {soort: 'tekenen', d, label: 'lewisstructuur'}; }
/* twee geldige structuren: de stabielste en een minder stabiele */
export function genGrens(rng = Math.random) {
  const kandidaten = LEWIS.filter(d => { const a = alleStructuren(d), b = stabielste(d); return a.length > b.length; });
  const d = kies(kandidaten, rng), b = stabielste(d), rest = alleStructuren(d).filter(s => kleiner(b[0].score, s.score));
  const goed = kies(b, rng), fout = kies(rest, rng), eerst = rng() < .5;
  return {soort: 'grens', d, A: eerst ? goed : fout, B: eerst ? fout : goed, goed: eerst ? 0 : 1, label: 'stabielste structuur'};
}
