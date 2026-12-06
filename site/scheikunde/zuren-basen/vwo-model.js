/* =====================================================================
   Zuren en basen (havo/vwo en hbo/wo) – model, zonder tekenen (ook te testen met Node)
   Zuur-basekoppels met Kz bij 298 K (afgeronde literatuurwaarden, zoals in tabellenboeken),
   pH-rekenen met de afrondregel voor logaritmen, en een redeneermotor voor zuur-basereacties.
   ===================================================================== */
import {leesGetal, sigCijfers, sig, isGoed, klopt1, komma} from '../chemisch-rekenlab/vwo-model.js';
export {leesGetal, sigCijfers, sig, isGoed, klopt1, komma};
export const KW = 1.0e-14;
const MACHT = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
/* wetenschappelijke notatie, zoals in de zuur-basetabel: 6,9·10⁻³ */
export function wet(x, n = 2) { if (!x) return '0'; const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e, r = Number(m.toFixed(n - 1)); const [mm, ee] = r >= 10 ? [r / 10, e + 1] : [r, e]; return `${mm.toFixed(n - 1).replace('.', ',')}·10${[...String(ee)].map(c => MACHT[c]).join('')}`; }
/* concentraties en constanten: onder 0,01 wetenschappelijk, anders gewoon */
export const getalTekst = (x, n) => Math.abs(x) < 0.01 && x !== 0 ? wet(x, n) : sig(x, n);

/* koppels van sterk naar zwak zuur. kz: zuurconstante (≫1 bij sterke zuren: alleen volgorde). Formules met lading. */
const k = (zuur, base, kz, extra = {}) => ({zuur, base, kz, ...extra});
export const KOPPELS = [
  k('HI', 'I⁻', 1e10), k('HBr', 'Br⁻', 1e9), k('HCl', 'Cl⁻', 1e7), k('H₂SO₄', 'HSO₄⁻', 1e3), k('HNO₃', 'NO₃⁻', 25),
  k('H₃O⁺', 'H₂O', 1, {grens: 'boven'}),
  k('H₂C₂O₄', 'HC₂O₄⁻', 5.6e-2), k('HSO₄⁻', 'SO₄²⁻', 1.0e-2), k('H₃PO₄', 'H₂PO₄⁻', 6.9e-3), k('Fe(H₂O)₆³⁺', 'FeOH(H₂O)₅²⁺', 6.3e-3),
  k('HF', 'F⁻', 6.3e-4), k('HNO₂', 'NO₂⁻', 5.6e-4), k('HCOOH', 'HCOO⁻', 1.8e-4), k('C₆H₅COOH', 'C₆H₅COO⁻', 6.3e-5),
  k('CH₃COOH', 'CH₃COO⁻', 1.8e-5), k('Al(H₂O)₆³⁺', 'AlOH(H₂O)₅²⁺', 1.0e-5), k('CO₂ + H₂O', 'HCO₃⁻', 4.5e-7, {instabiel: true}),
  k('H₂S', 'HS⁻', 9.1e-8), k('H₂PO₄⁻', 'HPO₄²⁻', 6.2e-8), k('HClO', 'ClO⁻', 4.0e-8), k('HCN', 'CN⁻', 6.2e-10), k('NH₄⁺', 'NH₃', 5.6e-10),
  k('HCO₃⁻', 'CO₃²⁻', 4.7e-11), k('HPO₄²⁻', 'PO₄³⁻', 4.8e-13),
  k('H₂O', 'OH⁻', 1.0e-14, {grens: 'onder'}),
  k('HS⁻', 'S²⁻', 1e-19), k('OH⁻', 'O²⁻', 1e-24),
];
export const kb = p => KW / p.kz;
export const isZuur = f => KOPPELS.some(p => p.zuur === f);
export const isBase = f => KOPPELS.some(p => p.base === f);
export const alsZuur = f => KOPPELS.find(p => p.zuur === f);
export const alsBase = f => KOPPELS.find(p => p.base === f);
/* sterk (reageert aflopend met water), zwak, of zeer zwak (reageert niet merkbaar met water) */
export function sterkteZuur(f) { const p = alsZuur(f); if (!p) return null; return p.kz >= 1 ? 'sterk' : p.kz > KW ? 'zwak' : 'zeer zwak'; }
export function sterkteBase(f) { const p = alsBase(f); if (!p) return null; const b = kb(p); return b >= 1 ? 'sterk' : b > KW ? 'zwak' : 'zeer zwak'; }
/* rol van een deeltje volgens Brønsted */
export function rol(f) { if (f === 'H₂O') return 'amfolyt'; const z = isZuur(f) && sterkteZuur(f) !== 'zeer zwak', b = isBase(f) && sterkteBase(f) !== 'zeer zwak'; return z && b ? 'amfolyt' : z ? 'zuur' : b ? 'base' : 'geen'; }

