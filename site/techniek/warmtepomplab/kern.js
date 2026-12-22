/* Warmtepomp en koelkast – rekenkern (geen DOM). Getest in bronnen/tests/warmtepomplab.test.mjs.
 *
 * Eén koelkringloop (compressor, condensor, expansieventiel, verdamper) in drie toestellen.
 * Model: de verdamper is 6 K kouder dan de koude kant, de condensor 6 K warmer dan de warme kant.
 * De COP is de ideale (Carnot-)waarde tussen die twee temperaturen: het hoogst haalbare.
 * Drukken: verzadigd propaan (R290), afgeronde waarden uit de dampspanningstabel.
 */

export const kelvin = c => c + 273;
export const DT = 6;                       // temperatuurverschil in de warmtewisselaars (K, model)

export const TOESTELLEN = [
  {id: 'warmtepomp', naam: 'Warmtepomp in een huis', kort: 'warmtepomp', nuttig: 'warm',
   koud: {naam: 'buitenlucht', de: 'de buitenlucht', min: -10, max: 15, std: 5}, warm: {naam: 'vloerverwarming', de: 'het huis', min: 30, max: 55, std: 35},
   W: 1.5, wat: 'verwarmt het huis met warmte uit de buitenlucht'},
  {id: 'koelkast', naam: 'Koelkast', kort: 'koelkast', nuttig: 'koud',
   koud: {naam: 'binnen in de koelkast', de: 'de koelkast', min: 2, max: 10, std: 4}, warm: {naam: 'keuken', de: 'de keuken', min: 15, max: 30, std: 20},
   W: 0.08, wat: 'haalt warmte uit de koelkast en geeft die af aan de keuken'},
  {id: 'airco', naam: 'Airco', kort: 'airco', nuttig: 'koud',
   koud: {naam: 'kamer', de: 'de kamer', min: 18, max: 27, std: 22}, warm: {naam: 'buitenlucht', de: 'de buitenlucht', min: 25, max: 40, std: 32},
   W: 0.8, wat: 'haalt warmte uit de kamer en geeft die af aan de buitenlucht'},
];
export const toestel = id => TOESTELLEN.find(t => t.id === id) || TOESTELLEN[0];

/** Temperatuur (°C) in de verdamper en de condensor. */
export const tVerdamper = tKoud => tKoud - DT;
export const tCondensor = tWarm => tWarm + DT;
/** Hoogst haalbare COP voor verwarmen en voor koelen tussen twee temperaturen (°C). */
export const copWarmMax = (tW, tK) => kelvin(tW) / (kelvin(tW) - kelvin(tK));
export const copKoudMax = (tW, tK) => kelvin(tK) / (kelvin(tW) - kelvin(tK));
/** COP van het toestel in het model (met de temperatuurverschillen in de warmtewisselaars). */
export function cop(t, tKoud, tWarm) {
  const c = tCondensor(tWarm), v = tVerdamper(tKoud);
  return t.nuttig === 'warm' ? copWarmMax(c, v) : copKoudMax(c, v);
}
/** Energiestroom (kW) bij een elektrisch vermogen W: Q_warm = W + Q_koud. */
export function energie(t, tKoud, tWarm, W = t.W) {
  const c = tCondensor(tWarm), v = tVerdamper(tKoud), cw = copWarmMax(c, v);
  const Qw = cw * W;
  return {W, Qwarm: Qw, Qkoud: Qw - W, cop: t.nuttig === 'warm' ? cw : cw - 1};
}

