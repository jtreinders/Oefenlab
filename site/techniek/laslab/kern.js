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

/* ---------- soort boog bij MAG ---------- */
/** Gebieden voor draad van 1,2 mm in argon met CO₂ (TWI, Job Knowledge 4). Daartussen spat het veel. */
export const BOOG = {
  kortsluit: {naam: 'kortsluitboog', wat: 'De draad raakt steeds het smeltbad en smelt daar af. Weinig warmte: geschikt voor dunne plaat.'},
  tussen: {naam: 'tussengebied', wat: 'Grote druppels vallen onregelmatig in het bad. Je krijgt veel spatten. Kies liever minder stroom en spanning, of juist meer.'},
  sproei: {naam: 'sproeiboog', wat: 'Een rij fijne druppels vliegt door de open boog. Veel warmte: geschikt voor dikke plaat onder de hand.'},
};
export const boogsoort = (U, I) => U <= 22 && I <= 200 ? 'kortsluit' : U >= 27 && I >= 250 ? 'sproei' : 'tussen';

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

/** Extra onderdelen die je alleen van dichtbij ziet. */
const ZONE = {naam: 'warmte-beïnvloede zone', wat: 'Werd heel heet, maar smolt niet. De korrels in het staal veranderen hier wel.'};
export const DICHTBIJ = {
  mag: {contactbuis: {naam: 'contactbuis', wat: 'Koperen buisje dat de draad geleidt en de lasstroom op de draad zet. Slijt en moet je op tijd vervangen.'}, zone: ZONE},
  tig: {spantang: {naam: 'spantang', wat: 'Klemt de wolfraamelektrode vast en geeft de stroom door.'}, zone: ZONE},
  bmbe: {bekleding: {naam: 'bekleding', wat: 'Smelt iets later dan de kern. Zo ontstaat een kommetje dat de druppels richt. Maakt gas en slak.'}, gas: {naam: 'gas uit de bekleding', wat: 'Houdt de lucht weg van de druppels en het smeltbad.'}, zone: ZONE},
  punt: {koelwater: {naam: 'koelwater', wat: 'Stroomt door de holle elektroden en voert warmte af. Zo blijft het koper hard en schoon.'}, zone: ZONE},
};
/** Onderdelen die in het beeld van dichtbij te zien zijn. */
export const DICHTDELEN = {
  mag: ['mondstuk', 'contactbuis', 'draad', 'gas', 'boog', 'bad', 'zone', 'platen'],
  tig: ['mondstuk', 'spantang', 'elektrode', 'staaf', 'gas', 'boog', 'bad', 'zone', 'platen'],
  bmbe: ['elektrode', 'bekleding', 'gas', 'boog', 'slak', 'bad', 'zone', 'platen'],
  punt: ['elektroden', 'koelwater', 'klont', 'zone', 'platen'],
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
  {t: 'De boog is rustig en geeft bijna geen spatten. Je werkt langzaam en precies.', m: 'tig'},
  {t: 'Voor aluminium gebruik je wisselstroom en een punt die niet smelt.', m: 'tig'},
  {t: 'Rolletjes duwen het toevoegmateriaal door het slangpakket.', m: 'mag'},
  {t: 'In de toorts zet een koperen contactbuis de stroom op het toevoegmateriaal.', m: 'mag'},
  {t: 'Het toevoegmateriaal raakt steeds op. Dan stop je en klem je een nieuw stuk in de houder.', m: 'bmbe'},
  {t: 'Een bekleding maakt tijdens het lassen zelf gas. Dat houdt de lucht weg.', m: 'bmbe'},
  {t: 'De las zit tussen de platen. Aan de buitenkant zie je alleen een rond deukje.', m: 'punt'},
  {t: 'De stroom loopt maar een fractie van een seconde. De warmte komt door de weerstand.', m: 'punt'},
];
/** Herkennen aan een praktijkfoto. De foto staat bij de uitlegstap met dezelfde id. */
export const FOTOVRAGEN = [
  {foto: 'mig-mag', m: 'mag', alt: 'Een lasser houdt met één toorts een heldere boog bij een uitlaat. Er vliegen vonken.', let: 'Er is geen losse lasstaaf. Het metaal komt uit de toorts zelf en er vliegen vonken.'},
  {foto: 'tig', m: 'tig', alt: 'Een lasser gebruikt twee handen: in de ene een toorts, in de andere een dunne staaf.', let: 'De twee handen verraden het: één voor de toorts, één voor de losse lasstaaf.'},
  {foto: 'elektrode', m: 'bmbe', alt: 'Een lasser houdt een houder met een lange staaf vast. De boog zit aan het uiteinde van die staaf.', let: 'De lange staaf in de houder is de elektrode. Die smelt af.'},
  {foto: 'puntlassen', m: 'punt', alt: 'Een machine met twee armen boven elkaar. De uiteinden wijzen naar elkaar.', let: 'De twee armen knijpen de platen samen. Er is geen toorts.'},
];
/** Wat er in het beeld te zien is, zonder de naam van de methode (voor wie het beeld niet ziet). */
export const ZIET = {
  mag: 'Een toorts met een dunne draad die uit het mondstuk komt. Naast het apparaat staan een gasfles en een rol draad.',
  tig: 'Een toorts met een spitse punt. Een losse staaf gaat van de zijkant het smeltbad in. Er staat een gasfles.',
  bmbe: 'Een dikke staaf in een houder. Op de las ligt een donkere laag. Er staat geen gasfles.',
  punt: 'Twee staven boven en onder twee dunne platen. Ze knijpen de platen samen.',
};
const METHODEHINT = 'Smelt de elektrode af? Is er een gasfles? Is er slak?';
function vraagMethode(rnd) {
  const soort = rnd(), n = soort < .6 ? kies(rnd, KENMERKEN) : soort < .8 ? kies(rnd, FOTOVRAGEN) : {m: kies(rnd, METHODEN).id}, m = methode(n.m);
  const deel = n.t ? {vraag: n.t, beeld: {m: m.id, leeg: true}}
    : n.foto ? {vraag: 'Kijk naar de foto. Let op wat er in de handen of armen zit.', foto: {stap: n.foto, alt: n.alt}, beeld: {m: m.id, leeg: true}}
      : {vraag: 'Kijk naar het beeld. Let op wat er smelt en wat het smeltbad beschermt.', beeld: {m: m.id, voorAntwoord: true, ziet: ZIET[m.id]}};
  return {niveau: 1, tag: n.t ? 'kenmerk' : n.foto ? 'foto' : 'beeld', groot: 'Welke lasmethode is dit?', ...deel,
    stappen: [keuze(rnd, 'Kies', m.naam, METHODEN.filter(x => x.id !== m.id).map(x => x.naam), {hint: METHODEHINT})],
    uitleg: `${n.let ? n.let + ' ' : ''}${m.naam}: ${m.wat}`, kort: m.naam};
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
const KWADRAAT = 'Q = I² · R · t. De stroom staat in het kwadraat.', RECHT = 'Q = I² · R · t. Kijk of deze grootheid in het kwadraat staat.';
export const PUNTFACTOREN = [
  {v: 'Bij puntlassen maak je de stroom twee keer zo groot. De tijd en de weerstand blijven gelijk.', a: 4, hint: KWADRAAT, w: 'Q = I² · R · t. Twee keer de stroom: 2² = 4 keer zo veel warmte. Daarom werkt puntlassen met een heel grote stroom en een heel korte tijd.'},
  {v: 'Bij puntlassen maak je de stroom drie keer zo groot. De tijd en de weerstand blijven gelijk.', a: 9, hint: KWADRAAT, w: 'Q = I² · R · t. Drie keer de stroom: 3² = 9 keer zo veel warmte.'},
  {v: 'Bij puntlassen maak je de tijd twee keer zo lang. De stroom en de weerstand blijven gelijk.', a: 2, hint: RECHT, w: 'De tijd staat niet in het kwadraat. Twee keer de tijd geeft twee keer zo veel warmte.'},
  {v: 'Er zit vuil tussen de platen. De weerstand wordt drie keer zo groot. De stroom en de tijd blijven gelijk.', a: 3, hint: RECHT, w: 'De weerstand staat niet in het kwadraat. Drie keer de weerstand geeft drie keer zo veel warmte. Vuil geeft daarom spatten.'},
  {v: 'Bij puntlassen halveer je de stroom. De tijd en de weerstand blijven gelijk.', a: 0.25, hint: KWADRAAT, w: 'De helft van de stroom: 0,5² = 0,25 keer zo veel warmte. Dat is nog maar een kwart.'},
];
function vraagPunt(rnd) {
  const I = kies(rnd, [6000, 8000, 10000]), R = kies(rnd, [50, 80, 100, 120]) * 1e-6, t = kies(rnd, [0.1, 0.2, 0.25, 0.3]), Q = jouleWarmte(I, R, t);
  if (rnd() < 0.3) {
    const f = kies(rnd, PUNTFACTOREN);
    return {niveau: 5, tag: 'wat verandert er?', vraag: f.v, groot: 'Hoeveel keer zo veel warmte ontstaat er?', beeld: {m: 'punt', I, t},
      stappen: [getal('Factor', f.a, {tol: f.a < 1 ? 0.01 : 0, hint: f.hint})], uitleg: f.w, kort: `${komma(f.a, 2)} keer`};
  }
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
  {v: 'Naast jou begint iemand te lassen. Jij draagt geen helm. Wat doe je?', goed: 'achter een lasscherm gaan staan of ook een lashelm opzetten', fout: ['door je wimpers kijken', 'op drie meter afstand gaan staan, dan kan het geen kwaad'], m: 'mag'},
  {v: 'Welke kleding past bij lassen?', goed: 'dichte kleding van katoen of leer die niet snel brandt', fout: ['een trui van fleece, want die is lekker warm', 'een T-shirt, want dan zweet je minder'], m: 'tig'},
  {v: 'Je tikt de slak van een las. Wat heb je nodig?', goed: 'een veiligheidsbril, want hete slak kan in je oog springen', fout: ['niets, want de boog is al uit', 'alleen gehoorbescherming'], m: 'bmbe'},
  {v: 'Het werkstuk is net gelast en ziet er weer grijs uit. Mag je het pakken?', goed: 'nee, het kan nog honderden graden zijn: gebruik een tang', fout: ['ja, want grijs metaal is afgekoeld', 'ja, als je het maar kort vasthoudt'], m: 'mag'},
  {v: 'Je last met argon in een kleine, dichte ruimte. Wat is het gevaar?', goed: 'argon verdringt de lucht, zodat je te weinig zuurstof krijgt', fout: ['argon is brandbaar en kan ontploffen', 'argon ruikt zo sterk dat je hoofdpijn krijgt'], m: 'tig'},
  {v: 'Je gaat verzinkte plaat lassen. Waar let je extra op?', goed: 'er komt zinkrook vrij: zorg voor goede afzuiging', fout: ['zink maakt de boog onzichtbaar', 'verzinkte plaat geleidt geen stroom'], m: 'punt'},
  {v: 'Je handschoenen zijn nat en je moet een nieuwe elektrode in de houder zetten. Wat doe je?', goed: 'eerst droge handschoenen aantrekken, want vocht geleidt stroom', fout: ['doorgaan, want van lasspanning voel je nooit iets', 'de elektrode ook nat maken'], m: 'bmbe'},
  {v: 'Het laswerk in een hal met een houten vloer is klaar. Waarom blijft er nog iemand kijken?', goed: 'een vonk kan gaan smeulen en pas later brand geven', fout: ['de uv-straling blijft nog een uur hangen', 'het beschermgas moet eerst oplossen'], m: 'bmbe'},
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
  {merk: 'Tussen de platen spatten vonken weg. De elektroden laten diepe deuken achter.', goed: 'te veel warmte: minder stroom of een kortere tijd', fout: ['te weinig warmte: meer stroom', 'de platen zijn te schoon'], w: 'Q = I² · R · t was te groot. De lasklont werd te groot en vloeibaar metaal spatte weg.', m: 'punt', o: 'heet'},
  {merk: 'Aan het einde van de rups zit een kuiltje met een klein scheurtje.', goed: 'de boog is te plotseling gestopt: de eindkrater is niet gevuld', fout: ['de massaklem zat te dicht bij de las', 'de plaat was te schoon'], w: 'Een kraterscheur. Houd aan het einde even stil, zodat de krater volloopt.', m: 'mag', o: 'goed'},
  {merk: 'Overal naast de rups zitten vastgeplakte metaalspetters. De boog knettert onregelmatig.', goed: 'de spanning en de draadsnelheid passen niet bij elkaar', fout: ['de las koelt te langzaam af', 'de platen zijn te vlak'], w: 'Lasspatten. Stem spanning en draadsnelheid op elkaar af en controleer het mondstuk.', m: 'mag', o: 'goed'},
  {merk: 'Op de röntgenfoto van een TIG-las zit een fel licht stipje. Daar zit iets dat zwaarder is dan staal.', goed: 'de elektrode raakte het smeltbad: er brak een stukje wolfraam af', fout: ['er zit een gasbel in de las', 'er is slak achtergebleven'], w: 'Een wolfraaminsluiting. Wolfraam houdt meer röntgenstraling tegen dan staal. Slijp de punt opnieuw en houd afstand.', m: 'tig', o: 'goed'},
  {merk: 'Twee vlakke platen staan na het lassen scheef omhoog.', goed: 'de las krimpt bij het afkoelen en trekt de platen mee', fout: ['het beschermgas heeft de platen opgetild', 'de platen zijn door de hitte blijvend langer geworden'], w: 'Vervorming door krimp. Hecht of klem de platen vast, las om en om, of zet ze vooraf iets de andere kant op.', m: 'mag', o: 'heet'},
  {merk: 'De rups heeft gaatjes. Het gas staat goed en het waait niet. Op de plaat zit roest en verf.', goed: 'vuil op de plaat verbrandt en geeft gas in het smeltbad', fout: ['de warmte-inbreng is te klein', 'de massaklem zit te goed vast'], w: 'Ook dit is porositeit. Maak de naad eerst blank en droog.', m: 'mag', o: 'goed'},
  {merk: 'Een TIG-las in roestvast staal is grijs en korrelig. De lasser trok de toorts na het lassen meteen weg.', goed: 'er kwam lucht bij het hete metaal: laat het gas nastromen', fout: ['de elektrode was te scherp geslepen', 'er is te weinig warmte gebruikt'], w: 'Verbrand oppervlak. Houd de toorts boven de las tot het metaal is afgekoeld.', m: 'tig', o: 'goed'},
  {merk: 'Een dag na het lassen van dik, sterk staal zit er een scheur naast de las.', goed: 'het staal koelde te snel af en er zat waterstof in', fout: ['het staal koelde te langzaam af', 'er was te veel beschermgas'], w: 'Een koudscheur. Verwarm het staal voor en gebruik droge elektroden.', m: 'bmbe', o: 'goed'},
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
/** Kenmerk van een vraag: twee vragen met dezelfde sleutel zijn voor de leerling dezelfde vraag. */
export const sleutel = q => [q.vraag, q.groot, q.foto?.stap || '', q.beeld.voorAntwoord ? q.beeld.m + (q.beeld.markeer || '') : ''].join('|');
/** Maakt een vraag. Geef een Set mee met de sleutels van de ronde, dan komt een vraag niet twee keer langs. */
export function maakVraag(niveau, rnd = Math.random, gehad = null) {
  let q;
  for (let poging = 0; poging < 60; poging++) {
    q = MAKERS[niveau === 8 ? 1 + Math.floor(rnd() * 7) : niveau](rnd);
    if (!gehad?.has(sleutel(q))) break;
  }
  gehad?.add(sleutel(q));
  return q;
}
// Getalcontrole: gedeeld met de andere techniek-labs (afrondingsbewust, kelvin met 273 of 273,15).
export {getalGoed, getalDenkfout, getalMetEenheid} from '../oefenen/getal.js';
export function leesGetal(t) {
  let s = String(t).trim().replace(/\s/g, '').replace(/^≈/, '');
  if (/e/i.test(s)) { const x = Number(s.replace(',', '.')); return Number.isFinite(x) ? x : NaN; }
  if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  return /^-?\d*(\.\d+)?$/.test(s) && /\d/.test(s) ? Number(s) : NaN;
}