/* oplossingen en vaste stoffen: welke deeltjes zijn aanwezig (na oplossen; sterke zuren en basen al omgezet) */
const o = (id, naam, deeltjes, extra = {}) => ({id, naam, deeltjes, ...extra});
export const OPLOSSINGEN = [
  o('water', 'water', []),
  o('zoutzuur', 'zoutzuur', ['H₃O⁺', 'Cl⁻'], {notatie: 'H₃O⁺(aq) + Cl⁻(aq)', stof: 'HCl', sterkZuur: true}),
  o('salpeterzuur', 'salpeterzuur', ['H₃O⁺', 'NO₃⁻'], {notatie: 'H₃O⁺(aq) + NO₃⁻(aq)', stof: 'HNO₃', sterkZuur: true}),
  o('azijnzuur', 'azijnzuuroplossing', ['CH₃COOH'], {notatie: 'CH₃COOH(aq)', stof: 'CH₃COOH'}),
  o('mierenzuur', 'methaanzuuroplossing', ['HCOOH'], {notatie: 'HCOOH(aq)', stof: 'HCOOH'}),
  o('hf', 'waterstoffluorideoplossing', ['HF'], {notatie: 'HF(aq)', stof: 'HF'}),
  o('hcn', 'waterstofcyanideoplossing', ['HCN'], {notatie: 'HCN(aq)', stof: 'HCN'}),
  o('koolzuur', 'koolzuurhoudend water', ['CO₂ + H₂O'], {notatie: 'CO₂(aq) + H₂O(l)', stof: 'CO₂'}),
  o('natronloog', 'natronloog', ['Na⁺', 'OH⁻'], {notatie: 'Na⁺(aq) + OH⁻(aq)', stof: 'NaOH', sterkeBase: true}),
  o('kaliloog', 'kaliloog', ['K⁺', 'OH⁻'], {notatie: 'K⁺(aq) + OH⁻(aq)', stof: 'KOH', sterkeBase: true}),
  o('kalkwater', 'kalkwater', ['Ca²⁺', 'OH⁻'], {notatie: 'Ca²⁺(aq) + 2 OH⁻(aq)', stof: 'Ca(OH)₂', sterkeBase: true, ohPer: 2}),
  o('ammonia', 'ammonia (ammoniakoplossing)', ['NH₃'], {notatie: 'NH₃(aq)', stof: 'NH₃'}),
  o('soda', 'natriumcarbonaatoplossing', ['Na⁺', 'CO₃²⁻'], {notatie: '2 Na⁺(aq) + CO₃²⁻(aq)', stof: 'Na₂CO₃'}),
  o('nahco3', 'natriumwaterstofcarbonaatoplossing', ['Na⁺', 'HCO₃⁻'], {notatie: 'Na⁺(aq) + HCO₃⁻(aq)', stof: 'NaHCO₃'}),
  o('nh4cl', 'ammoniumchlorideoplossing', ['NH₄⁺', 'Cl⁻'], {notatie: 'NH₄⁺(aq) + Cl⁻(aq)', stof: 'NH₄Cl'}),
  o('naac', 'natriumethanoaatoplossing', ['Na⁺', 'CH₃COO⁻'], {notatie: 'Na⁺(aq) + CH₃COO⁻(aq)', stof: 'CH₃COONa'}),
  o('naf', 'natriumfluorideoplossing', ['Na⁺', 'F⁻'], {notatie: 'Na⁺(aq) + F⁻(aq)', stof: 'NaF'}),
  o('kcn', 'kaliumcyanideoplossing', ['K⁺', 'CN⁻'], {notatie: 'K⁺(aq) + CN⁻(aq)', stof: 'KCN'}),
  o('alcl3', 'aluminiumchlorideoplossing', ['Al(H₂O)₆³⁺', 'Cl⁻'], {notatie: 'Al³⁺(aq) + 3 Cl⁻(aq)', stof: 'AlCl₃'}),
  o('fecl3', 'ijzer(III)chlorideoplossing', ['Fe(H₂O)₆³⁺', 'Cl⁻'], {notatie: 'Fe³⁺(aq) + 3 Cl⁻(aq)', stof: 'FeCl₃'}),
  o('nacl', 'natriumchlorideoplossing', ['Na⁺', 'Cl⁻'], {notatie: 'Na⁺(aq) + Cl⁻(aq)', stof: 'NaCl'}),
  o('kno3', 'kaliumnitraatoplossing', ['K⁺', 'NO₃⁻'], {notatie: 'K⁺(aq) + NO₃⁻(aq)', stof: 'KNO₃'}),
  o('nah2po4', 'natriumdiwaterstoffosfaatoplossing', ['Na⁺', 'H₂PO₄⁻'], {notatie: 'Na⁺(aq) + H₂PO₄⁻(aq)', stof: 'NaH₂PO₄'}),
  o('na3po4', 'natriumfosfaatoplossing', ['Na⁺', 'PO₄³⁻'], {notatie: '3 Na⁺(aq) + PO₄³⁻(aq)', stof: 'Na₃PO₄'}),
  o('cao', 'calciumoxide (vast)', ['Ca²⁺', 'O²⁻'], {notatie: 'CaO(s)', stof: 'CaO', vast: true}),
  o('na2s', 'natriumsulfide (vast)', ['Na⁺', 'S²⁻'], {notatie: 'Na₂S(s)', stof: 'Na₂S', vast: true}),
];
export const oplossing = id => OPLOSSINGEN.find(x => x.id === id);

