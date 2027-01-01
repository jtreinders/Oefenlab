/* Sensoren en automaten – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/sensoren-en-automaten.test.mjs.
   Licht in lux, temperatuur in °C, weerstand in Ω, spanning in V, tijd van de dag in uren. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}, {id: 'hv', naam: 'havo/vwo', extra: 'de spanning berekenen en van spanning naar getal met bits'}];
export const vanaf = (nv, min) => nv === 'hv' || min !== 'hv';
const k = komma, hoofd = t => t.replace(/^./, q => q.toUpperCase());

/* ---------- sensoren ---------- */
export const U0 = 5;
/** Weerstand van een gewone LDR: 10 kΩ bij 10 lux, steeds lager bij meer licht. */
export const ldr = lux => 1e4 * (lux / 10) ** -.7;
/** Weerstand van een NTC van 10 kΩ bij 25 °C met B = 3950 K. */
export const ntc = T => 1e4 * Math.exp(3950 * (1 / (T + 273.15) - 1 / 298.15));
/** Spanning over de vaste weerstand R, in serie met een sensor Rs. */
export const deler = (Rs, R, U = U0) => U * R / (Rs + R);
/** Weerstand met een passende eenheid. */
export const ohm = R => R >= 999.5e3 ? `${k(R / 1e6)} MΩ` : R >= 999.5 ? `${k(R / 1e3)} kΩ` : `${k(R)} Ω`;
/** Schemerschakeling: LDR tussen basis en min, 100 kΩ naar de plus. De transistor geleidt als de basis 0,7 V haalt. */
export const RB = 1e5, basis = lux => { const u = deler(RB, ldr(lux)); return {u: Math.min(.7, u), aan: u >= .7}; };

/* ---------- dimmer ---------- */
/** Lamp van 24 Ω in serie met een regelbare weerstand R op 12 V. P = vermogen van de lamp in W. De lamp heeft hier een vaste weerstand. */
export const UD = 12, RL = 24, dimmer = R => { const I = UD / (RL + R); return {I, P: I * I * RL, U: I * RL}; };

/* ---------- systemen ---------- */
export const SOORTEN = {meten: 'meetsysteem', sturen: 'stuursysteem', regelen: 'regelsysteem'};
/** Elk systeem: sensor, wat de verwerker vraagt, actuator, soort en de twee standen [knop, wat er gebeurt]. */
export const SYS = {
  lantaarn: {naam: 'lantaarn', De: 'Een straatlantaarn', wat: 'gaat vanzelf aan als het donker wordt', s: ['ldr', 'lichtsensor'], v: 'Is het donker?', a: ['lamp', 'lamp'], soort: 'sturen', stand: [['het is dag', 'De lamp blijft uit.'], ['het is nacht', 'De lamp gaat aan.']]},
  kamer: {naam: 'thermostaat', De: 'Een thermostaat', wat: 'houdt de kamer op 20 °C', s: ['ntc', 'temperatuursensor'], v: 'Is het te koud?', a: ['kachel', 'verwarming'], soort: 'regelen', stand: [['het is 21 °C', 'De verwarming gaat uit. De kamer koelt langzaam af.'], ['het is 18 °C', 'De verwarming gaat aan. De kamer wordt warmer.']]},
  alarm: {naam: 'inbraakalarm', De: 'Een inbraakalarm', wat: 'gaat af als een raam opengaat', s: ['reed', 'magneetcontact'], v: 'Is het raam open geweest?', a: ['sirene', 'sirene'], soort: 'sturen', stand: [['raam dicht', 'De sirene blijft stil.'], ['raam open', 'De sirene gaat af.']]},
  thermo: {naam: 'digitale thermometer', De: 'Een digitale thermometer', wat: 'laat je temperatuur zien', s: ['ntc', 'temperatuursensor'], v: 'Hoeveel graden is dit?', a: ['scherm', 'scherm'], soort: 'meten', stand: [['gezond', 'Het scherm toont 36,8 °C.', '36,8'], ['koorts', 'Het scherm toont 39,1 °C.', '39,1']]},
  deur: {naam: 'schuifdeur', De: 'Een schuifdeur in de winkel', wat: 'gaat open als er iemand aankomt', s: ['pir', 'bewegingssensor'], v: 'Komt er iemand aan?', a: ['motor', 'motor'], soort: 'sturen', stand: [['niemand', 'De motor staat stil. De deur is dicht.'], ['er komt iemand', 'De motor draait. De deur gaat open.']]},
  kas: {naam: 'kasventilator', De: 'Een ventilator in een kas', wat: 'houdt de temperatuur onder 27 °C', s: ['ntc', 'temperatuursensor'], v: 'Is het te warm?', a: ['fan', 'ventilator'], soort: 'regelen', stand: [['het is 22 °C', 'De ventilator staat stil.'], ['het is 29 °C', 'De ventilator draait. De kas koelt af.']]},
  plant: {naam: 'plantenbak', De: 'Een plantenbak', wat: 'geeft water als de aarde droog is', s: ['vocht', 'vochtsensor'], v: 'Is de aarde droog?', a: ['pomp', 'pomp'], soort: 'regelen', stand: [['aarde nat', 'De pomp staat stil.'], ['aarde droog', 'De pomp geeft water. De aarde wordt natter.']]},
  weeg: {naam: 'weegschaal', De: 'Een keukenweegschaal', wat: 'laat de massa zien', s: ['kracht', 'krachtsensor'], v: 'Hoeveel gram is dit?', a: ['scherm', 'scherm'], soort: 'meten', stand: [['leeg', 'Het scherm toont 0 g.', '0 g'], ['appel erop', 'Het scherm toont 150 g.', '150 g']]},
  disco: {naam: 'discolamp', De: 'Een discolamp', wat: 'knippert mee met de muziek', s: ['micro', 'microfoon'], v: 'Is het geluid hard?', a: ['disco', 'lamp'], soort: 'sturen', stand: [['het is stil', 'De lamp blijft uit.'], ['er is muziek', 'De lamp flitst bij elke harde dreun.']]}
};

