/* Materialen kiezen en verbinden – rekenkern. Geen DOM; getest in bronnen/techniek-onderbouw/tests/materialen-verbinden.test.mjs.

   Eigenschappen zijn ronde, gangbare waarden: dichtheid (kg/m³), stijfheid E (GPa) en warmtegeleiding lab (W/mK).
   Binnen elke groep bestaan veel soorten, dus het zijn voorbeelden, geen exacte waarden. Bronnen: Ansys/Granta, Material property data
   for engineering materials; voor vuren en triplex de gangbare waarden uit NEN-EN 338 (C24) en NEN-EN-ISO 10456.
   stroom: 0 geleidt niet, 1 geleidt, 2 geleidt heel goed. prijs: 1 goedkoop tot 3 duur. tmax: ongeveer tot welke temperatuur (°C) je het kunt gebruiken. */
import {keuze, getal, kies, schud, komma} from '../onderbouw/vraag.js';

export const GROEP = {hout: 'hout', metaal: 'metaal', kunststof: 'kunststof', glas: 'glas', composiet: 'composiet'};
export const MAT = {
  vuren: {naam: 'vurenhout', groep: 'hout', rho: 450, E: 11, lab: .13, stroom: 0, prijs: 1, tmax: 150, zaag: 1, herken: 'Licht hout met duidelijke nerven en vaak knoesten.', jaar: 'Grijs en vochtig. Zonder verf gaat het rotten.', buiten: 0},
  triplex: {naam: 'watervast triplex', groep: 'hout', rho: 600, E: 8, lab: .13, stroom: 0, prijs: 1, tmax: 150, zaag: 1, herken: 'Een plaat van dunne laagjes hout. De nerven liggen om en om dwars op elkaar.', jaar: 'Grijs geworden, maar de lijm tussen de lagen houdt nog.', buiten: 1},
  staal: {naam: 'staal', groep: 'metaal', rho: 7850, E: 210, lab: 50, stroom: 1, prijs: 1, tmax: 500, hard: 1, herken: 'Zwaar, grijs metaal. Een magneet blijft eraan hangen.', jaar: 'Bruine roest. Verf of een laagje zink had dat voorkomen.', buiten: 0},
  rvs: {naam: 'roestvast staal', groep: 'metaal', rho: 7900, E: 195, lab: 15, stroom: 1, prijs: 2, tmax: 600, hard: 1, herken: 'Glanzend, zwaar metaal dat niet roest. Je ziet het bij bestek.', jaar: 'Nog net zo glanzend.', buiten: 1},
  alu: {naam: 'aluminium', groep: 'metaal', rho: 2700, E: 70, lab: 200, stroom: 2, prijs: 2, tmax: 300, herken: 'Licht, zilverkleurig metaal. Een magneet pakt het niet.', jaar: 'Een beetje dof. Een dun laagje beschermt het metaal.', buiten: 1},
  koper: {naam: 'koper', groep: 'metaal', rho: 8900, E: 125, lab: 380, stroom: 2, prijs: 3, tmax: 400, herken: 'Roodbruin metaal dat goed buigt. Je ziet het in stroomdraad.', jaar: 'Bruin en op den duur groen. Dat laagje beschermt het koper.', buiten: 1},
  pp: {naam: 'polypropeen', kort: 'PP', groep: 'kunststof', rho: 900, E: 1.3, lab: .15, stroom: 0, prijs: 1, tmax: 95, zaag: 1, herken: 'Taaie, lichte kunststof. Je ziet het bij bakjes en doppen.', jaar: 'Heel, maar door de zon wat bros en bleek.', buiten: 1},
  pmma: {naam: 'plexiglas', kort: 'PMMA', groep: 'kunststof', rho: 1200, E: 3, lab: .19, stroom: 0, prijs: 2, tmax: 80, zaag: 1, helder: 1, bros: 1, herken: 'Doorzichtige kunststof. Lichter dan glas, maar je krast er zo in.', jaar: 'Nog helder, maar met krassen.', buiten: 1},
  glas: {naam: 'glas', groep: 'glas', rho: 2500, E: 70, lab: 1, stroom: 0, prijs: 1, tmax: 400, helder: 1, bros: 1, hard: 1, herken: 'Doorzichtig, hard en glad. Het breekt in scherven.', jaar: 'Nog helder. Regen en zon doen het niets.', buiten: 1},
  gvk: {naam: 'glasvezelkunststof', kort: 'polyester met glasvezel', groep: 'composiet', rho: 1900, E: 20, lab: .4, stroom: 0, prijs: 2, tmax: 130, herken: 'Kunststof met glasvezels erin. Je ziet het bij boten en glijbanen.', jaar: 'Nog heel. De kleur is iets fletser.', buiten: 1},
  cfk: {naam: 'koolstofvezelkunststof', kort: 'carbon', groep: 'composiet', rho: 1550, E: 110, lab: 2, stroom: 1, prijs: 3, tmax: 130, herken: 'Zwarte kunststof met geweven koolstofvezels. Heel licht en stijf.', jaar: 'Nog heel. De laklaag beschermt tegen de zon.', buiten: 1}
};
export const IDS = Object.keys(MAT);
export const Naam = id => MAT[id].naam[0].toUpperCase() + MAT[id].naam.slice(1);