/* sterkste zuur en sterkste base in een verzameling deeltjes (water is er altijd bij) */
export function sterkste(deeltjes) {
  const alle = [...new Set([...deeltjes, 'H₂O'])];
  const zuren = alle.filter(isZuur).map(alsZuur), basen = alle.filter(isBase).map(alsBase);
  const zuur = zuren.reduce((a, b) => (b.kz > a.kz ? b : a)), base = basen.reduce((a, b) => (kb(b) > kb(a) ? b : a));
  return {zuur, base, zuren, basen};
}
/* reactie tussen het sterkste zuur en de sterkste base: één proton gaat over */
export function zuurBaseReactie(deeltjes) {
  const {zuur, base} = sterkste(deeltjes);
  const geenReactie = zuur.zuur === 'H₂O' && base.base === 'H₂O' || zuur === base;
  if (geenReactie) return {soort: 'geen', zuur, base, tekst: 'Geen zuur-basereactie: er is geen zuur of base dat met water reageert.'};
  const K = zuur.kz / alsZuur(baseZuur(base)).kz;     // evenwichtsconstante van de reactie
  const aflopend = zuur.kz >= 1 || kb(base) >= 1 || (zuur.zuur === 'H₃O⁺') || (base.base === 'OH⁻');
  const links = [zuur.zuur, base.base], rechts = [zuur.base, baseZuur(base)];
  return {soort: aflopend ? 'aflopend' : 'evenwicht', ligging: aflopend ? null : K < 1 ? 'links' : 'rechts', zuur, base, K, vergelijking: vergelijking(links, rechts, aflopend)};
}
const baseZuur = p => p.zuur;            // het geconjugeerde zuur van de base staat in hetzelfde koppel
/* vergelijking netjes: H₂O samenvoegen, CO₂ + H₂O als instabiel zuur uitschrijven */
export function vergelijking(links, rechts, aflopend) {
  const tel = lijst => { const t = new Map(); for (const d of lijst) for (const x of d.split(' + ')) t.set(x, (t.get(x) || 0) + 1); return t; };
  const L = tel(links), R = tel(rechts);
  const tekst = m => [...m.entries()].map(([f, n]) => `${n > 1 ? n + ' ' : ''}${f}`).join(' + ');
  return `${tekst(L)} ${aflopend ? '→' : '⇄'} ${tekst(R)}`;
}

