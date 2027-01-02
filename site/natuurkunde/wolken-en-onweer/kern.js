/* Wolken en onweer – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/wolken-en-onweer.test.mjs.
   Temperatuur in °C, waterdamp in g per m³, wind in km/h, hoogte in m. */
import {komma, kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
export {leesGetal, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'vmbo', naam: 'vmbo'}];
export const vanaf = () => true;
const k = komma, rond = (x, n = 1) => Math.round(x / n) * n;
/** Geheel getal met een echt minteken. */
export const g0 = x => String(Math.round(x) || 0).replace('-', '−');

/* ---------- waterdamp ---------- */
/** Meeste waterdamp in g per m³ bij temperatuur T (formule van Magnus). */
export const maxdamp = T => 216.7 * 6.112 * Math.exp(17.62 * T / (243.12 + T)) / (273.15 + T);
/** Temperatuur waarbij a gram per m³ precies de grens is. */
export const dauwpunt = a => { let l = -30, h = 50; for (let i = 0; i < 60; i++) { const m = (l + h) / 2; maxdamp(m) < a ? l = m : h = m; } return (l + h) / 2; };
export const vocht = (a, T) => Math.min(100, 100 * a / maxdamp(T));
/** Hoeveel gram per m³ er druppels wordt als de lucht afkoelt tot T. */
export const druppels = (a, T) => Math.max(0, a - maxdamp(T));

/* ---------- stijgende lucht ---------- */
/** Onderkant van een stapelwolk: vuistregel, 125 m per graad verschil met het dauwpunt. */
export const wolkhoogte = (T, dp) => 125 * Math.max(0, T - dp);
/** Temperatuur van de stijgende lucht: 1 °C per 100 m eronder, ongeveer 0,6 °C per 100 m in de wolk. */
export const luchtbel = (T, dp, h) => { const b = wolkhoogte(T, dp); return h <= b ? T - h / 100 : T - b / 100 - .6 * (h - b) / 100; };

/* ---------- onweer ---------- */
/** Geluid legt in 3 seconden ongeveer 1 km af. */
export const afstand = s => s / 3;
export const PLEK = {
  huis: {naam: 'een huis', ok: true, n: 'huis', t: 'In een huis ben je veilig. Blijf weg bij open ramen en ga niet onder de douche.'},
  auto: {naam: 'een auto met een metalen dak', ok: true, n: 'auto', t: 'De lading gaat door het metaal om je heen naar de grond. Houd ramen en deuren dicht.'},
  boom: {naam: 'onder een losse boom', ok: false, n: 'boom', t: 'Een hoog, los voorwerp wordt eerder geraakt. De lading kan van de boom op jou overspringen.'},
  water: {naam: 'zwemmen in een meer', ok: false, n: 'water', t: 'Jij steekt boven het water uit en water met zouten geleidt stroom. Ga meteen het water uit.'},
  veld: {naam: 'een open veld', ok: false, n: 'open veld', t: 'Hier ben jij het hoogste punt. Kun je nergens heen? Hurk dan met je voeten tegen elkaar. Ga niet liggen.'}
};

/* ---------- gevoelstemperatuur ---------- */
/** Gevoelstemperatuur met wind (JAG/TI, ook gebruikt door het KNMI). Geldt tot 10 °C en vanaf ongeveer 5 km/h. */
export const gevoel = (T, W) => W < 4.7 ? T : Math.min(T, 13.12 + .6215 * T - 11.37 * W ** .16 + .3965 * T * W ** .16);
export const TABEL = {T: [10, 5, 0, -5, -10], W: [10, 20, 30, 50]};

