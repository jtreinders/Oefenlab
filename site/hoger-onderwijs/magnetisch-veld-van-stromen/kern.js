/* Magnetisch veld van stromen – rekenmodel en opgaven (hbo/wo). Geen DOM; getest in bronnen/tests/elektromagnetisme.test.mjs. */
import {MU0, vanaf, leerpad, komma, min, mac, kies, keuze, getal, reeks} from '../elektromagnetisme.js';
export {vanaf, komma};
export const NIVEAUS = [{id: 'ho', naam: 'hbo/wo'}];
export {leesGetal, puntAanwijzing, kloptStap} from '../elektromagnetisme.js';
const k = min, {PI, sin, cos, tan, hypot, abs} = Math;

/* ---------- natuurkunde (SI) ---------- */
/** Lange rechte draad. */
export const draadB = (I, r) => MU0 * I / (2 * PI * r);
/** Recht stuk draad met lengte L; het punt ligt op afstand d naast het midden. */
export const stukB = (I, d, L) => MU0 * I / (4 * PI * d) * L / hypot(d, L / 2);
/** Winding met straal R, op de as, op afstand z van het midden. */
export const lusB = (I, R, z = 0, N = 1) => N * MU0 * I * R * R / (2 * (R * R + z * z) ** 1.5);
/** Dezelfde winding als veelhoek van n rechte stukjes, elk stukje als één punt geteld (Biot-Savart). */
export const lusN = (I, R, z, n) => { const a = R * cos(PI / n), dl = 2 * R * sin(PI / n); return n * MU0 * I * dl * a / (4 * PI * (a * a + z * z) ** 1.5); };
export const spoelB = (N, I, l) => MU0 * N * I / l, ringB = (N, I, r) => MU0 * N * I / (2 * PI * r);
/** Ingesloten stroom en veld bij een coaxkabel: kern met straal a, mantel van b tot c. Zonder b: alleen een dikke draad. */
export const coaxI = (I, r, a, b = Infinity, c = Infinity) => r < a ? I * r * r / (a * a) : r <= b ? I : r < c ? I * (1 - (r * r - b * b) / (c * c - b * b)) : 0;
export const coaxB = (I, r, a, b, c) => r ? MU0 * coaxI(I, r, a, b, c) / (2 * PI * r) : 0;
/** Kracht per meter tussen twee evenwijdige draden; positief is aantrekken. */
export const draadF = (I1, I2, d) => MU0 * I1 * I2 / (2 * PI * d);
/** Moment op een platte spoel; hoek is die tussen de normaal en het veld, in graden. */
export const moment = (N, I, A, B, hoek) => N * I * A * B * sin(hoek * PI / 180);
/** Veld in een plat vlak van draden loodrecht op dat vlak: [[x, y, I], …] in cm, y omlaag. Uitkomst in µT: [rechts, omlaag]. */
export const draadveld = (L, x, y) => L.reduce(([u, v], [a, b, I]) => { const X = x - a, Y = y - b, r2 = Math.max(.09, X * X + Y * Y), s = 20 * I / r2; return [u + s * Y, v - s * X]; }, [0, 0]);
/** Veld van een winding (straal R, as langs x) in een vlak door de as, als som van n stukjes. Schaal: μ₀I/4π = 1. */
export function lusveld(R, x, y, n = 48) { let u = 0, v = 0; for (let i = 0; i < n; i++) { const h = 2 * PI * (i + .5) / n, dx = x, dy = y - R * cos(h), dz = -R * sin(h), r3 = (dx * dx + dy * dy + dz * dz + .01) ** 1.5, ly = -R * sin(h), lz = R * cos(h); u += (ly * dz - lz * dy) / r3; v += lz * dx / r3; } const s = 2 * PI / n; return [u * s, v * s]; }