/* =====================================================================
   pH-rekenen
   ===================================================================== */
export const pH = h => -Math.log10(h);
export const hUitPH = p => 10 ** -p;
/* afrondregel bij logaritmen: aantal significante cijfers van [ ] = aantal decimalen van de pH */
export const decPH = conc => sigCijfers(conc);
export const fmtPH = (x, d) => komma(x, d);
/* pH van een oplossing van een zwak zuur (of base) met beginconcentratie c: x² / (c − x) = K */
export const xBenadering = (K, c) => Math.sqrt(K * c);
export const xExact = (K, c) => (-K + Math.sqrt(K * K + 4 * K * c)) / 2;

/* stoffen voor rekenvragen */
export const STERKE_ZUREN = [['zoutzuur', 'HCl'], ['salpeterzuur', 'HNO₃'], ['waterstofbromideoplossing', 'HBr']];
export const STERKE_BASEN = [['natronloog', 'NaOH', 1], ['kaliloog', 'KOH', 1], ['bariumhydroxideoplossing', 'Ba(OH)₂', 2]];
export const ZWAKKE_ZUREN = [['azijnzuur', 'CH₃COOH'], ['methaanzuur', 'HCOOH'], ['waterstoffluoride', 'HF'], ['benzeencarbonzuur', 'C₆H₅COOH'], ['waterstofcyanide', 'HCN'], ['hypochlorigzuur', 'HClO']];
export const ZWAKKE_BASEN = [['ammoniak', 'NH₃'], ['natriumethanoaat', 'CH₃COO⁻'], ['natriumfluoride', 'F⁻'], ['kaliumcyanide', 'CN⁻'], ['natriumcarbonaat', 'CO₃²⁻']];

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const tussen = (a, b, rng) => a + (b - a) * rng();
/* een concentratie met n significante cijfers als tekst en getal */
const conc = (lo, hi, n, rng) => { const v = 10 ** tussen(Math.log10(lo), Math.log10(hi), rng), t = sig(v, n); return {t, v: leesGetal(t), sf: n}; };

export const DEELTJES_ROL = ['H₃O⁺', 'OH⁻', 'NH₃', 'NH₄⁺', 'HCO₃⁻', 'CO₃²⁻', 'H₂PO₄⁻', 'HPO₄²⁻', 'CH₃COOH', 'CH₃COO⁻', 'F⁻', 'HF', 'Cl⁻', 'NO₃⁻', 'Na⁺', 'S²⁻', 'O²⁻', 'HSO₄⁻', 'H₂O', 'CN⁻', 'Al(H₂O)₆³⁺'];
export function genRol(rng = Math.random) { const f = kies(DEELTJES_ROL, rng); return {soort: 'rol', f, antwoord: f === 'H₂O' ? 'amfolyt' : rol(f), label: 'zuur of base'}; }