/* ---------- leerpad ---------- */
/* Tussenstappen die bij Zelfstandig vervallen; zie gedeeld/oefensteun.js. */
export const TUSSEN = [/^vocht\|Lees/, /^condens\|Lees/];
export const LEVELS = [
  {id: 'damp', titel: 'Hoeveel waterdamp past erin?', ex: '20 °C: ruim 17 gram per m³', desc: 'Lees de grafiek met waterdamp af.'},
  {id: 'vocht', titel: 'Luchtvochtigheid in procenten', ex: 'de helft van het maximum = 50 %', desc: 'Vergelijk wat erin zit met wat er het meest in past.'},
  {id: 'dauwpunt', titel: 'Het dauwpunt aflezen', ex: 'wanneer beslaat het raam?', desc: 'Zoek de temperatuur waarbij waterdamp druppels wordt.'},
  {id: 'condens', titel: 'Hoeveel water komt eruit?', ex: '12 g in de lucht, 9 g past erin', desc: 'Bereken hoeveel gram water druppels wordt.'},
  {id: 'wolk', titel: 'Zo ontstaat een wolk', ex: 'stijgen, afkoelen, druppels', desc: 'Volg lucht omhoog, van bel tot buienwolk.'},
  {id: 'onweer', titel: 'Van wolk naar bliksem', ex: 'boven +, onder −', desc: 'Hoe wordt een wolk geladen en wat gebeurt er dan?'},
  {id: 'donder', titel: 'Donder, afstand en veiligheid', ex: '9 seconden = 3 km', desc: 'Hoe ver weg is het onweer en waar ben je veilig?'},
  {id: 'gevoel', titel: 'De gevoelstemperatuur', ex: '0 °C met wind voelt als −5 °C', desc: 'Lees de tabel af en leg uit wat wind en vocht doen.'}
];
export const levelsVoor = () => LEVELS;
const AFLEES = {tol: .08, streng: true};
const vraag = (tag, lijst, r) => { const [v, goed, fout, hint, beeld, samen] = kies(lijst, r); return {tag, prompt: v, beeld, samen, stappen: [keuze('Kies het goede antwoord.', goed, fout, r, {hint})]}; };
const WARM = [[25, 'in een warme kamer'], [22, 'in de klas'], [20, 'in de gang'], [30, 'op een warme zomerdag'], [18, 'in de slaapkamer']];
const KOUD = [5, 8, 10, 12, 15, 18];

