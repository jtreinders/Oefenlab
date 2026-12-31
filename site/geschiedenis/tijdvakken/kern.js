/* De tien tijdvakken – feiten en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-tijdvakken.test.mjs. */
import {kies, hussel, keuze, getal} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v} from '../labbouw.js';
import {DING, PLAAT} from './dingen.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'rekenen met jaren vóór Christus, kenmerkende aspecten en waarom een indeling een keuze is'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- de tijdvakken ---------- */
const KL = {prehistorie: '#d9c3a0', oudheid: '#f0c48a', middeleeuwen: '#b9d0a4', vroegmodern: '#a9c8ea', modern: '#d3b9e0'};
export const PERIODES = [
  {id: 'prehistorie', naam: 'prehistorie', van: null, tot: -3000, kleur: KL.prehistorie}, {id: 'oudheid', naam: 'oudheid', van: -3000, tot: 500, kleur: KL.oudheid},
  {id: 'middeleeuwen', naam: 'middeleeuwen', van: 500, tot: 1500, kleur: KL.middeleeuwen}, {id: 'vroegmodern', naam: 'vroegmoderne tijd', van: 1500, tot: 1800, kleur: KL.vroegmodern},
  {id: 'modern', naam: 'moderne tijd', van: 1800, tot: null, kleur: KL.modern}
];
/** van en tot in jaren; vóór Christus is negatief. Tijdvak 1 heeft geen begin, tijdvak 10 geen eind. */
export const TV = [
  [1, 'Jagers en boeren', null, -3000, 'prehistorie', 'Mensen leven eerst van jagen en verzamelen. Later gaan ze boeren en blijven ze op één plek wonen.'],
  [2, 'Grieken en Romeinen', -3000, 500, 'oudheid', 'Er komen steden, schrift en grote rijken. De Romeinen zijn de baas tot aan de Rijn.'],
  [3, 'Monniken en ridders', 500, 1000, 'middeleeuwen', 'Bijna iedereen is boer. Heren en ridders verdelen het land. Monniken verspreiden het christendom.'],
  [4, 'Steden en staten', 1000, 1500, 'middeleeuwen', 'Handel en steden groeien. Burgers krijgen stadsrechten. Vorsten krijgen meer macht.'],
  [5, 'Ontdekkers en hervormers', 1500, 1600, 'vroegmodern', 'Europeanen varen de hele wereld over. De kerk valt uiteen. De Nederlanden komen in opstand.'],
  [6, 'Regenten en vorsten', 1600, 1700, 'vroegmodern', 'De Republiek is rijk door handel, ook door slavenhandel. Regenten besturen het land.'],
  [7, 'Pruiken en revoluties', 1700, 1800, 'vroegmodern', 'Denkers willen vrijheid en gelijkheid. In Amerika en Frankrijk komt er een revolutie.'],
  [8, 'Burgers en stoommachines', 1800, 1900, 'modern', 'Fabrieken en treinen veranderen het leven. Burgers krijgen meer te zeggen.'],
  [9, 'Wereldoorlogen', 1900, 1950, 'modern', 'Twee wereldoorlogen, een grote crisis en dictaturen kosten miljoenen mensen het leven.'],
  [10, 'Televisie en computer', 1950, null, 'modern', 'De welvaart groeit. Techniek verbindt de hele wereld.']
].map(([n, naam, van, tot, periode, kern]) => ({n, naam, van, tot, periode, kern, kleur: KL[periode]}));
export const jaarTekst = j => j < 0 ? `${-j} v.Chr.` : String(j);
export const spanne = t => t.van === null ? `tot ${jaarTekst(t.tot)}` : t.tot === null ? `vanaf ${jaarTekst(t.van)}` : `${jaarTekst(t.van)} – ${jaarTekst(t.tot)}`;
/** Tijdvak bij een jaartal. Op de grens begint het nieuwe tijdvak. */
export const tijdvakVan = j => TV.find(t => (t.van === null || j >= t.van) && (t.tot === null || j < t.tot));
export const periodeVan = j => PERIODES.find(p => p.id === tijdvakVan(j).periode);
/** Eeuw bij een jaartal: 1650 → 17, 1700 → 17, 1701 → 18; vóór Christus negatief: -50 → -1. Het jaar 0 bestaat niet. */
export const eeuwVan = j => j > 0 ? Math.ceil(j / 100) : -Math.ceil(-j / 100);
export const eeuwTekst = j => `${Math.abs(eeuwVan(j))}e eeuw${j < 0 ? ' v.Chr.' : ''}`;
/** Aantal jaren tussen twee jaartallen; zonder jaar 0. */
export const jarenTussen = (a, b) => b - a - (a < 0 && b > 0 ? 1 : 0);