/* Verzadigd propaan (R290): temperatuur (°C) en druk (bar, absoluut), afgerond. */
export const R290 = [[-30, 1.68], [-20, 2.44], [-10, 3.45], [0, 4.74], [10, 6.36], [20, 8.36], [30, 10.79], [40, 13.69], [50, 17.13], [60, 21.17], [70, 25.9]];
export function druk(tC) {
  const T = R290;
  if (tC <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (tC <= T[i][0]) { const f = (tC - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] * Math.pow(T[i][1] / T[i - 1][1], f); }
  return T.at(-1)[1];
}

/* ---------- de vier onderdelen van de kringloop ---------- */
export const DELEN = ['verdamper', 'compressor', 'condensor', 'expansieventiel'];
export const ONDERDELEN = {
  verdamper: {naam: 'verdamper', wat: 'Hier verdampt het koudemiddel. Dat kost warmte: die haalt het uit de koude kant.',
    voor: 'koude vloeistof met een beetje damp', na: 'koude damp', druk: 'laag', warmte: 'neemt warmte op'},
  compressor: {naam: 'compressor', wat: 'Perst de damp samen. Daardoor stijgen de druk en de temperatuur. Kost elektrische energie.',
    voor: 'koude damp', na: 'hete damp', druk: 'van laag naar hoog', warmte: 'krijgt arbeid (elektrische energie)'},
  condensor: {naam: 'condensor', wat: 'Hier condenseert de hete damp tot vloeistof. Daarbij komt warmte vrij voor de warme kant.',
    voor: 'hete damp', na: 'warme vloeistof', druk: 'hoog', warmte: 'geeft warmte af'},
  expansieventiel: {naam: 'expansieventiel', wat: 'Een nauwe opening. De druk valt weg, een deel verdampt en het koudemiddel wordt heel koud.',
    voor: 'warme vloeistof', na: 'koude vloeistof met een beetje damp', druk: 'van hoog naar laag', warmte: 'geen warmte in of uit'},
};
export const GEBEURT = {
  verdamper: 'vloeistof verdampt en neemt warmte op',
  compressor: 'damp wordt samengeperst: druk en temperatuur stijgen',
  condensor: 'damp condenseert en geeft warmte af',
  expansieventiel: 'de druk valt weg: het koudemiddel wordt koud',
};

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'compressor · verdamper'},
  {id: 2, titel: 'Wat gebeurt er?', zin: 'Wat gebeurt er met het koudemiddel in elk onderdeel?', ex: 'verdampen · druk omhoog'},
  {id: 3, titel: 'Energiebalans', zin: 'Q_warm = W + Q_koud', ex: 'Q_warm = 4,5 kW'},
  {id: 4, titel: 'COP', zin: 'Hoeveel warmte of kou per kJ elektrische energie?', ex: 'COP = Q_warm : W'},
  {id: 5, titel: 'Kelvin en de hoogste COP', zin: 'Hoe kleiner het temperatuurverschil, hoe hoger de COP.', ex: 'COP_max = T_w : (T_w − T_k)'},
  {id: 6, titel: 'Energie en kosten', zin: 'Rekenen met kWh, COP en de prijs van stroom.', ex: 'E = P · t'},
  {id: 7, titel: 'Begrijpen', zin: 'Waarom werkt het zo?', ex: 'deur open · lage aanvoer'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];
const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
const tussen = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

