/* =====================================================================
   Chemisch rekenen (havo/vwo en hbo/wo) – model, zonder tekenen (ook te testen met Node)
   Atoommassa's in u (vier significante cijfers, zoals in tabellenboeken), dichtheden bij kamertemperatuur
   (gassen bij 273 K en standaarddruk). Rekenschema: V ⇄ m ⇄ n ⇄ N, en n ⇄ [A] met het volume van de oplossing.
   ===================================================================== */
export const NA = 6.02e23, R_GAS = 8.314;
export const AM = {H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, Mg: 24.31, Al: 26.98, S: 32.06, Cl: 35.45, K: 39.10, Ca: 40.08, Fe: 55.85, Cu: 63.55, Zn: 65.38, Br: 79.90, I: 126.9, Ag: 107.9, P: 30.97, Au: 197.0};

/* stoffen: el = atomen per formule-eenheid; rho in kg m⁻³ (= g L⁻¹); deeltje: molecuul of formule-eenheid */
const st = (id, naam, f, el, fase, rho, extra = {}) => ({id, naam, f, el, fase, rho, ...extra});
export const STOFFEN = [
  st('h2o', 'water', 'H₂O', {H: 2, O: 1}, 'l', 0.998e3),
  st('ethanol', 'ethanol', 'C₂H₆O', {C: 2, H: 6, O: 1}, 'l', 0.80e3),
  st('methanol', 'methanol', 'CH₄O', {C: 1, H: 4, O: 1}, 'l', 0.79e3),
  st('aceton', 'propanon (aceton)', 'C₃H₆O', {C: 3, H: 6, O: 1}, 'l', 0.79e3),
  st('octaan', 'octaan (benzine)', 'C₈H₁₈', {C: 8, H: 18}, 'l', 0.70e3),
  st('hexaan', 'hexaan', 'C₆H₁₄', {C: 6, H: 14}, 'l', 0.66e3),
  st('glycerol', 'glycerol', 'C₃H₈O₃', {C: 3, H: 8, O: 3}, 'l', 1.26e3),
  st('azijnzuur', 'ethaanzuur (azijnzuur)', 'C₂H₄O₂', {C: 2, H: 4, O: 2}, 'l', 1.05e3),
  st('broom', 'broom', 'Br₂', {Br: 2}, 'l', 3.12e3),
  st('o2', 'zuurstof', 'O₂', {O: 2}, 'g', 1.43),
  st('n2', 'stikstof', 'N₂', {N: 2}, 'g', 1.25),
  st('h2', 'waterstof', 'H₂', {H: 2}, 'g', 0.090),
  st('co2', 'koolstofdioxide', 'CO₂', {C: 1, O: 2}, 'g', 1.98),
  st('ch4', 'methaan', 'CH₄', {C: 1, H: 4}, 'g', 0.72),
  st('nh3', 'ammoniak', 'NH₃', {N: 1, H: 3}, 'g', 0.77),
  st('cl2', 'chloor', 'Cl₂', {Cl: 2}, 'g', 3.21),
  st('fe', 'ijzer', 'Fe', {Fe: 1}, 's', 7.87e3, {atomair: true}),
  st('cu', 'koper', 'Cu', {Cu: 1}, 's', 8.96e3, {atomair: true}),
  st('al', 'aluminium', 'Al', {Al: 1}, 's', 2.70e3, {atomair: true}),
  st('au', 'goud', 'Au', {Au: 1}, 's', 19.3e3, {atomair: true}),
  st('zn', 'zink', 'Zn', {Zn: 1}, 's', 7.14e3, {atomair: true}),
  st('mg', 'magnesium', 'Mg', {Mg: 1}, 's', 1.74e3, {atomair: true}),
  st('nacl', 'natriumchloride', 'NaCl', {Na: 1, Cl: 1}, 's', 2.16e3, {zout: true}),
  st('caco3', 'calciumcarbonaat', 'CaCO₃', {Ca: 1, C: 1, O: 3}, 's', 2.71e3, {zout: true}),
  st('glucose', 'glucose', 'C₆H₁₂O₆', {C: 6, H: 12, O: 6}, 's', 1.54e3),
  st('sacharose', 'sacharose (suiker)', 'C₁₂H₂₂O₁₁', {C: 12, H: 22, O: 11}, 's', 1.59e3),
  st('cuso4', 'kopersulfaat', 'CuSO₄', {Cu: 1, S: 1, O: 4}, 's', 3.60e3, {zout: true}),
  st('mgo', 'magnesiumoxide', 'MgO', {Mg: 1, O: 1}, 's', 3.58e3, {zout: true}),
  st('cao', 'calciumoxide', 'CaO', {Ca: 1, O: 1}, 's', 3.34e3, {zout: true}),
  st('fe2o3', 'ijzer(III)oxide', 'Fe₂O₃', {Fe: 2, O: 3}, 's', 5.24e3, {zout: true}),
  st('co', 'koolstofmonoxide', 'CO', {C: 1, O: 1}, 'g', 1.25),
  st('so2', 'zwaveldioxide', 'SO₂', {S: 1, O: 2}, 'g', 2.93),
  st('so3', 'zwaveltrioxide', 'SO₃', {S: 1, O: 3}, 'g', 3.57, {alleenReactie: true}),   // bij 273 K geen gas (smeltpunt 17 °C): niet in vragen over dichtheid of de gaswet
  st('no', 'stikstofmonoxide', 'NO', {N: 1, O: 1}, 'g', 1.34),
  st('c3h8', 'propaan', 'C₃H₈', {C: 3, H: 8}, 'g', 2.02),
  st('alcl3', 'aluminiumchloride', 'AlCl₃', {Al: 1, Cl: 3}, 's', 2.48e3, {zout: true}),
  st('nahco3', 'natriumwaterstofcarbonaat', 'NaHCO₃', {Na: 1, H: 1, C: 1, O: 3}, 's', 2.20e3, {zout: true}),
  st('na2co3', 'natriumcarbonaat', 'Na₂CO₃', {Na: 2, C: 1, O: 3}, 's', 2.53e3, {zout: true}),
];
export const stof = id => STOFFEN.find(s => s.id === id);
/* significante cijfers van de dichtheid zoals in tabellenboeken (0,80·10³ heeft er twee) */
const RHO2 = new Set(['ethanol', 'methanol', 'aceton', 'octaan', 'hexaan', 'h2', 'ch4', 'nh3']);
export const rhoSf = s => RHO2.has(s.id) ? 2 : 3;
/* dichtheid in de handigste eenheid: g mL⁻¹ voor vaste stoffen en vloeistoffen, g L⁻¹ voor gassen */
export const rhoPer = s => s.fase === 'g' ? s.rho : s.rho / 1000;
export const rhoEenheid = s => s.fase === 'g' ? 'g L⁻¹' : 'g mL⁻¹';
export const rhoTekst = s => `${sig(rhoPer(s), rhoSf(s))} ${rhoEenheid(s)}`;
export const molmassa = s => Object.entries(s.el).reduce((t, [e, n]) => t + n * AM[e], 0);
export const atomenPer = s => Object.values(s.el).reduce((t, n) => t + n, 0);
export const deeltjeNaam = s => s.atomair ? 'atomen' : s.zout ? 'formule-eenheden' : 'moleculen';
export const fase = s => ({s: 'vast', l: 'vloeibaar', g: 'gas'})[s.fase];