/* ---------- tegelijk ergens anders: [tijdvak, plaats, lengte, breedte, jaar, tekst] ---------- */
export const WERELD = [
  [1, 'Midden-Oosten', 40, 36, 'rond 9500 v.Chr.', 'Hier verbouwen mensen als eersten graan. Pas duizenden jaren later zijn er boeren in Limburg.'], [1, 'Australië', 134, -24, 'al 50.000 jaar geleden', 'Hier wonen al heel lang mensen. Ze kennen het land goed en maken tekeningen op rotsen.'],
  [2, 'Egypte', 31, 29, 'rond 2560 v.Chr.', 'Arbeiders bouwen de grote piramide voor farao Cheops. In Drenthe zijn de hunebedden dan al oud.'], [2, 'China', 109, 35, '221 v.Chr.', 'De eerste keizer maakt van China één rijk.'],
  [3, 'Mekka', 40, 21.5, 'rond 610', 'Mohammed begint te preken. Zo ontstaat de islam. Die verspreidt zich snel over een groot gebied.'], [3, 'Maya’s', -90, 17, 'rond 700', 'De Maya’s wonen in steden met hoge tempels. Ze hebben een eigen schrift en kalender.'],
  [4, 'Mali', -4, 15, '1324', 'Koning Mansa Musa reist naar Mekka. Hij heeft zoveel goud bij zich dat iedereen erover praat.'], [4, 'China', 118, 32, '1405', 'Admiraal Zheng He vaart met een enorme vloot naar India en later naar Afrika.'],
  [5, 'Mexico', -99, 19.5, '1521', 'Spanjaarden verslaan het rijk van de Azteken. Veel mensen sterven aan ziekten uit Europa.'], [5, 'India', 78, 27, '1526', 'Het Mogolrijk begint. Dat wordt een van de rijkste landen ter wereld.'],
  [6, 'Benin', 5.6, 6.3, 'rond 1650', 'Benin is een machtig koninkrijk met een grote stad. Kunstenaars maken er beroemde bronzen platen.'], [6, 'Suriname', -56, 4.5, 'vanaf 1667', 'Nederland krijgt Suriname in handen. Op plantages dwingen eigenaren tot slaaf gemaakte Afrikanen om te werken.'],
  [7, 'Verenigde Staten', -76, 40, '1776', 'Britse kolonies verklaren zich onafhankelijk. Voor inheemse volken en tot slaaf gemaakte mensen geldt die vrijheid niet.'], [7, 'Haïti', -72.5, 19, '1791', 'Tot slaaf gemaakte mensen komen in opstand. In 1804 is Haïti een vrij land.'],
  [8, 'Java', 110, -7.3, 'vanaf 1830', 'Boeren op Java moeten koffie en suiker verbouwen voor Nederland. Nederland verdient er veel aan.'], [8, 'Suriname', -56, 4.5, '1863', 'Nederland schaft de slavernij af. Veel mensen moeten daarna nog tien jaar op de plantage blijven werken.'],
  [9, 'Japan', 134, 35, '1945', 'Amerikaanse atoombommen verwoesten Hiroshima en Nagasaki. Kort daarna is de Tweede Wereldoorlog voorbij.'], [9, 'Indonesië', 107, -6.5, '1945', 'Soekarno en Hatta roepen de onafhankelijkheid uit. Nederland erkent die pas in 1949, na een oorlog.'],
  [10, 'Zuid-Afrika', 28, -28, '1994', 'Voor het eerst mag iedereen stemmen. Nelson Mandela wordt president.'], [10, 'China', 116, 36, 'vanaf 1978', 'China opent zijn economie. Nu komen veel van onze spullen uit Chinese fabrieken.']
];

/* ---------- opgaven ---------- */
const balk = (x = {}) => ({scene: 'balk', ...x}), foto = f => ({scene: 'foto', f}), plek = n => ({scene: 'plek', n});
const H = {min: 'hv'};
const namen = Object.fromEntries(TV.map(t => [`t${t.n}`, `${t.naam} (${spanne(t)})`]));
const tussen = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const klikStap = (vraag, n, hint, toon = {}) => ({soort: 'klik', vraag, goed: `t${n}`, namen, hint, toon: {kies: n, ...toon}});

