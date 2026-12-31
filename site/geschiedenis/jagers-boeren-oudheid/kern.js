/* Jagers, boeren en oudheid – feiten, twee kleine modellen en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-jagers-boeren-oudheid.test.mjs. */
import {kies, hussel, keuze} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v, orde} from '../labbouw.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'bestuursvormen, romanisering, het einde van het West-Romeinse Rijk en stellingen toetsen met uitspraken'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);
export const jaarTekst = j => j < 0 ? `${-j} v.Chr.` : String(j || 1);

/* ---------- model 1: rondtrekken. Elke plek heeft eten (0 tot 100). De groep eet per week 40; een verlaten plek herstelt 10 per week. Verzonnen getallen. ---------- */
export const PLEKKEN = [['bij de beek', 84, 92], ['aan het meer', 236, 70], ['bij het bos', 396, 96], ['op de heide', 92, 236], ['in het dal', 250, 218], ['aan zee', 404, 246]];
export const trekBegin = () => ({eten: PLEKKEN.map(() => 100), pos: 0, week: 0, honger: 0, verhuisd: 0});
export function trekWeek(S, naar = S.pos) {
  const eten = S.eten.map((e, i) => i === naar ? e : Math.min(100, e + 10)), op = Math.min(40, eten[naar]); eten[naar] -= op;
  return {eten, pos: naar, week: S.week + 1, honger: S.honger + (op < 40 ? 1 : 0), verhuisd: S.verhuisd + (naar === S.pos ? 0 : 1), kort: op < 40};
}

/* ---------- model 2: zaaien. Alles in zakken graan. 1 zak zaaigoed geeft 4 zakken; het weer verandert dat. Elk mens eet 3 zakken per jaar. Verzonnen getallen. ---------- */
export const WEER = [[1, 'een gewoon jaar'], [1.2, 'een goed jaar'], [.6, 'een droog jaar'], [1, 'een gewoon jaar'], [1.1, 'een goed jaar'], [.7, 'een nat jaar'], [1, 'een gewoon jaar'], [1, 'een gewoon jaar']];
export const boerBegin = () => ({jaar: 0, graan: 130, mensen: 30, log: null});
export function boerJaar(S, zaai) {
  const z = Math.min(zaai, S.graan), nodig = S.mensen * 3, eten = Math.min(nodig, S.graan - z), rest = Math.round((S.graan - z - eten) * .9), [w, weer] = WEER[S.jaar % WEER.length];
  const oogst = Math.round(z * 4 * w), tekort = nodig - eten, mensen = tekort ? Math.max(5, S.mensen - Math.ceil(tekort / 6)) : Math.min(60, S.mensen + 1);
  return {jaar: S.jaar + 1, graan: rest + oogst, mensen, log: {z, eten, nodig, rest, oogst, weer, tekort}};
}

/* ---------- verspreiding van de landbouw: [plaats, lengte, breedte, jaar, vorige plaats, tekst] ---------- */
export const LANDBOUW = [
  ['Midden-Oosten', 39, 36.6, -9500, null, 'Hier verbouwden mensen als eersten tarwe en gerst. Later hielden ze ook schapen en geiten.'],
  ['Turkije', 32.8, 37.7, -8000, 0, 'Boeren gingen dicht bij elkaar wonen. Zo ontstonden grote dorpen.'],
  ['Griekenland', 22.4, 39.5, -6500, 1, 'Boeren staken over naar Europa. Ze namen hun zaden en dieren mee.'],
  ['Zuid-Italië', 16.2, 41, -6000, 2, 'Langs de kust ging het snel. Boeren reisden per boot.'],
  ['Hongarije', 19.5, 47, -5700, 2, 'Langs de Donau vonden boeren goede grond.'],
  ['Spanje', -.8, 39.5, -5500, 3, 'Ook hier kwam de landbouw over zee.'],
  ['Limburg', 5.9, 50.9, -5300, 4, 'De eerste boeren in ons land woonden op vruchtbare lössgrond in Limburg.'],
  ['Egypte', 31, 29.6, -5000, 0, 'Boeren gebruikten het water en het slib van de Nijl.'],
  ['Engeland', -1.6, 52, -4000, 6, 'Ruim duizend jaar na Limburg staken boeren de zee over.'],
  ['Drenthe', 6.6, 52.9, -3400, 6, 'Boeren bouwden hier hunebedden voor hun doden.']
];

/* ---------- de Nijl ---------- */
export const MAAND = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
export const seizoen = m => m >= 7 && m <= 10 ? 'water' : m >= 11 || m <= 2 ? 'zaai' : 'oogst';
export const SEIZOEN = {water: ['Overstroming', 'De Nijl stijgt en loopt over het land. Het water laat slib achter: vruchtbare modder.'], zaai: ['Zaaien en groeien', 'Het water zakt. Boeren zaaien graan in de natte modder. Met sloten leiden ze water naar hun akker.'], oogst: ['Oogsten', 'Het graan is rijp. Schrijvers tellen de zakken en rekenen uit hoeveel belasting de boer betaalt.']};
export const VLOED = {laag: ['Te laag', 'Er komt weinig water en slib op het land. De oogst is klein. Er dreigt honger.', .35], goed: ['Precies goed', 'Alle akkers krijgen water en slib. De oogst is groot. Er blijft graan over voor andere mensen.', 1], hoog: ['Te hoog', 'Het water breekt dijken en spoelt huizen weg. Boeren kunnen pas laat zaaien.', .55]};

