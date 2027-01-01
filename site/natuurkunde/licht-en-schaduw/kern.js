/* Licht en schaduw – meetkunde van lichtstralen en opgaven. Geen DOM; getest in bronnen/tests/licht-en-schaduw.test.mjs.
   Punten zijn [x, y] in beeldpunten: x naar rechts, y naar beneden. */
import {leesGetal, getalGoed, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {leesGetal, puntAanwijzing};
export const NIVEAUS = [{id: 'ob', naam: 'klas 1-2'}, {id: 'bb', naam: 'basis', extra: 'de grootte van een schaduw berekenen en het gezichtsveld'}, {id: 'kb', naam: 'kader', extra: 'de grootte van een schaduw berekenen, het gezichtsveld en terugrekenen bij een spiegel'}, {id: 'gt', naam: 'gl/tl', extra: 'de grootte van een schaduw berekenen, het gezichtsveld en terugrekenen bij een spiegel'}];
const volg = NIVEAUS.map(n => n.id);
export const vanaf = (nv, min) => volg.indexOf(nv) >= volg.indexOf(min);
export const komma = x => String(+(+x).toFixed(2)).replace('.', ',');
export const kloptStap = (st, x) => getalGoed({antwoord: st.antwoord, tol: st.exact ? 0 : .05, streng: st.exact, niveau: st.exact ? undefined : 'vmbo'}, x);
export const schrijf = (t, nv) => vanaf(nv, 'kb') ? t : String(t).replace(/ · /g, ' × ').replace(/ \/ /g, ' : ');

/* ---------- schaduw ---------- */
/** Waar komt de lijn van a door b uit op de verticale lijn x? */
export const door = ([ax, ay], [bx, by], x) => ay + (by - ay) * (x - ax) / (bx - ax);
/** Schaduw [boven, onder] op het scherm van een puntlamp. v = {x, boven, onder}. */
export const schaduw = (lamp, v, scherm) => [door(lamp, [v.x, v.boven], scherm), door(lamp, [v.x, v.onder], scherm)];
/** Hoeveel van de lampen zie je vanaf hoogte y op het scherm? Geeft per lamp true of false. */
export const ziet = (lampen, v, scherm, y) => lampen.map(l => { const [a, b] = schaduw(l, v, scherm); return y < a || y > b; });
export const zone = z => z.every(Boolean) ? 'licht' : z.some(Boolean) ? 'halfschaduw' : 'kernschaduw';
/** Kernschaduw en halfschaduw op het scherm als stukken [van, tot, soort]. groot: één grote lamp van lamp 1 tot lamp 2. */
export function stukken(lampen, v, scherm, boven, onder, groot = false) {
  const S = lampen.map(l => schaduw(l, v, scherm)), grens = [boven, ...S.flat().filter(y => y > boven && y < onder), onder].sort((a, b) => a - b), uit = [];
  const alles = [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[1]))];
  for (let i = 1; i < grens.length; i++) { const m = (grens[i - 1] + grens[i]) / 2; let s = zone(ziet(lampen, v, scherm, m)); if (groot && s === 'licht' && m > alles[0] && m < alles[1]) s = 'halfschaduw';
    if (uit.at(-1)?.[2] === s) uit.at(-1)[1] = grens[i]; else uit.push([grens[i - 1], grens[i], s]); }
  return uit;
}
/* ---------- spiegel ---------- */
/** Spiegelbeeld van p in de lijn x = s ('v') of y = s ('h'). */
export const spiegelbeeld = ([x, y], s, stand = 'v') => stand === 'v' ? [2 * s - x, y] : [x, 2 * s - y];
/** Punt op de spiegel waar het licht van p naar het oog weerkaatst. */
export function raakpunt(p, oog, s, stand = 'v') { const b = spiegelbeeld(p, s, stand); if (stand === 'v') { const t = (s - oog[0]) / (b[0] - oog[0]); return [s, oog[1] + (b[1] - oog[1]) * t]; } const t = (s - oog[1]) / (b[1] - oog[1]); return [oog[0] + (b[0] - oog[0]) * t, s]; }
/** Ziet het oog punt p via een spiegel op y = s van x = a tot x = b? */
export const zietVia = (oog, p, s, a, b) => { const r = raakpunt(p, oog, s, 'h')[0]; return r >= a && r <= b; };

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Hoe groot is de hoek van inval/, /\|Hoe ver achter de spiegel/, /\|Hoe ver staat .* nu/, /\|Hoe ver is de \S+ van de spiegel/, /\|Hoeveel keer zo ver/];
export const LEVELS = [
  {id: 'bron', titel: 'Hoe zie je iets?', ex: 'lichtbron of weerkaatst licht', desc: 'Is het een lichtbron? En hoe komt het licht in je oog?', min: 'ob'},
  {id: 'schaduw', titel: 'De schaduw verandert', ex: 'lamp dichterbij: schaduw groter', desc: 'Voorspel wat er met de schaduw gebeurt.', min: 'ob'},
  {id: 'half', titel: 'Kernschaduw en halfschaduw', ex: 'welke lampen zie je?', desc: 'Kijk vanaf een punt op het scherm terug naar de lampen.', min: 'ob'},
  {id: 'grootte', titel: 'Hoe groot is de schaduw?', ex: 'schaduw = factor · voorwerp', desc: 'Reken met afstanden.', min: 'bb'},
  {id: 'spiegelwet', titel: 'De spiegelwet', ex: 'hoek i = hoek t', desc: 'Bereken de hoek van inval en van terugkaatsing.', min: 'ob'},
  {id: 'beeld', titel: 'Het spiegelbeeld', ex: 'even ver achter de spiegel', desc: 'Bereken waar het spiegelbeeld is.', min: 'ob'},
  {id: 'veld', titel: 'Het gezichtsveld', ex: 'wie zie je in de spiegel?', desc: 'Gebruik het spiegelbeeld om dat uit te zoeken.', min: 'bb'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const kies = (a, r) => a[Math.floor(r() * a.length)], tussen = (a, b, r) => a + r() * (b - a);
const hussel = (a, r) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const keuze = (vraag, goed, fout, r, extra = {}) => ({soort: 'keuze', vraag, goed, opties: hussel([goed, ...fout], r), ...extra});
const getal = (vraag, antwoord, eenheid, hint, toon, fouten = [], extra = {}) => ({soort: 'getal', vraag, antwoord, eenheid, hint, toon, fouten: fouten.filter(([x]) => Number.isFinite(x) && Math.abs(x - antwoord) > .12 * Math.abs(antwoord)), ...extra});
const k = komma, hoofd = t => t[0].toUpperCase() + t.slice(1);
export const BRONNEN = [['de zon', 1], ['de maan', 0], ['een kaarsvlam', 1], ['een spiegel', 0], ['het scherm van je telefoon', 1], ['de reflector van een fiets', 0], ['een vuurvliegje', 1], ['een wit vel papier', 0], ['een bliksemflits', 1], ['een planeet', 0], ['een brandende ledlamp', 1], ['een glanzende auto', 0], ['een ster', 1], ['een geel hesje', 0]];
const ONDER = 262, BOVEN = 24, SCHERM = 440;
const SCH = {   // [vraag, wat er met de schaduw gebeurt, foute antwoorden, begin, eind, reden]
  lampdichter: ['Je schuift de lamp dichter naar het voorwerp toe.', 'de schaduw wordt groter', {lx: 40}, {lx: 110}, 'De stralen langs de randen lopen dan verder uit elkaar.'],
  lampweg: ['Je schuift de lamp verder van het voorwerp af.', 'de schaduw wordt kleiner', {lx: 120}, {lx: 30}, 'De stralen langs de randen lopen dan minder uit elkaar.'],
  voorwerpscherm: ['Je schuift het voorwerp dichter naar het scherm toe.', 'de schaduw wordt kleiner', {vx: 200}, {vx: 350}, 'Het voorwerp staat dan verder van de lamp. Het houdt een kleiner deel van het licht tegen.'],
  voorwerplamp: ['Je schuift het voorwerp dichter naar de lamp toe.', 'de schaduw wordt groter', {vx: 300}, {vx: 170}, 'Het voorwerp houdt dan een groter deel van het licht tegen.'],
  hoger: ['Je zet de lamp hoger.', 'de schaduw schuift omlaag', {ly: 143}, {ly: 80}, 'Licht gaat rechtdoor. Komt het van hoger, dan komt de schaduw lager.'],
  lager: ['Je zet de lamp lager.', 'de schaduw schuift omhoog', {ly: 143}, {ly: 206}, 'Licht gaat rechtdoor. Komt het van lager, dan komt de schaduw hoger.']
};
const GEVOLG = ['de schaduw wordt groter', 'de schaduw wordt kleiner', 'de schaduw schuift omlaag', 'de schaduw schuift omhoog'];
const G = {
  bron(nv, r) {
    const [ding, br] = kies(BRONNEN, r), zelf = `het licht komt van ${ding} zelf en gaat naar je oog`, via = `licht van een lichtbron kaatst terug op ${ding} en gaat naar je oog`, oog = `er gaat licht van je oog naar ${ding}`;
    return {tag: 'zien', prompt: `Je kijkt naar ${ding}.`, beeld: {scene: 'zien', aan: true, open: true, leeg: true}, samen: `${hoofd(ding)} is ${br ? 'een lichtbron' : 'geen lichtbron'}: ${br ? zelf : via}.`, stappen: [
      keuze(`Is ${ding} een lichtbron?`, br ? 'ja' : 'nee', [br ? 'nee' : 'ja'], r, {hint: 'Een lichtbron maakt zelf licht. Zou je het zien in een helemaal donkere kamer?'}),
      keuze(`Hoe zie je ${ding}?`, br ? zelf : via, [br ? via : zelf, oog], r, {hint: 'Je ziet iets als er licht van dat ding in je oog komt.', foutbij: {[oog]: 'Je ogen geven geen licht. Ze vangen het op.'}, toon: {leeg: false, bron: !!br, ding: true}})]};
  },
  schaduw(nv, r) {
    const s = kies(Object.keys(SCH), r), [q, goed, a, b, reden] = SCH[s], lengte = kies([54, 60, 66], r), begin = {scene: 'schaduw', lx: 50, ly: 143, vx: 230, h: lengte, ...a}, fout = hussel(GEVOLG.filter(x => x !== goed), r).slice(0, 2);
    const stuur = {...begin, ...b};
    return {tag: 'schaduw', prompt: `Een lamp schijnt op een voorwerp van ${lengte / 6} cm hoog. ${q} Wat gebeurt er met de schaduw op het scherm?`, beeld: begin, samen: `${hoofd(goed)}. ${reden}`, stappen: [keuze('Wat zie je op het scherm?', goed, fout, r, {hint: 'Denk aan de twee stralen die net langs de randen gaan. Waar komen ze uit?', toon: stuur})]};
  },
  half(nv, r) {
    const doel = kies(['licht', 'halfschaduw', 'kernschaduw', 'halfschaduw'], r); let B, y, z;
    for (;;) { const l1 = tussen(60, 120, r), l2 = l1 + tussen(50, 110, r), vx = tussen(190, 280, r), m = tussen(120, 165, r), h = tussen(60, 100, r), v = {x: vx, boven: m - h / 2, onder: m + h / 2}, L = [[44, l1], [44, l2]];
      y = tussen(BOVEN + 12, ONDER - 12, r); z = ziet(L, v, SCHERM, y); const rand = Math.min(...L.flatMap(l => schaduw(l, v, SCHERM)).map(q => Math.abs(q - y)));
      if (zone(z) === doel && rand > 9) { B = {scene: 'half', l1, l2, vx, vy: m, h, P: y}; break; } }
    const naam = z[0] && z[1] ? 'allebei de lampen' : z[0] ? 'alleen de bovenste lamp' : z[1] ? 'alleen de onderste lamp' : 'geen van de lampen', namen = ['allebei de lampen', 'alleen de bovenste lamp', 'alleen de onderste lamp', 'geen van de lampen'], wat = {licht: 'in het volle licht', halfschaduw: 'in de halfschaduw', kernschaduw: 'in de kernschaduw'};
    return {tag: 'halfschaduw', prompt: 'Twee lampen schijnen op een voorwerp. Punt P ligt op het scherm. Kijk vanaf P terug naar de lampen.', beeld: B, samen: `Vanaf P zie je ${naam}. P ligt ${wat[doel]}.`, stappen: [
      keuze('Welke lampen kun je zien vanaf P?', naam, namen.filter(x => x !== naam), r, {hint: 'Trek een rechte lijn van P naar elke lamp. Zit het voorwerp ertussen?', toon: {lijnen: true}}),
      keuze('Waar ligt P dus?', wat[doel], Object.values(wat).filter(x => x !== wat[doel]), r, {hint: 'Geen lamp te zien: kernschaduw. Een deel te zien: halfschaduw. Alles te zien: volle licht.', toon: {klaar: true}})]};
  },
  grootte(nv, r) {
    const gt = vanaf(nv, 'gt'), fac = kies(gt ? [1.5, 2, 2.5, 3, 4] : [2, 3, 4, 5], r), a = kies([10, 20, 30, 40], r), b = a * fac, h = kies([4, 6, 8, 10, 12, 15], r), S = h * fac, om = gt && r() < .4;
    const B = {scene: 'grootte', fac, a, b, h, S, weg: om ? 'h' : 'S'}, f1 = getal('Hoeveel keer zo ver is het van de lamp naar het scherm?', fac, '', 'Deel de afstand lamp–scherm door de afstand lamp–voorwerp.', {}, [[a / b, 'Je hebt het omgekeerd. Deel de grote afstand door de kleine.'], [fac - 1, 'Neem de hele afstand van de lamp tot het scherm.']]);
    if (om) return {tag: 'schaduw', prompt: `Een voorwerp staat ${a} cm van een lampje. Het scherm staat ${k(b)} cm van het lampje. De schaduw is ${k(S)} cm hoog. Bereken de hoogte van het voorwerp.`, beeld: B, samen: `De factor is ${k(fac)}. Het voorwerp is ${k(S)} / ${k(fac)} = ${k(h)} cm hoog.`, stappen: [f1, getal('Hoe hoog is het voorwerp?', h, 'cm', 'Het voorwerp is kleiner dan de schaduw. Deel door de factor.', {weg: ''}, [[S * fac, 'Je hebt vermenigvuldigd. Het voorwerp is kleiner dan de schaduw.']])]};
    return {tag: 'schaduw', prompt: `Een voorwerp van ${h} cm hoog staat ${a} cm van een lampje. Het scherm staat ${k(b)} cm van het lampje. Hoe hoog is de schaduw?`, beeld: B, samen: `De factor is ${k(b)} / ${a} = ${k(fac)}. De schaduw is ${k(fac)} · ${h} = ${k(S)} cm hoog.`, stappen: [f1, getal('Hoe hoog is de schaduw?', S, 'cm', 'De schaduw is net zoveel keer groter. Vermenigvuldig.', {weg: ''}, [[h / fac, 'Je hebt gedeeld. De schaduw is groter dan het voorwerp.'], [h + b - a, 'Je hebt opgeteld. Gebruik de factor.']])]};
  },
  spiegelwet(nv, r) {
    const i = 5 * Math.floor(tussen(3, 16, r)), t = r(), B = {scene: 'spiegel', i}, slot = `De hoek van terugkaatsing is even groot: ${i}°.`;
    const tg = getal('Hoe groot is de hoek van terugkaatsing?', i, '°', 'De spiegelwet: hoek t is gelijk aan hoek i.', {klaar: true}, [[90 - i, 'Dit is de hoek met de spiegel. De hoek meet je vanaf de normaal.'], [2 * i, 'Dit is de hoek tussen de twee stralen.']], {exact: true});
    if (t < .35 || i === 45) return {tag: 'spiegelwet', prompt: `Een lichtstraal valt op een spiegel. De hoek tussen de straal en de normaal is ${i}°.`, beeld: {...B, geg: 'i'}, samen: slot, stappen: [tg]};
    if (t < .75 || !vanaf(nv, 'kb')) return {tag: 'spiegelwet', prompt: `Een lichtstraal valt op een spiegel. De hoek tussen de straal en de spiegel is ${90 - i}°.`, beeld: {...B, geg: 's'}, samen: `Hoek i = 90° − ${90 - i}° = ${i}°. ${slot}`, stappen: [getal('Hoe groot is de hoek van inval?', i, '°', 'De normaal staat loodrecht op de spiegel. Samen zijn de hoeken 90°.', {geg: 'i'}, [[90 - i, 'Dit is de hoek met de spiegel. De hoek van inval meet je vanaf de normaal.']], {exact: true}), tg]};
    return {tag: 'spiegelwet', prompt: `Een lichtstraal kaatst terug op een spiegel. De hoek tussen de invallende en de teruggekaatste straal is ${2 * i}°.`, beeld: {...B, geg: 'samen', klaar: true}, samen: `De normaal ligt precies in het midden: ${2 * i}° / 2 = ${i}°.`, stappen: [getal('Hoe groot is de hoek van inval?', i, '°', 'De twee hoeken zijn even groot. De normaal ligt in het midden.', {geg: 'i'}, [[90 - i, 'Dit is de hoek met de spiegel.'], [90 - 2 * i, 'Trek niet af. Deel de hoek door twee.']], {exact: true})]};
  },
  beeld(nv, r) {
    const d = kies([.5, .8, 1, 1.2, 1.5, 2, 2.5, 3], r), t = r(), naam = kies(['Sam', 'Noor', 'Ali', 'Lin', 'Bo', 'Yara'], r);
    if (t < .4) return {tag: 'spiegelbeeld', prompt: `${naam} staat ${k(d)} m voor een spiegel. Hoe ver is het van ${naam} naar het spiegelbeeld?`, beeld: {scene: 'afstand', d}, samen: `Het spiegelbeeld is ${k(d)} m achter de spiegel. Samen is dat ${k(2 * d)} m.`, stappen: [
      getal('Hoe ver achter de spiegel is het spiegelbeeld?', d, 'm', 'Even ver achter de spiegel als het voorwerp ervoor staat.', {beeld: true}, [[2 * d, 'Dat is de hele afstand. De vraag gaat over de afstand tot de spiegel.']]), getal(`Hoe ver is het van ${naam} naar het spiegelbeeld?`, 2 * d, 'm', 'Tel de twee afstanden op.', {klaar: true}, [[d, 'Dat is alleen het stuk tot de spiegel.']])]};
    if (t < .7 || !vanaf(nv, 'kb')) { const s = kies(d < 1 ? [.1, .2] : [.2, .3, .4], r), n = +(d - s).toFixed(2); return {tag: 'spiegelbeeld', prompt: `${naam} staat ${k(d)} m voor een spiegel en loopt ${k(s)} m naar de spiegel toe. Hoe ver is ${naam} daarna van het spiegelbeeld?`, beeld: {scene: 'afstand', d}, samen: `${naam} staat nu ${k(n)} m voor de spiegel. Het spiegelbeeld ook. Samen ${k(2 * n)} m.`, stappen: [
      getal(`Hoe ver staat ${naam} nu voor de spiegel?`, n, 'm', 'Trek de gelopen afstand af.', {d: n}, [[d + s, `${naam} loopt naar de spiegel toe. De afstand wordt kleiner.`]]), getal(`Hoe ver is ${naam} nu van het spiegelbeeld?`, 2 * n, 'm', 'Het spiegelbeeld is even ver achter de spiegel. Tel op.', {klaar: true}, [[n, 'Dat is alleen het stuk tot de spiegel.'], [2 * d - s, 'Het spiegelbeeld komt ook dichterbij.']])]}; }
    const e = kies([.5, 1, 1.5, 2].filter(x => x !== d), r); return {tag: 'spiegelbeeld', prompt: `${naam} staat ${k(d)} m voor een spiegel. ${k(e)} m achter ${naam} hangt een klok. Hoe ver is het van ${naam} naar het spiegelbeeld van de klok?`, beeld: {scene: 'afstand', d, e}, samen: `De klok is ${k(d + e)} m van de spiegel, het spiegelbeeld dus ook. Van ${naam} naar dat beeld is ${k(d)} + ${k(d + e)} = ${k(2 * d + e)} m.`, stappen: [
      getal('Hoe ver is de klok van de spiegel?', d + e, 'm', `Tel de afstand van ${naam} en de afstand tot de klok op.`, {}), getal(`Hoe ver is het van ${naam} naar het spiegelbeeld van de klok?`, 2 * d + e, 'm', `Eerst van ${naam} naar de spiegel, dan nog naar het beeld erachter.`, {klaar: true}, [[2 * (d + e), `Je bent bij de klok begonnen. Begin bij ${naam}.`], [d + e, 'Dat is alleen het stuk achter de spiegel.']])]};
  },
  veld(nv, r) {
    const wil = r() < .5; let B; for (;;) { const m = tussen(170, 310, r), br = tussen(70, 150, r), oog = [tussen(80, 400, r), tussen(200, 285, r)], P = [tussen(50, 430, r), tussen(150, 280, r)], a = m - br / 2, b = m + br / 2, x = raakpunt(P, oog, 60, 'h')[0];
      if (Math.hypot(P[0] - oog[0], P[1] - oog[1]) < 90 || Math.min(Math.abs(x - a), Math.abs(x - b)) < 14) continue; if (zietVia(oog, P, 60, a, b) === wil) { B = {scene: 'veld', a, b, oog, P: [P]}; break; } }
    return {tag: 'gezichtsveld', prompt: 'Je kijkt van boven op een kamer. Aan de muur hangt een spiegel. Kan het oog persoon A zien via de spiegel?', beeld: B, samen: `De lijn van het spiegelbeeld naar het oog gaat ${wil ? 'door' : 'naast'} de spiegel. Je ziet A ${wil ? 'wel' : 'niet'}.`, stappen: [
      keuze('Waar teken je het spiegelbeeld van A?', 'recht achter de spiegel, even ver als A ervoor', ['op de spiegel zelf', 'naast het oog'], r, {hint: 'Trek een lijn loodrecht op de muur. Ga aan de andere kant even ver door.', toon: {beeld: true}}),
      keuze('Kan het oog A zien via de spiegel?', wil ? 'ja' : 'nee', [wil ? 'nee' : 'ja'], r, {hint: 'Trek een lijn van het spiegelbeeld naar het oog. Gaat die door de spiegel?', toon: {klaar: true}})]};
  }
};
export function maakVraag(level, nv, r = Math.random) { const Q = G[level](nv, r); return vanaf(nv, 'kb') ? Q : JSON.parse(schrijf(JSON.stringify(Q), nv)); }