/* ---------- proeven ---------- */
/** Doorbuiging in mm van een lat van 300 × 30 × 3 mm op twee steunen met 500 gram in het midden. */
export const buiging = id => 4.905 * 300 ** 3 / (48 * MAT[id].E * 1000 * (30 * 27 / 12));
/** Massa in kg van een blok van 1 dm³ (10 bij 10 bij 10 cm). */
export const massa = id => MAT[id].rho / 1000;
/** Temperatuur van het uiteinde van een lepel (12 cm lang, 5 mm dik) in water van 80 °C, na lang wachten. Koelribformule met h = 10 W/m²K. */
export const lepel = id => 20 + 60 / Math.cosh(Math.sqrt(4 * 10 / (MAT[id].lab * .005)) * .12);
export const PROEF = {
  buigen: {n: 'Buigen', t: 'Dezelfde lat, dezelfde last. Welke buigt het verst door?', w: id => { const d = buiging(id); return (d < 1 ? komma(d, 1) : komma(d, 0)) + ' mm'; }, kop: 'doorbuiging'},
  wegen: {n: 'Wegen', t: 'Twee blokken van 10 bij 10 bij 10 cm op de weegschaal.', w: id => komma(massa(id), 2) + ' kg', kop: 'massa'},
  stroom: {n: 'Stroom', t: 'Het materiaal zit in een kring met een lampje.', w: id => ['geleidt niet', 'geleidt', 'geleidt heel goed'][MAT[id].stroom], kop: 'stroom'},
  warmte: {n: 'Warmte', t: 'Een lepel staat lang in water van 80 °C. Hoe warm wordt het uiteinde?', w: id => komma(lepel(id), 0) + ' °C', kop: 'uiteinde'},
  vallen: {n: 'Vallen', t: 'Een plaatje valt op een stenen vloer.', w: id => MAT[id].bros ? 'breekt' : 'blijft heel', kop: 'na de val'},
  buiten: {n: 'Een jaar buiten', t: 'Het materiaal ligt een jaar in regen en zon, zonder verf.', w: id => MAT[id].buiten ? 'nog goed' : MAT[id].groep === 'hout' ? 'gaat rotten' : 'roest', kop: 'na een jaar'}
};