export function genPH(rng = Math.random) {
  if (rng() < .5) { const h = conc(1e-6, 0.5, kies([2, 3], rng), rng); return {soort: 'ph', richting: 'h→pH', h, antwoord: pH(h.v), dec: h.sf, label: 'pH en [H₃O⁺]'}; }
  const d = kies([1, 2, 3], rng), p = Number(tussen(0.5, 6.5, rng).toFixed(d));
  return {soort: 'ph', richting: 'pH→h', p, pT: komma(p, d), antwoord: hUitPH(p), sf: d, label: 'pH en [H₃O⁺]'};
}
export function genPOH(rng = Math.random) {
  const type = kies(['oh→pH', 'pH→oh', 'pH→pOH'], rng);
  if (type === 'oh→pH') { const oh = conc(1e-6, 0.5, kies([2, 3], rng), rng); return {soort: 'poh', type, oh, pOH: pH(oh.v), antwoord: 14 - pH(oh.v), dec: oh.sf, label: 'pOH en Kw'}; }
  const d = kies([1, 2], rng), p = Number(tussen(8.5, 13.5, rng).toFixed(d));
  return {soort: 'poh', type, p, pT: komma(p, d), pOH: 14 - p, antwoord: type === 'pH→pOH' ? 14 - p : hUitPH(14 - p), sf: d, label: 'pOH en Kw'};
}
const STERK_ZWAK = [['HCl', 'sterk', 'H₃O⁺(aq) + Cl⁻(aq)'], ['HNO₃', 'sterk', 'H₃O⁺(aq) + NO₃⁻(aq)'], ['HBr', 'sterk', 'H₃O⁺(aq) + Br⁻(aq)'], ['CH₃COOH', 'zwak', 'CH₃COOH(aq)'], ['HCOOH', 'zwak', 'HCOOH(aq)'],
  ['HF', 'zwak', 'HF(aq)'], ['HCN', 'zwak', 'HCN(aq)'], ['H₂S', 'zwak', 'H₂S(aq)'], ['NH₃', 'zwak', 'NH₃(aq)'], ['NH₄⁺', 'zwak', 'NH₄⁺(aq)'], ['CO₃²⁻', 'zwak', 'CO₃²⁻(aq)'], ['OH⁻', 'sterk', 'OH⁻(aq)'], ['O²⁻', 'sterk', '2 OH⁻(aq)'], ['S²⁻', 'sterk', 'HS⁻(aq) + OH⁻(aq)'], ['F⁻', 'zwak', 'F⁻(aq)'], ['CH₃COO⁻', 'zwak', 'CH₃COO⁻(aq)']];
