/* Potentiële energie en stabiliteit – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
export const G = 9.81;

/* ---------- natuurkunde ---------- */
/** Landschappen: U in J, x in m, met afgeleiden. bereik = [x0, x1, U0, U1] van de grafiek. */
export const LAND = {
  veer: {naam: 'veer', formule: 'U = ½·k·x², k = 4 N/m', U: x => 2 * x * x, d: x => 4 * x, dd: () => 4, x: [-2, 2], u: [0, 8], min: [0]},
  dubbel: {naam: 'dubbele put', formule: 'U = x⁴ − 2·x²', U: x => x ** 4 - 2 * x * x, d: x => 4 * x ** 3 - 4 * x, dd: x => 12 * x * x - 4, x: [-1.8, 1.8], u: [-1.5, 3], min: [-1, 1], top: [0]},
  binding: {naam: 'binding tussen twee atomen', formule: 'U = 4·(1/x¹² − 1/x⁶)', U: x => 4 * (x ** -12 - x ** -6), d: x => 4 * (-12 * x ** -13 + 6 * x ** -7), dd: x => 4 * (156 * x ** -14 - 42 * x ** -8), x: [.9, 3], u: [-1.2, 1.2], min: [2 ** (1 / 6)]},
  scheef: {naam: 'put met een rand', formule: 'U = 3·x² − x³', U: x => 3 * x * x - x ** 3, d: x => 6 * x - 3 * x * x, dd: x => 6 - 6 * x, x: [-1.4, 3.3], u: [-1, 6], min: [0], top: [2]}
};
/** Keerpunten bij energie E: nulpunten van U − E, links en rechts van x0 (null = geen keerpunt aan die kant binnen het beeld). */
export function keer(L, E, x0) { const zoek = s => { const eind = s < 0 ? L.x[0] : L.x[1], n = 2000; let a = x0; for (let i = 1; i <= n; i++) { const b = x0 + (eind - x0) * i / n; if (L.U(b) > E) { let p = a, q = b; for (let j = 0; j < 50; j++) { const m = (p + q) / 2; L.U(m) > E ? q = m : p = m; } return (p + q) / 2; } a = b; } return null; }; return [zoek(-1), zoek(1)]; }
/** Effectieve potentiaal bij een aantrekkende kracht k/r² (m = 1, k = 1). */
export const Ueff = (r, L) => L * L / (2 * r * r) - 1 / r;
export const baanvorm = (E, L) => ({r0: L * L, e: Math.sqrt(Math.max(0, 1 + 2 * E * L * L)), Emin: -1 / (2 * L * L)});
/** Arbeid in een krachtveld langs een route [[x, y], …]. */
export const VELD = {
  veer: {naam: 'veerkracht', F: (x, y) => [-x, -y], conservatief: true, formule: 'F = (−x, −y)'},
  wervel: {naam: 'draaikolk', F: (x, y) => [-y, x], conservatief: false, formule: 'F = (−y, x)'},
  zwaar: {naam: 'zwaartekracht', F: () => [0, -2], conservatief: true, formule: 'F = (0, −2)'}
};
export const arbeid = (F, p) => p.slice(1).reduce((s, q, i) => { const a = p[i], f = F((a[0] + q[0]) / 2, (a[1] + q[1]) / 2); return s + f[0] * (q[0] - a[0]) + f[1] * (q[1] - a[1]); }, 0);
/** Routes van A(−2, −1) naar B(2, 1). */
export const ROUTE = {boven: u => [-2 + 4 * u, -1 + 2 * u + 1.5 * Math.sin(Math.PI * u)], onder: u => [-2 + 4 * u, -1 + 2 * u - 1.5 * Math.sin(Math.PI * u)]};
/** Zwaartepunt van een staaf met lengte L en dichtheid per lengte λ = λ₀·(1 + q·x/L). */
export const staafCm = (L, q) => L * (1 / 2 + q / 3) / (1 + q / 2);

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'arbeid', titel: 'Arbeid als integraal', ex: 'W = ∫F dx', desc: 'De kracht verandert onderweg. Integreer.'},
  {id: 'route', titel: 'Conservatief of niet?', ex: '∂F_x/∂y = ∂F_y/∂x', desc: 'Hangt de arbeid af van de route?'},
  {id: 'kracht', titel: 'Van potentiaal naar kracht', ex: 'F = −dU/dx', desc: 'Differentieer en let op het minteken.'},
  {id: 'keerpunt', titel: 'Een energiediagram lezen', ex: '½·m·v² = E − U', desc: 'Waar kan het deeltje komen, en hoe snel gaat het daar?'},
  {id: 'evenwicht', titel: 'Evenwicht en kleine trillingen', ex: 'ω = √(U″/m)', desc: 'Zoek het evenwicht, bepaal of het stabiel is en bereken ω.'},
  {id: 'effectief', titel: 'Effectieve potentiaal', ex: 'U_eff = L²/(2·m·r²) + U', desc: 'Maak van een baan in het vlak een probleem in één richting.'},
  {id: 'zwaartepunt', titel: 'Massamiddelpunt', ex: 'x_m = ∫x dm / ∫dm', desc: 'Bereken het massamiddelpunt van losse massa’s en van een staaf.'}
];
export const levelsVoor = () => LEVELS;
const k = komma, mn = x => k(x).replace('-', '−');
const MAKERS = {
  arbeid(r) {
    const n = kies([2, 3], r), a = kies([2, 3, 4, 5, 6], r), x1 = kies([0, 0, 1], r), x2 = x1 + kies([1, 2, 3], r), P = x => a * x ** (n + 1) / (n + 1), W = P(x2) - P(x1), m = kies([1, 2, 4], r), sup = {2: '²', 3: '³', 4: '⁴'};
    const stappen = [getal('Bereken de arbeid.', W, 'J', `De primitieve is ${a}·x${sup[n + 1]}/${n + 1}. Vul de grenzen in.`, {klaar: true}, [[a * x2 ** n * (x2 - x1), 'De kracht is niet constant. Integreer.'], [a * (x2 ** (n + 1) - x1 ** (n + 1)), `Vergeet niet te delen door ${n + 1}.`], [a * (x2 ** n - x1 ** n), 'Je hebt de kracht ingevuld, niet de primitieve.']])];
    if (r() < .5) stappen.push(getal(`Een blok van ${m} kg start uit rust en er is geen wrijving. Bereken de eindsnelheid.`, Math.sqrt(2 * W / m), 'm/s', 'De arbeid is gelijk aan de toename van ½·m·v².', {}, [[2 * W / m, 'Trek nog de wortel.'], [Math.sqrt(W / m), 'Vergeet ½ niet.']]));
    return {tag: 'arbeid', prompt: `Op een blok werkt een kracht F = ${a}·x${sup[n]} (in N, met x in m). Het blok beweegt van x = ${x1} m naar x = ${x2} m.`, beeld: {scene: 'opp', a, n, x1, x2}, samen: `W = ${a}/${n + 1}·(${x2}${sup[n + 1]} − ${x1}${sup[n + 1]}) = ${k(W)} J.${stappen[1] ? ` Dan is v = √(2·W/m) = ${k(Math.sqrt(2 * W / m))} m/s.` : ''}`, stappen};
  },
  route(r) {
    const a = kies([1, 2, 3, 4], r), b = kies([1, 2, 3, 5], r), soort = kies(['ja', 'nee', 'kwad'], r), V = {ja: [`(${a === 1 ? '' : a}y, ${a === 1 ? '' : a}x)`, a, a], nee: [`(${a === 1 ? '' : a}y, −${b === 1 ? '' : b}x)`, a, -b], kwad: [`(${2 * a}x, ${2 * b}y)`, 0, 0]}[soort], cons = V[1] === V[2];
    return {tag: 'route', prompt: `Een kracht in het vlak is F = ${V[0]}, in newton met x en y in meter. Is deze kracht conservatief?`, beeld: {scene: 'lijn', coef: {ja: [0, a, a, 0], nee: [0, a, -b, 0], kwad: [2 * a, 0, 0, 2 * b]}[soort], dicht: true}, samen: `∂F_x/∂y = ${mn(V[1])} en ∂F_y/∂x = ${mn(V[2])}. ${cons ? 'Ze zijn gelijk: de kracht is conservatief.' : 'Ze verschillen: de kracht is niet conservatief.'}`, stappen: [
      getalOfNul('Bereken ∂F_x/∂y.', V[1], 'Neem de eerste component. Differentieer naar y en houd x vast.'), getalOfNul('Bereken ∂F_y/∂x.', V[2], 'Neem de tweede component. Differentieer naar x en houd y vast.', V[2] ? [[-V[2], 'Let op het teken.']] : []),
      keuze('Wat volgt daaruit?', cons ? 'conservatief: de arbeid hangt niet af van de route' : 'niet conservatief: de arbeid hangt af van de route', ['conservatief: de arbeid hangt niet af van de route', 'niet conservatief: de arbeid hangt af van de route'], r, {hint: 'In het vlak is een kracht conservatief als de twee afgeleiden overal gelijk zijn.', toon: {dicht: false}})]};
  },
  kracht(r) {
    const a = kies([1, 2, 3], r), b = kies([2, 4, 5, 6, 8], r), x = kies([-2, -1, 1, 2, 3], r), F = -(3 * a * x * x - b); if (Math.abs(F) < .5) return MAKERS.kracht(r);
    return {tag: 'F = −dU/dx', prompt: `De potentiële energie van een deeltje is U = ${a === 1 ? '' : a + '·'}x³ − ${b}·x, in joule met x in meter. Bereken de kracht op x = ${mn(x)} m.`, beeld: {scene: 'kromme3', a, b, xp: x}, samen: `dU/dx = ${3 * a}·x² − ${b} = ${mn(-F)}. Dus F = ${mn(F)} N, ${F > 0 ? 'naar rechts' : 'naar links'}.`, stappen: [
      getal('Bereken de helling dU/dx op die plek.', -F, 'J/m', `dU/dx = ${3 * a}·x² − ${b}`, {raak: true}, [[a * x ** 3 - b * x || 99, 'Dat is U zelf. Differentieer eerst.'], [3 * a * x * x + b, 'Let op het minteken voor de tweede term.']]), getal('Bereken de kracht F (met teken).', F, 'N', 'F = −dU/dx. Het deeltje wordt de helling af geduwd.', {klaar: true}, [[-F, 'Let op het minteken: de kracht wijst naar lagere U.']]),
      keuze('Welke kant wijst de kracht op?', F > 0 ? 'naar rechts' : 'naar links', ['naar rechts', 'naar links'], r, {hint: 'Een positieve kracht wijst naar rechts.'})]};
  },
  keerpunt(r) {
    const C = kies([2, 4, 8, 10, 20, 50], r), A = kies([.5, 1, 1.5, 2], r), m = kies([.5, 1, 2, 4], r), E = .5 * C * A * A, x = A * kies([.4, .5, .6, .8], r), K = E - .5 * C * x * x, v = Math.sqrt(2 * K / m);
    return {tag: 'energiediagram', prompt: `Een deeltje van ${k(m)} kg beweegt in de potentiaal U = ½·k·x², met k = ${C} N/m. De totale energie is ${k(E)} J.`, beeld: {scene: 'put', C, E, m, xp: x}, samen: `De keerpunten liggen op x = ±${k(A)} m. Op x = ${k(x)} m is v = √(2·(E − U)/m) = ${k(v)} m/s.`, stappen: [
      getal('Bereken het rechter keerpunt.', A, 'm', 'In een keerpunt is v = 0. Dan is E = ½·k·x².', {toonA: true}, [[A * A, 'Trek nog de wortel.'], [Math.sqrt(E / C), 'Vergeet ½ niet.']]), getal(`Hoe groot is de kinetische energie op x = ${k(x)} m?`, K, 'J', 'E_k = E − U. In de grafiek is dat de afstand tussen de lijn E en de kromme U.', {toonK: true}, [[E - K, 'Dat is U. Trek die van E af.']]),
      getal('Bereken de snelheid op die plek.', v, 'm/s', '½·m·v² = E_k', {klaar: true}, [[2 * K / m, 'Trek nog de wortel.'], [Math.sqrt(K / m), 'Vergeet ½ niet.']])]};
  },
  evenwicht(r) {
    const b = kies([2, 4, 8, 9, 16, 18], r), a = kies([1, 2], r), m = kies([.5, 1, 2, 4], r), xe = Math.sqrt(b / (2 * a)), dd = 4 * b, w = Math.sqrt(dd / m), t = r();
    const beeld = {scene: 'dubbelput', a, b, m}, prompt = `De potentiële energie is U = ${a === 1 ? '' : a + '·'}x⁴ − ${b}·x², in joule met x in meter.`;
    if (t < .45) return {tag: 'stabiliteit', prompt: `${prompt} Onderzoek de evenwichten.`, beeld, samen: `dU/dx = ${4 * a}·x³ − ${2 * b}·x = 0 geeft x = 0 en x = ±${k(xe)} m. In x = 0 is U″ = −${2 * b} < 0: labiel.`, stappen: [
      getal('Bereken het evenwicht met x > 0.', xe, 'm', `Zet dU/dx = ${4 * a}·x³ − ${2 * b}·x op nul en deel door x.`, {toonE: true}, [[xe * xe, 'Trek nog de wortel.'], [Math.sqrt(b / a), 'Daar is U = 0. Zoek waar de afgeleide nul is.']]), keuze('Wat voor evenwicht is x = 0?', 'labiel', ['stabiel', 'indifferent', 'geen evenwicht'], r, {hint: `Bereken U″ = ${12 * a}·x² − ${2 * b} in x = 0. Is dat negatief, dan ligt daar een top.`, foutbij: {'geen evenwicht': 'De helling is daar wel nul.'}, toon: {klaar: true}})]};
    return {tag: 'kleine trilling', prompt: `${prompt} Een deeltje van ${k(m)} kg trilt met een kleine amplitude rond het evenwicht x = ${k(xe)} m.`, beeld: {...beeld, toonE: true}, samen: `U″ = ${12 * a}·x² − ${2 * b} = ${dd} N/m. ω = √(U″/m) = ${k(w)} rad/s en T = 2π/ω = ${k(2 * Math.PI / w)} s.`, stappen: [
      getal('Bereken U″ in het evenwicht.', dd, 'N/m', `U″ = ${12 * a}·x² − ${2 * b}. Gebruik x² = ${k(xe * xe)}.`, {}, [[12 * a * xe * xe, `Trek ${2 * b} er nog af.`]]), getal('Bereken de hoekfrequentie ω.', w, 'rad/s', 'U″ speelt de rol van de veerconstante: ω = √(U″/m).', {par: true}, [[dd / m, 'Trek nog de wortel.'], [Math.sqrt(m / dd), 'Je hebt omgekeerd gedeeld.']]), getal('Bereken de trillingstijd.', 2 * Math.PI / w, 's', 'T = 2π/ω', {klaar: true}, [[w / 2 / Math.PI, 'Dat is de frequentie.'], [1 / w, 'Vergeet 2π niet.']])]};
  },
  effectief(r) {
    const L = kies([.8, .9, 1, 1.1, 1.2, 1.3, 1.5], r), B = baanvorm(-.1, L);
    if (r() < .5) return {tag: 'cirkelbaan', prompt: `Een deeltje (m = 1) wordt aangetrokken met U = −1/r. Het impulsmoment is L = ${k(L)}. Alle grootheden zijn hier zonder eenheid. U_eff = L²/(2·r²) − 1/r.`, beeld: {scene: 'effectief', L, E: B.Emin, dicht: true}, samen: `U_eff′ = 0 geeft r = L² = ${k(B.r0)}. Daar is U_eff = −1/(2·L²) = ${mn(B.Emin)}.`, stappen: [
      getal('Bij welke r heeft U_eff een minimum?', B.r0, '', 'U_eff′ = −L²/r³ + 1/r² = 0. Vermenigvuldig met r³.', {}, [[1 / B.r0, 'Je hebt omgekeerd gedeeld.'], [L, 'Kwadrateer L.']]), getal('Bereken U_eff in dat minimum (met teken).', B.Emin, '', 'Vul r = L² in: U_eff = 1/(2·L²) − 1/L².', {dicht: false, klaar: true}, [[-B.Emin, 'Let op het teken: het deeltje is gebonden.'], [2 * B.Emin, 'Vergeet de term L²/(2·r²) niet.']]),
      keuze('Wat voor baan heeft het deeltje met precies deze energie?', 'een cirkel', ['een ellips', 'een parabool', 'een rechte lijn'], r, {hint: 'In het minimum kan r niet veranderen.'})]};
    const s = kies([['een ellips', -.5 * .6], ['een cirkel', -.5], ['een hyperbool', .2], ['een parabool', 0]], r), E = s[1] < 0 ? s[1] / L ** 2 : s[1];
    return {tag: 'soort baan', prompt: `Een deeltje (m = 1) beweegt met L = ${k(L)} in U = −1/r. Zijn energie is E = ${mn(E)}. Het minimum van U_eff is ${mn(B.Emin)}. Alle grootheden zijn zonder eenheid.`, beeld: {scene: 'effectief', L, E, dicht: true}, samen: `E = ${mn(E)}${E > 0 ? ' > 0: het deeltje ontsnapt met snelheid over. De baan is een hyperbool.' : E === 0 ? ': het deeltje ontsnapt net. De baan is een parabool.' : s[0] === 'een cirkel' ? ' is gelijk aan het minimum. Er is maar één r mogelijk: een cirkel.' : ' ligt tussen het minimum en nul. Er zijn twee keerpunten: een ellips.'}`, stappen: [
      keuze('Hoeveel keerpunten heeft r?', E >= 0 ? 'één' : s[0] === 'een cirkel' ? 'geen, r is constant' : 'twee', ['één', 'twee', 'geen, r is constant'], r, {hint: 'Een keerpunt is een snijpunt van de lijn E met de kromme U_eff. Voor grote r gaat U_eff naar nul.'}), keuze('Welke vorm heeft de baan?', s[0], ['een cirkel', 'een ellips', 'een parabool', 'een hyperbool'], r, {hint: 'E < 0 is gebonden, E = 0 ontsnapt net, E > 0 ontsnapt met snelheid over.', toon: {dicht: false, klaar: true}})]};
  },
  zwaartepunt(r) {
    if (r() < .5) { const m = [kies([1, 2, 3, 4], r), kies([1, 2, 3, 5], r), kies([1, 2, 4, 6], r)], x = [0, kies([1, 2, 3], r), kies([4, 5, 6], r)], M = m[0] + m[1] + m[2], X = (m[1] * x[1] + m[2] * x[2]) / M; return {tag: 'losse massa’s', prompt: `Op een lichte staaf zitten drie massa’s: ${m[0]} kg op x = 0, ${m[1]} kg op x = ${x[1]} m en ${m[2]} kg op x = ${x[2]} m. Bereken het massamiddelpunt.`, beeld: {scene: 'wip', m, x}, samen: `x_m = (${m[1]}·${x[1]} + ${m[2]}·${x[2]})/${M} = ${k(X)} m.`, stappen: [
      getal('Bereken Σm·x.', X * M, 'kg·m', 'Vermenigvuldig elke massa met zijn plaats en tel op.', {}, [[x[1] + x[2], 'Weeg elke plaats met zijn massa.']]), getal('Bereken x_m.', X, 'm', `Deel door de totale massa van ${M} kg.`, {klaar: true}, [[(x[1] + x[2]) / 3, 'Dat is het gewone gemiddelde. Weeg met de massa’s.'], [X * M / (m[1] + m[2]), 'De massa op x = 0 telt ook mee in de totale massa.']])]}; }
    const L = kies([.6, .8, 1, 1.2, 1.5, 2, 3], r), q = kies([1, 2, 3, 4], r), X = staafCm(L, q);
    return {tag: 'integreren', prompt: `Een staaf van ${k(L)} m wordt naar rechts toe zwaarder. De massa per lengte is λ = λ₀·(1 + ${q === 1 ? '' : q + '·'}x/L), met x vanaf het linker uiteinde.`, beeld: {scene: 'staaf', L, q}, samen: `De massa is λ₀·L·${k(1 + q / 2)} en ∫x·λ dx = λ₀·L²·${k(1 / 2 + q / 3)}. Dus x_m = ${k(X / L)}·L = ${k(X)} m.`, stappen: [
      keuze('Waar ligt het massamiddelpunt?', 'rechts van het midden', ['precies in het midden', 'links van het midden'], r, {hint: 'Aan welke kant zit de meeste massa?'}), getal('Bereken de massa, als veelvoud van λ₀·L.', 1 + q / 2, '', `Integreer 1 + ${q}·x/L van 0 tot L.`, {}, [[1 + q, 'Dat is de dichtheid aan het eind. Integreer.']]), getal('Bereken x_m in meter.', X, 'm', `Bereken ∫x·(1 + ${q}·x/L) dx = L²·(1/2 + ${q}/3). Deel dat door de massa.`, {klaar: true}, [[L / 2, 'Dat geldt alleen voor een homogene staaf.'], [L * (1 / 2 + q / 3), 'Deel nog door de massa.']])]};
  }
};
/* Een afgeleide kan nul zijn; dan is het een keuzevraag zonder marge. */
function getalOfNul(vraag, x, hint, fouten = []) { return {soort: 'getal', vraag, antwoord: x, eenheid: '', hint, fouten, tol: 0, toon: {}}; }
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