/* reacties: [coëfficiënt, stof-id] links en rechts (kloppend) */
export const REACTIES = [
  {id: 'h2o', naam: 'verbranding van waterstof', links: [[2, 'h2'], [1, 'o2']], rechts: [[2, 'h2o']]},
  {id: 'ch4', naam: 'verbranding van methaan', links: [[1, 'ch4'], [2, 'o2']], rechts: [[1, 'co2'], [2, 'h2o']]},
  {id: 'octaan', naam: 'verbranding van octaan (benzine)', links: [[2, 'octaan'], [25, 'o2']], rechts: [[16, 'co2'], [18, 'h2o']]},
  {id: 'glucose', naam: 'verbranding van glucose', links: [[1, 'glucose'], [6, 'o2']], rechts: [[6, 'co2'], [6, 'h2o']]},
  {id: 'ethanol', naam: 'verbranding van ethanol', links: [[1, 'ethanol'], [3, 'o2']], rechts: [[2, 'co2'], [3, 'h2o']]},
  {id: 'propaan', naam: 'verbranding van propaan', links: [[1, 'c3h8'], [5, 'o2']], rechts: [[3, 'co2'], [4, 'h2o']]},
  {id: 'nh3', naam: 'ammoniaksynthese', links: [[1, 'n2'], [3, 'h2']], rechts: [[2, 'nh3']]},
  {id: 'elektrolyse', naam: 'ontleding van water', links: [[2, 'h2o']], rechts: [[2, 'h2'], [1, 'o2']]},
  {id: 'hoogoven', naam: 'ijzer uit ijzererts', links: [[1, 'fe2o3'], [3, 'co']], rechts: [[2, 'fe'], [3, 'co2']]},
  {id: 'kalk', naam: 'kalk branden', links: [[1, 'caco3']], rechts: [[1, 'cao'], [1, 'co2']]},
  {id: 'mg', naam: 'verbranding van magnesium', links: [[2, 'mg'], [1, 'o2']], rechts: [[2, 'mgo']]},
  {id: 'alcl3', naam: 'aluminium met chloor', links: [[2, 'al'], [3, 'cl2']], rechts: [[2, 'alcl3']]},
  {id: 'vergisting', naam: 'vergisting van glucose', links: [[1, 'glucose']], rechts: [[2, 'ethanol'], [2, 'co2']]},
  {id: 'soda', naam: 'ontleding van zuiveringszout', links: [[2, 'nahco3']], rechts: [[1, 'na2co3'], [1, 'h2o'], [1, 'co2']]},
  {id: 'ostwald', naam: 'verbranding van ammoniak', links: [[4, 'nh3'], [5, 'o2']], rechts: [[4, 'no'], [6, 'h2o']]},
  {id: 'so3', naam: 'zwaveltrioxide maken', links: [[2, 'so2'], [1, 'o2']], rechts: [[2, 'so3']]},
];
export const reactie = id => REACTIES.find(r => r.id === id);
export const alleStoffen = r => [...r.links, ...r.rechts];
export const coef = (r, id) => alleStoffen(r).find(x => x[1] === id)[0];
/* klopt de vergelijking? (aantal atomen per soort links = rechts) */
export function klopt(r) {
  const tel = kant => { const t = {}; for (const [c, id] of kant) for (const [e, n] of Object.entries(stof(id).el)) t[e] = (t[e] || 0) + c * n; return t; };
  const a = tel(r.links), b = tel(r.rechts);
  return Object.keys({...a, ...b}).every(e => a[e] === b[e]);
}
/* rekenen aan een reactie: gegeven massa van één stof → chemische hoeveelheid en massa van alle stoffen */
export function doorrekenen(r, gegevenId, massa) {
  const n0 = massa / molmassa(stof(gegevenId)), c0 = coef(r, gegevenId);
  return alleStoffen(r).map(([c, id]) => ({id, c, n: n0 * c / c0, m: n0 * c / c0 * molmassa(stof(id))}));
}
/* overmaat: twee beginstoffen met een massa; welke is beperkend, hoeveel blijft over, hoeveel product */
export function overmaat(r, mA, mB) {
  const [[ca, a], [cb, b]] = r.links, na = mA / molmassa(stof(a)), nb = mB / molmassa(stof(b));
  const beperkend = na / ca <= nb / cb ? a : b, x = Math.min(na / ca, nb / cb);   // x = "aantal keer de reactie" in mol
  const over = beperkend === a ? b : a, nOver = (over === a ? na : nb) - x * (over === a ? ca : cb);
  return {beperkend, over, nOver, mOver: nOver * molmassa(stof(over)), x, producten: r.rechts.map(([c, id]) => ({id, n: c * x, m: c * x * molmassa(stof(id))}))};
}