/* ---------- lagen in Egypte, van boven naar beneden ---------- */
export const LAAG = [
  ['farao', 'De farao is koning. Egyptenaren zagen de farao als een soort god op aarde.'], ['priesters en hoge ambtenaren', 'Zij besturen het land en zorgen voor de tempels. Ze zijn rijk.'],
  ['schrijvers en soldaten', 'Schrijvers kunnen lezen en schrijven. Dat kan bijna niemand. Daarom zijn ze belangrijk.'], ['ambachtslieden', 'Zij maken potten, sieraden, beelden en gereedschap.'],
  ['boeren', 'De meeste Egyptenaren zijn boer. Als de Nijl hoog staat, werken velen aan bouwwerken voor de farao.']
];

/* ---------- Athene: 100 bewoners [id, naam, aantal, tekst]. Een schatting; de echte aantallen weet niemand precies. ---------- */
export const ATHENE = [
  ['slaaf', 'tot slaaf gemaakte mensen', 35, 'Zij waren bezit van een ander. Ze werkten in huis, in werkplaatsen en in zilvermijnen. Meebeslissen mocht niet.'],
  ['vreemd', 'vreemdelingen', 10, 'Zij kwamen uit een andere stad. Ze betaalden belasting en vochten mee, maar mochten niet stemmen.'],
  ['kind', 'kinderen van burgers', 25, 'Jongens mochten vanaf ongeveer twintig jaar meedoen in de volksvergadering.'],
  ['vrouw', 'vrouwen van burgers', 15, 'Vrouwen mochten niet stemmen. Ze konden wel priesteres zijn.'],
  ['man', 'mannelijke burgers', 15, 'Alleen zij mochten naar de volksvergadering. Daar stemden ze zelf over wetten en oorlog.']
];
export const REGEL = ['Iedereen in Athene', 'Je moet vrij zijn', 'Je moet uit een Atheens gezin komen', 'Je moet volwassen zijn', 'Je moet een man zijn'];
export const mogen = n => ATHENE.slice(n).reduce((s, g) => s + g[2], 0);

/* ---------- Rome: gebieden met jaar van en tot; oost: hoort na 395 bij het oosten ---------- */
export const GEBIED = {
  latium: [-500, 476], italie: [-264, 476], sicilie: [-241, 476], sardinie: [-238, 476], noord: [-190, 476], spanje1: [-197, 476], spanje2: [-19, 476], carthago: [-146, 476], grieks: [-146, null, 1], azie1: [-133, null, 1], provence: [-121, 476],
  kreta: [-67, null, 1], cyrene: [-67, null, 1], syrie: [-63, null, 1], cyprus: [-58, null, 1], gallie: [-51, 476], egypte: [-30, null, 1], libie: [-30, 476], azie2: [17, null, 1], alpen: [-15, 476], balkan: [6, null, 1], marokko: [40, 476], britannie: [43, 410], limesknik: [83, 260], dacie: [106, 271], arabie: [106, null, 1]
};
export const isRomeins = (id, j) => j >= GEBIED[id][0] && (GEBIED[id][1] === null || j < GEBIED[id][1]);
export const ROME = [
  [-500, 'Rome is een stadstaat. De laatste koning is weggejaagd. Rome is nu een republiek.'], [-264, 'Rome is de baas in bijna heel Italië.'], [-146, 'Rome verwoest Karthago, na drie oorlogen. Ook Griekenland wordt Romeins.'],
  [-51, 'Julius Caesar heeft Gallië veroverd. Nu grenst Rome aan de Rijn.'], [-27, 'Augustus wordt de eerste keizer. De republiek is voorbij.'], [47, 'De Rijn wordt de grens: de limes. Het zuiden van ons land hoort bij Rome, het noorden niet.'],
  [117, 'Het rijk is nu het grootst. Er wonen misschien wel zestig miljoen mensen.'], [313, 'Keizer Constantijn staat het christendom toe. In 380 wordt het de staatsgodsdienst.'], [395, 'Het rijk valt in twee delen uiteen: west en oost.'], [476, 'In het westen is geen keizer meer. Het oosten gaat nog bijna duizend jaar door.']
];
export const romeBij = j => ROME.filter(r => r[0] <= j).at(-1);
export const BESTUUR = [['Koninkrijk', 'tot 509 v.Chr.', 'Eén koning is de baas.'], ['Republiek', '509 tot 27 v.Chr.', 'Twee consuls leiden Rome, elk jaar twee andere. De senaat geeft advies. In de senaat zitten rijke mannen.'], ['Keizerrijk', 'vanaf 27 v.Chr.', 'De keizer heeft de macht. De senaat bestaat nog, maar beslist weinig.']];