/* 1 volgorde */
function vraagOrde(niv, r) {
  const soort = Math.floor(r() * 4);
  if (soort === 0) { const s = hussel(TV, r).slice(0, 4).sort((a, b) => a.n - b.n); return {tag: 'volgorde', prompt: 'Zet deze tijdvakken in de goede volgorde.', beeld: balk({kaal: true}), samen: s.map(t => t.naam).join(' → '),
    stappen: [{soort: 'volgorde', vraag: 'Het oudste tijdvak staat bovenaan.', items: s.map(t => t.naam), hint: 'Denk aan de namen: wat hadden mensen toen al, en wat nog niet?', boven: 'Bovenaan staat het oudste tijdvak.', toon: {kaal: false}}]}; }
  if (soort === 1) { const t = kies(TV, r); return {tag: 'plek op de tijdbalk', prompt: 'Waar hoort dit tijdvak?', groot: t.naam, beeld: balk({kaal: true}), samen: `${t.naam} is tijdvak ${t.n}: ${spanne(t)}.`,
    stappen: [klikStap('Klik het goede vak aan.', t.n, `Het hoort bij deze periode: ${PERIODES.find(p => p.id === t.periode).naam}.`, {kaal: false})]}; }
  if (soort === 2) { const na = r() < .5, t = kies(na ? TV.slice(0, 9) : TV.slice(1), r), g = TV[t.n - 1 + (na ? 1 : -1)]; return {tag: 'ervoor en erna', prompt: `Welk tijdvak komt vlak ${na ? 'na' : 'voor'} dit tijdvak?`, groot: t.naam, beeld: balk({kaal: true}), samen: `${na ? 'Na' : 'Voor'} ${t.naam} komt ${g.naam}.`,
    stappen: [keuze('Kies het tijdvak.', g.naam, hussel(TV.filter(x => x !== g && x !== t), r).slice(0, 2).map(x => x.naam), r, {hint: `${t.naam} is tijdvak ${t.n}.`, toon: {kaal: false, kies: g.n}})]}; }
  const p = kies(PERIODES, r), G = TV.filter(t => t.periode === p.id); const t = kies(G, r);
  return {tag: 'periode', prompt: 'Bij welke periode hoort dit tijdvak?', groot: t.naam, beeld: balk({kies: t.n, grijs: true}), samen: `${t.naam} hoort bij de ${p.naam}.`,
    stappen: [keuze('Kies de periode.', p.naam, hussel(PERIODES.filter(x => x !== p), r).slice(0, 2).map(x => x.naam), r, {hint: 'Gelijke periodes hebben in het beeld straks dezelfde kleur. Kijk naar de jaren.', toon: {grijs: false}})]};
}

/* 2 jaar en eeuw */
function vraagEeuw(niv, r) {
  if (r() < .55) { const j = kies([tussen(r, 101, 999), tussen(r, 1001, 1499), tussen(r, 1501, 1999), tussen(r, 1501, 1999)], r), jj = j % 100 === 0 ? j + 1 : j, e = eeuwVan(jj), t = tijdvakVan(jj);
    return {tag: 'jaar → eeuw', prompt: 'In welke eeuw en in welk tijdvak valt dit jaar?', groot: String(jj), beeld: {scene: 'eeuw', jaar: jj, geheim: true}, samen: `${jj} valt in de ${e}e eeuw, in het tijdvak ${t.naam}.`,
      stappen: [getal('Welke eeuw is dit?', e, 'e eeuw', `Er zijn ${e - 1} hele eeuwen voorbij. Je zit dus al in de volgende.`, {geheim: false}, [[e - 1, 'Dat is het aantal hele eeuwen dat al voorbij is. Tel er één bij op.']], {tol: 0}), klikStap('Klik het goede tijdvak aan.', t.n, `Zoek het vak waar ${jj} tussen past.`)].map((s, i) => i ? s : {...s, toon: {scene: 'balk'}})}; }
  const e = tussen(r, 5, 20); return {tag: 'eeuw → jaar', prompt: 'Welk jaar hoort bij deze eeuw?', groot: `${e}e eeuw`, beeld: {scene: 'eeuw', eeuw: e, geheim: true}, samen: `De ${e}e eeuw loopt van ${(e - 1) * 100 + 1} tot en met ${e * 100}.`,
    stappen: [(() => { const q = tussen(r, 11, 89); return keuze('Kies het jaar.', String((e - 1) * 100 + q), [String(e * 100 + q), String((e - 2) * 100 + q)], r, {hint: 'De eerste eeuw begon met het jaar 1. De jaartallen lopen dus één honderdtal achter.', toon: {geheim: false}, foutbij: {[e * 100 + q]: `Dat jaar valt in de ${e + 1}e eeuw.`}}); })()]};
}

/* 3 kenmerken sorteren */
export const KENMERK = {
  1: ['rondtrekken en jagen', 'gereedschap van vuursteen', 'de eerste boeren', 'graf van zware keien'], 2: ['limes: grens langs de Rijn', 'geloven in veel goden', 'democratie in Athene', 'keizer in Rome'],
  3: ['land lenen van een heer', 'boeren die niet weg mogen', 'overvallen door Vikingen', 'christendom komt hierheen'], 4: ['stadsrechten', 'gilden van handwerkslieden', 'de pest', 'handel met de Hanze'],
  5: ['Luther heeft kritiek op de kerk', 'Columbus vaart naar Amerika', 'Beeldenstorm', 'begin van de Opstand'], 6: ['VOC en WIC', 'regenten besturen de Republiek', 'Rembrandt schildert', 'suiker van slavenplantages'],
  7: ['verlichting: zelf nadenken', 'Franse Revolutie', 'onafhankelijkheid van Amerika', 'patriotten tegen de stadhouder'], 8: ['fabrieken met stoommachines', 'kinderwet van Van Houten', 'eerste trein in Nederland', 'grondwet van Thorbecke'],
  9: ['crisis na de beurskrach', 'vrouwen krijgen kiesrecht', 'de Holocaust', 'loopgraven'], 10: ['televisie in elk huis', 'val van de Berlijnse Muur', 'internet', 'samenwerken in de Europese Unie']
};
function vraagKenmerk(niv, r) {
  const start = niv === 'hv' ? tussen(r, 1, 8) : 0, drie = niv === 'hv' ? [start, start + 1, start + 2] : hussel([tussen(r, 1, 3), tussen(r, 4, 6), tussen(r, 7, 10)], r).sort((a, b) => a - b);
  const items = hussel(drie.flatMap((n, i) => hussel(KENMERK[n], r).slice(0, 2).map(t => [t, i])), r);
  return {tag: 'wat hoort waar?', prompt: `Verdeel de kaartjes over de tijdvakken ${drie[0]}, ${drie[1]} en ${drie[2]}.`, beeld: balk({licht: drie}), samen: drie.map((n, i) => `${TV[n - 1].naam}: ${items.filter(x => x[1] === i).map(x => x[0]).join(' en ')}.`).join(' '),
    stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: drie.map(n => TV[n - 1].naam), items, hint: drie.map(n => `${TV[n - 1].naam}: ${spanne(TV[n - 1])}`).join('; ')}]};
}