export function genSterkZwak(rng = Math.random) {
  const [f, s, not] = kies(STERK_ZWAK, rng), z = isZuur(f) && f !== 'OH⁻' && !['O²⁻', 'S²⁻', 'F⁻', 'CH₃COO⁻', 'CO₃²⁻', 'NH₃'].includes(f);
  return {soort: 'sterkzwak', f, rol: z ? 'zuur' : 'base', sterkte: s, notatie: not, label: 'sterk en zwak'};
}
export function genSterkPH(rng = Math.random) {
  if (rng() < .5) { const [naam, f] = kies(STERKE_ZUREN, rng), c = conc(1e-4, 0.5, kies([2, 3], rng), rng); return {soort: 'sterkph', type: 'zuur', naam, f, c, h: c.v, antwoord: pH(c.v), dec: c.sf, label: 'pH sterk zuur of sterke base'}; }
  const [naam, f, per] = kies(STERKE_BASEN, rng), c = conc(1e-4, 0.2, kies([2, 3], rng), rng), oh = c.v * per;
  return {soort: 'sterkph', type: 'base', naam, f, per, c, oh, pOH: pH(oh), antwoord: 14 - pH(oh), dec: c.sf, label: 'pH sterk zuur of sterke base'};
}
export const ZOUTEN = [
  ['NH₄Cl', ['NH₄⁺', 'Cl⁻'], 'zuur', 'NH₄⁺ is een zwak zuur; Cl⁻ reageert niet als base.'],
  ['NaF', ['Na⁺', 'F⁻'], 'basisch', 'F⁻ is een zwakke base; Na⁺ is geen zuur en geen base.'],
  ['NaCl', ['Na⁺', 'Cl⁻'], 'neutraal', 'Na⁺ en Cl⁻ reageren niet met water.'],
  ['KNO₃', ['K⁺', 'NO₃⁻'], 'neutraal', 'K⁺ en NO₃⁻ reageren niet met water.'],
  ['Na₂CO₃', ['Na⁺', 'CO₃²⁻'], 'basisch', 'CO₃²⁻ is een zwakke base.'],
  ['CH₃COONa', ['Na⁺', 'CH₃COO⁻'], 'basisch', 'CH₃COO⁻ is een zwakke base.'],
  ['AlCl₃', ['Al(H₂O)₆³⁺', 'Cl⁻'], 'zuur', 'Het gehydrateerde Al³⁺-ion is een zwak zuur.'],
  ['FeCl₃', ['Fe(H₂O)₆³⁺', 'Cl⁻'], 'zuur', 'Het gehydrateerde Fe³⁺-ion is een zwak zuur.'],
  ['Na₂S', ['Na⁺', 'S²⁻'], 'basisch', 'S²⁻ is een sterke base.'],
  ['KCN', ['K⁺', 'CN⁻'], 'basisch', 'CN⁻ is een zwakke base.'],
  ['NaH₂PO₄', ['Na⁺', 'H₂PO₄⁻'], 'zuur', 'H₂PO₄⁻ is een amfolyt met Kz (6,2·10⁻⁸) groter dan Kb (1,4·10⁻¹²): het reageert vooral als zuur.'],
  ['NaHCO₃', ['Na⁺', 'HCO₃⁻'], 'basisch', 'HCO₃⁻ is een amfolyt met Kb (2,2·10⁻⁸) groter dan Kz (4,7·10⁻¹¹): het reageert vooral als base.'],
  ['Na₃PO₄', ['Na⁺', 'PO₄³⁻'], 'basisch', 'PO₄³⁻ is een zwakke base.'],
  ['CaO', ['Ca²⁺', 'O²⁻'], 'basisch', 'O²⁻ is een sterke base.'],
];
export function genZout(rng = Math.random) { const [f, ionen, antwoord, uitleg] = kies(ZOUTEN, rng); return {soort: 'zout', f, ionen, antwoord, uitleg, label: 'zure en basische zouten'}; }
/* mengsels voor zuur-basereacties (twee oplossingen of een vaste stof in water) */
export const MENGSELS = [['zoutzuur', 'natronloog'], ['azijnzuur', 'natronloog'], ['ammonia', 'zoutzuur'], ['cao', 'water'], ['na2s', 'water'], ['nh4cl', 'natronloog'], ['azijnzuur', 'ammonia'],
  ['naac', 'zoutzuur'], ['alcl3', 'water'], ['naf', 'water'], ['soda', 'zoutzuur'], ['mierenzuur', 'kaliloog'], ['kcn', 'water'], ['nh4cl', 'water'], ['hf', 'ammonia'], ['nahco3', 'azijnzuur'], ['nacl', 'water'], ['nh4cl', 'naf']];