/* ---------- drie godsdiensten ---------- */
export const GELOOF = ['jodendom', 'christendom', 'islam'];
export const VRAAGG = {
  begin: ['Waar en wanneer begon het?', ['In het gebied van Israël en Palestina, in de eeuwen vóór 500 v.Chr.', 'In hetzelfde gebied, in de eerste eeuw na Christus.', 'In Mekka in Arabië, rond het jaar 610.'], 'Het jodendom is het oudst, de islam het jongst van deze drie.'],
  boek: ['Wat is het heilige boek?', ['De Tenach. De eerste vijf boeken heten de Thora.', 'De Bijbel. Het eerste deel lijkt op de Tenach.', 'De Koran.'], 'Veel personen komen in alle drie de boeken voor, zoals Mozes.'],
  wie: ['Wie is belangrijk?', ['Abraham en Mozes.', 'Jezus. Christenen noemen hem de zoon van God.', 'Mohammed. Hij is voor moslims de laatste profeet.'], 'Alle drie vertellen ze over Abraham. Moslims noemen hem Ibrahim.'],
  huis: ['Waar komen gelovigen samen?', ['In de synagoge.', 'In de kerk.', 'In de moskee.'], 'Bidden kan ook thuis.'],
  dag: ['Welke dag is bijzonder?', ['Zaterdag: de sabbat. Die begint op vrijdagavond.', 'Zondag.', 'Vrijdag: dan is er een gezamenlijk gebed.'], 'Ons weekend past dus bij twee van de drie.']
};

/* ---------- plaatsen op de kaart ---------- */
export const PLAATS = {limburg: ['Limburg', 5.9, 50.9], rome: ['Rome', 12.5, 41.9], athene: ['Athene', 23.7, 38], karthago: ['Karthago', 10.3, 36.8], egypte: ['Egypte', 31, 28.6], jeruzalem: ['Jeruzalem', 35.2, 31.8], mekka: ['Mekka', 39.8, 21.4], tweestromen: ['Tweestromenland', 44.5, 33], constantinopel: ['Constantinopel', 29, 41]};
const KAARTVRAAG = [
  ['tweestromen', 'Waar ligt het land tussen twee rivieren, met de eerste steden?', 'De rivieren zijn de Eufraat en de Tigris. Ze lopen door het huidige Irak.', 'Tweestromenland ligt tussen de Eufraat en de Tigris, vooral in Irak.'], ['egypte', 'Waar woonden de farao’s?', 'Zoek de rivier de Nijl in Afrika.', 'De farao’s regeerden in Egypte, langs de Nijl.'],
  ['athene', 'Waar mochten burgers zelf stemmen over wetten?', 'Deze stad ligt in Griekenland.', 'In Athene stemden mannelijke burgers in de volksvergadering.'], ['karthago', 'Welke stad was de grote vijand van Rome?', 'Hannibal kwam ervandaan. De stad lag in Noord-Afrika.', 'Rome en Karthago vochten drie oorlogen. In 146 v.Chr. verwoestte Rome de stad.'],
  ['rome', 'Waar begon het Romeinse Rijk?', 'Het is nu de hoofdstad van Italië.', 'Rome begon klein, als stadstaat.'], ['limburg', 'Waar woonden de eerste boeren van ons land?', 'Er ligt daar vruchtbare lössgrond.', 'Rond 5300 v.Chr. kwamen er boeren in Limburg.'],
  ['mekka', 'Waar begon de islam?', 'De stad ligt in Arabië.', 'In Mekka begon Mohammed rond 610 te preken.'], ['jeruzalem', 'Welke stad is heilig voor joden, christenen en moslims?', 'De stad ligt vlak bij de Middellandse Zee, ten noordoosten van Egypte.', 'Jeruzalem is belangrijk voor alle drie de godsdiensten.'],
  ['constantinopel', 'Welke stad werd de hoofdstad van het Oost-Romeinse Rijk?', 'De stad heet nu Istanbul en ligt tussen Europa en Azië.', 'Constantinopel, het huidige Istanbul, bleef hoofdstad tot 1453.']
];
export const NAMEN = Object.fromEntries(Object.entries(PLAATS).map(([k, [n]]) => [k, n]));
function vraagKaart(niv, r) { const [g, q, h, s] = kies(KAARTVRAAG, r); return {tag: 'op de kaart', prompt: q, beeld: {scene: 'plaatsen'}, samen: s, stappen: [{soort: 'klik', vraag: 'Klik de goede plek aan.', goed: g, namen: NAMEN, hint: h, toon: {kies: g}}]}; }