/* 4 zoek de fout: een ding dat toen nog niet bestond */
/** Alleen dingen die in een oudere tijd echt niet konden. Een markt of een ploeg bestond bijvoorbeeld al veel langer. */
const DUIDELIJK = ['klooster', 'vikingschip', 'ridder', 'gotisch', 'standerdmolen', 'trapgevel', 'kanon', 'karveel', 'drukpers', 'globe', 'grachtenhuis', 'poldermolen', 'vocschip', 'ballon', 'pruik', 'fabriek', 'stoomtrein', 'telegraaf', 'stoomschip', 'hogebi', ...PLAAT[8].map(x => x[0]), ...PLAAT[9].map(x => x[0])];
export function foutPlaat(n, r = Math.random) {
  const t = TV[n - 1], rij = PLAAT[n - 1], K = DUIDELIJK.map(k => [k, DING[k]]).filter(([, d]) => d.vanaf >= t.tot), later = new Map();
  PLAAT.forEach((l, i) => l.forEach(([d]) => later.set(d, i + 1)));
  const mag = K.filter(([d, x]) => later.get(d) >= n + 2 && rij.some(([o]) => DING[o].p === x.p));
  const [fout, D] = kies(mag, r), plekken = rij.map((x, i) => [x, i]).filter(([[o]]) => DING[o].p === D.p), [, i] = kies(plekken, r);
  return {n, fout, plaats: i, hoort: later.get(fout)};
}
function vraagFout(niv, r) {
  const F = foutPlaat(tussen(r, 1, 8), r), t = TV[F.n - 1], d = DING[F.fout], h = TV[F.hoort - 1];
  const N = Object.fromEntries(PLAAT[F.n - 1].map(([k], i) => i === F.plaats ? [F.fout, d.naam] : [k, DING[k].naam]));
  return {tag: 'zoek de fout', prompt: 'Eén ding bestond toen nog niet. Welk?', groot: t.naam, beeld: {scene: 'plek', n: F.n, ruil: [F.plaats, F.fout]}, samen: `${d.naam[0].toUpperCase() + d.naam.slice(1)}: dat hoort bij ${h.naam}.`,
    stappen: [{soort: 'klik', vraag: 'Klik het ding aan dat hier niet kan.', goed: F.fout, namen: N, foutbij: Object.fromEntries(Object.keys(N).filter(k => k !== F.fout).map(k => [k, `Je koos: ${N[k]}. Dat kon toen wel.`])), hint: `We zijn in de tijd: ${spanne(t)}.`, toon: {kies: F.fout}},
      keuze('In welk tijdvak hoort het wel?', h.naam, hussel(TV.filter(x => x !== h && x !== t && Math.abs(x.n - h.n) > 1), r).slice(0, 2).map(x => x.naam), r, {hint: d.tekst})]};
}

