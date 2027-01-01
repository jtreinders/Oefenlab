/* Statica – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. Krachten in N of kN, zoals in de opgave. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
export const G = 9.81;

/* ---------- natuurkunde ---------- */
/** Balk van x = 0 tot L. Steunpunten op a en b, of ingeklemd op x = 0 (vast: true). F: [[x, kracht omlaag], …]; q: [[van, tot, q0, q1], …] (lineair verlopend).
    Geeft de reacties, V(x) (som van de krachten links, omhoog positief) en M(x) (positief = onderkant op trek). */
export function balk({L, a = 0, b = L, vast = false, F = [], q = []}) {
  const Q = q.map(([v, t, q0, q1 = q0]) => ({v, t, q0, q1, R: (q0 + q1) / 2 * (t - v), M: q0 * (t - v) ** 2 / 2 + (q1 - q0) * (t - v) ** 2 / 3})), som = F.reduce((s, [, f]) => s + f, 0) + Q.reduce((s, k) => s + k.R, 0), m0 = F.reduce((s, [x, f]) => s + f * x, 0) + Q.reduce((s, k) => s + k.R * k.v + k.M, 0);
  const RB = vast ? 0 : (m0 - som * a) / (b - a), RA = som - RB, MA = vast ? -m0 : 0, op = vast ? [[0, RA]] : [[a, RA], [b, RB]];
  const deel = (k, x) => { const s = Math.max(0, Math.min(x, k.t) - k.v), h = (k.q1 - k.q0) / (k.t - k.v), R = k.q0 * s + h * s * s / 2, m = k.q0 * s * s / 2 + h * s ** 3 / 6; return [R, m + R * Math.max(0, x - k.t)]; };
  /* kant: −1 = net links van x, +1 = net rechts */
  const V = (x, kant = 1) => { const mee = p => kant > 0 ? p <= x + 1e-9 : p < x - 1e-9; return op.reduce((s, [p, r]) => s + (mee(p) ? r : 0), 0) - F.reduce((s, [p, f]) => s + (mee(p) ? f : 0), 0) - Q.reduce((s, k) => s + deel(k, x)[0], 0); };
  const M = x => MA + op.reduce((s, [p, r]) => s + r * Math.max(0, x - p), 0) - F.reduce((s, [p, f]) => s + f * Math.max(0, x - p), 0) - Q.reduce((s, k) => s + deel(k, x)[1], 0);
  const knik = [...new Set([0, L, ...op.map(o => o[0]), ...F.map(o => o[0]), ...Q.flatMap(k => [k.v, k.t])])].sort((p, r) => p - r), X = []; for (let i = 0; i < knik.length - 1; i++) for (let j = 0; j <= 40; j++) X.push([knik[i] + (knik[i + 1] - knik[i]) * j / 40, j ? j === 40 ? -1 : 1 : 1]);
  const lijnV = X.map(([x, k]) => [x, V(x, k)]), lijnM = X.map(([x]) => [x, M(x)]);
  for (let i = 1; i < lijnV.length; i++) { const [x0, v0] = lijnV[i - 1], [x1, v1] = lijnV[i]; if (v0 * v1 < 0 && x1 > x0) { let p = x0, r = x1; for (let j = 0; j < 40; j++) { const m = (p + r) / 2; V(m) * v0 > 0 ? p = m : r = m; } lijnM.push([p, M(p)]); } }
  lijnM.sort((p, r) => p[0] - r[0]);
  const top = (l, s) => l.reduce((p, r) => s * r[1] > s * p[1] + 1e-9 ? r : p);
  return {RA, RB, MA, som, V, M, lijnV, lijnM, Vmax: top(lijnV, 1), Vmin: top(lijnV, -1), Mmax: top(lijnM, 1), Mmin: top(lijnM, -1)};
}
/** Vakwerken. Knopen [x, y], staven [i, j], A = vast scharnier, B = rol. n = aantal vakken, a = vakbreedte, h = hoogte. */
export const VAKWERK = {
  dak: {naam: 'spant', maak: (n, a, h) => ({knopen: [[0, 0], [a * n, 0], [a * n / 2, h]], staven: [[0, 1], [0, 2], [1, 2]], A: 0, B: 1, onder: [0, 1]})},
  warren: {naam: 'zigzag', maak: (n, a, h) => { const k = [], s = []; for (let i = 0; i <= n; i++) k.push([i * a, 0]); for (let i = 0; i < n; i++) k.push([(i + .5) * a, h]); for (let i = 0; i < n; i++) { s.push([i, i + 1], [i, n + 1 + i], [n + 1 + i, i + 1]); if (i) s.push([n + i, n + 1 + i]); } return {knopen: k, staven: s, A: 0, B: n, onder: Array.from({length: n + 1}, (_, i) => i)}; }},
  pratt: {naam: 'met verticalen', maak: (n, a, h) => { const k = [], s = [], T = i => n + i; for (let i = 0; i <= n; i++) k.push([i * a, 0]); for (let i = 1; i < n; i++) k.push([i * a, h]); for (let i = 0; i < n; i++) s.push([i, i + 1]); for (let i = 1; i < n; i++) { s.push([i, T(i)]); if (i < n - 1) s.push([T(i), T(i + 1)]); } s.push([0, T(1)], [n, T(n - 1)]); for (let i = 1; i < n / 2; i++) s.push([T(i), i + 1]); for (let i = n / 2 + 1; i < n; i++) s.push([T(i), i - 1]); return {knopen: k, staven: s, A: 0, B: n, onder: Array.from({length: n + 1}, (_, i) => i)}; }}
};
/** Lost een stelsel lineaire vergelijkingen op (Gauss met draaien). */
export function los(A, b) {
  const n = b.length, M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-12) return null; for (let j = 0; j < n; j++) if (j !== i) { const f = M[j][i] / M[i][i]; if (f) for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k]; } }
  return M.map((r, i) => r[n] / r[i]);
}
/** Staafkrachten (trek positief) en reacties. last: {knoop: kracht omlaag}. */
export function vakwerk({knopen, staven, A, B}, last) {
  const s = staven.length, n = knopen.length, rij = Array.from({length: 2 * n}, () => Array(2 * n).fill(0)), b = Array(2 * n).fill(0);
  staven.forEach(([i, j], k) => { const dx = knopen[j][0] - knopen[i][0], dy = knopen[j][1] - knopen[i][1], l = Math.hypot(dx, dy); rij[2 * i][k] = dx / l; rij[2 * i + 1][k] = dy / l; rij[2 * j][k] = -dx / l; rij[2 * j + 1][k] = -dy / l; });
  rij[2 * A][s] = 1; rij[2 * A + 1][s + 1] = 1; rij[2 * B + 1][s + 2] = 1; for (const k in last) b[2 * k + 1] = last[k];
  const x = los(rij, b); return {N: x.slice(0, s).map(q => Math.abs(q) < 1e-9 ? 0 : q), Ax: x[s], Ay: x[s + 1], By: x[s + 2]};
}
/** Ladder tegen een gladde muur: hoek met de vloer in graden, s = deel van de ladder waar de persoon staat. */
export function ladder(m, Mp, hoek, s) { const h = hoek * Math.PI / 180, N = (m + Mp) * G, W = (m / 2 + Mp * s) * G / Math.tan(h); return {N, W, mu: W / N}; }
/** Touw om een paal: verhouding van de krachten bij wrijving mu en omslag phi (radialen). */
export const paal = (mu, phi) => Math.exp(mu * phi);

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'moment', titel: 'Het moment van een schuine kracht', ex: 'M = F·r·sin θ', desc: 'Bereken het moment met de arm of met de component.'},
  {id: 'reacties', titel: 'Steunkrachten van een balk', ex: 'ΣF = 0 en ΣM = 0', desc: 'Kies een handig draaipunt en bereken de reacties.'},
  {id: 'verdeeld', titel: 'Verdeelde belasting', ex: 'R = ∫q dx', desc: 'Vervang een verdeelde last door één kracht op de goede plek.'},
  {id: 'lijnen', titel: 'Dwarskracht en buigend moment', ex: 'dM/dx = V', desc: 'Vind het grootste buigend moment in een balk.'},
  {id: 'inklem', titel: 'De ingeklemde balk', ex: 'M_A = F·L + ½·q·L²', desc: 'Een inklemming levert ook een moment.'},
  {id: 'vakwerk', titel: 'Vakwerken: knooppunt en snede', ex: 'ΣF = 0 in elk knooppunt', desc: 'Bereken staafkrachten en zeg of het trek of druk is.'},
  {id: 'ladder', titel: 'Een ladder tegen de muur', ex: 'F_w ≤ μ_s·F_n', desc: 'Wanneer schuift de ladder weg?'},
  {id: 'touw', titel: 'Touw om een paal', ex: 'F_2 = F_1·e^(μ·φ)', desc: 'Met een paar slagen houd je een schip vast.'}
];
export const levelsVoor = () => LEVELS;
const k = komma, rad = Math.PI / 180;
const MAKERS = {
  moment(r) {
    const F = kies([40, 60, 80, 100, 120, 150], r), l = kies([.2, .25, .3, .4, .5], r), h = kies([30, 40, 50, 60, 70, 120, 135], r), M = F * l * Math.sin(h * rad), arm = l * Math.sin(h * rad), nodig = kies([20, 25, 30, 40, 50], r);
    return {tag: 'moment', prompt: `Je trekt met ${F} N aan een steeksleutel van ${k(l)} m. De hoek tussen de sleutel en de kracht is ${h}°.`, beeld: {scene: 'sleutel', F, l, h}, samen: `De arm is ${k(l)}·sin ${h}° = ${k(arm)} m. M = ${F}·${k(arm)} = ${k(M)} N·m.`, stappen: [
      getal('Bereken de arm van de kracht.', arm, 'm', 'De arm is de afstand van het draaipunt tot de werklijn: r·sin θ.', {arm: true}, [[l, 'Dat geldt alleen als de kracht loodrecht staat.'], [Math.abs(l * Math.cos(h * rad)), 'Gebruik de sinus van de hoek met de sleutel.']]), getal('Bereken het moment.', M, 'N·m', 'M = F·arm', {klaar: true}, [[F * l, 'De kracht staat schuin.']]), getal(`De bout moet met ${nodig} N·m vast. Welke kracht is nodig als je loodrecht trekt?`, nodig / l, 'N', 'F = M/r', {}, [[nodig * l, 'Deel door de lengte.']])]};
  },
  reacties(r) {
    if (r() < .5) { const L = kies([4, 5, 6, 8], r), a = kies([1, 1.5, 2], r), a2 = L - kies([1, 1.5], r), F1 = kies([6, 8, 10, 12], r), F2 = kies([4, 5, 9, 15], r), B = balk({L, F: [[a, F1], [a2, F2]]});
      return {tag: 'twee lasten', prompt: `Een balk van ${L} m ligt op steunpunt A (links) en B (rechts). Op ${k(a)} m van A werkt ${F1} kN omlaag, op ${k(a2)} m van A werkt ${F2} kN omlaag. Het gewicht van de balk telt niet mee.`, beeld: {scene: 'balk', L, F: [[a, F1], [a2, F2]], dicht: true}, samen: `Momenten om A: R_B = (${F1}·${k(a)} + ${F2}·${k(a2)})/${L} = ${k(B.RB)} kN. Dan is R_A = ${F1 + F2} − ${k(B.RB)} = ${k(B.RA)} kN.`, stappen: [
        keuze('Je wilt R_B in één keer vinden. Om welk punt neem je de momenten?', 'om A', ['om B', 'om het midden', 'om het punt van de grootste last'], r, {hint: 'Kies het punt waar de andere onbekende kracht geen arm heeft.'}), getal('Bereken R_B.', B.RB, 'kN', `R_B·${L} = ${F1}·${k(a)} + ${F2}·${k(a2)}`, {}, [[(F1 + F2) / 2, 'De lasten staan niet symmetrisch.'], [B.RA, 'Dat is de reactie in A.']]), getal('Bereken R_A.', B.RA, 'kN', 'De som van de verticale krachten is nul.', {dicht: false, klaar: true}, [[B.RB, 'Dat is R_B.']])]}; }
    const b = kies([3, 4, 5], r), u = kies([1, 1.5, 2], r), F = kies([2, 3, 4, 6], r), q = kies([0, 1, 2], r), last = q ? [[0, b, q]] : [], B = balk({L: b + u, b, F: [[b + u, F]], q: last}); if (Math.abs(B.RA) < .3) return MAKERS.reacties(r);
    return {tag: 'overstek', prompt: `Een balk ligt op A (links) en op B, ${b} m verder. Hij steekt ${k(u)} m uit voorbij B. Aan het vrije eind hangt ${F} kN.${q ? ` Tussen A en B ligt een verdeelde last van ${q} kN/m.` : ''}`, beeld: {scene: 'balk', L: b + u, b, F: [[b + u, F]], q: last, dicht: true}, samen: `R_B = ${k(B.RB)} kN en R_A = ${k(B.RA).replace('-', '−')} kN. ${B.RA < 0 ? 'A moet de balk omlaag trekken.' : 'A duwt omhoog.'}`, stappen: [
      getal('Bereken R_B (omhoog positief).', B.RB, 'kN', `Momenten om A: R_B·${b} = ${F}·${k(b + u)}${q ? ` + ${q}·${b}·${k(b / 2)}` : ''}`, {}, [[F + q * b, 'Dat is de totale last. Neem momenten om A.']]), getal('Bereken R_A (omhoog positief).', B.RA, 'kN', 'R_A + R_B is gelijk aan de totale last.', {dicht: false, klaar: true}, [[-B.RA, 'Let op het teken.']]),
      keuze('Wat doet steunpunt A?', B.RA < 0 ? 'het trekt de balk omlaag' : 'het duwt de balk omhoog', ['het trekt de balk omlaag', 'het duwt de balk omhoog', 'het doet niets'], r, {hint: 'Kijk naar het teken van R_A.'})]};
  },
  verdeeld(r) {
    const L = kies([3, 4, 6], r), q = kies([2, 3, 4, 5, 6], r), drie = r() < .55, B = balk({L, q: [[0, L, drie ? 0 : q, q]]}), R = drie ? q * L / 2 : q * L, xr = drie ? 2 * L / 3 : L / 2;
    return {tag: drie ? 'driehoekslast' : 'gelijkmatige last', prompt: drie ? `Op een balk van ${L} m staat een driehoekslast. Die loopt van 0 bij A (links) tot ${q} kN/m bij B (rechts).` : `Op een balk van ${L} m staat een gelijkmatige last van ${q} kN/m. De balk ligt op A (links) en B (rechts).`, beeld: {scene: 'balk', L, q: [[0, L, drie ? 0 : q, q]], dicht: true}, samen: `R = ${k(R)} kN op ${k(xr)} m van A. R_B = ${k(B.RB)} kN en R_A = ${k(B.RA)} kN.`, stappen: [
      getal('Hoe groot is de totale last?', R, 'kN', drie ? 'De oppervlakte van een driehoek: ½·q·L.' : 'De oppervlakte van de rechthoek: q·L.', {}, [[drie ? q * L : q, drie ? 'Het is een driehoek.' : 'Vermenigvuldig met de lengte.']]), getal('Op welke afstand van A werkt de vervangende kracht?', xr, 'm', drie ? 'Het zwaartepunt van een driehoek ligt op twee derde, gerekend vanaf de punt.' : 'In het midden van de last.', {res: true}, [[drie ? L / 2 : L / 3, drie ? 'De last is aan de rechterkant groter.' : 'De last is gelijkmatig.'], [L / 3, 'Vanaf de punt is het twee derde.']]),
      getal('Bereken de reactie in B.', B.RB, 'kN', `Momenten om A: R_B·${L} = ${k(R)}·${k(xr)}`, {dicht: false, klaar: true}, [[R / 2 === B.RB ? NaN : R / 2, 'De last is niet symmetrisch.'], [R, 'Dat is de hele last.']])]};
  },
  lijnen(r) {
    if (r() < .5) { const L = kies([4, 5, 6, 8], r), a = kies([1, 2, 1.5], r), F = kies([6, 8, 10, 12, 20], r), B = balk({L, F: [[a, F]]}); return {tag: 'puntlast', prompt: `Een balk van ${L} m ligt op A (links) en B (rechts). Op ${k(a)} m van A werkt een kracht van ${F} kN omlaag.`, beeld: {scene: 'balk', L, F: [[a, F]]}, samen: `R_A = ${k(B.RA)} kN. M_max = R_A·${k(a)} = ${k(B.Mmax[1])} kN·m, onder de last.`, stappen: [
      getal('Bereken de dwarskracht net rechts van A.', B.RA, 'kN', `Daar werkt links van de snede alleen R_A = ${F}·${k(L - a)}/${L}.`, {toonV: true}, [[B.RB, 'Dat is de reactie in B.'], [F / 2, 'De last staat niet in het midden.']]), keuze('Waar is het buigend moment het grootst?', 'onder de last', ['in het midden van de balk', 'bij A', 'bij B'], r, {hint: 'M is extreem waar V van teken wisselt.'}), getal('Bereken het grootste buigend moment.', B.Mmax[1], 'kN·m', 'Kijk links van de snede: M = R_A·x.', {klaar: true}, [[F * a, 'Gebruik de reactie, niet de last.'], [F * L / 4, 'Dat geldt alleen voor een last in het midden.']])]}; }
    const L = kies([4, 5, 6, 8, 10], r), q = kies([2, 3, 4, 5, 8], r), x = L * kies([.1, .2, .25], r), B = balk({L, q: [[0, L, q]]});
    return {tag: 'gelijkmatige last', prompt: `Een balk van ${L} m ligt op A (links) en B (rechts) en draagt een gelijkmatige last van ${q} kN/m.`, beeld: {scene: 'balk', L, q: [[0, L, q]], snede: x}, samen: `V(${k(x)}) = ${k(B.RA)} − ${q}·${k(x)} = ${k(B.V(x))} kN. M_max = q·L²/8 = ${k(B.Mmax[1])} kN·m.`, stappen: [
      getal(`Bereken de dwarskracht op ${k(x)} m van A.`, B.V(x), 'kN', `V = R_A − q·x, met R_A = ½·q·L = ${k(B.RA)} kN.`, {toonV: true}, [[B.RA, 'Trek het deel van de last links van de snede eraf.'], [q * x, 'Dat is de last links van de snede.']]), getal('Op welke afstand van A is V nul?', L / 2, 'm', 'Zet R_A − q·x op nul.', {}), getal('Bereken het grootste buigend moment.', B.Mmax[1], 'kN·m', 'M is de oppervlakte onder de dwarskrachtenlijn tot aan het midden.', {klaar: true}, [[q * L * L / 4, 'De oppervlakte is een driehoek.'], [q * L * L / 2, 'Dat geldt voor een ingeklemde balk.']])]};
  },
  inklem(r) {
    const L = kies([1.5, 2, 2.5, 3, 4], r), F = kies([1, 2, 3, 4, 5], r), q = kies([0, 1, 2, 3], r), B = balk({L, vast: true, F: [[L, F]], q: q ? [[0, L, q]] : []});
    return {tag: q ? 'puntlast en verdeelde last' : 'puntlast', prompt: `Een balkon is een balk van ${k(L)} m die links is ingeklemd. Aan het vrije eind werkt ${F} kN omlaag.${q ? ` Over de hele lengte ligt ${q} kN/m.` : ''}`, beeld: {scene: 'balk', L, vast: true, F: [[L, F]], q: q ? [[0, L, q]] : [], dicht: true}, samen: `R_A = ${k(B.RA)} kN en het inklemmoment is ${F}·${k(L)}${q ? ` + ½·${q}·${k(L)}²` : ''} = ${k(-B.MA)} kN·m. De bovenkant staat op trek.`, stappen: [
      getal('Bereken de verticale reactie in de inklemming.', B.RA, 'kN', q ? 'Tel de puntlast en q·L op.' : 'Er is maar één steunpunt.', {}, q ? [[F + q, 'Vermenigvuldig q met de lengte.']] : [[F / 2, 'Er is maar één steunpunt.']]), getal('Hoe groot is het moment in de inklemming?', -B.MA, 'kN·m', q ? 'F heeft arm L. De resultante q·L heeft arm ½·L.' : 'De arm van F is L.', {dicht: false, klaar: true}, q ? [[F * L + q * L * L, 'De arm van de verdeelde last is ½·L.'], [F * L, 'De verdeelde last telt ook mee.']] : []),
      keuze('Aan welke kant zit in gewapend beton hier de wapening?', 'bovenin', ['onderin', 'in het midden', 'dat maakt niet uit'], r, {hint: 'Het vrije eind zakt. Welke kant wordt uitgerekt? Beton kan slecht tegen trek.'})]};
  },
  vakwerk(r) {
    const t = r(), F = kies([6, 8, 10, 12, 20], r);
    if (t < .4) { const br = kies([4, 6, 8], r), h = kies([1.5, 2, 3], r), T = VAKWERK.dak.maak(1, br, h), R = vakwerk(T, {2: F}), hoek = Math.atan(2 * h / br) / rad; return {tag: 'knooppunt', prompt: `Een spant is ${br} m breed en ${k(h)} m hoog. In de top werkt ${F} kN omlaag. De schuine staven maken een hoek van ${k(hoek)}° met de horizontale staaf.`, beeld: {scene: 'vakwerk', soort: 'dak', n: 1, a: br, h, last: {2: F}, dicht: true}, samen: `N_schuin = −${k(F / 2)}/sin ${k(hoek)}° = ${k(R.N[1]).replace('-', '−')} kN (druk). De horizontale staaf: ${k(R.N[0])} kN (trek).`, stappen: [
      getal('Bereken de reactie in A.', F / 2, 'kN', 'De constructie en de last zijn symmetrisch.', {}), getal('Hoe groot is de kracht in een schuine staaf (zonder teken)?', -R.N[1], 'kN', 'Verticaal evenwicht in knoop A: N·sin α = R_A.', {}, [[F / 2 * Math.sin(hoek * rad), 'Deel door de sinus.'], [F / 2 / Math.cos(hoek * rad), 'Gebruik de sinus voor het verticale deel.']]), getal('Hoe groot is de kracht in de horizontale staaf?', R.N[0], 'kN', 'Horizontaal evenwicht in knoop A: de component N·cos α.', {dicht: false, klaar: true}, [[-R.N[1], 'Neem de horizontale component.']]),
      keuze('Trek of druk?', 'schuin druk, horizontaal trek', ['schuin trek, horizontaal druk', 'allebei druk', 'allebei trek'], r, {hint: 'De schuine staven duwen de steunpunten uit elkaar.'})]}; }
    const a = kies([2, 3, 4], r), h = kies([1.5, 2, 3], r);
    if (t < .75) { const T = VAKWERK.warren.maak(4, a, h), R = vakwerk(T, {2: F}), zoek = (i, j) => T.staven.findIndex(s => s.includes(i) && s.includes(j)), on = zoek(1, 2), bo = zoek(6, 7), di = zoek(6, 2); return {tag: 'snede', prompt: `Een vakwerk heeft vier vakken van ${a} m en is ${k(h)} m hoog. In het midden hangt ${F} kN. Je maakt een snede door het tweede vak: door de onderstaaf, een diagonaal en de bovenstaaf.`, beeld: {scene: 'vakwerk', soort: 'warren', n: 4, a, h, last: {2: F}, merk: [on, bo, di], snede: 1.75, dicht: true}, samen: `Onderstaaf: ${k(F / 2)}·${k(1.5 * a)}/${k(h)} = ${k(R.N[on])} kN (trek). Bovenstaaf: ${k(F / 2)}·${2 * a}/${k(h)} = ${k(-R.N[bo])} kN (druk).`, stappen: [
      getal('Bereken de kracht in de onderstaaf.', R.N[on], 'kN', `Neem momenten om het bovenste knooppunt, op ${k(1.5 * a)} m van A. Daar snijden de andere twee staven elkaar.`, {}, [[F / 2, 'Dat is de reactie. Reken met momenten.'], [F / 2 * 1.5 * a, 'Deel nog door de hoogte.']]), getal('Hoe groot is de kracht in de bovenstaaf (zonder teken)?', -R.N[bo], 'kN', `Neem momenten om het onderste knooppunt in het midden, op ${2 * a} m van A.`, {dicht: false, klaar: true}, [[R.N[on], 'Het draaipunt ligt nu verder naar rechts.']]), keuze('Staat de bovenstaaf op trek of op druk?', 'druk', ['trek', 'geen van beide'], r, {hint: 'Het vakwerk buigt door als een balk. De bovenkant wordt korter.'})]}; }
    const T = VAKWERK.pratt.maak(4, a, h), R = vakwerk(T, {2: F}), ve = T.staven.findIndex(s => s.includes(2) && s.includes(6)), on = T.staven.findIndex(s => s.includes(0) && s.includes(1));
    return {tag: 'nulstaven', prompt: `In dit vakwerk met vier vakken van ${a} m en hoogte ${k(h)} m hangt ${F} kN aan het middelste knooppunt onderin. De middelste verticale staaf is gemarkeerd.`, beeld: {scene: 'vakwerk', soort: 'pratt', n: 4, a, h, last: {2: F}, merk: [ve], dicht: true}, samen: `In het knooppunt boven de middelste verticaal werken verder alleen horizontale staven. Dus is N = 0. De eerste onderstaaf: ${k(F / 2)}·${a}/${k(h)} = ${k(R.N[on])} kN.`, stappen: [
      keuze('Hoe groot is de kracht in de gemarkeerde staaf?', 'nul', ['gelijk aan de last', 'de helft van de last'], r, {hint: 'Kijk naar het knooppunt aan de bovenkant. Welke staven komen daar samen? Werkt daar een last?'}), getal('Bereken de kracht in de eerste onderstaaf links.', R.N[on], 'kN', `Neem knoop A. De schuine staaf heeft verticaal ${k(F / 2)} kN. De verhouding horizontaal : verticaal is ${a} : ${k(h)}.`, {dicht: false, klaar: true}, [[F / 2 * h / a, 'Draai de verhouding om.'], [F / 2, 'Houd rekening met de helling.']])]};
  },
  ladder(r) {
    const m = kies([8, 10, 12, 15], r), M = kies([60, 70, 80, 90], r), h = kies([50, 55, 60, 65, 70, 75], r), s = kies([.25, .5, .75, 1], r), Z = ladder(m, M, h, s);
    return {tag: 'ladder', prompt: `Een ladder van ${m} kg staat onder ${h}° met de vloer tegen een gladde muur. Iemand van ${M} kg staat op ${s === 1 ? 'de top' : `${k(100 * s)} % van de lengte, gerekend vanaf de vloer`}.`, beeld: {scene: 'ladder', m, M, h, s, dicht: true}, samen: `F_n = ${k(Z.N)} N, F_muur = ${k(Z.W)} N. Nodig: μ_s ≥ ${k(Z.mu)}.`, stappen: [
      getal('Bereken de normaalkracht van de vloer.', Z.N, 'N', 'De muur is glad en duwt alleen horizontaal. Verticaal werken verder alleen de gewichten.', {}, [[M * G, 'De ladder zelf weegt ook iets.']]), getal('Bereken de kracht van de muur.', Z.W, 'N', `Momenten om de voet: F_muur·L·sin ${h}° = (½·m + ${k(s)}·M)·g·L·cos ${h}°. L valt weg.`, {}, [[(m / 2 + M * s) * G * Math.tan(h * rad), 'Draai sinus en cosinus om.'], [(m + M * s) * G / Math.tan(h * rad), 'Het gewicht van de ladder grijpt in het midden aan.']]),
      getal('Hoe groot moet de wrijvingscoëfficiënt bij de vloer minstens zijn?', Z.mu, '', 'De wrijving is even groot als de kracht van de muur. Deel door F_n.', {dicht: false, klaar: true}, [[1 / Z.mu, 'Je hebt omgekeerd gedeeld.']])]};
  },
  touw(r) {
    const mu = kies([.2, .25, .3, .35, .4], r), n = kies([.5, 1, 1.5, 2, 3], r), F1 = kies([50, 80, 100, 150, 200], r), v = paal(mu, 2 * Math.PI * n);
    if (r() < .6) return {tag: 'vasthouden', prompt: `Een touw ligt ${n === .5 ? 'een halve slag' : `${k(n)} ${n === 1 ? 'slag' : 'slagen'}`} om een paal. De wrijvingscoëfficiënt is ${k(mu)}. Jij houdt het losse eind vast met ${F1} N.`, beeld: {scene: 'paal', mu, n, F1}, samen: `φ = ${k(2 * Math.PI * n)} rad. F_2 = ${F1}·e^${k(mu * 2 * Math.PI * n)} = ${k(F1 * v)} N.`, stappen: [
      getal('Hoe groot is de omslaghoek in radialen?', 2 * Math.PI * n, 'rad', 'Eén slag is 2π radialen.', {}, [[360 * n, 'Reken in radialen.'], [Math.PI * n, 'Eén hele slag is 2π.']]), getal('Welke kracht kan het andere eind hoogstens hebben voordat het touw slipt?', F1 * v, 'N', 'F_2 = F_1·e^(μ·φ)', {klaar: true}, [[F1 / v, 'De grote kracht staat aan de andere kant.'], [F1 * (1 + mu * 2 * Math.PI * n), 'De groei is exponentieel.']])]};
    const F2 = kies([2000, 5000, 10000, 20000], r), nn = Math.log(F2 / F1) / mu / 2 / Math.PI;
    return {tag: 'aantal slagen', prompt: `Een schip trekt met ${F2 / 1000} kN aan een touw. Jij kunt ${F1} N houden. De wrijvingscoëfficiënt tussen touw en paal is ${k(mu)}.`, beeld: {scene: 'paal', mu, n: Math.min(5, nn), F1, dicht: true}, samen: `μ·φ = ln(${F2}/${F1}) = ${k(Math.log(F2 / F1))}. φ = ${k(nn * 2 * Math.PI)} rad: ${k(nn)} slagen.`, stappen: [
      getal('Bereken ln(F_2/F_1).', Math.log(F2 / F1), '', 'Gebruik de natuurlijke logaritme.', {}, [[Math.log10(F2 / F1), 'Dat is de logaritme met grondtal 10.']]), getal('Hoeveel slagen zijn minstens nodig? Rond niet af op een geheel getal.', nn, '', 'φ = ln(F_2/F_1)/μ. Deel door 2π.', {klaar: true, dicht: false}, [[nn * 2 * Math.PI, 'Dat is de hoek in radialen.']])]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