/* ---------- opgaven ---------- */
const H = {min: 'hv'}, foto = f => ({scene: 'foto', f}), rome = jaar => ({scene: 'rome', jaar}), land = jaar => ({scene: 'landbouw', jaar}), stem = n => ({scene: 'stem', n});
/** Sorteren: [vraag, bakken, items per bak, hint, beeld, min]. Er komen per bak twee kaartjes in de vraag. */
export const SORTEER = {
  jb: [['Hoort het bij jagers en verzamelaars of bij de eerste boeren?', ['jagers en verzamelaars', 'eerste boeren'], [['rondtrekken', 'noten en bessen zoeken', 'een licht kamp', 'leven van wild en vis'], ['een stevig huis', 'een voorraad graan', 'grote potten bewaren', 'schapen en geiten houden']], 'Wie steeds verhuist, neemt weinig mee.', {scene: 'landbouw', jaar: -5300}]],
  eg: [['Wat hoort bij welke groep in Egypte?', ['farao', 'schrijver', 'boer'], [['heeft alle macht', 'laat een piramide bouwen'], ['telt de oogst', 'kan hiërogliefen lezen'], ['zaait graan in het slib', 'betaalt belasting in graan']], 'Bedenk wie beslist, wie opschrijft en wie het graan verbouwt.', {scene: 'lagen', leg: [1, 1, 1, 1, 1]}]],
  gr: [['Mocht deze persoon stemmen in Athene?', ['ja', 'nee'], [['een vrije pottenbakker van 40, zoon van Atheense ouders', 'een arme boer van 35, burger van Athene', 'een rijke burger van 60'], ['de vrouw van een burger', 'een koopman uit een andere stad', 'een tot slaaf gemaakte leraar', 'een jongen van 12']], 'Rijk of arm maakte niet uit. Wel: man, volwassen, vrij en burger.', stem(4)],
    ['Athene of Sparta?', ['Athene', 'Sparta'], [['volksvergadering voor burgers', 'veel handel over zee', 'beroemd toneel en filosofie'], ['twee koningen', 'jongens gaan vanaf 7 jaar naar een legerkamp', 'alles draait om het leger']], 'Bij Sparta denk je aan soldaten.', {scene: 'plaatsen', kies: 'athene'}]],
  ro: [['Rome in drie tijden: wat hoort waar?', ['koninkrijk', 'republiek', 'keizerrijk'], [['één koning regeert', 'de oudste tijd van Rome'], ['elk jaar twee nieuwe consuls', 'na het wegjagen van de koning'], ['Augustus heeft de macht', 'de senaat beslist nog maar weinig']], 'Eerst een koning, toen de republiek, daarna keizers.', {scene: 'bestuur', n: 3}, 'hv'],
    ['Wat brachten de Romeinen naar ons gebied, en wat was er al?', ['was er al', 'kwam met de Romeinen'], [['boerderijen van hout en leem', 'dorpen van Bataven en Friezen', 'graan verbouwen'], ['stenen badhuizen', 'rechte, verharde wegen', 'schrijven', 'wijn en olijfolie']], 'Er woonden al eeuwen boeren. De Romeinen bouwden met steen.', rome(117)]],
  gl: [['Bij welke godsdienst hoort het?', ['jodendom', 'christendom', 'islam'], [['Thora', 'synagoge', 'sabbat'], ['kerk', 'Jezus als zoon van God', 'zondag'], ['Koran', 'moskee', 'Mohammed als laatste profeet']], 'Zoek eerst de drie gebouwen.', {scene: 'geloof', vraag: 'huis', om: [1, 1, 1]}]]
};
function vraagSorteer(rij, r) {
  const [q, bakken, items, hint, b] = rij, per = bakken.length === 2 ? 3 : 2, K = items.flatMap((x, i) => hussel(x, r).slice(0, per).map(t => [t, i]));
  return {tag: 'sorteren', prompt: q, beeld: b, samen: bakken.map((n, i) => `${n[0].toUpperCase() + n.slice(1)}: ${K.filter(x => x[1] === i).map(x => x[0]).join('; ')}.`).join(' '), stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken, items: K, hint}]};
}

/** Stellingen: [stelling, [steunt], [spreekt tegen], [zegt er niets over], oordeel]. De uitspraken zijn zelf geschreven op basis van bekende feiten. */
export const STELLING = [
  ['Door de landbouw werd het leven beter.', ['Een boer kon voedsel bewaren voor de winter.', 'Er bleef eten over, dus sommigen konden een ander vak leren.'], ['Aan skeletten is te zien dat boeren vaker ziek waren.', 'Boeren werkten harder en aten minder afwisselend.'], ['Hunebedden zijn van grote zwerfkeien.', 'Limburg ligt in het zuiden.'], 'Het hangt ervan af waar je naar kijkt. Er kwam meer eten, maar niet elke boer leefde gezonder.', land(-5300)],
  ['Athene was een echte democratie.', ['Burgers stemden zelf over wetten.', 'Ook arme burgers mochten meedoen.'], ['Vrouwen mochten niet stemmen.', 'Een groot deel van de mensen was tot slaaf gemaakt.'], ['Athene ligt dicht bij zee.', 'De tempel op de Akropolis is van marmer.'], 'Voor burgers wel, maar de meeste bewoners waren geen burger. Nu noemen we iets pas een democratie als alle volwassenen mogen meedoen.', stem(4)],
  ['De Romeinen maakten het leven in ons gebied beter.', ['Er kwamen goede wegen en meer handel.', 'In badhuizen konden mensen zich wassen.'], ['Bataven moesten zonen aan het leger leveren.', 'Bij een opstand verwoestte het leger dorpen.'], ['Rome ligt aan de Tiber.', 'Caesar werd in 44 v.Chr. vermoord.'], 'Dat hing af van wie je was. Een koopman bij een fort verdiende goed. Een gezin dat een zoon verloor, dacht er anders over.', rome(117)],
  ['Het Romeinse Rijk viel in één dag.', ['In 476 zette een legerleider de laatste keizer in het westen af.'], ['Het rijk had al honderd jaar problemen met geld en oorlog.', 'Het oosten bleef nog bijna duizend jaar bestaan.'], ['Romeinen aten graag vissaus.', 'Augustus was de eerste keizer.'], 'Het jaar 476 is een handig merkteken. De neergang duurde veel langer, en alleen het westen viel.', rome(476)]
];
function vraagStelling(niv, r) {
  const [s, a, b, c, o, beeld] = kies(STELLING, r), items = [a, b, c].flatMap((x, i) => hussel(x, r).slice(0, 2).map(t => [t, i]));
  return {tag: 'stelling', prompt: 'Wat doet elke uitspraak met de stelling?', groot: s, beeld, samen: o, stappen: [{soort: 'sorteer', vraag: 'Verdeel de uitspraken.', bakken: ['steunt', 'spreekt tegen', 'zegt er niets over'], items, hint: 'Een uitspraak kan waar zijn en toch niets over de stelling zeggen.'},
    keuze('Wat is het beste oordeel?', o, ['De stelling klopt helemaal, want er is minstens één uitspraak die steunt.', 'De stelling is onzin, want niet iedereen was het ermee eens.'], r, {hint: 'Een goed oordeel weegt beide kanten.'})]};
}