/* 5 echte bronnen: [foto, tijdvak, aanwijzing goed, [fout, fout], hint, uitleg, min] */
export const BRON = [
  ['vuistbijl', 1, 'Het is een bewerkte steen, zonder metaal.', ['Er staat een jaartal op.', 'Er zit een handvat van ijzer aan.'], 'Waar is het van gemaakt?', 'Een vuistbijl van steen. Jagers maakten die met de hand, lang voordat er metaal was.'],
  ['pijlpunt', 1, 'De punt is uit steen gehakt.', ['De punt is gegoten van ijzer.', 'De punt is van plastic.'], 'Kijk naar de kleine deukjes.', 'Een pijlpunt van steen, tussen 7000 en 4500 voor Christus gemaakt.'],
  ['amfoor', 2, 'Er staan Griekse strijders op.', ['Er staan ridders te paard op.', 'Er staan soldaten met geweren op.'], 'Kijk naar de helmen en speren.', 'Een Griekse vaas van rond 540 voor Christus.'],
  ['nijlpaard', 2, 'Het komt uit het Egypte van de farao’s.', ['Het komt uit een speelgoedfabriek.', 'Het komt uit een klooster.'], 'Dit nijlpaardje lag in een graf aan de Nijl.', 'Een Egyptisch beeldje van bijna 4000 jaar oud. Het oude Egypte valt bij ons in tijdvak 2.', 'hv'],
  ['zwaard', 3, 'Het is een zwaard van een Viking.', ['Het is een geweer.', 'Het is een werktuig van steen.'], 'Zo’n zwaard hoorde bij mensen uit Scandinavië.', 'Een zwaard uit de tiende eeuw, waarschijnlijk uit Scandinavië. In die tijd trokken Vikingen door Europa.'],
  ['ivoor', 3, 'Het gaat over het christendom en is met de hand gesneden.', ['Het is een foto van een koningin.', 'Het is reclame voor een winkel.'], 'Let op het kruis en de lichtkrans om het hoofd.', 'Een plaatje van ivoor uit de tijd van Karel de Grote, rond 800 tot 825. Het stelt Maria voor.'],
  ['ridder', 4, 'Het is een ridder met een gesloten helm.', ['Het is een Romein met een schild.', 'Het is een soldaat met een geweer.'], 'Let op: ridders waren er nog lang na het jaar 1000.', 'Een schenkkan van rond 1250. Ridders horen dus niet alleen bij tijdvak 3.', 'hv'],
  ['getijdenboek', 4, 'Het boek is met de hand geschreven en geschilderd.', ['Het boek is gedrukt in een fabriek.', 'Het boek heeft foto’s.'], 'De drukpers was er nog niet.', 'Een gebedenboek van de gebroeders Van Limburg uit Nijmegen, van rond 1405. De hertog die het betaalde, was heel rijk.'],
  ['luther', 5, 'Het is een gedrukte prent van een monnik, met het jaar 1520 erop.', ['Het is een foto van een monnik.', 'Het is een steen uit een Romeins graf.'], 'Onderaan staat M D XX. Dat is 1520.', 'Maarten Luther in 1520. Hij had felle kritiek op de kerk. De drukpers maakte hem beroemd.'],
  ['staalmeesters', 6, 'De mannen dragen zwarte kleren, witte kragen en grote hoeden.', ['De mannen dragen pruiken met krullen.', 'De mannen dragen een harnas.'], 'Zo kleedden rijke burgers in de Republiek zich.', 'De Staalmeesters van Rembrandt, uit 1662. Deze mannen keurden de kwaliteit van lakenstof.'],
  ['ballon', 7, 'Mensen kijken naar een luchtballon.', ['Mensen kijken naar een vliegtuig.', 'Mensen kijken naar een ridderspel.'], 'De eerste ballonvaart met mensen was in 1783.', 'In 1785 ging er een luchtballon op in Den Haag. Wetenschap was in deze tijd erg in de mode.'],
  ['vrijheidsboom', 7, 'Mensen vieren feest rond een vrijheidsboom.', ['Mensen vieren het einde van de Duitse bezetting.', 'Mensen vieren de aankomst van een trein.'], 'Het is de tijd van de Franse Revolutie.', 'Op de Dam in Amsterdam wordt in 1795 een vrijheidsboom ingewijd. De stadhouder is dan gevlucht.'],
  ['stoommachine', 8, 'Het is een foto van een stoommachine.', ['Het is een tekening van een windmolen.', 'Het is een foto van een computer.'], 'Fotografie bestond al, elektrische machines nog nauwelijks.', 'Een stoommachine. Zulke machines dreven in de negentiende eeuw fabrieken aan.'],
  ['trein', 8, 'Er rijdt een trein die stoom uitblaast.', ['Er rijdt een elektrische trein.', 'Er rijdt een postkoets.'], 'Kijk naar de witte wolk.', 'Een stoomtrein bij Monaco in 1896. Door de trein werden reizen korter en handel makkelijker.'],
  ['auto1914', 9, 'Soldaten zitten in een heel oude auto.', ['Soldaten zitten op paarden met een harnas.', 'Soldaten zitten in een moderne legertruck.'], 'De molen is ouder dan de auto. Kijk naar het nieuwste ding op de foto.', 'Nederlandse soldaten in Alphen aan den Rijn, tussen 1914 en 1918. Nederland was neutraal, maar het leger stond klaar.'],
  ['tv', 10, 'Mensen kijken thuis naar beelden van een oorlog ver weg.', ['Mensen luisteren naar een radio.', 'Mensen kijken naar een smartphone.'], 'Kijk naar het apparaat rechts.', 'Een huiskamer in de Verenigde Staten in 1968. Op televisie zijn beelden van de oorlog in Vietnam.']
];
function vraagBron(niv, r) {
  const [f, n, g, ff, h, u] = kies(BRON.filter(b => !b[6] || vanaf(niv, b[6])), r), t = TV[n - 1];
  return {tag: 'echte bron', prompt: 'Bekijk de bron. Uit welk tijdvak komt die?', beeld: {...foto(f), geheim: true}, samen: `${u} Dit is tijdvak ${n}: ${t.naam}.`,
    stappen: [keuze('Wat zie je? Kies de beste aanwijzing.', g, ff, r, {hint: h}), keuze('Bij welk tijdvak hoort deze bron?', t.naam, hussel(TV.filter(x => Math.abs(x.n - n) > 1), r).slice(0, niv === 'hv' ? 3 : 2).map(x => x.naam), r, {hint: 'Gebruik je aanwijzing. Wat bestond er toen al, en wat nog niet?', toon: {geheim: false}})]};
}

