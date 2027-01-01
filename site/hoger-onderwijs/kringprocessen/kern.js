/* Kringprocessen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/thermodynamica.test.mjs.
   Druk in kPa, volume in L, dus p·V in J. Temperatuur in K. W is de arbeid die het gas verricht: ΔU = Q − W. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}];
export const vanaf = () => true;
const k = komma, min = x => komma(x).replace('-', '−');

/* ---------- natuurkunde ---------- */
export const R = 8.314462618;
export const gamma = f => (f + 2) / f;
/** Toestand van n mol ideaal gas: geef twee van p, V en T. */
export const toestand = (n, {p, V, T}) => ({n, p: p ?? n * R * T / V, V: V ?? n * R * T / p, T: T ?? p * V / n / R});
/** Eén proces vanaf toestand A. soort: isobaar, isochoor, isotherm of adiabaat; eind: {V} of {T} (isochoor alleen T).
    op(u) geeft de toestand onderweg, met de warmte Q en arbeid W tot dan toe. */
export function proces(soort, A, eind, f) {
  const {n} = A, g = gamma(f), Cv = f / 2 * R;
  const V2 = eind.V ?? (soort === 'isobaar' ? A.V * eind.T / A.T : soort === 'adiabaat' ? A.V * (A.T / eind.T) ** (1 / (g - 1)) : A.V);
  const naar = V => soort === 'isobaar' ? toestand(n, {p: A.p, V}) : soort === 'isotherm' ? toestand(n, {T: A.T, V}) : toestand(n, {p: A.p * (A.V / V) ** g, V});
  const op = u => {
    const S = soort === 'isochoor' ? toestand(n, {V: A.V, T: A.T + (eind.T - A.T) * u}) : naar(A.V + (V2 - A.V) * u), dU = n * Cv * (S.T - A.T);
    const W = soort === 'isochoor' ? 0 : soort === 'isobaar' ? A.p * (S.V - A.V) : soort === 'isotherm' ? n * R * A.T * Math.log(S.V / A.V) : -dU;
    return {...S, dU, W, Q: soort === 'adiabaat' ? 0 : dU + W};
  };
  return {soort, f, A, B: op(1), op, ...(({dU, W, Q}) => ({dU, W, Q}))(op(1))};
}
export const KRINGEN = {
  recht: {n: 'Rechthoek', f: 3}, carnot: {n: 'Carnot', f: 3}, stirling: {n: 'Stirling', f: 5}, otto: {n: 'Otto (benzinemotor)', f: 5}, diesel: {n: 'Diesel', f: 5}
};
/** Kringproces. recht: p1, p2, V1, V2; carnot en stirling: Th, Tk, r (volumeverhouding); otto: r, T3; diesel: r, rc. */
export function kring(type, o = {}) {
  const f = KRINGEN[type].f, L = [], n = o.n ?? 1, volg = (s, e) => { const P = proces(s, L.length ? L.at(-1).B : start, e, f); L.push(P); return P.B; };
  let start;
  if (type === 'recht') { start = toestand(n, {p: o.p1, V: o.V1}); volg('isochoor', {T: start.T * o.p2 / o.p1}); volg('isobaar', {V: o.V2}); volg('isochoor', {T: o.p1 * o.V2 / n / R}); volg('isobaar', {V: o.V1}); }
  if (type === 'carnot') { const V1 = o.V1 ?? 8, a = (o.Th / o.Tk) ** (f / 2); start = toestand(n, {T: o.Th, V: V1}); volg('isotherm', {V: V1 * o.r}); volg('adiabaat', {V: V1 * o.r * a}); volg('isotherm', {V: V1 * a}); volg('adiabaat', {V: V1}); }
  if (type === 'stirling') { const V1 = o.V1 ?? 10; start = toestand(n, {T: o.Th, V: V1}); volg('isotherm', {V: V1 * o.r}); volg('isochoor', {T: o.Tk}); volg('isotherm', {V: V1}); volg('isochoor', {T: o.Th}); }
  if (type === 'otto' || type === 'diesel') { start = toestand(n, {p: 100, T: o.T1 ?? 300}); const V1 = start.V, c = volg('adiabaat', {V: V1 / o.r}); if (type === 'otto') volg('isochoor', {T: o.T3}); else volg('isobaar', {V: c.V * o.rc}); volg('adiabaat', {V: V1}); volg('isochoor', {T: start.T}); }
  const Qin = L.reduce((s, P) => s + Math.max(0, P.Q), 0), Quit = L.reduce((s, P) => s - Math.min(0, P.Q), 0), W = L.reduce((s, P) => s + P.W, 0);
  const regen = type === 'stirling' ? L[3].Q : 0;   // een ideale regenerator geeft deze warmte terug
  return {type, f, L, Qin, Quit, W, eta: W / (Qin - regen), etaKaal: W / Qin, regen, Tmax: Math.max(...L.map(P => P.A.T)), Tmin: Math.min(...L.map(P => P.A.T)), pmax: Math.max(...L.map(P => P.A.p)), Vmax: Math.max(...L.map(P => P.A.V))};
}
export const carnot = (Th, Tk) => 1 - Tk / Th, otto = (r, f = 5) => 1 - r ** (1 - gamma(f));
export const diesel = (r, c, f = 5) => 1 - r ** (1 - gamma(f)) * (c ** gamma(f) - 1) / (gamma(f) * (c - 1));
export const copKoel = (Th, Tk) => Tk / (Th - Tk), copWarm = (Th, Tk) => Th / (Th - Tk);