/* ---------- producten ---------- een eis is [tekst, test, uitleg als het misgaat] */
const E = {
  licht: ['is licht', m => m.rho <= 3000, 'Het wordt te zwaar.'], stijf: ['buigt bijna niet', m => m.E >= 60, 'Het buigt te veel door.'], vorm: ['houdt zijn vorm', m => m.E >= 15, 'Het is te slap.'], heel: ['breekt niet bij een klap', m => !m.bros, 'Het breekt in stukken.'],
  taai: ['kun je buigen zonder dat het breekt', m => !m.bros && m.groep === 'metaal', 'Het breekt als je het buigt.'],
  buiten: ['kan zonder verf tegen water', m => m.buiten, 'Het gaat roesten of rotten.'], warm: ['geeft warmte snel door', m => m.lab >= 10, 'De warmte komt er bijna niet doorheen.'], koel: ['blijft koel om vast te pakken', m => m.lab < 1, 'Je brandt je hand.'],
  hitte: ['kan tegen 200 °C', m => m.tmax >= 200, 'Het smelt of verbrandt.'], hitte2: ['kan tegen 120 °C', m => m.tmax >= 120, 'Het wordt zacht en vervormt.'], stroom: ['geleidt stroom heel goed', m => m.stroom === 2, 'De stroom komt er niet of slecht doorheen.'],
  helder: ['is doorzichtig', m => m.helder, 'Je kunt er niet doorheen kijken.'], kras: ['krast niet snel', m => m.hard, 'Er komen snel krassen op.'], prijs: ['is niet duur', m => m.prijs <= 2, 'Het wordt veel te duur.'], goedkoop: ['is goedkoop', m => m.prijs === 1, 'Het is te duur om er duizenden van te maken.'],
  zaag: ['is met een handzaag te zagen', m => m.zaag, 'Met een houtzaag kom je er niet doorheen.'], scherp: ['is hard en blijft scherp', m => m.hard, 'Het wordt meteen bot.'], houtig: ['laat vocht van binnen door', m => m.groep === 'hout', 'Het wordt er vochtig van binnen.'], eten: ['kan veilig bij eten', m => !['hout', 'composiet'].includes(m.groep), 'Het neemt vocht op, of er kunnen vezels loslaten.'], dicht: ['laat geen licht door', m => !m.helder, 'Het is binnen niet donker.']
};
export const PRODUCT = {
  pan: {naam: 'de bodem van een pan', eisen: [E.warm, E.hitte, E.heel, E.buiten]},
  steel: {naam: 'de steel van een pan', eisen: [E.koel, E.hitte2, E.heel]},
  ruit: {naam: 'een ruit in een huis', eisen: [E.helder, E.kras, E.buiten]},
  draad: {naam: 'een stroomdraad', eisen: [E.stroom, E.taai]},
  frame: {naam: 'een licht fietsframe', eisen: [E.licht, E.stijf, E.heel, E.buiten]},
  bord: {naam: 'een verkeersbord', eisen: [E.licht, E.vorm, E.heel, E.buiten, E.prijs]},
  trommel: {naam: 'een broodtrommel', eisen: [E.licht, E.heel, E.eten, E.prijs]},
  mes: {naam: 'een keukenmes', eisen: [E.scherp, E.heel, E.buiten]},
  spijker: {naam: 'een spijker', eisen: [E.stijf, E.heel, E.goedkoop]},
  boot: {naam: 'de romp van een bootje', eisen: [E.licht, E.vorm, E.heel, E.buiten]},
  huisje: {naam: 'een vogelhuisje', eisen: [E.houtig, E.dicht, E.buiten, E.zaag]}
};
/** Oordeel per eis en of alles gehaald is. */
export function keur(prod, mat) { const L = PRODUCT[prod].eisen.map(([t, f, mis]) => ({t, ok: !!f(MAT[mat]), mis})); return {L, goed: L.every(x => x.ok), fout: L.filter(x => !x.ok)}; }
export const goede = prod => IDS.filter(id => keur(prod, id).goed);