/* 6 vóór Christus (havo/vwo) */
const VC = [['de bouw van de grote piramide', -2560], ['de eerste Olympische Spelen', -776], ['het begin van de democratie in Athene', -508], ['de dood van Alexander de Grote', -323], ['de moord op Caesar', -44], ['het begin van keizer Augustus', -27], ['de keuze voor de Rijn als Romeinse grens', 47], ['het christendom als staatsgodsdienst', 380], ['de val van het West-Romeinse Rijk', 476]];
function vraagChr(niv, r) {
  const soort = Math.floor(r() * 3);
  if (soort === 0) { const [t, j] = kies(VC.filter(x => x[1] < 0), r), e = -eeuwVan(j); return {tag: 'eeuw vóór Christus', prompt: `In welke eeuw vóór Christus valt ${t}?`, groot: jaarTekst(j), beeld: {scene: 'eeuw', jaar: j, geheim: true}, samen: `${jaarTekst(j)} valt in de ${e}e eeuw v.Chr.`,
    stappen: [getal('Welke eeuw vóór Christus?', e, 'e eeuw v.Chr.', 'Het werkt net als na Christus, maar je telt terug vanaf het jaar 1.', {geheim: false}, [[e - 1, 'Tel ook de eeuw mee waarin je nu zit.']], {tol: 0})]}; }
  if (soort === 1) { const a = kies(VC.filter(x => x[1] < 0), r), b = kies(VC.filter(x => x[1] > a[1]), r), d = jarenTussen(a[1], b[1]), over = a[1] < 0 && b[1] > 0; return {tag: 'jaren ertussen', prompt: `Hoeveel jaar zit er tussen ${a[0]} en ${b[0]}?`, groot: `${jaarTekst(a[1])} → ${jaarTekst(b[1])}${over ? ' n.Chr.' : ''}`, beeld: {scene: 'afstand', a: a[1], b: b[1], geheim: true}, samen: over ? `${-a[1]} + ${b[1]} − 1 = ${d} jaar. Het jaar 0 bestaat niet.` : `${-a[1]} − ${-b[1]} = ${d} jaar.`,
    stappen: [getal('Aantal jaren?', d, 'jaar', over ? 'Tel de jaren vóór en na Christus op. Trek er 1 af, want er was geen jaar 0.' : 'Allebei vóór Christus: trek de getallen van elkaar af.', {geheim: false}, over ? [[d + 1, 'Bijna. Er was geen jaar 0.'], [-a[1] - b[1], 'Je hebt afgetrokken. Eén jaar ligt vóór en één ná Christus.']] : [[-a[1] - b[1], 'Je hebt opgeteld. Allebei de jaren liggen vóór Christus.']].filter(([x]) => x > 0), {tol: 0})]}; }
  const s = hussel(VC, r).slice(0, 4).sort((a, b) => a[1] - b[1]); return {tag: 'volgorde', prompt: 'Zet de gebeurtenissen in de goede volgorde.', beeld: {scene: 'schaal', jaar: -44}, samen: s.map(([t, j]) => `${jaarTekst(j)}: ${t}`).join('; ') + '.',
    stappen: [{soort: 'volgorde', vraag: 'Het oudste staat bovenaan.', items: s.map(([t, j]) => `${t} (${jaarTekst(j)})`), hint: 'Vóór Christus geldt: hoe groter het getal, hoe langer geleden.', boven: 'Bovenaan staat het oudste.'}]};
}