/* ---------- opgaven ---------- */
export const LEVELS = [
  {id: 'arbeid', titel: 'Arbeid in het (p,V)-diagram', ex: 'W = ∫ p dV', desc: 'De oppervlakte onder de lijn is de arbeid.'},
  {id: 'wet', titel: 'De eerste hoofdwet', ex: 'ΔU = Q − W', desc: 'Reken met warmte, arbeid en inwendige energie.'},
  {id: 'adiabaat', titel: 'Isotherm of adiabaat?', ex: 'p·V^γ = constant', desc: 'Pers een gas snel of langzaam samen.'},
  {id: 'kring', titel: 'Een kringproces doorrekenen', ex: 'W_net = Q_in − Q_uit', desc: 'Tel warmte en arbeid op over een hele ronde.'},
  {id: 'motor', titel: 'Carnot, Otto en Diesel', ex: 'η = 1 − T_k/T_h', desc: 'Hoe goed kan een motor zijn?'},
  {id: 'koel', titel: 'Koelkast en warmtepomp', ex: 'COP = Q/W', desc: 'Draai het kringproces om.'}
];
export const levelsVoor = () => LEVELS;
const GASSEN = [['helium', 3], ['argon', 3], ['stikstof', 5], ['zuurstof', 5]];
const MAKERS = {
  arbeid(nv, r) {
    if (r() < .5) { const p = kies([100, 150, 200, 300], r), V1 = kies([2, 5, 10], r), d = kies([4, 6, 10, 15], r), op = r() < .6, a = op ? V1 : V1 + d, b = op ? V1 + d : V1, W = p * (b - a); return {tag: 'isobaar', prompt: `Een gas gaat bij een constante druk van ${p} kPa van ${a} L naar ${b} L.`, beeld: {scene: 'proces', soort: 'isobaar', n: 1, f: 3, p1: p, V1: a, V2: b, dicht: true}, samen: `W = p·ΔV = ${p}·(${b} − ${a}) = ${min(W)} J.`, stappen: [
      keuze('Is de arbeid die het gas verricht positief of negatief?', op ? 'positief' : 'negatief', [op ? 'negatief' : 'positief', 'nul'], r, {hint: 'Het gas verricht positieve arbeid als het uitzet.'}),
      getal('Bereken de arbeid die het gas verricht, in J. Let op het teken.', W, 'J', 'W = p·ΔV. Handig: 1 kPa·L is 1 J.', {dicht: false, klaar: true}, [[-W, 'Controleer het teken.'], [W / 1000, 'kPa keer L geeft J.']])]}; }
    const n = kies([.5, 1, 2], r), T = kies([300, 350, 400], r), V1 = kies([5, 8, 10], r), q = kies([2, 3, 4], r), W = n * R * T * Math.log(q);
    return {tag: 'isotherm', prompt: `${k(n)} mol ideaal gas zet uit van ${V1} L naar ${V1 * q} L. De temperatuur blijft ${T} K. R = 8,314 J/(mol·K).`, beeld: {scene: 'proces', soort: 'isotherm', n, f: 3, T1: T, V1, V2: V1 * q, dicht: true}, samen: `W = n·R·T·ln(V₂/V₁) = ${k(W)} J. Evenveel warmte moet erin.`, stappen: [
      keuze('Waarom mag je niet W = p·ΔV gebruiken met de begindruk?', 'De druk daalt tijdens het uitzetten.', ['Het gas verricht geen arbeid.', 'De temperatuur daalt.'], r, {hint: 'Bij constante T geldt p = n·R·T/V.'}),
      getal('Bereken de arbeid die het gas verricht, in J.', W, 'J', 'W = ∫ n·R·T/V dV = n·R·T·ln(V₂/V₁)', {dicht: false, klaar: true}, [[n * R * T * Math.log10(q), 'Gebruik ln, niet log.'], [n * R * T * (q - 1), 'De druk is niet constant. Gebruik de integraal.']])]};
  },
  wet(nv, r) {
    const [naam, f] = kies(GASSEN, r), n = kies([1, 2, 3], r), T1 = kies([280, 300, 320], r), dT = kies([20, 50, 80, 100], r), iso = r() < .5, dU = n * f / 2 * R * dT, W = iso ? 0 : n * R * dT, Q = dU + W;
    if (r() < .35) { const q = kies([400, 600, 900, 1200], r), w = kies([-500, -300, 250, 350], r), u = q - w; return {tag: 'energiebalans', prompt: `Een gas neemt ${q} J warmte op. ${w > 0 ? `Het gas verricht ${w} J arbeid op de omgeving.` : `Tegelijk verricht de omgeving ${-w} J arbeid op het gas.`}`, beeld: {scene: 'balans', Q: q, W: w, dicht: true}, samen: `ΔU = Q − W = ${q} − ${w < 0 ? `(−${-w})` : w} = ${min(u)} J.`, stappen: [
      getal('Hoe groot is W, de arbeid die het gas verricht, in J? Let op het teken.', w, 'J', 'Werkt de omgeving op het gas, dan is W negatief.', {}, [[-w, 'W is de arbeid die het gas zelf verricht.']]),
      getal('Bereken de verandering van de inwendige energie in J.', u, 'J', 'ΔU = Q − W', {dicht: false, klaar: true}, [[q + w, 'Trek W af van Q.']])]}; }
    return {tag: iso ? 'constant volume' : 'constante druk', prompt: `Je verwarmt ${n} mol ${naam} bij ${iso ? 'constant volume' : 'constante druk'} van ${T1} K tot ${T1 + dT} K. C_V = ${f === 3 ? '³⁄₂' : '⁵⁄₂'}·R en R = 8,314 J/(mol·K).`, beeld: {scene: 'proces', soort: iso ? 'isochoor' : 'isobaar', n, f, p1: 100, T1, T2: T1 + dT, dicht: true}, samen: `ΔU = ${k(dU)} J, W = ${k(W)} J en Q = ${k(Q)} J.`, stappen: [
      getal('Bereken de verandering van de inwendige energie in J.', dU, 'J', 'ΔU = n·C_V·ΔT. Dat geldt bij een ideaal gas voor elk proces.', {}, [[dU * (f + 2) / f, 'Gebruik C_V, ook bij constante druk.']]),
      iso ? keuze('Hoeveel arbeid verricht het gas?', '0 J', [`${k(n * R * dT)} J`, `${k(dU)} J`], r, {hint: 'Het volume verandert niet.'}) : getal('Hoeveel arbeid verricht het gas, in J?', W, 'J', 'W = p·ΔV = n·R·ΔT', {}, [[dU, 'Dat is ΔU.']]),
      getal('Hoeveel warmte is er nodig, in J?', Q, 'J', 'Q = ΔU + W', {dicht: false, klaar: true}, [[dU - W, 'Q = ΔU + W']])]};
  },
  adiabaat(nv, r) {
    const [naam, f] = kies(GASSEN, r), g = gamma(f), q = kies([2, 3, 5, 8, 10], r), T1 = kies([290, 300, 320], r), V1 = 20, T2 = T1 * q ** (g - 1), p2 = 100 * q ** g;
    return {tag: 'snel samenpersen', prompt: `Je perst ${naam} (γ = ${k(g)}) snel samen tot 1/${q} van het volume. Er is geen tijd voor warmteoverdracht. Eerst was het gas ${T1} K en 100 kPa. Het proces is omkeerbaar.`, beeld: {scene: 'proces', soort: 'adiabaat', n: 100 * V1 / R / T1, f, p1: 100, V1, V2: V1 / q, dicht: true}, samen: `T₂ = ${T1}·${q}^${k(g - 1)} = ${k(T2)} K. p₂ = 100·${q}^${k(g)} = ${k(p2)} kPa.`, stappen: [
      keuze('Waarom wordt het gas warmer?', 'De arbeid op het gas wordt inwendige energie.', ['Er stroomt warmte naar het gas.', 'De moleculen wrijven langs elkaar.'], r, {hint: 'Q = 0, dus ΔU = −W. En W is negatief.'}),
      getal('Bereken de eindtemperatuur in K.', T2, 'K', 'T·V^(γ−1) is constant.', {}, [[T1 * q ** g, 'De macht is γ − 1.'], [T1 * q, 'Gebruik de macht γ − 1.']]),
      getal('Bereken de einddruk in kPa.', p2, 'kPa', 'p·V^γ is constant.', {dicht: false, klaar: true, isotherm: true}, [[100 * q, 'Dat is de druk bij een isotherm proces.'], [100 * q ** (g - 1), 'De macht is γ.']], {tol: .03})]};
  },
  kring(nv, r) {
    const p1 = kies([100, 150, 200], r), q = kies([2, 3], r), V1 = kies([5, 10], r), w = kies([2, 3], r), p2 = p1 * q, V2 = V1 * w, K = kring('recht', {p1, p2, V1, V2}), heen = K.L[1].W, terug = -K.L[3].W;
    return {tag: 'rechthoek', prompt: `1 mol van een eenatomig ideaal gas loopt de rechthoek rond met de klok mee. De druk wisselt tussen ${p1} en ${p2} kPa, het volume tussen ${V1} en ${V2} L. Er gaat per ronde ${k(K.Qin / 1000)} kJ warmte in.`, beeld: {scene: 'kring', type: 'recht', p1, p2, V1, V2, dicht: true}, samen: `W_net = ${k(heen)} − ${k(terug)} = ${k(K.W)} J. η = ${k(100 * K.eta)} %.`, stappen: [
      getal('Hoeveel arbeid verricht het gas op het bovenste stuk, in J?', heen, 'J', 'W = p₂·(V₂ − V₁). kPa keer L is J.', {}, [[terug, 'Dat is het onderste stuk.']]),
      getal('Hoe groot is de netto-arbeid per ronde, in J?', K.W, 'J', 'De netto-arbeid is de oppervlakte binnen de kring.', {dicht: false}, [[heen, 'Trek de arbeid van het onderste stuk eraf.'], [heen + terug, 'Op het onderste stuk is de arbeid negatief.']]),
      keuze('Hoe groot is ΔU over één hele ronde?', '0 J', [`${k(K.W)} J`, `${k(K.Qin)} J`], r, {hint: 'Het gas is weer terug in dezelfde toestand.'}),
      getal('Bereken het rendement in %.', 100 * K.eta, '%', 'η = W_net/Q_in', {klaar: true}, [[100 - 100 * K.eta, 'Dat is het deel dat als restwarmte verdwijnt.']], {tol: .03})]};
  },
  motor(nv, r) {
    const x = r();
    if (x < .4) { const Th = kies([500, 600, 800, 900], r), Tk = kies([280, 300, 320], r), Q = kies([50, 100, 200], r), e = carnot(Th, Tk), W = e * Q; return {tag: 'Carnot', prompt: `Een motor werkt tussen ${Th} K en ${Tk} K. Hij neemt per seconde ${Q} kJ warmte op.`, beeld: {scene: 'energie', soort: 'motor', Th, Tk, Q, W, dicht: true}, samen: `η_max = 1 − ${Tk}/${Th} = ${k(100 * e)} %. De motor levert hoogstens ${k(W)} kW.`, stappen: [
      getal('Bereken het hoogst haalbare rendement in %.', 100 * e, '%', 'η = 1 − T_k/T_h', {}, [[100 * Tk / Th, 'Trek dit nog af van 100 %.'], [100 * (Th / Tk - 1), 'Deel door de hoge temperatuur.']]),
      getal('Hoeveel vermogen levert de motor dan, in kW?', W, 'kW', 'P = η·Q per seconde', {dicht: false, klaar: true}, [[Q - W, 'Dat is de restwarmte.']])]}; }
    if (x < .7) { const q = kies([8, 9, 10, 11, 12], r), e = otto(q); return {tag: 'Otto', prompt: `Een ideale benzinemotor heeft een compressieverhouding van ${q}. Voor lucht is γ = 1,40. De lucht is bij het begin van de compressie 300 K.`, beeld: {scene: 'kring', type: 'otto', r: q, T3: 2200, dicht: true}, samen: `η = 1 − ${q}^(−0,40) = ${k(100 * e)} %. Na de compressie is T₂ = ${k(300 * q ** .4)} K.`, stappen: [
      getal('Bereken het ideale rendement in %.', 100 * e, '%', 'η = 1 − r^(1−γ)', {}, [[100 - 100 * e, 'Trek dit af van 100 %.']]),
      getal('Hoe warm is het mengsel na de compressie, in K?', 300 * q ** .4, 'K', 'De compressie is adiabatisch: T₂ = T₁·r^(γ−1)', {dicht: false, klaar: true}, [[300 * q ** 1.4, 'De macht is γ − 1.']]),
      keuze('Waarom kun je de compressieverhouding niet zomaar op 20 zetten?', 'Het benzinemengsel ontsteekt dan uit zichzelf: de motor klopt.', ['Het rendement wordt dan lager.', 'De lucht wordt dan vloeibaar.'], r, {hint: 'Kijk naar de temperatuur na de compressie.'})]}; }
    const q = kies([16, 18, 20, 22], r), c = kies([1.8, 2, 2.5, 3], r), e = diesel(q, c), T2 = 300 * q ** .4; return {tag: 'Diesel', prompt: `Een ideale dieselmotor heeft compressieverhouding ${q}. Tijdens de verbranding wordt het volume bij constante druk ${k(c)} keer zo groot. Voor lucht is γ = 1,40 en T₁ = 300 K.`, beeld: {scene: 'kring', type: 'diesel', r: q, rc: c, dicht: true}, samen: `T₂ = ${k(T2)} K, T₃ = ${k(T2 * c)} K en η = ${k(100 * e)} %.`, stappen: [
      getal('Bereken de temperatuur na de compressie, in K.', T2, 'K', 'T₂ = T₁·r^(γ−1)', {}, [[300 * q ** 1.4, 'De macht is γ − 1.']]),
      getal('Bereken de temperatuur na de verbranding, in K.', T2 * c, 'K', 'De druk is constant, dus T is evenredig met V.', {dicht: false}, [[T2 * c ** .4, 'Dit stuk is isobaar, niet adiabatisch.']]),
      keuze('Waarom heeft een dieselmotor geen bougie nodig?', 'De samengeperste lucht is heet genoeg om de brandstof te ontsteken.', ['Diesel brandt zonder zuurstof.', 'De druk is lager dan in een benzinemotor.'], r, {hint: 'Vergelijk T₂ met de ontstekingstemperatuur van diesel, ongeveer 500 K.', toon: {klaar: true}})]};
  },
  koel(nv, r) {
    const warm = r() < .5, [Tk, Th] = warm ? kies([[273, 308], [280, 308], [268, 318], [283, 323]], r) : kies([[278, 298], [255, 298], [277, 303], [250, 300]], r), W = kies([.5, 1, 2], r), c = warm ? copWarm(Th, Tk) : copKoel(Th, Tk), Q = c * W;
    return {tag: warm ? 'warmtepomp' : 'koelkast', prompt: warm ? `Een ideale warmtepomp haalt warmte uit een bron van ${Tk} K en levert die aan de verwarming van ${Th} K. De compressor verricht per seconde ${k(W)} kJ arbeid.` : `Een ideale koelinstallatie houdt een ruimte op ${Tk} K. De omgeving is ${Th} K. De compressor verricht per seconde ${k(W)} kJ arbeid.`, beeld: {scene: 'energie', soort: 'koel', Th, Tk, Q: copWarm(Th, Tk) * W, W, dicht: true}, samen: `COP = ${k(c)}. Per seconde gaat er ${k(copKoel(Th, Tk) * W)} kJ uit de koude kant en ${k(copWarm(Th, Tk) * W)} kJ naar de warme kant.`, stappen: [
      getal(`Bereken de hoogst haalbare COP voor ${warm ? 'verwarmen' : 'koelen'}.`, c, '', warm ? 'COP = Q_h/W = T_h/(T_h − T_k)' : 'COP = Q_k/W = T_k/(T_h − T_k)', {}, [[warm ? c - 1 : c + 1, warm ? 'Dat is de COP voor koelen.' : 'Dat is de COP voor verwarmen.'], [1 / c, 'Draai de breuk om.']]),
      getal(warm ? 'Hoeveel warmte krijgt de verwarming per seconde, in kJ?' : 'Hoeveel warmte gaat er per seconde uit de koude ruimte, in kJ?', Q, 'kJ', 'Q = COP·W', {}, [[W / c, 'Vermenigvuldig met de COP.']]),
      getal(warm ? 'Hoeveel warmte komt er per seconde uit de bron, in kJ?' : 'Hoeveel warmte gaat er per seconde naar de omgeving, in kJ?', warm ? Q - W : Q + W, 'kJ', 'Q_h = Q_k + W', {dicht: false, klaar: true}, [[warm ? Q + W : Q - W, 'De warme kant krijgt alles: Q_h = Q_k + W.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
