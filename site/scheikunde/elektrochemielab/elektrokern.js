/* =====================================================================
   Elektrochemielab – inhoudelijke kern (geen DOM).
   - redoxkoppels met standaardelektrodepotentialen V₀ (298 K)
   - cellen voor Vrij proberen en Uitleg
   - vraaggeneratoren voor het leerpad (Oefenen)
   - examenopgaven in examenstijl (eigen formulering, eigen getallen)
   - getallen lezen en schrijven met een komma
   Dit bestand importeert niets; de tests laden het als ES-module.
   ===================================================================== */

/* ---------- getallen ---------- */
const SUP = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','+':'⁺'};
const SUP_TERUG = Object.fromEntries(Object.entries(SUP).map(([a, b]) => [b, a]));

/** Vast aantal decimalen, met komma. */
export function fmt(x, dec = 2) {
  if (!Number.isFinite(x)) return '–';
  const s = (Math.abs(x) < 0.5 * 10 ** -dec ? 0 : x).toFixed(dec);
  return s.replace('-', '−').replace('.', ',');
}
/** Significante cijfers; groot of klein getal als a × 10ⁿ. */
export function fmtSig(x, sig = 3) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e >= 4 || e <= -3) {
    let m = x / 10 ** e;
    let mm = Number(m.toPrecision(sig));
    let ee = e;
    if (Math.abs(mm) >= 10) { mm /= 10; ee += 1; }
    return mm.toFixed(sig - 1).replace('.', ',').replace('-', '−') + ' × 10' + String(ee).split('').map(c => SUP[c]).join('');
  }
  const dec = Math.max(0, sig - 1 - e);
  return x.toFixed(dec).replace('.', ',').replace('-', '−');
}
/** Spanning met voorteken, bijvoorbeeld "−0,76 V". */
export const volt = v => (v > 0 ? '+' : '') + fmt(v, 2) + ' V';

/**
 * Leest een getal zoals een leerling het typt:
 * "1,10", "1.1 V", "-0,76", "2,4·10^5", "2,4 × 10⁵", "2,4e5", "29 %".
 * Geeft null als er geen getal in staat.
 */
export function parseGetal(invoer) {
  if (typeof invoer !== 'string') return null;
  let s = invoer.trim();
  if (!s) return null;
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => '^' + [...m].map(c => SUP_TERUG[c]).join(''));
  s = s.replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
  const m = s.match(/^([-+]?(?:\d+\.?\d*|\.\d+))(?:(?:e|E)([-+]?\d+)|(?:[x×·*])10\^?\(?([-+]?\d+)\)?)?/);
  if (!m) return null;
  const basis = Number(m[1]);
  const exp = m[2] ?? m[3];
  const waarde = exp !== undefined ? basis * 10 ** Number(exp) : basis;
  return Number.isFinite(waarde) ? waarde : null;
}
/** Klopt een getal? tol is relatief (0,02 = 2 %) of absoluut als abs = true. */
export function klopt(waarde, antwoord, tol = 0.02, abs = false) {
  if (waarde === null || !Number.isFinite(waarde)) return false;
  if (abs) return Math.abs(waarde - antwoord) <= tol + 1e-9;
  if (antwoord === 0) return Math.abs(waarde) <= 1e-9;
  return Math.abs(waarde - antwoord) <= Math.abs(antwoord) * tol + 1e-12;
}

/* ---------- toeval (met zaadje, zodat tests herhaalbaar zijn) ---------- */
export function maakToeval(zaad = Date.now()) {
  let s = (zaad >>> 0) || 1;
  const r = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.kies = arr => arr[Math.floor(r() * arr.length)];
  r.schud = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}

/* ---------- redoxkoppels ----------
   reductie: a·ox + n e⁻ → b·red   (V₀ in volt, 298 K, p = p₀)
   Waarden zoals in de gangbare tabel met standaardelektrodepotentialen. */
export const KOPPELS = {
  Cl2: { ox: 'Cl₂', red: 'Cl⁻', a: 1, b: 2, n: 2, V0: 1.36, elektrode: 'Pt', naam: 'chloor', opl: 'Cl⁻ + Cl₂', oplNaam: 'een platina-elektrode in een natriumchloride-oplossing waar chloorgas langs borrelt', oplKleur: '#eef4c8', soortOx: 'g', soortRed: 'aq' },
  Ag:  { ox: 'Ag⁺', red: 'Ag', a: 1, b: 1, n: 1, V0: 0.80, elektrode: 'Ag', naam: 'zilver', opl: 'Ag⁺(aq)', oplNaam: 'een zilverstaaf in een zilvernitraatoplossing', oplKleur: '#eef3f7', metaal: true, nietMetCl: true },
  Fe3: { ox: 'Fe³⁺', red: 'Fe²⁺', a: 1, b: 1, n: 1, V0: 0.77, elektrode: 'Pt', naam: 'ijzer(III)/ijzer(II)', opl: 'Fe³⁺ + Fe²⁺', oplNaam: 'een platina-elektrode in een oplossing van ijzer(III)chloride en ijzer(II)chloride', oplKleur: '#f4e6a8', soortRed: 'aq' },
  I2:  { ox: 'I₂', red: 'I⁻', a: 1, b: 2, n: 2, V0: 0.54, elektrode: 'Pt', naam: 'jood', opl: 'I₂ + I⁻', oplNaam: 'een platina-elektrode in een oplossing van jood en kaliumjodide', oplKleur: '#ecc995', soortOx: 'aq', soortRed: 'aq' },
  Cu:  { ox: 'Cu²⁺', red: 'Cu', a: 1, b: 1, n: 2, V0: 0.34, elektrode: 'Cu', naam: 'koper', opl: 'Cu²⁺(aq)', oplNaam: 'een koperstaaf in een kopersulfaatoplossing', oplKleur: '#9fd3ee', metaal: true },
  H2:  { ox: 'H⁺', red: 'H₂', a: 2, b: 1, n: 2, V0: 0.00, elektrode: 'Pt', naam: 'waterstof', opl: 'H⁺ + H₂', oplNaam: 'een platina-elektrode in verdund zoutzuur waar waterstofgas langs borrelt', oplKleur: '#eef3f7', soortOx: 'aq', soortRed: 'g' },
  Pb:  { ox: 'Pb²⁺', red: 'Pb', a: 1, b: 1, n: 2, V0: -0.13, elektrode: 'Pb', naam: 'lood', opl: 'Pb²⁺(aq)', oplNaam: 'een loodstaaf in een lood(II)nitraatoplossing', oplKleur: '#eef3f7', metaal: true, nietMetCl: true },
  Sn:  { ox: 'Sn²⁺', red: 'Sn', a: 1, b: 1, n: 2, V0: -0.14, elektrode: 'Sn', naam: 'tin', opl: 'Sn²⁺(aq)', oplNaam: 'een tinstaaf in een tin(II)chloride-oplossing', oplKleur: '#eef3f7', metaal: true },
  Fe:  { ox: 'Fe²⁺', red: 'Fe', a: 1, b: 1, n: 2, V0: -0.44, elektrode: 'Fe', naam: 'ijzer', opl: 'Fe²⁺(aq)', oplNaam: 'een ijzerstaaf in een ijzer(II)sulfaatoplossing', oplKleur: '#e7f0e2', metaal: true },
  Zn:  { ox: 'Zn²⁺', red: 'Zn', a: 1, b: 1, n: 2, V0: -0.76, elektrode: 'Zn', naam: 'zink', opl: 'Zn²⁺(aq)', oplNaam: 'een zinkstaaf in een zinksulfaatoplossing', oplKleur: '#eef3f7', metaal: true },
  Al:  { ox: 'Al³⁺', red: 'Al', a: 1, b: 1, n: 3, V0: -1.66, elektrode: 'Al', naam: 'aluminium', opl: 'Al³⁺(aq)', oplNaam: 'een aluminiumstaaf in een aluminiumsulfaatoplossing', oplKleur: '#eef3f7', metaal: true },
  Mg:  { ox: 'Mg²⁺', red: 'Mg', a: 1, b: 1, n: 2, V0: -2.37, elektrode: 'Mg', naam: 'magnesium', opl: 'Mg²⁺(aq)', oplNaam: 'een magnesiumstrip in een magnesiumsulfaatoplossing', oplKleur: '#eef3f7', metaal: true }
};
export const KOPPEL_IDS = Object.keys(KOPPELS);
export const koppelNaam = id => `${KOPPELS[id].ox}/${KOPPELS[id].red}`;

const co = n => (n === 1 ? '' : n + ' ');
const st = (k, wie) => {
  const c = KOPPELS[k];
  if (wie === 'red') return c.metaal ? '(s)' : `(${c.soortRed || 'aq'})`;
  return `(${c.soortOx || 'aq'})`;
};
/** Halfreactie als tekst; richting 'red' of 'ox'; f = vermenigvuldigingsfactor; n = aantal e⁻ (voor afleiders). */
export function halfreactie(k, richting, { f = 1, toestand = false, n = null } = {}) {
  const c = KOPPELS[k];
  const ox = co(c.a * f) + c.ox + (toestand ? st(k, 'ox') : '');
  const red = co(c.b * f) + c.red + (toestand ? st(k, 'red') : '');
  const e = co((n ?? c.n) * f) + 'e⁻';
  return richting === 'red' ? `${ox} + ${e} → ${red}` : `${red} → ${ox} + ${e}`;
}
const ggd = (a, b) => (b ? ggd(b, a % b) : a);
const kgv = (a, b) => (a * b) / ggd(a, b);
/** Totaalreactie: oxidator uit koppel o, reductor uit koppel r. */
export function totaalreactie(o, r, { gelijkmaken = true } = {}) {
  const O = KOPPELS[o], R = KOPPELS[r];
  const l = gelijkmaken ? kgv(O.n, R.n) : O.n;
  const fo = gelijkmaken ? l / O.n : 1, fr = gelijkmaken ? l / R.n : 1;
  return `${co(O.a * fo)}${O.ox} + ${co(R.b * fr)}${R.red} → ${co(O.b * fo)}${O.red} + ${co(R.a * fr)}${R.ox}`;
}
/** Welke kant wordt negatief? Het koppel met de laagste V₀ levert de reductor. */
export function celUitKoppels(links, rechts) {
  const L = KOPPELS[links], R = KOPPELS[rechts];
  if (!L || !R) throw new RangeError('Onbekend redoxkoppel.');
  if (links === rechts || L.V0 === R.V0) return { stroom: false, V: 0 };
  const negKant = L.V0 < R.V0 ? 'L' : 'R';
  const red = negKant === 'L' ? links : rechts, ox = negKant === 'L' ? rechts : links;
  return {
    stroom: true, negKant, posKant: negKant === 'L' ? 'R' : 'L',
    oxidator: ox, reductor: red,
    V: Math.round((KOPPELS[ox].V0 - KOPPELS[red].V0) * 100) / 100,
    halfNeg: halfreactie(red, 'ox'), halfPos: halfreactie(ox, 'red'),
    totaal: totaalreactie(ox, red)
  };
}

/* ---------- zouten voor de zoutbrug ---------- */
export const ZOUTEN = {
  KNO3: { naam: 'KNO₃', plus: 'K⁺', min: 'NO₃⁻' },
  KCl: { naam: 'KCl', plus: 'K⁺', min: 'Cl⁻', metCl: true },
  NaNO3: { naam: 'NaNO₃', plus: 'Na⁺', min: 'NO₃⁻' },
  NaCl: { naam: 'NaCl', plus: 'Na⁺', min: 'Cl⁻', metCl: true }
};
export const zoutPast = (zout, ...koppels) => !(ZOUTEN[zout].metCl && koppels.some(k => KOPPELS[k].nietMetCl));

/* ---------- elektrodekleuren voor het beeld ---------- */
export const ELEKTRODE_KLEUR = {
  Zn: '#9aa6b0', Cu: '#c98a4a', Ag: '#dfe3e8', Pb: '#737b86', Pt: '#e5e7eb', Fe: '#8d8f93', Sn: '#b9bec4',
  Mg: '#c9cdd2', Al: '#cfd4da', C: '#4a4a4a', 'PbO₂': '#5b4636', 'MnO₂': '#3f3a36', 'NiO(OH)': '#3d4a3a',
  MH: '#8f979e', 'LiC₆': '#4a4a4a', 'CoO₂': '#2f3b52', CuCl: '#c98a4a'
};

/* ---------- cellen voor Vrij proberen en Uitleg ----------
   Afspraken voor het beeld:
   vorm 'twee' = twee bekerglazen met zoutbrug; 'een' = één bak met (eventueel) een scheiding.
   neg: welke kant ('L'/'R') de negatieve elektrode is.
   ionen: deeltjes die in de zoutbrug of de elektrolyt bewegen. Bij stroomlevering gaan positieve ionen
   naar de positieve elektrode en negatieve ionen naar de negatieve elektrode; bij opladen en elektrolyse andersom. */
function koppelCel(id, naam, links, rechts, zout, extra = {}) {
  const c = celUitKoppels(links, rechts), Z = ZOUTEN[zout];
  const kant = k => ({ elektrode: KOPPELS[k].elektrode, opl: KOPPELS[k].opl, oplKleur: KOPPELS[k].oplKleur });
  const waarnemingen = [];
  const neg = KOPPELS[c.reductor], pos = KOPPELS[c.oxidator];
  if (neg.metaal) waarnemingen.push(`De ${neg.naam}elektrode lost langzaam op en wordt lichter.`);
  if (pos.metaal) waarnemingen.push(`Op de ${pos.naam}elektrode slaat ${pos.naam} neer: hij wordt zwaarder.`);
  if (c.oxidator === 'Cu') waarnemingen.push('De blauwe kleur van de kopersulfaatoplossing wordt lichter.');
  if (c.oxidator === 'Fe3') waarnemingen.push('De gele kleur van de Fe³⁺-ionen wordt lichter.');
  return {
    id, naam, groep: 'Galvanische cellen', vorm: 'twee', scheiding: 'zoutbrug', scheidingTekst: `zoutbrug (${Z.naam})`,
    L: kant(links), R: kant(rechts), neg: c.negKant,
    ontladen: { neg: c.halfNeg, pos: c.halfPos, totaal: c.totaal },
    ionen: [{ t: Z.plus, q: 1 }, { t: Z.min, q: -1 }],
    V: c.V, Vtekst: `ΔV₀ = V₀(${koppelNaam(c.oxidator)}) − V₀(${koppelNaam(c.reductor)}) = ${fmt(KOPPELS[c.oxidator].V0)} − (${fmt(KOPPELS[c.reductor].V0)}) = ${fmt(c.V)} V`,
    oplaadbaar: null, koppels: [links, rechts], zout, oxidator: c.oxidator, reductor: c.reductor,
    waarnemingen, ...extra
  };
}

