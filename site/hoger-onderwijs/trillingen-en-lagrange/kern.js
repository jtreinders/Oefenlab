/* Demping, koppeling en Lagrange – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
export const G = 9.81;
const {sqrt, exp, cos, sin, PI} = Math;

/* ---------- natuurkunde ---------- */
/** Gedempte trilling m·x″ + c·x′ + k·x = 0, losgelaten op x = 1. */
export function demp(m, c, k) {
  const w0 = sqrt(k / m), z = c / 2 / sqrt(k * m), soort = Math.abs(z - 1) < 1e-6 ? 'kritisch' : z < 1 ? 'onder' : 'over', wd = z < 1 ? w0 * sqrt(1 - z * z) : 0, s = sqrt(Math.max(0, z * z - 1));
  const x = soort === 'onder' ? t => exp(-z * w0 * t) * (cos(wd * t) + z * w0 / wd * sin(wd * t)) : soort === 'kritisch' ? t => (1 + w0 * t) * exp(-w0 * t) : t => { const a = -w0 * (z - s), b = -w0 * (z + s); return (b * exp(a * t) - a * exp(b * t)) / (b - a); };
  return {w0, z, wd, soort, x, Q: 1 / 2 / z, krit: 2 * sqrt(k * m)};
}
/** Aandrijving F0·cos(ω·t): amplitude en achterstand in fase, nadat het begin is uitgedempt. */
export const drijf = (m, c, k, F0, w) => ({A: F0 / Math.hypot(k - m * w * w, c * w), fase: Math.atan2(c * w, k - m * w * w)});
/** Twee gelijke massa's tussen drie veren: buiten k, in het midden kc. */
export const koppel = (m, k, kc) => ({w1: sqrt(k / m), w2: sqrt((k + 2 * kc) / m)});
/** Kraal op een hoepel met straal R die met w om de verticale as draait. */
export const kraal = (R, w) => ({grens: sqrt(G / R), hoek: w * w * R > G ? Math.acos(G / (w * w * R)) : 0, acc: h => w * w * sin(h) * cos(h) - G / R * sin(h), U: h => -cos(h) - w * w * R / G * sin(h) ** 2 / 2});
/** Dubbele slinger, twee gelijke massa's en lengten van 1 m: [h1, w1, h2, w2]. */
export function dubbel([a, p, b, q]) { const d = a - b, n = 3 - cos(2 * d); return [p, (-3 * G * sin(a) - G * sin(a - 2 * b) - 2 * sin(d) * (q * q + p * p * cos(d))) / n, q, 2 * sin(d) * (2 * p * p + 2 * G * cos(a) + q * q * cos(d)) / n]; }
export const dubbelE = ([a, p, b, q]) => p * p + q * q / 2 + p * q * cos(a - b) - G * (2 * cos(a) + cos(b));
/** Actie van een bal die in tijd T weer op dezelfde hoogte is, met afwijking e·sin(π·t/T). m = 1 kg. */
export function actie(T, e) { const n = 400, v = G * T / 2; let S = 0; for (let i = 0; i < n; i++) { const t = (i + .5) * T / n, y = v * t - G * t * t / 2 + e * sin(PI * t / T), u = v - G * t + e * PI / T * cos(PI * t / T); S += (u * u / 2 - G * y) * T / n; } return S; }

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'demping', titel: 'Hoe sterk is de demping?', ex: 'ζ = c/(2·√(k·m))', desc: 'Bereken de dempingsgraad en zeg of het systeem doorveert.'},
  {id: 'decrement', titel: 'Uitdempen', ex: 'x_n/x_0 = e^(−n·δ)', desc: 'Haal de demping uit de toppen van de grafiek.'},
  {id: 'aandrijving', titel: 'Aandrijving en resonantie', ex: 'A = F_0/√((k − m·ω²)² + (c·ω)²)', desc: 'Bereken de amplitude bij een aandrijvende kracht.'},
  {id: 'koppeling', titel: 'Twee gekoppelde massa’s', ex: 'ω_2 = √((k + 2·k_c)/m)', desc: 'Vind de twee eigentrillingen en de zweving.'},
  {id: 'lagrangiaan', titel: 'De lagrangiaan opstellen', ex: 'L = T − U', desc: 'Kies een coördinaat en schrijf T en U op.'},
  {id: 'vergelijking', titel: 'Van L naar de beweging', ex: 'd/dt(∂L/∂q′) = ∂L/∂q', desc: 'Gebruik de vergelijking van Euler-Lagrange.'},
  {id: 'kraal', titel: 'De kraal op een draaiende hoepel', ex: 'cos θ = g/(ω²·R)', desc: 'Het evenwicht verandert als de hoepel sneller draait.'}
];
export const levelsVoor = () => LEVELS;
const k = x => komma(x).replace('-', '−');
const SOORT = {onder: 'ondergedempt: hij veert door', kritisch: 'kritisch gedempt: net niet doorveren', over: 'overgedempt: hij kruipt terug'};
const MAKERS = {
  demping(r) {
    const w0 = kies([2, 4, 5, 10], r), m = kies([.5, 1, 2, 4], r), kk = m * w0 * w0, z = kies([.05, .1, .2, .3, .5, .6, .8, 1, 1.5, 2], r), c = 2 * z * sqrt(kk * m), D = demp(m, c, kk);
    const stappen = [getal('Bereken de eigenhoekfrequentie ω_0 zonder demping.', w0, 'rad/s', 'ω_0 = √(k/m)', {}, [[kk / m, 'Trek nog de wortel.'], [1 / w0, 'Je hebt omgekeerd gedeeld.']]), getal('Bereken de dempingsgraad ζ.', z, '', 'ζ = c/(2·√(k·m))', {}, [[2 * z, 'Vergeet de 2 niet.'], [c / kk / m / 2, 'Trek de wortel uit k·m.']]), keuze('Hoe beweegt de massa als je hem loslaat?', SOORT[D.soort], Object.values(SOORT), r, {hint: 'Vergelijk ζ met 1.', toon: {klaar: true}})];
    if (D.soort === 'onder' && z >= .3) stappen.push(getal('Bereken de hoekfrequentie met demping.', D.wd, 'rad/s', 'ω_d = ω_0·√(1 − ζ²)', {}, [[w0 * (1 - z * z), 'Trek de wortel uit 1 − ζ².'], [w0 * (1 - z), 'Gebruik √(1 − ζ²).']]));
    return {tag: 'dempingsgraad', prompt: `Een massa van ${k(m)} kg hangt aan een veer met k = ${k(kk)} N/m. Een demper geeft een kracht c·v, met c = ${k(c)} kg/s.`, beeld: {scene: 'demping', m, c, k: kk}, samen: `ω_0 = ${k(w0)} rad/s en ζ = ${k(z)}. Het systeem is ${SOORT[D.soort]}.${D.wd && z >= .3 ? ` ω_d = ${k(D.wd)} rad/s.` : ''}`, stappen};
  },
  decrement(r) {
    const n = kies([2, 3, 4, 5], r), v = kies([.2, .3, .4, .5, .6], r), x0 = kies([5, 8, 10, 12], r), xn = x0 * v, d = -Math.log(v) / n, z = d / sqrt(4 * PI * PI + d * d);
    return {tag: 'logaritmisch decrement', prompt: `Een gedempte trilling begint met een top van ${x0} cm. Na ${n} hele trillingen is de top nog ${k(xn)} cm.`, beeld: {scene: 'toppen', z, n, x0}, samen: `δ = ln(${x0}/${k(xn)})/${n} = ${k(d)}. ζ = δ/√(4π² + δ²) = ${k(z)}.`, stappen: [
      getal('Bereken het logaritmisch decrement δ per trilling.', d, '', `δ = ln(x_0/x_n)/n, met n = ${n}.`, {}, [[d * n, 'Deel nog door het aantal trillingen.'], [Math.log10(1 / v) / n, 'Gebruik de natuurlijke logaritme.']]), getal('Welk deel van de hoogte blijft er per trilling over? Geef een getal tussen 0 en 1.', exp(-d), '', 'Dat is e^(−δ).', {klaar: true}, [[1 - exp(-d), 'Dat is het deel dat verdwijnt.']]), getal('Bereken de dempingsgraad ζ.', z, '', 'Voor kleine demping is ζ ≈ δ/(2π).', {}, [[d, 'Deel nog door 2π.'], [d / PI, 'Deel door 2π.']])]};
  },
  aandrijving(r) {
    const w0 = kies([4, 5, 8, 10], r), m = kies([.5, 1, 2], r), kk = m * w0 * w0, z = kies([.05, .1, .15, .2], r), c = 2 * z * sqrt(kk * m), F = kies([1, 2, 4, 5], r), u = kies([.5, .8, 1.25, 1.5, 2], r), w = u * w0, D = drijf(m, c, kk, F, w), R = F / c / w0;
    return {tag: 'aandrijving', prompt: `Een massa van ${k(m)} kg aan een veer met k = ${k(kk)} N/m heeft demping c = ${k(c)} kg/s. Een kracht met amplitude ${F} N drijft hem aan met ω = ${k(w)} rad/s.`, beeld: {scene: 'drijven', m, c, k: kk, F, w}, samen: `A = ${k(100 * D.A)} cm. Bij resonantie is A = F_0/(c·ω_0) = ${k(100 * R)} cm.`, stappen: [
      getal('Bereken de eigenhoekfrequentie ω_0.', w0, 'rad/s', 'ω_0 = √(k/m)', {}, [[kk / m, 'Trek nog de wortel.']]), getal('Bereken de amplitude bij deze aandrijving, in cm.', 100 * D.A, 'cm', 'Bereken eerst k − m·ω² en c·ω. Neem de wortel van de som van de kwadraten.', {}, [[100 * F / kk, 'Dat is de uitwijking bij een heel langzame kracht.'], [D.A, 'Reken om naar cm.']]),
      getal('Bereken de amplitude als je precies met ω_0 aandrijft, in cm.', 100 * R, 'cm', 'Bij ω_0 is k − m·ω² = 0. Alleen c·ω_0 blijft over.', {klaar: true}, [[R, 'Reken om naar cm.']]), keuze(`Hoe loopt de massa bij ω = ${k(w)} rad/s ten opzichte van de kracht?`, u < 1 ? 'bijna gelijk met de kracht' : 'bijna tegengesteld aan de kracht', ['bijna gelijk met de kracht', 'bijna tegengesteld aan de kracht', 'precies een kwart trilling achter'], r, {hint: 'Onder resonantie volgt de massa de kracht. Ver erboven komt hij te laat.'})]};
  },
  koppeling(r) {
    const m = kies([.25, .5, 1, 2], r), w1 = kies([3, 4, 5, 6], r), kk = m * w1 * w1, kc = kk * kies([.1, .2, .5, 1, 1.5], r), K = koppel(m, kk, kc), T = 2 * PI / (K.w2 - K.w1);
    return {tag: 'eigentrillingen', prompt: `Twee massa’s van ${k(m)} kg zitten tussen drie veren op een rij. De buitenste veren hebben k = ${k(kk)} N/m, de middelste heeft k_c = ${k(kc)} N/m. Er is geen wrijving.`, beeld: {scene: 'koppel', m, k: kk, kc, soort: 'mee', stil: true}, samen: `Samen op: ω_1 = ${k(K.w1)} rad/s. Tegen elkaar in: ω_2 = ${k(K.w2)} rad/s. De energie gaat heen en weer in ${k(T)} s.`, stappen: [
      getal('De massa’s bewegen gelijk op. Bereken de hoekfrequentie.', K.w1, 'rad/s', 'De middelste veer verandert dan niet van lengte. Elke massa merkt alleen zijn buitenste veer.', {}, [[K.w2, 'De middelste veer doet niet mee.'], [kk / m, 'Trek nog de wortel.']]), getal('De massa’s bewegen tegen elkaar in. Bereken de hoekfrequentie.', K.w2, 'rad/s', 'Het midden van de middelste veer staat stil. Hij wordt 2·x uitgerekt: ω_2 = √((k + 2·k_c)/m).', {soort: 'tegen'}, [[sqrt((kk + kc) / m), 'De middelste veer wordt aan beide kanten uitgerekt.']]),
      getal('Je trekt één massa opzij en laat los. Na hoeveel seconden is alle beweging weer bij die massa terug?', T, 's', 'De zweving heeft hoekfrequentie ω_2 − ω_1. T = 2π/(ω_2 − ω_1).', {soort: 'een', klaar: true}, [[T / 2, 'Dan zit de energie bij de andere massa.'], [2 * PI / K.w1, 'Dat is één gewone trilling.']])]};
  },
  lagrangiaan(r) {
    const soort = kies(['slinger', 'atwood', 'buis'], r);
    if (soort === 'slinger') { const m = kies([.2, .5, 1, 2], r), l = kies([.5, .8, 1, 1.5], r), w = kies([1, 2, 3], r), h = kies([10, 20, 30, 40], r), T = .5 * m * l * l * w * w, U = -m * G * l * cos(h * PI / 180); return {tag: 'slinger', prompt: `Een slinger heeft massa ${k(m)} kg en lengte ${k(l)} m. De coördinaat is de hoek θ met de verticaal. Het nulpunt van U ligt op de hoogte van het ophangpunt.`, beeld: {scene: 'vrijheid', wat: 'slinger', hoek: h}, samen: `T = ½·m·ℓ²·θ′² = ${k(T)} J, U = −m·g·ℓ·cos θ = ${k(U)} J. L = T − U = ${k(T - U)} J.`, stappen: [
      keuze('Welke uitdrukking is de kinetische energie?', '½·m·ℓ²·θ′²', ['½·m·θ′²', '½·m·ℓ·θ′²', 'm·g·ℓ·cos θ'], r, {hint: 'De snelheid is v = ℓ·θ′.'}), keuze('Welke uitdrukking is U?', '−m·g·ℓ·cos θ', ['m·g·ℓ·cos θ', 'm·g·ℓ·θ', '−m·g·ℓ·sin θ'], r, {hint: 'De massa hangt ℓ·cos θ onder het ophangpunt.'}), getal(`Op een moment is θ = ${h}° en θ′ = ${w} rad/s. Bereken L = T − U.`, T - U, 'J', `T = ${k(T)} J. Trek U ervan af. U is negatief.`, {klaar: true}, [[T + U, 'Dat is de energie E = T + U.'], [T, 'Trek U er nog af.']])]}; }
    if (soort === 'atwood') { const m2 = kies([1, 2, 3], r), m1 = m2 + kies([1, 2, 3], r), v = kies([.5, 1, 2], r); return {tag: 'katrol', prompt: `Twee blokken van ${m1} kg en ${m2} kg hangen aan een touw over een katrol zonder massa. De coördinaat x is hoe ver het zware blok gezakt is.`, beeld: {scene: 'vrijheid', wat: 'atwood', m1, m2}, samen: `L = ½·(m_1 + m_2)·x′² + (m_1 − m_2)·g·x. Dan is a = ${k((m1 - m2) * G / (m1 + m2))} m/s².`, stappen: [
      getal('Hoeveel coördinaten heb je nodig om de stand van beide blokken vast te leggen?', 1, '', 'Het touw heeft een vaste lengte. Zakt het ene blok x, dan stijgt het andere x.', {}, [], {tol: 0}), getal(`Bereken T als x′ = ${k(v)} m/s.`, .5 * (m1 + m2) * v * v, 'J', 'Beide blokken hebben dezelfde snelheid: T = ½·(m_1 + m_2)·x′².', {}, [[.5 * (m1 - m2) * v * v, 'De massa’s tellen op, ook al bewegen ze tegen elkaar in.']]), keuze('Welke uitdrukking is U (met U = 0 bij x = 0)?', '−(m_1 − m_2)·g·x', ['(m_1 + m_2)·g·x', '−(m_1 + m_2)·g·x', '(m_1 − m_2)·g·x²'], r, {hint: 'Het zware blok zakt x, het lichte stijgt x.'}), getal('Bereken de versnelling.', (m1 - m2) * G / (m1 + m2), 'm/s²', '∂L/∂x′ = (m_1 + m_2)·x′ en ∂L/∂x = (m_1 − m_2)·g.', {klaar: true}, [[G, 'De blokken vallen niet vrij.']])]}; }
    const m = kies([.1, .2, .5], r), w = kies([2, 3, 4, 5], r), q = kies([.1, .2, .3, .4], r), v = kies([.2, .5, 1], r); return {tag: 'kraal op een draaiende staaf', prompt: `Een kraal van ${k(m)} kg glijdt zonder wrijving over een rechte staaf. De staaf draait in een horizontaal vlak met vaste ω = ${w} rad/s. De coördinaat r is de afstand tot de as.`, beeld: {scene: 'vrijheid', wat: 'staaf', w}, samen: `L = ½·m·(r′² + ω²·r²). De vergelijking is r″ = ω²·r: de kraal schiet naar buiten.`, stappen: [
      keuze('Welke uitdrukking is T?', '½·m·(r′² + ω²·r²)', ['½·m·r′²', '½·m·ω²·r²', '½·m·(r′ + ω·r)²'], r, {hint: 'De snelheid heeft een deel langs de staaf en een deel loodrecht erop. Gebruik Pythagoras.'}), getal(`Bereken T bij r = ${k(q)} m en r′ = ${k(v)} m/s.`, .5 * m * (v * v + w * w * q * q), 'J', 'Het deel loodrecht op de staaf is ω·r.', {}, [[.5 * m * (v + w * q) ** 2, 'De delen staan loodrecht op elkaar.'], [.5 * m * v * v, 'Het draaien telt ook mee.']]), getal(`Bereken r″ bij r = ${k(q)} m.`, w * w * q, 'm/s²', 'd/dt(m·r′) = m·ω²·r', {klaar: true}, [[w * q, 'Kwadrateer ω.']])]};
  },
  vergelijking(r) {
    if (r() < .5) { const m = kies([1, 2, 4], r), a = kies([1, 2, 3], r), kk = kies([6, 8, 12, 18, 24, 32], r), w = sqrt(kk / (m + a)); return {tag: 'kleine trilling', prompt: `Een systeem met coördinaat q heeft L = ½·(${m} + ${a})·q′² − ½·${kk}·q², met alle waarden in SI-eenheden.`, beeld: {scene: 'recept', L: `½·${m + a}·q′² − ½·${kk}·q²`, p: `${m + a}·q′`, F: `−${kk}·q`, V: `${m + a}·q″ = −${kk}·q`}, samen: `${m + a}·q″ = −${kk}·q. Dus ω = √(${kk}/${m + a}) = ${k(w)} rad/s.`, stappen: [
      getal('∂L/∂q′ = (getal)·q′. Welk getal?', m + a, '', 'Differentieer ½·M·q′² naar q′.', {n: 1}, [[(m + a) / 2, 'De afgeleide van ½·q′² is q′.']]), getal('∂L/∂q = (getal)·q. Welk getal, met teken?', -kk, '', 'Alleen de tweede term bevat q.', {n: 2}, [[kk, 'Let op het minteken.'], [-kk / 2, 'De afgeleide van ½·q² is q.']]), getal('Bereken de hoekfrequentie van deze trilling.', w, 'rad/s', 'M·q″ = −K·q geeft ω = √(K/M).', {klaar: true}, [[kk / (m + a), 'Trek nog de wortel.']])]}; }
    const S = kies([['L = ½·m·(r′² + r²·φ′²) + G·M·m/r', 'φ', 'het impulsmoment m·r²·φ′', 'een planeet om de zon'], ['L = ½·m·(x′² + y′²) − m·g·y', 'x', 'de horizontale impuls m·x′', 'een kogelbaan'], ['L = ½·m·(R²·φ′² + z′²) − m·g·z', 'φ', 'het impulsmoment m·R²·φ′', 'een kraal die om een gladde verticale buis glijdt']], r), V = {'φ': ['m·r²·φ′', 'm·φ′', 'r·φ′'], x: ['m·x′', 'x′', '½·m·x′²']}[S[1]], goed = S[0].includes('R²') ? 'm·R²·φ′' : V[0];
    return {tag: 'behouden grootheid', prompt: `Voor ${S[3]} geldt ${S[0]}.`, beeld: {scene: 'recept', L: S[0].slice(4), p: goed, F: '0', V: `${goed} is constant`}, samen: `${S[1]} zelf komt niet voor in L. Dus d/dt(∂L/∂${S[1]}′) = 0: ${S[2]} blijft gelijk.`, stappen: [
      keuze('Welke coördinaat komt zelf niet voor in L (alleen de afgeleide)?', S[1], S[1] === 'x' ? ['y'] : [S[0].includes('z') ? 'z' : 'r'], r, {hint: 'Zoek een letter die alleen met een accent voorkomt.'}), keuze(`Wat is ∂L/∂${S[1]}′?`, goed, V, r, {hint: 'Differentieer L naar de snelheid. De plaats houd je vast.', toon: {n: 2}}), keuze('Wat betekent dat?', `${S[2]} is constant`, ['de energie is nul', `de snelheid ${S[1]}′ is altijd nul`, 'er werken geen krachten'], r, {hint: 'Als ∂L/∂q nul is, verandert ∂L/∂q′ niet in de tijd.', toon: {klaar: true}})]};
  },
  kraal(r) {
    const R = kies([.1, .15, .2, .25, .4, .5], r), K0 = kraal(R, 0), u = kies([.7, 1.2, 1.4, 1.6, 2], r), w = Math.round(u * K0.grens * 2) / 2, K = kraal(R, w), h = K.hoek * 180 / PI; if (Math.abs(w / K0.grens - 1) < .06) return MAKERS.kraal(r);
    return {tag: h ? 'nieuw evenwicht' : 'onder de grens', prompt: `Een kraal glijdt zonder wrijving over een hoepel met straal ${k(R)} m. De hoepel draait met ${k(w)} rad/s om zijn verticale middellijn. θ is de hoek vanaf het laagste punt.`, beeld: {scene: 'kraal', R, w, dicht: true}, samen: `De grens ligt bij ω = √(g/R) = ${k(K0.grens)} rad/s. ${h ? `Het nieuwe evenwicht is θ = ${k(h)}°.` : 'De hoepel draait langzamer. Onderin blijft stabiel.'}`, stappen: [
      getal('Bij welke hoeksnelheid wordt het laagste punt labiel?', K0.grens, 'rad/s', 'Voor kleine θ is θ″ = (ω² − g/R)·θ. Het teken wisselt bij ω = √(g/R).', {}, [[G / R, 'Trek nog de wortel.'], [sqrt(R / G), 'Je hebt omgekeerd gedeeld.']]), keuze('Waar kan de kraal nu stabiel in evenwicht zijn?', h ? 'schuin omhoog, links of rechts' : 'alleen in het laagste punt', ['schuin omhoog, links of rechts', 'alleen in het laagste punt', 'in het hoogste punt'], r, {hint: 'Vergelijk ω met de grens.', toon: h ? {} : {dicht: false, klaar: true}}),
      ...(h ? [getal('Bereken de evenwichtshoek.', h, '°', 'ω²·sin θ·cos θ = (g/R)·sin θ. Deel door sin θ: cos θ = g/(ω²·R).', {dicht: false, klaar: true}, [[90 - h, 'Gebruik de cosinus.'], [h * PI / 180, 'Geef het antwoord in graden.']])] : [getal('Bereken de hoekfrequentie van een kleine trilling onderin.', sqrt(G / R - w * w), 'rad/s', 'θ″ = −(g/R − ω²)·θ', {}, [[G / R - w * w, 'Trek nog de wortel.'], [K0.grens, 'Het draaien maakt de trilling langzamer.']])])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
