/* Lassen – rekenkern (geen DOM). Getest in bronnen/tests/laslab.test.mjs.
 *
 * Vier lasmethoden: MIG/MAG, TIG, elektrodelassen (BMBE) en puntlassen.
 * Rekenen:
 *  - elektrisch vermogen van de boog: P = U · I
 *  - warmte-inbreng (booglassen): Q = k · U · I : v, in kJ/mm (v in mm/s), met het thermisch rendement k
 *    zoals in NEN-EN 1011-1 / ISO/TR 17671: 0,8 voor MIG/MAG en BMBE, 0,6 voor TIG.
 *  - puntlassen: Q = I² · R · t (wet van Joule).
 * Het beeld van de lasrups (inbranding, breedte, oordeel) is een SCHEMATISCH lesmodel: het laat de
 * richting zien (meer warmte → diepere inbranding), geen echte waarden. In het echt geldt de lasprocedure (WPS).
 */

export const METHODEN = [
  {id: 'mag', naam: 'MIG/MAG-lassen', kort: 'MIG/MAG', k: 0.8, U: [16, 30], I: [60, 300], v: [3, 10], std: {U: 20, I: 140, v: 5},
   wat: 'Een draad komt automatisch uit de toorts en smelt af. Een beschermgas houdt de lucht weg van het smeltbad.',
   gas: 'menggas (argon met CO₂) of CO₂ bij MAG; argon bij MIG', toevoeg: 'draad uit de toorts (afsmeltend)'},
  {id: 'tig', naam: 'TIG-lassen', kort: 'TIG', k: 0.6, U: [10, 16], I: [30, 200], v: [1, 4], std: {U: 12, I: 100, v: 1.5},
   wat: 'Een wolfraamelektrode smelt niet af. Je voegt met de andere hand een lasstaaf toe. Argon beschermt het smeltbad.',
   gas: 'argon', toevoeg: 'losse lasstaaf (met de hand)'},
  {id: 'bmbe', naam: 'Elektrodelassen (BMBE)', kort: 'elektrode', k: 0.8, U: [20, 28], I: [50, 200], v: [2, 6], std: {U: 23, I: 110, v: 3},
   wat: 'Een beklede elektrode smelt af. De bekleding maakt gas en slak die het smeltbad beschermen. Na het lassen tik je de slak eraf.',
   gas: 'geen gasfles: de bekleding maakt zelf gas en slak', toevoeg: 'de elektrode zelf (afsmeltend)'},
  {id: 'punt', naam: 'Puntlassen', kort: 'puntlassen', k: 1, R: 100e-6, I: [4000, 12000], t: [0.1, 0.5], std: {I: 8000, t: 0.2},
   wat: 'Twee koperen elektroden knijpen twee platen samen. Een grote stroom maakt de platen op één punt heet: er ontstaat een lasklont.',
   gas: 'geen', toevoeg: 'geen: de platen smelten zelf'},
];
export const methode = id => METHODEN.find(m => m.id === id) || METHODEN[0];

/** Elektrisch vermogen (W) van de lasboog. */
export const vermogen = (U, I) => U * I;
/** Warmte-inbreng (kJ/mm): Q = k · U · I : (v · 1000), v in mm/s. */
export const warmteInbreng = (k, U, I, v) => k * U * I / (v * 1000);
/** Warmte bij puntlassen (J): Q = I² · R · t. */
export const jouleWarmte = (I, R, t) => I * I * R * t;