/* ---------- verbindingen ---------- */
export const VERB = {
  schroef: {naam: 'Schroeven', ding: 'schroef', los: 'ja', wat: 'De schroefdraad snijdt in het hout en trekt de delen naar elkaar toe.', mat: 'hout op hout, metaal op hout', schuif: 1, trek: 1, trekt: 'De schroefdraad zit vast in het hout. Hij houdt het goed.', schuift: 'De schroef zit dwars op de kracht en houdt de delen tegen.', stap: ['Teken de plek van het gat af', 'Boor voor met een dunne boor', 'Verzink het gat, zodat de kop erin past', 'Draai de schroef recht aan']},
  spijker: {naam: 'Spijkeren', ding: 'spijker', los: 'met schade', wat: 'Het hout klemt om de gladde spijker heen. Wrijving houdt hem vast.', mat: 'hout op hout', schuif: 1, trek: 0, trekt: 'De spijker is glad. Hij glijdt er weer uit.', schuift: 'De spijker zit dwars op de kracht. Dat houdt goed.', stap: ['Teken de plek af', 'Houd de spijker vast met een spijkerhouder of tang', 'Tik hem zacht aan tot hij blijft staan', 'Haal je hand weg en sla hem recht in']},
  lijm: {naam: 'Lijmen', ding: 'lijmlaag', los: 'nee', wat: 'De lijm hecht aan beide kanten, over het hele vlak.', mat: 'bijna alles, met de juiste lijm', schuif: 1, trek: 0, trekt: 'Je wrikt de rand open. Alle kracht komt op één randje lijm.', schuift: 'Het hele lijmvlak werkt mee. Dat is sterk.', stap: ['Maak beide vlakken schoon, droog en vetvrij', 'Breng de lijm dun en overal aan', 'Klem de delen op elkaar', 'Wacht tot de lijm helemaal droog is']},
  klink: {naam: 'Blindklinken', ding: 'blindklinknagel', los: 'nee, je moet hem uitboren', wat: 'De pen wordt teruggetrokken. De achterkant van de nagel wordt dik en klemt de platen vast.', mat: 'dunne metalen platen', schuif: 1, trek: 1, trekt: 'De dikke achterkant kan niet door het gat.', schuift: 'De nagel vult het gat en houdt de platen tegen.', stap: ['Boor een gat door beide platen', 'Haal de bramen weg', 'Steek de nagel in het gat', 'Knijp de tang tot de pen afbreekt']},
  solderen: {naam: 'Solderen', ding: 'soldeer', los: 'ja, met warmte', wat: 'Gesmolten tin vloeit over het hete metaal en wordt hard. Het metaal zelf smelt niet.', mat: 'koperdraad en elektronica', schuif: 1, trek: 0, trekt: 'Tin is zacht. Trek nooit hard aan een soldeerverbinding.', schuift: 'Een kleine kracht gaat goed. Voor zware lasten is het niet bedoeld.', stap: ['Maak de draden schoon', 'Verwarm draad en contact samen met de bout', 'Houd het tin tegen het hete metaal', 'Haal eerst het tin weg, dan de bout, en laat het stil afkoelen']},
  lassen: {naam: 'Lassen', ding: 'lasnaad', los: 'nee', wat: 'De randen smelten zelf en vloeien samen. Na het afkoelen is het één stuk metaal.', mat: 'staal op staal, ook aluminium met speciale apparatuur', schuif: 1, trek: 1, trekt: 'Een goede las is ongeveer zo sterk als het metaal zelf.', schuift: 'De platen zijn één stuk geworden.', stap: ['Maak de randen schoon en zet de delen vast', 'Doe laskap, handschoenen en laskleding aan', 'Smelt de randen samen tot een lasnaad', 'Laat het werkstuk afkoelen en controleer de naad']}
};
export const VIDS = Object.keys(VERB);