/* =====================================================================
   Significante cijfers en notatie
   ===================================================================== */
const SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};
/* tekst → genormaliseerde mantisse en exponent (zonder spaties) */
function splits(s) {
  let t = String(s).trim().replace(/[\s  ]/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
  t = t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => [...m].map(c => SUP[c]).join(''));
  const m = t.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:(?:[x×*·]10\^?\(?([+-]?\d+)\)?)|(?:e([+-]?\d+)))?$/i);
  if (!m) return null;
  return {mant: m[1], exp: Number(m[2] ?? m[3] ?? 0)};
}
export function leesGetal(s) { const p = splits(s); return p ? Number(p.mant) * 10 ** p.exp : NaN; }
/* aantal significante cijfers: tel vanaf het eerste cijfer dat geen 0 is; nullen aan het eind tellen mee */
export function sigCijfers(s) {
  const p = splits(s); if (!p) return NaN;
  const cijfers = p.mant.replace(/^[+-]/, '').replace('.', '').replace(/^0+/, '');
  return cijfers.length || 1;
}
/* aantal decimalen (voor optellen en aftrekken) */
export function decimalen(s) { const p = splits(s); if (!p) return NaN; const d = (p.mant.split('.')[1] || '').length; return d - p.exp; }
/* afronden op n significante cijfers, als Nederlandse tekst; wetenschappelijke notatie als dat nodig is */
export function sig(x, n) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x))), r = Number(x.toPrecision(n)), e2 = Math.floor(Math.log10(Math.abs(r)));
  // gewone notatie als die zonder twijfel het juiste aantal cijfers laat zien
  if (e2 >= -3 && e2 < 4 && (e2 < n || e2 < 0)) return r.toFixed(Math.max(0, n - 1 - e2)).replace('.', ',').replace('-', '−');
  const m = (r / 10 ** e2).toFixed(n - 1).replace('.', ',');
  return `${m.replace('-', '−')}·10${macht(e2)}`;
  void e;
}
const MACHT = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
export const macht = e => [...String(e)].map(c => MACHT[c]).join('');
export const komma = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
export const isGoed = (v, juist, marge = 0.01) => Number.isFinite(v) && Math.abs(v - juist) <= Math.abs(juist) * marge + 1e-300;
/* een gegeven meetwaarde met n significante cijfers maken (als tekst en getal) */
export function meet(x, n) { const t = sig(x, n); return {t, v: leesGetal(t), sf: n}; }

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const tussen = (a, b, rng) => a + (b - a) * rng();
const sfKies = rng => kies([2, 3, 3, 3, 4], rng);