/* ---------- schematisch model van de lasrups ---------- */
export const DIKTE = {min: 2, max: 10, std: 5};
/** Puntlassen van twee platen van 1 mm: richtgebied voor de warmte in dit lesmodel (J). */
export const PUNT = {min: 800, max: 2000};
/** Richtgebied voor de warmte-inbreng in dit LESMODEL (kJ/mm), afhankelijk van de plaatdikte (mm). */
export const richtgebied = d => ({min: 0.06 * d + 0.05, max: 0.18 * d + 0.2});
/** Oordeel en vorm van de rups (schematisch). */
export function rups(m, o) {
  if (m.id === 'punt') {
    const Q = jouleWarmte(o.I, m.R, o.t), min = PUNT.min, max = PUNT.max;
    const oordeel = Q < min ? 'koud' : Q > max ? 'heet' : 'goed';
    return {Q, min, max, oordeel, klont: Math.min(1.3, Q / ((min + max) / 2))};
  }
  const Q = warmteInbreng(m.k, o.U, o.I, o.v), r = richtgebied(o.d);
  const f = Q / ((r.min + r.max) / 2);
  const oordeel = Q < r.min ? 'koud' : Q > r.max ? 'heet' : 'goed';
  return {Q, ...r, oordeel, inbranding: Math.min(1.25, f), breedte: Math.min(1.5, 0.5 + 0.5 * f)};
}
export const OORDEEL = {
  koud: {kort: 'te weinig warmte', wat: 'Het metaal smelt niet goed samen: bindingsfouten en geen doorlassing. De rups ligt bol bovenop.', doe: 'Meer stroom of langzamer lassen.'},
  goed: {kort: 'goed', wat: 'Het smeltbad dringt goed in beide platen en de rups vloeit mooi uit.', doe: 'Houd deze instelling en een gelijke snelheid aan.'},
  heet: {kort: 'te veel warmte', wat: 'Te diepe inbranding: kans op doorbranden en inkarteling (een groef langs de rups). Het materiaal vervormt.', doe: 'Minder stroom of sneller lassen.'},
};

export const OORDEEL_PUNT = {
  koud: {kort: 'te weinig warmte', wat: 'Er ontstaat bijna geen lasklont. De platen laten los als je eraan trekt.', doe: 'Meer stroom of een langere lastijd.'},
  goed: {kort: 'goed', wat: 'Er ontstaat een stevige lasklont tussen de platen.', doe: 'Houd deze instelling aan.'},
  heet: {kort: 'te veel warmte', wat: 'Gesmolten metaal spat weg tussen de platen en de elektroden drukken diep in de plaat.', doe: 'Minder stroom of een kortere lastijd.'},
};

/* ---------- onderdelen ---------- */
export const ONDERDELEN = {
  mag: {toorts: {naam: 'lastoorts', wat: 'Hiermee leid je de draad, de stroom en het gas naar de las.'}, draad: {naam: 'lasdraad', wat: 'Smelt af en vult de las.'},
    gas: {naam: 'beschermgas', wat: 'Houdt zuurstof en stikstof uit de lucht weg van het smeltbad.'}, boog: {naam: 'lasboog', wat: 'Heel hete vonk tussen draad en werkstuk. Geeft fel licht en uv-straling.'},
    bad: {naam: 'smeltbad', wat: 'Vloeibaar metaal. Stolt tot de lasrups.'}, klem: {naam: 'massaklem', wat: 'Sluit de stroomkring via het werkstuk.'},
    apparaat: {naam: 'lasapparaat', wat: 'Levert de lasstroom. Heeft een + en een − aansluiting.'}, platen: {naam: 'werkstuk (twee platen)', wat: 'Twee platen met een V-naad ertussen. De las vult de naad.'}, fles: {naam: 'gasfles', wat: 'Menggas of CO₂. De drukregelaar stelt de gasstroom in.'}, haspel: {naam: 'draadaanvoer', wat: 'Rol lasdraad. Rolletjes duwen de draad door het slangpakket naar de toorts.'}, mondstuk: {naam: 'gasmondstuk', wat: 'Leidt het gas rond de draad. Binnenin zit de koperen contactbuis die de stroom op de draad zet.'}},
  tig: {elektrode: {naam: 'wolfraamelektrode', wat: 'Smelt niet af. Tussen deze punt en het werkstuk brandt de boog.'}, staaf: {naam: 'lasstaaf', wat: 'Toevoegmateriaal dat je met de hand in het smeltbad steekt.'},
    gas: {naam: 'argon', wat: 'Edelgas dat het smeltbad en de elektrode beschermt.'}, boog: {naam: 'lasboog', wat: 'Rustige boog, weinig spatten.'},
    bad: {naam: 'smeltbad', wat: 'Vloeibaar metaal. Stolt tot de lasrups.'}, klem: {naam: 'massaklem', wat: 'Sluit de stroomkring via het werkstuk.'},
    apparaat: {naam: 'lasapparaat', wat: 'Levert de lasstroom. Heeft een + en een − aansluiting.'}, platen: {naam: 'werkstuk (twee platen)', wat: 'Twee platen met een V-naad ertussen. De las vult de naad.'}, fles: {naam: 'argonfles', wat: 'Zuiver argon. De drukregelaar stelt de gasstroom in.'}, mondstuk: {naam: 'keramisch mondstuk', wat: 'Hittebestendig mondstuk dat het argon rond de elektrode leidt.'}},
  bmbe: {elektrode: {naam: 'beklede elektrode', wat: 'Metalen kern met bekleding. Smelt af en wordt steeds korter.'}, houder: {naam: 'elektrodehouder', wat: 'Klemt de elektrode vast en voert de stroom aan.'},
    slak: {naam: 'slak', wat: 'Laag van de gesmolten bekleding op de rups. Beschermt tijdens het afkoelen. Tik je er later af.'}, boog: {naam: 'lasboog', wat: 'Tussen de elektrode en het werkstuk.'},
    bad: {naam: 'smeltbad', wat: 'Vloeibaar metaal onder de boog.'}, klem: {naam: 'massaklem', wat: 'Sluit de stroomkring via het werkstuk.'},
    apparaat: {naam: 'lasapparaat', wat: 'Levert de lasstroom. Heeft een + en een − aansluiting.'}, platen: {naam: 'werkstuk (twee platen)', wat: 'Twee platen met een V-naad ertussen. De las vult de naad.'}},
  punt: {elektroden: {naam: 'koperen elektroden', wat: 'Knijpen de platen samen en voeren de stroom aan. Koper geleidt goed en blijft koel.'},
    platen: {naam: 'platen', wat: 'Twee dunne stalen platen op elkaar.'}, klont: {naam: 'lasklont', wat: 'Gesmolten punt tussen de platen. Na het stollen zitten de platen vast.'},
    trafo: {naam: 'lastransformator', wat: 'Maakt van de netspanning een lage spanning met een heel grote stroom.'}},
};

