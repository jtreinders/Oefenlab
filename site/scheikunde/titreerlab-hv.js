/* Titreren op havo/vwo: rekenen met mol en molariteit, een andere molverhouding en het gehalte van een product.
   Alleen gegevens, opgaven en tekeningen; de rondes zelf staan in titreerlab.html. Gewoon script (geen module), zet globalThis.TitreerHV.
   Bron: syllabi scheikunde havo en vwo 2027, subsferen Ch en R&A (n = m/M, c = n/V, molariteit, titratie). Molaire massa's volgens Binas tabel 99.
   Getest met: node --test bronnen/tests/titreerlab-hv.test.mjs */
(() => {
const nl = (x, d = 2) => (Math.round((x + Number.EPSILON) * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');
const rel = (a, b, r) => Number.isFinite(a) && Math.abs(a - b) <= Math.abs(b) * r + 1e-9;
const kies = l => l[Math.random() * l.length | 0], tussen = (a, b) => a + Math.random() * (b - a), rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
/* getal met drie significante cijfers */
const sig = x => { const d = Math.max(0, Math.min(6, 2 - Math.floor(Math.log10(Math.abs(x)) + 1e-9))); return nl(x, d); };
const MASSA = { H: 1.008, C: 12.01, N: 14.01, O: 16.00, Na: 22.99, Mg: 24.31, S: 32.06, Cl: 35.45, K: 39.10, Ca: 40.08, Mn: 54.94, Fe: 55.85, Cu: 63.55, I: 126.9 };
/* stoffen om op te lossen: [naam, formule, atomen, molaire massa, ion waarnaar gevraagd wordt, aantal per eenheid] */
const STOFFEN = [
  ['natriumchloride', 'NaCl', { Na: 1, Cl: 1 }, 58.44, 'Cl⁻', 1], ['natriumhydroxide', 'NaOH', { Na: 1, O: 1, H: 1 }, 40.00, 'OH⁻', 1], ['calciumchloride', 'CaCl₂', { Ca: 1, Cl: 2 }, 110.98, 'Cl⁻', 2],
  ['kaliumnitraat', 'KNO₃', { K: 1, N: 1, O: 3 }, 101.11, 'NO₃⁻', 1], ['natriumcarbonaat', 'Na₂CO₃', { Na: 2, C: 1, O: 3 }, 105.99, 'Na⁺', 2], ['magnesiumchloride', 'MgCl₂', { Mg: 1, Cl: 2 }, 95.21, 'Cl⁻', 2],
  ['koper(II)sulfaat', 'CuSO₄', { Cu: 1, S: 1, O: 4 }, 159.61, 'Cu²⁺', 1], ['natriumsulfaat', 'Na₂SO₄', { Na: 2, S: 1, O: 4 }, 142.04, 'Na⁺', 2],
].map(([naam, f, atomen, M, ion, k]) => ({ naam, f, atomen, M, ion, k }));
/* titraties: a mol van de onderzochte stof reageert met b mol uit de buret. v en w zijn de coëfficiënten in rx, telt = het deeltje dat reageert */
const REACTIES = {
  zwavelzuur: { stof: 'zwavelzuur', f: 'H₂SO₄', a: 1, b: 2, rx: 'H₂SO₄ + 2 OH⁻ → SO₄²⁻ + 2 H₂O', buret: 'natronloog', deel: 'OH⁻', cB: [.1, .2], c: [.03, .12], M: 98.08, waarom: 'Eén H₂SO₄ kan 2 H⁺ afstaan.' },
  oxaalzuur: { stof: 'oxaalzuur', f: 'H₂C₂O₄', a: 1, b: 2, rx: 'H₂C₂O₄ + 2 OH⁻ → C₂O₄²⁻ + 2 H₂O', buret: 'natronloog', deel: 'OH⁻', cB: [.1, .2], c: [.03, .1], M: 90.03, waarom: 'Eén H₂C₂O₄ kan 2 H⁺ afstaan.' },
  citroenzuur: { stof: 'citroenzuur', f: 'C₆H₈O₇', a: 1, b: 3, rx: 'C₆H₈O₇ + 3 OH⁻ → C₆H₅O₇³⁻ + 3 H₂O', buret: 'natronloog', deel: 'OH⁻', cB: [.1, .2], c: [.02, .08], M: 192.12, waarom: 'Eén citroenzuurmolecuul kan 3 H⁺ afstaan.' },
  azijnzuur: { stof: 'azijnzuur', f: 'CH₃COOH', a: 1, b: 1, rx: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', buret: 'natronloog', deel: 'OH⁻', cB: [.1, .2], c: [.05, .2], M: 60.05, waarom: 'Eén CH₃COOH kan maar 1 H⁺ afstaan, ook al staan er 4 H in de formule.' },
  soda: { stof: 'natriumcarbonaat', f: 'CO₃²⁻', a: 1, b: 2, rx: 'CO₃²⁻ + 2 H⁺ → H₂O + CO₂', buret: 'zoutzuur', deel: 'H⁺', cB: [.1, .2], c: [.03, .12], M: 105.99, waarom: 'Eén carbonaation neemt 2 H⁺ op.' },
  kalkwater: { stof: 'calciumhydroxide', f: 'Ca(OH)₂', a: 1, b: 2, rx: 'Ca(OH)₂ + 2 H⁺ → Ca²⁺ + 2 H₂O', buret: 'zoutzuur', deel: 'H⁺', cB: [.05], c: [.012, .02], M: 74.10, waarom: 'In Ca(OH)₂ zitten 2 OH⁻-ionen.' },
  ijzer: { stof: 'ijzer(II)ionen', f: 'Fe²⁺', a: 5, b: 1, rx: '5 Fe²⁺ + MnO₄⁻ + 8 H⁺ → 5 Fe³⁺ + Mn²⁺ + 4 H₂O', buret: 'kaliumpermanganaatoplossing', deel: 'MnO₄⁻', cB: [.02], c: [.05, .12], M: 55.85, waarom: 'Eén MnO₄⁻ reageert met 5 Fe²⁺.' },
  jood: { stof: 'jood', f: 'I₂', a: 1, b: 2, rx: 'I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻', buret: 'natriumthiosulfaatoplossing', deel: 'S₂O₃²⁻', cB: [.1], c: [.03, .08], M: 253.8, waarom: 'Voor één I₂ zijn 2 S₂O₃²⁻ nodig.' },
  vitc: { stof: 'vitamine C', f: 'C₆H₈O₆', a: 1, b: 1, rx: 'C₆H₈O₆ + I₂ → C₆H₆O₆ + 2 H⁺ + 2 I⁻', buret: 'joodoplossing', deel: 'I₂', cB: [.1], M: 176.12, waarom: 'Eén molecuul vitamine C reageert met één I₂.' },
  ammonia: { stof: 'ammoniak', f: 'NH₃', a: 1, b: 1, rx: 'NH₃ + H⁺ → NH₄⁺', buret: 'zoutzuur', deel: 'H⁺', cB: [.2], M: 17.03, waarom: 'Eén NH₃ neemt 1 H⁺ op.' },
};
const VERH = ['zwavelzuur', 'soda', 'oxaalzuur', 'azijnzuur', 'citroenzuur', 'ijzer', 'kalkwater', 'jood'];
/* producten. soort: tablet (mg per tablet), poeder (massapercentage), fles (g/L en massapercentage, eerst verdund) */
const PRODUCTEN = [
  { soort: 'tablet', rx: 'ijzer', naam: 'een ijzertablet', mg: [60, 105] }, { soort: 'tablet', rx: 'vitc', naam: 'een vitamine C-tablet', mg: [250, 520] },
  { soort: 'poeder', rx: 'citroenzuur', naam: 'een ontkalker in poedervorm', pct: [70, 98], g: [.2, .3], cB: .1 }, { soort: 'poeder', rx: 'soda', naam: 'een waspoeder met soda', pct: [20, 45], g: [.5, .8], cB: .2 },
  { soort: 'fles', rx: 'azijnzuur', naam: 'tafelazijn', dicht: 1.01, pct: [4, 8], vt: 25, cB: .1 }, { soort: 'fles', rx: 'ammonia', naam: 'schoonmaakammonia', dicht: .98, pct: [4, 5.5], vt: 10, cB: .2 },
];
const SOORT = { mol: 'Rekenen met mol en molariteit', verh: 'Een andere molverhouding', gehalte: 'Het gehalte van een product' };
const veld = (id, label, eenheid, goed, hulp, uitleg, fouten = []) => ({ id, label, eenheid, goed, tekst: sig(goed), ok: x => rel(x, goed, .015), hulp, uitleg, fouten });
const DUIZEND = goed => [[x => rel(x, goed * 1000, .015), 'Je zit een factor 1000 te hoog. Kijk naar mL en L, of naar mg en g.'], [x => rel(x, goed / 1000, .015), 'Je zit een factor 1000 te laag. Kijk naar mL en L, of naar mg en g.']];

/* ---------- opgaven maken ---------- */
function maak(soort, i) { return soort === 'mol' ? maakMol(i) : soort === 'verh' ? maakVerh(i) : maakGehalte(i); }
function maakMol(i, vast) {
  const s = vast?.s || (i % 3 === 2 ? kies(STOFFEN.filter(x => x.k > 1)) : kies(STOFFEN)), V = vast?.V || kies([100, 250, 500]), c0 = vast?.c || tussen(.06, .5), type = vast?.type || ['maken', 'afwegen', 'ion'][i % 3];
  const m = vast?.m || rond(c0 * V / 1000 * s.M, 2), L = V / 1000, basis = { hv: true, soort: 'mol', type, stof: s, V };
  if (type === 'afwegen') { const c = rond(c0, 3) || .1, n = c * L; return { ...basis, c, vraag: 'Hoeveel gram moet je afwegen?', feiten: [`oplossing: <b>${V},0 mL</b> met <b>${nl(c, 3)} mol/L</b> ${s.naam}`, `molaire massa ${s.f}: <b>${nl(s.M)} g/mol</b>`],
    regels: [veld('hn', `hoeveelheid ${s.f}`, 'mol', n, 'concentratie × volume in L', `n = c × V. Reken ${V},0 mL eerst om naar ${nl(L, 4)} L.`, [...DUIZEND(n), [x => rel(x, c / L, .015), 'Vermenigvuldig de concentratie met het volume, niet delen.']]),
      veld('hm', `massa ${s.f}`, 'g', n * s.M, 'mol × molaire massa', `m = n × M. Vermenigvuldig met ${nl(s.M)} g/mol.`, [...DUIZEND(n * s.M), [x => rel(x, n / s.M, .015), 'Vermenigvuldig met de molaire massa. Je hebt gedeeld.'], [x => rel(x, c * s.M, .015), 'Dit is de massa voor 1 liter. Je hebt minder oplossing nodig.']])],
    som: `n = ${nl(c, 3)} × ${nl(L, 4)} = ${sig(n)} mol. m = ${sig(n)} × ${nl(s.M)} = <b>${sig(n * s.M)} g</b>.` }; }
  const n = m / s.M, c = n / L, ion = type === 'ion', r = [
    veld('hn', `hoeveelheid ${s.f}`, 'mol', n, 'massa : molaire massa', `n = m : M. Deel ${nl(m)} g door ${nl(s.M)} g/mol.`, [...DUIZEND(n), [x => rel(x, m * s.M, .015), 'Deel de massa door de molaire massa. Je hebt vermenigvuldigd.'], [x => rel(x, s.M / m, .015), 'Andersom: de massa delen door de molaire massa.']]),
    veld('hc', `molariteit ${s.f}`, 'mol/L', c, 'mol : volume in L', `c = n : V. Het volume is ${nl(L, 4)} L.`, [...DUIZEND(c), [x => rel(x, n * L, .015), 'Deel door het volume, niet vermenigvuldigen.'], [x => rel(x, m / L, .015), 'Dit is gram per liter. Deel eerst door de molaire massa.']])];
  if (ion) r.push(veld('hi', `concentratie ${s.ion}`, 'mol/L', c * s.k, `aantal ${s.ion} per ${s.f} × molariteit`, `In elke ${s.f} zitten ${s.k} ${s.ion}. Dus ${s.k} × de molariteit.`, [[x => rel(x, c, .015), `Let op: in elke ${s.f} zitten ${s.k} ${s.ion}.`], [x => rel(x, c / s.k, .015), `Er komen juist meer ionen: vermenigvuldig met ${s.k}.`]]));
  return { ...basis, m, vraag: ion ? `Bereken de concentratie van de ${s.ion}-ionen` : 'Bereken de molariteit van de oplossing', feiten: [`<b>${nl(m)} g</b> ${s.naam} (${s.f})`, `oplossen en aanvullen tot <b>${V},0 mL</b>`, `molaire massa: <b>${nl(s.M)} g/mol</b>`], regels: r,
    som: `n = ${nl(m)} / ${nl(s.M)} = ${sig(n)} mol. c = ${sig(n)} / ${nl(L, 4)} = <b>${sig(c)} mol/L</b>, dus ${sig(c)} M.${ion ? ` Per ${s.f} zijn er ${s.k} ${s.ion}: ${s.k} × ${sig(c)} = <b>${sig(c * s.k)} mol/L</b>.` : ''}` };
}
const verhouding = r => `${r.a} : ${r.b}`;
const factor = r => r.a === r.b ? 'even veel' : r.a > r.b ? `× ${r.a / r.b}` : `: ${r.b / r.a}`;
function deelRegels(r, cB, v, extra = '') { const nT = cB * v, nA = nT * r.a / r.b; return [
  veld('hn', `hoeveelheid ${r.deel}`, 'mmol', nT, 'concentratie × verbruik', `mol/L × mL geeft mmol: ${nl(cB, 3)} × ${nl(v)}.`, [[x => rel(x, nT / 1000, .015), 'Dit is in mol. mol/L × mL geeft <b>mmol</b>.'], [x => rel(x, v / cB, .015), 'Vermenigvuldigen, niet delen.']]),
  veld('ha', `hoeveelheid ${r.f}${extra}`, 'mmol', nA, `molverhouding ${r.f} : ${r.deel} = ${verhouding(r)}`, `${r.waarom} Kijk naar de getallen vóór de formules: ${r.f} : ${r.deel} = ${verhouding(r)}.`, r.a === r.b ? [] : [[x => rel(x, nT, .015), `Let op de verhouding. Het is niet 1 : 1, maar ${verhouding(r)}.`], [x => rel(x, nT * r.b / r.a, .015), `De verhouding is omgedraaid. ${r.waarom}`]])]; }
function maakVerh(i, vast) {
  const k = vast?.k || VERH[(i + (maakVerh.start ??= Math.random() * VERH.length | 0)) % VERH.length], r = REACTIES[k];
  let cB, vt, v, b; if (vast) ({ cB, vt, v, b } = vast); else do { cB = kies(r.cB); vt = kies([10, 20, 25]); v = rond(Math.round(tussen(...r.c) * vt * r.b / r.a / cB / .05) * .05, 2); b = rond(tussen(.1, 1.8), 2); } while (v < 8 || v > 40);
  const nT = cB * v, nA = nT * r.a / r.b, c = nA / vt;
  return { hv: true, soort: 'verh', r, cB, vt, v, b, vraag: `Bereken de concentratie van ${{ 'ijzer(II)ionen': 'de ijzer(II)ionen' }[r.stof] || 'het ' + r.stof}`, rx: r.rx,
    feiten: [`erlenmeyer: <b>${vt},00 mL</b> met ${r.stof}`, `buret: ${r.buret} <b>${nl(cB, 3)} mol/L</b>`, `beginstand <b>${nl(b)} mL</b>, eindstand <b>${nl(b + v)} mL</b>`],
    regels: [{ ...veld('hv', 'verbruik', 'mL', v, 'eindstand − beginstand', 'Verbruik = eindstand − beginstand.', [[x => rel(x, b + v, .001), 'Dat is de eindstand. Trek de beginstand er nog af.']]), tekst: nl(v), ok: x => Math.abs(x - v) < .016 }, ...deelRegels(r, cB, v),
      veld('hc', `concentratie ${r.f}`, 'mol/L', c, `mmol ${r.f} : mL in de erlenmeyer`, `Deel het aantal mmol ${r.f} door ${vt},00 mL.`, [[x => rel(x, nA * vt, .015), 'Delen door het volume, niet vermenigvuldigen.'], ...(r.a === r.b ? [] : [[x => rel(x, nT / vt, .015), `Je rekende met 1 : 1. De molverhouding is ${verhouding(r)}.`], [x => rel(x, nT * r.b / r.a / vt, .015), `De molverhouding is omgedraaid. ${r.waarom}`]]), [x => rel(x, nA / v, .01) && !rel(c, nA / v, .03), 'Je deelde door het verbruik. Deel door het volume in de erlenmeyer.']])],
    som: `${nl(cB, 3)} × ${nl(v)} = ${sig(nT)} mmol ${r.deel}. ${r.f} : ${r.deel} = ${verhouding(r)}, dus ${sig(nA)} mmol ${r.f}. ${sig(nA)} / ${vt},00 = <b>${sig(c)} mol/L</b>.` };
}
function maakGehalte(i, vast) {
  const type = ['tablet', 'poeder', 'fles'][i % 3], p = vast?.p || kies(PRODUCTEN.filter(x => x.soort === type)), r = REACTIES[p.rx], cB = p.cB || r.cB[0], M = r.M, rx = r.rx;
  const af = x => rond(Math.round(x / .05) * .05, 2), pct = p.pct && tussen(...p.pct), basis = { hv: true, soort: 'gehalte', p, r, cB, rx }, buret = v => `verbruik: <b>${nl(v)} mL</b> ${r.buret} van ${nl(cB, 3)} mol/L`;
  const massa = (nA, extra = '') => veld('hm', `massa ${r.f}${extra}`, 'mg', nA * M, 'mmol × molaire massa', `mmol × g/mol geeft mg. Vermenigvuldig met ${nl(M)}.`, [...DUIZEND(nA * M), [x => rel(x, nA / M, .015), 'Vermenigvuldigen met de molaire massa, niet delen.']]);
  if (p.soort === 'tablet') { const mg = tussen(...p.mg), v = af(mg / M * r.b / r.a / cB), nA = cB * v * r.a / r.b;
    return { ...basis, v, vraag: `Hoeveel mg ${r.f === 'Fe²⁺' ? 'ijzer' : r.stof} zit er in één tablet?`, feiten: [`${p.naam}, opgelost in water`, buret(v), `molaire massa ${r.f === 'Fe²⁺' ? 'Fe' : r.f}: <b>${nl(M)} g/mol</b>`], regels: [...deelRegels(r, cB, v), massa(nA)],
      som: `${nl(cB, 3)} × ${nl(v)} = ${sig(cB * v)} mmol ${r.deel}, dus ${sig(nA)} mmol ${r.f}. ${sig(nA)} × ${nl(M)} = <b>${sig(nA * M)} mg</b>.` }; }
  if (p.soort === 'poeder') { const g = rond(tussen(...p.g), 3), v = af(g * 1000 * pct / 100 / M * r.b / r.a / cB), nA = cB * v * r.a / r.b, mg = nA * M, pc = mg / 10 / g;
    return { ...basis, v, g, vraag: `Bereken het massapercentage ${r.stof}`, feiten: [`${p.naam}: <b>${nl(g, 3)} g</b>, opgelost in water`, buret(v), `molaire massa ${r.stof}: <b>${nl(M)} g/mol</b>`],
      regels: [...deelRegels(r, cB, v), { ...massa(nA), label: `massa ${r.stof}` }, veld('hp', 'massapercentage', '%', pc, `massa ${r.stof} : massa poeder × 100`, `Reken ${nl(g, 3)} g om naar ${nl(g * 1000, 0)} mg. Deel en doe × 100%.`, [...DUIZEND(pc), [x => rel(x, pc / 100, .015), 'Doe nog × 100 om er procenten van te maken.'], [x => rel(x, 1e4 / pc, .015), 'Andersom: de massa van de stof delen door de massa van het poeder.']])],
      som: `${nl(cB, 3)} × ${nl(v)} = ${sig(cB * v)} mmol ${r.deel}, dus ${sig(nA)} mmol ${r.f}. ${sig(nA)} × ${nl(M)} = ${sig(mg)} mg. ${sig(mg)} / ${nl(g * 1000, 0)} × 100% = <b>${sig(pc)}%</b>.` }; }
  const vt = p.vt, F = 10, v = af(pct / 100 * p.dicht * 1000 / M / F * vt * r.b / r.a / cB), nA = cB * v * r.a / r.b, c1 = nA / vt, c0 = c1 * F, gl = c0 * M, pc = gl / (p.dicht * 1000) * 100;
  return { ...basis, v, vt, F, vraag: `Bereken het massapercentage ${r.stof} in ${p.naam}`, feiten: [`<b>10,00 mL</b> ${p.naam} aangevuld tot <b>100,0 mL</b>`, `daarvan <b>${vt},00 mL</b> getitreerd`, buret(v), `molaire massa ${r.f}: <b>${nl(M)} g/mol</b>`, `dichtheid ${p.naam}: <b>${nl(p.dicht)} g/mL</b>`],
    regels: [...deelRegels(r, cB, v), veld('hc', 'concentratie verdund', 'mol/L', c1, `mmol : ${vt},00 mL`, `Deel door de ${vt},00 mL in de erlenmeyer.`), veld('h0', 'concentratie in de fles', 'mol/L', c0, 'verdunningsfactor × concentratie verdund', 'De verdunningsfactor is 100,0 / 10,00 = 10.', [[x => rel(x, c1 / F, .015), 'In de fles is de concentratie juist hoger. Vermenigvuldig met 10.'], [x => rel(x, c1, .015), 'Reken nog terug naar de fles: × 10.']]),
      veld('hg', 'gehalte', 'g/L', gl, 'mol/L × molaire massa', `Vermenigvuldig met ${nl(M)} g/mol.`, DUIZEND(gl)), veld('hp', 'massapercentage', '%', pc, 'gram per liter : massa van 1 liter × 100', `1 liter ${p.naam} weegt ${nl(p.dicht * 1000, 0)} g. Deel door die massa en doe × 100%.`, [[x => rel(x, pc / 100, .015), 'Doe nog × 100 om er procenten van te maken.'], ...DUIZEND(pc)])],
    som: `${sig(cB * v)} mmol ${r.deel}, dus ${sig(nA)} mmol ${r.f}. ${sig(nA)} / ${vt},00 = ${sig(c1)} mol/L, × 10 = ${sig(c0)} mol/L. ${sig(c0)} × ${nl(M)} = ${sig(gl)} g/L. ${sig(gl)} / ${nl(p.dicht * 1000, 0)} × 100% = <b>${sig(pc)}%</b>.` };
}

/* ---------- beelden ---------- */
const plat = t => t.replace(/<[^>]+>/g, '');
/* de molverhouding als bolletjes: links de stof, rechts wat er uit de buret bij hoort */
function verhoudingSVG(r) { const n = Math.max(r.a, r.b), H = n * 36 + 14, kol = (x, k, t, kleur) => Array.from({ length: k }, (_, i) => { const y = H / 2 + (i - (k - 1) / 2) * 36; return `<rect x="${x - 47}" y="${y - 15}" width="94" height="30" rx="15" fill="${kleur}" stroke="#1d211c" stroke-width="1.6"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#1d211c">${t}</text>`; }).join('');
  const lijn = Array.from({ length: n }, (_, i) => { const y = (k, j) => H / 2 + (j - (k - 1) / 2) * 36; return `<path d="M127 ${y(r.a, r.a === 1 ? 0 : i)}L213 ${y(r.b, r.b === 1 ? 0 : i)}" stroke="#1d211c" stroke-width="1.6" stroke-dasharray="4 4"/>`; }).join('');
  return `<svg viewBox="20 0 300 ${H}" class="hvverh" role="img" aria-label="${r.a} ${r.f} reageert met ${r.b} ${r.deel}">${lijn}${kol(80, r.a, r.f, '#f8dd8e')}${kol(260, r.b, r.deel, '#bfe0f5')}</svg>`; }
/* rekenschema: vakjes onder elkaar met de bewerking ertussen. tot = aantal vakjes dat al is ingevuld */
function schema(stappen, tot = 99) { return `<ol class="hvschema">${stappen.map(([naam, waarde, doe], i) => `<li class="${i < tot ? 'in' : ''}">${doe ? `<span class="hvdoe">${doe}</span>` : ''}<span class="hvvak"><span>${naam}</span><b>${i < tot ? waarde : '?'}</b></span></li>`).join('')}</ol>`; }
function schemaVan(q) { const start = q.soort === 'mol' ? (q.type === 'afwegen' ? ['gevraagde oplossing', `${nl(q.c, 3)} mol/L`] : ['afgewogen', `${nl(q.m)} g`]) : q.soort === 'verh' ? null : ['verbruik', `${nl(q.v)} mL`];
  return [...(start ? [start] : []), ...q.regels.map((x, i) => [x.label, `${x.tekst} ${x.eenheid}`, start || i ? x.hulp : ''])]; }
function beeld(q, hulp, klaar) { const eerste = q.soort === 'verh' ? 0 : 1;
  return `<div class="card hvkaart">${q.r ? `<div class="zlabel">Reactie</div><p class="hvrx">${q.rx}</p>` : ''}${q.r && (hulp !== 'none' || klaar) ? `<div class="zlabel">Molverhouding</div>${verhoudingSVG(q.r)}` : ''}
    ${hulp === 'full' || klaar ? `<div class="zlabel">Rekenschema</div>${schema(schemaVan(q), klaar ? 99 : eerste)}` : '<p class="small">Maak op papier zelf een rekenschema. Na het nakijken zie je het hier.</p>'}</div>`; }
/* maatkolf met een oplossing; kleur en aantal deeltjes volgen de concentratie */
function kolfSVG(s, n, V) { const c = n / (V / 1000), h = V <= 100 ? .55 : V <= 250 ? .7 : V <= 500 ? .85 : 1, KL = { 'CuSO₄': [40, 120, 220], 'KMnO₄': [130, 20, 130] }[s.f] || [150, 170, 190], sterk = 1 - Math.exp(-c * ((s.f === 'KMnO₄') ? 40 : 4));
  const vul = `rgb(${KL.map(k => Math.round(238 + (k - 238) * (KL[0] === 150 ? .15 : sterk))).join(',')})`, aantal = Math.min(80, Math.round(n * 200)); let g = 7, p = ''; const w = () => (g = (g * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < aantal; i++) { const a = w() * 6.283, d = Math.sqrt(w()) * 66; p += `<circle cx="${(Math.cos(a) * d).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="4" fill="#f0b414" stroke="#1d211c"/>`; }
  return `<svg viewBox="0 0 240 270" class="hvkolf" role="img" aria-label="Maatkolf van ${V} mL met ${sig(n || 0.0001)} mol ${s.f}"><g transform="translate(120 250) scale(${h})"><path d="M-12 -240V-150C-14 -140 -82 -120 -82 -70C-82 -30 -60 0 -40 0H40C60 0 82 -30 82 -70C82 -120 14 -140 12 -150V-240" fill="#fff"/><path d="M-12 -190V-150C-14 -140 -82 -120 -82 -70C-82 -30 -60 0 -40 0H40C60 0 82 -30 82 -70C82 -120 14 -140 12 -150V-190Z" fill="${vul}"/><g transform="translate(0 -68)">${p}</g><path d="M-12 -240V-150C-14 -140 -82 -120 -82 -70C-82 -30 -60 0 -40 0H40C60 0 82 -30 82 -70C82 -120 14 -140 12 -150V-240M-17 -240H17M-16 -190H16" fill="none" stroke="#1d211c" stroke-width="3"/></g></svg>`; }
const MAKEN = [STOFFEN[0], STOFFEN[1], STOFFEN[2], STOFFEN[6], { naam: 'kaliumpermanganaat', f: 'KMnO₄', atomen: { K: 1, Mn: 1, O: 4 }, M: 158.04, ion: 'MnO₄⁻', k: 1 }];
globalThis.TitreerHV = { MASSA, STOFFEN, REACTIES, VERH, PRODUCTEN, SOORT, MAKEN, maak, maakMol, maakVerh, maakGehalte, beeld, schema, schemaVan, verhoudingSVG, kolfSVG, sig, plat };
})();