/* ---------- leerpad ---------- */
const LEVELS = [
  {id: 'draad', titel: 'Velden van draden optellen', ex: 'B = μ₀·I/(2π·r)', desc: 'Bepaal per draad de grootte en de richting. Tel dan op.'},
  {id: 'biot', titel: 'Biot-Savart bij een winding', ex: 'dB = μ₀·I·dℓ/(4π·r²)', desc: 'Bereken het veld in het midden en op de as van een winding.'},
  {id: 'ampere', titel: 'De wet van Ampère', ex: '∮ B · dℓ = μ₀·I', desc: 'Tel de stroom die door een gesloten kring gaat.'},
  {id: 'dik', titel: 'Binnen en buiten een draad', ex: 'B = μ₀·I·r/(2π·a²)', desc: 'Reken aan een dikke draad en een coaxkabel.'},
  {id: 'spoel', titel: 'Spoel en ringspoel', ex: 'B = μ₀·N·I/ℓ', desc: 'Hoe sterk is het veld in een lange spoel of een ring?'},
  {id: 'kracht', titel: 'Krachten en moment', ex: 'τ = N·I·A·B·sin α', desc: 'Bereken de kracht tussen draden en het moment op een winding.'}
];
const MAKERS = {
  draad(r) {
    const I1 = kies([4, 6, 8, 10, 12, 20], r), I2 = kies([2, 5, 6, 10, 15], r), a = kies([2, 4, 5, 8], r), b = kies([2, 5, 10], r), zelfde = r() < .5, B1 = draadB(I1, a / 100) * 1e6, B2 = draadB(I2, b / 100) * 1e6, B = zelfde ? abs(B1 - B2) : B1 + B2; if (zelfde && B < .15 * Math.max(B1, B2)) return MAKERS.draad(r);
    const op = B1 > (zelfde ? B2 : -B2);
    return {tag: 'twee draden', prompt: `Je kijkt tegen twee lange draden aan. De linker draad voert ${I1} A naar je toe. De rechter draad voert ${I2} A ${zelfde ? 'ook naar je toe' : 'van je af'}. Punt P ligt ertussen: ${a} cm van de linker en ${b} cm van de rechter draad. Bereken het veld in P.`, beeld: {scene: 'tussen', I1, I2: zelfde ? I2 : -I2, a, b, dicht: true}, samen: `B = ${k(B1)} ${zelfde ? '−' : '+'} ${k(B2)} → ${k(B)} µT, ${op ? 'omhoog' : 'omlaag'}.`, stappen: [
      getal('Bereken het veld van de linker draad in µT.', B1, 'µT', 'B = μ₀·I/(2π·r), met μ₀ = 4π·10⁻⁷ T·m/A en r in m.', {toon: 1}, [[B1 / 100, 'Reken cm om naar m.'], [B1 * PI, 'Deel door 2π·r. De π valt weg tegen die in μ₀.'], [B1 * 100 / a, 'Deel door r, niet door r².']]),
      getal('Bereken het veld van de rechter draad in µT. Alleen de grootte.', B2, 'µT', 'Gebruik dezelfde formule met de andere stroom en afstand.', {toon: 2}),
      keuze('Hoe staan de twee velden in P ten opzichte van elkaar?', zelfde ? 'tegengesteld' : 'in dezelfde richting', ['tegengesteld', 'in dezelfde richting', 'loodrecht op elkaar'], r, {hint: 'Rechterhand: duim langs de stroom, vingers langs het veld. Stroom naar je toe geeft kringen tegen de klok in.'}),
      getal('Hoe groot is het totale veld in P, in µT?', B, 'µT', zelfde ? 'Trek de kleinste van de grootste af.' : 'Tel de groottes op.', {dicht: false}, [[zelfde ? B1 + B2 : abs(B1 - B2), 'Let op de richtingen.']])]};
  },
  biot(r) {
    const I = kies([.5, 1, 2, 3, 5], r), R = kies([2, 4, 5, 8, 10], r), N = kies([1, 10, 20, 50, 100], r), B0 = lusB(I, R / 100, 0, N) * 1e6;
    if (r() < .5) { const deel = kies([['een halve cirkel', .5, 180], ['een kwart cirkel', .25, 90], ['drie kwart van een cirkel', .75, 270]], r), B = lusB(I, R / 100) * 1e6, W = B * deel[1]; return {tag: 'cirkelboog', prompt: `Een draad volgt ${deel[0]} met straal ${R} cm. De rechte aanvoerdraden wijzen precies naar het middelpunt M. Er loopt ${k(I)} A. Bereken het veld in M.`, beeld: {scene: 'boog', graden: deel[2], R, dicht: true}, samen: `De boog geeft ${deel[2]}/360 van het veld van een hele winding: ${k(W)} µT.`, stappen: [
      keuze('Wat dragen de rechte stukken bij aan het veld in M?', 'niets', ['evenveel als de boog', 'de helft van de boog'], r, {hint: 'Het stukje dℓ en de richting r̂ naar M liggen daar langs dezelfde lijn. Het uitproduct is dan nul.'}),
      getal('Hoe groot zou het veld van een hele winding zijn, in µT?', B, 'µT', 'B = μ₀·I/(2·R)', {}, [[B / PI, 'Dit is een winding, geen rechte draad. De π valt niet weg.'], [B / 100, 'Reken cm om naar m.']]),
      getal('Bereken het veld van de boog in M, in µT.', W, 'µT', 'Alle stukjes liggen even ver van M. Neem het deel van de cirkel.', {dicht: false}, [[B, 'Dat is het veld van de hele winding.']])]}; }
    const z = R * kies([.5, 1, 1.5, 2], r), Bz = lusB(I, R / 100, z / 100, N) * 1e6, s = Math.sqrt(R * R + z * z);
    return {tag: 'op de as', prompt: `Een platte spoel heeft ${N === 1 ? '1 winding' : `${N} windingen`} met straal ${R} cm. De stroom is ${k(I)} A. Bereken het veld in het midden en in punt P op de as, ${k(z)} cm verderop.`, beeld: {scene: 'lus', N: 16, z: z / R, dicht: true}, samen: `In het midden ${k(B0)} µT, in P ${k(Bz)} µT.`, stappen: [
      getal('Bereken het veld in het midden van de spoel, in µT.', B0, 'µT', 'B = μ₀·N·I/(2·R)', {}, [[B0 / PI, 'Dit is een winding, geen rechte draad.'], [B0 / N, 'Vergeet het aantal windingen niet.'], [B0 / 100, 'Reken cm om naar m.']]),
      getal('Hoe ver is het van een stukje draad naar P, in cm?', s, 'cm', 'R en z staan loodrecht op elkaar. Gebruik Pythagoras.', {}, [[R + z, 'Gebruik Pythagoras, niet de som.']]),
      getal('Bereken het veld in P, in µT.', Bz, 'µT', 'B = μ₀·N·I·R²/(2·(R² + z²)^(3/2)). Of: vermenigvuldig het veld in het midden met (R/afstand)³.', {dicht: false}, [[B0 * (R / s) ** 2, 'Ook de schuine richting telt. Daardoor is het een derde macht.'], [B0 * R / s, 'Gebruik de derde macht van R/afstand.']])]};
  },
  ampere(r) {
    const I = reeks(4, () => kies([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8], r)), n = kies([2, 3], r), In = I.slice(0, n).reduce((a, b) => a + b, 0), C = MU0 * In * 1e6; if (!In) return MAKERS.ampere(r);
    return {tag: 'kring om stromen', prompt: `Vier draden staan loodrecht op het beeld. Om ${n} ervan trek je een gesloten kring, tegen de klok in. Bereken ∮ B · dℓ langs die kring.`, beeld: {scene: 'kring', I, n, vorm: true, dicht: true}, samen: `De netto stroom is ${k(In)} A, dus ∮ B · dℓ = ${k(C)} µT·m.`, stappen: [
      getal('Hoeveel stroom gaat er netto door de kring, in A? Naar je toe is positief.', In, 'A', 'Tel alleen de draden binnen de kring. Een punt is naar je toe (+), een kruis van je af (−).', {}, [[I.reduce((a, b) => a + b, 0), 'Tel alleen de draden binnen de kring.'], [I.slice(0, n).reduce((a, b) => a + abs(b), 0), 'Let op de richting: een kruis telt negatief.'], [-In, 'Tegen de klok in hoort bij stroom naar je toe. Die is dus positief.']]),
      getal('Bereken ∮ B · dℓ in µT·m.', C, 'µT·m', '∮ B · dℓ = μ₀·I, met μ₀ = 1,257 µT·m/A.', {dicht: false}, [[C / (2 * PI), 'Je hoeft niet door 2π te delen. Dat doe je pas als je B zoekt op een cirkel.'], [-C, 'Let op het teken.']]),
      keuze('Mag je nu B berekenen door te delen door de lengte van de kring?', 'nee, B is hier niet overal gelijk', ['ja, dat mag bij elke kring', 'ja, want de kring is gesloten'], r, {hint: 'Dat kan alleen als B door symmetrie overal even groot is en langs de kring wijst.'})]};
  },
  dik(r) {
    const I = kies([5, 10, 20, 50, 100], r), a = kies([2, 3, 4, 5], r);
    if (r() < .6) { const r1 = a * kies([.25, .5, .75], r), r2 = a * kies([2, 3, 4], r), Ii = coaxI(I, r1, a), B1 = coaxB(I, r1 / 1000, a / 1000) * 1e3, B2 = coaxB(I, r2 / 1000, a / 1000) * 1e3; return {tag: 'dikke draad', prompt: `Een rechte draad met straal ${a} mm voert ${I} A. De stroom is gelijk verdeeld over de doorsnede. Bereken het veld op ${k(r1)} mm en op ${k(r2)} mm van het midden.`, beeld: {scene: 'rgraf', a, r: r1, kaal: true, dicht: true}, samen: `Binnen: ${k(B1)} mT. Buiten: ${k(B2)} mT.`, stappen: [
      getal(`Hoeveel stroom loopt er binnen een cirkel van ${k(r1)} mm, in A?`, Ii, 'A', 'Het deel van de stroom is het deel van het oppervlak: I·r²/a².', {}, [[I * r1 / a, 'Het oppervlak gaat met het kwadraat van de straal.'], [I, 'Een deel van de stroom loopt buiten de cirkel.']]),
      getal(`Bereken het veld op ${k(r1)} mm in mT.`, B1, 'mT', 'B·2π·r = μ₀·I(binnen). Vul r in meter in.', {}, [[coaxB(I, a / 1000, a / 1000) * 1e3, 'Dat is het veld aan de rand.'], [MU0 * I / (2 * PI * r1 / 1000) * 1e3, 'Neem alleen de stroom binnen de cirkel.'], [B1 * 1000, 'Dat is in µT.']]),
      getal(`Bereken het veld op ${k(r2)} mm in mT.`, B2, 'mT', 'Buiten de draad telt alle stroom mee: B = μ₀·I/(2π·r).', {dicht: false, r: r2}, [[B2 * 1000, 'Dat is in µT.']])]}; }
    const b = a + kies([3, 4, 5], r), c = b + 1, r1 = (a + b) / 2, B1 = draadB(I, r1 / 1000) * 1e3;
    return {tag: 'coaxkabel', prompt: `Een coaxkabel heeft een kern met straal ${a} mm en een mantel van ${b} tot ${c} mm. Door de kern loopt ${I} A heen, door de mantel ${I} A terug.`, beeld: {scene: 'rgraf', a, b, c, r: r1, dicht: true}, samen: `Tussen kern en mantel is B = ${k(B1)} mT. Buiten de kabel is B = 0.`, stappen: [
      getal(`Bereken het veld op ${k(r1)} mm, tussen kern en mantel, in mT.`, B1, 'mT', 'Alleen de stroom in de kern loopt binnen de cirkel.', {}, [[B1 * 1000, 'Dat is in µT.'], [B1 * 2, 'Tel de mantel niet mee. Die ligt buiten de cirkel.']]),
      keuze('Hoe groot is het veld buiten de kabel?', 'nul', ['twee keer zo groot als erbinnen', 'gelijk aan het veld van de kern alleen'], r, {hint: 'Hoeveel stroom gaat er netto door een grote cirkel om de hele kabel?', toon: {dicht: false, r: c + 1}})]};
  },
  spoel(r) {
    const I = kies([.5, 1, 2, 3, 5, 10], r), N = kies([200, 400, 500, 800, 1000, 1500], r);
    if (r() < .5) { const l = kies([10, 20, 25, 40, 50], r), B = spoelB(N, I, l / 100) * 1e3, n = N / l * 100; return {tag: 'lange spoel', prompt: `Een lange spoel heeft ${N} windingen over ${l} cm. De stroom is ${k(I)} A. Bereken het veld binnenin.`, beeld: {scene: 'spoel', dicht: true}, samen: `n = ${k(n)} per meter en B = μ₀·n·I = ${k(B)} mT.`, stappen: [
      getal('Hoeveel windingen zijn er per meter?', n, '/m', 'Deel N door de lengte in meter.', {}, [[N / l, 'Reken cm om naar m.']]),
      getal('Bereken het veld in de spoel in mT.', B, 'mT', 'B = μ₀·n·I', {dicht: false}, [[B * 1000, 'Dat is in µT.'], [B / 2, 'De factor 2 uit de formule van een winding hoort hier niet.']]),
      keuze('Je maakt de spoel twee keer zo lang, met twee keer zo veel windingen. Het veld binnenin …', 'blijft gelijk', ['wordt twee keer zo sterk', 'wordt twee keer zo zwak'], r, {hint: 'Kijk naar het aantal windingen per meter.'})]}; }
    const R = kies([5, 8, 10, 15, 20], r), B = ringB(N, I, R / 100) * 1e3;
    return {tag: 'ringspoel', prompt: `Een ringspoel heeft ${N} windingen. De stroom is ${k(I)} A. Bereken het veld op ${R} cm van het midden van de ring, in de spoel.`, beeld: {scene: 'ring', dicht: true}, samen: `B = μ₀·N·I/(2π·r) = ${k(B)} mT.`, stappen: [
      getal('Hoeveel stroom gaat er door een cirkel in de ringspoel, in A?', N * I, 'A', 'Elke winding gaat één keer door de cirkel. Tel N keer de stroom.', {}, [[I, 'Elke winding telt mee.']]),
      getal('Bereken het veld in mT.', B, 'mT', 'B·2π·r = μ₀·N·I', {dicht: false}, [[B * 1000, 'Dat is in µT.'], [B * 2 * PI, 'Deel door de omtrek 2π·r.'], [B / 100, 'Reken cm om naar m.']]),
      keuze('Hoe groot is het veld in het gat midden in de ring?', 'nul', ['even groot als in de spoel', 'juist het grootst'], r, {hint: 'Hoeveel stroom gaat er door een cirkel in het gat?'})]};
  },
  kracht(r) {
    if (r() < .5) { const I1 = kies([10, 20, 50, 100, 200], r), I2 = kies([10, 20, 40, 100], r), d = kies([2, 4, 5, 10], r), zelfde = r() < .5, B = draadB(I1, d / 100) * 1e6, F = draadF(I1, I2, d / 100) * 1e3; return {tag: 'twee draden', prompt: `Twee lange draden lopen evenwijdig, ${d} cm uit elkaar. De stromen zijn ${I1} A en ${I2} A, in ${zelfde ? 'dezelfde' : 'tegengestelde'} richting. Bereken de kracht per meter.`, beeld: {scene: 'paar', I1, I2: zelfde ? I2 : -I2, d, dicht: true}, samen: `F/ℓ = B·I = ${k(F)} mN per meter. De draden ${zelfde ? 'trekken elkaar aan' : 'stoten elkaar af'}.`, stappen: [
      getal('Hoe sterk is het veld van de eerste draad bij de tweede, in µT?', B, 'µT', 'B = μ₀·I_1/(2π·d)', {}, [[B / 100, 'Reken cm om naar m.']]),
      getal('Bereken de kracht op één meter van de tweede draad, in mN.', F, 'mN', 'F = B·I_2·ℓ, met ℓ = 1 m.', {}, [[F * 1000, 'Dat is in µN.'], [F / 1000, 'Dat is in N.']]),
      keuze('Wat doen de draden?', zelfde ? 'ze trekken elkaar aan' : 'ze stoten elkaar af', ['ze trekken elkaar aan', 'ze stoten elkaar af', 'niets'], r, {hint: 'Stromen in dezelfde richting trekken elkaar aan. Controleer het met de rechterhandregel.', toon: {dicht: false}})]}; }
    const N = kies([10, 20, 50, 100, 200], r), I = kies([.5, 1, 2, 4], r), b = kies([4, 5, 8, 10], r), h = kies([5, 6, 10], r), B = kies([.1, .2, .4, .5], r), al = kies([30, 45, 60, 90], r), mu = N * I * b * h / 1e4, M = moment(N, I, b * h / 1e4, B, al);
    return {tag: 'moment', prompt: `Een rechthoekige spoel van ${b} bij ${h} cm heeft ${N} windingen. Er loopt ${k(I)} A. De spoel staat in een veld van ${k(B)} T. De normaal maakt een hoek van ${al}° met het veld.`, beeld: {scene: 'moment', hoek: al, dicht: true}, samen: `μ = ${k(mu)} A·m² en τ = ${k(M * 1e3)} mN·m.`, stappen: [
      getal('Bereken het magnetisch moment μ in A·m².', mu, 'A·m²', 'μ = N·I·A, met A in m². 1 cm² = 10⁻⁴ m².', {}, [[mu * 100, '1 cm² is 10⁻⁴ m².'], [mu / N, 'Vergeet het aantal windingen niet.']]),
      getal('Bereken het draaimoment in mN·m.', M * 1e3, 'mN·m', 'τ = μ·B·sin α', {dicht: false}, al === 45 ? [[M, 'Dat is in N·m.']] : [[mu * B * cos(al * PI / 180) * 1e3, 'De hoek is die met de normaal. Gebruik de sinus.'], [M, 'Dat is in N·m.']]),
      keuze('In welke stand is het moment nul?', 'als de normaal langs het veld wijst', ['als de normaal loodrecht op het veld staat', 'bij een hoek van 45°'], r, {hint: 'sin 0° = 0'})]};
  }
};
export const {levelsVoor, maakVraag} = leerpad(LEVELS, MAKERS);