/* =====================================================================
 * OEFENEN
 * ===================================================================== */
export const NIVEAUS = [
  {id: 1, titel: 'Welke lasmethode?', zin: 'Herken de methode aan de kenmerken.', ex: 'wolfraam · slak'},
  {id: 2, titel: 'Onderdelen', zin: 'Welk onderdeel is gemarkeerd?', ex: 'massaklem · lasklont'},
  {id: 3, titel: 'Vermogen van de boog', zin: 'P = U · I', ex: 'P = 3,2 kW'},
  {id: 4, titel: 'Warmte-inbreng', zin: 'Q = k · U · I : v', ex: 'Q = 0,5 kJ/mm'},
  {id: 5, titel: 'Puntlassen', zin: 'Q = I² · R · t', ex: 'Q = 1,3 kJ'},
  {id: 6, titel: 'Veilig lassen', zin: 'Straling, dampen, brand en stroom.', ex: 'lashelm · afzuiging'},
  {id: 7, titel: 'Lasfouten', zin: 'Wat ging er mis, en wat verander je?', ex: 'porositeit · doorbranden'},
  {id: 8, titel: 'Alles door elkaar', zin: 'Vragen uit alle onderdelen.', ex: 'mix'},
];
const kies = (rnd, l) => l[Math.floor(rnd() * l.length)];
function schud(rnd, l) { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function keuze(rnd, titel, goed, fout, extra = {}) { const opties = schud(rnd, [goed, ...fout]); return {soort: 'keuze', titel, opties, goed: opties.indexOf(goed), ...extra}; }
const getal = (titel, antwoord, extra = {}) => ({soort: 'getal', titel, antwoord, tol: 0.01, ...extra});
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});