/* ---------- leerpad ---------- */
export const ONDERDELEN = [
  {id: 'herkennen', titel: 'Materialen herkennen', desc: 'Hout, metaal, kunststof, glas of composiet?', ex: 'carbon = kunststof + vezels'},
  {id: 'eigenschap', titel: 'Eigenschappen vergelijken', desc: 'Lees de proef af: buigen, wegen, stroom en warmte.', ex: 'aluminium is lichter dan staal'},
  {id: 'kiezen', titel: 'Materiaal kiezen', desc: 'Welk materiaal haalt alle eisen?', ex: 'steel van een pan → blijft koel'},
  {id: 'verbinding', titel: 'Verbindingen herkennen', desc: 'Kijk in de doorsnede: wat houdt de delen vast?', ex: 'schroefdraad, lijmlaag, lasnaad'},
  {id: 'verbkies', titel: 'Verbinding kiezen', desc: 'Moet het los kunnen? Is het hout of metaal?', ex: 'kast die mee verhuist → schroeven'},
  {id: 'volgorde', titel: 'Werkvolgorde', desc: 'Zet de stappen van een verbinding goed.', ex: 'eerst voorboren, dan schroeven'}
];
const SITUATIE = [
  ['Een kast moet bij een verhuizing uit elkaar kunnen.', 'schroef', {lijm: 'Gelijmde delen krijg je niet heel uit elkaar.', spijker: 'Bij het lostrekken beschadigt het hout.', lassen: 'Hout kun je niet lassen.'}, 'Een schroef draai je los en weer vast.'],
  ['Je maakt snel een ruwe houten kist. Hij hoeft nooit meer los.', 'spijker', {solderen: 'Solderen werkt niet op hout.', klink: 'Een blindklinknagel is voor dunne platen.', lassen: 'Hout kun je niet lassen.'}, 'Spijkeren gaat snel en je hebt alleen een hamer nodig.'],
  ['Een draadje moet vast aan een lampje. De stroom moet er goed doorheen.', 'solderen', {lijm: 'Gewone lijm geleidt geen stroom.', spijker: 'Een spijker past niet in een dun draadje.', klink: 'Een nagel is veel te grof voor een draadje.'}, 'Tin geleidt stroom en maakt goed contact.'],
  ['Twee dikke stalen balken moeten voor altijd één geheel worden.', 'lassen', {solderen: 'Tin is veel te zacht voor zo’n zware last.', spijker: 'Een spijker gaat niet door dik staal.', lijm: 'Voor deze zware last kies je hier geen lijm.'}, 'Bij lassen smelten de balken aan elkaar.'],
  ['Twee dunne aluminium platen moeten vast. Je kunt maar aan één kant bij de platen.', 'klink', {spijker: 'Een spijker klemt niet in dun metaal.', solderen: 'Zacht soldeer pakt slecht op aluminium en is niet sterk.', schroef: 'In zo’n dunne plaat heeft de schroefdraad weinig houvast.'}, 'Een blindklinknagel zet je vast vanaf één kant.'],
  ['Een houten blad wordt gemaakt van losse planken naast elkaar. Je wilt geen metaal zien.', 'lijm', {spijker: 'De koppen van de spijkers blijf je zien.', klink: 'Een blindklinknagel is voor dunne metalen platen.', lassen: 'Hout kun je niet lassen.'}, 'Lijm zie je niet en werkt over het hele vlak.'],
  ['Een scharnier van metaal moet op een houten deur. Het moet strak zitten en vervangbaar zijn.', 'schroef', {lassen: 'Je kunt metaal niet aan hout lassen.', lijm: 'Dan kun je het scharnier niet meer vervangen.', solderen: 'Tin hecht niet aan hout.'}, 'Een schroef trekt het scharnier strak tegen de deur.'],
  ['Twee stukken plexiglas moeten een doorzichtig bakje worden.', 'lijm', {lassen: 'Met een lasapparaat voor staal verbrand je de kunststof.', spijker: 'Plexiglas barst als je er een spijker in slaat.', solderen: 'Tin hecht niet aan kunststof.'}, 'Speciale lijm voor plexiglas geeft een heldere naad.']
];
const UITLEG_GROEP = {hout: 'Hout komt van bomen. Je ziet nerven.', metaal: 'Metaal glanst als het schoon is en geleidt stroom.', kunststof: 'Kunststof wordt in een fabriek gemaakt, meestal uit aardolie.', glas: 'Glas is gemaakt van gesmolten zand met hulpstoffen.', composiet: 'Een composiet bestaat uit twee materialen die samenwerken, zoals vezels in kunststof.'};
const VOORWERP = [['een kampvuurblok', 'hout'], ['een theelepel van roestvast staal', 'metaal'], ['een limonadeflesje met statiegeld van PET', 'kunststof'], ['een jampot', 'glas'], ['een racefiets van carbon', 'composiet'], ['een glijbaan van polyester met glasvezel', 'composiet'], ['een wasknijper met nerven', 'hout'], ['een koperen waterleiding', 'metaal'], ['een tandenborstel', 'kunststof'], ['een hockeystick met koolstofvezels', 'composiet'], ['een blikje van aluminium', 'metaal'], ['een spiegel', 'glas']];