/* ---------- een dag draaien met je ontwerp ---------- */
const DT = .01, N = Math.round(24 / DT);
const punt = (P, h) => { const i = Math.max(1, P.findIndex(p => p[0] >= h)), [a, b] = [P[i - 1], P[i]], u = (h - a[0]) / (b[0] - a[0]); return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const LICHT = [[0, -.5], [5, -.5], [6.2, 1.6], [7.5, 3.4], [11, 4.6], [15, 4.6], [19, 3.3], [20.6, 1.6], [21.8, -.4], [24, -.5]];
/** Licht buiten op een zomerdag met wolken, in lux. */
export const licht = h => 10 ** (punt(LICHT, h) + (h > 5.6 && h < 21.6 ? .2 * Math.sin(17 * h) + .17 * Math.sin(90 * h) : 0));
export const VERWERKER = {gewoon: 'één grens', twee: 'twee grenzen', onthoud: 'onthoudt'};
export const SENSOR = {ldr: 'lichtsensor', ntc: 'temperatuursensor', reed: 'magneetcontact', pir: 'bewegingssensor'};
export const ACTUATOR = {lamp: 'lamp', kachel: 'verwarming', fan: 'ventilator', sirene: 'sirene'};
/** Speling van twee grenzen: ± 0,7 °C, en bij licht een factor 2,5 naar boven en naar beneden. */
export const BAND = .7, BANDL = 2.5;
const OPEN = [3, 3.2], KAT = [[1, 1.1], [23, 23.15]];                 // raam open bij de inbraak; de kat loopt rond
export const OPDRACHT = {
  lantaarn: {naam: 'Lantaarn', wat: 'Maak een lantaarn die vanzelf aangaat als het donker is.', goed: {s: 'ldr', v: 'twee', r: 'onder', gL: 10, a: 'lamp'}},
  kamer: {naam: 'Kamer', wat: 'Houd de kamer tussen 18 en 22 °C.', goed: {s: 'ntc', v: 'twee', r: 'onder', gT: 20, a: 'kachel'}},
  kas: {naam: 'Kas', wat: 'Zorg dat de kas niet te warm wordt.', goed: {s: 'ntc', v: 'twee', r: 'boven', gT: 26, a: 'fan'}},
  alarm: {naam: 'Alarm', wat: 'Laat een sirene afgaan als er ’s nachts een raam opengaat.', goed: {s: 'reed', v: 'onthoud', r: 'boven', a: 'sirene'}}
};
const cache = new Map();
/** Draait één dag met het ontwerp o = {op, s, v, r, gT, gL, a}. Geeft per stap T, licht en aan, en de testresultaten. */
export function dag(o) {
  const sleutel = JSON.stringify([o.op, o.s, o.v, o.r, o.gT, o.gL, o.a]); if (cache.has(sleutel)) return cache.get(sleutel);
  const T = new Float32Array(N + 1), aan = new Uint8Array(N + 1), m = new Float32Array(N + 1), kas = o.op === 'kas'; let t = kas ? 13 : 20, st = 0, keer = 0;
  const grens = o.s === 'ldr' ? Math.log10(o.gL ?? 10) : o.s === 'ntc' ? o.gT ?? 20 : .5, sp = o.v !== 'twee' ? 0 : o.s === 'ldr' ? Math.log10(BANDL) : o.s === 'ntc' ? BAND : 0, teken = o.r === 'onder' ? -1 : 1;
  for (let i = 0; i <= N; i++) {
    const h = i * DT, L = licht(h), zon = Math.min(1, L / 3e4), buiten = kas ? 13 + 8 * Math.max(0, Math.sin((h - 8) / 13 * Math.PI)) * (h > 8 && h < 21) : 6 + 4 * Math.sin((h - 9) / 24 * 2 * Math.PI);
    const x = o.s === 'ldr' ? Math.log10(L) : o.s === 'ntc' ? t : o.s === 'reed' ? +(o.op === 'alarm' && h >= OPEN[0] && h < OPEN[1]) : +((o.op === 'alarm' && h >= OPEN[0] && h < OPEN[1]) || KAT.some(([a, b]) => h >= a && h < b));
    const voor = st, over = teken * (x - grens); st = o.v === 'onthoud' ? +(st || over > 0) : over > sp ? 1 : over < -sp ? 0 : sp ? st : +(over > 0); if (i === 0) st = +(over > 0); else if (st && !voor) keer++;
    T[i] = t; aan[i] = st; m[i] = x;
    const w = st && o.a === 'kachel' ? 1 : 0, v = st && o.a === 'fan' ? 1 : 0;
    t += DT * (kas ? (buiten - t) / 1.5 + zon * 16 / 1.5 + w * 8 - v * (t - buiten) / .5 : (buiten - t) / 6 + w * 4.4 - v * (t - buiten) / 2);
  }
  const deel = (als) => { let n = 0, s = 0; for (let i = 0; i <= N; i++) if (als(i * DT, i)) { n++; s += aan[i]; } return n ? s / n : 0; }, max = Math.max(...T), min = Math.min(...T), is = a => o.a === a;
  const nacht = h => licht(h) < 2, lichtdag = h => licht(h) > 100, vaak = n => n > 200 ? 'honderden keren' : `${n} keer`;
  const eisen = {
    lantaarn: () => [['brandt als het donker is', is('lamp') && deel(nacht) > .99], ['is overdag uit', is('lamp') && deel(lichtdag) < .01], ['knippert niet in de schemering', keer <= 1, `gaat ${vaak(keer)} aan`]],
    kamer: () => [['niet kouder dan 18 °C', min >= 18, `laagste: ${k(Math.round(min * 10) / 10)} °C`], ['niet warmer dan 22 °C', max <= 22, `hoogste: ${k(Math.round(max * 10) / 10)} °C`], ['gaat niet vaker dan 25 keer per dag aan', keer <= 25 && is('kachel'), `gaat ${vaak(keer)} aan`]],
    kas: () => [['niet warmer dan 30 °C', max <= 30, `hoogste: ${k(Math.round(max * 10) / 10)} °C`], ['ventilator staat ’s nachts stil', is('fan') && deel(nacht) < .01], ['gaat niet vaker dan 25 keer per dag aan', keer <= 25, `gaat ${vaak(keer)} aan`]],
    alarm: () => [['gaat af als het raam opengaat', is('sirene') && deel(h => h >= 3.01 && h < 3.19) > .99], ['blijft aan als het raam weer dicht is', is('sirene') && deel(h => h > 3.3 && h < 3.7) > .99], ['geeft geen vals alarm', deel(h => h < 2.99) < .001 && (o.v === 'onthoud' || deel(h => h > 4) < .001)]]
  }[o.op]();
  const uit = {T, aan, m, N, DT, keer, max, min, eisen, goed: eisen.every(e => e[1])}; if (cache.size > 60) cache.clear(); cache.set(sleutel, uit); return uit;
}

/* ---------- ijken en digitaal maken ---------- */
/** Rechte ijklijn: U = a + b·x. */
export const ijk = (s, x) => s.a + s.b * x;
export const SPUL = [
  {naam: 'temperatuursensor', x: 'temperatuur', e: '°C', a: .5, b: .01, van: 0, tot: 100}, {naam: 'temperatuursensor', x: 'temperatuur', e: '°C', a: 0, b: .04, van: 0, tot: 100},
  {naam: 'krachtsensor', x: 'kracht', e: 'N', a: .4, b: .08, van: 0, tot: 50}, {naam: 'afstandssensor', x: 'afstand', e: 'cm', a: 0, b: .02, van: 0, tot: 200}, {naam: 'druksensor', x: 'druk', e: 'kPa', a: .2, b: .03, van: 0, tot: 150}
];
/** AD-omzetter van n bits op 0–5 V. */
export const adc = (U, n) => Math.max(0, Math.min(2 ** n - 1, Math.floor(U / U0 * 2 ** n + 1e-9))), trede = n => U0 / 2 ** n, bin = (x, n) => x.toString(2).padStart(n, '0');

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/\|Bereken de totale weerstand/, /\|Bereken de stroom/, /\|Op welke as/, /\|Hoeveel stappen zijn er/];
export const LEVELS = [
  {id: 'onderdelen', titel: 'Sensor, verwerker, actuator', ex: 'meten → beslissen → doen', desc: 'Welk onderdeel doet wat?'},
  {id: 'kiezen', titel: 'Kies de goede sensor', ex: 'licht, warmte of beweging?', desc: 'Welke sensor past bij de opdracht?'},
  {id: 'soorten', titel: 'Meten, sturen of regelen', ex: 'is er terugkoppeling?', desc: 'Herken de drie soorten systemen.'},
  {id: 'grens', titel: 'Aan of uit?', ex: 'één of twee grenzen', desc: 'Voorspel wat de automaat doet.'},
  {id: 'signaal', titel: 'Van weerstand naar spanning', ex: 'LDR en NTC', desc: 'Wat doet de spanning als het lichter of warmer wordt?'},
  {id: 'dimmen', titel: 'Een lamp dimmen', ex: 'regelbare weerstand', desc: 'Wat doet de draaiknop met de stroom?'},
  {id: 'transistor', titel: 'De transistor als schakelaar', ex: 'schemerschakeling', desc: 'Een kleine stroom schakelt een grote.'},
  {id: 'ijken', titel: 'Een sensor ijken', ex: 'van volt naar graden', desc: 'Lees de ijklijn af en let op het meetbereik.'},
  {id: 'testen', titel: 'Testen en verbeteren', ex: 'voldoet het aan de eisen?', desc: 'Zoek de fout in een ontwerp.'},
  {id: 'digitaal', titel: 'Van spanning naar getal', ex: '3 bits = 8 stappen', desc: 'Reken met bits en stapgrootte.', min: 'hv'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const ids = Object.keys(SYS), ONTB = {ldr: 'meet hoeveel licht er is', ntc: 'meet de temperatuur', reed: 'merkt of een magneet dichtbij is', pir: 'merkt of er een warm mens of dier beweegt', vocht: 'meet hoe nat de aarde is', kracht: 'meet hoe hard je drukt of trekt', micro: 'merkt geluid op'};
export const SNAAM = {...SENSOR, vocht: 'vochtsensor', kracht: 'krachtsensor', micro: 'microfoon'};
const KLUS = [['Een buitenlamp moet aangaan als het donker wordt.', 'ldr'], ['Een koelkast moet op 5 °C blijven.', 'ntc'], ['Een lampje in een kast moet aangaan als de deur opengaat.', 'reed'], ['De lamp op de wc moet aangaan als je binnenkomt.', 'pir'], ['Een plant moet water krijgen als de aarde droog is.', 'vocht'], ['Een lift moet blijven staan als er te veel mensen in staan.', 'kracht'], ['Een zonnescherm moet uitrollen bij fel zonlicht.', 'ldr'], ['Een aquarium moet op 25 °C blijven.', 'ntc'], ['Een fietscomputer moet tellen hoe vaak het wiel ronddraait. Op een spaak zit een magneetje.', 'reed'], ['Een handdroger moet blazen als je je handen eronder houdt.', 'pir'], ['Een lamp moet aangaan als je in je handen klapt.', 'micro']];
/** Ontwerpen met één fout: [opdracht, wat er anders is, goede verbetering, foute verbeteringen, hint]. */
export const FOUT = [
  ['lantaarn', {v: 'gewoon'}, 'Gebruik twee grenzen.', ['Kies een temperatuursensor.', 'Kies een grens van 1000 lux.'], 'Rond de grens gaat het licht een beetje op en neer. Eén grens is dan te weinig.'],
  ['lantaarn', {r: 'boven'}, 'Laat de lamp aangaan onder de grens.', ['Gebruik een sterkere lamp.', 'Kies een bewegingssensor.'], 'De lamp brandt nu overdag.'],
  ['lantaarn', {gL: 1000}, 'Kies een lagere grens.', ['Kies een hogere grens.', 'Laat de lamp aangaan boven de grens.'], 'De lamp brandt al als het nog licht is.'],
  ['kamer', {v: 'gewoon'}, 'Gebruik twee grenzen.', ['Kies een lichtsensor.', 'Kies een lagere grens.'], 'De temperatuur is goed. Kijk hoe vaak de verwarming aangaat.'],
  ['kamer', {gT: 23}, 'Kies een lagere grens.', ['Kies een hogere grens.', 'Gebruik één grens.'], 'Kijk naar de hoogste temperatuur.'],
  ['kas', {gT: 33}, 'Kies een lagere grens.', ['Kies een hogere grens.', 'Laat de ventilator aangaan onder de grens.'], 'De ventilator begint te laat.'],
  ['kas', {r: 'onder'}, 'Laat de ventilator aangaan boven de grens.', ['Kies een lagere grens.', 'Gebruik een verwarming.'], 'De ventilator draait nu als het koud is.'],
  ['alarm', {v: 'gewoon'}, 'Kies een verwerker die onthoudt.', ['Gebruik een temperatuursensor.', 'Gebruik een lamp.'], 'De inbreker doet het raam meteen weer dicht. Wat gebeurt er dan?'],
  ['alarm', {s: 'pir'}, 'Kies een magneetcontact op het raam.', ['Kies een lichtsensor.', 'Gebruik één grens.'], 'In dit huis loopt ’s nachts een kat rond.']
];
export const ontwerp = (op, anders = {}) => ({op, gT: 20, gL: 10, ...OPDRACHT[op].goed, ...anders});
const MAKERS = {
  onderdelen(nv, r) {
    const id = kies(ids, r), S = SYS[id], w = kies(['sensor', 'verwerker', 'actuator'], r), delen = {sensor: `de ${S.s[1]}`, verwerker: 'de elektronica die beslist', actuator: `de ${S.a[1]}`};
    if (r() < .5) return {tag: S.naam, prompt: `${S.De} ${S.wat}. Welk onderdeel is de ${w}?`, beeld: {scene: 'keten', id, aan: 1, namen: false}, samen: `De sensor is de ${S.s[1]}. De verwerker beslist. De actuator is de ${S.a[1]}.`.replace(/de (magneetcontact|scherm)/g, 'het $1'), stappen: [
      keuze(`Wat is hier de ${w}?`, delen[w].replace(/de (magneetcontact|scherm)/, 'het $1'), Object.values(delen).map(q => q.replace(/de (magneetcontact|scherm)/, 'het $1')), r, {hint: 'De sensor meet. De verwerker beslist. De actuator doet iets.', toon: {namen: true}})]};
    return {tag: S.naam, prompt: `${S.De} ${S.wat}. Volg het signaal van begin tot eind.`, beeld: {scene: 'keten', id, aan: 1, namen: false}, samen: 'De sensor meet, de verwerker beslist en de actuator doet het werk.', stappen: [
      keuze('Wat gebeurt er het eerst?', `De sensor ${ONTB[S.s[0]]}.`, ['De verwerker beslist.', `De actuator (${S.a[1]}) doet iets.`], r, {hint: 'Een automaat moet eerst iets weten.'}),
      keuze('Wat gebeurt er daarna?', 'De verwerker vergelijkt of rekent.', ['De actuator meet opnieuw.', 'De sensor beslist zelf.'], r, {hint: 'Tussen meten en doen zit beslissen.', toon: {namen: true}})]};
  },
  kiezen(nv, r) {
    const [klus, s] = kies(KLUS, r), alle = Object.keys(SNAAM).filter(q => q !== s), f = []; while (f.length < 3) f.push(alle.splice(Math.floor(r() * alle.length), 1)[0]);
    return {tag: 'sensor kiezen', prompt: `${klus} Welke sensor kies je?`, beeld: {scene: 'sensor', id: s, geheim: true}, samen: `De ${SNAAM[s]} ${ONTB[s]}. Dat heb je hier nodig.`.replace('De magneet', 'Het magneet'), stappen: [
      keuze('Welke sensor past het best?', SNAAM[s], f.map(q => SNAAM[q]), r, {hint: 'Vraag eerst: wat moet de automaat weten?', toon: {geheim: false}})]};
  },
  soorten(nv, r) {
    const id = kies(ids, r), S = SYS[id], terug = S.soort === 'regelen';
    return {tag: S.naam, prompt: `${S.De} ${S.wat}. Is dit een meetsysteem, een stuursysteem of een regelsysteem?`, beeld: {scene: 'keten', id, aan: 1, namen: true, lus: false}, samen: S.soort === 'meten' ? 'Het laat alleen een meetwaarde zien. Dat is een meetsysteem.' : terug ? `De ${S.a[1]} verandert wat de sensor meet. Dat is terugkoppeling. Dit is een regelsysteem.` : `De ${S.a[1]} doet iets, maar de sensor merkt daar niets van. Dit is een stuursysteem.`, stappen: [
      keuze('Doet het systeem iets met de omgeving, of laat het alleen een waarde zien?', S.soort === 'meten' ? 'het laat alleen een waarde zien' : 'het doet iets', ['het doet iets', 'het laat alleen een waarde zien'], r, {hint: 'Kijk naar het laatste blok.'}),
      ...(S.soort === 'meten' ? [] : [keuze(`Verandert de ${S.a[1]} wat de sensor meet?`, terug ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: `De sensor is een ${S.s[1]}. Merkt die iets van de ${S.a[1]}?`, toon: {lus: true}})]),
      keuze('Welke soort is het dus?', SOORTEN[S.soort], Object.values(SOORTEN), r, {hint: 'Meten: alleen laten zien. Sturen: iets doen. Regelen: iets doen en het resultaat weer meten.', toon: {lus: true}})]};
  },
  grens(nv, r) {
    const twee = r() < .6, [wat, lager, a, b, e, lo, hi] = kies([['de verwarming', true, 19, 21, '°C', 15, 25], ['de ventilator', false, 25, 27, '°C', 20, 32], ['de koelkast', false, 4, 6, '°C', 1, 9], ['de pomp van de plantenbak', true, 30, 40, '%', 10, 60]], r), mid = (a + b) / 2, zone = kies(twee ? ['onder', 'tussen', 'tussen', 'boven'] : ['onder', 'boven'], r);
    const st = e === '%' ? 1 : .1, tr = (p, q) => Math.round((p + (q - p) * (.2 + .6 * r())) / st) * st, x = +tr(...{onder: [lo, a], tussen: [a, b], boven: [b, hi]}[zone]).toFixed(1), was = r() < .5, aan = zone === 'tussen' ? was : (zone === 'onder') === lager;
    const regel = twee ? `${hoofd(wat)} gaat aan ${lager ? `onder ${a}` : `boven ${b}`} ${e} en uit ${lager ? `boven ${b}` : `onder ${a}`} ${e}.` : `${hoofd(wat)} gaat aan ${lager ? 'onder' : 'boven'} ${mid} ${e}.`;
    if (!twee && Math.abs(x - mid) < .25 * (b - a)) return MAKERS.grens(nv, r);
    return {tag: twee ? 'twee grenzen' : 'één grens', prompt: `${regel} De sensor meet ${k(x)} ${e}.${twee ? ` ${hoofd(wat)} stond ${was ? 'aan' : 'uit'}.` : ''} Wat gebeurt er?`, beeld: {scene: 'grens', lager, g: twee ? [a, b] : [mid], e, van: lo, tot: hi, x, was, geheim: true}, samen: zone === 'tussen' ? `${k(x)} ${e} ligt tussen de grenzen. Er verandert niets: ${wat} blijft ${was ? 'aan' : 'uit'}.` : `${k(x)} ${e} ligt ${x < mid ? 'onder' : 'boven'} de grens. ${hoofd(wat)} is dus ${aan ? 'aan' : 'uit'}.`, stappen: [
      keuze('Waar ligt de meetwaarde?', twee ? {onder: 'onder de laagste grens', tussen: 'tussen de grenzen', boven: 'boven de hoogste grens'}[zone] : `${zone} de grens`, twee ? ['onder de laagste grens', 'tussen de grenzen', 'boven de hoogste grens'] : ['onder de grens', 'boven de grens'], r, {hint: 'Zoek de meetwaarde op de schaal.'}),
      keuze(`Is ${wat} nu aan of uit?`, aan ? 'aan' : 'uit', ['aan', 'uit'], r, {hint: zone === 'tussen' ? 'Tussen twee grenzen blijft alles zoals het was.' : `Lees de regel nog eens: ${regel}`, toon: {geheim: false}})]};
  },
  signaal(nv, r) {
    const n = r() < .5, t = r(), S = n ? 'NTC' : 'LDR', meer = r() < .5, zin = n ? (meer ? 'Het wordt warmer.' : 'Het wordt kouder.') : meer ? 'Het wordt lichter.' : 'Het wordt donkerder.';
    if (nv === 'vmbo' || t < .35) return {tag: S, prompt: `Een ${S} en een vaste weerstand staan in serie op 5 V. ${zin} Wat gebeurt er met de spanning over de vaste weerstand?`, beeld: {scene: 'deler', s: n ? 'ntc' : 'ldr', x: n ? (meer ? 15 : 45) : meer ? 10 : 300, R: 1e4, geheim: true}, samen: `De weerstand van de ${S} wordt ${meer ? 'kleiner' : 'groter'}. De stroom wordt ${meer ? 'groter' : 'kleiner'}. De vaste weerstand krijgt ${meer ? 'meer' : 'minder'} spanning.`, stappen: [
      keuze(`Wat doet de weerstand van de ${S}?`, meer ? 'hij wordt kleiner' : 'hij wordt groter', ['hij wordt kleiner', 'hij wordt groter', 'hij blijft gelijk'], r, {hint: n ? 'NTC: hoe warmer, hoe kleiner de weerstand.' : 'LDR: hoe meer licht, hoe kleiner de weerstand.'}),
      keuze('Wat doet de stroom in de schakeling?', meer ? 'die wordt groter' : 'die wordt kleiner', ['die wordt groter', 'die wordt kleiner', 'die blijft gelijk'], r, {hint: 'Een kleinere totale weerstand geeft meer stroom.'}),
      keuze('Wat doet de spanning over de vaste weerstand?', meer ? 'die stijgt' : 'die daalt', ['die stijgt', 'die daalt', 'die blijft gelijk'], r, {hint: 'U = I · R. De vaste weerstand zelf verandert niet.', toon: {geheim: false, x: n ? (meer ? 45 : 15) : meer ? 300 : 10}})]};
    const Rs = kies([2, 3, 4, 6, 8, 12, 15, 20], r), R = kies([2, 4, 5, 8, 10], r), Rt = Rs + R, I = 5 / Rt;
    return {tag: 'spanningsdeler', prompt: `Een ${S} heeft nu een weerstand van ${Rs},0 kΩ. Hij staat in serie met een vaste weerstand van ${R},0 kΩ op 5,0 V. Bereken de spanning over de vaste weerstand.`, beeld: {scene: 'deler', s: n ? 'ntc' : 'ldr', Rs: Rs * 1e3, R: R * 1e3, geheim: true}, samen: `U = 5,0 · ${R}/${Rt} = ${k(5 * R / Rt)} V.`, stappen: [
      getal('Bereken de totale weerstand.', Rt, 'kΩ', 'In serie tel je de weerstanden op.', {}, [[Rs * R / Rt, 'Dat is de regel voor parallel. Dit is een serieschakeling.']]),
      getal('Bereken de stroom.', I, 'mA', 'I = U/R. Volt gedeeld door kilo-ohm geeft milliampère.', {}, [[Rt / 5, 'Je hebt omgekeerd gedeeld.']]),
      getal('Bereken de spanning over de vaste weerstand.', I * R, 'V', 'U = I · R, met alleen de vaste weerstand.', {geheim: false}, [[I * Rs, `Dat is de spanning over de ${S}.`]])]};
  },
  dimmen(nv, r) {
    const t = r(), feller = r() < .5;
    if (t < .4) return {tag: 'dimmer', prompt: `Je draait aan de dimmer. De regelbare weerstand wordt ${feller ? 'kleiner' : 'groter'}. Wat gebeurt er met de lamp?`, beeld: {scene: 'dimmer', R: feller ? 60 : 12, geheim: true}, samen: `Een ${feller ? 'kleinere' : 'grotere'} weerstand geeft ${feller ? 'meer' : 'minder'} stroom. De lamp brandt ${feller ? 'feller' : 'zwakker'}.`, stappen: [
      keuze('Wat doet de totale weerstand?', feller ? 'die wordt kleiner' : 'die wordt groter', ['die wordt kleiner', 'die wordt groter', 'die blijft gelijk'], r, {hint: 'De lamp en de regelbare weerstand staan in serie. Tel ze op.'}),
      keuze('Wat doet de stroom?', feller ? 'die wordt groter' : 'die wordt kleiner', ['die wordt groter', 'die wordt kleiner', 'die blijft gelijk'], r, {hint: 'De spanning blijft 12 V. Een grotere weerstand laat minder stroom door.'}),
      keuze('Wat zie je aan de lamp?', feller ? 'hij brandt feller' : 'hij brandt zwakker', ['hij brandt feller', 'hij brandt zwakker', 'je ziet geen verschil'], r, {hint: 'Minder stroom geeft minder licht.', toon: {geheim: false, R: feller ? 12 : 60}})]};
    if (t < .75) { const R = kies([6, 16, 24, 36, 56, 96], r), {I} = dimmer(R); return {tag: 'stroom berekenen', prompt: `Een lamp van ${RL} Ω staat in serie met een regelbare weerstand. Die staat op ${R} Ω. De spanning is ${UD} V. Bereken de stroom.`, beeld: {scene: 'dimmer', R, geheim: true}, samen: `De totale weerstand is ${RL} + ${R} = ${RL + R} Ω. I = ${UD}/${RL + R} = ${k(I)} A.`, stappen: [
      getal('Bereken de totale weerstand.', RL + R, 'Ω', 'In serie tel je de weerstanden op.', {}, [[RL * R / (RL + R), 'Dat is de regel voor parallel. Dit is een serieschakeling.']]),
      getal('Bereken de stroom.', I, 'A', 'I = U/R. Gebruik de totale weerstand.', {geheim: false}, [[(RL + R) / UD, 'Je hebt omgekeerd gedeeld.'], ...(R === RL ? [] : [[UD / R, 'Gebruik de totale weerstand.']]), [UD / RL, 'Gebruik de totale weerstand.']])]}; }
    const [v, goed, fout, hint, samen] = kies([
      ['Hoe moet je de regelbare weerstand van een dimmer aansluiten?', 'in serie met de lamp', ['parallel aan de lamp', 'los van de lamp'], 'De stroom door de lamp moet ook door de dimmer gaan.', 'In serie loopt dezelfde stroom door de dimmer en de lamp.'],
      ['Je wilt meer licht. Wat doe je met de regelbare weerstand?', 'kleiner maken', ['groter maken', 'gelijk houden'], 'Meer licht vraagt meer stroom.', 'Een kleinere weerstand laat meer stroom door.'],
      ['De regelbare weerstand staat op 0 Ω. Wat zie je?', 'De lamp brandt op zijn felst.', ['De lamp is uit.', 'De lamp brandt half.'], 'Welke weerstand blijft er dan nog over in de kring?', 'Alleen de lamp heeft dan nog weerstand. De stroom is zo groot mogelijk.'],
      ['Een regelbare weerstand in een dimmer wordt warm. Hoe komt dat?', 'Hij zet elektrische energie om in warmte.', ['De lamp schijnt op de dimmer.', 'Er loopt geen stroom door.'], 'Er loopt stroom door een weerstand. Welke energie ontstaat er dan?', 'Een deel van de energie wordt warmte in de weerstand en geen licht.']], r);
    return {tag: 'dimmer', prompt: v, beeld: {scene: 'dimmer', R: 40, geheim: true}, samen, stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]};
  },
  transistor(nv, r) {
    const donker = r() < .5, t = r();
    if (t < .45) return {tag: 'schemerschakeling', prompt: `Het is ${donker ? 'donker' : 'licht'}. Volg de schakeling stap voor stap. Brandt de lamp?`, beeld: {scene: 'transistor', lux: donker ? .5 : 300, geheim: true}, samen: donker ? 'De weerstand van de LDR is groot. De basis krijgt genoeg spanning. De transistor geleidt en de lamp brandt.' : 'De weerstand van de LDR is klein. De basis krijgt bijna geen spanning. De transistor geleidt niet en de lamp is uit.', stappen: [
      keuze('Is de weerstand van de LDR nu groot of klein?', donker ? 'groot' : 'klein', ['groot', 'klein'], r, {hint: 'Meer licht geeft een kleinere weerstand.'}),
      keuze('Loopt er een kleine stroom door de basis?', donker ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: donker ? 'De LDR laat bijna niets door. De stroom kiest de weg door de basis.' : 'De LDR laat veel door. Aan de basis is de spanning te laag.'}),
      keuze('Brandt de lamp?', donker ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'Alleen met een basisstroom geleidt de transistor.', toon: {geheim: false}})]};
    const [v, goed, fout, hint] = kies([
      ['Door welke aansluiting gaat de kleine stroom waarmee je schakelt?', 'de basis', ['de collector', 'de lamp'], 'Deze aansluiting zit aan de zijkant van het symbool.'],
      ['Waarom staat de lamp niet rechtstreeks in serie met de LDR?', 'De LDR laat te weinig stroom door voor de lamp.', ['De LDR gaat dan licht geven.', 'De lamp krijgt dan te veel stroom.'], 'Een LDR heeft honderden tot duizenden ohm.'],
      ['Door welke aansluitingen gaat de grote stroom van de lamp?', 'van de collector naar de emitter', ['van de basis naar de collector', 'van de basis naar de LDR'], 'De lamp zit boven aan de transistor vast.'],
      ['Wat heb je nodig om de transistor te laten geleiden?', 'ongeveer 0,7 V tussen basis en emitter', ['een magneet bij de transistor', 'licht op de transistor'], 'Kijk naar de spanning bij de basis.']], r);
    return {tag: 'transistor', prompt: v, beeld: {scene: 'transistor', lux: .5}, samen: hoofd(goed).replace(/\.?$/, '.'), stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]};
  },
  ijken(nv, r) {
    const s = kies(SPUL, r), D = s.tot - s.van, stap = D / 20, x = s.van + stap * (3 + Math.floor(r() * 14)), U = ijk(s, x), t = r(), b = {scene: 'ijk', s, punten: true, lijn: true};
    if (t < .4 || nv === 'vmbo' && t < .7) return {tag: 'aflezen', prompt: `Dit is de ijklijn van een ${s.naam}. De sensor geeft ${k(U)} V. Hoe groot is de ${s.x}?`, beeld: {...b, U}, samen: `Bij ${k(U)} V hoort ${k(x)} ${s.e}.`, stappen: [
      keuze('Op welke as zoek je de spanning?', 'op de verticale as', ['op de horizontale as', 'op de verticale as'], r, {hint: 'Kijk wat er bij de assen staat.'}),
      getal(`Lees de ${s.x} af.`, x, s.e, 'Ga vanaf de spanning recht opzij naar de lijn. Ga dan recht omlaag.', {x}, [], {tol: .06})]};
    if (t < .75 && nv === 'hv') return {tag: 'gevoeligheid', prompt: `Een ${s.naam} geeft ${k(ijk(s, s.van))} V bij ${s.van} ${s.e} en ${k(ijk(s, s.tot))} V bij ${s.tot} ${s.e}. De ijklijn is recht. Bereken de gevoeligheid en daarna de ${s.x} bij ${k(U)} V.`, beeld: {...b, U}, samen: `De gevoeligheid is ${k(s.b * 1e3)} mV/${s.e}. De ${s.x} is ${k(x)} ${s.e}.`, stappen: [
      getal('Bereken de gevoeligheid: hoeveel millivolt per eenheid?', s.b * 1e3, `mV/${s.e}`, 'Deel het verschil in spanning door het verschil op de horizontale as. 1 V = 1000 mV.', {}, [[s.b, 'Dat is in volt. Reken om naar millivolt.'], [1e3 * ijk(s, s.tot) / s.tot, 'Gebruik het verschil in spanning. De lijn begint niet bij 0 V.']]),
      getal(`Bereken de ${s.x} bij ${k(U)} V.`, x, s.e, `Trek eerst ${k(s.a)} V af. Deel daarna door de gevoeligheid.`, {x}, s.a ? [[U / s.b, `Trek eerst de beginspanning van ${k(s.a)} V af.`]] : [])]};
    const buiten = r() < .5, y = buiten ? s.tot * kies([1.2, 1.5, 2], r) : s.van + D * kies([.3, .6, .9], r);
    return {tag: 'meetbereik', prompt: `Het meetbereik van deze ${s.naam} is ${s.van} tot ${s.tot} ${s.e}. Kun je er ${k(y)} ${s.e} mee meten?`, beeld: {...b, bereik: true}, samen: buiten ? `${k(y)} ${s.e} ligt buiten het meetbereik. Daar klopt de ijklijn niet meer.` : `${k(y)} ${s.e} ligt binnen het meetbereik.`, stappen: [
      keuze('Kan dit?', buiten ? 'nee, dat ligt buiten het meetbereik' : 'ja, dat ligt binnen het meetbereik', ['ja, dat ligt binnen het meetbereik', 'nee, dat ligt buiten het meetbereik'], r, {hint: `Ligt ${k(y)} tussen ${s.van} en ${s.tot}?`})]};
  },
  testen(nv, r) {
    const [op, anders, goed, fout, hint] = kies(FOUT, r), o = ontwerp(op, anders), D = dag(o), mis = kies(D.eisen.filter(e => !e[1]), r);
    return {tag: OPDRACHT[op].naam.toLowerCase(), prompt: `${OPDRACHT[op].wat} Het ontwerp hiernaast is één dag getest. Wat gaat er mis, en hoe verbeter je dat?`, beeld: {scene: 'dag', o}, samen: `De eis “${mis[0]}” lukt niet. Verbetering: ${goed.replace(/^./, q => q.toLowerCase())}`, stappen: [
      keuze('Aan welke eis voldoet het ontwerp niet?', mis[0], [...D.eisen.filter(e => e[1]).map(e => e[0])], r, {hint}), keuze('Welke verbetering helpt?', goed, fout, r, {hint, toon: {o: ontwerp(op)}})]};
  },
  digitaal(nv, r) {
    const n = kies([3, 4, 8, 10], r), st = trede(n), i = n > 4 ? 40 + Math.floor(r() * 150) : 1 + Math.floor(r() * (2 ** n - 2)), U = +((i + .5) * st).toFixed(3);
    if (r() < .5) return {tag: `${n} bits`, prompt: `Een AD-omzetter van ${n} bits zet 0 tot 5,0 V om in een getal. Bereken hoe groot één stap is.`, beeld: {scene: 'adc', n: Math.min(n, 4)}, samen: `${2 ** n} stappen op 5,0 V geeft ${k(1e3 * st)} mV per stap.`, stappen: [
      getal('Hoeveel stappen zijn er?', 2 ** n, '', `Elke bit is 0 of 1. Met ${n} bits heb je 2 tot de macht ${n} mogelijkheden.`, {}, [[2 * n, `Niet 2 · ${n}, maar 2 tot de macht ${n}.`]], {tol: .001}),
      getal('Hoe groot is één stap?', 1e3 * st, 'mV', 'Deel 5,0 V door het aantal stappen. Reken om naar millivolt.', {}, [[st, 'Dat is in volt. Reken om naar millivolt.']])]};
    const m = kies([3, 4], r), j = 1 + Math.floor(r() * (2 ** m - 2)), u = +((j + .5) * trede(m)).toFixed(2), goed = adc(u, m);
    return {tag: 'getal bij een spanning', prompt: `Een AD-omzetter van ${m} bits werkt van 0 tot 5,0 V. Eén stap is ${k(trede(m))} V. De spanning is ${k(u)} V. Welk getal geeft de omzetter?`, beeld: {scene: 'adc', n: m, U: u, geheim: true}, samen: `${k(u)}/${k(trede(m))} = ${k(u / trede(m))}. Naar beneden afgerond is dat ${goed}. In bits: ${bin(goed, m)}.`, stappen: [
      getal('Welk getal komt eruit?', goed, '', 'Deel de spanning door de stap. Rond af naar beneden.', {}, [], {tol: .001}),
      keuze('Hoe schrijf je dat met bits?', bin(goed, m), [bin(goed ^ 1, m), bin((goed + 2) % 2 ** m, m), bin(2 ** m - 1 - goed, m)], r, {hint: m === 3 ? 'De bits tellen voor 4, 2 en 1.' : 'De bits tellen voor 8, 4, 2 en 1.', toon: {geheim: false}})]};
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
