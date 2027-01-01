/* Raaklijn en oppervlakte – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/raaklijn-en-oppervlakte.test.mjs.
   Een beweging m langs een rechte lijn is {k: [[t, v], …]} (tussen de punten verandert v gelijkmatig)
   of {ve, tau} (vallen met luchtweerstand: v = ve·(1 − e^(−t/tau))). s in m, v in m/s, t in s. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'havo', naam: 'havo/vwo', ook: ['vwo']}];
export const vanaf = (nv, min) => nv === 'vwo' || min !== 'vwo';
const k = komma, min = x => k(x).replace('-', '−');

/* ---------- natuurkunde ---------- */
export const G = 9.81;
const deel = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return i; };
/** Snelheid op tijd t. */
export function V(m, t) { if (m.ve) return m.ve * (1 - Math.exp(-t / m.tau)); const K = m.k, i = deel(K, t), [a, p] = K[i], [b, q] = K[i + 1]; return p + (q - p) * (Math.min(t, b) - a) / (b - a); }
/** Versnelling op tijd t; op een knik geldt het stuk ervoor. */
export function A(m, t) { if (m.ve) return m.ve / m.tau * Math.exp(-t / m.tau); const K = m.k, i = deel(K, t); return (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]); }
/** Afgelegde afstand: de oppervlakte onder de (v,t)-lijn van 0 tot t. */
export function S(m, t) { if (m.ve) return m.ve * (t - m.tau * (1 - Math.exp(-t / m.tau))); let s = 0; for (let i = 0; i < m.k.length - 1; i++) { const [a, p] = m.k[i], b = Math.min(t, m.k[i + 1][0]); if (b <= a) break; s += (p + V(m, b)) / 2 * (b - a); } return s; }
/** Steilheid van de snijlijn tussen t1 en t2 in het (s,t)-diagram: de gemiddelde snelheid. */
export const vgem = (m, t1, t2) => (S(m, t2) - S(m, t1)) / (t2 - t1);
export const eind = m => m.ve ? 4 * m.tau : m.k.at(-1)[0];