const MAKERS = {
  damp(nv, r) {
    if (r() < .6) { const T = kies([0, 5, 10, 15, 20, 25, 30], r), m = maxdamp(T);
      return {tag: 'aflezen', prompt: `Hoeveel waterdamp kan er hoogstens in 1 m³ lucht van ${T} °C?`, beeld: {scene: 'grafiek', T, a: 0, geheim: true}, samen: `Bij ${T} °C past er hoogstens ongeveer ${k(rond(m, .1))} gram waterdamp in 1 m³ lucht.`,
        stappen: [getal('Lees de grafiek af.', m, 'g/m³', `Zoek ${T} °C op de onderste as. Ga recht omhoog naar de lijn en dan naar links.`, {geheim: false}, [[T, 'Dat is de temperatuur. Lees de hoogte af op de linker as.']], {...AFLEES, tol: T < 8 ? .2 : .08})]}; }
    return vraag('warme en koude lucht', [
      ['In welke lucht past de meeste waterdamp?', 'lucht van 25 °C', ['lucht van 5 °C', 'lucht van 15 °C', 'in alle drie evenveel'], 'Kijk hoe de lijn in de grafiek loopt.', {scene: 'grafiek', T: 25, a: 0}, 'In warme lucht past meer waterdamp dan in koude lucht.'],
      ['Wat is waterdamp?', 'water als gas, dat je niet ziet', ['de witte wolk boven een pan', 'heel kleine druppels water'], 'De witte wolk boven een pan bestaat al uit druppels.', {scene: 'grafiek', T: 20, a: 10}, 'Waterdamp is water als gas. Je ziet het niet. Een wolk of nevel bestaat uit druppels.'],
      ['Lucht van 10 °C wordt opgewarmd tot 20 °C. Wat gebeurt er met de hoeveelheid waterdamp die erin past?', 'Die wordt bijna twee keer zo groot.', ['Die blijft gelijk.', 'Die wordt de helft.', 'Die wordt tien keer zo groot.'], 'Lees beide temperaturen af in de grafiek.', {scene: 'grafiek', T: 20, a: 0}, 'Bij 10 °C past er ongeveer 9 gram in, bij 20 °C ongeveer 17 gram.']], r);
  },
  vocht(nv, r) {
    if (r() < .25) return vraag('vochtig of droog', [
      ['De luchtvochtigheid is 100 %. Wat betekent dat?', 'Er past bij deze temperatuur geen waterdamp meer bij.', ['De lucht bestaat helemaal uit water.', 'Het regent altijd.'], '100 % is het maximum bij die temperatuur.', {scene: 'grafiek', T: 20, a: maxdamp(20)}, 'Bij 100 % zit er zo veel waterdamp in de lucht als er bij die temperatuur in past.'],
      ['In een kamer wordt het warmer. Er komt geen waterdamp bij. Wat doet de luchtvochtigheid in procenten?', 'Die daalt.', ['Die stijgt.', 'Die blijft gelijk.'], 'In warmere lucht past meer waterdamp. Er zit nog evenveel in.', {scene: 'grafiek', T: 25, a: 9}, 'Er zit evenveel waterdamp in, maar er past meer in. Het percentage wordt dus lager.'],
      ['Waarom is de lucht in huis in de winter vaak droog?', 'Koude buitenlucht bevat weinig waterdamp en wordt binnen opgewarmd.', ['De verwarming haalt het water uit de lucht.', 'Koude lucht bevat juist veel waterdamp.'], 'Lees in de grafiek af hoeveel waterdamp er in lucht van 0 °C past.', {scene: 'grafiek', T: 20, a: 4.8}, 'In koude lucht zit weinig waterdamp. Bij het opwarmen blijft dat evenveel gram, dus het percentage daalt.']], r);
    const [T, waar] = kies(WARM, r), m = maxdamp(T), p = kies([30, 40, 50, 60, 70, 80], r), a = rond(m * p / 100, .1), v = vocht(a, T);
    return {tag: 'berekenen', prompt: `Het is ${T} °C ${waar}. In 1 m³ lucht zit ${k(a)} gram waterdamp. Bereken de luchtvochtigheid in procenten.`, beeld: {scene: 'grafiek', T, a, geheim: true}, samen: `${k(a)}/${k(rond(m, .1))} · 100 % = ${Math.round(v)} %.`, stappen: [
      getal(`Lees af hoeveel waterdamp er bij ${T} °C hoogstens in 1 m³ past.`, m, 'g/m³', 'Ga vanaf de temperatuur recht omhoog naar de lijn.', {}, [[a, 'Dat zit er nu in. Zoek wat er het meest in past.']], AFLEES),
      getal('Bereken de luchtvochtigheid.', v, '%', 'Deel wat erin zit door wat er het meest in past. Doe dat keer 100 %.', {geheim: false}, [[100 * m / a, 'Je hebt omgekeerd gedeeld.'], [a / m, 'Doe nog keer 100 %.'], [100 - v, 'Dat is het deel dat er nog bij past.']], {tol: .09})]};
  },
  dauwpunt(nv, r) {
    const dp = kies(KOUD, r), a = rond(maxdamp(dp), .1), T = dp + kies([7, 10, 12], r);
    if (r() < .6) return {tag: 'aflezen', prompt: `Lucht van ${T} °C bevat ${k(a)} gram waterdamp per m³. Lees het dauwpunt af.`, beeld: {scene: 'grafiek', T, a, geheim: true}, samen: `Het dauwpunt is ${dp} °C. Bij die temperatuur past er precies ${k(a)} gram in 1 m³.`, stappen: [
      getal('Lees het dauwpunt af.', dp, '°C', `Zoek ${k(a)} op de linker as. Ga naar rechts tot de lijn. Ga dan recht omlaag.`, {geheim: false}, [[T, 'Dat is de temperatuur van de lucht nu.'], [a, 'Dat is de hoeveelheid waterdamp. Lees de temperatuur af.']], {streng: true, tol: 1.05 / dp})]};
    if (r() < .5) { const nat = r() < .5, raam = nat ? dp - 3 : dp + 3;
      return {tag: 'beslaat het?', prompt: `In de keuken is het ${T} °C. In de lucht zit ${k(a)} gram waterdamp per m³. Het raam is ${raam} °C. Beslaat het raam?`, beeld: {scene: 'grafiek', T, a, geheim: true}, samen: `Het dauwpunt is ${dp} °C. Het raam is ${nat ? 'kouder, dus er komen druppels op' : 'warmer, dus het blijft droog'}.`, stappen: [
        getal('Lees het dauwpunt af.', dp, '°C', `Zoek ${k(a)} op de linker as. Ga naar rechts tot de lijn en dan omlaag.`, {geheim: false}, [[T, 'Dat is de temperatuur van de lucht nu.']], {streng: true, tol: 1.05 / dp}),
        keuze('Beslaat het raam?', nat ? 'ja' : 'nee', ['ja', 'nee'], r, {hint: 'Is het raam kouder dan het dauwpunt, dan komen er druppels.'})]}; }
    return vraag('zo werkt het', [
      ['Wat is het dauwpunt?', 'de temperatuur waarbij waterdamp druppels begint te worden', ['de tijd waarop het begint te dauwen', 'de temperatuur waarbij water bevriest', 'de temperatuur waarbij water kookt'], 'Lucht koelt af tot er geen waterdamp meer bij past.', {scene: 'nacht'}, 'Bij het dauwpunt is de luchtvochtigheid 100 %. Koelt de lucht nog verder af, dan ontstaan druppels.'],
      ['Waar komt de dauw op het gras vandaan?', 'uit de waterdamp in de lucht', ['uit de regen van gisteren', 'uit de wortels van het gras'], 'Het gras koelt ’s nachts af tot onder het dauwpunt.', {scene: 'nacht'}, 'Het gras wordt kouder dan het dauwpunt. Waterdamp uit de lucht wordt dan druppels op het gras.'],
      ['Waarom beslaat de spiegel als je doucht?', 'De spiegel is kouder dan het dauwpunt van de lucht.', ['Het glas laat water door.', 'De spiegel is warmer dan de lucht.'], 'Waterdamp wordt druppels tegen iets kouds.', {scene: 'grafiek', T: 25, a: 20}, 'Er komt veel waterdamp in de lucht, dus het dauwpunt stijgt. De spiegel is dan kouder dan het dauwpunt.'],
      ['In de lucht komt meer waterdamp. De temperatuur blijft gelijk. Wat doet het dauwpunt?', 'Het dauwpunt stijgt.', ['Het dauwpunt daalt.', 'Het dauwpunt blijft gelijk.'], 'Trek in de grafiek een hogere lijn naar rechts.', {scene: 'grafiek', T: 25, a: 12}, 'Met meer waterdamp is de grens al bij een hogere temperatuur bereikt.']], r);
  },
  condens(nv, r) {
    const T = kies([20, 22, 25, 30], r), N = kies([0, 5, 10, 15], r), m = maxdamp(N), a = rond(m + (maxdamp(T) - m) * kies([.3, .5, .7, .9], r), .1), w = a - m, n = rond(m, .1);
    return {tag: 'afkoelen', prompt: `Lucht van ${T} °C bevat ${k(a)} gram waterdamp per m³. De lucht koelt af tot ${N} °C. Hoeveel gram water per m³ wordt druppels?`, beeld: {scene: 'grafiek', T: N, a, geheim: true}, samen: `${k(a)} − ${k(n)} = ${k(rond(a - n, .1))} gram water per m³ wordt druppels.`, stappen: [
      getal(`Lees af hoeveel waterdamp er bij ${N} °C nog in 1 m³ past.`, m, 'g/m³', `Ga bij ${N} °C recht omhoog naar de lijn.`, {}, [[a, 'Dat zat er eerst in.']], {...AFLEES, tol: N < 8 ? .2 : .08}),
      getal('Bereken hoeveel gram druppels wordt.', w, 'g', 'Trek wat er nog in past af van wat erin zat.', {geheim: false}, [[a + m, 'Je hebt opgeteld. Zoek het verschil.'], [m, 'Dat blijft waterdamp.']], {streng: true, tol: Math.max(.1, Math.min(.3, .9 / w))})]};
  },
  wolk(nv, r) {
    const t = r();
    if (t < .25) return {tag: 'volgorde', prompt: 'De zon schijnt op een droge akker. Hoe ontstaat er een stapelwolk?', beeld: {scene: 'bel', T: 24, dp: 12}, samen: 'Warme lucht stijgt op, koelt af en bereikt het dauwpunt. Dan ontstaan druppels: de wolk.', stappen: [
      {soort: 'volgorde', vraag: 'Zet de stappen in de goede volgorde.', items: ['De grond warmt de lucht op.', 'De warme lucht stijgt op.', 'De lucht zet uit en koelt af.', 'De lucht bereikt het dauwpunt.', 'Waterdamp wordt druppels.'], hint: 'Volg de luchtbel van de grond naar boven.'}]};
    if (t < .6) { const T = kies([18, 20, 24, 26, 28], r), d = kies([4, 6, 8, 10, 12], r), dp = T - d, h = wolkhoogte(T, dp);
      return {tag: 'hoe hoog begint de wolk?', prompt: `Bij de grond is het ${T} °C. Het dauwpunt is ${dp} °C. Per graad verschil begint de wolk 125 m hoger. Hoe hoog is de onderkant van de wolk?`, beeld: {scene: 'bel', T, dp, geheim: true}, samen: `${T} − ${dp} = ${d} °C verschil. ${d} · 125 = ${h} m.`, stappen: [
        getal('Hoeveel graden is het verschil?', d, '°C', 'Trek het dauwpunt af van de temperatuur.', {}, [[T + dp, 'Je hebt opgeteld. Zoek het verschil.']]),
        getal('Hoe hoog is de onderkant van de wolk?', h, 'm', 'Doe het verschil keer 125 m.', {geheim: false}, [[T * 125, 'Gebruik het verschil, niet de temperatuur zelf.']])]}; }
    return vraag('zo werkt het', [
      ['Waar bestaat een wolk uit?', 'heel kleine druppels water en ijsdeeltjes', ['waterdamp', 'rook en stof', 'lucht zonder water'], 'Waterdamp zie je niet. Een wolk zie je wel.', {scene: 'bel', T: 24, dp: 12}, 'Een wolk bestaat uit heel kleine druppels en hoog in de lucht ook uit ijsdeeltjes.'],
      ['Waarom koelt lucht af als hij opstijgt?', 'De luchtdruk is hoger in de lucht lager, dus de lucht zet uit.', ['Hij komt dichter bij de zon.', 'Hij verliest zijn waterdamp aan de grond.'], 'Kijk hoe groot de luchtbel wordt.', {scene: 'bel', T: 24, dp: 12}, 'Hoger is de druk lager. De lucht zet uit en koelt daardoor af.'],
      ['Op een dag is de lucht bij de grond heel vochtig. Waar begint de wolk?', 'laag', ['juist heel hoog', 'dat hangt alleen van de wind af'], 'Bij vochtige lucht ligt het dauwpunt dicht bij de temperatuur.', {scene: 'bel', T: 22, dp: 19}, 'De lucht hoeft maar weinig af te koelen. De wolk begint dus laag.'],
      ['Wanneer groeit een stapelwolk uit tot een buienwolk?', 'als de lucht in de wolk warmer blijft dan de lucht eromheen', ['als het in de wolk windstil is', 'als de zon in de wolk schijnt'], 'Warme lucht stijgt zolang de lucht eromheen kouder is.', {scene: 'groei'}, 'Zolang de lucht in de wolk warmer is, stijgt hij door. De wolk kan dan meer dan 10 km hoog worden.'],
      ['Mist is eigenlijk een wolk. Wat is het verschil?', 'Mist hangt bij de grond.', ['Mist bestaat uit waterdamp.', 'Mist is altijd warmer dan een wolk.'], 'Ook mist bestaat uit druppels.', {scene: 'nacht'}, 'Mist bestaat net als een wolk uit druppels, maar hangt tegen de grond.']], r);
  },
  onweer(nv, r) {
    const t = r();
    if (t < .2) return {tag: 'volgorde', prompt: 'Hoe ontstaat een bliksem naar de grond?', beeld: {scene: 'lading', fase: 2}, samen: 'IJs en hagel botsen, de lading raakt verdeeld en ten slotte springt de lading over.', stappen: [
      {soort: 'volgorde', vraag: 'Zet de stappen in de goede volgorde.', items: ['Vochtige lucht stijgt snel tot grote hoogte.', 'IJsdeeltjes en korrels hagel botsen.', 'De wolk wordt boven + en onder −.', 'De lading springt over: bliksem.', 'De hete lucht zet uit: donder.'], hint: 'Eerst moet de wolk hoog genoeg zijn voor ijs.'}]};
    if (t < .35) return {tag: 'klik aan', prompt: 'De wolk is geladen. Welk deel is vooral negatief geladen?', beeld: {scene: 'lading', fase: 2, geheim: true}, samen: 'De zware korrels hagel zijn negatief geladen. Ze blijven lager in de wolk.', stappen: [
      {soort: 'klik', vraag: 'Klik het negatieve deel van de wolk aan.', goed: 'onder', namen: {boven: 'de bovenkant van de wolk', onder: 'de onderkant van de wolk', grond: 'de grond'}, foutbij: {boven: 'Boven zitten de lichte ijsdeeltjes. Die zijn positief.', grond: 'De grond onder de wolk wordt juist positief.'}, hint: 'De zware korrels hagel zijn negatief. Waar blijven die?', toon: {geheim: false}}]};
    if (t < .5) return {tag: 'sorteren', prompt: 'In de wolk botsen twee soorten ijs. Wat hoort bij welke soort?', beeld: {scene: 'botsing'}, samen: 'IJsdeeltjes zijn licht, worden positief en gaan omhoog. Hagelkorrels zijn zwaar, worden negatief en blijven lager.', stappen: [
      {soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: ['licht ijsdeeltje', 'zware hagelkorrel'], items: [['wordt positief (+)', 0], ['gaat mee omhoog', 0], ['wordt negatief (−)', 1], ['blijft lager in de wolk', 1]], hint: 'Kijk in het beeld wat er na een botsing gebeurt.'}]};
    return vraag('zo werkt het', [
      ['Wat is bliksem?', 'een heel grote vonk: lading die overspringt', ['vuur dat uit de wolk valt', 'zonlicht dat op de regen weerkaatst'], 'Tussen de wolk en de grond is een groot verschil in lading.', {scene: 'lading', fase: 3}, 'Bliksem is lading die in korte tijd door de lucht gaat.'],
      ['Waardoor hoor je donder?', 'De lucht wordt plotseling heet en zet heel snel uit.', ['Twee wolken botsen tegen elkaar.', 'De bliksem slaat een gat in de grond.'], 'In de bliksem is de lucht heter dan het oppervlak van de zon.', {scene: 'donder', d: 1}, 'Hete lucht zet heel snel uit. Dat geeft een harde geluidsgolf.'],
      ['Waarom slaat bliksem vaak in een toren of een losse boom in?', 'Die steken het dichtst naar de wolk toe.', ['Die zijn altijd van metaal.', 'Die zijn warmer dan de grond.'], 'De lading zoekt een weg door de lucht. Vanaf een hoog punt is die weg korter.', {scene: 'lading', fase: 3}, 'Bij een hoog punt hoeft de lading een kleiner stuk door de lucht.'],
      ['Waarom onweert het uit een gewoon klein stapelwolkje niet?', 'Het is niet hoog genoeg voor botsend ijs en hagel.', ['Er zit geen water in.', 'Het is te zwaar geladen.'], 'Voor de lading zijn ijsdeeltjes en hagelkorrels nodig.', {scene: 'groei'}, 'De lading ontstaat hoog in de wolk, waar het ver onder nul is. Daar botsen ijs en hagel.'],
      ['Blijft alle bliksem tussen wolk en grond?', 'Nee, de meeste bliksem blijft in of tussen de wolken.', ['Ja, bliksem gaat altijd naar de grond.', 'Nee, de meeste bliksem gaat naar de zon.'], 'In de wolk zelf zitten ook een plus en een min.', {scene: 'lading', fase: 2}, 'De plus en de min zitten allebei in de wolk. Daar springt de lading het vaakst over.']], r);
  },
  donder(nv, r) {
    const t = r();
    if (t < .45) { const s = kies([6, 9, 12, 15, 18, 24], r), d = afstand(s);
      return {tag: 'afstand', prompt: `Je ziet een bliksem. ${s} seconden later hoor je de donder. In 3 seconden legt geluid ongeveer 1 km af. Hoe ver weg is het onweer?`, beeld: {scene: 'donder', d, geheim: true}, samen: `${s}/3 = ${k(d)} km.`, stappen: [getal('Bereken de afstand.', d, 'km', 'Deel het aantal seconden door 3.', {geheim: false}, [[s * 3, 'Je hebt vermenigvuldigd. In 3 seconden gaat geluid maar 1 km ver.'], [s, 'Dat is de tijd in seconden.']])]}; }
    if (t < .6) { const d = kies([2, 3, 4, 5, 7], r); return {tag: 'tijd', prompt: `Het onweer is ${d} km ver weg. Geluid legt in 3 seconden ongeveer 1 km af. Hoeveel seconden na de flits hoor je de donder?`, beeld: {scene: 'donder', d, geheimTijd: true}, samen: `${d} · 3 = ${3 * d} seconden.`, stappen: [getal('Bereken de tijd.', 3 * d, 's', 'Elke kilometer duurt 3 seconden.', {geheimTijd: false}, [[d / 3, 'Je hebt gedeeld. Elke kilometer kost 3 seconden.']])]}; }
    if (t < .8) { const goed = kies(['huis', 'auto'], r), namen = Object.fromEntries(Object.entries(PLEK).map(([i, p]) => [i, p.naam]).filter(([i]) => i === goed || !PLEK[i].ok));
      return {tag: 'veilige plek', prompt: 'Er komt onweer aan. Waar ben je veilig?', beeld: {scene: 'veilig', weg: goed === 'huis' ? 'auto' : 'huis', open: true}, samen: PLEK[goed].t, stappen: [{soort: 'klik', vraag: 'Klik de veilige plek aan.', goed, namen, foutbij: Object.fromEntries(Object.entries(PLEK).map(([i, p]) => [i, p.t])), hint: 'Zoek een plek waar de lading om je heen kan gaan.', toon: {plek: goed}}]}; }
    return vraag('veilig blijven', [
      ['Je zwemt in een meer en je hoort onweer. Wat doe je?', 'Meteen het water uit en naar binnen gaan.', ['Onder water blijven tot het voorbij is.', 'Onder een boom aan de kant gaan staan.'], 'In het water ben je het hoogste punt.', {scene: 'veilig', plek: 'water'}, 'Ga het water uit en zoek een gebouw of een auto met een metalen dak.'],
      ['Waarom ben je in een auto met een metalen dak veilig?', 'De lading gaat door het metaal om je heen.', ['De rubberbanden houden de bliksem tegen.', 'Bliksem ziet een auto niet.'], 'Kijk waar de lading langs gaat.', {scene: 'veilig', plek: 'auto'}, 'Het metaal leidt de lading om je heen naar de grond. De banden doen er bijna niet toe.'],
      ['Je ziet de flits eerder dan je de donder hoort. Waarom?', 'Licht gaat veel sneller dan geluid.', ['De donder ontstaat later dan de flits.', 'Je ogen werken sneller dan je oren.'], 'De flits en de donder ontstaan tegelijk.', {scene: 'donder', d: 3}, 'Licht is er bijna meteen. Geluid doet 3 seconden over 1 km.'],
      ['Je staat in een open veld en kunt nergens heen. Wat doe je?', 'Hurken met je voeten tegen elkaar.', ['Plat op de grond gaan liggen.', 'Je paraplu opsteken.'], 'Maak jezelf klein en raak de grond op zo weinig mogelijk plaatsen.', {scene: 'veilig', plek: 'veld'}, 'Hurk met je voeten tegen elkaar. Ga niet liggen: dan kan er stroom uit de grond door je lichaam gaan.']], r);
  },
  gevoel(nv, r) {
    const t = r();
    if (t < .45) { const T = kies(TABEL.T, r), W = kies(TABEL.W, r), G = Math.round(gevoel(T, W)), opties = [G, G + 3, G - 4, T].filter((x, i, l) => l.indexOf(x) === i);
      return {tag: 'tabel lezen', prompt: `Het is ${g0(T)} °C en het waait ${W} km/h. Hoe koud voelt dat?`, beeld: {scene: 'tabel', T, W, geheim: true}, samen: `Bij ${g0(T)} °C en ${W} km/h is de gevoelstemperatuur ${g0(G)} °C.`, stappen: [
        keuze('Lees de gevoelstemperatuur af.', `${g0(G)} °C`, opties.map(x => `${g0(x)} °C`), r, {hint: 'Zoek de kolom met de temperatuur en de rij met de wind.', toon: {geheim: false}})]}; }
    if (t < .6) { const T = kies([5, 0, -5], r), [A, B] = kies([[10, 30], [20, 50], [10, 50]], r), v = Math.round(gevoel(T, A)) - Math.round(gevoel(T, B));
      return {tag: 'verschil', prompt: `Het is ${g0(T)} °C. De wind neemt toe van ${A} naar ${B} km/h. Hoeveel graden kouder voelt het dan?`, beeld: {scene: 'tabel', T}, samen: `Het voelt eerst als ${g0(gevoel(T, A))} °C en daarna als ${g0(gevoel(T, B))} °C. Dat is ${v} °C kouder.`, stappen: [getal('Bereken het verschil.', v, '°C', 'Lees twee getallen af in dezelfde kolom. Hoeveel graden zitten ertussen?', {}, [[B - A, 'Dat is het verschil in wind.']], {tol: 0})]}; }
    return vraag('wind en vocht', [
      ['Waarom voelt het met wind kouder?', 'De wind blaast het warme laagje lucht bij je huid weg.', ['De wind maakt de lucht kouder.', 'De wind brengt regen mee.'], 'Kijk naar het laagje lucht rond de arm.', {scene: 'wind', T: 0, W: 30}, 'Zonder wind houdt een warm laagje lucht je warm. Wind blaast dat laagje weg.'],
      ['Het is 2 °C. Door de wind is de gevoelstemperatuur −4 °C. Bevriest een plas water?', 'Nee, het water wordt niet kouder dan 2 °C.', ['Ja, want het voelt als −4 °C.', 'Ja, maar alleen overdag.'], 'De gevoelstemperatuur gaat over hoe snel een mens warmte verliest.', {scene: 'wind', T: 2, W: 30}, 'De lucht is 2 °C. De plas kan door de wind wel sneller afkoelen, maar niet kouder worden dan de lucht.'],
      ['Het is 30 °C. Waarom voelt vochtige lucht warmer dan droge lucht?', 'Je zweet verdampt minder goed.', ['Vochtige lucht is altijd heter.', 'Je zweet dan helemaal niet.'], 'Verdampen kost warmte. Die haalt het zweet uit je huid.', {scene: 'zweet', v: 85}, 'In vochtige lucht verdampt zweet langzaam. Je raakt je warmte dan slecht kwijt.'],
      ['Wat helpt het best tegen de kou van de wind?', 'een winddichte jas', ['een nat T-shirt', 'stil in de wind blijven staan'], 'Je wilt het warme laagje lucht vasthouden.', {scene: 'wind', T: 0, W: 30}, 'Een winddichte jas houdt het warme laagje lucht bij je lichaam.']], r);
  }
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](nv, r);