function vraagOnderdeel(rnd) {
  const t = kies(rnd, TOESTELLEN), d = kies(rnd, DELEN);
  return {niveau: 1, tag: t.kort, vraag: `Dit is de kringloop van een ${t.naam.toLowerCase().replace('warmtepomp in een huis', 'warmtepomp')}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {toestel: t.id, markeer: d, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', ONDERDELEN[d].naam, DELEN.filter(x => x !== d).map(x => ONDERDELEN[x].naam), {hint: 'Volg de pijlen. Na de verdamper komt de compressor, dan de condensor en dan het expansieventiel.'})],
    uitleg: `De ${ONDERDELEN[d].naam}: ${ONDERDELEN[d].wat}`, kort: ONDERDELEN[d].naam};
}
function vraagGebeurt(rnd) {
  const d = kies(rnd, DELEN), t = kies(rnd, TOESTELLEN), O = ONDERDELEN[d], soort = kies(rnd, ['wat', 'wat', 'druk', 'fase']);
  const beeld = {toestel: t.id, markeer: d, voorAntwoord: true};
  if (soort === 'druk') return {niveau: 2, tag: 'druk', vraag: `Kijk naar de ${O.naam} (gemarkeerd).`, groot: 'Wat gebeurt er met de druk?', beeld,
    stappen: [keuze(rnd, 'De druk is hier…', O.druk, ['laag', 'hoog', 'van laag naar hoog', 'van hoog naar laag'].filter(x => x !== O.druk), {hint: 'De compressor maakt de druk hoog, het expansieventiel maakt hem laag.'})],
    uitleg: `In de ${O.naam} is de druk ${O.druk}. ${O.wat}`, kort: `${O.naam}: druk ${O.druk}`};
  if (soort === 'fase') {
    const fout = [...new Set(DELEN.map(x => ONDERDELEN[x].na).filter(x => x !== O.na))];
    return {niveau: 2, tag: 'vloeistof of damp', vraag: `Het koudemiddel komt de ${O.naam} binnen als ${O.voor}.`, groot: 'Hoe gaat het eruit?', beeld,
      stappen: [keuze(rnd, 'Het koudemiddel gaat eruit als…', O.na, fout, {hint: 'Verdampen: vloeistof wordt damp. Condenseren: damp wordt vloeistof.'})],
      uitleg: `${O.voor[0].toUpperCase() + O.voor.slice(1)} wordt ${O.na}. ${O.wat}`, kort: `${O.naam}: ${O.na}`};
  }
  return {niveau: 2, tag: 'wat gebeurt er?', vraag: `Kijk naar de ${O.naam} (gemarkeerd).`, groot: 'Wat gebeurt er met het koudemiddel?', beeld,
    stappen: [
      keuze(rnd, 'Neemt het koudemiddel hier warmte op of geeft het warmte af?', O.warmte, [...new Set(DELEN.map(x => ONDERDELEN[x].warmte))].filter(x => x !== O.warmte), {tussen: true, hint: 'Verdampen kost warmte. Condenseren levert warmte.'}),
      keuze(rnd, 'Wat gebeurt er?', GEBEURT[d], DELEN.filter(x => x !== d).map(x => GEBEURT[x]), {hint: 'Volg de kringloop: verdamper → compressor → condensor → expansieventiel.'})],
    uitleg: `${O.naam[0].toUpperCase() + O.naam.slice(1)}: ${GEBEURT[d]}.`, kort: `${O.naam}: ${GEBEURT[d]}`};
}
const SITU = [
  {t: 'warmtepomp', wie: 'Een warmtepomp', W: [1, 1.2, 1.5, 2, 2.5], cop: [3, 3.5, 4, 4.5, 5]},
  {t: 'koelkast', wie: 'Een koelkast', W: [0.06, 0.08, 0.1, 0.12], cop: [1.5, 2, 2.5, 3]},
  {t: 'airco', wie: 'Een airco', W: [0.6, 0.8, 1, 1.2], cop: [2.5, 3, 3.5, 4]},
];
function situ(rnd) {
  const s = kies(rnd, SITU), t = toestel(s.t), W = kies(rnd, s.W), c = kies(rnd, s.cop);
  const nuttig = t.nuttig === 'warm' ? c * W : c * W;          // Q_nuttig = COP · W
  const Qw = t.nuttig === 'warm' ? nuttig : nuttig + W, Qk = Qw - W;
  return {s, t, W, cop: c, Qw, Qk};
}
const kW = x => `${komma(x, 2)} kW`;
function vraagBalans(rnd) {
  const {s, t, W, Qw, Qk} = situ(rnd), soort = kies(rnd, ['warm', 'koud', 'W']);
  const beeld = {toestel: t.id, naEnergie: true, waarden: {W, Qwarm: Qw, Qkoud: Qk}};
  if (soort === 'warm') return {niveau: 3, tag: 'afgegeven warmte', vraag: `${s.wie} haalt ${kW(Qk)} warmte uit ${t.koud.de}. De compressor gebruikt ${kW(W)}.`, groot: `Hoeveel warmte gaat er naar ${t.warm.de}?`, beeld,
    stappen: [keuze(rnd, 'Welke regel gebruik je?', 'Q_warm = W + Q_koud', ['Q_warm = Q_koud − W', 'W = Q_warm + Q_koud'], {tussen: true, hint: 'Alle energie die erin gaat, komt er aan de warme kant weer uit.'}),
      getal('Afgegeven warmte Q_warm', Qw, {eenheid: 'kW', hint: `${komma(W, 2)} + ${komma(Qk, 2)}`})],
    uitleg: `Q_warm = W + Q_koud = ${komma(W, 2)} + ${komma(Qk, 2)} = ${komma(Qw, 2)} kW.`, kort: `Q_warm = ${kW(Qw)}`};
  if (soort === 'koud') return {niveau: 3, tag: 'opgenomen warmte', vraag: `${s.wie} geeft ${kW(Qw)} warmte af aan ${t.warm.de}. De compressor gebruikt ${kW(W)}.`, groot: `Hoeveel warmte haalt hij uit ${t.koud.de}?`, beeld,
    stappen: [getal('Opgenomen warmte Q_koud', Qk, {eenheid: 'kW', hint: 'Q_koud = Q_warm − W'})],
    uitleg: `Q_koud = ${komma(Qw, 2)} − ${komma(W, 2)} = ${komma(Qk, 2)} kW.`, kort: `Q_koud = ${kW(Qk)}`};
  return {niveau: 3, tag: 'vermogen compressor', vraag: `${s.wie} haalt ${kW(Qk)} uit ${t.koud.de} en geeft ${kW(Qw)} af aan ${t.warm.de}.`, groot: 'Hoeveel vermogen gebruikt de compressor?', beeld,
    stappen: [getal('Vermogen W', W, {eenheid: 'kW', hint: 'W = Q_warm − Q_koud'})],
    uitleg: `W = ${komma(Qw, 2)} − ${komma(Qk, 2)} = ${komma(W, 2)} kW.`, kort: `W = ${kW(W)}`};
}
function vraagCop(rnd) {
  const {s, t, W, cop: c, Qw, Qk} = situ(rnd), soort = kies(rnd, ['cop', 'cop', 'Q', 'omrekenen']);
  const beeld = {toestel: t.id, naEnergie: true, waarden: {W, Qwarm: Qw, Qkoud: Qk}}, warm = t.nuttig === 'warm', Qn = warm ? Qw : Qk;
  const formule = warm ? 'COP = Q_warm : W' : 'COP = Q_koud : W';
  if (soort === 'cop') return {niveau: 4, tag: warm ? 'COP verwarmen' : 'COP koelen', vraag: `${s.wie} gebruikt ${kW(W)}. Hij ${warm ? `geeft ${kW(Qw)} warmte af aan het huis` : `haalt ${kW(Qk)} warmte uit ${t.koud.de}`}.`, groot: 'Bereken de COP.', beeld,
    stappen: [keuze(rnd, 'Welke warmte is hier nuttig?', warm ? 'de warmte die naar het huis gaat (Q_warm)' : `de warmte uit ${t.koud.de} (Q_koud)`, [warm ? 'de warmte uit de buitenlucht (Q_koud)' : `de warmte naar ${t.warm.de} (Q_warm)`], {tussen: true, hint: `Een ${t.kort} is bedoeld om te ${warm ? 'verwarmen' : 'koelen'}.`}),
      getal('COP', c, {hint: formule})],
    uitleg: `${formule} = ${komma(Qn, 2)} : ${komma(W, 2)} = ${komma(c)}. Per kJ elektrische energie ${warm ? 'krijg je' : 'haal je'} ${komma(c)} kJ warmte.`, kort: `COP = ${komma(c)}`};
  if (soort === 'Q') return {niveau: 4, tag: 'warmte uit COP', vraag: `${s.wie} heeft een COP van ${komma(c)}. De compressor gebruikt ${kW(W)}.`, groot: warm ? 'Hoeveel warmte krijgt het huis?' : `Hoeveel warmte haalt hij uit ${t.koud.de}?`, beeld,
    stappen: [getal(warm ? 'Q_warm' : 'Q_koud', Qn, {eenheid: 'kW', hint: `${warm ? 'Q_warm' : 'Q_koud'} = COP × W`})],
    uitleg: `${komma(c)} × ${komma(W, 2)} = ${komma(Qn, 2)} kW.`, kort: `${warm ? 'Q_warm' : 'Q_koud'} = ${kW(Qn)}`};
  const cw = kies(rnd, [3, 3.5, 4, 4.5, 5]);
  return {niveau: 4, tag: 'verwarmen en koelen', vraag: `Een warmtepomp heeft bij het verwarmen een COP van ${komma(cw)}.`, groot: 'Wat is de COP als je hetzelfde toestel gebruikt om te koelen?',
    beeld: {toestel: 'warmtepomp', naEnergie: true, waarden: {W: 1, Qwarm: cw, Qkoud: cw - 1}},
    stappen: [keuze(rnd, 'Hoe hangen Q_warm en Q_koud samen?', 'Q_warm = Q_koud + W', ['Q_warm = Q_koud', 'Q_koud = Q_warm + W'], {tussen: true, hint: 'Energiebalans.'}),
      getal('COP koelen', cw - 1, {hint: 'Deel de energiebalans door W: COP_warm = COP_koud + 1.'})],
    uitleg: `Q_warm = Q_koud + W. Deel door W: COP_warm = COP_koud + 1. Dus COP_koud = ${komma(cw)} − 1 = ${komma(cw - 1)}.`, kort: `COP koelen = ${komma(cw - 1)}`};
}
const PAAR = [
  {t: 'warmtepomp', k: 5, w: 35, z: 'Buiten is het 5 °C. Het water voor de vloerverwarming is 35 °C.'},
  {t: 'warmtepomp', k: -5, w: 35, z: 'Buiten vriest het: −5 °C. Het water voor de vloerverwarming is 35 °C.'},
  {t: 'warmtepomp', k: 5, w: 55, z: 'Buiten is het 5 °C. Het water voor de radiatoren is 55 °C.'},
  {t: 'warmtepomp', k: 10, w: 30, z: 'Buiten is het 10 °C. Het water voor de vloerverwarming is 30 °C.'},
  {t: 'koelkast', k: -3, w: 27, z: 'In de verdamper van een koelkast is het −3 °C. De condensor achterop is 27 °C.'},
  {t: 'airco', k: 15, w: 40, z: 'In de verdamper van een airco is het 15 °C. De condensor buiten is 40 °C.'},
];
function vraagCarnot(rnd) {
  const p = kies(rnd, PAAR), t = toestel(p.t), Tw = kelvin(p.w), Tk = kelvin(p.k), warm = t.nuttig === 'warm';
  const c = warm ? Tw / (Tw - Tk) : Tk / (Tw - Tk);
  return {niveau: 5, tag: warm ? 'hoogste COP verwarmen' : 'hoogste COP koelen', vraag: p.z, groot: 'Wat is de hoogst haalbare COP?',
    beeld: {toestel: t.id, naCop: true},
    stappen: [getal('T_w (warme kant)', Tw, {eenheid: 'K', tol: 0, tussen: true, hint: 'T = t + 273 (of + 273,15)'}),
      getal('T_k (koude kant)', Tk, {eenheid: 'K', tol: 0, tussen: true, hint: 'T = t + 273 (of + 273,15)'}),
      getal('Hoogste COP', c, {tol: 0.02, hint: warm ? `COP_max = T_w : (T_w − T_k) = ${Tw} : ${Tw - Tk}` : `COP_max = T_k : (T_w − T_k) = ${Tk} : ${Tw - Tk}`})],
    uitleg: `${warm ? `${Tw} : (${Tw} − ${Tk})` : `${Tk} : (${Tw} − ${Tk})`} = ${komma(c)}. Een echt toestel haalt minder.`, kort: `COP_max = ${komma(c)}`};
}
function vraagKosten(rnd) {
  const soort = kies(rnd, ['kwh', 'kosten', 'vergelijk']);
  if (soort === 'kwh') {
    const P = kies(rnd, [1, 1.5, 2, 2.5]), h = kies(rnd, [4, 6, 8, 10, 12]), c = kies(rnd, [3, 3.5, 4, 5]);
    return {niveau: 6, tag: 'energie per dag', vraag: `Een warmtepomp gebruikt ${komma(P)} kW en draait ${h} uur per dag. De COP is ${komma(c)}.`, groot: 'Hoeveel warmte krijgt het huis per dag?',
      beeld: {toestel: 'warmtepomp'},
      stappen: [getal('Elektrische energie per dag', P * h, {eenheid: 'kWh', tussen: true, denkfouten: [[P, 'Dit is het vermogen. Gebruik ook de tijd om de energie te bepalen.']], hint: 'E = P · t'}), getal('Warmte per dag', P * h * c, {eenheid: 'kWh', hint: 'Warmte = COP × elektrische energie'})],
      uitleg: `E = ${komma(P)} × ${h} = ${komma(P * h)} kWh stroom. Warmte = ${komma(c)} × ${komma(P * h)} = ${komma(P * h * c)} kWh.`, kort: `${komma(P * h * c)} kWh warmte`};
  }
  if (soort === 'kosten') {
    const Q = kies(rnd, [8000, 10000, 12000, 15000]), c = kies(rnd, [3, 4, 5]), pr = kies(rnd, [0.25, 0.3, 0.35]);
    return {niveau: 6, tag: 'kosten per jaar', vraag: `Een huis heeft ${Q} kWh warmte per jaar nodig. De warmtepomp heeft een COP van ${c}. Stroom kost hier € ${komma(pr, 2)} per kWh.`, groot: 'Wat kost de stroom per jaar?',
      beeld: {toestel: 'warmtepomp'},
      stappen: [getal('Stroom per jaar', Q / c, {eenheid: 'kWh', tussen: true, hint: 'Stroom = warmte : COP'}), getal('Kosten', Q / c * pr, {eenheid: 'euro', hint: 'kWh × prijs per kWh'})],
      uitleg: `${Q} : ${c} = ${komma(Q / c, 0)} kWh. ${komma(Q / c, 0)} × € ${komma(pr, 2)} = € ${komma(Q / c * pr, 0)}.`, kort: `€ ${komma(Q / c * pr, 0)} per jaar`};
  }
  const Q = kies(rnd, [10, 20, 30]), c = kies(rnd, [3, 4, 5]);
  return {niveau: 6, tag: 'vergelijken', vraag: `Je wilt ${Q} kWh warmte. Je kunt kiezen: een elektrisch kacheltje (alle stroom wordt warmte) of een warmtepomp met COP ${c}.`, groot: 'Hoeveel kWh stroom bespaar je met de warmtepomp?',
    beeld: {toestel: 'warmtepomp'},
    stappen: [getal('Stroom voor het kacheltje', Q, {eenheid: 'kWh', tussen: true, hint: 'Bij een kacheltje is de COP 1.'}), getal('Stroom voor de warmtepomp', Q / c, {eenheid: 'kWh', tussen: true, hint: `${Q} : ${c}`}),
      getal('Besparing', Q - Q / c, {eenheid: 'kWh', hint: 'Verschil van de twee.'})],
    uitleg: `Kacheltje ${Q} kWh, warmtepomp ${komma(Q / c, 2)} kWh. Je bespaart ${komma(Q - Q / c, 2)} kWh.`, kort: `${komma(Q - Q / c, 2)} kWh bespaard`};
}
export const BEGRIP = [
  {v: 'Je zet in de zomer de deur van de koelkast open. Wordt de keuken koeler?', goed: 'nee, de keuken wordt juist iets warmer',
   fout: ['ja, de koelkast koelt dan de keuken', 'nee, er verandert niets'], w: 'De koelkast pompt warmte van binnen naar achteren, allebei in de keuken. De compressor voegt er nog energie aan toe: Q_warm = Q_koud + W.', t: 'koelkast'},
  {v: 'Waarom werkt een warmtepomp het zuinigst met vloerverwarming?', goed: 'het water hoeft maar lauw te zijn, dus het temperatuurverschil is klein',
   fout: ['vloerverwarming heeft geen pomp nodig', 'warme lucht stijgt op'], w: 'Hoe kleiner het verschil tussen de koude en de warme kant, hoe hoger de COP.', t: 'warmtepomp'},
  {v: 'Waarom daalt de COP van een warmtepomp als het buiten vriest?', goed: 'het temperatuurverschil tussen buiten en het huis wordt groter',
   fout: ['er zit minder lucht in de buitenlucht', 'het koudemiddel bevriest'], w: 'COP_max = T_w : (T_w − T_k). Een groter verschil T_w − T_k geeft een lagere COP.', t: 'warmtepomp'},
  {v: 'Waarom heeft een koudemiddel een heel laag kookpunt?', goed: 'zo kan het ook bij lage temperatuur verdampen en warmte opnemen',
   fout: ['zo kan het niet bevriezen', 'zo is het niet giftig'], w: 'Verdampen kost veel warmte. Het koudemiddel moet koken bij een temperatuur onder die van de koude kant.', t: 'koelkast'},
  {v: 'Waarom is een warmtepomp zuiniger dan een elektrische kachel?', goed: 'hij verplaatst warmte die er al is; de stroom is alleen nodig om te pompen',
   fout: ['hij maakt warmte uit niets', 'hij gebruikt geen stroom'], w: 'Een kachel maakt van 1 kJ stroom 1 kJ warmte. Een warmtepomp met COP 4 levert 4 kJ warmte: 1 kJ stroom plus 3 kJ uit de buitenlucht.', t: 'warmtepomp'},
  {v: 'Hoe kan een omkeerbare airco ook in de winter verwarmen?', goed: 'de vierwegklep wisselt de route: binnen wordt de condensor en buiten de verdamper',
   fout: ['hij krijgt dan een extra verwarmingselement', 'dat kan een airco niet'], w: 'Een vierwegklep wisselt de route door de binnen- en buitenunit. De compressor blijft in dezelfde richting werken.', t: 'airco'},
  {v: 'Waarom voelt de achterkant van een koelkast warm aan?', goed: 'daar zit de condensor, die de warmte uit de koelkast afgeeft',
   fout: ['daar zit een verwarming tegen bevriezen', 'de motor wordt heet door wrijving'], w: 'Alle warmte uit de koelkast, plus de energie van de compressor, komt achterop weer vrij.', t: 'koelkast'},
];
function vraagBegrip(rnd) {
  const b = kies(rnd, BEGRIP);
  return {niveau: 7, tag: 'begrip', vraag: b.v, groot: 'Kies het goede antwoord.', beeld: {toestel: b.t, naEnergie: true},
    stappen: [keuze(rnd, 'Kies', b.goed, b.fout, {hint: 'Denk aan de energiebalans en het temperatuurverschil.'})], uitleg: b.w, kort: b.goed};
}
const MAKERS = {1: vraagOnderdeel, 2: vraagGebeurt, 3: vraagBalans, 4: vraagCop, 5: vraagCarnot, 6: vraagKosten, 7: vraagBegrip};
export function maakVraag(niveau, rnd = Math.random) { const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau; return MAKERS[n](rnd); }
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '').replace(/^€/, '').replace(/%$/, '');
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