/* ---------- opgaven ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoeveel meter rijdt de auto in die tijd/, /\|Hoe vind je de snelheid/, /\|Hoeveel meter rijdt de auto tijdens het optrekken/, /\|Wat geeft de steilheid/, /\|Hoeveel seconden duurt/, /\|Bereken de eindsnelheid/, /\|Hoeveel meter is de bal/];
export const LEVELS = [
  {id: 'gemiddeld', titel: 'Gemiddelde snelheid uit een diagram', ex: 'v_gem = Δs / Δt', desc: 'Lees twee punten af en bereken de snelheid ertussen.'},
  {id: 'raaklijn', titel: 'Snelheid op één moment', ex: 'raaklijn in het (s,t)-diagram', desc: 'Bepaal de snelheid met een raaklijn.'},
  {id: 'oppervlak', titel: 'Afstand uit het (v,t)-diagram', ex: 'oppervlakte = afstand', desc: 'Verdeel de oppervlakte in driehoeken en rechthoeken.'},
  {id: 'versnelling', titel: 'Versnelling uit het (v,t)-diagram', ex: 'a = Δv / Δt', desc: 'Gebruik de steilheid of een raaklijn.'},
  {id: 'lezen', titel: 'Diagrammen vertalen', ex: '(s,t) en (v,t)', desc: 'Wat doet de auto in elk deel?'},
  {id: 'versneld', titel: 'Rekenen met versnelde bewegingen', ex: 's = ½ · a · t²', desc: 'Vallen, optrekken en remmen.'},
  {id: 'film', titel: 'Meten in een filmpje', ex: 'beeldjes en schaal', desc: 'Van pixels naar meters en meters per seconde.'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const MAKERS = {
  gemiddeld(nv, r) {
    const v0 = kies([0, 0, 4], r), a = kies([1, 2, 3], r), m = {k: [[0, v0], [6, v0 + 6 * a]]}, t1 = kies([0, 2], r), t2 = kies([4, 6], r), ds = S(m, t2) - S(m, t1), g = ds / (t2 - t1);
    return {tag: 'snijlijn', prompt: `Een auto trekt op. Je ziet het (s,t)-diagram. Bepaal de gemiddelde snelheid tussen t = ${t1} s en t = ${t2} s.`, beeld: {scene: 'raak', m, g: 'st', snij: [t1, t2], dicht: true}, samen: `v_gem = Δs/Δt = ${k(ds)}/${t2 - t1} = ${k(g)} m/s.`, stappen: [
      getal('Hoeveel meter rijdt de auto in die tijd?', ds, 'm', 'Lees s af op beide tijdstippen. Trek de waarden van elkaar af.', {dicht: false}, t1 ? [[S(m, t2), 'Trek de beginplaats eraf.']] : [], {tol: .04}),
      getal('Bereken de gemiddelde snelheid in m/s.', g, 'm/s', 'v_gem = Δs/Δt', {klaar: true}, [[S(m, t2) / t2, 'Gebruik Δs en Δt, niet s en t.'], [V(m, t2), 'Dat is de snelheid aan het eind.']], {tol: .04})]};
  },
  raaklijn(nv, r) {
    const rem = r() < .4, a = kies([1, 2, 3, 4], r), P = kies(rem ? [2, 3] : [2, 3, 4], r), m = rem ? {k: [[0, 6 * a], [6, 0]]} : {k: [[0, 0], [6, 6 * a]]}, v = V(m, P);
    return {tag: 'raaklijn', prompt: `Een auto ${rem ? 'remt af' : 'trekt op'}. Bepaal de snelheid op t = ${P} s uit het (s,t)-diagram.`, beeld: {scene: 'raak', m, g: 'st', P, dicht: true}, samen: `De raaklijn op t = ${P} s heeft een steilheid van ${k(v)} m/s.`, stappen: [
      keuze(`Hoe vind je de snelheid op precies t = ${P} s?`, 'Teken de raaklijn en bepaal de steilheid.', ['Lees s af en deel door t.', 'Bepaal de oppervlakte onder de lijn.', 'Lees s af bij dat tijdstip.'], r, {hint: 'De snelheid verandert steeds. Je zoekt de steilheid in één punt.', foutbij: {'Lees s af en deel door t.': 'Dat geeft de gemiddelde snelheid vanaf de start.', 'Bepaal de oppervlakte onder de lijn.': 'De oppervlakte gebruik je bij een (v,t)-diagram.'}, toon: {dicht: false}}),
      getal('Bepaal de snelheid in m/s met de raaklijn.', v, 'm/s', 'Kies twee punten op de raaklijn die ver uit elkaar liggen. Deel Δs door Δt.', {klaar: true}, [[S(m, P) / P, 'Dat is de gemiddelde snelheid vanaf de start.']], {tol: .08})]};
  },
  oppervlak(nv, r) {
    const v = kies([6, 8, 10, 12, 15, 20], r), t1 = kies([2, 3, 4], r), t2 = kies([3, 4, 5], r), rem = nv === 'vwo' || r() < .5, t3 = kies([2, 4], r), m = {k: [[0, 0], [t1, v], [t1 + t2, v], ...(rem ? [[t1 + t2 + t3, 0]] : [])]}, T = eind(m), s = S(m, T), g = s / T;
    return {tag: 'afstand', prompt: `Een auto trekt op en rijdt dan een tijdje met ${v} m/s.${rem ? ' Daarna remt de auto tot stilstand.' : ''} Bepaal de afstand uit het (v,t)-diagram.`, beeld: {scene: 'opp', m, dicht: true}, samen: `De oppervlakte onder de lijn is ${k(s)} m. v_gem = ${k(s)}/${T} = ${k(g)} m/s.`, stappen: [
      getal('Hoeveel meter rijdt de auto tijdens het optrekken?', v * t1 / 2, 'm', 'De oppervlakte van een driehoek is ½ · basis · hoogte.', {deel: 1}, [[v * t1, 'Dat is een rechthoek. Hier zie je een driehoek.']]),
      getal('Hoeveel meter rijdt de auto in totaal?', s, 'm', `Tel de driehoek${rem ? 'en' : ''} en de rechthoek op.`, {dicht: false}, [[v * T, 'De auto rijdt niet de hele tijd met de hoogste snelheid.'], [v * t2, 'Tel ook het optrekken mee.']]),
      getal('Bereken de gemiddelde snelheid in m/s.', g, 'm/s', 'v_gem = totale afstand / totale tijd', {klaar: true}, [[v / 2, 'De auto rijdt niet de hele tijd gelijkmatig sneller. Gebruik de totale afstand.']])]};
  },
  versnelling(nv, r) {
    if (r() < .5) { const ve = kies([10, 20, 30, 40, 50], r), tau = kies([1, 2, 4, 5], r), m = {ve, tau}, a = ve / tau;
      return {tag: 'raaklijn', prompt: 'Een karretje trekt steeds minder snel op door de luchtweerstand. Je ziet het (v,t)-diagram. Bepaal de versnelling op t = 0 s.', beeld: {scene: 'raak', m, g: 'vt', P: 0, dicht: true}, samen: `De raaklijn op t = 0 s gaat door (${k(tau)}; ${ve}). a = ${ve}/${k(tau)} = ${k(a)} m/s².`, stappen: [
        keuze('Wat geeft de steilheid van een (v,t)-diagram?', 'de versnelling', ['de snelheid', 'de afstand', 'de kracht'], r, {hint: 'De steilheid zegt hoeveel m/s er per seconde bij komt.', toon: {dicht: false}}),
        getal('Bepaal de versnelling op t = 0 s in m/s².', a, 'm/s²', 'Kies een punt ver weg op de raaklijn. a = Δv/Δt', {klaar: true}, [[V(m, 4 * tau) / 4 / tau, 'Gebruik de raaklijn, niet de kromme zelf.'], [1 / a, 'Deel Δv door Δt, niet andersom.']], {tol: .08})]}; }
    const v1 = kies([0, 5, 10], r), a = kies([-2, -1.5, 1, 1.5, 2, 2.5, 3], r), t1 = 2, t2 = kies([4, 6], r), v0 = a < 0 ? v1 + 15 : v1, m = {k: [[0, v0], [t1, v0], [t1 + t2, v0 + a * t2], [t1 + t2 + 2, v0 + a * t2]]};
    return {tag: 'steilheid', prompt: `Je ziet het (v,t)-diagram van een auto. Hoe groot is de versnelling tussen t = ${t1} s en t = ${t1 + t2} s?`, beeld: {scene: 'raak', m, g: 'vt', snij: [t1, t1 + t2], dicht: true}, samen: `a = Δv/Δt = ${min(a * t2)}/${t2} = ${min(a)} m/s².`, stappen: [
      keuze('Wat doet de auto in die tijd?', a > 0 ? 'versnellen' : 'vertragen', ['versnellen', 'vertragen', 'met een constante snelheid rijden', 'stilstaan'], r, {hint: 'Kijk of de lijn omhoog of omlaag gaat.', toon: {dicht: false}}),
      getal(`Hoe groot is de ${a > 0 ? 'versnelling' : 'vertraging'} in m/s²?${a > 0 ? '' : ' Geef een positief getal.'}`, Math.abs(a), 'm/s²', 'a = Δv/Δt', {klaar: true}, [[Math.abs(v0 + a * t2) / (t1 + t2), 'Gebruik de verandering van v en van t.']], {tol: .05})]};
  },
  lezen(nv, r) {
    const v = kies([4, 6, 8, 10], r), soort = kies([0, 1, 2], r), g = kies(['st', 'vt'], r);
    const m = [{k: [[0, 0], [3, v], [6, v], [9, 0]]}, {k: [[0, v], [3, v], [6, 2 * v], [9, 2 * v]]}, {k: [[0, v], [3, 0], [6, 0], [9, v]]}][soort], doe = [['trekt op', 'rijdt met een constante snelheid', 'remt af'], ['rijdt met een constante snelheid', 'versnelt', 'rijdt met een constante, hogere snelheid'], ['remt af', 'staat stil', 'trekt op']][soort], D = ['A', 'B', 'C'], i = Math.floor(r() * 3), hoe = g === 'st' ? 'Kijk naar de steilheid. Hoe steiler, hoe sneller.' : 'De hoogte van de lijn is hier de snelheid.';
    const af = [0, 1, 2].map(j => S(m, 3 * j + 3) - S(m, 3 * j)), beste = D[af.indexOf(Math.max(...af))], uniek = af.filter(x => Math.abs(x - Math.max(...af)) < 1e-9).length === 1;
    return {tag: `(${g[0]},t)-diagram`, prompt: `Je ziet het (${g[0]},t)-diagram van een auto, in drie delen: A, B en C.`, beeld: {scene: 'raak', m, g, delen: true, dicht: true}, samen: `De auto ${doe[0]} (A), ${doe[1]} (B) en ${doe[2]} (C).`, stappen: [
      keuze(`Wat doet de auto in deel ${D[i]}?`, doe[i], [...doe, 'staat stil', 'remt af', 'trekt op'].filter((x, j, a) => a.indexOf(x) === j && !(doe[i] === 'versnelt' && x === 'trekt op') && !(doe[i] === 'trekt op' && x === 'versnelt') && !(doe[i].startsWith('rijdt') && x.startsWith('rijdt'))).slice(0, 4), r, {hint: hoe}),
      uniek ? keuze('In welk deel legt de auto de grootste afstand af?', `deel ${beste}`, D.map(x => `deel ${x}`), r, {hint: g === 'st' ? 'Vergelijk hoeveel s in elk deel toeneemt.' : 'Vergelijk de oppervlakte onder de lijn.', toon: {dicht: false}}) : keuze('In welke delen legt de auto dezelfde afstand af?', 'deel A en deel C', ['deel A en deel B', 'deel B en deel C'], r, {hint: 'Vergelijk de oppervlakte onder de (v,t)-lijn.', toon: {dicht: false}})]};
  },
  versneld(nv, r) {
    const w = kies(['val', 'op', 'rem'], r);
    if (w === 'val') { const t = kies([.6, .8, 1, 1.2, 1.5, 2], r), m = {k: [[0, 0], [t, G * t]]}, s = S(m, t); return {tag: 'vrije val', prompt: `Een steen valt ${k(t)} s vanaf stilstand. Reken zonder luchtweerstand, met g = 9,81 m/s².`, beeld: {scene: 'opp', m, dicht: true}, samen: `v = g·t = ${k(G * t)} m/s en s = ½·g·t² = ${k(s)} m.`, stappen: [
      getal('Bereken de eindsnelheid in m/s.', G * t, 'm/s', 'v = g·t', {}, [[G * t * t, 'Kwadrateer t niet bij de snelheid.']]), getal('Bereken de afstand in m.', s, 'm', 's = ½·g·t². Dat is de oppervlakte van de driehoek.', {dicht: false, klaar: true}, [[2 * s, 'Vergeet ½ niet.'], [G * t / 2, 'Kwadrateer t.']])]}; }
    const v = kies([10, 15, 20, 25, 30], r), a = kies(w === 'op' ? [2, 2.5, 4, 5] : [4, 5, 8, 10], r), t = v / a, m = {k: w === 'op' ? [[0, 0], [t, v]] : [[0, v], [t, 0]]}, s = v * t / 2;
    return {tag: w === 'op' ? 'optrekken' : 'remweg', prompt: w === 'op' ? `Een motor trekt op van 0 tot ${v} m/s. De versnelling is ${k(a)} m/s².` : `Een auto rijdt ${v} m/s en remt met een vertraging van ${k(a)} m/s² tot stilstand.`, beeld: {scene: 'opp', m, dicht: true}, samen: `t = Δv/a = ${k(t)} s en s = ½·${v}·${k(t)} = ${k(s)} m.`, stappen: [
      getal(`Hoeveel seconden duurt het ${w === 'op' ? 'optrekken' : 'remmen'}?`, t, 's', 'a = Δv/Δt, dus Δt = Δv/a', {}, [[a / v, 'Deel de snelheid door de versnelling.'], [v * a, 'Deel, niet vermenigvuldigen.']]), getal('Bereken de afstand in m.', s, 'm', 'Gebruik de oppervlakte onder de (v,t)-lijn, of s = v_gem·t.', {dicht: false, klaar: true}, [[v * t, 'De snelheid is niet steeds maximaal. Neem het gemiddelde.']])]};
  },
  film(nv, r) {
    const fps = kies([25, 30, 50, 60], r), px = kies([80, 100, 120, 160], r), n = kies([1, 2, 5], r), d = kies([24, 36, 48, 60, 72], r), t = n / fps, s = d / px, v = s / t;
    if (v > 25 || v < .8) return MAKERS.film(nv, r);
    return {tag: 'videometen', prompt: `Een film heeft ${fps} beeldjes per seconde. Een meterstok van 1,00 m is in beeld ${px} pixels lang. De bal schuift in ${n === 1 ? 'één beeldje' : n + ' beeldjes'} ${d} pixels op.`, beeld: {scene: 'film', px, d, n, fps, dicht: true}, samen: `Δs = ${d}/${px} = ${k(s)} m, Δt = ${n}/${fps} = ${k(t)} s, dus v = ${k(v)} m/s.`, stappen: [
      getal('Hoeveel meter is de bal opgeschoven?', s, 'm', `${px} pixels is 1,00 m.`, {}, [[px / d, 'Deel de verschuiving door de lengte van de stok.'], [d / 100, `Hier is ${px} pixels 1 m.`]]),
      getal('Hoeveel seconden duurt dat?', t, 's', `Eén beeldje duurt 1/${fps} s.`, {}, [[1 / fps, 'Let op het aantal beeldjes.'], [fps / n, 'Dat is omgekeerd.']]),
      getal('Bereken de snelheid in m/s.', v, 'm/s', 'v = Δs/Δt', {klaar: true, dicht: false}, [[s * t, 'Deel de afstand door de tijd.']], {tol: .03})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