export const RIJEN = {
  jb: [
    v('Waarom hadden jagers en verzamelaars weinig spullen?', 'Ze moesten alles zelf dragen.', ['Ze konden niets maken.', 'Spullen waren verboden.'], 'Ze trokken steeds verder.', {scene: 'trek', eten: [20, 100, 100, 100, 100, 100], pos: 1}, 'Wie vaak verhuist, neemt alleen mee wat echt nodig is.'),
    v('Waar verbouwden mensen als eersten graan?', 'in het Midden-Oosten', ['in Limburg', 'in Engeland'], 'Kijk waar de kaart begint.', land(-9500), 'Rond 9500 v.Chr. begon het in het Midden-Oosten. Ook in China en Amerika ontdekten mensen later zelf de landbouw.'),
    v('Hoe lang duurde het voordat er boeren in Limburg waren?', 'ruim vierduizend jaar', ['ongeveer honderd jaar', 'ongeveer tien jaar'], 'Van 9500 tot 5300 v.Chr.', land(-5300), 'De landbouw verspreidde zich heel langzaam. Boeren verhuisden, en jagers leerden het van hen.'),
    v('Waarom bleven boeren op één plek wonen?', 'Ze moesten bij hun akker blijven.', ['Ze mochten niet weg van de koning.', 'Er waren geen wilde dieren meer.'], 'Wat moet je doen tussen zaaien en oogsten?', {scene: 'boer', graan: 130, zaai: 35, mensen: 30}, 'Een akker heeft maandenlang zorg nodig.'),
    v('Wat gebeurt er als een boer al het graan opeet?', 'Volgend jaar is er niets om te zaaien.', ['Dan groeit het graan vanzelf terug.', 'Dan komt er meer regen.'], 'Een graankorrel is eten én zaad.', {scene: 'boer', graan: 90, zaai: 0, mensen: 30}, 'Boeren bewaarden altijd een deel als zaaigoed. Vooruitdenken werd heel belangrijk.'),
    v('Wat is een hunebed?', 'een graf van grote keien', ['een bed voor reuzen', 'een Romeins fort'], 'Boeren in Drenthe legden er hun doden in.', land(-3400), 'De hunebedden zijn rond 3400 v.Chr. gebouwd. Ze zijn ouder dan de piramides.'),
    v('Door de landbouw bleef er voedsel over. Wat was een gevolg?', 'Sommige mensen konden een ander vak leren.', ['Iedereen moest boer worden.', 'Mensen gingen weer rondtrekken.'], 'Als één boer eten heeft voor twee, wat doet de ander dan?', {scene: 'boer', graan: 200, zaai: 35, mensen: 30}, 'Er kwamen pottenbakkers, priesters en bestuurders. Er kwam ook meer verschil tussen arm en rijk.'),
    v('Was de landbouw een plotselinge uitvinding?', 'Nee, het ging in kleine stappen.', ['Ja, één persoon bedacht het.', 'Ja, het gebeurde overal in hetzelfde jaar.'], 'Kijk hoe lang het duurde op de kaart.', land(-6000), 'Mensen verzamelden eerst wild graan. Daarna gingen ze het zelf zaaien. Dat duurde eeuwen.', H)],
  eg: [
    v('Waarom woonden Egyptenaren dicht bij de Nijl?', 'Daar was water en vruchtbare grond.', ['Daar was het altijd koel.', 'De woestijn was van de Romeinen.'], 'Buiten het dal is het woestijn.', {scene: 'nijl', maand: 8, vloed: 'goed'}, 'Zonder de Nijl was er bijna geen landbouw mogelijk.'),
    v('Wat is slib?', 'vruchtbare modder van de rivier', ['een soort graan', 'een steen voor piramides'], 'Het blijft achter als het water zakt.', {scene: 'nijl', maand: 10, vloed: 'goed'}, 'Het slib maakte de akkers elk jaar weer vruchtbaar.'),
    v('Wat gebeurde er als de Nijl te laag bleef?', 'De oogst mislukte en er dreigde honger.', ['Boeren kregen vakantie.', 'De oogst werd groter.'], 'Er kwam te weinig water en slib op het land.', {scene: 'nijl', maand: 5, vloed: 'laag'}, 'Een te lage Nijl was een ramp. Een te hoge Nijl ook.'),
    v('Waarom moesten Egyptenaren goed samenwerken?', 'Ze legden samen dijken en sloten aan.', ['Alleen was het te saai.', 'De Romeinen eisten dat.'], 'Water verdelen lukt niet in je eentje.', {scene: 'nijl', maand: 12, vloed: 'goed'}, 'Iemand moest het werk leiden. Zo kregen bestuurders meer macht.'),
    v('Waarom ontstond het schrift in de eerste steden?', 'Om bij te houden hoeveel graan er was.', ['Om verhalen voor kinderen te maken.', 'Om brieven naar Rome te sturen.'], 'Wat moet je onthouden als duizenden mensen belasting betalen?', foto('spijker'), 'Op dit kleitablet staan aantallen gerst. Het is ongeveer 5000 jaar oud.'),
    v('Waarom maakten Egyptenaren mummies?', 'Ze geloofden dat de dode het lichaam nog nodig had.', ['Ze wilden het lichaam verkopen.', 'Dat moest van de dokter.'], 'Ze geloofden in een leven na de dood.', foto('masker'), 'Daarom gaven ze ook eten, sieraden en meubels mee in het graf.'),
    v('Wat zie je op deze schildering?', 'Mensen oogsten graan en schrijvers noteren het.', ['Mensen vieren een Romeins feest.', 'Mensen jagen op mammoeten.'], 'Kijk naar het gele veld en de mannen die zitten te schrijven.', foto('oogst'), 'De schildering komt uit een graf. Zo zie je hoe de oogst werd geteld.'),
    v('Egypte was een landbouwsamenleving met steden. Wat betekent ‘landbouwstedelijke samenleving’?', 'Er zijn steden, maar de meeste mensen zijn boer.', ['Iedereen woont in een stad.', 'Boeren wonen alleen in steden.'], 'Lees het woord in stukken.', foto('graanschuur'), 'Boeren leverden het voedsel. Daardoor konden anderen in de stad wonen.', H)],
  gr: [
    v('Griekenland was geen land met één koning. Wat was het wel?', 'veel kleine stadstaten', ['een deel van Egypte', 'één groot keizerrijk'], 'Bergen en zee scheidden de Grieken van elkaar.', {scene: 'plaatsen', kies: 'athene'}, 'Een stadstaat is een stad met het land eromheen en een eigen bestuur.'),
    v('Wat betekent democratie?', 'Het volk regeert.', ['De rijkste regeert.', 'De priester regeert.'], 'Demos is Grieks voor volk.', stem(0), 'In Athene bedoelden ze met ‘volk’ alleen de mannelijke burgers.'),
    v('Hoeveel van de 100 bewoners van Athene mochten ongeveer stemmen?', '15', ['50', '90'], 'Tel wie er overblijft na alle regels.', stem(0), 'Alleen vrije, volwassen mannen uit Atheense gezinnen. Dit is een schatting.', {toon: {n: 4}}),
    v('Wat is het verschil met onze democratie?', 'In Athene stemden burgers zelf over elke wet.', ['In Athene koos men een Tweede Kamer.', 'In Athene mochten kinderen stemmen.'], 'Wij kiezen mensen die namens ons beslissen.', stem(4), 'Athene had een directe democratie. Wij kiezen vertegenwoordigers.'),
    v('Hoe dachten de Grieken over goden?', 'Er zijn veel goden, elk met een eigen taak.', ['Er is één God.', 'Er zijn geen goden.'], 'Zeus, Athena en Poseidon.', foto('lopers'), 'Voor de goden waren er ook sportwedstrijden, zoals in Olympia.'),
    v('Op deze vaas maken vrouwen stof. Wat leer je hiervan?', 'welk werk veel vrouwen thuis deden', ['dat vrouwen mochten stemmen', 'hoe een fabriek werkte'], 'Kijk wat ze in hun handen hebben.', foto('weefsters'), 'Weven en spinnen was belangrijk werk. Geschreven bronnen vertellen vooral over mannen.'),
    v('Wie verspreidde de Griekse cultuur tot in Egypte en Perzië?', 'Alexander de Grote', ['Julius Caesar', 'Karel de Grote'], 'Hij was koning van Macedonië.', {scene: 'plaatsen', kies: 'egypte'}, 'Alexander veroverde vanaf 334 v.Chr. een enorm gebied. Daar bouwde hij Griekse steden.'),
    v('Griekse denkers zochten verklaringen zonder goden. Hoe noem je zulke denkers?', 'filosofen', ['consuls', 'farao’s'], 'Socrates, Plato en Aristoteles.', foto('lopers'), 'Filosofen dachten na over natuur, bestuur en goed leven. Zo begon het wetenschappelijk denken.', H),
    v('Eén persoon grijpt de macht en regeert alleen. Hoe noemden de Grieken dat?', 'tirannie', ['democratie', 'aristocratie'], 'Aristocratie is: een kleine groep edelen regeert.', stem(0), 'Democratie, aristocratie, monarchie en tirannie zijn Griekse woorden. We gebruiken ze nog steeds.', H)],
  ro: [
    v('Hoe werd Rome zo groot?', 'door oorlog en door bondgenoten te maken', ['door landen te kopen van Egypte', 'door te stemmen in andere landen'], 'Denk aan het leger.', rome(-146), 'Veroverde volken moesten soldaten leveren. Zo groeide het leger mee.'),
    v('Wat was de limes?', 'de grens van het Romeinse Rijk', ['een Romeinse munt', 'een soort wijn'], 'In ons land lag die langs de Rijn.', rome(47), 'Langs de limes stonden forten en wachttorens. Er was ook handel met mensen aan de overkant.'),
    v('Welk deel van ons land hoorde lang bij het Romeinse Rijk?', 'het zuiden, onder de Rijn', ['het noorden, boven de Rijn', 'alleen de eilanden'], 'De Rijn was de grens.', rome(117), 'Nijmegen, Maastricht en Heerlen waren Romeinse plaatsen. De Friezen woonden buiten het rijk.'),
    v('Wie was de eerste keizer van Rome?', 'Augustus', ['Alexander de Grote', 'Constantijn'], 'Hij kreeg de macht na de moord op Caesar.', foto('augustus'), 'Augustus regeerde vanaf 27 v.Chr. Overal in het rijk stonden beelden van hem.'),
    v('Waarom stonden er overal beelden van de keizer?', 'Zo zag iedereen wie de baas was.', ['Beelden waren goedkoper dan huizen.', 'De keizer woonde in elke stad.'], 'Er was geen televisie of internet.', foto('augustus'), 'Een beeld toont macht. Augustus staat er altijd jong op, ook toen hij oud was.'),
    v('Dit is een bewijs voor een soldaat. Wat kreeg hij na 25 jaar in het leger?', 'het Romeinse burgerrecht', ['een eigen land met koning', 'een plek als keizer'], 'Met burgerrecht had je meer rechten.', foto('diploma'), 'Soldaten uit veroverde gebieden werden zo Romein. Ook Bataven dienden in het leger.'),
    v('Hoe ging het Romeinse Rijk uiteindelijk verder na 476?', 'Het westen viel weg, het oosten bleef bestaan.', ['Het hele rijk verdween in één dag.', 'Er veranderde niets.'], 'Kijk naar de twee kleuren.', rome(395), 'Het Oost-Romeinse Rijk bestond tot 1453, met Constantinopel als hoofdstad.', {toon: {jaar: 476}}),
    v('Bewoners namen Romeinse gewoonten over. Hoe heet dat?', 'romanisering', ['democratie', 'irrigatie'], 'In het woord zit ‘Roma’.', rome(117), 'Rijke Bataven gingen Latijn spreken en bouwden een huis van steen. Op het platteland veranderde minder.', H),
    v('Wat was geen oorzaak van de val van het West-Romeinse Rijk?', 'de uitvinding van de drukpers', ['invallen van Germaanse volken', 'te weinig geld voor het leger'], 'Eén van de drie kwam pas duizend jaar later.', rome(395), 'Er waren meer oorzaken tegelijk: invallen, burgeroorlogen, geldgebrek en ziekte.', {...H, toon: {jaar: 476}})],
  gl: [
    v('Wat hebben jodendom, christendom en islam gemeen?', 'Ze geloven in één God.', ['Ze hebben hetzelfde boek.', 'Ze begonnen in Rome.'], 'De Grieken en Romeinen hadden juist veel goden.', {scene: 'geloof', vraag: 'wie', om: [1, 1, 1]}, 'Geloven in één God heet monotheïsme.'),
    v('Welke van de drie is het oudst?', 'jodendom', ['christendom', 'islam'], 'Jezus was zelf joods.', {scene: 'geloof', vraag: 'begin', om: [0, 0, 0]}, 'Eerst kwam het jodendom, daarna het christendom, toen de islam.', {toon: {om: [1, 1, 1]}}),
    v('Waarom vervolgden Romeinen de eerste christenen soms?', 'Christenen wilden niet offeren aan de keizer en de goden.', ['Christenen betaalden met goud.', 'Christenen kwamen uit Limburg.'], 'Christenen geloofden in één God.', foto('goudglas'), 'Wie niet meedeed, leek ontrouw aan het rijk.'),
    v('Wat veranderde er in 380 voor christenen?', 'Hun geloof werd de staatsgodsdienst.', ['Hun geloof werd verboden.', 'Ze moesten Rome uit.'], 'In 313 was het al toegestaan.', rome(313), 'Van vervolgd naar verplicht: dat duurde maar zeventig jaar.'),
    v('Waardoor leefden er joden in veel landen?', 'Ze werden verdreven, onder meer door de Romeinen.', ['Ze zochten allemaal goud.', 'Hun land lag onder water.'], 'In het jaar 70 verwoestten Romeinen de tempel in Jeruzalem.', {scene: 'plaatsen', kies: 'jeruzalem'}, 'De verspreiding van joden over de wereld heet de diaspora. Een deel was al eerder weg, een deel bleef.'),
    v('Hoe snel verspreidde de islam zich na de dood van Mohammed in 632?', 'In honderd jaar van Arabië tot in Spanje.', ['Pas na duizend jaar.', 'De islam bleef in Mekka.'], 'Denk aan legers en handelaren.', {scene: 'plaatsen', kies: 'mekka'}, 'Arabische legers veroverden een groot gebied. Daarna werden veel mensen langzaam moslim.'),
    v('Wat is dit?', 'een blad uit een Koran', ['een Romeinse wet', 'een Egyptische belastinglijst'], 'Het is Arabisch schrift op perkament.', foto('koran'), 'Dit blad is meer dan duizend jaar oud. Het is met de hand geschreven.'),
    v('Wat is polytheïsme?', 'geloven in meer goden', ['geloven in één God', 'niet geloven'], 'Poly betekent: veel.', foto('lopers'), 'Egyptenaren, Grieken en Romeinen hadden veel goden.', H)],
  vo: [
    orde('Zet in de goede volgorde: van jager tot stad.', ['mensen jagen en verzamelen', 'mensen zaaien hun eigen graan', 'dorpen groeien', 'er komen steden met schrift'], 'Zonder eten kun je geen stad hebben.', land(-9500), 'Eerst voedsel, dan dorpen, dan steden.'),
    orde('Zet in de goede volgorde.', ['hunebedden in Drenthe', 'de piramide van Cheops', 'democratie in Athene', 'keizer Augustus'], 'De hunebedden zijn ouder dan je denkt.', foto('masker'), 'Rond 3400, 2560, 500 en 27 v.Chr.'),
    orde('Hoe groeide Rome?', ['stadstaat aan de Tiber', 'baas in Italië', 'Karthago verslagen', 'Gallië veroverd', 'Rijn als grens'], 'Rome groeide van binnen naar buiten.', rome(-500), 'Van een kleine stad naar een rijk rond de hele Middellandse Zee.', {toon: {jaar: 117}}),
    orde('Een jaar langs de Nijl. Begin in juli.', ['de Nijl stroomt over', 'het water zakt en laat slib achter', 'boeren zaaien', 'het graan is rijp', 'schrijvers tellen de oogst'], 'Zaaien kan pas als het water weg is.', {scene: 'nijl', maand: 7, vloed: 'goed'}, 'Het hele jaar draaide om de rivier.'),
    orde('Het christendom in het Romeinse Rijk.', ['Jezus trekt rond en vertelt over God', 'christenen worden soms vervolgd', 'Constantijn staat het geloof toe', 'het wordt staatsgodsdienst'], 'Van klein en verboden naar groot en verplicht.', foto('goudglas'), 'Rond 30, daarna tot 313, en 380.'),
    orde('Zet de drie godsdiensten en hun tijd op volgorde.', ['jodendom', 'christendom', 'islam'], 'Jezus was joods. Mohammed leefde rond 600.', {scene: 'geloof', vraag: 'begin', om: [0, 0, 0]}, 'Vóór 500 v.Chr., eerste eeuw na Christus, en rond 610.', {toon: {om: [1, 1, 1]}}),
    orde('Bestuur in Rome.', ['een koning', 'consuls en senaat', 'een keizer', 'twee rijken: west en oost'], 'De koning werd weggejaagd.', {scene: 'bestuur', n: 0}, 'Koninkrijk, republiek (509 v.Chr.), keizerrijk (27 v.Chr.), splitsing (395).', {...H, toon: {n: 3}})]
};

