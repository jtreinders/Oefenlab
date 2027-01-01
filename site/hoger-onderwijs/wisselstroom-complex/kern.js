/* Wisselstroom met complexe getallen – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {vanaf, leerpad, komma, min, kies, keuze, getal} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min, {PI, hypot, atan2, sqrt, cos, sin, log10, abs, acos, tan} = Math, G = 180 / PI;

/* ---------- complexe getallen als [re, im] en wisselstroom (SI) ---------- */
export const cmul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c], cplus = (...z) => z.reduce(([a, b], [c, d]) => [a + c, b + d], [0, 0]), cdeel = ([a, b], [c, d]) => { const n = c * c + d * d; return [(a * c + b * d) / n, (b * c - a * d) / n]; };
export const mod = ([a, b]) => hypot(a, b), hoek = ([a, b]) => atan2(b, a) * G, polair = (r, g) => [r * cos(g / G), r * sin(g / G)];
export const omega = f => 2 * PI * f;
export const ZR = R => [R, 0], ZL = (w, L) => [0, w * L], ZC = (w, C) => [0, -1 / (w * C)];
export const rlc = (w, R, L, C) => cplus(ZR(R), ZL(w, L), C ? ZC(w, C) : [0, 0]);
export const f0 = (L, C) => 1 / (2 * PI * sqrt(L * C)), kwaliteit = (R, L, C) => sqrt(L / C) / R;
/** Overdracht van een RC-filter als complex getal: 'laag' (over de condensator) of 'hoog' (over de weerstand). */
export const overdracht = (soort, x) => soort === 'laag' ? cdeel([1, 0], [1, x]) : cdeel([0, x], [1, x]);
export const kantel = (R, C) => 1 / (2 * PI * R * C), dB = h => 20 * log10(h);
/** Schrijf een complex getal: 30 + 40j. */
export const cz = ([a, b]) => { const A = abs(a) < 1e-9 * abs(b), B = abs(b) < 1e-9 * abs(a) || !b; return B ? k(a) : A ? `${k(b)}j` : `${k(a)} ${b < 0 ? '−' : '+'} ${komma(abs(b))}j`; };
/** Netto blindvermogen en stroom na correctie met een condensator parallel. */
export function belasting(U, P, cosphi, C = 0, f = 50) { const Q = P * tan(acos(cosphi)), Qc = omega(f) * C * U * U, Qn = Q - Qc, S = hypot(P, Qn); return {Q, Qc, Qn, S, I: S / U, cos: P / S}; }

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'fasor', titel: 'Van sinus naar complex getal', ex: '20∠30° = 17,3 + 10j', desc: 'Schrijf een wisselspanning als pijl en als complex getal.'},
  {id: 'impedantie', titel: 'Impedantie van R, L en C', ex: 'Z<sub>L</sub> = j·ω·L', desc: 'Bereken de impedantie en de stroom bij één onderdeel.'},
  {id: 'serie', titel: 'Een serieschakeling', ex: 'Z = R + j·X', desc: 'Tel impedanties op en bereken stroom en fasehoek.'},
  {id: 'resonantie', titel: 'Resonantie', ex: 'f = 1/(2π·√(L·C))', desc: 'Zoek de frequentie waarbij spoel en condensator elkaar opheffen.'},
  {id: 'filter', titel: 'Een RC-filter', ex: 'H = 1/(1 + j·ω·R·C)', desc: 'Welke frequenties gaan erdoor en welke niet?'},
  {id: 'vermogen', titel: 'Vermogen en arbeidsfactor', ex: 'P = U·I·cos φ', desc: 'Reken met werkelijk en schijnbaar vermogen.'}
];
const DRIE = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]];
const MAKERS = {
  fasor(r) {
    if (r() < .5) { const U = kies([10, 20, 50, 100, 325], r), g = kies([30, 45, 60, 120, 135, 150, -30, -60], r), [a, b] = polair(U, g); return {tag: 'naar a + bj', prompt: `Een wisselspanning is u(t) = ${U}·sin(ω·t ${g < 0 ? '−' : '+'} ${abs(g)}°) V. Schrijf de fasor als a + bj.`, beeld: {scene: 'vlak', v: [[a, b, 'U']], hoek: g, dicht: true}, samen: `U = ${U}∠${k(g)}° = ${cz([a, b])} V.`, stappen: [
      getal('Bereken het reële deel a in V.', a, 'V', 'a = Û·cos φ', {}, [[b, 'Dat is het imaginaire deel. Gebruik de cosinus.'], [-a, 'Let op het teken. Boven 90° wijst de pijl naar links.']]),
      getal('Bereken het imaginaire deel b in V.', b, 'V', 'b = Û·sin φ', {dicht: false}, [[-b, 'Let op het teken. Een negatieve hoek wijst omlaag.']]),
      getal('Hoe groot is de effectieve waarde, in V?', U / sqrt(2), 'V', 'U(eff) = Û/√2', {}, [[U / 2, 'Deel door √2, niet door 2.'], [U * sqrt(2), 'De effectieve waarde is kleiner dan de topwaarde.']])]}; }
    const d = kies(DRIE, r), m = kies([1, 2, 4], r), om = r() < .5, a = (om ? d[1] : d[0]) * m, b = (om ? d[0] : d[1]) * m, te = r() < .5 ? 1 : -1, n = te > 0 ? ['spoel', 'U_L'] : ['condensator', 'U_C'], U = d[2] * m;
    return {tag: 'fasoren optellen', prompt: `Over een weerstand staat ${a} V effectief. Over een ${n[0]} in serie daarmee staat ${b} V effectief, een kwart periode ${te > 0 ? 'voor' : 'achter'}. Hoe groot is de totale spanning?`, beeld: {scene: 'vlak', v: [[a, 0, 'U_R'], [0, te * b, n[1]]], dicht: true}, samen: `U = ${cz([a, te * b])} V. De grootte is √(${a}² + ${b}²) = ${U} V.`, stappen: [
      keuze('Hoe schrijf je de totale spanning als complex getal, in V?', cz([a, te * b]), [cz([a, -te * b]), cz([b, te * a]), `${a + b}`], r, {hint: `Een kwart periode ${te > 0 ? 'voor' : 'achter'} betekent een draaiing van ${te > 0 ? '+' : '−'}90°. Dat is vermenigvuldigen met ${te > 0 ? 'j' : '−j'}.`}),
      getal('Hoe groot is de totale spanning, in V effectief?', U, 'V', 'De grootte van a + bj is √(a² + b²).', {dicht: false}, [[a + b, 'De toppen vallen niet samen. Je mag de effectieve waarden niet gewoon optellen.'], [abs(a - b), 'De spanningen staan loodrecht op elkaar in het vlak. Gebruik Pythagoras.']]),
      getal('Bereken de fasehoek van de totale spanning in graden. Neem het teken mee.', hoek([a, te * b]), '°', 'tan φ = b/a', {}, [[-hoek([a, te * b]), 'Let op het teken.'], [hoek([b, te * a]), 'Deel het imaginaire deel door het reële deel.'], [hoek([a, te * b]) / G, 'Zet je rekenmachine op graden.']])]};
  },
  impedantie(r) {
    const sp = r() < .5, f = kies([50, 60, 100, 400, 1000, 5000], r), U = kies([5, 12, 24, 230], r), w = omega(f), L = kies([2, 10, 50, 100, 300], r), C = kies([.1, 1, 4.7, 10, 47], r), X = sp ? w * L / 1e3 : 1 / (w * C / 1e6), I = U / X, mA = I < 1, iw = mA ? I * 1e3 : I, e = mA ? 'mA' : 'A';
    return {tag: sp ? 'spoel' : 'condensator', prompt: `Een ${sp ? `ideale spoel van ${L} mH` : `condensator van ${k(C)} µF`} is aangesloten op ${U} V effectief bij ${f} Hz.`, beeld: {scene: 'draai', el: sp ? 'L' : 'C', dicht: true}, samen: `Z = ${sp ? '' : '−'}${k(X)}j Ω en I = ${k(iw)} ${e}. De stroom loopt 90° ${sp ? 'achter' : 'voor'}.`, stappen: [
      getal('Bereken de grootte van de impedantie in Ω.', X, 'Ω', sp ? '|Z| = ω·L, met ω = 2π·f.' : '|Z| = 1/(ω·C), met ω = 2π·f.', {}, [[sp ? X / (2 * PI) : X * 2 * PI, 'Gebruik ω = 2π·f.'], [1 / X, sp ? 'Bij een spoel is het ω·L.' : 'Draai de breuk nog om.']]),
      getal(`Bereken de effectieve stroom in ${e}.`, iw, e, 'I = U/|Z|', {}, [[mA ? I : I * 1e3, mA ? 'Dat is in A.' : 'Dat is in mA.']]),
      keuze('Hoe loopt de stroom ten opzichte van de spanning?', sp ? '90° achter' : '90° voor', ['90° voor', '90° achter', 'gelijk op'], r, {hint: sp ? 'I = U/(j·ω·L). Delen door j is draaien over −90°.' : 'I = U·j·ω·C. Vermenigvuldigen met j is draaien over +90°.', toon: {dicht: false}}),
      keuze('De frequentie wordt twee keer zo hoog. Wat gebeurt er met de stroom?', sp ? 'die halveert' : 'die verdubbelt', ['die halveert', 'die verdubbelt', 'die blijft gelijk'], r, {hint: sp ? 'De impedantie ω·L verdubbelt.' : 'De impedantie 1/(ω·C) halveert.'})]};
  },
  serie(r) {
    const f = kies([50, 100, 400, 1000], r), w = omega(f), R = kies([10, 20, 47, 100, 220], r), soort = kies(['RL', 'RC', 'RLC'], r), xl = soort === 'RC' ? 0 : R * kies([.5, .8, 1.5, 2], r), xc = soort === 'RL' ? 0 : R * kies([.4, 1, 1.2, 2.5], r), U = kies([10, 24, 230], r), X = xl - xc; if (abs(X) < .15 * R) return MAKERS.serie(r);
    const Z = [R, X], m = mod(Z), I = U / m, mA = I < 1, iw = mA ? I * 1e3 : I, e = mA ? 'mA' : 'A', n = [`R = ${R} Ω`, ...(xl ? [`ω·L = ${k(xl)} Ω`] : []), ...(xc ? [`1/(ω·C) = ${k(xc)} Ω`] : [])].join(', ');
    return {tag: soort, prompt: `In een serieschakeling is ${n}. De bron geeft ${U} V effectief bij ${f} Hz. Bereken de stroom en de fasehoek.`, beeld: {scene: 'serie', R, xl, xc, dicht: true}, samen: `Z = ${cz(Z)} Ω = ${k(m)}∠${k(hoek(Z))}° Ω en I = ${k(iw)} ${e}.`, stappen: [
      getal('Bereken het imaginaire deel van Z in Ω. Neem het teken mee.', X, 'Ω', 'X = ω·L − 1/(ω·C)', {}, [[-X, 'De spoel telt positief, de condensator negatief.'], ...(soort === 'RLC' ? [[xl + xc, 'De condensator telt negatief.']] : [])]),
      getal('Bereken de grootte van Z in Ω.', m, 'Ω', '|Z| = √(R² + X²)', {}, [[R + abs(X), 'R en X staan loodrecht op elkaar. Gebruik Pythagoras.']]),
      getal(`Bereken de effectieve stroom in ${e}.`, iw, e, 'I = U/|Z|', {}, [[mA ? I : I * 1e3, mA ? 'Dat is in A.' : 'Dat is in mA.']]),
      getal('Bereken de hoek van Z in graden. Neem het teken mee.', hoek(Z), '°', 'tan φ = X/R', {dicht: false}, [[-hoek(Z), 'Let op het teken van X.'], [90 * Math.sign(X) - hoek(Z), 'Deel X door R, niet omgekeerd.'], [hoek(Z) / G, 'Zet je rekenmachine op graden.']])]};
  },
  resonantie(r) {
    const L = kies([1, 2, 5, 10, 20, 50], r), C = kies([.1, .22, .47, 1, 4.7, 10], r), R = kies([2, 5, 10, 20], r), U = kies([1, 2, 5, 10], r), f = f0(L / 1e3, C / 1e6), q = kwaliteit(R, L / 1e3, C / 1e6); if (q < .8 || q > 120) return MAKERS.resonantie(r); const kH = f >= 1000, fw = kH ? f / 1e3 : f, e = kH ? 'kHz' : 'Hz';
    return {tag: 'RLC in serie', prompt: `Een spoel van ${L} mH, een condensator van ${k(C)} µF en een weerstand van ${R} Ω staan in serie op ${U} V effectief. Je draait aan de frequentie tot de stroom maximaal is.`, beeld: {scene: 'reson', q: 4, x: 1, dicht: true}, samen: `f = ${k(fw)} ${e}, I = ${k(U / R)} A en over de condensator staat ${k(q * U)} V.`, stappen: [
      getal(`Bereken de resonantiefrequentie in ${e}.`, fw, e, 'f = 1/(2π·√(L·C)), met L in H en C in F.', {}, [[fw * 2 * PI, 'Dat is ω. Deel nog door 2π.'], [kH ? f : f / 1e3, kH ? 'Dat is in Hz.' : 'Dat is in kHz.']]),
      getal('Hoe groot is de stroom bij resonantie, in A effectief?', U / R, 'A', 'Spoel en condensator heffen elkaar op. Alleen R blijft over.', {dicht: false}, [[U / R * 1e3, 'Dat is in mA.']]),
      getal('Hoe groot is dan de spanning over de condensator, in V effectief?', q * U, 'V', 'De spanning over C is I/(ω·C). Of: Q·U, met Q = √(L/C)/R.', {}, [[U, 'Dat is de bronspanning. Bij resonantie kan de spanning over C veel groter zijn.']])]};
  },
  filter(r) {
    const soort = kies(['laag', 'hoog'], r), R = kies([1, 2.2, 4.7, 10, 47], r), C = kies([1, 4.7, 10, 22, 100], r), fk = kantel(R * 1e3, C * 1e-9), x = kies([.2, .5, 2, 5, 10], r), f = +(fk * x).toPrecision(2), h = mod(overdracht(soort, f / fk)), kH = fk >= 1000, e = kH ? 'kHz' : 'Hz', s = y => kH ? y / 1e3 : y, door = h > .7071;
    return {tag: soort === 'laag' ? 'laagdoorlaat' : 'hoogdoorlaat', prompt: `Een RC-filter heeft R = ${k(R)} kΩ en C = ${C} nF. Je meet de spanning over de ${soort === 'laag' ? 'condensator' : 'weerstand'}. Het signaal heeft een frequentie van ${k(s(f))} ${e}.`, beeld: {scene: 'filter', soort, x: f / fk, dicht: true}, samen: `f(k) = ${k(s(fk))} ${e} en |H| = ${k(h)}, dat is ${k(dB(h))} dB.`, stappen: [
      getal(`Bereken de kantelfrequentie in ${e}.`, s(fk), e, 'f(k) = 1/(2π·R·C)', {}, [[s(fk) * 2 * PI, 'Deel nog door 2π.'], [kH ? fk : fk / 1e3, kH ? 'Dat is in Hz.' : 'Dat is in kHz.']]),
      getal('Bereken |H|, de verhouding tussen uitgang en ingang.', h, '', soort === 'laag' ? '|H| = 1/√(1 + (f/f(k))²)' : '|H| = (f/f(k))/√(1 + (f/f(k))²)', {}, [[soort === 'laag' ? 1 / (1 + f / fk) : f / fk / (1 + f / fk), 'De delen staan loodrecht op elkaar. Gebruik de wortel uit de som van kwadraten.'], [mod(overdracht(soort === 'laag' ? 'hoog' : 'laag', f / fk)), `Je meet over de ${soort === 'laag' ? 'condensator' : 'weerstand'}.`]]),
      getal('Hoeveel decibel is dat? Neem het teken mee.', dB(h), 'dB', '20·log(|H|)', {dicht: false}, [[dB(h) / 2, 'Bij spanningen is het 20·log, niet 10·log.'], [-dB(h), 'De uitgang is kleiner dan de ingang. De uitkomst is negatief.']], {tol: .03}),
      keuze('Ligt dit signaal in het doorlaatgebied?', door ? 'ja, |H| is groter dan 0,71' : 'nee, |H| is kleiner dan 0,71', ['ja, |H| is groter dan 0,71', 'nee, |H| is kleiner dan 0,71'], r, {hint: 'De grens ligt bij |H| = 1/√2 = 0,71. Dat is −3 dB.'})]};
  },
  vermogen(r) {
    const U = 230, I = kies([2, 4, 5, 8, 10, 16], r), c = kies([.5, .6, .7, .8, .9], r), S = U * I, P = S * c, Q = sqrt(S * S - P * P);
    if (r() < .55) return {tag: 'P, Q en S', prompt: `Een motor op ${U} V neemt ${I} A op. De arbeidsfactor is cos φ = ${k(c)}. De stroom loopt achter. Bereken de vermogens.`, beeld: {scene: 'vermogen', cos: c, dicht: true}, samen: `S = ${k(S)} VA, P = ${k(P)} W en Q = ${k(Q)} var.`, stappen: [
      getal('Bereken het schijnbare vermogen S in VA.', S, 'VA', 'S = U·I', {}, [[P, 'Dat is P. Voor S gebruik je cos φ niet.']]),
      getal('Bereken het werkelijke vermogen P in W.', P, 'W', 'P = U·I·cos φ', {}, [[S, 'Vergeet cos φ niet.'], [Q, 'Dat is het blindvermogen.']]),
      getal('Bereken het blindvermogen Q in var.', Q, 'var', 'S² = P² + Q²', {dicht: false}, [[S - P, 'P en Q staan loodrecht op elkaar. Gebruik Pythagoras.'], [P, 'Dat is P.']])]};
    const Cn = Q / (omega(50) * U * U) * 1e6, In = P / U;
    return {tag: 'verbeteren', prompt: `Een motor op ${U} V, 50 Hz neemt ${k(P)} W werkelijk en ${k(Q)} var blindvermogen op. Je zet een condensator parallel, zodat cos φ precies 1 wordt.`, beeld: {scene: 'vermogen', cos: c, dicht: true}, samen: `C = ${k(Cn)} µF. De stroom daalt van ${I} A naar ${k(In)} A.`, stappen: [
      getal('Hoe groot is de stroom zonder condensator, in A?', I, 'A', 'S = √(P² + Q²) en I = S/U.', {}, [[In, 'Dat is de stroom bij cos φ = 1.'], [(P + Q) / U, 'Gebruik Pythagoras voor S.']]),
      getal('Welke capaciteit is nodig, in µF?', Cn, 'µF', 'De condensator moet Q leveren: Q = ω·C·U², met ω = 2π·50.', {}, [[Cn * 2 * PI, 'Gebruik ω = 2π·f.'], [Cn * U, 'De spanning staat in het kwadraat.'], [Cn / 1e6, 'Dat is in F.']]),
      getal('Hoe groot is de stroom uit het net daarna, in A?', In, 'A', 'Alleen P blijft over: I = P/U.', {dicht: false, c: 1}, [[I, 'Dat was de stroom zonder condensator.']])]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