export function maakVraag(ond, r = Math.random, stand = 'veel', opt = () => '') {
  const K = (v, o, h, e) => keuze(v, o, h, e, r), M = n => schud(IDS, r).slice(0, n);
  if (ond === 'herkennen') {
    const s = r();
    if (s < .4) { const [v, g] = kies(VOORWERP, r); return {tag: 'materiaalgroep', prompt: `Je hebt ${v}.`, sleutel: v, beeld: {scene: 'groepen'}, stappen: [K('Bij welke groep hoort dit materiaal?', [GROEP[g], ...schud(Object.keys(GROEP).filter(x => x !== g), r).slice(0, 2).map(x => [GROEP[x], UITLEG_GROEP[x]])], 'Waar is het van gemaakt? Zie je nerven, glans of vezels?', {toon: {aan: g}})], samen: UITLEG_GROEP[g]}; }
    const id = kies(IDS, r), g = MAT[id].groep, ander = schud(IDS.filter(x => x !== id), r).sort((a, b) => (MAT[b].groep === g) - (MAT[a].groep === g)).slice(0, stand === 'veel' ? 2 : 3);
    return {tag: 'herkennen', prompt: MAT[id].herken, sleutel: id, beeld: {scene: 'staal', id, dicht: true}, stappen: [K('Welk materiaal is dit?', [Naam(id), ...ander.map(x => [Naam(x), `${Naam(x)}: ${MAT[x].herken}`])], 'Lees de beschrijving nog eens. Let op kleur, gewicht en glans.', {toon: {dicht: false}}), ...(stand === 'veel' ? [] : [K('Bij welke groep hoort het?', [GROEP[g], ...schud(Object.keys(GROEP).filter(x => x !== g), r).slice(0, 2).map(x => [GROEP[x], UITLEG_GROEP[x]])], 'Er zijn vijf groepen: hout, metaal, kunststof, glas en composiet.')])], samen: `${Naam(id)} is ${g === 'composiet' ? 'een composiet' : g}. ${UITLEG_GROEP[g]}`};
  }
  if (ond === 'eigenschap') {
    if (r() < .25) { const id = kies(IDS, r), m = massa(id), n = kies([2, 3, 4, 5], r), uit = Math.round(m * n * 1000) / 1000; return {tag: 'dichtheid', prompt: `Een blok ${MAT[id].naam} van 1 dm³ weegt <b>${komma(m, 2)} kg</b>.`, sleutel: id + n, beeld: {scene: 'proef', proef: 'wegen', ids: [id]}, stappen: [getal(`Hoeveel weegt ${n} dm³ ${MAT[id].naam}?`, uit, 'kg', `Elke dm³ weegt ${komma(m, 2)} kg.`, {fouten: [[Math.round(m / n * 1000) / 1000, 'Je hebt gedeeld. Een groter blok weegt juist meer.'], [m, 'Dat is het gewicht van 1 dm³.']]})], samen: `${n} × ${komma(m, 2)} = ${komma(uit, 2)} kg.`}; }
    const p = kies(['buigen', 'wegen', 'stroom', 'warmte', 'vallen', 'buiten'], r), waarde = {buigen: buiging, wegen: massa, stroom: id => MAT[id].stroom, warmte: lepel, vallen: id => MAT[id].bros ? 1 : 0, buiten: id => MAT[id].buiten}[p];
    let a, b; do [a, b] = M(2); while (p === 'stroom' || p === 'vallen' || p === 'buiten' ? !!waarde(a) === !!waarde(b) : Math.max(waarde(a), waarde(b)) < 1.35 * Math.min(waarde(a), waarde(b))); if (waarde(a) < waarde(b)) [a, b] = [b, a];
    const V = {buigen: ['Welke lat buigt het verst door?', 'Kijk naar de afstand tussen de lat en de streeplijn.', `${Naam(a)} is slapper dan ${MAT[b].naam}.`, `Welk materiaal is dus het stijfst?`, b], wegen: ['Welk blok is het zwaarst?', 'Lees de weegschalen af.', `Bij dezelfde grootte weegt ${MAT[a].naam} meer dan ${MAT[b].naam}. Dat noem je een grotere dichtheid.`, 'Welk materiaal kies je als het licht moet zijn?', b], stroom: ['Bij welk materiaal brandt het lampje?', 'Metalen geleiden stroom. Koolstofvezel ook.', `${Naam(a)} geleidt stroom, ${MAT[b].naam} niet.`, 'Welk materiaal kun je gebruiken om stroom tegen te houden?', b], warmte: ['Welke lepel wordt aan het uiteinde het warmst?', 'Lees de thermometers af. Metaal geeft warmte sneller door dan hout of kunststof.', `${Naam(a)} geeft warmte beter door dan ${MAT[b].naam}.`, 'Welk materiaal is beter voor een handvat aan iets heets?', b], vallen: ['Welk plaatje breekt?', 'Welk materiaal kan niet buigen of deuken?', `${Naam(a)} is bros: het breekt zonder eerst te buigen.`, 'Welk materiaal kies je voor een speelgoedauto?', b], buiten: ['Welk materiaal ligt er na een jaar nog goed bij?', 'Kijk welk materiaal roest of rot.', `${Naam(b)}: ${MAT[b].jaar} ${Naam(a)}: ${MAT[a].jaar}`, 'Welk materiaal moet je verven als het buiten staat?', b]}[p];
    return {tag: PROEF[p].n.toLowerCase(), prompt: PROEF[p].t, sleutel: p + a + b, beeld: {scene: 'proef', proef: p, ids: r() < .5 ? [a, b] : [b, a], dicht: p !== 'wegen' && p !== 'warmte' && p !== 'buigen'}, stappen: [K(V[0], [Naam(a), [Naam(b), `Lees de proef nog eens af. ${PROEF[p].kop[0].toUpperCase() + PROEF[p].kop.slice(1)} bij ${MAT[b].naam}: ${PROEF[p].w(b)}.`]], V[1], {toon: {dicht: false}}), ...(stand === 'veel' ? [] : [K(V[3], [Naam(V[4]), [Naam(V[4] === a ? b : a), 'Kijk nog eens naar de uitkomst van de proef.']], 'Gebruik de uitkomst van de proef.')])], samen: V[2]};
  }
  if (ond === 'kiezen') {
    const id = kies(Object.keys(PRODUCT), r), P = PRODUCT[id], G = goede(id), g = kies(G, r), n = stand === 'veel' ? 2 : 3;
    // foute keuzes die op zo weinig mogelijk eisen struikelen: die laten je echt nadenken
    const F = schud(IDS.filter(x => !G.includes(x)), r).sort((a, b) => keur(id, a).fout.length - keur(id, b).fout.length).slice(0, 5), fout = schud(F, r).slice(0, n);
    return {tag: 'eisen → materiaal', prompt: `Je maakt <b>${P.naam}</b>. Welk materiaal kies je?`, groot: P.eisen.map(x => 'Het ' + x[0]).join('<br>'), sleutel: id + g, beeld: {scene: 'product', prod: id}, kop: 'De eisen', zie: 'Alle eisen moeten kloppen.', stappen: [...(stand === 'veel' ? [(() => { const f = fout[0], w = keur(id, f).fout[0]; return K(`Waarom is ${MAT[f].naam} hier niet goed?`, [w.mis, ...schud(P.eisen.filter(x => x[1](MAT[f])), r).slice(0, 2).map(x => [x[2], `Dat klopt niet: ${MAT[f].naam} ${x[0]}.`]), ...(P.eisen.filter(x => x[1](MAT[f])).length ? [] : [['Er is niets mis mee.', 'Loop de eisen één voor één na.']])], 'Loop de eisen één voor één na.', {toon: {mat: f}}); })()] : []),
      K('Welk materiaal haalt alle eisen?', [Naam(g), ...fout.map(x => [Naam(x), keur(id, x).fout.map(q => q.mis).join(' ')])], 'Streep elk materiaal weg dat één eis niet haalt.', {toon: {mat: g}})], samen: `${Naam(g)} haalt alle eisen.${G.length > 1 ? ` Dit kan ook: ${G.filter(x => x !== g).map(x => MAT[x].naam).join(', ')}.` : ''}`};
  }
  if (ond === 'verbinding') {
    const v = kies(VIDS, r), V = VERB[v], fout = schud(VIDS.filter(x => x !== v), r).slice(0, stand === 'veel' ? 2 : 3);
    if (r() < .55) return {tag: 'doorsnede', prompt: 'Je ziet een doorsnede van twee delen die aan elkaar vastzitten.', sleutel: 'd' + v, beeld: {scene: 'verbinding', id: v, klaar: true, stil: true}, kop: 'Doorsnede', zie: 'Je kijkt van opzij in het materiaal.', stappen: [K('Welke verbinding is dit?', [V.naam, ...fout.map(x => [VERB[x].naam, VERB[x].wat])], 'Zie je schroefdraad, een gladde pen, een dunne laag of gesmolten metaal?', {toon: {naam: true}}), ...(stand === 'veel' ? [] : [K('Kun je de delen weer los krijgen?', V.los === 'nee' ? ['Nee, niet zonder het kapot te maken', ['Ja, makkelijk', 'Bedenk wat je moet doen om de delen los te krijgen.']] : v === 'schroef' ? ['Ja, je draait hem los', ['Nee, nooit', 'Met een schroevendraaier gaat het.']] : v === 'solderen' ? ['Ja, als je het tin weer smelt', ['Nee, nooit', 'Wat gebeurt er met tin als het heet wordt?']] : v === 'spijker' ? ['Ja, maar het hout raakt beschadigd', ['Ja, zonder een spoor', 'Trek je een spijker los, dan zie je een gat en een deuk.']] : ['Alleen als je de nagel uitboort', ['Ja, je draait hem los', 'Een nagel heeft geen schroefdraad.']], 'Denk aan wat er bij het vastmaken gebeurt.')])], samen: `${V.naam}: ${V.wat}`};
    return {tag: 'hoe houdt het vast?', prompt: `Hoe houdt een <b>${V.ding}</b> de delen vast?`, sleutel: 'h' + v, beeld: {scene: 'verbinding', id: v, naam: true}, stappen: [K('Kies de goede uitleg.', [V.wat, ...fout.slice(0, 2).map(x => [VERB[x].wat, `Dat hoort bij ${VERB[x].naam.toLowerCase()}.`])], 'Bekijk de animatie nog een keer met de knop Opnieuw.')], samen: `${V.wat} Je gebruikt het voor: ${V.mat}.`};
  }
  if (ond === 'verbkies') {
    if (r() < .3) { const v = kies(['spijker', 'schroef', 'lijm', 'solderen', 'klink'], r), kr = kies(['trek', 'schuif'], r), V = VERB[v], ok = V[kr]; return {tag: 'sterk genoeg?', prompt: `Je ${kr === 'trek' ? 'trekt de delen van elkaar af' : 'schuift de delen langs elkaar'}. De verbinding: <b>${V.naam.toLowerCase()}</b>.`, sleutel: v + kr, beeld: {scene: 'verbinding', id: v, klaar: true, naam: true}, stappen: [K('Is dit een kracht waar deze verbinding goed tegen kan?', ok ? ['Ja', ['Nee', kr === 'trek' ? V.trekt : V.schuift]] : ['Nee', ['Ja', V.trekt]], 'Kijk hoe de kracht staat: dwars op de verbinding of in dezelfde richting?', {toon: {kracht: kr}})], samen: kr === 'trek' ? V.trekt : V.schuift}; }
    const S = kies(SITUATIE, r), fout = schud(Object.entries(S[2]), r).slice(0, stand === 'veel' ? 2 : 3); return {tag: 'verbinding kiezen', prompt: S[0], sleutel: S[0], beeld: {scene: 'keuzes'}, stappen: [K('Welke verbinding past het best?', [VERB[S[1]].naam, ...fout.map(([v, t]) => [VERB[v].naam, t])], 'Stel drie vragen. Welk materiaal? Moet het los kunnen? Hoeveel kracht komt erop?', {toon: {scene: 'verbinding', id: S[1], naam: true, herstart: true}})], samen: S[3]};
  }
  const v = kies(VIDS, r), V = VERB[v]; if (stand !== 'veel' && r() < .4) { const i = Math.floor(r() * 3), na = V.stap[i + 1]; return {tag: 'wat nu?', prompt: `${V.naam}. Je hebt net dit gedaan: “${V.stap[i]}.”`, sleutel: v + i, beeld: {scene: 'verbinding', id: v, klaar: true, stil: true, naam: true}, stappen: [K('Wat doe je nu?', [na, ...V.stap.filter((x, j) => j !== i && j !== i + 1).map((x, j) => [x, V.stap.indexOf(x) < i ? 'Dat heb je al gedaan.' : 'Daar ben je nog niet aan toe.'])], 'Bedenk wat er mis kan gaan als je een stap overslaat.')], samen: V.stap.join(' → ') + '.'}; }
  return {tag: 'volgorde', prompt: `Je gaat <b>${V.naam.toLowerCase()}</b>. In welke volgorde werk je?`, sleutel: 'v' + v, beeld: {scene: 'verbinding', id: v, klaar: true, stil: true, naam: true}, stappen: [{soort: 'volgorde', vraag: 'Klik de stappen aan in de goede volgorde.', items: V.stap, hint: 'Voorbereiden komt eerst. Controleren of laten rusten komt vaak als laatste.'}], samen: `${V.wat} ${v === 'lassen' ? 'Op school las je alleen met een docent erbij.' : ''}`.trim()};
}
