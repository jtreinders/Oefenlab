/* Elektrische velden – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/elektrische-velden.test.mjs.
   SI-eenheden, tenzij de naam iets anders zegt. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'klas3', naam: 'klas 3', soort: ['havo', 'vwo']}, {id: 'vwo', naam: 'vwo', extra: 'de wet van Coulomb, veldsterkte, veldlijnen, elektronvolt en een bundel afbuigen'}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const k = komma, MACHT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Wetenschappelijke notatie: 1,6·10⁻¹⁹. */
export const macht = x => { if (!x) return '0'; let e = Math.floor(Math.log10(Math.abs(x)) + 1e-12); const m = x / 10 ** e; return `${k(m)}·10${String(e).replace(/./g, c => c === '-' ? '⁻' : MACHT[c])}`; };

/* ---------- natuurkunde ---------- */
export const KC = 8.99e9, QE = 1.602e-19, ME = 9.109e-31, MP = 1.673e-27, GZ = 9.81;
/** Kracht tussen twee puntladingen (C, m); positief is afstoten. */
export const coulomb = (q, Q, r) => KC * q * Q / (r * r);
/** Veldsterkte (Ex, Ey) in een punt. ladingen: [{x, y, q}]. */
export function veld(ladingen, x, y) { let X = 0, Y = 0; for (const l of ladingen) { const dx = x - l.x, dy = y - l.y, r = Math.hypot(dx, dy) || 1e-9, E = KC * l.q / r ** 3; X += E * dx; Y += E * dy; } return [X, Y]; }
export const vNa = (q, U, m) => Math.sqrt(2 * q * U / m);
/** Twee even zware ballen aan draden van L m, ophangpunten a m uit elkaar. Geeft de hoek (rad; positief is uit elkaar) en de afstand. */
export function hangend(q1, q2, {m = .002, L = .5, a = .3, dik = .12} = {}) {
  const F = h => coulomb(q1, q2, Math.max(dik, a + 2 * L * Math.sin(h))) - m * GZ * Math.tan(h);
  let lo = q1 * q2 < 0 ? Math.asin((dik - a) / 2 / L) : 0, hi = q1 * q2 < 0 ? 0 : 1.2;
  if (q1 * q2 < 0) { let h = 0; while (h > lo && F(h) < 0) h -= .001; if (h > lo) { let p = h, q = h + .001; for (let i = 0; i < 30; i++) { const m2 = (p + q) / 2; if (F(m2) < 0) q = m2; else p = m2; } h = p; } h = Math.max(h, lo); return {hoek: h, r: a + 2 * L * Math.sin(h)}; }
  for (let i = 0; i < 60; i++) { const h = (lo + hi) / 2; if (F(h) > 0) lo = h; else hi = h; }
  return {hoek: lo, r: a + 2 * L * Math.sin(lo)};
}
/** Afbuiging (m) na x m tussen platen op afstand d met spanning Ua, voor een elektron dat door U versneld is. */
export const afbuiging = (x, U, Ua, d) => Ua * x * x / (4 * d * U);

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/^platen\|Bereken de veldsterkte/, /\|Hoe groot is de kinetische energie/, /^versnellen\|Hoeveel is dat in joule/];
export const LEVELS = [
  {id: 'lading', titel: 'Statische elektriciteit', ex: 'elektronen verhuizen', desc: 'Wie krijgt elektronen en wie raakt ze kwijt?'},
  {id: 'influentie', titel: 'Neutrale voorwerpen en aarden', ex: 'aantrekken zonder lading', desc: 'Waarom blijft een ballon aan de muur plakken?'},
  {id: 'kracht', titel: 'Kracht tussen ladingen', ex: 'gelijk stoot af', desc: 'Bepaal de richting en de grootte van de kracht.'},
  {id: 'veld', titel: 'Het elektrische veld', ex: 'E = F/q', desc: 'Welke kant wijst het veld op? En hoe sterk is het?', min: 'vwo'},
  {id: 'platen', titel: 'Een homogeen veld', ex: 'E = U/d', desc: 'Reken aan het veld tussen twee platen.', min: 'vwo'},
  {id: 'versnellen', titel: 'Deeltjes versnellen', ex: 'q·U = ½·m·v²', desc: 'Reken met elektronvolt en bereken de snelheid.', min: 'vwo'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
/** Voorwerp, doek, teken van het voorwerp na wrijven. */
export const PAREN = [['een ballon', 'een wollen trui', -1], ['een pvc-buis', 'een wollen doek', -1], ['een glazen staaf', 'een zijden doek', 1], ['een plastic kam', 'droog haar', -1]];
const naam = s => s < 0 ? 'negatief' : 'positief', los = s => s.replace('droog haar', 'haar').replace(/^een /, '').replace(/^(droog|wollen|zijden|glazen|plastic) /, '$1 ');
const HET = /haar/;
const MAKERS = {
  lading(nv, r) {
    if (nv === 'vwo' && r() < .5) { const n = kies([2, 3, 5, 8, 12, 20, 45], r), e = kies([9, 10, 11], r), N = n * 10 ** e, Q = N * QE * 1e9, om = r() < .5; return om
      ? {tag: 'lading', prompt: `Een ballon krijgt er ${macht(N)} elektronen bij. Eén elektron heeft een lading van 1,602·10⁻¹⁹ C. Hoe groot is de lading van de ballon in nC?`, beeld: {scene: 'wrijven', teken: -1, a: 'ballon', b: 'doek'}, samen: `Q = N·e = ${macht(N * QE)} C = ${k(Q)} nC, negatief.`, stappen: [getal('Bereken de grootte van de lading.', Q, 'nC', 'Q = N·e. 1 nC is 10⁻⁹ C.', {klaar: true}, [[Q / 1000, 'Dat is in µC.'], [Q * 1000, 'Dat is in pC.']]), keuze('Welk teken heeft de lading?', 'negatief', ['positief'], r, {hint: 'Elektronen zijn negatief.'})]}
      : {tag: 'lading', prompt: `Een glazen staaf heeft een lading van +${k(Q)} nC. Hoeveel elektronen is hij kwijt? Eén elektron heeft een lading van 1,602·10⁻¹⁹ C.`, beeld: {scene: 'wrijven', teken: 1, a: 'glas', b: 'zijde'}, samen: `N = Q/e = ${macht(Q * 1e-9)}/1,602·10⁻¹⁹ = ${macht(N)}.`, stappen: [getal('Hoeveel miljard (10⁹) elektronen zijn dat?', N / 1e9, 'miljard', 'N = Q/e. Reken nC eerst om naar C.', {klaar: true}, [[N, 'Deel nog door 10⁹.']])]}; }
    const [x, y, s] = kies(PAREN, r), X = los(x), Y = los(y), lx = 'de ' + X, ly = (HET.test(Y) ? 'het ' : 'de ') + Y;
    return {tag: 'wrijven', prompt: `Je wrijft ${x} met ${y}. ${lx[0].toUpperCase() + lx.slice(1)} wordt ${naam(s)}.`, beeld: {scene: 'wrijven', teken: s, a: X, b: Y, dicht: true}, samen: `Elektronen gaan van ${s < 0 ? ly : lx} naar ${s < 0 ? lx : ly}. ${ly[0].toUpperCase() + ly.slice(1)} wordt ${naam(-s)}. Ze trekken elkaar aan.`, stappen: [
      keuze('Wat gebeurt er bij het wrijven?', `elektronen gaan naar ${s < 0 ? lx : ly}`, [`elektronen gaan naar ${s < 0 ? ly : lx}`, `protonen gaan naar ${s < 0 ? ly : lx}`], r, {hint: 'Alleen elektronen verhuizen. Ze zijn negatief. Wie elektronen krijgt, wordt negatief.', foutbij: {[`protonen gaan naar ${s < 0 ? ly : lx}`]: 'Protonen zitten vast in de kern. Ze verhuizen niet.'}, toon: {dicht: false}}),
      keuze(`Welke lading krijgt ${ly}?`, naam(-s), [naam(s), 'neutraal'], r, {hint: 'Wat de een erbij krijgt, raakt de ander kwijt.'}),
      keuze('Wat doen de twee voorwerpen daarna met elkaar?', 'ze trekken elkaar aan', ['ze stoten elkaar af', 'niets'], r, {hint: 'Ongelijke ladingen trekken elkaar aan.'})]};
  },
  influentie(nv, r) {
    const s = kies([-1, 1], r), t = r();
    if (t < .6) { const [wat, ding] = kies([['een stapeltje papiersnippers', 'papier'], ['een muur', 'papier'], ['een straaltje water', 'papier'], ['een blikje', 'papier']], r), water = wat.includes('water');
      if (water) return MAKERS.influentie(nv, r);
      const muur = wat.includes('muur'), goed = s < 0 ? 'een stukje van de staaf af' : 'een stukje naar de staaf toe';
      return {tag: 'neutraal voorwerp', prompt: `Je houdt een ${naam(s)} geladen staaf bij ${wat}. ${muur ? 'De muur' : wat.includes('blik') ? 'Het blikje' : 'Het papier'} is neutraal. Wat gebeurt er?`, beeld: {scene: 'influentie', teken: s, ding, dicht: true}, samen: `De elektronen schuiven ${goed}. Aan de kant van de staaf zit daardoor ${s < 0 ? 'positieve' : 'negatieve'} lading. Die wordt aangetrokken.`, stappen: [
        keuze('Welke kant gaan de elektronen in het neutrale voorwerp op?', goed, ['een stukje van de staaf af', 'een stukje naar de staaf toe', 'geen kant'], r, {hint: 'Elektronen zijn negatief. Gelijke ladingen stoten elkaar af.', toon: {dicht: false, stap: 1}}),
        keuze('Welke kracht is er tussen de staaf en het voorwerp?', 'aantrekken', ['afstoten', 'geen kracht'], r, {hint: 'De ongelijke lading zit het dichtst bij de staaf. Dichtbij is de kracht groter.', foutbij: {'geen kracht': 'Het voorwerp is wel neutraal, maar de lading is verschoven.'}, toon: {stap: 2}})]}; }
    const weg = s < 0 ? 'van de bol naar de aarde' : 'van de aarde naar de bol';
    return {tag: 'aarden', prompt: `Een metalen bol is ${naam(s)} geladen. Je verbindt hem met een draad met de aarde. Wat gebeurt er?`, beeld: {scene: 'aarden', teken: s, dicht: true}, samen: `De elektronen gaan ${weg}. De bol wordt neutraal.`, stappen: [
      keuze('Welke kant gaan de elektronen op?', weg, ['van de bol naar de aarde', 'van de aarde naar de bol', 'er gaan geen elektronen door de draad'], r, {hint: s < 0 ? 'De bol heeft te veel elektronen.' : 'De bol heeft te weinig elektronen. Er komen er bij.', toon: {dicht: false}}),
      keuze('Wat is de lading van de bol daarna?', 'neutraal', ['positief', 'negatief'], r, {hint: 'De aarde is heel groot. Hij kan elektronen opnemen en afgeven.'})]};
  },
  kracht(nv, r) {
    const s1 = kies([-1, 1], r), s2 = kies([-1, 1], r), g = s1 === s2 ? 'ze stoten elkaar af' : 'ze trekken elkaar aan', plus = s => s < 0 ? '−' : '+';
    if (nv !== 'vwo') { const [wat, gr] = kies([['Je hangt de ballonnen dichter bij elkaar.', 'groter'], ['Je hangt de ballonnen verder uit elkaar.', 'kleiner'], ['Je geeft één ballon meer lading.', 'groter'], ['Een deel van de lading lekt weg.', 'kleiner']], r);
      return {tag: 'aantrekken en afstoten', prompt: `Twee ballonnen hangen aan een draad. De ene is ${naam(s1)}, de andere is ${naam(s2)}.`, beeld: {scene: 'hang', q1: s1 * 100, q2: s2 * 100, dicht: true}, samen: `${g[0].toUpperCase() + g.slice(1)}. ${wat} De kracht wordt dan ${gr}.`, stappen: [
        keuze('Wat doen de ballonnen?', g, ['ze stoten elkaar af', 'ze trekken elkaar aan', 'niets'], r, {hint: 'Gelijke ladingen stoten elkaar af. Ongelijke ladingen trekken elkaar aan.', toon: {dicht: false}}),
        keuze(`${wat} Wat gebeurt er met de kracht?`, `de kracht wordt ${gr}`, ['de kracht wordt groter', 'de kracht wordt kleiner', 'de kracht blijft gelijk'], r, {hint: 'Meer lading geeft meer kracht. Meer afstand geeft minder kracht.'})]}; }
    const q1 = kies([2, 3, 5, 8, 10], r), q2 = kies([2, 4, 5, 6, 10], r), cm = kies([2, 3, 4, 5, 6, 8, 10], r);
    if (r() < .35) { const [w, f] = kies([['De afstand wordt twee keer zo groot.', 'vier keer zo klein'], ['De afstand wordt drie keer zo klein.', 'negen keer zo groot'], ['Eén lading wordt twee keer zo groot.', 'twee keer zo groot'], ['Allebei de ladingen worden twee keer zo groot.', 'vier keer zo groot'], ['De afstand wordt twee keer zo klein.', 'vier keer zo groot']], r);
      return {tag: 'verband', prompt: `Twee geladen bolletjes oefenen een kracht op elkaar uit. ${w} Wat gebeurt er met de kracht?`, beeld: {scene: 'coulomb', q1: 5 * s1, q2: 5 * s2, cm: 5}, samen: `De kracht wordt ${f}.`, stappen: [keuze('De kracht wordt …', f, f.includes('negen') ? ['drie keer zo groot', 'negen keer zo klein', 'drie keer zo klein'] : ['twee keer zo groot', 'twee keer zo klein', 'vier keer zo groot', 'vier keer zo klein'], r, {hint: 'F = k·q·Q/r². De ladingen staan boven de deelstreep, de afstand in het kwadraat eronder.'})]}; }
    const F = Math.abs(coulomb(q1 * 1e-9, q2 * 1e-9, cm / 100)) * 1e6;
    return {tag: 'wet van Coulomb', prompt: `Twee bolletjes hebben ladingen van ${plus(s1)}${q1} nC en ${plus(s2)}${q2} nC. Hun middelpunten zitten ${cm} cm uit elkaar. k = 8,99·10⁹ N·m²/C². Bereken de kracht.`, beeld: {scene: 'coulomb', q1: q1 * s1, q2: q2 * s2, cm, dicht: true}, samen: `F = 8,99·10⁹·${q1}·10⁻⁹·${q2}·10⁻⁹/${k(cm / 100)}² = ${k(F)} µN. ${g[0].toUpperCase() + g.slice(1)}.`, stappen: [
      keuze('Trekken ze elkaar aan of stoten ze af?', g, ['ze stoten elkaar af', 'ze trekken elkaar aan'], r, {hint: 'Kijk naar de tekens van de ladingen.', toon: {dicht: false}}),
      getal('Bereken de kracht in µN.', F, 'µN', 'F = k·q·Q/r², met q en Q in C en r in m. 1 µN is 10⁻⁶ N.', {klaar: true}, [[F * cm / 100, 'Kwadrateer de afstand.'], [F / 1e4, 'Reken de afstand om naar meter.'], [F / 1e6, 'Dat is in N. Reken om naar µN.']])]};
  },
  veld(nv, r) {
    const t = r(), RI = {rechts: 'naar rechts', links: 'naar links', boven: 'omhoog', onder: 'omlaag'}, OM = {rechts: 'links', links: 'rechts', boven: 'onder', onder: 'boven'};
    if (t < .5) { const s = kies([-1, 1], r), p = kies(['rechts', 'links', 'boven', 'onder'], r), E = s > 0 ? p : OM[p], [dx, dy] = {rechts: [1, 0], links: [-1, 0], boven: [0, 1], onder: [0, -1]}[p];
      return {tag: 'richting', prompt: `Punt P ligt ${{rechts: 'rechts van', links: 'links van', boven: 'boven', onder: 'onder'}[p]} een ${naam(s)}e lading. In P zit een elektron.`.replace('positiefe', 'positieve').replace('negatiefe', 'negatieve'), beeld: {scene: 'veld', L: [{x: 0, y: 0, q: s}], P: [dx * 1.05, dy * 1.05], proef: -1, dicht: true}, samen: `Het veld in P wijst ${RI[E]}. De kracht op het elektron wijst ${RI[OM[E]]}, want een elektron is negatief.`, stappen: [
        keuze('Welke kant wijst het elektrische veld in P op?', RI[E], Object.values(RI), r, {hint: 'Veldlijnen lopen van positief weg en naar negatief toe.', toon: {dicht: false}}),
        keuze('Welke kant wijst de kracht op het elektron op?', RI[OM[E]], Object.values(RI), r, {hint: 'Het veld geeft de kracht op een positieve lading. Bij een negatieve lading is het omgekeerd.', toon: {klaar: true}})]}; }
    if (t < .75) { const q = kies([2, 4, 5, 8], r), F = kies([1, 2, 3, 6, 12], r), E = F / q * 1000; return {tag: 'veldsterkte', prompt: `Een bolletje met een lading van ${q} nC zit in een elektrisch veld. De kracht op het bolletje is ${F} µN. Bereken de veldsterkte.`, beeld: {scene: 'veld', L: [{x: -1.6, y: 0, q: 1}], P: [.3, 0], proef: 1}, samen: `E = F/q = ${F}·10⁻⁶/${q}·10⁻⁹ = ${k(E)} N/C.`, stappen: [getal('Bereken de veldsterkte.', E, 'N/C', 'E = F/q, met F in N en q in C.', {klaar: true}, [[F / q, 'Reken µN en nC eerst om naar N en C.'], [q / F * 1000, 'Je hebt omgekeerd gedeeld.'], [q / F * .001, 'Je hebt omgekeerd gedeeld.']])]}; }
    const Q = kies([2, 5, 8, 10, 20], r), cm = kies([5, 10, 20, 30, 50], r), E = KC * Q * 1e-9 / (cm / 100) ** 2;
    return {tag: 'veld van een puntlading', prompt: `Een bol heeft een lading van ${Q} nC. Bereken de veldsterkte op ${cm} cm van het middelpunt. k = 8,99·10⁹ N·m²/C².`, beeld: {scene: 'veld', L: [{x: 0, y: 0, q: 1}], P: [1.2, 0], proef: 1}, samen: `E = k·Q/r² = ${k(E)} N/C.`, stappen: [getal('Bereken de veldsterkte.', E, 'N/C', 'E = k·Q/r², met Q in C en r in m.', {klaar: true}, [[E * cm / 100, 'Kwadrateer de afstand.'], [E / 1e4, 'Reken de afstand om naar meter.'], [E * 1e9, 'Reken nC om naar C.']])]};
  },
  platen(nv, r) {
    const U = kies([50, 100, 200, 300, 500, 1000, 2000], r), cm = kies([1, 2, 4, 5, 8, 10], r), E = U / (cm / 100), wie = kies(['elektron', 'proton'], r), F = E * QE * 1e15, ri = wie === 'proton' ? 'naar de negatieve plaat' : 'naar de positieve plaat';
    return {tag: 'homogeen veld', prompt: `Tussen twee platen staat een spanning van ${U} V. De platen zitten ${cm} cm uit elkaar. Tussen de platen zit een ${wie}.`, beeld: {scene: 'platen', U, cm, wie, dicht: true}, samen: `E = U/d = ${k(E)} V/m. F = q·E = ${macht(E * QE)} N, ${ri}.`, stappen: [
      getal('Bereken de veldsterkte.', E, 'V/m', 'E = U/d, met d in meter.', {E: true}, [[U / cm, 'Reken de afstand om naar meter.'], [U * cm / 100, 'Deel de spanning door de afstand.']]),
      keuze(`Welke kant gaat het ${wie} op?`, ri, ['naar de positieve plaat', 'naar de negatieve plaat'], r, {hint: `Een ${wie} is ${wie === 'proton' ? 'positief' : 'negatief'}. Ongelijke ladingen trekken elkaar aan.`, toon: {dicht: false}}),
      getal('Bereken de kracht.', F, '·10⁻¹⁵ N', 'F = q·E, met q = 1,602·10⁻¹⁹ C. Vul alleen het getal vóór ·10⁻¹⁵ in.', {klaar: true}, [[F * 1e-15 * 1e19, 'Let op de macht van tien. De vraag is in 10⁻¹⁵ N.'], [F * 10, 'Let op de macht van tien.'], [F / 10, 'Let op de macht van tien.']], {tol: .03})]};
  },
  versnellen(nv, r) {
    const wie = kies(['elektron', 'elektron', 'proton', 'alfadeeltje'], r), n = wie === 'alfadeeltje' ? 2 : 1, m = {elektron: ME, proton: MP, alfadeeltje: 6.645e-27}[wie], U = kies(wie === 'elektron' ? [100, 200, 500, 1000, 2000, 2500] : [500, 1000, 5000, 20000], r), eV = n * U, J = eV * QE, v = Math.sqrt(2 * J / m), p = v >= 1e6 ? 6 : 5, un = `·10${p === 6 ? '⁶' : '⁵'} m/s`;
    return {tag: 'versnellen', prompt: `Een ${wie} (lading ${n === 2 ? '2e' : 'e'}, massa ${macht(m)} kg) wordt vanuit stilstand versneld door een spanning van ${U} V. Bereken de snelheid.`, beeld: {scene: 'platen', U, cm: 5, wie, dicht: true}, samen: `E_k = ${k(eV)} eV = ${macht(J)} J. v = √(2·E_k/m) = ${macht(v)} m/s.`, stappen: [
      getal('Hoe groot is de kinetische energie in eV?', eV, 'eV', `Een deeltje met lading e krijgt door 1 V precies 1 eV.${n === 2 ? ' Dit deeltje heeft lading 2e.' : ''}`, {}, n === 2 ? [[U, 'De lading is 2e, dus de energie is twee keer zo groot.']] : [], {tol: 0}),
      getal('Hoeveel is dat in joule?', J * 1e16, '·10⁻¹⁶ J', '1 eV = 1,602·10⁻¹⁹ J. Vul alleen het getal vóór ·10⁻¹⁶ in.', {}, [[J * 1e17, 'Let op de macht van tien.'], [J * 1e19, 'Let op de macht van tien: de vraag is in 10⁻¹⁶ J.'], [J * 1e15, 'Let op de macht van tien.']], {tol: .03}),
      getal('Bereken de snelheid.', v / 10 ** p, un, `½·m·v² = E_k, dus v = √(2·E_k/m). Vul alleen het getal vóór ·10${p === 6 ? '⁶' : '⁵'} in.`, {klaar: true, dicht: false}, [[v / 10 ** p / Math.SQRT2, 'Je bent de factor 2 vergeten.'], [v, 'Alleen het getal vóór de macht van tien.']], {tol: .03})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