/* 7 denken over de indeling */
export const RIJEN = {
  denk: [
    v('Een kasteel uit 1300 staat er nu nog. Kan dat kasteel op een plaat van nu staan?', 'Ja. Oude dingen kunnen blijven bestaan.', ['Nee. Een kasteel hoort alleen bij de middeleeuwen.', 'Nee. Alles uit 1300 is weg.'], 'Denk aan een oude kerk in jouw buurt.', plek(10), 'Resten van vroeger zie je nog steeds. Andersom kan niet: een smartphone in 1300 is onmogelijk.'),
    v('Je graaft in de grond. Welke laag is meestal het oudst?', 'de onderste laag', ['de bovenste laag', 'de laag met de meeste spullen'], 'Nieuwe grond komt boven op de oude.', {scene: 'graaf', n: 3}, 'Hoe dieper, hoe ouder. Behalve als iemand later een gat heeft gegraven.', {toon: {n: 6}}),
    v('In een laag ligt een munt met keizer Augustus. Wat weet je dan?', 'De laag is niet ouder dan die munt.', ['De laag is precies van gisteren.', 'De laag is ouder dan de mens.'], 'De munt moest eerst gemaakt zijn. Daarna raakte iemand hem kwijt.', {scene: 'graaf', n: 5}, 'De munt kan nog jaren gebruikt zijn. De laag is dus even oud als de munt, of jonger.'),
    v('Waarom begint de geschiedenis van tijdvak 2 niet overal tegelijk?', 'In Egypte schreven mensen veel eerder dan bij ons.', ['In Egypte was het altijd later dan hier.', 'Omdat klokken kapot waren.'], 'De prehistorie is de tijd zonder schrift.', {scene: 'wereld', n: 2}, 'Bij ons eindigde de prehistorie pas toen de Romeinen kwamen. Zij schreven over dit gebied.'),
    v('Wat is prehistorie?', 'de tijd waaruit geen geschreven bronnen zijn', ['de tijd van de ridders', 'de tijd vóór de dinosauriërs'], 'Pre betekent: vóór.', plek(1), 'Over de prehistorie weten we alles uit voorwerpen, botten en resten van huizen.'),
    v('Welke bron is het beste om te weten wat een kind in een fabriek voelde?', 'een gesprek met dat kind, opgeschreven in die tijd', ['een foto van de schoorsteen', 'een lijst met prijzen van stof'], 'Bruikbaar hangt af van je vraag.', plek(8), 'Een bron is bruikbaar als hij antwoord geeft op jouw vraag.'),
    v('Een prent van de Beeldenstorm is pas honderd jaar later gemaakt. Wat betekent dat?', 'De maker was er zelf niet bij.', ['De Beeldenstorm is nooit gebeurd.', 'De prent is een foto.'], 'De maker leefde honderd jaar later.', plek(5), 'Je moet dan extra goed kijken. De maker gebruikte verhalen van anderen.'),
    v('Welk tijdvak duurde het langst?', 'Jagers en boeren', ['Wereldoorlogen', 'Regenten en vorsten'], 'Bekijk de tijdbalk op schaal.', {scene: 'schaal', jaar: -3400}, 'De tijd van jagers en boeren duurde honderdduizenden jaren. Dat past niet eens op de balk.'),
    v('Waarom noemen we de tijd van 1600 tot 1700 ook de tijd van slavernij?', 'Nederlandse kooplieden verkochten toen veel mensen uit Afrika als slaaf.', ['Alle Nederlanders waren toen slaaf.', 'Slavernij is in 1600 uitgevonden.'], 'Denk aan de WIC en de plantages.', {scene: 'wereld', n: 6}, 'Slavernij bestond al eerder. Maar de handel over de Atlantische Oceaan werd in deze tijd enorm groot.'),
    v('Wie heeft de tien tijdvakken bedacht?', 'Nederlandse historici, rond 2001', ['de Romeinen', 'Karel de Grote'], 'Een Romein wist niet dat hij in tijdvak 2 leefde.', balk(), 'Een commissie van historici maakte de indeling voor het onderwijs. Mensen in die tijd kenden de namen niet.', H),
    v('Waarom is de grens 1500 een keuze van mensen?', 'Veranderingen gaan langzaam en niet overal tegelijk.', ['In 1500 begon de jaartelling opnieuw.', 'In 1500 veranderde alles op één dag.'], 'Was een boer in 1501 opeens anders dan in 1499?', balk({licht: [4, 5]}), 'Een grens helpt om te ordenen. Een gewone boer merkte weinig van het jaar 1500.', H),
    v('Een leerling zegt: ‘In China waren in het jaar 800 overal monniken en ridders.’ Wat is er mis?', 'De namen passen bij Europa, niet bij de hele wereld.', ['China bestond nog niet.', 'Het jaar 800 valt in tijdvak 5.'], 'Kijk naar de wereldkaart.', {scene: 'wereld', n: 3}, 'De namen van de tijdvakken gaan vooral over West-Europa. Elders gebeurden heel andere dingen.', H),
    v('In de islamitische jaartelling is het jaar 1 het jaar 622. Wat laat dat zien?', 'Een jaartelling is een afspraak.', ['Een van de twee is fout.', 'De islam begon in het jaar 1 na Christus.'], 'Bij een jaartelling kies je een beginpunt.', {scene: 'wereld', n: 3}, 'Christenen tellen vanaf de geboorte van Jezus. Moslims tellen vanaf de reis van Mohammed naar Medina.', H)
  ],
  aspect: [
    v('De opkomst van handel en ambacht legde de basis voor het herleven van een stedelijke samenleving. Welk tijdvak?', 'Steden en staten', ['Monniken en ridders', 'Regenten en vorsten'], 'Herleven: na de Romeinen waren steden klein geworden.', plek(4), 'Vanaf ongeveer 1000 groeiden handel en steden weer.'),
    v('De levenswijze van jager-verzamelaars. Welk tijdvak?', 'Jagers en boeren', ['Grieken en Romeinen', 'Monniken en ridders'], 'De naam zegt het al half.', plek(1), 'Zij leefden van jagen, vissen en verzamelen.'),
    v('Het hofstelsel en horigheid. Welk tijdvak?', 'Monniken en ridders', ['Steden en staten', 'Pruiken en revoluties'], 'Er was weinig handel en bijna iedereen was boer.', plek(3), 'Horige boeren hoorden bij het land van een heer.'),
    v('Het conflict in de Nederlanden dat leidde tot een Nederlandse staat. Welk tijdvak?', 'Ontdekkers en hervormers', ['Regenten en vorsten', 'Burgers en stoommachines'], 'De Opstand begon in 1568.', plek(5), 'In 1588 ontstond de Republiek. Pas in 1648 kwam er vrede met Spanje.'),
    v('Wereldwijde handelscontacten, handelskapitalisme en het begin van een wereldeconomie. Welk tijdvak?', 'Regenten en vorsten', ['Steden en staten', 'Televisie en computer'], 'Denk aan de VOC.', plek(6), 'Kooplieden verdienden geld en staken dat weer in nieuwe handel.'),
    v('Het streven van vorsten naar absolute macht. Welk tijdvak?', 'Regenten en vorsten', ['Monniken en ridders', 'Burgers en stoommachines'], 'Lodewijk XIV werd in 1643 koning van Frankrijk.', plek(6), 'In Frankrijk wilde de koning alle macht. De Republiek had juist geen koning.'),
    v('Rationeel optimisme en verlicht denken. Welk tijdvak?', 'Pruiken en revoluties', ['Ontdekkers en hervormers', 'Wereldoorlogen'], 'Verlichte denkers vertrouwden op het verstand.', plek(7), 'Verlichte ideeën hielpen bij de revoluties in Amerika en Frankrijk.'),
    v('De opkomst van emancipatiebewegingen. Welk tijdvak?', 'Burgers en stoommachines', ['Pruiken en revoluties', 'Regenten en vorsten'], 'Arbeiders, vrouwen en katholieken eisten gelijke rechten.', plek(8), 'In de negentiende eeuw kwamen groepen op voor hun rechten.'),
    v('Het in praktijk brengen van totalitaire ideologieën. Welk tijdvak?', 'Wereldoorlogen', ['Televisie en computer', 'Burgers en stoommachines'], 'Totalitair: de staat wil alles beheersen.', plek(9), 'Nazi-Duitsland en de Sovjet-Unie onder Stalin zijn voorbeelden.'),
    v('De dekolonisatie die een eind maakte aan de westerse overheersing in de wereld. Welk tijdvak?', 'Televisie en computer', ['Burgers en stoommachines', 'Pruiken en revoluties'], 'Suriname werd onafhankelijk in 1975.', {scene: 'wereld', n: 10}, 'Vooral na 1945 werden veel kolonies onafhankelijk.'),
    v('De verspreiding van de Grieks-Romeinse cultuur. Welk tijdvak?', 'Grieken en Romeinen', ['Ontdekkers en hervormers', 'Monniken en ridders'], 'Denk aan de limes.', plek(2), 'De Romeinen namen veel over van de Grieken en verspreidden dat door hun rijk.')
  ]
};