export function genMolmassa(rng = Math.random) {
  const s = kies(STOFFEN.filter(x => Object.keys(x.el).length > 1 || x.el[Object.keys(x.el)[0]] > 1), rng);
  return {soort: 'molmassa', s, antwoord: molmassa(s), label: 'molaire massa'};
}
export function genMassaMol(rng = Math.random) {
  const s = kies(STOFFEN, rng), M = molmassa(s), sf = sfKies(rng), richting = rng() < .55 ? 'm→n' : 'n→m';
  if (richting === 'm→n') { const m = meet(tussen(1, 250, rng), sf); return {soort: 'massamol', s, richting, M, m, antwoord: m.v / M, sf, label: 'massa en mol'}; }
  const n = meet(tussen(0.02, 8, rng), sf); return {soort: 'massamol', s, richting, M, n, antwoord: n.v * M, sf, label: 'massa en mol'};
}
export function genDeeltjes(rng = Math.random) {
  const s = kies(STOFFEN.filter(x => !x.zout), rng), sf = sfKies(rng), soort = kies(['n→N', 'N→n', 'atomen'], rng);
  if (soort === 'N→n') { const N = meet(tussen(1, 9, rng) * 10 ** Math.floor(tussen(20, 25, rng)), sf); return {soort: 'deeltjes', s, richting: soort, N, antwoord: N.v / NA, sf: Math.min(sf, 3), label: 'mol en deeltjes'}; }
  const n = meet(tussen(0.05, 6, rng), sf);
  if (soort === 'atomen' && !s.atomair) {
    const e = kies(Object.keys(s.el), rng);
    return {soort: 'deeltjes', s, richting: 'atomen', n, element: e, per: s.el[e], antwoord: n.v * NA * s.el[e], sf: Math.min(sf, 3), label: 'mol en deeltjes'};
  }
  return {soort: 'deeltjes', s, richting: 'n→N', n, antwoord: n.v * NA, sf: Math.min(sf, 3), label: 'mol en deeltjes'};
}
export function genDichtheid(rng = Math.random) {
  const s = kies(STOFFEN.filter(x => !x.alleenReactie && (x.fase !== 's' || rng() < .3)), rng), M = molmassa(s), sf = kies([2, 3], rng);
  const gas = s.fase === 'g', eenheid = gas ? 'L' : 'mL', richting = rng() < .6 ? 'V→n' : 'n→V';
  const rp = rhoPer(s), sfUit = Math.min(sf, rhoSf(s));
  if (richting === 'V→n') { const V = meet(gas ? tussen(0.5, 50, rng) : tussen(5, 500, rng), sf); return {soort: 'dichtheid', s, M, richting, V, eenheid, rhoPer: rp, m: V.v * rp, antwoord: V.v * rp / M, sf: sfUit, label: 'dichtheid'}; }
  const n = meet(tussen(0.1, 5, rng), sf); return {soort: 'dichtheid', s, M, richting, n, eenheid, rhoPer: rp, m: n.v * M, antwoord: n.v * M / rp, sf: sfUit, label: 'dichtheid'};
}
/* significante cijfers: tellen, of een uitkomst afronden (vermenigvuldigen/delen of optellen/aftrekken) */
const WAARDEN = ['0,002 30', '50,0', '4,08·10¹', '5,4·10⁻³', '6,02·10²³', '1,000', '0,050', '120,5', '3,0·10⁵', '0,10', '250', '7,00', '12,01', '0,0805', '1,6·10⁻⁴'];
export function genSig(rng = Math.random) {
  const soort = kies(['tel', 'keer', 'plus'], rng);
  if (soort === 'tel') { const w = kies(WAARDEN, rng); return {soort: 'sig', type: 'tel', w, antwoord: sigCijfers(w), label: 'significante cijfers'}; }
  if (soort === 'keer') {
    const a = meet(tussen(1, 99, rng), kies([2, 3, 4], rng)), b = meet(tussen(0.1, 9.9, rng), kies([2, 3, 4], rng)), deel = rng() < .5;
    const x = deel ? a.v / b.v : a.v * b.v, sf = Math.min(a.sf, b.sf);
    return {soort: 'sig', type: 'keer', a, b, deel, x, sf, antwoord: sig(x, sf), waarde: leesGetal(sig(x, sf)), label: 'significante cijfers'};
  }
  const da = kies([1, 2, 3], rng), db = kies([0, 1, 2], rng), a = tussen(1, 50, rng).toFixed(da), b = tussen(0.1, 20, rng).toFixed(db);
  const d = Math.min(da, db), x = Number(a) + Number(b), uit = x.toFixed(d);
  return {soort: 'sig', type: 'plus', a: a.replace('.', ','), b: b.replace('.', ','), d, x, antwoord: uit.replace('.', ','), waarde: Number(uit), label: 'significante cijfers'};
}
export function genGehalte(rng = Math.random) {
  const type = kies(['massa%', 'volume%', 'ppm', 'ppb', 'terug'], rng);
  if (type === 'massa%') { const mStof = meet(tussen(1, 40, rng), 3), mMeng = meet(tussen(100, 600, rng), 3); return {soort: 'gehalte', type, mStof, mMeng, antwoord: mStof.v / mMeng.v * 100, sf: 3, label: 'gehalte'}; }
  if (type === 'volume%') { const vStof = meet(tussen(2, 60, rng), 2), vMeng = meet(tussen(200, 1000, rng), 3); return {soort: 'gehalte', type, vStof, vMeng, antwoord: vStof.v / vMeng.v * 100, sf: 2, label: 'gehalte'}; }
  if (type === 'ppm') { const mStof = meet(tussen(0.5, 9, rng), 2), mMeng = meet(tussen(1, 20, rng), 3); return {soort: 'gehalte', type, mStof, mMeng, eStof: 'mg', eMeng: 'kg', antwoord: mStof.v * 1e-3 / (mMeng.v * 1e3) * 1e6, sf: 2, label: 'gehalte'}; }
  if (type === 'ppb') { const mStof = meet(tussen(1, 90, rng), 2), mMeng = meet(tussen(1, 50, rng), 2); return {soort: 'gehalte', type, mStof, mMeng, eStof: 'µg', eMeng: 'kg', antwoord: mStof.v * 1e-6 / (mMeng.v * 1e3) * 1e9, sf: 2, label: 'gehalte'}; }
  const perc = meet(tussen(2, 15, rng), 2), V = meet(tussen(200, 750, rng), 3), s = stof('ethanol');
  return {soort: 'gehalte', type, perc, V, s, vStof: perc.v / 100 * V.v, antwoord: perc.v / 100 * V.v * rhoPer(s), sf: 2, label: 'gehalte'};
}
export function genMolariteit(rng = Math.random) {
  const s = kies(STOFFEN.filter(x => ['glucose', 'sacharose', 'nacl', 'cuso4', 'azijnzuur', 'ethanol', 'methanol', 'glycerol', 'nahco3', 'na2co3'].includes(x.id)), rng), M = molmassa(s);
  const sf = 3, V = meet(kies([100, 250, 500, 1000], rng), 4), richting = rng() < .6 ? 'm→c' : 'c→m';
  if (richting === 'm→c') { const m = meet(tussen(1, 60, rng), sf); return {soort: 'molariteit', s, M, richting, m, V, antwoord: m.v / M / (V.v / 1000), sf, label: 'molariteit'}; }
  const c = meet(tussen(0.05, 2, rng), sf); return {soort: 'molariteit', s, M, richting, c, V, antwoord: c.v * V.v / 1000 * M, sf, label: 'molariteit'};
}
export function genReactie(rng = Math.random) {
  const r = kies(REACTIES, rng), alle = alleStoffen(r), [, g] = kies(alle, rng);
  let v; do { v = kies(alle, rng)[1]; } while (v === g);
  const m = meet(tussen(1, 200, rng), kies([3, 3, 4], rng)), uit = doorrekenen(r, g, m.v), gv = uit.find(x => x.id === v);
  return {soort: 'reactie', r, gegeven: g, gevraagd: v, m, nG: m.v / molmassa(stof(g)), nV: gv.n, antwoord: gv.m, sf: m.sf, label: 'rekenen aan reacties'};
}
export function genOvermaat(rng = Math.random) {
  const r = kies(REACTIES.filter(x => x.links.length === 2), rng), [[ca, a], [cb, b]] = r.links;
  // massa's zo dat de verhouding duidelijk afwijkt van de molverhouding
  const nx = tussen(0.2, 3, rng), f = kies([0.55, 0.7, 1.4, 1.8], rng);
  const mA = meet(nx * ca * molmassa(stof(a)), 3), mB = meet(nx * cb * f * molmassa(stof(b)), 3), o = overmaat(r, mA.v, mB.v);
  return {soort: 'overmaat', r, a, b, mA, mB, o, antwoord: o.mOver, sf: 3, label: 'overmaat en ondermaat'};
}
/* hbo/wo */
export function genGaswet(rng = Math.random) {
  const s = kies(STOFFEN.filter(x => x.fase === 'g' && !x.alleenReactie), rng), T = meet(kies([273, 293, 298, 310, 350, 400], rng), 3), p = meet(kies([1.013e5, 2.00e5, 0.950e5, 5.00e5], rng), 3), richting = rng() < .5 ? 'n→V' : 'V→n';
  if (richting === 'n→V') { const n = meet(tussen(0.1, 5, rng), 3); return {soort: 'gaswet', s, T, p, richting, n, antwoord: n.v * R_GAS * T.v / p.v * 1000, sf: 3, label: 'gaswet'}; }
  const V = meet(tussen(1, 100, rng), 3); return {soort: 'gaswet', s, T, p, richting, V, antwoord: p.v * V.v / 1000 / (R_GAS * T.v), sf: 3, label: 'gaswet'};
}
export function genVerdunnen(rng = Math.random) {
  const c1 = meet(tussen(0.5, 6, rng), 3), V1 = meet(kies([5, 10, 20, 25, 50], rng), 3), V2 = meet(kies([100, 250, 500, 1000], rng), 4);
  return {soort: 'verdunnen', c1, V1, V2, antwoord: c1.v * V1.v / V2.v, sf: 3, label: 'verdunnen'};
}
export function genRendement(rng = Math.random) {
  const r = kies(REACTIES.filter(x => x.links.length >= 1), rng), [, g] = kies(r.links, rng), [, p] = kies(r.rechts, rng);
  const m = meet(tussen(5, 200, rng), 3), theor = doorrekenen(r, g, m.v).find(x => x.id === p).m, werk = meet(theor * tussen(0.55, 0.95, rng), 3);
  return {soort: 'rendement', r, gegeven: g, product: p, m, theor, werk, antwoord: werk.v / theor * 100, sf: 3, label: 'rendement'};
}