export const CELLEN = [
  koppelCel('daniell', 'Daniellcel (zink en koper)', 'Zn', 'Cu', 'KCl', {
    uitleg: 'Zink staat elektronen af aan de elektrode. Cu²⁺-ionen nemen elektronen op aan de koperelektrode.'
  }),
  koppelCel('zilverkoper', 'Koper en zilver', 'Cu', 'Ag', 'KNO3', {
    uitleg: 'Ag⁺ is een sterkere oxidator dan Cu²⁺. De koperelektrode wordt nu de negatieve elektrode.',
    tip: 'Hier zit KNO₃ in de zoutbrug en geen KCl. Cl⁻ zou met Ag⁺ het slecht oplosbare AgCl vormen.'
  }),
  {
    ...koppelCel('ijzercel', 'IJzer(III)-ionen en ijzer', 'Fe3', 'Fe', 'NaCl'),
    R: { elektrode: 'Fe', opl: 'Na⁺ + Cl⁻', oplKleur: '#eef3f7' },
    ontladen: { neg: 'Fe → Fe²⁺ + 2 e⁻', pos: 'Fe³⁺ + e⁻ → Fe²⁺', totaal: '2 Fe³⁺ + Fe → 3 Fe²⁺' },
    uitleg: 'In de linker halfcel neemt Fe³⁺ elektronen op aan een platina-elektrode. Platina doet zelf niet mee.',
    waarnemingen: ['De ijzerstaaf lost langzaam op en wordt lichter.', 'De gele kleur van de Fe³⁺-ionen wordt lichter.']
  },
  {
    id: 'reddingsvest', naam: 'Lampje van een reddingsvest (magnesium en CuCl)', groep: 'Batterijen en accu’s', vorm: 'een', scheiding: 'geen', scheidingTekst: 'zeewater (elektrolyt)',
    L: { elektrode: 'Mg', opl: 'zeewater', oplKleur: '#d9ecf2' }, R: { elektrode: 'CuCl', opl: 'zeewater', oplKleur: '#d9ecf2' }, neg: 'L',
    ontladen: { neg: 'Mg → Mg²⁺ + 2 e⁻', pos: 'CuCl + e⁻ → Cu + Cl⁻', totaal: 'Mg + 2 CuCl → Mg²⁺ + 2 Cu + 2 Cl⁻' },
    ionen: [{ t: 'Na⁺', q: 1 }, { t: 'Cl⁻', q: -1 }], V: 2.49, Vtekst: 'ΔV₀ = V₀(CuCl/Cu) − V₀(Mg²⁺/Mg) = 0,12 − (−2,37) = 2,49 V',
    oplaadbaar: false, waarnemingen: ['Pas in zeewater is er een elektrolyt: dan is de stroomkring gesloten en gaat het lampje branden.'],
    uitleg: 'Een droge batterij die pas werkt in zeewater. Het zeewater is de elektrolyt.'
  },
  {
    id: 'zinkbruinsteen', naam: 'Staafbatterij (zink en bruinsteen)', groep: 'Batterijen en accu’s', vorm: 'een', scheiding: 'poreus', scheidingTekst: 'papier met NH₄Cl',
    L: { elektrode: 'Zn', opl: 'NH₄Cl-pasta', oplKleur: '#efe9dc' }, R: { elektrode: 'MnO₂', opl: 'MnO₂ + koolstof', oplKleur: '#e2ddd5' }, neg: 'L',
    ontladen: { neg: 'Zn → Zn²⁺ + 2 e⁻', pos: 'MnO₂ + H₂O + e⁻ → MnO(OH) + OH⁻', totaal: 'Zn + 2 MnO₂ + 2 H₂O → Zn²⁺ + 2 MnO(OH) + 2 OH⁻' },
    ionen: [{ t: 'NH₄⁺', q: 1 }, { t: 'Cl⁻', q: -1 }], V: null, Vprak: 1.5, Vtekst: 'Een staafbatterij levert ongeveer 1,5 V.',
    oplaadbaar: false, waarnemingen: ['De zinkionen lossen op in de elektrolyt. Ze blijven niet bij de elektrode.', 'Daarom kun je deze batterij niet opladen.'],
    uitleg: 'Zink is de reductor en de buitenkant (−). Bruinsteen (MnO₂) is de oxidator rond de grafietstaaf (+).'
  },
  {
    id: 'lood', naam: 'Loodaccu (auto-accu)', groep: 'Batterijen en accu’s', vorm: 'een', scheiding: 'geen', scheidingTekst: 'zwavelzuur (elektrolyt)',
    L: { elektrode: 'Pb', opl: 'H⁺ + SO₄²⁻', oplKleur: '#eef3f7' }, R: { elektrode: 'PbO₂', opl: 'H⁺ + SO₄²⁻', oplKleur: '#eef3f7' }, neg: 'L',
    ontladen: { neg: 'Pb + SO₄²⁻ → PbSO₄ + 2 e⁻', pos: 'PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻ → PbSO₄ + 2 H₂O', totaal: 'Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻ → 2 PbSO₄ + 2 H₂O' },
    laden: { neg: 'PbSO₄ + 2 e⁻ → Pb + SO₄²⁻', pos: 'PbSO₄ + 2 H₂O → PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻', totaal: '2 PbSO₄ + 2 H₂O → Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻' },
    ionen: [{ t: 'H⁺', q: 1 }, { t: 'SO₄²⁻', q: -2 }], V: 2.05, Vtekst: 'ΔV₀ = V₀(PbO₂/PbSO₄) − V₀(PbSO₄/Pb) = 1,69 − (−0,36) = 2,05 V',
    oplaadbaar: true, laadspanning: 'meer dan 2,05 V',
    waarnemingen: ['Bij stroomlevering ontstaat aan beide elektroden vast PbSO₄. Het blijft aan de platen zitten.', 'Het zwavelzuur wordt verdund: de dichtheid van de elektrolyt daalt.'],
    waarnemingenLaden: ['Bij opladen ontstaan Pb en PbO₂ weer uit PbSO₄.', 'Er ontstaat weer zwavelzuur: de dichtheid stijgt.'],
    uitleg: 'Alle stoffen die reageren zijn vast en blijven aan de platen zitten. Daarom kun je de accu opladen. Een zoutbrug is niet nodig.'
  },
  {
    id: 'nimh', naam: 'Nikkel-metaalhydride-accu (NiMH)', groep: 'Batterijen en accu’s', vorm: 'een', scheiding: 'poreus', scheidingTekst: 'gel met KOH',
    L: { elektrode: 'MH', opl: 'K⁺ + OH⁻', oplKleur: '#eef1f7' }, R: { elektrode: 'NiO(OH)', opl: 'K⁺ + OH⁻', oplKleur: '#eef1f7' }, neg: 'L',
    ontladen: { neg: 'MH + OH⁻ → M + H₂O + e⁻', pos: 'NiO(OH) + H₂O + e⁻ → Ni(OH)₂ + OH⁻', totaal: 'MH + NiO(OH) → M + Ni(OH)₂' },
    laden: { neg: 'M + H₂O + e⁻ → MH + OH⁻', pos: 'Ni(OH)₂ + OH⁻ → NiO(OH) + H₂O + e⁻', totaal: 'M + Ni(OH)₂ → MH + NiO(OH)' },
    ionen: [{ t: 'K⁺', q: 1 }, { t: 'OH⁻', q: -1 }], V: null, Vprak: 1.2, Vtekst: 'Een NiMH-accu levert ongeveer 1,2 V.',
    oplaadbaar: true, laadspanning: 'iets meer dan de bronspanning',
    waarnemingen: ['M is een mengsel van metalen dat waterstof kan opnemen.', 'Alle stoffen blijven vast aan de elektroden of zitten in de gel.'],
    uitleg: 'De stoffen die reageren blijven op hun plaats. Daarom is deze accu vaak op te laden.'
  },
  {
    id: 'liion', naam: 'Lithiumionaccu', groep: 'Batterijen en accu’s', vorm: 'een', scheiding: 'poreus', scheidingTekst: 'scheider met elektrolyt',
    L: { elektrode: 'LiC₆', opl: 'Li⁺', oplKleur: '#eef1f7' }, R: { elektrode: 'CoO₂', opl: 'Li⁺', oplKleur: '#eef1f7' }, neg: 'L',
    ontladen: { neg: 'LiC₆ → C₆ + Li⁺ + e⁻', pos: 'CoO₂ + Li⁺ + e⁻ → LiCoO₂', totaal: 'LiC₆ + CoO₂ → C₆ + LiCoO₂' },
    laden: { neg: 'C₆ + Li⁺ + e⁻ → LiC₆', pos: 'LiCoO₂ → CoO₂ + Li⁺ + e⁻', totaal: 'C₆ + LiCoO₂ → LiC₆ + CoO₂' },
    ionen: [{ t: 'Li⁺', q: 1 }], V: null, Vprak: 3.6, Vtekst: 'Een lithiumionaccu levert ongeveer 3,6 V.',
    oplaadbaar: true, laadspanning: 'iets meer dan de bronspanning',
    waarnemingen: ['De Li⁺-ionen pendelen tussen de grafietlaag en het kobaltoxide.', 'Ze blijven in de accu: daarom is hij oplaadbaar.'],
    uitleg: 'Bij stroomlevering gaan Li⁺-ionen van de grafietelektrode naar het kobaltoxide. Bij opladen gaan ze terug.'
  },
  {
    id: 'pem', naam: 'Waterstofbrandstofcel (PEM)', groep: 'Brandstofcellen', vorm: 'een', scheiding: 'membraan', scheidingTekst: 'membraan (laat alleen H⁺ door)',
    L: { elektrode: 'C', opl: '', oplKleur: '#f3f6fb', gasIn: 'H₂' }, R: { elektrode: 'C', opl: '', oplKleur: '#f3f6fb', gasIn: 'O₂', gasUit: 'H₂O' }, neg: 'L',
    ontladen: { neg: 'H₂ → 2 H⁺ + 2 e⁻', pos: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', totaal: '2 H₂ + O₂ → 2 H₂O' },
    ionen: [{ t: 'H⁺', q: 1 }], V: 1.23, Vtekst: 'ΔV₀ = V₀(O₂/H₂O) − V₀(H⁺/H₂) = 1,23 − 0,00 = 1,23 V',
    oplaadbaar: null, brandstofcel: true,
    waarnemingen: ['De cel blijft werken zolang er waterstof en zuurstof worden aangevoerd.', 'Er ontstaat alleen water.'],
    uitleg: 'Waterstof (de brandstof) is de reductor. Zuurstof is de oxidator. Het membraan laat alleen H⁺-ionen door.'
  },
  {
    id: 'methanol', naam: 'Methanolbrandstofcel', groep: 'Brandstofcellen', vorm: 'een', scheiding: 'membraan', scheidingTekst: 'membraan (laat alleen H⁺ door)',
    L: { elektrode: 'C', opl: '', oplKleur: '#f3f6fb', gasIn: 'CH₃OH + H₂O', gasUit: 'CO₂' }, R: { elektrode: 'C', opl: '', oplKleur: '#f3f6fb', gasIn: 'O₂', gasUit: 'H₂O' }, neg: 'L',
    ontladen: { neg: 'CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻', pos: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', totaal: '2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O' },
    ionen: [{ t: 'H⁺', q: 1 }], V: null, Vtekst: 'Tel de halfreacties op (× 2 en × 3): H₂O en H⁺ vallen weg.',
    oplaadbaar: null, brandstofcel: true,
    waarnemingen: ['De totaalreactie is dezelfde als de verbranding van methanol.', 'Maar de energie komt vrij als elektrische energie, niet vooral als warmte.'],
    uitleg: 'Methanol reageert met water aan de negatieve elektrode. Er ontstaan CO₂, H⁺ en elektronen.'
  },
  {
    id: 'elektrolyse', naam: 'Elektrolyse van water (waterstof maken)', groep: 'Elektrolyse', vorm: 'een', scheiding: 'geen', scheidingTekst: 'water met wat Na₂SO₄',
    L: { elektrode: 'Pt', opl: 'Na⁺ + SO₄²⁻', oplKleur: '#eef3f7', bel: 'H₂' }, R: { elektrode: 'Pt', opl: 'Na⁺ + SO₄²⁻', oplKleur: '#eef3f7', bel: 'O₂' }, neg: 'L',
    extern: true,
    laden: { neg: '2 H₂O + 2 e⁻ → H₂ + 2 OH⁻', pos: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', totaal: '2 H₂O → 2 H₂ + O₂' },
    ionen: [{ t: 'Na⁺', q: 1 }, { t: 'SO₄²⁻', q: -2 }], V: null, Vmin: 1.23, Vtekst: 'Je hebt minstens 1,23 V nodig; in de praktijk meer.',
    oplaadbaar: null,
    waarnemingen: ['Aan de negatieve elektrode ontstaat waterstof, aan de positieve elektrode zuurstof.', 'Twee keer zoveel waterstof als zuurstof.'],
    uitleg: 'Een spanningsbron dwingt een reactie die niet vanzelf verloopt. Dat heet elektrolyse. Opladen van een accu is ook elektrolyse.'
  }
];
export const CEL = Object.fromEntries(CELLEN.map(c => [c.id, c]));

/** Een zelfgebouwde cel uit twee koppels (Vrij proberen). */
export function eigenCel(links, rechts, zout = 'KNO3') {
  const c = celUitKoppels(links, rechts);
  if (!c.stroom) {
    return {
      id: 'eigen', naam: 'Eigen cel', groep: 'Galvanische cellen', vorm: 'twee', scheiding: 'zoutbrug', scheidingTekst: `zoutbrug (${ZOUTEN[zout].naam})`,
      L: { elektrode: KOPPELS[links].elektrode, opl: KOPPELS[links].opl, oplKleur: KOPPELS[links].oplKleur },
      R: { elektrode: KOPPELS[rechts].elektrode, opl: KOPPELS[rechts].opl, oplKleur: KOPPELS[rechts].oplKleur },
      neg: null, geenStroom: true, ontladen: null, ionen: [], V: 0, Vtekst: 'Twee keer hetzelfde koppel: er is geen verschil in V₀, dus geen bronspanning.',
      waarnemingen: [], koppels: [links, rechts], zout
    };
  }
  return koppelCel('eigen', 'Eigen cel', links, rechts, zout);
}

/** Wat het beeld moet tekenen bij een toestand. modus: 'ontladen' | 'laden'. */
export function celToestand(cel, modus = 'ontladen') {
  const laden = cel.extern || modus === 'laden';
  const r = laden ? cel.laden : cel.ontladen;
  if (!cel.neg || !r) return { laden, stroom: false };
  const pos = cel.neg === 'L' ? 'R' : 'L';
  return {
    laden, stroom: true,
    // elektronen: bij stroomlevering van − naar +, bij opladen/elektrolyse van + via de bron naar −
    elektronenVan: laden ? pos : cel.neg, elektronenNaar: laden ? cel.neg : pos,
    oxidatieKant: laden ? pos : cel.neg, reductieKant: laden ? cel.neg : pos,
    // positieve ionen naar de kant waar reductie plaatsvindt, negatieve ionen naar de oxidatiekant
    plusNaar: laden ? cel.neg : pos, minNaar: laden ? pos : cel.neg,
    reacties: r
  };
}

/* ---------- energiedragers (gegevens staan ook in de opgaven) ----------
   dH: verbrandingswarmte in J/mol (positief getal; water als vloeistof tenzij anders vermeld)
   M: g/mol; rho: kg/m³ (vloeistoffen); gas: true voor gassen bij 298 K en p₀ (Vm = 2,45·10⁻² m³/mol) */
export const BRANDSTOFFEN = {
  waterstof: { naam: 'waterstof', f: 'H₂', C: 0, H: 2, O: 0, dH: 2.86e5, M: 2.016, gas: true },
  methaan: { naam: 'methaan (aardgas)', f: 'CH₄', C: 1, H: 4, O: 0, dH: 8.90e5, M: 16.04, gas: true },
  ethaan: { naam: 'ethaan', f: 'C₂H₆', C: 2, H: 6, O: 0, dH: 15.6e5, M: 30.07, gas: true },
  propaan: { naam: 'propaan', f: 'C₃H₈', C: 3, H: 8, O: 0, dH: 22.2e5, M: 44.10, gas: true },
  butaan: { naam: 'butaan', f: 'C₄H₁₀', C: 4, H: 10, O: 0, dH: 28.8e5, M: 58.12, gas: true },
  hexaan: { naam: 'hexaan', f: 'C₆H₁₄', C: 6, H: 14, O: 0, dH: 41.6e5, M: 86.18, rho: 0.66e3 },
  octaan: { naam: 'octaan (benzine)', f: 'C₈H₁₈', C: 8, H: 18, O: 0, dH: 54.7e5, M: 114.2, rho: 0.70e3 },
  benzeen: { naam: 'benzeen', f: 'C₆H₆', C: 6, H: 6, O: 0, dH: 32.7e5, M: 78.11, rho: 0.88e3 },
  methanol: { naam: 'methanol', f: 'CH₃OH', C: 1, H: 4, O: 1, dH: 7.26e5, M: 32.04, rho: 0.79e3 },
  ethanol: { naam: 'ethanol', f: 'C₂H₅OH', C: 2, H: 6, O: 1, dH: 13.67e5, M: 46.07, rho: 0.79e3 },
  koolstof: { naam: 'koolstof (steenkool)', f: 'C', C: 1, H: 0, O: 0, dH: 3.935e5, M: 12.01 }
};
export const VM = 2.45e-2;   // m³/mol bij 298 K en p₀
export const M_CO2 = 44.01;
export const perKg = b => b.dH / b.M / 1000;                  // J/g = kJ/kg → MJ/kg
export const perL = b => perKg(b) * b.rho / 1000;              // MJ/L
export const perM3 = b => (b.dH / VM) / 1e6;                  // MJ/m³
export const co2PerMJ = b => (b.C * M_CO2) / (b.dH / 1e6);    // g CO₂ per MJ
export const chVerhouding = b => (b.H ? b.C / b.H : Infinity);

/* Accu's: orde van grootte, praktijkwaarden lopen uiteen (zie Voor de docent). */
export const ACCU_DICHTHEID = [
  { naam: 'NiMH-accu', van: 0.2, tot: 0.4 },
  { naam: 'lithiumionaccu', van: 0.4, tot: 0.9 }
];

/* ---------- brandstofcel: halfreactie van een brandstof in zuur milieu ---------- */
export const BRANDSTOFCEL_STOFFEN = {
  waterstof: { f: 'H₂', C: 0, H: 2, O: 0 },
  methaan: { f: 'CH₄', C: 1, H: 4, O: 0 },
  methanol: { f: 'CH₃OH', C: 1, H: 4, O: 1 },
  ethanol: { f: 'C₂H₅OH', C: 2, H: 6, O: 1 },
  mierenzuur: { f: 'HCOOH', C: 1, H: 2, O: 2 },
  propaan: { f: 'C₃H₈', C: 3, H: 8, O: 0 },
  glucose: { f: 'C₆H₁₂O₆', C: 6, H: 12, O: 6 }
};
/** CₓHᵧO_z + (2x−z) H₂O → x CO₂ + (4x+y−2z) H⁺ + (4x+y−2z) e⁻ */
export function brandstofHalf(s) {
  const w = 2 * s.C - s.O, e = 4 * s.C + s.H - 2 * s.O;
  const links = [s.f, w > 0 ? co(w) + 'H₂O' : null].filter(Boolean).join(' + ');
  const rechts = [s.C ? co(s.C) + 'CO₂' : null, co(e) + 'H⁺', co(e) + 'e⁻'].filter(Boolean).join(' + ');
  return { water: w, e, o2: e / 4, tekst: `${links} → ${rechts}` };
}

/* =====================================================================
   LEERPAD
   ===================================================================== */
export const LEVELS = [
  { id: 1, groep: 'De elektrochemische cel', title: 'Positief of negatief?', ex: 'sterkste oxidator → positieve elektrode', desc: 'Zoek de sterkste oxidator en de sterkste reductor. Bepaal welke elektrode positief is.' },
  { id: 2, groep: 'De elektrochemische cel', title: 'Halfreacties en totaalreactie', ex: 'Zn → Zn²⁺ + 2 e⁻', desc: 'Kies de halfreactie aan de negatieve elektrode en maak de totaalreactie.' },
  { id: 3, groep: 'De elektrochemische cel', title: 'Elektronen en ionen', ex: 'e⁻ door de draad, ionen door de zoutbrug', desc: 'Welke kant op gaan de elektronen? En de ionen in de zoutbrug?' },
  { id: 4, groep: 'De elektrochemische cel', title: 'Bronspanning berekenen', ex: 'ΔV₀ = V₀(ox) − V₀(red)', desc: 'Bereken de bronspanning met de standaardelektrodepotentialen.' },
  { id: 5, groep: 'Batterij, accu en brandstofcel', title: 'Opladen en ontladen', ex: 'opladen = elektrolyse', desc: 'Wat gebeurt er bij opladen? Waarom kun je de ene batterij wel opladen en de andere niet?' },
  { id: 6, groep: 'Batterij, accu en brandstofcel', title: 'Brandstofcellen', ex: 'CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻', desc: 'Stel de halfreactie van een brandstof op en reken met elektronen en zuurstof.' },
  { id: 7, groep: 'Energie en duurzaamheid', title: 'Energiedichtheid', ex: 'MJ per kg en MJ per L', desc: 'Reken de verbrandingswarmte om naar energie per kilogram en per liter.' },
  { id: 8, groep: 'Energie en duurzaamheid', title: 'Rendement en kwaliteit', ex: '0,65 × 0,45 = 0,29', desc: 'Reken met het rendement van een keten van omzettingen.' },
  { id: 9, groep: 'Energie en duurzaamheid', title: 'C/H-verhouding en CO₂', ex: 'CH₄: C/H = 0,25', desc: 'Hoe minder koolstof per waterstof, hoe minder CO₂ per MJ.' },
  { id: 10, groep: 'Alles samen', title: 'Alles door elkaar', ex: 'cel · accu · energie', desc: 'Vragen uit alle onderdelen door elkaar.' }
];

/* Een vraag: { level, tag, ask, big, beeld, stappen:[...] }
   stap: { soort:'keuze', vraag, opties:[tekst], goed, fout:{index:uitleg}, hint, goedTekst }
         { soort:'getal', vraag, eenheid, antwoord, tol, abs, hint, diagnose(waarde)→tekst|null, goedTekst } */
const keuzeStap = (vraag, goedeTekst, afleiders, r, extra = {}) => {
  const uniek = [...new Set(afleiders.map(a => (typeof a === 'string' ? a : a.t)))].filter(t => t !== goedeTekst);
  const items = r.schud([{ t: goedeTekst, ok: true }, ...uniek.map(t => ({ t, uitleg: (afleiders.find(a => typeof a !== 'string' && a.t === t) || {}).uitleg }))]);
  const fout = {};
  items.forEach((it, i) => { if (!it.ok && it.uitleg) fout[i] = it.uitleg; });
  return { soort: 'keuze', vraag, opties: items.map(i => i.t), goed: items.findIndex(i => i.ok), fout, ...extra };
};

function kiesKoppelPaar(r, { zonderGas = false, minVerschil = 0.1 } = {}) {
  const ids = KOPPEL_IDS.filter(k => !zonderGas || (k !== 'Cl2' && k !== 'H2'));
  for (let i = 0; i < 200; i++) {
    const a = r.kies(ids), b = r.kies(ids);
    if (a !== b && Math.abs(KOPPELS[a].V0 - KOPPELS[b].V0) >= minVerschil) return [a, b];
  }
  return ['Zn', 'Cu'];
}
const halfcelTekst = k => KOPPELS[k].oplNaam;

function vraag1(r) {
  const [a, b] = kiesKoppelPaar(r);
  const cel = celUitKoppels(a, b);
  const soorten = [
    { t: KOPPELS[a].ox, k: a, rol: 'ox' }, { t: KOPPELS[a].red, k: a, rol: 'red' },
    { t: KOPPELS[b].ox, k: b, rol: 'ox' }, { t: KOPPELS[b].red, k: b, rol: 'red' }
  ];
  const goedOx = KOPPELS[cel.oxidator].ox;
  const af = soorten.filter(s => s.t !== goedOx).map(s => ({
    t: s.t,
    uitleg: s.rol === 'red' ? `${s.t} is een reductor: het kan elektronen afstaan, niet opnemen.` : `${s.t} is ook een oxidator, maar een zwakkere. Vergelijk de V₀-waarden: de hoogste V₀ hoort bij de sterkste oxidator.`
  }));
  const tabel = `V₀(${koppelNaam(a)}) = ${volt(KOPPELS[a].V0)} · V₀(${koppelNaam(b)}) = ${volt(KOPPELS[b].V0)}`;
  const elA = `de elektrode in halfcel A (${KOPPELS[a].elektrode})`, elB = `de elektrode in halfcel B (${KOPPELS[b].elektrode})`;
  const posA = cel.posKant === 'L';
  return {
    tag: 'cel', ask: `Halfcel A: ${halfcelTekst(a)}. Halfcel B: ${halfcelTekst(b)}.`, big: 'Welke elektrode is positief?',
    gegeven: tabel,
    beeld: { soort: 'cel', cel: eigenCel(a, b), verborgen: true, labels: ['A', 'B'] },
    stappen: [
      keuzeStap('Welk deeltje is de sterkste oxidator?', goedOx, af, r, { hint: 'Een oxidator neemt elektronen op. Zoek de deeltjes links in de halfreacties. Hoe hoger V₀, hoe sterker de oxidator.' }),
      keuzeStap('Welke elektrode is de positieve elektrode?', posA ? elA : elB, [{ t: posA ? elB : elA, uitleg: 'Daar reageert de reductor: die elektrode staat elektronen af en wordt negatief.' }], r,
        { hint: 'De oxidator neemt elektronen op van de elektrode. Die elektrode krijgt een tekort aan elektronen: hij wordt positief.', onthul: true,
          goedTekst: `${goedOx} neemt elektronen op. Daar is de positieve elektrode.` })
    ],
    samenvatting: `${koppelNaam(a)} en ${koppelNaam(b)}: + bij ${KOPPELS[cel.oxidator].elektrode}`
  };
}

function vraag2(r) {
  const [a, b] = kiesKoppelPaar(r);
  const cel = celUitKoppels(a, b);
  const R = cel.reductor, O = cel.oxidator;
  const goed = halfreactie(R, 'ox');
  const afl = [
    { t: halfreactie(R, 'red'), uitleg: 'Dit is een reductie: de elektronen staan links. Aan de negatieve elektrode staat de reductor elektronen af.' },
    { t: halfreactie(O, 'red'), uitleg: 'Dit is de reactie van de oxidator. Die verloopt aan de positieve elektrode.' },
    { t: halfreactie(R, 'ox', { n: KOPPELS[R].n === 1 ? 2 : KOPPELS[R].n - 1 }), uitleg: 'Tel de lading links en rechts. Die moet gelijk zijn.' }
  ];
  const totGoed = totaalreactie(O, R);
  const totAfl = [];
  const zonder = totaalreactie(O, R, { gelijkmaken: false });
  if (zonder !== totGoed) totAfl.push({ t: zonder, uitleg: 'Het aantal elektronen moet in beide halfreacties gelijk zijn. Vermenigvuldig eerst.' });
  totAfl.push({ t: totGoed.split(' → ').reverse().join(' → '), uitleg: 'Dit is de omgekeerde reactie. De sterkste oxidator reageert met de sterkste reductor.' });
  totAfl.push({ t: `${halfreactie(O, 'red').split(' → ')[0]} + ${KOPPELS[R].red} → ${KOPPELS[O].red} + ${KOPPELS[R].ox}`, uitleg: 'Elektronen mogen niet in de totaalreactie staan. Ze vallen weg bij het optellen.' });
  return {
    tag: 'halfreacties', ask: `Een cel met ${KOPPELS[a].naam} (${koppelNaam(a)}) en ${KOPPELS[b].naam} (${koppelNaam(b)}).`, big: 'Wat gebeurt er aan de elektroden?',
    gegeven: `V₀(${koppelNaam(a)}) = ${volt(KOPPELS[a].V0)} · V₀(${koppelNaam(b)}) = ${volt(KOPPELS[b].V0)}`,
    beeld: { soort: 'cel', cel: eigenCel(a, b), verborgen: true },
    stappen: [
      keuzeStap('Welke halfreactie verloopt aan de negatieve elektrode?', goed, afl, r, { hint: `De reductor (${KOPPELS[R].red}) staat aan de negatieve elektrode elektronen af. Elektronen staan dan rechts van de pijl.`, onthul: true }),
      keuzeStap('Wat is de totaalreactie?', totGoed, totAfl, r, { hint: 'Maak het aantal elektronen in beide halfreacties gelijk. Tel ze op en streep de elektronen weg.' })
    ],
    samenvatting: totGoed
  };
}

function vraag3(r) {
  let a, b, zout;
  for (let i = 0; i < 50; i++) {
    [a, b] = kiesKoppelPaar(r, { zonderGas: true });
    zout = r.kies(Object.keys(ZOUTEN));
    if (zoutPast(zout, a, b)) break;
  }
  if (!zoutPast(zout, a, b)) zout = 'KNO3';
  const cel = celUitKoppels(a, b), Z = ZOUTEN[zout];
  const negEl = KOPPELS[cel.reductor].elektrode, posEl = KOPPELS[cel.oxidator].elektrode;
  const nNeg = KOPPELS[cel.reductor].naam, nPos = KOPPELS[cel.oxidator].naam;
  const plusVraag = r() < 0.5;
  const ion = plusVraag ? Z.plus : Z.min;
  const naarPos = `naar de halfcel met ${nPos} (${KOPPELS[cel.oxidator].opl})`, naarNeg = `naar de halfcel met ${nNeg} (${KOPPELS[cel.reductor].opl})`;
  const goed2 = plusVraag ? naarPos : naarNeg, fout2 = plusVraag ? naarNeg : naarPos;
  return {
    tag: 'transport', ask: `Halfcel A: ${halfcelTekst(a)}. Halfcel B: ${halfcelTekst(b)}. In de zoutbrug zit ${Z.naam}.`, big: 'Hoe bewegen elektronen en ionen?',
    gegeven: `V₀(${koppelNaam(a)}) = ${volt(KOPPELS[a].V0)} · V₀(${koppelNaam(b)}) = ${volt(KOPPELS[b].V0)}`,
    beeld: { soort: 'cel', cel: eigenCel(a, b, zout), verborgen: true, labels: ['A', 'B'] },
    stappen: [
      keuzeStap('Hoe lopen de elektronen door de draad?', `van ${negEl} naar ${posEl}`, [
        { t: `van ${posEl} naar ${negEl}`, uitleg: 'Elektronen ontstaan aan de negatieve elektrode, waar de reductor reageert. Ze lopen naar de positieve elektrode.' },
        { t: 'door de zoutbrug', uitleg: 'Elektronen gaan nooit door een oplossing of zoutbrug. Ze gaan alleen door de draad.' }
      ], r, { hint: 'Bepaal eerst waar de reductor reageert. Daar komen de elektronen vrij.', onthul: true }),
      keuzeStap(`Waar gaan de ${ion}-ionen in de zoutbrug naartoe?`, goed2, [
        { t: fout2, uitleg: plusVraag ? 'In de halfcel van de oxidator verdwijnt positieve lading (of ontstaat negatieve lading). Daar zijn positieve ionen nodig.' : 'In de halfcel van de reductor ontstaan positieve ionen. Daar zijn negatieve ionen nodig om de lading te compenseren.' },
        { t: 'ze blijven op hun plaats', uitleg: 'Zonder ionentransport loopt de stroom niet. De ionen in de zoutbrug sluiten de stroomkring.' }
      ], r, { hint: 'Elke oplossing moet neutraal blijven. Waar ontstaat een overschot aan positieve lading? Daar gaan negatieve ionen naartoe.' })
    ],
    samenvatting: `e⁻ van ${negEl} naar ${posEl}; ${ion} ${plusVraag ? 'naar +' : 'naar −'}`
  };
}

function vraag4(r) {
  const [a, b] = kiesKoppelPaar(r);
  const cel = celUitKoppels(a, b);
  const Vo = KOPPELS[cel.oxidator].V0, Vr = KOPPELS[cel.reductor].V0;
  return {
    tag: 'rekenen', ask: `Een cel met de koppels ${koppelNaam(a)} en ${koppelNaam(b)}.`, big: 'Bereken de bronspanning.',
    gegeven: `V₀(${koppelNaam(a)}) = ${volt(KOPPELS[a].V0)} · V₀(${koppelNaam(b)}) = ${volt(KOPPELS[b].V0)}`,
    beeld: { soort: 'cel', cel: eigenCel(a, b), verborgen: true, meterVerborgen: true },
    stappen: [
      keuzeStap('Welk koppel levert de oxidator?', koppelNaam(cel.oxidator), [{ t: koppelNaam(cel.reductor), uitleg: 'Dit koppel heeft de laagste V₀. Het levert de reductor.' }], r,
        { hint: 'De oxidator hoort bij het koppel met de hoogste V₀.', onthul: true }),
      { soort: 'getal', vraag: 'Bereken ΔV₀ in volt.', eenheid: 'V', antwoord: cel.V, tol: 0.006, abs: true,
        hint: 'ΔV₀ = V₀(oxidator) − V₀(reductor). Let op min min.',
        diagnose: w => klopt(w, Math.round((Vo + Vr) * 100) / 100, 0.006, true) && Vr !== 0 && Vo !== 0 ? 'Je hebt de twee V₀-waarden opgeteld. Je moet ze aftrekken: V₀(ox) − V₀(red).'
          : klopt(w, -cel.V, 0.006, true) ? 'Je hebt in de verkeerde volgorde afgetrokken. Een bronspanning is positief: V₀(ox) − V₀(red).' : null,
        goedTekst: `ΔV₀ = ${fmt(Vo)} − (${fmt(Vr)}) = ${fmt(cel.V)} V`, meterNaGoed: true }
    ],
    samenvatting: `ΔV₀ = ${fmt(cel.V)} V`
  };
}

const ACCU_IDS = ['lood', 'nimh', 'liion'];
function vraag5(r) {
  const type = r.int(1, 4);
  if (type === 1) {
    const cel = CEL[r.kies(ACCU_IDS)];
    const kant = r() < 0.5 ? 'neg' : 'pos';
    const reactie = cel.laden[kant];
    const isOx = kant === 'pos';
    return {
      tag: 'opladen', ask: `${cel.naam}. Tijdens het opladen verloopt aan een elektrode:`, big: reactie,
      beeld: { soort: 'cel', cel, modus: 'laden', verborgen: true },
      stappen: [
        keuzeStap('Is dit een oxidatie of een reductie?', isOx ? 'oxidatie' : 'reductie', [{ t: isOx ? 'reductie' : 'oxidatie', uitleg: isOx ? 'Kijk waar de elektronen staan. Rechts van de pijl betekent: elektronen worden afgestaan.' : 'Kijk waar de elektronen staan. Links van de pijl betekent: elektronen worden opgenomen.' }], r,
          { hint: 'Staan de elektronen rechts, dan worden ze afgestaan: oxidatie.' }),
        keuzeStap('Is dit de positieve of de negatieve elektrode van de accu?', kant === 'pos' ? 'de positieve elektrode' : 'de negatieve elektrode',
          [{ t: kant === 'pos' ? 'de negatieve elektrode' : 'de positieve elektrode', uitleg: 'Bij opladen draaien de reacties om, maar de polen blijven hetzelfde. De + van de lader trekt elektronen weg: daar is oxidatie.' }], r,
          { hint: 'Bij opladen haalt de lader elektronen weg bij de positieve elektrode. Daar verloopt dus een oxidatie.', onthul: true })
      ],
      samenvatting: `${cel.naam}: opladen ${kant === 'pos' ? '+ = oxidatie' : '− = reductie'}`
    };
  }
  if (type === 2) {
    const cel = CEL[r.kies(ACCU_IDS)];
    const posEl = cel.R.elektrode;
    return {
      tag: 'opladen', ask: `Je laadt een ${cel.naam.toLowerCase()} op met een lader.`, big: `Waar sluit je de ${posEl}-elektrode op aan?`,
      beeld: { soort: 'cel', cel, modus: 'laden', verborgen: true },
      stappen: [
        keuzeStap(`Is de ${posEl}-elektrode bij stroomlevering de positieve of de negatieve elektrode?`, 'de positieve elektrode', [{ t: 'de negatieve elektrode', uitleg: `${posEl} is (bevat) de oxidator: die neemt bij stroomlevering elektronen op.` }], r,
          { hint: 'Kijk welke stof elektronen opneemt bij stroomlevering: de oxidator. Daar is de positieve elektrode.' }),
        keuzeStap('Op welke pool van de lader sluit je deze elektrode aan?', 'op de pluspool van de lader', [
          { t: 'op de minpool van de lader', uitleg: 'Dan werkt de lader tegen de accu in. Plus gaat naar plus, min naar min.' },
          { t: 'het maakt niet uit', uitleg: 'Het maakt wel uit: alleen zo draaien de reacties om.' }
        ], r, { hint: 'De pluspool van de lader trekt elektronen weg. Bij de positieve elektrode moet bij opladen een oxidatie verlopen.', onthul: true })
      ],
      samenvatting: `${posEl} aan de + van de lader`
    };
  }
  if (type === 3) {
    const keuze = r.kies(['zinkbruinsteen', 'lood', 'nimh', 'liion', 'reddingsvest']);
    const cel = CEL[keuze];
    const kan = !!cel.oplaadbaar;
    const redenGoed = kan ? 'De stoffen die ontstaan blijven vast aan de elektroden zitten.' : (keuze === 'zinkbruinsteen' ? 'De zinkionen lossen op en blijven niet bij de elektrode.' : 'Het magnesium lost op in het zeewater en verdwijnt van de elektrode.');
    return {
      tag: 'oplaadbaar', ask: `${cel.naam}. Bij stroomlevering: ${cel.ontladen.neg} en ${cel.ontladen.pos}.`, big: 'Kun je deze cel opladen?',
      beeld: { soort: 'cel', cel, verborgen: true },
      stappen: [
        keuzeStap('Kun je deze cel opladen?', kan ? 'ja' : 'nee', [kan ? 'nee' : 'ja'], r, { hint: 'Een cel is oplaadbaar als de reactieproducten bij de elektroden blijven.' }),
        keuzeStap('Waarom?', redenGoed, [
          kan ? { t: 'De ionen lossen op in de elektrolyt.', uitleg: 'Kijk naar de stoffen rechts van de pijlen: ze zijn vast.' } : { t: 'De stoffen die ontstaan blijven vast aan de elektroden zitten.', uitleg: 'Kijk naar de ionen die ontstaan: ze lossen op en bewegen weg.' },
          { t: 'De bronspanning is te hoog.', uitleg: 'De hoogte van de spanning bepaalt niet of je kunt opladen.' }
        ], r, { hint: 'Bij opladen moeten de reacties omgekeerd verlopen. Dan moeten de stoffen nog bij de elektrode zijn.' })
      ],
      samenvatting: `${cel.naam}: ${kan ? 'oplaadbaar' : 'niet oplaadbaar'}`
    };
  }
  const cel = CEL.lood;
  return {
    tag: 'laadspanning', ask: 'Een loodaccu wordt opgeladen. Bij opladen verlopen de reacties van de stroomlevering omgekeerd.', big: 'Hoe hoog moet de laadspanning minstens zijn?',
    gegeven: 'V₀(PbO₂/PbSO₄) = +1,69 V · V₀(PbSO₄/Pb) = −0,36 V',
    beeld: { soort: 'cel', cel, modus: 'laden', verborgen: true, meterVerborgen: true },
    stappen: [
      keuzeStap('Hoe heet het proces bij opladen?', 'elektrolyse', [{ t: 'verbranding', uitleg: 'Er reageert geen stof met zuurstof.' }, { t: 'neutralisatie', uitleg: 'Dat is een zuur-basereactie. Hier gaat het om redox.' }], r,
        { hint: 'Een reactie die verloopt door elektrische stroom van buiten.' }),
      { soort: 'getal', vraag: 'Minimale laadspanning in volt:', eenheid: 'V', antwoord: 2.05, tol: 0.006, abs: true,
        hint: 'De lader moet minstens de bronspanning van de accu overwinnen: ΔV₀ = V₀(ox) − V₀(red).',
        diagnose: w => klopt(w, 1.33, 0.006, true) ? 'Je hebt opgeteld. Trek af: 1,69 − (−0,36).' : null,
        goedTekst: 'ΔV₀ = 1,69 − (−0,36) = 2,05 V. De lader moet meer dan 2,05 V leveren.', meterNaGoed: true }
    ],
    samenvatting: 'laadspanning > 2,05 V'
  };
}

function vraag6(r) {
  const id = r.kies(Object.keys(BRANDSTOFCEL_STOFFEN));
  const s = BRANDSTOFCEL_STOFFEN[id], h = brandstofHalf(s);
  const stap2Type = r.int(1, 3);
  const cel = { ...CEL.methanol, id: 'bc-' + id, naam: `${id[0].toUpperCase() + id.slice(1)}brandstofcel`,
    L: { ...CEL.methanol.L, gasIn: s.f + (h.water > 0 ? ' + H₂O' : ''), gasUit: s.C ? 'CO₂' : '' },
    ontladen: { neg: h.tekst, pos: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', totaal: '' } };
  const stap1 = {
    soort: 'getal', vraag: `Hoeveel elektronen staan in de halfreactie van één ${s.f}?`, eenheid: 'e⁻', antwoord: h.e, tol: 0, abs: true,
    hint: `Schema: ${s.f}${h.water ? ' + … H₂O' : ''} → ${s.C ? s.C + ' CO₂ + ' : ''}… H⁺ + … e⁻. Maak eerst C en O kloppend (met H₂O), dan H (met H⁺), dan de lading (met e⁻).`,
    diagnose: w => (w === s.H ? 'Je telde alleen de H-atomen van de brandstof. Vergeet de H uit het water niet.' : null),
    goedTekst: h.tekst, onthul: true
  };
  let stap2;
  if (stap2Type === 1) {
    stap2 = { soort: 'getal', vraag: `Hoeveel moleculen O₂ reageren per molecuul ${s.f}?`, eenheid: 'O₂', antwoord: h.o2, tol: 0.001, abs: true,
      hint: 'Aan de positieve elektrode: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O. Eén O₂ neemt dus 4 elektronen op.',
      diagnose: w => (klopt(w, h.e, 0.001, true) ? 'Eén O₂ neemt 4 elektronen op, niet 1. Deel het aantal elektronen door 4.' : null),
      goedTekst: `${h.e} e⁻ ÷ 4 = ${fmt(h.o2, h.o2 % 1 ? 1 : 0)} O₂ per ${s.f}` };
  } else if (stap2Type === 2) {
    stap2 = keuzeStap('Hoe bewegen de H⁺-ionen door het membraan?', 'van de negatieve naar de positieve elektrode', [
      { t: 'van de positieve naar de negatieve elektrode', uitleg: 'H⁺ ontstaat bij de brandstof (−) en is nodig bij zuurstof (+).' },
      { t: 'ze gaan niet door het membraan; de elektronen wel', uitleg: 'Elektronen gaan door de draad. Het membraan laat juist H⁺ door.' }
    ], r, { hint: 'Waar ontstaat H⁺, en waar is H⁺ nodig?' });
  } else {
    stap2 = keuzeStap('Aan welke elektrode ontstaat water?', 'aan de positieve elektrode', [
      { t: 'aan de negatieve elektrode', uitleg: h.water > 0 ? `Aan de negatieve elektrode wordt water juist verbruikt: ${h.tekst}.` : 'Aan de negatieve elektrode ontstaan H⁺ en elektronen, geen water.' },
      { t: 'aan beide elektroden', uitleg: 'Kijk naar beide halfreacties: water staat maar bij één elektrode rechts van de pijl.' }
    ], r, { hint: 'Water ontstaat waar zuurstof reageert: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O.' });
  }
  return {
    tag: 'brandstofcel', ask: `Een brandstofcel met ${id} (${s.f}) en zuurstof. Het membraan laat alleen H⁺ door.`, big: `${s.f}${h.water ? ' + H₂O' : ''} → ${s.C ? 'CO₂ + ' : ''}H⁺ + e⁻`,
    beeld: { soort: 'cel', cel, verborgen: true },
    stappen: [stap1, stap2],
    samenvatting: h.tekst
  };
}

function vraag7(r) {
  const vloeibaar = ['hexaan', 'octaan', 'benzeen', 'methanol', 'ethanol'];
  const gassen = ['waterstof', 'methaan', 'propaan'];
  const id = r.kies([...vloeibaar, ...gassen]);
  const b = BRANDSTOFFEN[id];
  const isGas = !!b.gas;
  const kg = perKg(b);
  const stap2 = isGas
    ? { soort: 'getal', vraag: 'Energiedichtheid in MJ per m³ (298 K, p₀):', eenheid: 'MJ m⁻³', antwoord: perM3(b), tol: 0.02,
        hint: `Eén mol gas neemt 2,45·10⁻² m³ in. Hoeveel mol zit er in 1 m³? Vermenigvuldig met ${fmtSig(b.dH, 3)} J/mol.`,
        diagnose: w => (klopt(w, perM3(b) * 1e6, 0.02) ? 'Je antwoord is in J per m³. Deel door 10⁶ voor MJ.' : null),
        goedTekst: `${fmtSig(b.dH, 3)} J/mol ÷ 2,45·10⁻² m³/mol = ${fmtSig(perM3(b) * 1e6, 3)} J/m³ = ${fmtSig(perM3(b), 3)} MJ/m³` }
    : { soort: 'getal', vraag: 'Energiedichtheid in MJ per L:', eenheid: 'MJ L⁻¹', antwoord: perL(b), tol: 0.02,
        hint: `1 L weegt ${fmtSig(b.rho / 1000, 2)} kg. Vermenigvuldig de energie per kg met de massa van 1 L.`,
        diagnose: w => (klopt(w, perL(b) * 1000, 0.02) ? 'Let op de eenheid: 1 m³ = 1000 L.' : null),
        goedTekst: `${fmtSig(kg, 3)} MJ/kg × ${fmtSig(b.rho / 1000, 2)} kg/L = ${fmtSig(perL(b), 3)} MJ/L` };
  return {
    tag: 'energiedichtheid', ask: `Verbrandingswarmte van ${b.naam}: ${fmtSig(b.dH, 3)} J mol⁻¹. M = ${fmtSig(b.M, 4)} g mol⁻¹.${isGas ? '' : ` Dichtheid: ${fmtSig(b.rho, 2)} kg m⁻³.`}`,
    big: `Energiedichtheid van ${b.f}`,
    beeld: { soort: 'energie', verberg: id },
    stappen: [
      { soort: 'getal', vraag: 'Energiedichtheid in MJ per kg:', eenheid: 'MJ kg⁻¹', antwoord: kg, tol: 0.02,
        hint: 'Deel de energie per mol door de massa per mol. J per g is hetzelfde als kJ per kg. Deel nog door 1000 voor MJ per kg.',
        diagnose: w => (klopt(w, kg * 1000, 0.02) ? 'Je antwoord is in kJ per kg. Deel door 1000 voor MJ per kg.' : klopt(w, kg / 1000, 0.02) ? 'Je antwoord is 1000 keer te klein. J/g = kJ/kg; deel daarna door 1000 voor MJ/kg.' : klopt(w, b.dH * b.M / 1e6, 0.02) ? 'Je hebt vermenigvuldigd met M. Je moet delen door M.' : null),
        goedTekst: `${fmtSig(b.dH, 3)} J/mol ÷ ${fmtSig(b.M, 4)} g/mol = ${fmtSig(kg * 1000, 3)} J/g = ${fmtSig(kg, 3)} MJ/kg`, onthul: true },
      stap2
    ],
    samenvatting: `${b.f}: ${fmtSig(kg, 3)} MJ/kg`
  };
}

function vraag8(r) {
  const type = r.int(1, 3);
  if (type === 1) {
    const a = r.kies([60, 65, 70, 75, 80]), b = r.kies([40, 45, 50, 55, 60]), X = r.kies([10, 20, 50, 100]);
    const t = (a / 100) * (b / 100);
    return {
      tag: 'rendement', ask: `Met stroom uit windmolens maak je waterstof door elektrolyse (rendement ${a} %). Een brandstofcel zet de waterstof weer om in elektrische energie (rendement ${b} %).`,
      big: 'Hoeveel blijft er over?',
      beeld: { soort: 'keten', stappen: [['elektrolyse', a], ['brandstofcel', b]], verborgen: true },
      stappen: [
        { soort: 'getal', vraag: 'Totaal rendement van de keten (%):', eenheid: '%', antwoord: t * 100, tol: 0.006,
          hint: 'Vermenigvuldig de rendementen als breuk: 0,… × 0,…', diagnose: w => (klopt(w, (a + b) / 2, 0.01) ? 'Je nam het gemiddelde. Rendementen vermenigvuldig je.' : klopt(w, a + b - 100, 0.01) ? 'Rendementen vermenigvuldig je; je mag ze niet optellen of aftrekken.' : null),
          goedTekst: `${fmt(a / 100)} × ${fmt(b / 100)} = ${fmtSig(t, 3)} → ${fmtSig(t * 100, 3)} %`, onthul: true },
        { soort: 'getal', vraag: `Hoeveel MJ elektrische energie moet je erin stoppen om ${X} MJ elektrische energie terug te krijgen?`, eenheid: 'MJ', antwoord: X / t, tol: 0.02,
          hint: 'Nuttige energie = rendement × toegevoerde energie. Dus toegevoerd = nuttig ÷ rendement.', diagnose: w => (klopt(w, X * t, 0.02) ? 'Je hebt vermenigvuldigd. Je moet delen door het rendement: er is méér nodig dan je terugkrijgt.' : null),
          goedTekst: `${X} MJ ÷ ${fmtSig(t, 3)} = ${fmtSig(X / t, 3)} MJ` }
      ],
      samenvatting: `keten ${a} % × ${b} % = ${fmtSig(t * 100, 3)} %`
    };
  }
  if (type === 2) {
    const a = r.kies([90, 92, 95]), b = r.kies([85, 90, 95]), c = r.kies([85, 90, 92]);
    const t = (a / 100) * (b / 100) * (c / 100);
    return {
      tag: 'rendement', ask: `Een elektrische auto: laden van de accu ${a} %, ontladen ${b} %, elektromotor ${c} %.`, big: 'Totaal rendement van stopcontact tot wiel?',
      beeld: { soort: 'keten', stappen: [['laden', a], ['ontladen', b], ['motor', c]], verborgen: true },
      stappen: [
        keuzeStap('Wat betekent een hoog rendement voor de kwaliteit van de energie?', 'Er gaat weinig energie verloren als warmte: de kwaliteit blijft hoog.', [
          { t: 'Er ontstaat meer energie dan je erin stopt.', uitleg: 'Energie gaat nooit verloren en ontstaat ook niet. Maar een deel wordt warmte: minder nuttig.' },
          { t: 'Het rendement zegt niets over kwaliteit.', uitleg: 'Wel: hoe hoger het rendement, hoe meer nuttige energie (hoge kwaliteit) er overblijft.' }
        ], r, { hint: 'Kwaliteit van energie = het deel dat nuttig te gebruiken is.' }),
        { soort: 'getal', vraag: 'Totaal rendement (%):', eenheid: '%', antwoord: t * 100, tol: 0.006,
          hint: 'Vermenigvuldig de drie rendementen als breuk.', diagnose: w => (klopt(w, (a + b + c) / 3, 0.01) ? 'Je nam het gemiddelde. Vermenigvuldig de rendementen.' : null),
          goedTekst: `${fmt(a / 100)} × ${fmt(b / 100)} × ${fmt(c / 100)} = ${fmtSig(t, 3)} → ${fmtSig(t * 100, 3)} %`, onthul: true }
      ],
      samenvatting: `${fmtSig(t * 100, 3)} %`
    };
  }
  const eta = r.kies([35, 40, 46, 55, 60]), E = r.kies([100, 250, 500, 800]);
  return {
    tag: 'rendement', ask: `Een elektriciteitscentrale heeft een rendement van ${eta} %. Er wordt ${E} MJ brandstof verbrand.`, big: 'Hoeveel is nuttig en hoeveel gaat verloren?',
    beeld: { soort: 'keten', stappen: [['centrale', eta]], verborgen: true },
    stappen: [
      { soort: 'getal', vraag: 'Elektrische energie (MJ):', eenheid: 'MJ', antwoord: (E * eta) / 100, tol: 0.01,
        hint: 'Nuttige energie = rendement × toegevoerde energie.', goedTekst: `${fmt(eta / 100)} × ${E} MJ = ${fmtSig((E * eta) / 100, 3)} MJ`, onthul: true },
      { soort: 'getal', vraag: 'Energie die als warmte verloren gaat (MJ):', eenheid: 'MJ', antwoord: E - (E * eta) / 100, tol: 0.01,
        hint: 'Wat niet nuttig is, gaat (vooral) als warmte naar de omgeving.', diagnose: w => (klopt(w, (E * eta) / 100, 0.01) ? 'Dat is de nuttige energie. Trek die af van het totaal.' : null),
        goedTekst: `${E} − ${fmtSig((E * eta) / 100, 3)} = ${fmtSig(E - (E * eta) / 100, 3)} MJ` }
    ],
    samenvatting: `${eta} % van ${E} MJ`
  };
}

function vraag9(r) {
  const opties = ['methaan', 'ethaan', 'propaan', 'butaan', 'hexaan', 'octaan', 'benzeen'];
  const id = r.kies(opties), b = BRANDSTOFFEN[id];
  const ch = chVerhouding(b);
  let stap2;
  if (r() < 0.5) {
    stap2 = { soort: 'getal', vraag: `Hoeveel gram CO₂ ontstaat per MJ bij verbranding van ${b.f}? (verbrandingswarmte ${fmtSig(b.dH, 3)} J mol⁻¹)`, eenheid: 'g MJ⁻¹', antwoord: co2PerMJ(b), tol: 0.02,
      hint: `Per mol ${b.f} ontstaat ${b.C} mol CO₂ (${b.C} × 44,01 g). Deel door de energie per mol in MJ.`,
      diagnose: w => (klopt(w, M_CO2 / (b.dH / 1e6), 0.02) && b.C > 1 ? `Er ontstaan ${b.C} mol CO₂ per mol ${b.f}, niet 1.` : null),
      goedTekst: `${b.C} × 44,01 g ÷ ${fmtSig(b.dH / 1e6, 3)} MJ = ${fmtSig(co2PerMJ(b), 3)} g CO₂ per MJ` };
  } else {
    const ander = BRANDSTOFFEN[r.kies(opties.filter(x => x !== id && Math.abs(chVerhouding(BRANDSTOFFEN[x]) - ch) > 0.05))];
    const best = co2PerMJ(b) < co2PerMJ(ander) ? b : ander, slecht = best === b ? ander : b;
    stap2 = keuzeStap(`Welke brandstof geeft de minste CO₂ per MJ: ${b.f} of ${ander.f}?`, `${best.f} (C/H = ${fmt(chVerhouding(best))})`,
      [{ t: `${slecht.f} (C/H = ${fmt(chVerhouding(slecht))})`, uitleg: 'Hoe meer koolstof per waterstof, hoe meer CO₂. Waterstof levert energie zonder CO₂.' }], r,
      { hint: 'Vergelijk de C/H-verhoudingen. Hoe kleiner, hoe minder CO₂ per MJ.' });
  }
  return {
    tag: 'C/H', ask: `${b.naam[0].toUpperCase() + b.naam.slice(1)}: ${b.f}.`, big: `C/H-verhouding van ${b.f}?`,
    beeld: { soort: 'co2', verberg: id },
    stappen: [
      { soort: 'getal', vraag: 'C/H-verhouding (2 decimalen):', eenheid: '', antwoord: ch, tol: 0.006, abs: true,
        hint: 'Deel het aantal C-atomen door het aantal H-atomen.', diagnose: w => (klopt(w, b.H / b.C, 0.01) ? 'Je deelde H door C. Het is C gedeeld door H.' : null),
        goedTekst: `${b.C}/${b.H} = ${fmt(ch)}`, onthul: true },
      stap2
    ],
    samenvatting: `${b.f}: C/H = ${fmt(ch)}`
  };
}

const MAKERS = { 1: vraag1, 2: vraag2, 3: vraag3, 4: vraag4, 5: vraag5, 6: vraag6, 7: vraag7, 8: vraag8, 9: vraag9 };
/** Maak een vraag voor een niveau. Niveau 10 = alles door elkaar. */
export function maakVraag(level, r = maakToeval()) {
  const l = level === 10 ? r.int(1, 9) : level;
  const v = MAKERS[l](r);
  return { ...v, level: l };
}

/* =====================================================================
   EXAMENOPGAVEN (examenstijl, eigen formulering en getallen)
   stap: { id, soort:'keuze'|'getal'|'reactie', vraag, ..., uitwerking }
   'reactie' wordt in de app nagekeken met pem-reactieinvoer.js
   ===================================================================== */
const F = 9.65e4;
export const EXAMENS = [
  {
    id: 'reddingsvest', titel: 'Een lampje op een reddingsvest', onderwerp: 'cel', beeld: { soort: 'cel', cel: 'reddingsvest' },
    maak: r => ({
      intro: ['Op veel reddingsvesten zit een lampje. Het lampje is aangesloten op een magnesiumstrip en een koperstrip. Op de koperstrip zit een laagje vast koper(I)chloride, CuCl. CuCl is slecht oplosbaar.',
        'Zodra het vest in zee komt, gaat het lampje branden. De totaalreactie is: Mg + 2 CuCl → Mg²⁺ + 2 Cu + 2 Cl⁻'],
      gegevens: ['V₀(CuCl/Cu) = +0,12 V', 'V₀(Mg²⁺/Mg) = −2,37 V'],
      stappen: [
        keuzeStap('a. Welke halfreactie verloopt aan de magnesiumstrip?', 'Mg → Mg²⁺ + 2 e⁻', [{ t: 'Mg²⁺ + 2 e⁻ → Mg', uitleg: 'Magnesium is de reductor: het staat elektronen af.' }, { t: 'CuCl + e⁻ → Cu + Cl⁻', uitleg: 'Dit verloopt aan de koperstrip.' }], r, { id: 'a', uitwerking: 'Mg staat elektronen af: Mg → Mg²⁺ + 2 e⁻.' }),
        keuzeStap('b. Is de magnesiumstrip de positieve of de negatieve elektrode?', 'negatief', ['positief'], r, { id: 'b', uitwerking: 'Aan de magnesiumstrip komen elektronen vrij. Die elektrode krijgt een overschot aan elektronen: de negatieve elektrode.' }),
        keuzeStap('c. Waarom gaat het lampje pas branden als het vest in zee komt?', 'Zeewater bevat ionen en sluit zo de stroomkring.', [
          { t: 'Zeewater levert de elektronen voor het lampje.', uitleg: 'De elektronen komen van het magnesium. Zeewater geleidt door ionen.' },
          { t: 'In koud water is de reactie sneller.', uitleg: 'Het gaat om de stroomkring: zonder elektrolyt geen ionentransport.' }], r, { id: 'c', uitwerking: 'Zeewater is de elektrolyt. De ionen sluiten de stroomkring tussen de twee strips.' }),
        { id: 'd', soort: 'getal', vraag: 'd. Bereken de bronspanning in V.', eenheid: 'V', antwoord: 2.49, tol: 0.006, abs: true, hint: 'ΔV₀ = V₀(oxidator) − V₀(reductor).', uitwerking: 'ΔV₀ = 0,12 − (−2,37) = 2,49 V' }
      ]
    })
  },
  {
    id: 'glucosecel', titel: 'Een batterij op glucose', onderwerp: 'brandstofcel', beeld: { soort: 'cel', cel: 'glucose' },
    maak: r => ({
      intro: ['Onderzoekers maken een kleine brandstofcel die werkt op glucose en zuurstof. Op elektrode A zit een enzym dat glucose (C₆H₁₂O₆) omzet in gluconolacton (C₆H₁₀O₆). Op elektrode B reageert zuurstof.',
        'Tussen de elektroden zit een membraan dat H⁺-ionen doorlaat.'],
      gegevens: [],
      stappen: [
        { id: 'a', soort: 'getal', vraag: 'a. Stel de halfreactie op: C₆H₁₂O₆ → C₆H₁₀O₆ + … H⁺ + … e⁻. Hoeveel elektronen staan erin?', eenheid: 'e⁻', antwoord: 2, tol: 0, abs: true, hint: 'Tel de H-atomen links en rechts. Het verschil gaat als H⁺ weg. Maak dan de lading kloppend.', uitwerking: 'C₆H₁₂O₆ → C₆H₁₀O₆ + 2 H⁺ + 2 e⁻' },
        keuzeStap('b. Welke elektrode is negatief?', 'elektrode A (glucose)', [{ t: 'elektrode B (zuurstof)', uitleg: 'Zuurstof is de oxidator en neemt elektronen op: dat is de positieve elektrode.' }], r, { id: 'b', uitwerking: 'Glucose is de reductor en staat elektronen af aan elektrode A: de negatieve elektrode.' }),
        keuzeStap('c. In welke richting bewegen de H⁺-ionen door het membraan?', 'van A naar B', [{ t: 'van B naar A', uitleg: 'H⁺ ontstaat bij glucose (A) en wordt verbruikt bij zuurstof (B).' }], r, { id: 'c', uitwerking: 'H⁺ ontstaat bij A en is nodig bij B: de ionen gaan van A naar B.' }),
        keuzeStap('d. Welke halfreactie verloopt aan elektrode B?', 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', [{ t: 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻', uitleg: 'Het membraan laat H⁺ door: de cel werkt in zuur milieu.' }, { t: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', uitleg: 'Dit is een oxidatie. Zuurstof wordt hier gereduceerd.' }], r, { id: 'd', uitwerking: 'In zuur milieu: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O.' }),
        { id: 'e', soort: 'getal', vraag: 'e. Hoeveel moleculen glucose reageren per molecuul O₂?', eenheid: '', antwoord: 2, tol: 0, abs: true, hint: 'Maak het aantal elektronen gelijk: O₂ neemt er 4 op, glucose staat er 2 af.', uitwerking: '2 C₆H₁₂O₆ + O₂ → 2 C₆H₁₀O₆ + 2 H₂O: 2 glucose per O₂.' }
      ]
    })
  },
  {
    id: 'koperfolie', titel: 'Koperfolie voor printplaten', onderwerp: 'elektrolyse', beeld: { soort: 'cel', cel: 'koperfolie' },
    maak: r => {
      const I = r.kies([1.5e4, 2.0e4, 2.5e4, 3.0e4]), dmu = r.kies([18, 35, 70]);
      const mole = I / F, molCu = mole / 2, g = molCu * 63.55, A = (g / 1000) / 8.96e3 / (dmu * 1e-6);
      return {
        intro: ['Koperfolie voor printplaten maak je met elektrolyse. Een draaiende trommel staat in een oplossing van kopersulfaat. De trommel is de negatieve elektrode. Op de trommel slaat koper neer. Het laagje wordt van de trommel getrokken als folie.',
          `De stroomsterkte is ${fmtSig(I, 2)} A. De folie is ${dmu} µm dik.`],
        gegevens: ['1 A = 1 C s⁻¹', 'Eén mol elektronen = 9,65·10⁴ C', 'M(Cu) = 63,55 g mol⁻¹', 'dichtheid van koper = 8,96·10³ kg m⁻³', '1 µm = 10⁻⁶ m'],
        stappen: [
          keuzeStap('a. Welke halfreactie verloopt aan de trommel?', 'Cu²⁺ + 2 e⁻ → Cu', [{ t: 'Cu → Cu²⁺ + 2 e⁻', uitleg: 'Aan de negatieve elektrode worden elektronen opgenomen: reductie.' }, { t: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', uitleg: 'Dit verloopt aan de positieve elektrode.' }], r, { id: 'a', uitwerking: 'Aan de negatieve elektrode: Cu²⁺ + 2 e⁻ → Cu.' }),
          { id: 'b', soort: 'getal', vraag: 'b. Hoeveel mol elektronen gaat er per seconde door de trommel?', eenheid: 'mol', antwoord: mole, tol: 0.02, hint: 'Per seconde gaat er I coulomb door. Deel door 9,65·10⁴ C per mol.', uitwerking: `${fmtSig(I, 2)} ÷ 9,65·10⁴ = ${fmtSig(mole, 3)} mol e⁻ per s` },
          { id: 'c', soort: 'getal', vraag: 'c. Hoeveel gram koper slaat er per seconde neer?', eenheid: 'g', antwoord: g, tol: 0.02, hint: 'Per mol Cu zijn 2 mol elektronen nodig.', diagnose: w => (klopt(w, mole * 63.55, 0.02) ? 'Per Cu²⁺ zijn twee elektronen nodig. Deel het aantal mol e⁻ eerst door 2.' : null), uitwerking: `${fmtSig(mole, 3)} ÷ 2 = ${fmtSig(molCu, 3)} mol Cu → × 63,55 = ${fmtSig(g, 3)} g` },
          { id: 'd', soort: 'getal', vraag: 'd. Hoeveel m² folie ontstaat er per seconde?', eenheid: 'm²', antwoord: A, tol: 0.02, hint: 'Volume = massa ÷ dichtheid (let op kg). Oppervlakte = volume ÷ dikte (in m).', uitwerking: `V = ${fmtSig(g / 1000, 3)} kg ÷ 8,96·10³ kg m⁻³ = ${fmtSig(g / 1000 / 8.96e3, 3)} m³; A = V ÷ ${dmu}·10⁻⁶ m = ${fmtSig(A, 3)} m²` }
        ]
      };
    }
  },
  {
    id: 'waterstofauto', titel: 'Waterstof in plaats van benzine', onderwerp: 'energie', beeld: { soort: 'energie' },
    maak: r => {
      const Vt = r.kies([40, 45, 50, 55, 60]), k = r.kies([2, 2.5, 3]);
      const E = Vt * 3.3e7, Eh = E / k, mol = Eh / 2.42e5, kg = (mol * 2.016) / 1000;
      return {
        intro: [`Een auto op waterstof moet met een volle tank net zo ver komen als een benzineauto met ${Vt} L benzine. Een benzineauto heeft voor dezelfde afstand ${fmt(k, k % 1 ? 1 : 0)} keer zoveel chemische energie nodig als een auto met een brandstofcel.`],
        gegevens: ['Bij verbranding van 1,0 L benzine komt 3,3·10⁷ J vrij.', 'Bij de omzetting van waterstof tot waterdamp komt 2,42·10⁵ J per mol H₂ vrij.', 'M(H₂) = 2,016 g mol⁻¹'],
        stappen: [
          keuzeStap('a. Wat zegt dit over de kwaliteit van de energie van waterstof in een brandstofcel?', 'Die is hoger: een groter deel wordt nuttige energie.', [{ t: 'Die is lager: waterstof bevat minder energie.', uitleg: 'Het gaat om het nuttige deel. De brandstofcel heeft minder energie nodig voor dezelfde afstand.' }, { t: 'Die is gelijk: energie gaat niet verloren.', uitleg: 'Energie gaat niet verloren, maar wordt wel minder nuttig (warmte).' }], r, { id: 'a', uitwerking: 'Bij dezelfde hoeveelheid energie is het nuttige deel bij de brandstofcel groter. De kwaliteit is hoger.' }),
          { id: 'b', soort: 'getal', vraag: 'b. Hoeveel J chemische energie zit in de volle benzinetank?', eenheid: 'J', antwoord: E, tol: 0.02, hint: 'Vermenigvuldig het aantal liter met de energie per liter.', uitwerking: `${Vt} × 3,3·10⁷ = ${fmtSig(E, 3)} J` },
          { id: 'c', soort: 'getal', vraag: 'c. Hoeveel mol waterstof heeft de waterstofauto nodig?', eenheid: 'mol', antwoord: mol, tol: 0.02, hint: 'De waterstofauto heeft minder energie nodig: deel eerst door de factor. Deel dan door de energie per mol.', diagnose: w => (klopt(w, E / 2.42e5, 0.02) ? `Vergeet niet dat de waterstofauto ${fmt(k, k % 1 ? 1 : 0)} keer minder energie nodig heeft.` : null), uitwerking: `${fmtSig(E, 3)} ÷ ${fmt(k, k % 1 ? 1 : 0)} = ${fmtSig(Eh, 3)} J; ÷ 2,42·10⁵ = ${fmtSig(mol, 3)} mol` },
          { id: 'd', soort: 'getal', vraag: 'd. Hoeveel kg waterstof moet de auto tanken?', eenheid: 'kg', antwoord: kg, tol: 0.02, hint: 'Massa = mol × 2,016 g/mol. Reken om naar kg.', diagnose: w => (klopt(w, kg * 1000, 0.02) ? 'Je antwoord is in gram. Deel door 1000.' : null), uitwerking: `${fmtSig(mol, 3)} × 2,016 = ${fmtSig(kg * 1000, 3)} g = ${fmtSig(kg, 2)} kg` }
        ]
      };
    }
  },
  {
    id: 'powertogas', titel: 'Stroom opslaan als waterstof', onderwerp: 'energie', beeld: { soort: 'keten' },
    maak: r => {
      const a = r.kies([60, 65, 70, 75]), b = r.kies([40, 45, 50, 55]), X = r.kies([100, 250, 1000]);
      const t = (a / 100) * (b / 100);
      return {
        intro: ['Als het hard waait, is er soms te veel stroom. Je kunt die stroom gebruiken om waterstof te maken door elektrolyse van water. Later zet een brandstofcel de waterstof weer om in elektrische energie.',
          `Bij de elektrolyse gaat ${100 - a} % van de elektrische energie verloren. De brandstofcel heeft een rendement van ${b} %. Andere verliezen verwaarloos je.`],
        gegevens: [],
        stappen: [
          keuzeStap('a. Wat is de totaalreactie van de elektrolyse van water?', '2 H₂O → 2 H₂ + O₂', [{ t: '2 H₂ + O₂ → 2 H₂O', uitleg: 'Dit is de reactie in de brandstofcel. Bij elektrolyse gaat het andersom.' }, { t: 'H₂O → H₂ + O₂', uitleg: 'Tel de O-atomen: deze vergelijking klopt niet.' }], r, { id: 'a', uitwerking: '2 H₂O → 2 H₂ + O₂' }),
          { id: 'b', soort: 'getal', vraag: 'b. Bereken het totale rendement (%).', eenheid: '%', antwoord: t * 100, tol: 0.006, hint: `Het rendement van de elektrolyse is ${a} %. Vermenigvuldig de rendementen als breuk.`, diagnose: w => (klopt(w, ((100 - a) / 100) * (b / 100) * 100, 0.01) ? `Er gaat ${100 - a} % verloren; het rendement is dus ${a} %.` : null), uitwerking: `${fmt(a / 100)} × ${fmt(b / 100)} = ${fmtSig(t, 3)} → ${fmtSig(t * 100, 3)} %` },
          { id: 'c', soort: 'getal', vraag: `c. Hoeveel kWh windstroom heb je nodig om later ${X} kWh terug te krijgen?`, eenheid: 'kWh', antwoord: X / t, tol: 0.02, hint: 'Toegevoerd = nuttig ÷ rendement.', uitwerking: `${X} ÷ ${fmtSig(t, 3)} = ${fmtSig(X / t, 3)} kWh` },
          keuzeStap('d. Waar blijft de energie die "verloren" gaat?', 'Die wordt vooral warmte.', [{ t: 'Die verdwijnt.', uitleg: 'Energie verdwijnt nooit (wet van behoud van energie).' }, { t: 'Die blijft in het water zitten.', uitleg: 'Het verlies is vooral warmte die naar de omgeving gaat.' }], r, { id: 'd', uitwerking: 'Energie gaat niet verloren; het niet-nuttige deel wordt warmte (lage kwaliteit).' })
        ]
      };
    }
  },
  {
    id: 'pemverbruik', titel: 'Hoeveel waterstof verbruikt een brandstofcel?', onderwerp: 'brandstofcel', beeld: { soort: 'cel', cel: 'pem' },
    maak: r => ({
      intro: ['Een PEM-brandstofcel levert 32 minuten lang een constante stroom van 5,0 A bij 0,70 V. Alle elektronen komen uit de reactie van waterstof.'],
      gegevens: ['1 A = 1 C s⁻¹', 'Eén mol elektronen = 96 485 C', 'M(H₂) = 2,016 g mol⁻¹'],
      stappen: [
        { id: 'a', soort: 'reactie', kind: 'anode', vraag: 'a. Schrijf de halfreactie van waterstof aan de negatieve elektrode. Typ formules zo: H2, H+, e-, en een pijl als ->.', voorbeeld: 'H2 -> … H+ + … e-', hint: 'Waterstof staat elektronen af. Er ontstaan H⁺-ionen.', uitwerking: 'H₂ → 2 H⁺ + 2 e⁻' },
        { id: 'b', soort: 'reactie', kind: 'cathode', vraag: 'b. Schrijf de halfreactie van zuurstof aan de positieve elektrode.', hint: 'Zuurstof neemt elektronen op en reageert met H⁺. Er ontstaat water.', uitwerking: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O' },
        keuzeStap('c. Waarom moeten H⁺-ionen door het membraan, terwijl de elektronen door de draad gaan?', 'De ionen houden de lading in evenwicht; de elektronen leveren via de draad elektrische energie.', [
          { t: 'H⁺ neemt de elektronen mee door het membraan.', uitleg: 'Elektronen gaan nooit door het membraan.' },
          { t: 'Zo kunnen waterstof en zuurstof direct mengen.', uitleg: 'Het membraan houdt de gassen juist gescheiden.' }], r, { id: 'c', uitwerking: 'Het membraan laat H⁺ door voor de ladingsbalans en houdt de gassen gescheiden. De elektronen gaan door de buitenkring.' }),
        { id: 'd', soort: 'getal', vraag: 'd. Bereken de lading Q in C.', eenheid: 'C', antwoord: 9600, tol: 0.01, hint: 'Q = I × t. Reken 32 minuten om naar seconden.', diagnose: w => (klopt(w, 160, 0.01) ? 'Reken de tijd om naar seconden.' : null), uitwerking: '5,0 × 32 × 60 = 9,6·10³ C' },
        { id: 'e', soort: 'getal', vraag: 'e. Hoeveel gram waterstof is er verbruikt?', eenheid: 'g', antwoord: 9600 / 96485 / 2 * 2.016, tol: 0.01, hint: 'mol e⁻ = Q ÷ 96 485. Per H₂ komen 2 elektronen vrij.', diagnose: w => (klopt(w, 9600 / 96485 * 2.016, 0.01) ? 'Per molecuul H₂ komen twee elektronen vrij. Deel het aantal mol e⁻ door 2.' : null), uitwerking: '9600 ÷ 96 485 = 0,0995 mol e⁻ → 0,0497 mol H₂ → 0,100 g' },
        { id: 'f', soort: 'getal', vraag: 'f. Hoeveel kJ elektrische energie heeft de cel geleverd?', eenheid: 'kJ', antwoord: 0.70 * 9600 / 1000, tol: 0.01, hint: 'E = U × Q. Reken J om naar kJ.', uitwerking: '0,70 × 9600 = 6,7·10³ J = 6,7 kJ' }
      ]
    })
  },
  {
    id: 'loodaccu', titel: 'Een auto-accu opladen', onderwerp: 'accu', beeld: { soort: 'cel', cel: 'lood' },
    maak: r => ({
      intro: ['Een loodaccu bestaat uit loodplaten in zwavelzuur. Na stroomlevering zijn beide platen bedekt met PbSO₄. Tijdens het rijden laadt de dynamo de accu weer op.',
        'Bij opladen: aan de ene plaat ontstaat PbO₂, aan de andere plaat Pb.'],
      gegevens: ['V₀(PbO₂/PbSO₄) = +1,69 V', 'V₀(PbSO₄/Pb) = −0,36 V'],
      stappen: [
        keuzeStap('a. Op welke plaat sluit je de pluspool van de dynamo aan?', 'op de plaat waar PbO₂ ontstaat', [{ t: 'op de plaat waar Pb ontstaat', uitleg: 'Daar worden elektronen opgenomen (reductie). Die plaat hoort bij de minpool.' }], r, { id: 'a', uitwerking: 'De pluspool trekt elektronen weg: daar verloopt oxidatie. PbSO₄ + 2 H₂O → PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻.' }),
        { id: 'b', soort: 'getal', vraag: 'b. Hoe hoog moet de spanning van de dynamo minstens zijn?', eenheid: 'V', antwoord: 2.05, tol: 0.006, abs: true, hint: 'De dynamo moet de bronspanning overwinnen.', uitwerking: 'ΔV₀ = 1,69 − (−0,36) = 2,05 V; de dynamo moet meer leveren.' },
        keuzeStap('c. Waarom heeft een loodaccu geen zoutbrug nodig?', 'Alle stoffen die reageren zijn vast en blijven aan de platen; het zwavelzuur is de elektrolyt.', [{ t: 'Omdat er geen ionen in de accu zitten.', uitleg: 'Zwavelzuur bevat juist H⁺ en SO₄²⁻.' }, { t: 'Omdat de elektronen door de elektrolyt gaan.', uitleg: 'Elektronen gaan altijd door de draad.' }], r, { id: 'c', uitwerking: 'Oxidator en reductor zijn vaste stoffen op de platen en raken elkaar niet. De elektrolyt zorgt voor ionentransport.' }),
        keuzeStap('d. Meet je bij een volle accu een grote of een kleine dichtheid van het zuur?', 'een grote dichtheid', [{ t: 'een kleine dichtheid', uitleg: 'Bij opladen ontstaan H⁺ en SO₄²⁻: het zwavelzuur wordt geconcentreerder.' }], r, { id: 'd', uitwerking: 'Bij opladen ontstaat zwavelzuur. Een volle accu heeft de grootste zuurconcentratie en dichtheid.' }),
        keuzeStap('e. Waarom moet je bij opladen voorzichtig zijn met open vuur?', 'Er kan waterstof ontstaan; met zuurstof is dat explosief.', [{ t: 'Zwavelzuur is brandbaar.', uitleg: 'Zwavelzuur brandt niet, maar is wel bijtend.' }, { t: 'Lood smelt snel.', uitleg: 'De temperatuur van de accu wordt niet zo hoog.' }], r, { id: 'e', uitwerking: 'Bij (te lang) opladen ontstaat aan de negatieve plaat waterstof. Met zuurstof vormt dat knalgas.' })
      ]
    })
  },
  {
    id: 'waterstofdruk', titel: 'Waterstof onder hoge druk', onderwerp: 'energie', beeld: { soort: 'energie' },
    maak: r => ({
      intro: ['Een waterstofauto tankt waterstof bij 350 bar. Bij die druk neemt één mol waterstof 8,7·10⁻⁵ m³ in.', 'Benzine heeft een energiedichtheid van 46 MJ kg⁻¹ en 3,3·10⁴ MJ m⁻³.'],
      gegevens: ['Omzetting van waterstof tot waterdamp: 2,42·10⁵ J per mol H₂', 'M(H₂) = 2,016 g mol⁻¹'],
      stappen: [
        { id: 'a', soort: 'getal', vraag: 'a. Bereken de energiedichtheid van waterstof in MJ kg⁻¹.', eenheid: 'MJ kg⁻¹', antwoord: 2.42e5 / 2.016 / 1000, tol: 0.02, hint: 'J per mol ÷ g per mol = J per g = kJ per kg.', uitwerking: '2,42·10⁵ ÷ 2,016 = 1,20·10⁵ J/g = 1,20·10² MJ/kg' },
        { id: 'b', soort: 'getal', vraag: 'b. Bereken de energiedichtheid bij 350 bar in MJ m⁻³.', eenheid: 'MJ m⁻³', antwoord: 2.42e5 / 8.7e-5 / 1e6, tol: 0.02, hint: 'Hoeveel mol past in 1 m³? Vermenigvuldig met de energie per mol.', uitwerking: '2,42·10⁵ ÷ 8,7·10⁻⁵ = 2,8·10⁹ J/m³ = 2,8·10³ MJ/m³' },
        keuzeStap('c. Vergelijk met benzine. Wat is waar?', 'Per kg heeft waterstof meer energie, per m³ minder.', [{ t: 'Per kg en per m³ heeft waterstof meer energie.', uitleg: 'Vergelijk 2,8·10³ met 3,3·10⁴ MJ/m³.' }, { t: 'Per kg heeft waterstof minder energie, per m³ meer.', uitleg: 'Vergelijk 120 met 46 MJ/kg.' }], r, { id: 'c', uitwerking: '120 > 46 MJ/kg, maar 2,8·10³ < 3,3·10⁴ MJ/m³: een waterstoftank is groot.' })
      ]
    })
  },
  {
    id: 'methanolcel', titel: 'De methanolbrandstofcel', onderwerp: 'brandstofcel', beeld: { soort: 'cel', cel: 'methanol' },
    maak: r => ({
      intro: ['In een methanolbrandstofcel reageert methanol met water aan elektrode B. Aan elektrode A reageert zuurstof. Het membraan laat alleen H⁺ door.'],
      gegevens: [],
      stappen: [
        { id: 'a', soort: 'getal', vraag: 'a. CH₃OH + H₂O → CO₂ + … H⁺ + … e⁻. Hoeveel elektronen?', eenheid: 'e⁻', antwoord: 6, tol: 0, abs: true, hint: 'Tel de H-atomen links (4 + 2). Die gaan allemaal als H⁺ weg.', uitwerking: 'CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻' },
        keuzeStap('b. Welke elektrode is positief?', 'elektrode A (zuurstof)', [{ t: 'elektrode B (methanol)', uitleg: 'Methanol staat elektronen af: daar is de negatieve elektrode.' }], r, { id: 'b', uitwerking: 'Zuurstof is de oxidator en neemt elektronen op aan elektrode A: positief.' }),
        keuzeStap('c. Wat is de totaalreactie?', '2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O', [{ t: 'CH₃OH + O₂ → CO₂ + 2 H₂O', uitleg: 'Tel de O-atomen: links 3, rechts 4.' }, { t: '2 CH₃OH + 3 O₂ + 12 H⁺ → 2 CO₂ + 4 H₂O + 12 H⁺', uitleg: 'H⁺ en e⁻ staan links en rechts evenveel: streep ze weg.' }], r, { id: 'c', uitwerking: 'Methanol × 2 en zuurstof × 3 (12 e⁻). Streep H⁺ en H₂O weg: 2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O. Dit is de verbranding van methanol.' }),
        { id: 'd', soort: 'getal', vraag: 'd. Hoeveel mol O₂ is nodig per mol methanol?', eenheid: 'mol', antwoord: 1.5, tol: 0.001, abs: true, hint: 'Methanol levert 6 e⁻; één O₂ neemt 4 e⁻ op.', uitwerking: '6 ÷ 4 = 1,5 mol O₂' }
      ]
    })
  },
  {
    id: 'centrale', titel: 'Minder CO₂ uit een centrale', onderwerp: 'transitie', beeld: { soort: 'co2' },
    maak: r => ({
      intro: ['Een kolencentrale wordt omgebouwd. Je vergelijkt steenkool (C) met aardgas (CH₄) als brandstof, en je kijkt naar een STEG-centrale en het bijstoken van hout.'],
      gegevens: ['Verbrandingswarmte: C 3,935·10⁵ J mol⁻¹; CH₄ 8,90·10⁵ J mol⁻¹', 'M(CO₂) = 44,01 g mol⁻¹'],
      stappen: [
        { id: 'a', soort: 'getal', vraag: 'a. Bereken de C/H-verhouding van methaan.', eenheid: '', antwoord: 0.25, tol: 0.006, abs: true, hint: 'C gedeeld door H.', uitwerking: '1/4 = 0,25' },
        { id: 'b', soort: 'getal', vraag: 'b. Hoeveel gram CO₂ ontstaat per MJ bij verbranding van steenkool?', eenheid: 'g MJ⁻¹', antwoord: co2PerMJ(BRANDSTOFFEN.koolstof), tol: 0.02, hint: '44,01 g CO₂ per 0,3935 MJ.', uitwerking: `44,01 ÷ 0,3935 = ${fmtSig(co2PerMJ(BRANDSTOFFEN.koolstof), 3)} g/MJ` },
        { id: 'c', soort: 'getal', vraag: 'c. En bij verbranding van methaan?', eenheid: 'g MJ⁻¹', antwoord: co2PerMJ(BRANDSTOFFEN.methaan), tol: 0.02, hint: '44,01 g CO₂ per 0,890 MJ.', uitwerking: `44,01 ÷ 0,890 = ${fmtSig(co2PerMJ(BRANDSTOFFEN.methaan), 3)} g/MJ: ruim twee keer minder dan steenkool` },
        keuzeStap('d. Waarom heeft een STEG-centrale een hoger rendement dan een kolencentrale?', 'De hete gassen uit de gasturbine maken nog stoom voor een stoomturbine.', [{ t: 'Aardgas bevat meer energie per kg dan steenkool.', uitleg: 'Het rendement gaat over welk deel van de energie nuttig wordt, niet over de brandstof zelf.' }, { t: 'Er wordt geen warmte gebruikt.', uitleg: 'Een STEG gebruikt juist warmte twee keer.' }], r, { id: 'd', uitwerking: 'SToom- En Gasturbine: de restwarmte van de gasturbine wordt nog gebruikt. Zo haal je meer dan 60 %.' }),
        keuzeStap('e. Waarom tel je de CO₂ van bijgestookt hout vaak niet mee?', 'Die CO₂ is kort geleden door bomen uit de lucht gehaald (korte koolstofkringloop).', [{ t: 'Hout geeft bij verbranding geen CO₂.', uitleg: 'Hout bevat koolstof: er ontstaat wel CO₂.' }, { t: 'Hout verbrandt bij een lagere temperatuur.', uitleg: 'Het gaat om waar de koolstof vandaan komt.' }], r, { id: 'e', uitwerking: 'De koolstof in hout kwam kort geleden uit CO₂ in de lucht. Netto komt er (bijna) geen CO₂ bij, mits er nieuwe bomen groeien.' })
      ]
    })
  }
];
/* Extra cellen die alleen in examenopgaven getekend worden. */
CEL.glucose = { ...CEL.pem, id: 'glucose', naam: 'Glucosebrandstofcel', L: { ...CEL.pem.L, gasIn: 'glucose', gasUit: '' },
  ontladen: { neg: 'C₆H₁₂O₆ → C₆H₁₀O₆ + 2 H⁺ + 2 e⁻', pos: 'O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O', totaal: '2 C₆H₁₂O₆ + O₂ → 2 C₆H₁₀O₆ + 2 H₂O' }, V: null, Vtekst: '' };
CEL.koperfolie = { ...CEL.elektrolyse, id: 'koperfolie', naam: 'Koper neerslaan door elektrolyse', L: { elektrode: 'Cu', opl: 'Cu²⁺ + SO₄²⁻', oplKleur: '#9fd3ee' }, R: { elektrode: 'Pt', opl: 'Cu²⁺ + SO₄²⁻', oplKleur: '#9fd3ee', bel: 'O₂' },
  laden: { neg: 'Cu²⁺ + 2 e⁻ → Cu', pos: '2 H₂O → O₂ + 4 H⁺ + 4 e⁻', totaal: '2 Cu²⁺ + 2 H₂O → 2 Cu + O₂ + 4 H⁺' }, ionen: [{ t: 'Cu²⁺', q: 2 }, { t: 'SO₄²⁻', q: -2 }], Vtekst: '' };

/** Maak een examenopgave (met getallen) uit een id. */
export function maakExamen(id, r = maakToeval()) {
  const e = EXAMENS.find(x => x.id === id);
  if (!e) throw new RangeError('Onbekende examenopgave.');
  return { id: e.id, titel: e.titel, onderwerp: e.onderwerp, beeld: e.beeld, ...e.maak(r) };
}

/* =====================================================================
   LEG UIT: stap-voor-stap uitleg per cel (Vrij proberen)
   Elke uitleg: { ontladen:[zinnen], laden:[zinnen]?, waarom:[zinnen]? }
   ===================================================================== */
const VASTE_UITLEG = {
  zinkbruinsteen: {
    intro: 'In een staafbatterij is de zinken buitenkant de min-pool. In het midden zit een grafietstaaf met bruinsteen (MnO₂) eromheen: de plus-pool. Daartussen zit een vochtige pasta met NH₄Cl.',
    ontladen: [
      'Aan het zink (−) geeft zink elektronen af en lost op: Zn → Zn²⁺ + 2 e⁻. Zink is de reductor.',
      'De elektronen gaan door het apparaat (de draad) naar de grafietstaaf.',
      'Aan de plus-pool neemt bruinsteen de elektronen op: MnO₂ + H₂O + e⁻ → MnO(OH) + OH⁻. MnO₂ is de oxidator.',
      'In de pasta bewegen NH₄⁺-ionen naar de plus-pool en Cl⁻-ionen naar het zink. Zo blijft alles neutraal.',
      'De batterij levert ongeveer 1,5 V.'
    ],
    waarom: ['De Zn²⁺-ionen lossen op in de pasta en blijven niet aan het zink zitten. Daardoor kun je de reactie niet terugdraaien: deze batterij is niet oplaadbaar.']
  },
  reddingsvest: {
    intro: 'Aan het lampje zitten een magnesiumstrip en een koperstrip met een laagje vast CuCl. Zolang het vest droog is, gebeurt er niets.',
    ontladen: [
      'In zee wordt het zeewater de elektrolyt: de ionen erin sluiten de stroomkring.',
      'Aan de magnesiumstrip (−) geeft magnesium elektronen af: Mg → Mg²⁺ + 2 e⁻. Magnesium is de reductor.',
      'De elektronen lopen door het lampje naar de koperstrip.',
      'Aan de koperstrip (+) neemt CuCl de elektronen op: CuCl + e⁻ → Cu + Cl⁻. CuCl is de oxidator.',
      'In het zeewater bewegen Na⁺-ionen naar de koperstrip en Cl⁻-ionen naar het magnesium.',
      'Bronspanning: 0,12 − (−2,37) = 2,49 V.'
    ],
    waarom: ['Het magnesium lost op in het zeewater. Je kunt deze batterij niet opladen; hij is bedoeld voor één keer.']
  },
  lood: {
    intro: 'Een loodaccu heeft een plaat van lood (Pb) en een plaat van lood(IV)oxide (PbO₂) in zwavelzuur. Het zwavelzuur (H⁺ en SO₄²⁻) is de elektrolyt.',
    ontladen: [
      'Aan de loodplaat (−) geeft lood elektronen af en reageert met sulfaationen tot vast loodsulfaat: Pb + SO₄²⁻ → PbSO₄ + 2 e⁻. Lood is de reductor.',
      'De elektronen lopen door de draad naar de PbO₂-plaat en laten onderweg het apparaat werken.',
      'Aan de PbO₂-plaat (+) worden de elektronen opgenomen: PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻ → PbSO₄ + 2 H₂O. PbO₂ is de oxidator.',
      'In het zuur bewegen H⁺-ionen naar de plus-plaat en SO₄²⁻-ionen naar de min-plaat. Een zoutbrug is niet nodig.',
      'Beide platen raken bedekt met PbSO₄. Het zuur wordt verbruikt en er ontstaat water: de dichtheid van het zuur daalt.',
      'Bronspanning: 1,69 − (−0,36) = 2,05 V per cel.'
    ],
    laden: [
      'Sluit plus van de lader aan op plus van de accu (de PbO₂-plaat) en min op min.',
      'De lader moet meer dan 2,05 V leveren. Dan dwingt hij de reacties de andere kant op: dat heet elektrolyse.',
      'Aan de loodplaat (−) duwt de lader elektronen erin: PbSO₄ + 2 e⁻ → Pb + SO₄²⁻.',
      'Aan de PbO₂-plaat (+) trekt de lader elektronen weg: PbSO₄ + 2 H₂O → PbO₂ + 4 H⁺ + SO₄²⁻ + 2 e⁻.',
      'De platen zijn weer Pb en PbO₂ en er ontstaat weer zwavelzuur: de dichtheid stijgt.'
    ],
    waarom: ['PbSO₄ is een vaste stof die op de platen blijft zitten. Bij opladen ligt het dus precies waar het terug moet.', 'De platen houden hun naam: de loodplaat blijft min, de PbO₂-plaat blijft plus. Alleen de reacties en de stroomrichting draaien om.']
  },
  nimh: {
    intro: 'Een NiMH-accu (oplaadbare AA-batterij) heeft een negatieve elektrode van een metaal M dat waterstof vasthoudt (MH) en een positieve elektrode met NiO(OH). Daartussen zit een gel met kaliloog (K⁺ en OH⁻).',
    ontladen: [
      'Aan de MH-elektrode (−) staat het metaalhydride elektronen af: MH + OH⁻ → M + H₂O + e⁻. MH is de reductor.',
      'De elektronen gaan door het apparaat naar de NiO(OH)-elektrode.',
      'Aan de NiO(OH)-elektrode (+) worden ze opgenomen: NiO(OH) + H₂O + e⁻ → Ni(OH)₂ + OH⁻. NiO(OH) is de oxidator.',
      'In de gel bewegen OH⁻-ionen naar de min-kant en K⁺-ionen naar de plus-kant.',
      'De accu levert ongeveer 1,2 V.'
    ],
    laden: [
      'De lader duwt elektronen in de min-kant: M + H₂O + e⁻ → MH + OH⁻.',
      'De lader trekt elektronen weg uit de plus-kant: Ni(OH)₂ + OH⁻ → NiO(OH) + H₂O + e⁻.',
      'Daarna kan de accu weer stroom leveren.'
    ],
    waarom: ['Alle stoffen die reageren blijven vast aan de elektroden of zitten in de gel. Daarom kun je de reacties honderden keren omdraaien.']
  },
  liion: {
    intro: 'In een lithiumionaccu (telefoon, laptop) zitten lithiumatomen tussen de lagen van grafiet (LiC₆) aan de min-kant. De plus-kant is kobaltoxide (CoO₂). Ertussen zit een scheider met een elektrolyt die Li⁺ doorlaat.',
    ontladen: [
      'Aan de grafietkant (−) staat lithium een elektron af en wordt Li⁺: LiC₆ → C₆ + Li⁺ + e⁻.',
      'Het elektron gaat door het apparaat naar de kobaltoxidekant.',
      'Het Li⁺-ion gaat door de elektrolyt naar dezelfde kant.',
      'Aan de kobaltoxidekant (+) komen ze samen: CoO₂ + Li⁺ + e⁻ → LiCoO₂.',
      'De accu levert ongeveer 3,6 V.'
    ],
    laden: [
      'De lader trekt elektronen weg uit de plus-kant: LiCoO₂ → CoO₂ + Li⁺ + e⁻.',
      'De Li⁺-ionen gaan terug door de elektrolyt naar het grafiet.',
      'Aan de min-kant schuiven ze weer tussen de grafietlagen: C₆ + Li⁺ + e⁻ → LiC₆.'
    ],
    waarom: ['De Li⁺-ionen pendelen alleen heen en weer tussen de twee kanten en blijven in de accu. Daardoor is hij vaak op te laden.']
  },
  pem: {
    intro: 'Een waterstofbrandstofcel heeft twee poreuze koolstofelektroden met een membraan ertussen. Het membraan laat alleen H⁺-ionen door. Links komt waterstof binnen, rechts zuurstof.',
    ontladen: [
      'Aan de waterstofkant (−) staat waterstof elektronen af: H₂ → 2 H⁺ + 2 e⁻. Waterstof is de brandstof en de reductor.',
      'De elektronen kunnen niet door het membraan. Ze gaan via de draad naar de zuurstofkant en laten onderweg de motor draaien.',
      'De H⁺-ionen gaan door het membraan naar de zuurstofkant.',
      'Aan de zuurstofkant (+) komen zuurstof, H⁺ en elektronen samen tot water: O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O. Zuurstof is de oxidator.',
      'Totaal: 2 H₂ + O₂ → 2 H₂O. Dat is dezelfde reactie als de verbranding van waterstof, maar nu krijg je vooral elektrische energie.',
      'Bronspanning: 1,23 − 0,00 = 1,23 V.'
    ],
    waarom: ['Een brandstofcel raakt niet leeg zolang je waterstof en zuurstof blijft aanvoeren. Je laadt hem niet op; je tankt.', 'Het membraan houdt de gassen gescheiden. Zonder membraan zouden waterstof en zuurstof direct (en explosief) met elkaar reageren.']
  },
  methanol: {
    intro: 'Een methanolbrandstofcel lijkt op een waterstofbrandstofcel. Alleen komt aan de min-kant methanol met water binnen.',
    ontladen: [
      'Aan de methanolkant (−) reageert methanol met water: CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻. Methanol is de reductor. CO₂ gaat de cel uit.',
      'De elektronen gaan via de draad naar de zuurstofkant.',
      'De H⁺-ionen gaan door het membraan naar de zuurstofkant.',
      'Aan de zuurstofkant (+): O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O.',
      'Om de elektronen gelijk te maken neem je de methanolreactie × 2 en de zuurstofreactie × 3 (12 e⁻). Na optellen en wegstrepen: 2 CH₃OH + 3 O₂ → 2 CO₂ + 4 H₂O.'
    ],
    waarom: ['De totaalreactie is de verbranding van methanol. Het verschil: de energie komt vrij als elektrische energie in plaats van vooral als warmte.']
  },
  elektrolyse: {
    intro: 'Bij elektrolyse van water staan twee platina-elektroden in water met een beetje Na₂SO₄, zodat het water stroom geleidt. Een spanningsbron levert de energie.',
    ontladen: [
      'De pluspool van de bron trekt elektronen weg uit de positieve elektrode. Daar reageert water: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻. Er ontstaan zuurstofbelletjes.',
      'De bron duwt de elektronen naar de negatieve elektrode.',
      'Daar nemen watermoleculen de elektronen op: 2 H₂O + 2 e⁻ → H₂ + 2 OH⁻. Er ontstaan waterstofbelletjes.',
      'In de oplossing bewegen Na⁺-ionen naar de negatieve elektrode en SO₄²⁻-ionen naar de positieve elektrode.',
      'Totaal: 2 H₂O → 2 H₂ + O₂. Er ontstaat twee keer zoveel waterstof als zuurstof.'
    ],
    waarom: ['Water ontleedt niet vanzelf. De bron moet minstens 1,23 V leveren; in de praktijk meer.', 'Het is het omgekeerde van een brandstofcel. Zo kun je met stroom uit zon en wind waterstof maken en energie opslaan.']
  }
};

/** Uitleg voor een cel uit twee redoxkoppels (Daniellcel, koper–zilver, eigen cel). */
function koppelUitleg(cel) {
  if (cel.geenStroom) return { intro: 'Je hebt twee keer hetzelfde redoxkoppel gekozen.', ontladen: ['Er is geen stof die sterker oxideert dan de andere. Er is dus geen bronspanning en er loopt geen stroom.'] };
  const O = KOPPELS[cel.oxidator], R = KOPPELS[cel.reductor], Z = ZOUTEN[cel.zout];
  const negEl = R.elektrode, posEl = O.elektrode;
  const zin = (k, rol) => (KOPPELS[k].elektrode === 'Pt' ? `de platina-elektrode (die doet zelf niet mee)` : `de ${KOPPELS[k].naam}staaf`);
  const regels = [
    `Zoek in de tabel de sterkste oxidator en de sterkste reductor. De sterkste oxidator is ${O.ox} (V₀ = ${volt(O.V0)}). De sterkste reductor is ${R.red} (V₀ = ${volt(R.V0)}).`,
    `In de halfcel met ${R.red} staat de reductor elektronen af aan ${zin(cel.reductor)}: ${cel.ontladen.neg}. Die elektrode wordt de negatieve elektrode (−).`,
    `De elektronen lopen door de draad van ${negEl} naar ${posEl}. Elektronen gaan nooit door de zoutbrug.`,
    `In de andere halfcel neemt ${O.ox} de elektronen op aan ${zin(cel.oxidator)}: ${cel.ontladen.pos}. Dat is de positieve elektrode (+).`,
    `In de halfcel van de reductor ontstaan positieve ionen (of verdwijnen negatieve). In de halfcel van de oxidator verdwijnt positieve lading. Daarom gaan in de zoutbrug de ${Z.min}-ionen naar de ${R.naam}kant en de ${Z.plus}-ionen naar de ${O.naam}kant. Zo blijven beide oplossingen neutraal.`,
    `Totaalreactie: ${cel.ontladen.totaal}.`,
    `Bronspanning: ΔV₀ = ${fmt(O.V0)} − (${fmt(R.V0)}) = ${fmt(cel.V)} V.`
  ];
  const waarom = [...(cel.waarnemingen || [])];
  waarom.push('Zonder zoutbrug hoopt lading zich op en stopt de stroom meteen.');
  if (cel.tip) waarom.push(cel.tip);
  return { intro: `Deze cel heeft twee halfcellen: ${R.oplNaam} en ${O.oplNaam}.`, ontladen: regels, waarom };
}

/** Geeft de uitleg bij een cel, of null. */
export function legUit(cel) {
  if (!cel) return null;
  if (VASTE_UITLEG[cel.id]) return VASTE_UITLEG[cel.id];
  if (cel.koppels || cel.geenStroom) {
    if (cel.id === 'ijzercel') {
      return {
        intro: 'Links staat een platina-elektrode in een oplossing van ijzer(III)chloride en ijzer(II)chloride. Rechts staat een ijzerstaaf in een keukenzoutoplossing. In de zoutbrug zit NaCl.',
        ontladen: [
          'De sterkste oxidator is Fe³⁺ (V₀ = +0,77 V). De sterkste reductor is het ijzer van de staaf (Fe²⁺/Fe: V₀ = −0,44 V).',
          'Aan de ijzerstaaf (−) staat ijzer elektronen af en lost op: Fe → Fe²⁺ + 2 e⁻.',
          'De elektronen lopen door de draad naar de platina-elektrode.',
          'Aan het platina (+) nemen Fe³⁺-ionen de elektronen op: Fe³⁺ + e⁻ → Fe²⁺. Platina zelf doet niet mee; het geeft alleen de elektronen door.',
          'In de zoutbrug gaan Cl⁻-ionen naar de ijzerstaaf en Na⁺-ionen naar het platina.',
          'Totaal: 2 Fe³⁺ + Fe → 3 Fe²⁺. Bronspanning: 0,77 − (−0,44) = 1,21 V.'
        ],
        waarom: ['De ijzerstaaf wordt lichter en de gele kleur van Fe³⁺ wordt minder.']
      };
    }
    return koppelUitleg(cel);
  }
  return null;
}