export const LEVELS = [
  {id: 'orde', titel: 'De tien op volgorde', ex: 'wat komt er na de ridders?', desc: 'Zet de tijdvakken op de goede plek op de tijdbalk.'},
  {id: 'eeuw', titel: 'Jaar, eeuw en tijdvak', ex: '1648 → welke eeuw?', desc: 'Reken een jaartal om en klik het tijdvak aan.'},
  {id: 'kenmerk', titel: 'Wat hoort waar?', ex: 'stadsrechten, stoommachine, limes', desc: 'Sorteer kaartjes over drie tijdvakken.'},
  {id: 'fout', titel: 'Zoek de fout', ex: 'een smartphone bij de ridders?', desc: 'Klik aan wat er nog niet bestond.'},
  {id: 'bron', titel: 'Echte bronnen', ex: 'hoe oud is deze vaas?', desc: 'Bekijk een voorwerp, schilderij of foto en bepaal het tijdvak.'},
  {id: 'chr', titel: 'Rekenen vóór Christus', ex: 'van 44 v.Chr. tot 476', desc: 'Reken met jaren vóór en na het begin van de jaartelling.', min: 'hv'},
  {id: 'aspect', titel: 'Kenmerkende aspecten', ex: 'hofstelsel en horigheid', desc: 'Koppel een kenmerkend aspect aan het tijdvak.', min: 'hv'},
  {id: 'denk', titel: 'Denken als een historicus', ex: 'welke laag is het oudst?', desc: 'Leg uit hoe we weten wat oud is.'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const MAKERS = {orde: vraagOrde, eeuw: vraagEeuw, kenmerk: vraagKenmerk, fout: vraagFout, bron: vraagBron, chr: vraagChr};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  return MAKERS[level] ? MAKERS[level](niv, r) : uitRijen({denk: 'denken als historicus', aspect: 'kenmerkend aspect'}[level], RIJEN[level], r, magOp(niv));
}