export const LEVELS = [
  {id: 'jb', titel: 'Jagers en boeren', ex: 'waarom bleef een boer thuis?', desc: 'Sorteer kaartjes en leg uit wat de landbouw veranderde.'},
  {id: 'eg', titel: 'Egypte en de eerste steden', ex: 'slib, farao, schrift', desc: 'Volg de Nijl, de oogst en het schrift.'},
  {id: 'gr', titel: 'De Grieken', ex: 'wie mocht stemmen?', desc: 'Bepaal wie er in Athene mocht meebeslissen.'},
  {id: 'ro', titel: 'De Romeinen', ex: 'limes, keizer, badhuis', desc: 'Van stadstaat tot wereldrijk, ook bij ons.'},
  {id: 'gl', titel: 'Drie godsdiensten', ex: 'synagoge, kerk, moskee', desc: 'Vergelijk jodendom, christendom en islam.'},
  {id: 'ka', titel: 'Op de kaart', ex: 'waar lag Karthago?', desc: 'Klik de goede plek aan.'},
  {id: 'vo', titel: 'Wat kwam eerst?', ex: 'hunebed of piramide?', desc: 'Zet gebeurtenissen in de goede volgorde.'},
  {id: 'st', titel: 'Klopt de stelling?', ex: 'was Athene een echte democratie?', desc: 'Zoek wat een stelling steunt en wat haar tegenspreekt.', min: 'hv'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const TAG = {jb: 'jagers en boeren', eg: 'Egypte en steden', gr: 'Grieken', ro: 'Romeinen', gl: 'godsdiensten', vo: 'volgorde'};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  if (level === 'ka') return vraagKaart(niv, r);
  if (level === 'st') return vraagStelling(niv, r);
  const S = (SORTEER[level] || []).filter(x => !x[5] || vanaf(niv, x[5]));
  return S.length && r() < .25 ? vraagSorteer(kies(S, r), r) : uitRijen(TAG[level], RIJEN[level], r, magOp(niv));
}