/* goed rekenen met afronden: binnen 1 %, of precies de juiste waarde afgerond op het aantal cijfers dat de leerling geeft */
export function klopt1(invoer, juist) {
  const v = leesGetal(invoer); if (!Number.isFinite(v)) return false;
  if (isGoed(v, juist, 0.01)) return true;
  const n = sigCijfers(invoer); return n >= 1 && Math.abs(leesGetal(sig(juist, n)) - v) <= Math.abs(v) * 1e-9;
}
/* omrekenen: één gegeven grootheid → alle andere (V in L, m in g, n in mol, N, c in mol L⁻¹, Vopl in L) */
export function omrekenen(s, wat, waarde, Vopl) {
  const M = molmassa(s), rp = s.fase === 'g' ? s.rho : s.rho;           // g L⁻¹
  let n;
  if (wat === 'V') n = waarde * rp / M;
  else if (wat === 'm') n = waarde / M;
  else if (wat === 'n') n = waarde;
  else if (wat === 'N') n = waarde / NA;
  else if (wat === 'c') n = waarde * Vopl;
  const m = n * M;
  return {V: m / rp, m, n, N: n * NA, c: Vopl ? n / Vopl : null, M, atomen: n * NA * atomenPer(s)};
}
const KETEN = ['V', 'm', 'n', 'N'];
/* route door het blokschema van a naar b (c hangt aan n) */
export function route(a, b) {
  const pos = k => k === 'c' ? null : KETEN.indexOf(k), lijn = (x, y) => { const i = KETEN.indexOf(x), j = KETEN.indexOf(y), st = i <= j ? 1 : -1, r = []; for (let k = i; k !== j + st; k += st) r.push(KETEN[k]); return r; };
  if (a === b) return [a];
  if (a === 'c' && b === 'c') return ['c'];
  if (a === 'c') return ['c', ...lijn('n', b)];
  if (b === 'c') return [...lijn(a, 'n'), 'c'];
  void pos; return lijn(a, b);
}