export const KENMERKEN = [
  {t: 'De elektrode is van wolfraam en smelt niet af.', m: 'tig'},
  {t: 'Je houdt in de ene hand de toorts en in de andere een lasstaaf.', m: 'tig'},
  {t: 'Een draad komt automatisch uit de toorts.', m: 'mag'},
  {t: 'Er komt een gasfles met menggas of CO₂ bij, en een rol draad.', m: 'mag'},
  {t: 'Na het lassen tik je een laag slak van de rups.', m: 'bmbe'},
  {t: 'Werkt zonder gasfles, ook buiten in de wind. De elektrode wordt steeds korter.', m: 'bmbe'},
  {t: 'Twee koperen punten knijpen twee platen samen. Geen boog, geen toevoegmateriaal.', m: 'punt'},
  {t: 'Wordt veel gebruikt door robots in een autofabriek voor dunne plaat, zonder toevoegmateriaal.', m: 'punt'},
];
function vraagMethode(rnd) {
  const k = kies(rnd, KENMERKEN), m = methode(k.m);
  return {niveau: 1, tag: 'herkennen', vraag: k.t, groot: 'Welke lasmethode is dit?', beeld: {m: 'mag', wachten: true, verberg: true},
    stappen: [keuze(rnd, 'Kies', m.naam, METHODEN.filter(x => x.id !== m.id).map(x => x.naam), {hint: 'Smelt de elektrode af? Is er een gasfles? Is er slak?'})],
    uitleg: `${m.naam}: ${m.wat}`, kort: m.naam};
}
function vraagOnderdeel(rnd) {
  const m = kies(rnd, METHODEN), O = ONDERDELEN[m.id], d = kies(rnd, Object.keys(O));
  const fout = schud(rnd, Object.keys(O).filter(x => x !== d).map(x => O[x].naam).filter(n => n !== O[d].naam)).slice(0, 3);
  return {niveau: 2, tag: m.kort, vraag: `Dit is ${m.naam.toLowerCase().replace('mig/mag', 'MIG/MAG').replace('tig', 'TIG').replace('bmbe', 'BMBE')}.`, groot: 'Welk onderdeel is gemarkeerd?',
    beeld: {m: m.id, markeer: d, voorAntwoord: true},
    stappen: [keuze(rnd, 'Kies de naam', O[d].naam, fout, {hint: 'Volg de stroom: van het apparaat via de toorts of de elektrode, door de boog, naar het werkstuk en terug via de massaklem.'})],
    uitleg: `De ${O[d].naam}: ${O[d].wat}`, kort: O[d].naam};
}
function vraagVermogen(rnd) {
  const m = kies(rnd, METHODEN.filter(x => x.id !== 'punt')), U = kies(rnd, [m.U[0] + 2, Math.round((m.U[0] + m.U[1]) / 2), m.U[1] - 2]), I = kies(rnd, [80, 100, 120, 150, 180]);
  return {niveau: 3, tag: 'P = U · I', vraag: `Bij ${m.naam} is de boogspanning ${U} V en de lasstroom ${I} A.`, groot: 'Hoeveel elektrisch vermogen gaat er in de boog?',
    beeld: {m: m.id, U, I},
    stappen: [getal('Vermogen', U * I, {eenheid: 'W', denkfouten: [[U, 'Dit is de spanning. Voor vermogen heb je ook de stroomsterkte nodig.'], [I, 'Dit is de stroomsterkte. Voor vermogen heb je ook de spanning nodig.'], [U / I, 'Spanning gedeeld door stroomsterkte geeft weerstand. Controleer de formule voor vermogen.']], hint: 'P = U · I'})],
    uitleg: `P = ${U} × ${I} = ${U * I} W = ${komma(U * I / 1000, 2)} kW. Bijna al dit vermogen wordt warmte.`, kort: `P = ${U * I} W`};
}
function vraagInbreng(rnd) {
  const m = kies(rnd, METHODEN.filter(x => x.id !== 'punt')), U = Math.round((m.U[0] + m.U[1]) / 2), I = kies(rnd, [80, 100, 120, 150, 180]), v = kies(rnd, [2, 3, 4, 5]);
  const Q = warmteInbreng(m.k, U, I, v), soort = kies(rnd, ['Q', 'Q', 'sneller']);
  if (soort === 'sneller') return {niveau: 4, tag: 'sneller lassen', vraag: `Je last met ${m.naam}. Je gaat twee keer zo snel lassen, met dezelfde stroom en spanning.`, groot: 'Wat gebeurt er met de warmte-inbreng?',
    beeld: {m: m.id, U, I, v},
    stappen: [keuze(rnd, 'De warmte-inbreng wordt…', 'half zo groot', ['twee keer zo groot', 'even groot'], {hint: 'Q = k · U · I : v. De snelheid staat onder de deelstreep.'})],
    uitleg: 'Q = k · U · I : v. Twee keer zo snel: dezelfde warmte verdeeld over twee keer zo veel millimeter. De inbranding wordt minder diep.', kort: 'half zo groot'};
  return {niveau: 4, tag: 'Q = k · U · I : v', vraag: `${m.naam}: U = ${U} V, I = ${I} A, lassnelheid ${v} mm/s. Het thermisch rendement k is ${komma(m.k, 1)}.`, groot: 'Bereken de warmte-inbreng in kJ/mm.',
    beeld: {m: m.id, U, I, v},
    stappen: [getal('Vermogen van de boog', U * I, {eenheid: 'W', tussen: true, hint: 'P = U · I'}),
      getal('Warmte-inbreng', Q, {eenheid: 'kJ/mm', tol: 0.02, hint: `Q = k · P : v = ${komma(m.k, 1)} × ${U * I} : ${v} J/mm. Deel door 1000 voor kJ/mm.`})],
    uitleg: `Q = ${komma(m.k, 1)} × ${U * I} : ${v} = ${komma(Q * 1000, 0)} J/mm = ${komma(Q, 2)} kJ/mm.`, kort: `Q = ${komma(Q, 2)} kJ/mm`};
}
function vraagPunt(rnd) {
  const I = kies(rnd, [6000, 8000, 10000]), R = kies(rnd, [50, 80, 100, 120]) * 1e-6, t = kies(rnd, [0.1, 0.2, 0.25, 0.3]), Q = jouleWarmte(I, R, t);
  if (rnd() < 0.3) return {niveau: 5, tag: 'twee keer de stroom', vraag: 'Bij puntlassen maak je de stroom twee keer zo groot. De tijd en de weerstand blijven gelijk.', groot: 'Hoeveel keer zo veel warmte ontstaat er?',
    beeld: {m: 'punt', I, t},
    stappen: [getal('Factor', 4, {tol: 0, hint: 'Q = I² · R · t. De stroom staat in het kwadraat.'})],
    uitleg: 'Q = I² · R · t. Twee keer de stroom: 2² = 4 keer zo veel warmte. Daarom werkt puntlassen met een heel grote stroom en een heel korte tijd.', kort: '4 keer'};
  return {niveau: 5, tag: 'Q = I² · R · t', vraag: `Bij puntlassen loopt ${I} A door de platen. De weerstand tussen de platen is ${komma(R * 1e6, 0)} µΩ. De stroom loopt ${komma(t, 2)} s.`, groot: 'Hoeveel warmte ontstaat er?',
    beeld: {m: 'punt', I, t},
    stappen: [getal('Weerstand in Ω', R, {eenheid: 'Ω', tussen: true, tol: 0.01, hint: '1 µΩ = 0,000001 Ω'}), getal('Warmte', Q, {eenheid: 'J', tol: 0.01, hint: 'Q = I² · R · t'})],
    uitleg: `Q = ${I}² × ${komma(R, 6)} × ${komma(t, 2)} = ${komma(Q, 0)} J.`, kort: `Q = ${komma(Q, 0)} J`};
}
export const VEILIG = [
  {v: 'Waarom draag je een lashelm met een donker filter?', goed: 'de boog geeft fel licht en uv-straling die je ogen beschadigen ("lasogen")', fout: ['om de vonken tegen te houden, het licht is niet gevaarlijk', 'alleen om beter te kunnen zien'], m: 'mag'},
  {v: 'Waarom moet je huid bedekt zijn bij het lassen?', goed: 'uv-straling van de boog verbrandt je huid, net als zonnebrand', fout: ['alleen tegen de kou', 'het maakt niet uit bij korte lassen'], m: 'tig'},
  {v: 'Waarom gebruik je afzuiging bij het lassen?', goed: 'lasrook bevat schadelijke deeltjes en gassen', fout: ['om het werkstuk af te koelen', 'om het beschermgas weg te zuigen'], m: 'mag'},
  {v: 'Je gaat lassen naast een bak met poetsdoeken. Wat doe je?', goed: 'eerst alles wat kan branden weghalen of afdekken, en een blusmiddel klaarzetten', fout: ['snel lassen, dan gaat het wel goed', 'de doeken nat maken met olie'], m: 'bmbe'},
  {v: 'Waarom moet de massaklem goed vastzitten, dicht bij de las?', goed: 'anders zoekt de lasstroom een andere weg en kan er iets heet worden of kun je een schok krijgen', fout: ['dat is alleen voor de mooie rups', 'de massaklem houdt het werkstuk op zijn plaats'], m: 'bmbe'},
  {v: 'Wat doe je met een gasfles in de werkplaats?', goed: 'rechtop zetten en met een ketting vastzetten', fout: ['plat neerleggen, dan kan hij niet vallen', 'in de zon zetten, dan blijft de druk goed'], m: 'tig'},
];
function vraagVeilig(rnd) {
  const b = kies(rnd, VEILIG);
  return {niveau: 6, tag: 'veiligheid', vraag: b.v, groot: 'Kies het goede antwoord.', beeld: {m: b.m, wachten: true},
    stappen: [keuze(rnd, 'Kies', b.goed, b.fout, {hint: 'Denk aan straling, rook, brand en stroom.'})], uitleg: b.goed[0].toUpperCase() + b.goed.slice(1) + '.', kort: 'veiligheid'};
}
export const FOUTEN = [
  {merk: 'De rups ligt bol bovenop de plaat. Aan de achterkant is niets te zien. Bij een buigproef breekt de las langs de rand.', goed: 'te weinig warmte: meer stroom of langzamer lassen', fout: ['te veel warmte: minder stroom', 'te weinig beschermgas'], w: 'Bindingsfout en geen doorlassing door te weinig warmte-inbreng.', m: 'mag', o: 'koud'},
  {merk: 'Er zit een gat in de dunne plaat waar je hebt gelast.', goed: 'te veel warmte: minder stroom of sneller lassen', fout: ['te weinig warmte: meer stroom', 'de massaklem zat los'], w: 'Doorbranden door een te grote warmte-inbreng.', m: 'mag', o: 'heet'},
  {merk: 'De rups zit vol kleine gaatjes, als een spons. Je last buiten en het waait.', goed: 'het beschermgas waait weg: lucht komt bij het smeltbad', fout: ['de stroom is te hoog', 'de lasstaaf is te dik'], w: 'Porositeit: gasbellen in de las. Bescherm de plek tegen tocht of controleer de gasstroom.', m: 'mag', o: 'goed'},
  {merk: 'Na het lassen van een tweede laag zitten er stukjes slak in de las.', goed: 'de slak van de eerste laag is niet goed weggehaald', fout: ['er was te veel beschermgas', 'de elektrode was te kort'], w: 'Slakinsluiting. Tik en borstel de slak van elke laag weg voordat je verder last.', m: 'bmbe', o: 'goed'},
  {merk: 'Langs de rand van de rups zit een groef in de plaat.', goed: 'te veel warmte of een te lange boog: inkarteling', fout: ['te weinig toevoegmateriaal door een te koude las', 'de slak is te dik'], w: 'Inkarteling verzwakt de las. Minder stroom, een kortere boog of een andere toortshoek.', m: 'tig', o: 'heet'},
  {merk: 'De puntlas laat los als je de platen uit elkaar trekt. Er is bijna geen lasklont.', goed: 'te weinig warmte: meer stroom of een langere tijd', fout: ['te veel stroom', 'de elektroden zijn van koper'], w: 'Q = I² · R · t was te klein: de platen zijn niet gesmolten.', m: 'punt', o: 'koud'},
];
function vraagFout(rnd) {
  const f = kies(rnd, FOUTEN);
  const hints = {
    koud: 'Kijk in de doorsnede hoe ver de las in de platen komt.',
    heet: 'Vergelijk de vorm van het smeltbad met de dikte van de plaat.',
    goed: 'Kijk naar de buitenkant en bedenk wat tijdens het lassen in het smeltbad kon komen.'
  };
  return {niveau: 7, tag: 'lasfout', vraag: f.merk, groot: 'Wat is de oorzaak?', beeld: {m: f.m, oordeel: f.o, wachten: true},
    stappen: [keuze(rnd, 'Kies', f.goed, f.fout, {hint: hints[f.o], hintKort: 'Kijk waar het defect zit. Welke stap in het proces beïnvloedt die plek?'})], uitleg: f.w, kort: f.goed.split(':')[0]};
}
const MAKERS = {1: vraagMethode, 2: vraagOnderdeel, 3: vraagVermogen, 4: vraagInbreng, 5: vraagPunt, 6: vraagVeilig, 7: vraagFout};
export function maakVraag(niveau, rnd = Math.random) { const n = niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau; return MAKERS[n](rnd); }
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '');
  if (/e/i.test(s)) { const x = Number(s.replace(',', '.')); return Number.isFinite(x) ? x : NaN; }
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
