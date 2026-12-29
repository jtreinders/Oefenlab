/* Mayonaise, room en schuim – rekenmodel en opgaven. Geen DOM; getest in bronnen/tests/koken-emulsies.test.mjs. Volume in mL, tijd in minuten, temperatuur in °C. */
import {kies, keuze, getal} from '../../gedeeld/vraagbouw.js';
import {meerkeuze, klem} from '../keuken.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [{id: 'iedereen', naam: 'iedereen'}];
export const vanaf = () => true;

/* ---------- mayonaise ---------- */
/** Eén dooier met azijn en mosterd: ongeveer 30 mL waterig mengsel met emulgator. */
export const BASIS = 30, VOL = .74, TEVEEL = .9;
/** Welk deel van het volume is olie? */
export const oliedeel = olie => olie / (olie + BASIS);
/** Toestand van de mayonaise. giet: 'druppels' (langzaam, blijven kloppen) of 'ineens'. */
export function mayo(olie, giet = 'druppels') { const d = oliedeel(olie); return olie < 1 ? 'nog geen olie' : giet === 'ineens' && olie > 20 ? 'geschift' : d > TEVEEL ? 'geschift' : d < .6 ? 'dun' : d < VOL ? 'als dikke saus' : 'stevig'; }

/* ---------- room kloppen ---------- */
/** Hoe goed klonteren de vetbolletjes? Koud vet is half vast; warm vet is vloeibaar. */
export const koud = T => klem((16 - T) / 8, 0, 1);
/** Volume (1 = begin) en toestand na m minuten kloppen bij T graden. */
export function room(m, T = 5) {
  const k = koud(T), boter = k > .4 ? klem((m - 5) / 2, 0, 1) : 0, vol = 1 + (k > .4 ? k : .12 * k) * (1 - Math.exp(-m / 1.2)) * (1 - .8 * boter);
  return {vol, boter, klont: (k > .4 ? k : .15 * k) * klem(m / 4, 0, 1), toestand: m < .5 ? 'vloeibaar' : k <= .4 ? 'dun, met een paar bellen' : m < 2 ? 'lobbig' : m <= 5 ? 'stijf geklopt' : m < 7 ? 'korrelig' : 'boter en karnemelk'};
}

/* ---------- soorten emulsies ---------- */
export const SOORTEN = [
  {n: 'mayonaise', s: 'ow', w: 'Mayonaise is olie in water, ook al zit er veel meer olie dan water in.'},
  {n: 'melk', s: 'ow', w: 'Melk is vooral water, met kleine druppeltjes vet erin.'},
  {n: 'boter', s: 'wo', w: 'Boter is ongeveer 80% vet, met kleine druppeltjes water erin.'},
  {n: 'margarine', s: 'wo', w: 'Margarine is vet met kleine druppeltjes water erin, net als boter.'},
  {n: 'slagroom uit een pak, nog niet geklopt', s: 'ow', w: 'Room is water met veel vetbolletjes erin. Het is dunner dan boter.'},
  {n: 'handcrème die niet vet aanvoelt en goed afspoelt met water', s: 'ow', w: 'De buitenste stof is water. Daarom voelt de crème niet vet en spoelt hij makkelijk weg.'}
];
export const NAAM = {ow: 'oliedruppels in water', wo: 'waterdruppels in olie'};