export function deeltjesVan(ids) { return [...new Set(ids.flatMap(id => oplossing(id).deeltjes))]; }
export function genReactie(rng = Math.random) {
  const ids = kies(MENGSELS, rng), d = deeltjesVan(ids), r = zuurBaseReactie(d);
  return {soort: 'reactie', ids, deeltjes: d, r, label: 'zuur-basereacties'};
}
/* aflopende reacties: sterk zuur en sterke base mengen; titratie */
export function genMengen(rng = Math.random) {
  const Vz = kies([10.0, 20.0, 25.0, 50.0], rng), Vb = kies([10.0, 15.0, 20.0, 30.0, 40.0], rng), cz = kies([0.100, 0.200, 0.0500], rng), cb = kies([0.100, 0.150, 0.0500], rng);
  const nH = Vz * cz, nOH = Vb * cb;   // mmol
  if (Math.abs(nH - nOH) < 1e-9) return genMengen(rng);
  const over = nH > nOH ? 'H₃O⁺' : 'OH⁻', rest = Math.abs(nH - nOH), c = rest / (Vz + Vb), p = over === 'H₃O⁺' ? pH(c) : 14 - pH(c);
  return {soort: 'mengen', Vz, Vb, cz, cb, nH, nOH, over, rest, c, antwoord: p, dec: 2, label: 'rekenen aan aflopende reacties'};
}
export const TITRATIES = [
  {zuur: 'azijnzuur', f: 'CH₃COOH', base: 'natronloog', vgl: 'CH₃COOH(aq) + OH⁻(aq) → CH₃COO⁻(aq) + H₂O(l)', r: 1},
  {zuur: 'zoutzuur', f: 'HCl', base: 'natronloog', vgl: 'H₃O⁺(aq) + OH⁻(aq) → 2 H₂O(l)', r: 1},
  {zuur: 'oxaalzuur', f: 'H₂C₂O₄', base: 'natronloog', vgl: 'H₂C₂O₄(aq) + 2 OH⁻(aq) → C₂O₄²⁻(aq) + 2 H₂O(l)', r: 2},
  {zuur: 'zwavelzuur', f: 'H₂SO₄', base: 'natronloog', vgl: '2 H₃O⁺(aq) + 2 OH⁻(aq) → 4 H₂O(l), dus H₂SO₄ : OH⁻ = 1 : 2', r: 2},
];
export function genTitratie(rng = Math.random) {
  const t = kies(TITRATIES, rng), Vm = kies([10.00, 20.00, 25.00], rng), cb = kies([0.1000, 0.1050, 0.0985, 0.1012], rng), Vb = Number(tussen(8, 30, rng).toFixed(2));
  const nOH = Vb * cb, nZ = nOH / t.r, c = nZ / Vm;
  return {soort: 'titratie', t, Vm, cb, Vb, nOH, nZ, antwoord: c, sf: 4, label: 'rekenen aan aflopende reacties'};
}
export function genZwakPH(rng = Math.random) {
  if (rng() < .55) {
    const [naam, f] = kies(ZWAKKE_ZUREN, rng), p = alsZuur(f), c = conc(Math.max(0.01, p.kz * 400), 1.0, 2, rng);
    const x = xBenadering(p.kz, c.v);
    return {soort: 'zwakph', type: 'zuur', naam, f, K: p.kz, KT: wet(p.kz, 2), c, x, antwoord: pH(x), dec: 2, label: 'pH zwak zuur of zwakke base'};
  }
  const [naam, f] = kies(ZWAKKE_BASEN, rng), p = alsBase(f), K = kb(p), c = conc(Math.max(0.01, K * 400), 1.0, 2, rng), x = xBenadering(K, c.v);
  return {soort: 'zwakph', type: 'base', naam, f, zuurVan: p.zuur, K, KT: wet(K, 2), c, x, pOH: pH(x), antwoord: 14 - pH(x), dec: 2, label: 'pH zwak zuur of zwakke base'};
}
/* hbo/wo: exact met de abc-formule, en pH op het halve-equivalentiepunt */
export function genExact(rng = Math.random) {
  const [naam, f] = kies(ZWAKKE_ZUREN.slice(0, 4), rng), p = alsZuur(f), c = conc(p.kz * 3, p.kz * 40, 2, rng), x = xExact(p.kz, c.v);
  return {soort: 'exact', naam, f, K: p.kz, KT: wet(p.kz, 2), c, x, xb: xBenadering(p.kz, c.v), antwoord: pH(x), dec: 2, label: 'exacte pH'};
}
export function genHalf(rng = Math.random) {
  const [naam, f] = kies(ZWAKKE_ZUREN, rng), p = alsZuur(f);
  return {soort: 'half', naam, f, K: p.kz, KT: wet(p.kz, 2), antwoord: pH(p.kz), dec: 2, label: 'titratiecurve'};
}
