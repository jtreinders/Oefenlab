/* Elektriciteit in huis – rekenkern. Geen DOM; getest in bronnen/tests/elektriciteit-in-huis.test.mjs. */
import {leesGetal, getalGoed, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {leesGetal, puntAanwijzing};
export const NIVEAUS = [{id: 'ob', naam: 'klas 1-2'}, {id: 'bb', naam: 'basis', extra: 'de stroom in een groep berekenen'}, {id: 'kb', naam: 'kader', extra: 'de stroom in een groep berekenen en uitrekenen wat er nog bij kan'}, {id: 'gt', naam: 'gl/tl', extra: 'de stroom in een groep berekenen en uitrekenen wat er nog bij kan'}];
const volg = NIVEAUS.map(n => n.id);
export const vanaf = (nv, min) => volg.indexOf(nv) >= volg.indexOf(min);
export const komma = (x, c = 3) => { const [h, d] = String(+(+x).toPrecision(Math.max(c, Math.floor(Math.log10(Math.abs(x) || 1)) + 1))).split('.'); return (h.length > 4 ? h.replace(/\B(?=(\d{3})+$)/g, ' ') : h) + (d ? ',' + d : ''); };
export const kloptStap = (st, x) => getalGoed({antwoord: st.antwoord, tol: st.exact ? 0 : .05, niveau: st.exact ? undefined : 'vmbo', streng: st.exact}, x);
export const schrijf = (t, nv) => vanaf(nv, 'kb') ? t : String(t).replace(/ · /g, ' × ').replace(/ \/ /g, ' : ');

/* ---------- het huis ---------- */
export const U = 230, IMAX = 16, PMAX = U * IMAX, LEKMAX = .03;
export const GROEPEN = [
  {naam: 'keuken', app: [['waterkoker', 2200], ['oven', 2500], ['koelkast', 100]]},
  {naam: 'woonkamer', app: [['kachel', 2000], ['tv', 100], ['lamp', 10]]},
  {naam: 'badkamer', app: [['wasmachine', 2200], ['droger', 2500], ['föhn', 1800]]}
];
export const APP = Object.fromEntries(GROEPEN.flatMap((g, i) => g.app.map(([n, P]) => [n, {P, groep: i}])));
/** Wat gebeurt er in het huis? aan: namen van apparaten die aan staan. fout: null, 'kort' (snoer van de waterkoker) of 'lek' (kast van de wasmachine, met aarddraad). */
export function huis(aan, fout = null) {
  const P = GROEPEN.map(g => g.app.reduce((s, [n, p]) => s + (aan.includes(n) ? p : 0), 0)), I = P.map(p => p / U);
  const te = I.findIndex(i => i > IMAX);
  const uit = fout === 'lek' ? {wie: 'aardlek', groep: null, waarom: 'lekstroom', tijd: .9} : fout === 'kort' ? {wie: 'groep', groep: 0, waarom: 'kortsluiting', tijd: .9} : te >= 0 ? {wie: 'groep', groep: te, waarom: 'overbelasting', tijd: 3} : null;
  return {P, I, uit, werkt: n => aan.includes(n) && !(uit && (uit.wie === 'aardlek' || uit.groep === APP[n].groep))};
}
/** Aardlekschakelaar bij één wasmachine van 2000 W. Voorbeeldwaarden: 2 A door de aarddraad, 0,12 A door een mens. */
export function aardlek({lek, aarde, raakt}) {
  const terug = 2000 / U, lekA = !lek ? 0 : aarde ? 2 : raakt ? .12 : 0;
  return {heen: terug + lekA, terug, lek: lekA, via: !lekA ? null : aarde ? 'aarddraad' : 'mens', uit: lekA > LEKMAX, gevaar: lek && !aarde};
}

/* ---------- leerpad ---------- */
/* Geen stappen die vervallen: de eindvragen zijn keuzevragen. Wel een voorbeeld vooraf; zie gedeeld/oefensteun.js. */
export const TUSSEN = [];
export const LEVELS = [
  {id: 'oorzaak', titel: 'Wat gaat er mis?', ex: 'overbelasting, kortsluiting of lekstroom', desc: 'Herken de oorzaak en de beveiliging.', min: 'ob'},
  {id: 'optellen', titel: 'Past het op één groep?', ex: 'hoogstens 3680 W', desc: 'Tel de vermogens van de apparaten op.', min: 'ob'},
  {id: 'stroom', titel: 'De stroom in een groep', ex: 'I = P / U', desc: 'Reken om naar ampère. Slaat de automaat uit?', min: 'bb'},
  {id: 'lek', titel: 'De aardlekschakelaar', ex: 'heen − terug', desc: 'Vergelijk de stroom heen en terug.', min: 'ob'},
  {id: 'veilig', titel: 'Draden en veiligheid', ex: 'bruin, blauw, geelgroen', desc: 'Kies de juiste draad en de veilige keuze.', min: 'ob'},
  {id: 'ruimte', titel: 'Hoeveel kan er nog bij?', ex: 'P = U · I', desc: 'Reken uit wat er nog bij kan op een groep.', min: 'kb'}
];
export const levelsVoor = nv => LEVELS.filter(l => vanaf(nv, l.min));
const kies = (a, r) => a[Math.floor(r() * a.length)];
const hussel = (a, r) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const keuze = (vraag, goed, fout, r, extra = {}) => ({soort: 'keuze', vraag, goed, opties: hussel([goed, ...fout], r), ...extra});
const getal = (vraag, antwoord, eenheid, hint, toon, fouten = [], extra = {}) => ({soort: 'getal', vraag, antwoord, eenheid, hint, toon, fouten: fouten.filter(([x]) => Number.isFinite(x) && Math.abs(x - antwoord) > .12 * Math.abs(antwoord)), ...extra});
const k = komma;
const LIJST = [['waterkoker', 2200], ['oven', 2500], ['magnetron', 1200], ['airfryer', 1500], ['broodrooster', 900], ['tosti-ijzer', 800], ['strijkijzer', 2400], ['stofzuiger', 700], ['föhn', 1800], ['elektrische kachel', 2000], ['wasmachine', 2200], ['droger', 2500], ['spelcomputer', 200], ['tv', 100], ['koffiezetter', 1400], ['frituurpan', 2000]];
const set = (n, r) => hussel(LIJST, r).slice(0, n);
const noem = a => a.map(([n, P]) => `${n} (${P} W)`).join(', ').replace(/, ([^,]*)$/, ' en $1');

const OV = 'overbelasting', KS = 'kortsluiting', LS = 'lekstroom', AU = 'de groepsautomaat', AL = 'de aardlekschakelaar';
export const OORZAKEN = [
  [OV, 'De waterkoker, de airfryer en het tosti-ijzer staan aan op dezelfde groep. Na een tijdje valt de stroom in de keuken uit.'],
  [OV, 'Op een feest zitten twee frituurpannen en een koffiezetter op één groep. Na een paar minuten is alles in de tent uit.'],
  [OV, 'Een kachel van 2000 W draait al een uur. Je zet op dezelfde groep het strijkijzer aan. Even later valt die groep uit.'],
  [OV, 'De wasmachine en de droger zitten samen op één groep. Als ze tegelijk verwarmen, valt die groep uit.'],
  [KS, 'De hond heeft een snoer kapot gebeten. De twee koperen draden raken elkaar. Meteen is er een knal en valt de groep uit.'],
  [KS, 'Iemand boort door een kabel in de muur. De boor verbindt de fasedraad en de nuldraad met elkaar. De groep valt meteen uit.'],
  [KS, 'In een oude lamp is de isolatie versleten. De fasedraad raakt de nuldraad. Zodra je de stekker erin doet, valt de groep uit.'],
  [KS, 'Een stoelpoot heeft een verlengsnoer geplet. De draden binnenin raken elkaar. De groep valt meteen uit.'],
  [LS, 'De fasedraad in de wasmachine raakt de metalen kast. De kast zit aan de aarddraad. In het hele huis valt de stroom uit.'],
  [LS, 'Er is regenwater in een buitenlamp gelopen. Een klein beetje stroom loopt via het water naar de grond. Het licht in huis gaat uit.'],
  [LS, 'Iemand raakt een kapot snoer aan en krijgt een schok. Er loopt een kleine stroom door het lichaam naar de grond. Heel snel gaat alles uit.'],
  [LS, 'Het verwarmingselement van een vaatwasser is lek. Er loopt stroom via het water en de kast naar de aarddraad. Meerdere groepen vallen tegelijk uit.']
];
const WAT = {[OV]: 'Er staan te veel sterke apparaten tegelijk aan.', [KS]: 'De stroom kan van fase naar nul zonder door een apparaat te gaan.', [LS]: 'Een deel van de stroom loopt weg naar de grond.'};
export const VEILIG = [
  ['Welke kleur heeft de fasedraad? Daar staat spanning op.', 'bruin', ['blauw', 'geelgroen'], 'De fasedraad voert de spanning aan. Hij heeft de kleur van aarde in een bloempot.', 'L'],
  ['Welke kleur heeft de nuldraad?', 'blauw', ['bruin', 'geelgroen'], 'Door de nuldraad gaat de stroom terug.', 'N'],
  ['Welke kleur heeft de aarddraad?', 'geelgroen', ['bruin', 'blauw'], 'Deze draad heeft als enige twee kleuren.', 'PE'],
  ['Aan welk onderdeel van een metalen wasmachine zit de aarddraad vast?', 'aan de metalen kast', ['aan de motor', 'aan de aan-uitknop'], 'De aarddraad beschermt je als je het apparaat aanraakt.', 'PE'],
  ['Door welke draad loopt normaal géén stroom?', 'door de aarddraad', ['door de fasedraad', 'door de nuldraad'], 'Deze draad werkt alleen als er iets mis is.', 'PE'],
  ['Een föhn heeft een kunststof kast en een stekker zonder aarde. Waarom mag dat?', 'hij is dubbel geïsoleerd', ['hij gebruikt weinig stroom', 'hij werkt op een lage spanning'], 'Op de föhn staat een symbool: een vierkant in een vierkant.', 'ISO'],
  ['De aardlekschakelaar is uitgevallen. Wat doe je als eerste?', 'alle groepen uitzetten en ze één voor één weer aanzetten', ['de aardlekschakelaar vastzetten met plakband', 'een zwaardere automaat laten plaatsen'], 'Je wilt eerst weten in welke groep de fout zit.', 'HUIS'],
  ['Eén groep valt uit doordat er te veel apparaten aan staan. Wat doe je?', 'een apparaat uitzetten en dan de automaat weer aanzetten', ['de automaat steeds weer aanzetten', 'een extra stekkerdoos gebruiken'], 'Haal eerst de oorzaak weg.', 'HUIS'],
  ['Je ziet koper door een kapot snoer heen. Wat doe je?', 'de stekker eruit halen aan de stekker zelf en het snoer niet meer gebruiken', ['plakband om het snoer doen terwijl het in gebruik is', 'het snoer onder een kleed leggen'], 'Raak het koper niet aan. Repareren is werk voor een vakman.', 'L'],
  ['Waarom mag je geen elektrisch apparaat op netspanning gebruiken in bad?', 'er kan stroom door het water en door jou lopen', ['het water wordt te warm', 'het apparaat gebruikt dan meer energie'], 'Water met zouten erin geleidt stroom. Je natte huid ook.', 'ISO'],
  ['Hoe haal je een stekker veilig uit het stopcontact?', 'aan de stekker trekken', ['aan het snoer trekken', 'het maakt niet uit'], 'Aan het snoer trekken kan de draden losmaken.', 'L'],
  ['Iemand krijgt een schok en zit nog vast aan het snoer. Wat doe je als eerste?', 'de stroom uitschakelen', ['de persoon lostrekken', 'water halen'], 'Raak de persoon niet aan. Dan loopt de stroom ook door jou.', 'HUIS']
];
const G = {
  oorzaak(nv, r) {
    const [o, t] = kies(OORZAKEN, r), andere = [OV, KS, LS].filter(x => x !== o), b = {scene: 'huis', aan: [], open: true};
    const na = o === OV ? {aan: ['wasmachine', 'droger']} : o === KS ? {aan: ['waterkoker'], fout: 'kort'} : {aan: ['wasmachine'], fout: 'lek'};
    return {tag: 'oorzaak', prompt: t, beeld: b, samen: `${o[0].toUpperCase() + o.slice(1)}. ${WAT[o]} ${o === LS ? 'De aardlekschakelaar' : 'De groepsautomaat'} grijpt in.`, stappen: [
      keuze('Wat is er aan de hand?', o, andere, r, {hint: 'Kijk waar de stroom langs gaat: door te veel apparaten, via een kortere weg of naar de grond.', foutbij: Object.fromEntries(andere.map(x => [x, `Bij ${x} geldt: ${WAT[x].toLowerCase()}`]))}),
      keuze('Welke beveiliging grijpt in?', o === LS ? AL : AU, [o === LS ? AU : AL, 'de kWh-meter'], r, {hint: 'De automaat let op te veel stroom in één groep. De aardlekschakelaar vergelijkt heen en terug.', toon: na})]};
  },
  optellen(nv, r) {
    let a, som; do { a = set(kies([2, 3], r), r); som = a.reduce((s, x) => s + x[1], 0); } while (Math.abs(som - PMAX) < 150);
    const past = som <= PMAX;
    return {tag: 'vermogen', prompt: `Op één groep staan aan: ${noem(a)}. Een groep kan hoogstens ${PMAX} W leveren.`, beeld: {scene: 'groep', app: a}, samen: `Samen ${som} W. Dat is ${past ? 'minder' : 'meer'} dan ${PMAX} W, dus het ${past ? 'past' : 'past niet'}.`, stappen: [
      getal('Hoe groot is het vermogen samen?', som, 'W', 'Tel de vermogens bij elkaar op.', {zP: true}, [], {exact: true}),
      keuze('Kan dat op deze groep?', past ? 'ja, dit past' : 'nee, de automaat schakelt uit', [past ? 'nee, de automaat schakelt uit' : 'ja, dit past'], r, {hint: `Vergelijk je antwoord met ${PMAX} W.`, toon: {zI: true}})]};
  },
  stroom(nv, r) {
    let a, som, I; do { a = set(kies([1, 2, 2, 3], r), r); som = a.reduce((s, x) => s + x[1], 0); I = som / U; } while (Math.abs(I - IMAX) < 1 || som < 600);
    const f = 'I = P / U', past = I <= IMAX;
    return {tag: 'stroomsterkte', prompt: `Op een groep van ${U} V ${a.length > 1 ? 'staan' : 'staat'} aan: ${noem(a)}. De automaat is van ${IMAX} A.`, groot: 'P = U · I', beeld: {scene: 'groep', app: a}, samen: `I = ${som} / ${U} = ${k(I)} A. De automaat ${past ? 'blijft aan' : 'schakelt uit'}.`, stappen: [
      ...(a.length > 1 ? [getal('Hoe groot is het vermogen samen?', som, 'W', 'Tel de vermogens bij elkaar op.', {zP: true}, [], {exact: true})] : []),
      keuze('Welke formule gebruik je voor de stroomsterkte?', f, ['I = P · U', 'I = U / P'], r, {hint: 'Deel het vermogen door de spanning.'}),
      getal('Hoe groot is de stroomsterkte?', I, 'A', `Deel het vermogen door ${U} V.`, {zP: true, zI: true}, [[som * U, 'Je hebt vermenigvuldigd. Je moet delen.'], [U / som, 'Je hebt het omgekeerd. Begin met het vermogen.'], ...a.map(x => [x[1] / U, `Je hebt alleen ${x[0]} gebruikt. Neem het vermogen van alles samen.`])]),
      keuze('Wat doet de automaat?', past ? 'hij blijft aan' : 'hij schakelt uit', [past ? 'hij schakelt uit' : 'hij blijft aan'], r, {hint: `De automaat laat hoogstens ${IMAX} A door.`})]};
  },
  lek(nv, r) {
    const terug = kies([200, 350, 500, 800, 1200, 2500, 4000, 6500, 8000], r), lek = kies([0, 5, 10, 12, 15, 20, 45, 50, 60, 80, 120, 250], r), uit = lek > 30, mA = !vanaf(nv, 'kb') || r() < .5;
    const t = x => mA ? `${k(x)} mA` : `${k(x / 1000, 4)} A`;
    return {tag: 'aardlek', prompt: `Er loopt ${t(terug + lek)} naar een apparaat toe en ${t(terug)} terug. De aardlekschakelaar schakelt uit bij een verschil van meer dan 30 mA.`, beeld: {scene: 'aardlek', heen: (terug + lek) / 1000, terug: terug / 1000, lek: lek / 1000, mA}, samen: `Het verschil is ${lek} mA. ${uit ? 'Dat is meer dan 30 mA: hij schakelt uit.' : lek ? 'Dat is minder dan 30 mA: hij blijft aan.' : 'Er lekt niets: hij blijft aan.'}`, stappen: [
      getal('Hoe groot is het verschil in mA?', lek, 'mA', mA ? 'Trek de stroom terug af van de stroom heen.' : 'Trek terug af van heen. Doe het antwoord keer 1000, want 1 A is 1000 mA.', {}, lek ? [[lek / 1000, 'Dat is het verschil in ampère. 1 A is 1000 mA.'], [2 * terug + lek, 'Je hebt opgeteld. Je zoekt het verschil.']] : [], {exact: true}),
      keuze('Wat doet de aardlekschakelaar?', uit ? 'hij schakelt uit' : 'hij blijft aan', [uit ? 'hij blijft aan' : 'hij schakelt uit'], r, {hint: 'Vergelijk het verschil met 30 mA.', toon: {klaar: true}})]};
  },
  veilig(nv, r) {
    const [q, goed, fout, hint, s] = kies(VEILIG, r);
    return {tag: 'veiligheid', prompt: q, beeld: {scene: 'snoer', kies: null}, samen: `${goed[0].toUpperCase() + goed.slice(1)}. ${hint}`, stappen: [keuze('Wat is het juiste antwoord?', goed, fout, r, {hint, toon: {kies: s}})]};
  },
  ruimte(nv, r) {
    let a, som; do { a = set(kies([1, 2], r), r); som = a.reduce((s, x) => s + x[1], 0); } while (som > PMAX - 200);
    const rest = PMAX - som, extra = kies(LIJST.filter(x => !a.includes(x) && Math.abs(x[1] - rest) > 60), r), past = extra[1] <= rest;
    return {tag: 'groep', prompt: `Een groep heeft een automaat van ${IMAX} A bij ${U} V. ${a.length > 1 ? 'Er staan' : 'Er staat'} al aan: ${noem(a)}. Kan ${extra[0]} (${extra[1]} W) er nog bij?`, beeld: {scene: 'groep', app: a, zP: false}, samen: `De groep levert hoogstens ${PMAX} W. Er is nog ${rest} W over. ${past ? 'Het past.' : 'Het past niet.'}`, stappen: [
      getal('Hoeveel watt kan de groep hoogstens leveren?', PMAX, 'W', 'Gebruik P = U · I met de stroom van de automaat.', {}, [[U / IMAX, 'Je hebt gedeeld. Je moet vermenigvuldigen.']]),
      getal('Hoeveel watt is er nog over?', rest, 'W', 'Trek het vermogen van de apparaten die al aan staan ervan af.', {zP: true}, [[som, 'Dat is wat er al in gebruik is.']]),
      keuze(`Kan ${extra[0]} erbij?`, past ? 'ja' : 'nee', [past ? 'nee' : 'ja'], r, {hint: `Vergelijk ${extra[1]} W met wat er over is.`, toon: {app: [...a, extra], zI: true}})]};
  }
};
export function maakVraag(level, nv, r = Math.random) { const Q = G[level](nv, r); return vanaf(nv, 'kb') ? Q : JSON.parse(schrijf(JSON.stringify(Q), nv)); }