/* ---------- leerpad ---------- */
export const LEVELS = [
  {id: 'mengen', titel: 'Olie en water', ex: 'waarom drijft olie boven?', desc: 'Leg uit wat een emulgator doet.'},
  {id: 'mayo', titel: 'Mayonaise berekenen', ex: 'hoeveel procent olie?', desc: 'Bereken het deel olie en voorspel de dikte.'},
  {id: 'soort', titel: 'Wat drijft in wat?', ex: 'melk of boter', desc: 'Kies de juiste soort emulsie.'},
  {id: 'room', titel: 'Room kloppen', ex: 'van slagroom naar boter', desc: 'Leg uit waarom room stijf wordt.'},
  {id: 'mis', titel: 'Wat ging er mis?', ex: 'geschifte mayonaise', desc: 'Los een probleem in de keuken op.'}
];
export const levelsVoor = () => LEVELS;
const fles = (emul, x = {}) => ({scene: 'fles', emul, ...x}), grens = (x = {}) => ({scene: 'grens', ...x}), bak = (olie, x = {}) => ({scene: 'mayo', olie, giet: 'druppels', ...x}), rm = (m, T, x = {}) => ({scene: 'room', m, T, ...x});
const MAKERS = {
  mengen: r => meerkeuze('mengen', [
    ['Je schudt olie en water en zet de fles neer. Wat gebeurt er?', 'De olie komt na een tijdje weer boven drijven.', ['Er ontstaat een nieuwe stof.', 'De olie lost op.'], 'Kijk naar de fles zonder emulgator.', fles(false), 'De oliedruppels stijgen op en vloeien samen tot een laag.'],
    ['Waarom drijft olie op water?', 'Olie heeft een kleinere dichtheid dan water.', ['Olie is warmer dan water.', 'Olie bestaat uit grotere druppels.'], '1 liter olie weegt ongeveer 0,92 kg.', fles(false), 'Olie is per liter lichter dan water. Daarom gaat de olie naar boven.'],
    ['Wat is een emulsie?', 'kleine druppels van een vloeistof in een andere vloeistof', ['een vaste stof opgelost in water', 'gasbellen in een vaste stof'], 'Denk aan olie en water.', fles(true), 'In een emulsie zweven kleine druppels van de ene vloeistof in de andere. Ze mengen niet echt.'],
    ['Welke kant van de emulgator steekt in de olie?', 'de staart, die water afstoot', ['de kop, die graag bij water zit', 'allebei de kanten'], 'Kijk naar de vergrote druppel.', grens(), 'De kop zit in het water en de staart in de olie. Zo zit de emulgator precies op de grens.'],
    ['Hoe voorkomt een emulgator dat druppels samenvloeien?', 'Hij vormt een laagje om elke druppel.', ['Hij maakt de olie zwaarder.', 'Hij laat het water verdampen.'], 'Wat zit er om de druppel heen?', grens(), 'Twee druppels met een laagje eromheen raken elkaar wel, maar smelten niet samen.'],
    ['Welke stof is de emulgator in eigeel?', 'lecithine', ['zetmeel', 'azijn'], 'Je vindt hem ook op etiketten, als E322.', grens(), 'Lecithine zit in eigeel en in soja. Samen met eiwitten uit de dooier houdt het de druppels uit elkaar.'],
    ['Afwasmiddel haalt vet van een bord. Wat heeft dat met mayonaise te maken?', 'In allebei zit een stof met een kop en een staart.', ['In allebei zit eigeel.', 'In allebei zit azijn.'], 'Een staart in het vet, een kop in het water.', grens(), 'Zeep is ook een emulgator. Hij maakt van vet kleine druppels die met het water wegspoelen.']], r),
  mayo(r) {
    const [olie, water] = kies([[60, 40], [70, 30], [120, 30], [150, 50], [170, 30], [90, 60], [240, 60]], r), tot = olie + water, p = 100 * olie / tot, dik = p < 74 ? 'nee, er is nog ruimte tussen de druppels' : 'ja, de druppels zitten klem';
    return {tag: 'berekenen', prompt: `Je klopt ${olie} mL olie door ${water} mL dooier met azijn. Hoeveel procent olie zit erin?`, beeld: bak(Math.round(BASIS * olie / water), {geheim: true, tekst: `${olie} mL olie`}), samen: `${olie} : ${tot} × 100% = ${Math.round(p)}% olie. ${p < 74 ? 'De druppels kunnen nog bewegen.' : 'De druppels zitten klem. De mayonaise is stevig.'}`, stappen: [
      getal('Hoeveel mL is alles samen?', tot, 'mL', `Tel op: ${olie} + ${water}.`, undefined, [[olie - water, 'Je hebt afgetrokken. Tel de volumes bij elkaar op.']]),
      getal('Hoeveel procent daarvan is olie?', p, '%', `Reken uit: ${olie} : ${tot} × 100.`, undefined, [[100 * water / tot, 'Dit is het deel water. Je zoekt het deel olie.'], [100 * olie / water, `Deel door het totaal (${tot} mL), niet door ${water} mL.`]]),
      keuze('Vanaf ongeveer 74% zitten de druppels klem. Is de mayonaise stevig?', dik, ['ja, de druppels zitten klem', 'nee, er is nog ruimte tussen de druppels'], r, {hint: `Vergelijk ${Math.round(p)}% met 74%.`, toon: {geheim: false}})]};
  },
  soort(r) {
    const q = kies(SOORTEN, r), buiten = q.s === 'ow' ? 'water' : 'olie of vet';
    return {tag: 'soort emulsie', prompt: `Wat voor emulsie is ${q.n}?`, beeld: {scene: 'soort', geheim: true}, samen: q.w, stappen: [
      keuze('Welke stof zit overal om de druppels heen?', buiten, ['water', 'olie of vet'], r, {hint: q.s === 'ow' ? 'Kun je het makkelijk verdunnen met water?' : 'Het voelt vet aan en mengt niet met water.'}),
      keuze('Welke soort emulsie is het?', NAAM[q.s], Object.values(NAAM), r, {hint: 'De stof van de druppels noem je eerst. De stof eromheen noem je als laatste.', toon: {geheim: false, kies: q.s}})]};
  },
  room: r => meerkeuze('room', [
    ['Wat houdt de luchtbellen in slagroom vast?', 'vetbolletjes die aan elkaar plakken', ['suiker die is gesmolten', 'zetmeel uit de melk'], 'Kijk wat er om de luchtbel heen zit.', rm(4, 5), 'De vetbolletjes vormen een netwerk om de bellen. Bij eiwit doen eiwitten dat werk.'],
    ['Waarom moet room koud zijn als je hem klopt?', 'In koude room is het vet half vast en plakt het aan elkaar.', ['Koude room bevat meer lucht.', 'In koude room zit meer water.'], 'Vergelijk room van 5 °C met room van 20 °C.', rm(4, 20), 'In warme room is het meeste vet vloeibaar. Er komt geen stevig netwerk.', {T: 5}],
    ['Je klopt slagroom veel te lang. Wat krijg je?', 'boter en karnemelk', ['yoghurt', 'mayonaise'], 'De vetbolletjes blijven aan elkaar plakken.', rm(4, 5), 'De vetbolletjes klonteren samen tot boter. Het water met eiwit en suiker loopt eruit. Dat is karnemelk.', {m: 8}],
    ['Waarom kun je halfvolle melk niet stijf kloppen tot slagroom?', 'Er zit te weinig vet in.', ['Er zit te veel suiker in.', 'Melk bevat geen water.'], 'Halfvolle melk heeft ongeveer 1,5% vet. Slagroom heeft minstens 30%.', rm(4, 5), 'Er zijn te weinig vetbolletjes om alle luchtbellen heen te gaan zitten.'],
    ['Hoeveel groter wordt slagroom ongeveer als je hem goed klopt?', 'ongeveer twee keer zo groot', ['ongeveer tien keer zo groot', 'hij wordt juist kleiner'], 'Kijk naar de hoogte in de kom.', rm(0, 5), 'Ongeveer de helft van geklopte slagroom is lucht.', {m: 4}],
    ['Wat verandert er als room boter wordt?', 'Water in vet komt in de plaats van vet in water.', ['Het vet verandert in eiwit.', 'Al het water verdampt.'], 'Room is vet in water. Voelt boter als water of als vet?', {scene: 'soort'}, 'De emulsie keert om. In boter zitten nog kleine waterdruppels, ongeveer 16%.']], r),
  mis: r => meerkeuze('keukenprobleem', [
    ['Je giet alle olie in één keer bij de dooier. De mayonaise schift. Waarom?', 'De olie wordt niet snel genoeg in kleine druppels verdeeld.', ['De olie is te zwaar.', 'De dooier is te vers.'], 'Grote druppels vloeien snel samen.', bak(120, {giet: 'ineens'}), 'Begin met een paar druppels olie en blijf kloppen. Is het dik, dan mag de olie er in een dun straaltje bij.', {giet: 'druppels'}],
    ['Je mayonaise is geschift. Hoe red je hem?', 'Klop hem langzaam door een nieuwe dooier.', ['Zet hem in de vriezer.', 'Doe er nog meer olie bij.'], 'Je hebt opnieuw emulgator nodig.', bak(120, {giet: 'ineens'}), 'De nieuwe dooier brengt verse emulgator en water. Voeg de geschifte saus er beetje bij beetje aan toe.', {giet: 'druppels'}],
    ['De mayonaise is zo dik dat hij bijna schift. Je hebt nog olie over. Wat doe je eerst?', 'een lepel water of citroensap erdoor kloppen', ['meteen de rest van de olie erbij', 'suiker toevoegen'], 'De druppels hebben meer ruimte nodig.', bak(255), 'Meer water geeft ruimte tussen de druppels. Daarna past er weer olie bij.'],
    ['Je dressing van olie en azijn splitst steeds. Wat kun je toevoegen?', 'mosterd', ['zout', 'extra olie'], 'Welke van deze stoffen helpt druppels uit elkaar te houden?', fles(false), 'In mosterdzaad zitten stoffen die als emulgator werken. De dressing blijft langer gemengd.', {emul: true}],
    ['Je klopt room op een hete zomerdag. Hij wordt niet stijf. Wat helpt?', 'de room en de kom eerst koud zetten', ['de room even koken', 'harder kloppen in de zon'], 'Het vet moet half vast zijn.', rm(4, 22), 'Zet room, kom en garde een half uur in de koelkast.', {T: 5}],
    ['Je maakt verse mayonaise voor iemand die zwanger is. Wat is verstandig?', 'gepasteuriseerd ei of mayonaise uit een pot gebruiken', ['extra lang kloppen', 'het ei eerst wassen'], 'In rauw ei kunnen salmonellabacteriën zitten.', bak(150), 'Zwangeren, jonge kinderen, ouderen en zieken eten beter geen rauw ei.']], r)
};
export const maakVraag = (level, nv, r = Math.random) => MAKERS[level](r);
