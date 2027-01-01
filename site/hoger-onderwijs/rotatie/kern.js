/* Draaien van starre lichamen – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/mechanica-hoger-onderwijs.test.mjs. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'hbo', naam: 'hbo/wo'}], vanaf = () => true;
export const G = 9.81;

/* ---------- natuurkunde ---------- */
/** Vormen: I = c·M·maat². rolt: kan van een helling rollen. */
export const VORM = {
  hoepel: {naam: 'hoepel', een: 'een hoepel', c: 1, f: 'M·R²', maat: 'R', rolt: true},
  holbol: {naam: 'holle bol', een: 'een holle bol met een dunne wand', c: 2 / 3, f: '⅔·M·R²', maat: 'R', rolt: true},
  cilinder: {naam: 'cilinder', een: 'een massieve cilinder', c: 1 / 2, f: '½·M·R²', maat: 'R', rolt: true},
  bol: {naam: 'massieve bol', een: 'een massieve bol', c: 2 / 5, f: '⅖·M·R²', maat: 'R', rolt: true},
  eind: {naam: 'staaf, as aan het eind', een: 'een staaf die om zijn uiteinde draait', c: 1 / 3, f: '⅓·M·L²', maat: 'L'},
  midden: {naam: 'staaf, as in het midden', een: 'een staaf die om zijn midden draait', c: 1 / 12, f: 'M·L²/12', maat: 'L'}
};
export const inertie = (m, x, as = 0) => m.reduce((s, q, i) => s + q * (x[i] - as) ** 2, 0);
/** Verschuivingsstelling: staaf (lengte L) of schijf (straal L/2) met de as op afstand d van het midden. */
export const steiner = (vorm, M, L, d) => { const Ic = vorm === 'staaf' ? M * L * L / 12 : M * (L / 2) ** 2 / 2, I = Ic + M * d * d; return {Ic, I, T: d > 0 ? 2 * Math.PI * Math.sqrt(I / (M * G * d)) : Infinity}; };
/** Twee blokken aan een katrol (schijf met massa M): a naar de kant van m1, F1 en F2 de spankrachten. */
export function katrol(m1, m2, M) { const a = (m1 - m2) * G / (m1 + m2 + M / 2); return {a, F1: m1 * (G - a), F2: m2 * (G + a)}; }
/** Rollen zonder slippen op een helling. */
export const rol = (c, hoek) => { const h = hoek * Math.PI / 180; return {a: G * Math.sin(h) / (1 + c), mu: Math.tan(h) * c / (1 + c)}; };
export const rolV = (c, h) => Math.sqrt(2 * G * h / (1 + c));
/** Draaischijf: twee gewichten m op afstand r, rest heeft traagheidsmoment I0. */
export const armen = (I0, m, r) => I0 + 2 * m * r * r;
/** Precessie: Ω = m·g·r/(I·ω). */
export const precessie = (m, r, I, w) => m * G * r / (I * w);

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'inertie', titel: 'Traagheidsmoment', ex: 'I = Σm·r²', desc: 'Bereken het traagheidsmoment van losse massa’s en van bekende vormen.'},
  {id: 'steiner', titel: 'De as verschuiven', ex: 'I = I_z + M·d²', desc: 'Gebruik de verschuivingsstelling en bereken de slingertijd.'},
  {id: 'koppel', titel: 'Moment en hoekversnelling', ex: 'Στ = I·α', desc: 'Breng een wiel op gang en bereken zijn energie.'},
  {id: 'katrol', titel: 'Een katrol met massa', ex: 'a = (m_1 − m_2)·g/(m_1 + m_2 + ½·M)', desc: 'De twee spankrachten zijn nu niet gelijk.'},
  {id: 'rollen', titel: 'Rollen zonder slippen', ex: 'a = g·sin α/(1 + c)', desc: 'Welke vorm is het eerst beneden, en hoe snel gaat hij dan?'},
  {id: 'impulsmoment', titel: 'Behoud van impulsmoment', ex: 'I_1·ω_1 = I_2·ω_2', desc: 'Trek gewichten naar binnen of laat twee schijven koppelen.'},
  {id: 'gyroscoop', titel: 'De gyroscoop', ex: 'Ω = m·g·r/(I·ω)', desc: 'Een draaiend wiel valt niet om, maar zwenkt rond.'}
];
export const levelsVoor = () => LEVELS;
const k = komma, rad = Math.PI / 180;
const MAKERS = {
  inertie(r) {
    if (r() < .5) { const m = [kies([1, 2, 3], r), kies([1, 2, 4], r), kies([2, 3, 5], r)], x = [-kies([2, 3, 4], r) / 10, kies([1, 2, 3], r) / 10, kies([4, 5, 6], r) / 10], I = inertie(m, x), d = m.map((q, i) => q * x[i] ** 2), M = m[0] + m[1] + m[2];
      return {tag: 'losse massa’s', prompt: `Op een lichte staaf zitten drie massa’s: ${m.map((q, i) => `${q} kg op ${k(Math.abs(x[i]))} m`).join(', ')} van de as. Bereken het traagheidsmoment.`, beeld: {scene: 'massas', m, x}, samen: `I = ${m.map((q, i) => `${q}·${k(Math.abs(x[i]))}²`).join(' + ')} = ${k(I)} kg·m².`, stappen: [
        getal(`Bereken eerst de bijdrage van de massa van ${m[2]} kg.`, d[2], 'kg·m²', 'De bijdrage is m·r².', {}, [[m[2] * x[2], 'Kwadrateer de afstand.']]), getal('Bereken het hele traagheidsmoment.', I, 'kg·m²', 'Tel de drie bijdragen op. Ook links van de as is r² positief.', {klaar: true}, [[I - 2 * d[0], 'De bijdrage links telt ook positief mee.'], [M * (m.reduce((a, q, i) => a + q * Math.abs(x[i]), 0) / M) ** 2, 'Kwadrateer elke afstand apart, niet het gemiddelde.']]),
        getal('Hoe groot is de traagheidsstraal √(I/M)?', Math.sqrt(I / M), 'm', `Deel door de totale massa van ${M} kg en trek de wortel.`, {}, [[I / M, 'Trek nog de wortel.']])]}; }
    const v = kies(Object.keys(VORM), r), V = VORM[v], M = kies([.5, 1, 2, 3, 4, 5, 8], r), R = kies([.1, .2, .25, .3, .4, .5], r), L = V.maat === 'L' ? 4 * R : R, I = V.c * M * L * L;
    return {tag: 'bekende vormen', prompt: `Bereken het traagheidsmoment van ${V.een}. De massa is ${k(M)} kg en de ${V.maat === 'L' ? 'lengte' : 'straal'} is ${k(L)} m.`, beeld: {scene: 'vormen', kies: v, dicht: true}, samen: `I = ${V.f} = ${k(I)} kg·m².`, stappen: [
      keuze('Welke formule gebruik je?', V.f, [V.maat === 'L' ? '½·M·L²' : 'M·R²/12', ...Object.values(VORM).filter(q => q.maat === V.maat).map(q => q.f)], r, {hint: 'Hoe verder de massa van de as zit, hoe groter de factor. De hoepel heeft factor 1.', toon: {dicht: false}}), getal('Bereken I.', I, 'kg·m²', `Vul M = ${k(M)} kg en ${V.maat} = ${k(L)} m in.`, {klaar: true}, [[V.c * M * L, `Kwadrateer ${V.maat}.`], [M * L * L, 'Vergeet de factor van deze vorm niet.']])]};
  },
  steiner(r) {
    const vorm = kies(['staaf', 'schijf'], r), M = kies([.5, 1, 2, 3], r), L = kies([.6, .8, 1, 1.2], r), d = L / 2 * kies([.5, .75, 1], r), S = steiner(vorm, M, L, d);
    return {tag: 'verschuiven en slingeren', prompt: `Een homogene ${vorm === 'staaf' ? `staaf van ${k(L)} m` : `schijf met een straal van ${k(L / 2)} m`} heeft een massa van ${k(M)} kg. De as zit op ${k(d)} m van het midden${vorm === 'schijf' ? ' en staat loodrecht op de schijf' : ''}.`, beeld: {scene: 'steiner', vorm, M, L, d}, samen: `I = ${k(S.Ic)} + ${k(M)}·${k(d)}² = ${k(S.I)} kg·m². T = 2π·√(I/(M·g·d)) = ${k(S.T)} s.`, stappen: [
      getal('Bereken het traagheidsmoment om het massamiddelpunt.', S.Ic, 'kg·m²', vorm === 'staaf' ? 'I_z = M·L²/12' : 'I_z = ½·M·R²', {}, [[vorm === 'staaf' ? M * L * L / 3 : M * L * L / 4, vorm === 'staaf' ? 'Dat geldt voor een as aan het eind.' : 'Dat geldt voor een hoepel.'], ...(vorm === 'schijf' ? [[M * L * L / 2, 'Gebruik de straal, niet de diameter.']] : [])]),
      getal('Bereken het traagheidsmoment om de as.', S.I, 'kg·m²', 'I = I_z + M·d²', {ster: true}, [[M * d * d, 'Tel I_z er nog bij op.'], [S.Ic + M * d, 'Kwadrateer d.']]), getal('Het voorwerp slingert met een kleine uitwijking. Bereken de slingertijd.', S.T, 's', 'T = 2π·√(I/(M·g·d)). Hier is d de afstand van de as tot het massamiddelpunt.', {klaar: true}, [[2 * Math.PI * Math.sqrt(d / G), 'Dat is een puntmassa aan een touwtje.'], [S.T / 2 / Math.PI, 'Vergeet 2π niet.']])]};
  },
  koppel(r) {
    const M = kies([2, 4, 5, 8, 10, 20], r), R = kies([.2, .25, .3, .4, .5], r), F = kies([5, 8, 10, 12, 20], r), t = kies([2, 3, 4, 5], r), I = M * R * R / 2, al = F * R / I, w = al * t;
    return {tag: 'wiel op gang', prompt: `Een massieve schijf van ${M} kg met een straal van ${k(R)} m kan zonder wrijving draaien. Je trekt met ${F} N aan een touw dat om de rand zit. De schijf start uit stilstand.`, beeld: {scene: 'wiel', M, R, F}, samen: `I = ${k(I)} kg·m², α = F·R/I = ${k(al)} rad/s². Na ${t} s is ω = ${k(w)} rad/s en E = ½·I·ω² = ${k(.5 * I * w * w)} J.`, stappen: [
      getal('Bereken het moment.', F * R, 'N·m', 'De kracht staat loodrecht op de straal: τ = F·R.', {}, [[F / R, 'Vermenigvuldig met de arm.']]), getal('Bereken de hoekversnelling.', al, 'rad/s²', `α = τ/I, met I = ½·M·R² = ${k(I)} kg·m².`, {}, [[al / 2, 'Je rekent met een hoepel. Dit is een massieve schijf.'], [F / M, 'Dat is de versnelling van een blok. Reken met τ en I.']]),
      getal(`Bereken de hoeksnelheid na ${t} s.`, w, 'rad/s', 'ω = α·t', {klaar: true}, [[al * t * t / 2, 'Dat is de hoek.']]), getal('Bereken de rotatie-energie op dat moment.', .5 * I * w * w, 'J', 'E = ½·I·ω²', {}, [[I * w * w, 'Vergeet ½ niet.'], [.5 * I * w, 'Kwadrateer ω.']])]};
  },
  katrol(r) {
    const m2 = kies([1, 2, 3, 4], r), m1 = m2 + kies([1, 2, 3], r), M = kies([1, 2, 4, 6], r), K = katrol(m1, m2, M), a0 = (m1 - m2) * G / (m1 + m2);
    return {tag: 'katrol met massa', prompt: `Twee blokken van ${m1} kg en ${m2} kg hangen aan een touw over een katrol. De katrol is een massieve schijf van ${M} kg. Het touw slipt niet en er is geen wrijving in de as.`, beeld: {scene: 'katrol', m1, m2, M}, samen: `a = ${m1 - m2}·9,81/${k(m1 + m2 + M / 2)} = ${k(K.a)} m/s². F_1 = ${k(K.F1)} N en F_2 = ${k(K.F2)} N.`, stappen: [
      keuze('Welke spankracht is het grootst?', 'die aan de kant van het zware blok', ['die aan de kant van het lichte blok', 'ze zijn gelijk'], r, {hint: 'De katrol moet sneller gaan draaien. Daar is een netto moment voor nodig.'}), getal('Bereken de versnelling van de blokken.', K.a, 'm/s²', `De schijf telt mee als ½·M = ${k(M / 2)} kg, want I/R² = ½·M.`, {vers: true}, [[a0, 'Dat geldt bij een katrol zonder massa.'], [(m1 - m2) * G / (m1 + m2 + M), 'De schijf telt voor de helft mee.']]),
      getal('Bereken de spankracht aan de kant van het zware blok.', K.F1, 'N', 'F_1 = m_1·(g − a)', {klaar: true}, [[m1 * G, 'Het blok versnelt. De krachten zijn niet in evenwicht.'], [m1 * (G + K.a), 'Dit blok versnelt omlaag.'], [K.F2, 'Dat is de andere kant.']])]};
  },
  rollen(r) {
    const v = kies(['hoepel', 'holbol', 'cilinder', 'bol'], r), V = VORM[v], hoek = kies([10, 15, 20, 25, 30], r), R = rol(V.c, hoek);
    if (r() < .5) return {tag: 'versnelling en wrijving', prompt: `${V.een[0].toUpperCase() + V.een.slice(1)} rolt zonder slippen van een helling van ${hoek}°.`, beeld: {scene: 'race', vormen: [v], hoek, dicht: true}, samen: `c = ${k(V.c)}. a = g·sin ${hoek}°/(1 + c) = ${k(R.a)} m/s². De wrijvingscoëfficiënt moet minstens ${k(R.mu)} zijn.`, stappen: [
      getal('Hoe groot is c = I/(M·R²) voor deze vorm?', V.c, '', `I = ${V.f}`, {}), getal('Bereken de versnelling.', R.a, 'm/s²', 'a = g·sin α/(1 + c)', {}, [[G * Math.sin(hoek * rad), 'Dat is glijden zonder wrijving.'], [G * Math.cos(hoek * rad) / (1 + V.c), 'Gebruik de sinus.']]), getal('Hoe groot moet de wrijvingscoëfficiënt minstens zijn?', R.mu, '', 'F_w = c·M·a en F_n = M·g·cos α. Deel ze: μ = tan α·c/(1 + c).', {klaar: true, dicht: false}, [[Math.tan(hoek * rad), 'Dat is de grens voor een blok dat blijft liggen.']])]};
    const h = kies([.2, .3, .5, .8, 1, 1.5, 2], r), v1 = rolV(V.c, h), w = kies(['hoepel', 'holbol', 'cilinder', 'bol'].filter(q => q !== v), r), W = VORM[w];
    return {tag: 'energie bij rollen', prompt: `${V.een[0].toUpperCase() + V.een.slice(1)} rolt uit stilstand van een helling. Het hoogteverschil is ${k(h)} m. Er is geen slip.`, beeld: {scene: 'race', vormen: [v, w], hoek: 12, dicht: true}, samen: `M·g·h = ½·M·v²·(1 + c) geeft v = √(2·g·h/(1 + c)) = ${k(v1)} m/s. De ${V.c < W.c ? V.naam : W.naam} heeft de kleinste c en wint.`, stappen: [
      getal('Bereken de snelheid onderaan.', v1, 'm/s', `½·M·v² + ½·I·ω² = M·g·h, met ω = v/R. Dus v = √(2·g·h/(1 + c)) met c = ${k(V.c)}.`, {}, [[Math.sqrt(2 * G * h), 'Een deel van de energie gaat naar de draaiing.'], [v1 * v1, 'Trek nog de wortel.']]), getal('Welk deel van de bewegingsenergie zit in de draaiing? Geef een getal tussen 0 en 1.', V.c / (1 + V.c), '', 'Dat deel is c/(1 + c).', {}, [[V.c, 'Deel nog door 1 + c.'], [1 / (1 + V.c), 'Dat is het deel dat in de verplaatsing zit.']]),
      keuze(`Naast dit voorwerp rolt ${W.een}. Wie is het eerst beneden?`, V.c < W.c ? V.naam : W.naam, [V.naam, W.naam, 'ze komen tegelijk aan', 'dat hangt af van de massa'], r, {hint: 'Hoe kleiner c, hoe minder energie er naar de draaiing gaat. Massa en straal vallen weg.', toon: {klaar: true, dicht: false}})]};
  },
  impulsmoment(r) {
    if (r() < .5) { const I0 = kies([1, 1.5, 2, 2.5], r), m = kies([2, 3, 4, 5], r), r1 = kies([.7, .8, .9], r), r2 = kies([.15, .2, .3], r), w1 = kies([1, 2, 3, 4], r), A = armen(I0, m, r1), C = armen(I0, m, r2), w2 = A * w1 / C;
      return {tag: 'armen intrekken', prompt: `Iemand zit op een draaikruk met in elke hand een gewicht van ${m} kg op ${k(r1)} m van de as. De hoeksnelheid is ${w1} rad/s. De gewichten gaan naar ${k(r2)} m. De rest heeft een vast traagheidsmoment van ${k(I0)} kg·m².`, beeld: {scene: 'schaatser', I0, m, r1, r2, w1, dicht: true}, samen: `I_1 = ${k(A)} en I_2 = ${k(C)} kg·m². ω_2 = I_1·ω_1/I_2 = ${k(w2)} rad/s. De energie neemt toe met een factor ${k(A / C)}.`, stappen: [
        getal('Bereken het traagheidsmoment met de armen wijd.', A, 'kg·m²', 'Er zijn twee gewichten: I_1 = I_0 + 2·m·r².', {}, [[I0 + m * r1 * r1, 'Er zijn twee gewichten.'], [2 * m * r1 * r1, `Tel de ${k(I0)} kg·m² van de rest erbij op.`]]), getal('Bereken de nieuwe hoeksnelheid.', w2, 'rad/s', `I_1·ω_1 = I_2·ω_2, met I_2 = ${k(C)} kg·m².`, {klaar: true, dicht: false}, [[w1 * C / A, 'Je hebt omgekeerd gedeeld. Een kleinere I geeft een grotere ω.'], [w1 * Math.sqrt(A / C), 'Niet de energie, maar het impulsmoment blijft gelijk.']]),
        keuze('Wat gebeurt er met de bewegingsenergie?', 'ze neemt toe, want de armen verrichten arbeid', ['ze blijft gelijk, want er werkt geen moment', 'ze neemt af door de kleinere I'], r, {hint: 'E = L²/(2·I). L blijft gelijk en I wordt kleiner.'})]}; }
    const M1 = kies([2, 3, 4, 6], r), M2 = kies([1, 2, 3, 4], r), R = kies([.2, .3, .4], r), w1 = kies([10, 12, 20, 30], r), I1 = M1 * R * R / 2, I2 = M2 * R * R / 2, w = I1 * w1 / (I1 + I2), v = 1 - w / w1;
    return {tag: 'schijven koppelen', prompt: `Een massieve schijf van ${M1} kg draait vrij met ${w1} rad/s. Een stilstaande schijf van ${M2} kg met dezelfde straal van ${k(R)} m valt erop. Na even slippen draaien ze samen.`, beeld: {scene: 'koppeling', M1, M2, R, w1}, samen: `ω = I_1·ω_1/(I_1 + I_2) = ${k(w)} rad/s. Er gaat ${k(100 * v)} % van de energie verloren aan warmte.`, stappen: [
      getal('Bereken het traagheidsmoment van de draaiende schijf.', I1, 'kg·m²', 'I = ½·M·R²', {}, [[2 * I1, 'Dat geldt voor een hoepel.']]), getal('Bereken de gezamenlijke hoeksnelheid.', w, 'rad/s', 'Het impulsmoment blijft gelijk: I_1·ω_1 = (I_1 + I_2)·ω.', {klaar: true}, [[w1 * Math.sqrt(I1 / (I1 + I2)), 'De energie blijft niet gelijk: er is wrijving.'], [w1 * I1 / I2, 'Deel door de som van beide traagheidsmomenten.']]), getal('Hoeveel procent van de energie is omgezet in warmte?', 100 * v, '%', 'E = L²/(2·I). De verhouding is I_1/(I_1 + I_2).', {}, [[100 - 100 * v, 'Dat is het deel dat overblijft.']])]};
  },
  gyroscoop(r) {
    const m = kies([.5, 1, 2, 3], r), R = kies([.1, .15, .2, .3], r), d = kies([.1, .15, .2], r), w = kies([50, 80, 100, 150, 200], r), I = m * R * R, O = precessie(m, d, I, w);
    return {tag: 'precessie', prompt: `Een wiel van ${k(m)} kg draait met ${w} rad/s. De massa zit in de velg, met straal ${k(R)} m. De as steunt aan één kant, op ${k(d)} m van het wiel, en ligt horizontaal.`, beeld: {scene: 'gyro', m, R, d, w}, samen: `L = I·ω = ${k(I * w)} kg·m²/s en τ = m·g·r = ${k(m * G * d)} N·m. Ω = τ/L = ${k(O)} rad/s: één rondje in ${k(2 * Math.PI / O)} s.`, stappen: [
      getal('Bereken het impulsmoment van het wiel.', I * w, 'kg·m²/s', 'Voor een velg is I = m·R². Dan is L = I·ω.', {}, [[I * w / 2, 'Dat is een massieve schijf. Hier zit de massa in de velg.']]), getal('Bereken het moment van de zwaartekracht om het steunpunt.', m * G * d, 'N·m', 'De arm is de afstand van het steunpunt tot het wiel.', {}, [[m * G * R, 'Gebruik de afstand tot het steunpunt, niet de straal.'], [m * d, 'Vergeet g niet.']]), getal('Bereken de hoeksnelheid van de precessie.', O, 'rad/s', 'Ω = τ/L', {klaar: true}, [[1 / O, 'Je hebt omgekeerd gedeeld.']]),
      keuze('Het wiel gaat langzamer draaien. Wat doet de precessie?', 'die wordt sneller', ['die wordt langzamer', 'die blijft gelijk'], r, {hint: 'In Ω = τ/L staat L in de noemer.'})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
