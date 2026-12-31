/* Ontdekkers, Opstand en Republiek – feiten, spelregels en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-opstand.test.mjs. */
import {kies, hussel, keuze} from '../../gedeeld/vraagbouw.js';
import {uitRijen, v} from '../labbouw.js';
import {FOTO} from './fotos.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {kloptStap} from '../../gedeeld/vraagbouw.js';
export const komma = x => String(x);
export const NIVEAUS = [
  {id: 'vmbo', naam: 'vmbo'},
  {id: 'hv', naam: 'havo/vwo', extra: 'renaissance en humanisme, de Republiek naast Frankrijk, en een stelling beoordelen met bronnen'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- 1 reizen: route in stukken [lengte, breedte]; stop: [stuk, punt, plaats, jaar, tekst] ---------- */
export const REIS = {
  columbus: {naam: 'Columbus, 1492', wie: 'Christoffel Columbus', doel: 'over het westen naar Azië', route: [[[-7, 37.2], [-10, 34], [-17, 28], [-30, 27.5], [-50, 26.5], [-74.5, 24], [-76, 21]]], stop: [
    [0, 0, 'Palos', 'augustus 1492', 'Drie schepen vertrekken uit Spanje. Columbus wil naar Azië, maar vaart naar het westen.'],
    [0, 2, 'Canarische Eilanden', 'september 1492', 'De laatste stop. Daarna komt er alleen nog zee. Niemand aan boord weet hoe breed die is.'],
    [0, 5, 'Bahama’s', '12 oktober 1492', 'Na vijf weken is er land. Columbus denkt dat hij bij Azië is. Hij noemt de bewoners ‘indianen’. Zelf heten zij Taíno.'],
    [0, 6, 'Cuba', 'eind oktober 1492', 'Columbus zoekt goud en de keizer van China. Hij vindt ze niet. Hij neemt Taíno onder dwang mee naar Spanje.']]},
  gama: {naam: 'Vasco da Gama, 1497–1498', wie: 'Vasco da Gama', doel: 'om Afrika heen naar India', route: [[[-9.1, 38.7], [-18, 28], [-24, 15], [-20, 0], [-25, -18], [-10, -31], [18, -34.5], [30, -33], [40, -17], [42, -5], [40.1, -3.2], [55, 4], [75.8, 11.2]]], stop: [
    [0, 0, 'Lissabon', 'juli 1497', 'Vier schepen vertrekken uit Portugal. Ze willen peper kopen in India, zonder dure tussenhandel.'],
    [0, 6, 'Kaap de Goede Hoop', 'november 1497', 'De schepen varen om het zuiden van Afrika. Bartolomeu Dias was hier in 1488 al geweest.'],
    [0, 10, 'Malindi', 'april 1498', 'Hier gaat een ervaren stuurman mee. Hij kent de weg en de wind. Zeelui uit Afrika, Arabië en India varen hier al eeuwen.'],
    [0, 12, 'Calicut', 'mei 1498', 'De zeeweg naar India is gevonden. De handelaren daar vinden de Portugese spullen maar armoedig.']]},
  magellaan: {naam: 'Magellaan en Elcano, 1519–1522', wie: 'Magellaan en Elcano', doel: 'om Amerika heen naar Azië', route: [[[-6.3, 36.8], [-17, 27], [-25, 5], [-38, -12], [-43, -23], [-60, -40], [-68, -52.5], [-76, -50], [-90, -30], [-104.5, -18]], [[154, 12], [145, 13], [124, 10.3], [127, 1], [122, -9], [100, -20], [60, -36], [18, -37], [-5, -10], [-24, 15], [-15, 32], [-6.3, 36.8]]], stop: [
    [0, 0, 'Sanlúcar', 'september 1519', 'Vijf schepen vertrekken uit Spanje met ongeveer 240 mannen.'],
    [0, 6, 'Straat Magellaan', 'oktober 1520', 'In het zuiden van Amerika vindt Magellaan een doorgang. Daarna komt een oceaan die veel groter is dan hij dacht.'],
    [1, 2, 'Filipijnen', 'april 1521', 'Magellaan bemoeit zich met een strijd tussen eilanden. De mannen van leider Lapulapu doden hem.'],
    [1, 11, 'terug in Spanje', 'september 1522', 'Eén schip komt terug, met Elcano als kapitein en achttien mannen. Zij voeren als eersten de hele wereld rond.']]},
  barentsz: {naam: 'Willem Barentsz, 1596–1597', wie: 'Willem Barentsz', doel: 'om het noorden naar Azië', route: [[[4.8, 53], [3, 58], [8, 66], [19, 74.4], [12, 79], [22, 75], [45, 76], [62, 77], [68.5, 76.2]]], stop: [
    [0, 0, 'Texel', 'mei 1596', 'Twee schepen zoeken een nieuwe weg naar Azië. Om Afrika heen zijn de Portugezen de baas.'],
    [0, 3, 'Bereneiland', 'juni 1596', 'De mannen vechten met een ijsbeer. Daarna zien ze ook Spitsbergen.'],
    [0, 8, 'Nova Zembla', 'winter 1596–1597', 'Het schip vriest vast in het ijs. De mannen bouwen een huis van hout: het Behouden Huys. Barentsz sterft op de terugweg.']]},
  houtman: {naam: 'De Houtman, 1595–1597', wie: 'Cornelis de Houtman', doel: 'om Afrika heen naar Java', route: [[[4.8, 53], [-6, 48], [-20, 28], [-26, 5], [-30, -18], [-10, -33], [20, -36.5], [45, -26], [48, -16], [75, -14], [103, -8], [106.1, -6]]], stop: [
    [0, 0, 'Texel', 'april 1595', 'Amsterdamse kooplieden betalen vier schepen. Ze willen zelf peper halen in Azië.'],
    [0, 7, 'Madagaskar', 'eind 1595', 'Veel mannen zijn ziek door slecht eten. Er sterven zoveel mensen dat een baai ‘het Hollandse kerkhof’ gaat heten.'],
    [0, 11, 'Bantam', 'juni 1596', 'De eerste Nederlandse vloot komt aan op Java. De Houtman maakt ruzie en gebruikt geweld. Er is weinig winst, maar de weg is nu bekend.']]}
};
const lang = r => r.slice(1).map((q, i) => Math.hypot(q[0] - r[i][0], q[1] - r[i][1]));
export function langs(id) {   // per punt hoe ver op de route, van 0 tot 100
  let s = 0; const P = REIS[id].route.map(r => { const l = lang(r); return r.map((_, i) => i ? (s += l[i - 1]) : s); }), T = s; return P.map(r => r.map(x => 100 * x / T));
}
export const stops = id => { const P = langs(id); return REIS[id].stop.map(([s, i, plaats, jaar, tekst]) => ({bij: P[s][i], punt: REIS[id].route[s][i], plaats, jaar, tekst})); };
export function plekOp(id, d) { const P = langs(id); for (let s = 0; s < P.length; s++) for (let i = 1; i < P[s].length; i++) if (d <= P[s][i] + 1e-9) { const u = Math.max(0, (d - P[s][i - 1]) / (P[s][i] - P[s][i - 1])), [a, b] = [REIS[id].route[s][i - 1], REIS[id].route[s][i]]; return {s, i, punt: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]}; } const s = P.length - 1; return {s, i: P[s].length - 1, punt: REIS[id].route[s].at(-1)}; }
/** Losse plekken voor de klikvragen. */
export const PLEK = {bahamas: ['Bahama’s', -74.5, 24], kaap: ['Kaap de Goede Hoop', 18, -34.5], calicut: ['Calicut in India', 75.8, 11.2], zembla: ['Nova Zembla', 66, 76], bantam: ['Bantam op Java', 106.1, -6], straat: ['Straat Magellaan', -69, -53]};

/* ---------- 2 hoe ver is Azië? afstanden in km langs de route van Columbus, afgerond ---------- */
export const VER = {perDag: 160, columbus: 4500, amerika: 5800, echt: 20000};
export function haalt(dagen, kaart, amerika) {
  const doel = kaart === 'columbus' ? VER.columbus : amerika ? VER.amerika : VER.echt, km = Math.min(dagen * VER.perDag, doel);
  return {km, doel, lukt: dagen * VER.perDag >= doel, nodig: Math.ceil(doel / VER.perDag)};
}

/* ---------- 3 uitruil: van = 'am' (Amerika) of 'oud' (Europa, Azië en Afrika) ---------- */
export const RUIL = [
  ['aardappel', 'am', 'De aardappel komt uit de Andes. Later werd hij in Europa het belangrijkste eten van arme mensen.'], ['mais', 'am', 'Maïs was het hoofdvoedsel van de Azteken en veel andere volken.'], ['tomaat', 'am', 'De tomaat komt uit Amerika. In de Italiaanse keuken zit hij dus nog niet zo lang.'], ['cacao', 'am', 'De Azteken dronken cacao als bittere drank. In Europa ging er suiker bij.'],
  ['paard', 'oud', 'Spanjaarden brachten paarden mee. De Azteken hadden die dieren nog nooit gezien.'], ['tarwe', 'oud', 'Tarwe kwam uit Europa en Azië. Spanjaarden wilden ook in Amerika brood eten.'], ['suikerriet', 'oud', 'Suikerriet kwam uit Azië. Op plantages in Amerika dwongen eigenaren tot slaaf gemaakte mensen om het te verbouwen.'], ['pokken', 'oud', 'Pokken is een ziekte. Mensen in Amerika hadden er geen weerstand tegen. Miljoenen mensen stierven.']
].map(([id, van, tekst]) => ({id, van, tekst, naam: {mais: 'maïs', pokken: 'pokken (ziekte)'}[id] || id}));

/* ---------- 4 drukpers: een rekenvoorbeeld ---------- */
/** Overschrijven: één boekje per 4 dagen. Drukken: 3 dagen letters zetten, daarna 200 boekjes per dag. */
export const kopie = (hoe, dagen) => hoe === 'hand' ? Math.floor(dagen / 4) : Math.max(0, dagen - 3) * 200;

/* ---------- 5 kerk ---------- */
export const KERK = {
  beeld: ['heiligenbeeld', true, 'Calvinisten vonden: je mag niet bidden bij een beeld. Dat staat in de Bijbel.'], altaar: ['altaar met schilderij', true, 'In een protestantse kerk is er geen altaar. Bij het avondmaal zit je aan een gewone tafel.'],
  muur: ['muurschildering', true, 'De muren werden wit. Een schildering zou je maar afleiden van Gods woord.'], kaars: ['kaarsen voor een heilige', true, 'Protestanten bidden rechtstreeks tot God. Een heilige hoeft daar niet bij te helpen.'], reliek: ['kist met relieken', true, 'Relieken zijn resten van een heilige. Protestanten vonden het vereren daarvan bijgeloof.'],
  preekstoel: ['preekstoel', false, 'Die blijft juist. De preek over de Bijbel is het belangrijkste deel van de dienst.'], bijbel: ['Bijbel', false, 'De Bijbel blijft. Protestanten vinden dat iedereen hem zelf moet kunnen lezen.'], doopvont: ['doopvont', false, 'Dopen doen katholieken en protestanten allebei. Dopen blijft dus.']
};
export const KERKWEG = Object.keys(KERK).filter(k => KERK[k][1]);

/* ---------- 6 jouw stad in 1572: elk punt heeft een beeld, tekst en keuzes; een slot heeft echt: wat er echt gebeurde ---------- */
export const STAD = {
  start: {t: 'Juni 1572', p: 'Jij zit in het stadsbestuur. De Geuzen staan voor de poort. Ze vechten voor Willem van Oranje, tegen de koning. Doe je open?', b: {vlag: 'koning', geuzen: true}, k: [['Poort open voor de Geuzen', 'open'], ['Poort dicht, trouw aan de koning', 'dicht']]},
  open: {t: 'November 1572', p: 'Je stad kiest voor Oranje. De koning is woedend. Zijn leger komt eraan. Het heeft Zutphen al geplunderd. Wat doe je?', b: {vlag: 'oranje', leger: true}, k: [['Overgeven en hopen op genade', 'overgave'], ['De poort dicht en vechten', 'vecht']]},
  overgave: {t: 'De stad geeft zich over', p: 'De soldaten komen toch binnen. Ze plunderen de stad en doden bijna alle inwoners.', b: {vlag: 'koning', brand: true}, echt: 'Dit gebeurde in Naarden, op 1 december 1572. Andere steden schrokken. Zij dachten: overgeven helpt niet, dus we vechten door.'},
  vecht: {t: 'Zeven maanden later', p: 'De muren staan nog, maar het eten is op. Mensen eten honden, katten en gras. Buiten wacht het leger. Wat doe je?', b: {vlag: 'oranje', leger: true, honger: true}, k: [['Overgeven, want de mensen sterven', 'honger'], ['De dijken doorsteken', 'water']]},
  honger: {t: 'De stad geeft het op', p: 'De inwoners betalen veel geld om te blijven leven. De soldaten die de stad verdedigden, worden gedood.', b: {vlag: 'koning', leger: true}, echt: 'Dit gebeurde in Haarlem, in juli 1573. Het beleg kostte het leger van Alva veel tijd en veel mannen.'},
  water: {t: 'Het land loopt onder', p: 'Het leger van de koning staat in het water en trekt weg. De stad is vrij. Maar de boeren zijn hun oogst en hun vee kwijt.', b: {vlag: 'oranje', water: true}, echt: 'Dit gebeurde bij Alkmaar in 1573 en bij Leiden in 1574. In Leiden waren toen al duizenden mensen gestorven door honger en ziekte.'},
  dicht: {t: 'Een jaar later', p: 'De Geuzen laten geen schepen meer door. Er komt bijna geen handel meer in je haven. Bijna alle steden om je heen zijn overgestapt. Wat doe je?', b: {vlag: 'koning', blokkade: true}, k: [['Trouw blijven aan de koning', 'trouw'], ['Alsnog overstappen naar Oranje', 'wissel']]},
  trouw: {t: 'De stad houdt vol', p: 'Je blijft katholiek en trouw. Maar de handel gaat naar andere steden en je stad wordt armer.', b: {vlag: 'koning', blokkade: true}, echt: 'Amsterdam hield dit zes jaar vol, van 1572 tot 1578.'},
  wissel: {t: 'De stad stapt over', p: 'Het katholieke bestuur moet weg. Protestanten nemen de macht en de kerken over. De handel komt terug.', b: {vlag: 'oranje', handel: true}, echt: 'Dit gebeurde in Amsterdam op 26 mei 1578. De oude bestuurders werden met een boot de stad uit gezet. Dat heet de Alteratie. Er vielen geen doden.'}
};

/* ---------- 7 Leidens ontzet: vijf stukken land met vier dijken ertussen ---------- */
export const DIJK = [['Landscheiding', '10 september'], ['Groeneweg', '12 september'], ['Zegwaardseweg', '20 september'], ['Kerkweg', '1 oktober']];
export const NODIG = 60, PEIL = [95, 75, 65, 40, 35];   // cm water; vereenvoudigd: het land bij Leiden ligt hoger
export function ontzet(open, storm) { let n = 0; while (n < 4 && open[n]) n++; const water = PEIL.map((p, i) => i <= n ? p + (storm ? 35 : 0) : 0); let schip = 0; while (schip < 4 && water[schip + 1] >= NODIG) schip++; return {water, schip, gelukt: schip === 4, dicht: n}; }

/* ---------- 8 steden: in welke jaren aan de kant van de Opstand [van, tot] ---------- */
export const STEDEN = {
  briel: ['Den Briel', 4.17, 51.9, [[1572, 9999]], 'Op 1 april 1572 veroverden de Watergeuzen deze stad. Daarna stapten veel andere steden over.', 'l'],
  leiden: ['Leiden', 4.49, 52.16, [[1572, 9999]], 'Spaanse troepen belegerden Leiden. Op 3 oktober 1574 kwam de redding, over het water.', 'l'],
  haarlem: ['Haarlem', 4.64, 52.38, [[1572, 1573], [1577, 9999]], 'Haarlem hield het zeven maanden vol. In juli 1573 gaf de stad zich over door de honger.', 'l'],
  alkmaar: ['Alkmaar', 4.75, 52.63, [[1572, 9999]], 'In 1573 mislukte het beleg van Alkmaar. Daarom zeggen we: bij Alkmaar begint de victorie.', 'l'],
  amsterdam: ['Amsterdam', 4.9, 52.37, [[1578, 9999]], 'Amsterdam bleef lang trouw aan de koning. Pas in 1578 stapte de stad over.', 'b'],
  utrecht: ['Utrecht', 5.12, 52.09, [[1577, 9999]], 'In 1579 sloten gewesten hier de Unie van Utrecht. Ze beloofden elkaar te helpen.', 'r'],
  groningen: ['Groningen', 6.57, 53.22, [[1577, 1580], [1594, 9999]], 'In 1580 koos het bestuur weer voor de koning. In 1594 veroverde prins Maurits de stad.', 'l'],
  deventer: ['Deventer', 6.16, 52.25, [[1578, 1587], [1591, 9999]], 'In 1587 gaf een Engelse bevelhebber de stad aan Spanje. Maurits veroverde haar in 1591 terug.', 'o'],
  nijmegen: ['Nijmegen', 5.86, 51.84, [[1577, 1585], [1591, 9999]], 'Deze stad wisselde meer dan één keer van kant. Vanaf 1591 hoorde zij bij de Republiek.', 'r'],
  breda: ['Breda', 4.78, 51.59, [[1577, 1581], [1590, 1625], [1637, 9999]], 'In 1590 kwamen soldaten binnen in een schip vol turf. In 1625 won Spanje de stad terug, tot 1637.', 'l'],
  denbosch: ['Den Bosch', 5.3, 51.69, [[1577, 1579], [1629, 9999]], 'Prins Frederik Hendrik veroverde Den Bosch in 1629. Het gebied kreeg geen eigen stem in het bestuur.', 'r'],
  antwerpen: ['Antwerpen', 4.4, 51.22, [[1577, 1585]], 'Antwerpen was de rijkste havenstad. In 1585 veroverde Spanje haar. Veel kooplieden vluchtten naar Amsterdam.', 'r'],
  gent: ['Gent', 3.72, 51.05, [[1577, 1584]], 'Ook in het zuiden was er opstand. Gent hoorde bij de Unie van Utrecht, tot Spanje de stad in 1584 innam.', 'l'],
  maastricht: ['Maastricht', 5.69, 50.85, [[1577, 1579], [1632, 9999]], 'In 1579 plunderden Spaanse soldaten de stad. In 1632 veroverde Frederik Hendrik haar.', 'r']
};
export const metOranje = (s, j) => STEDEN[s][3].some(([a, b]) => j >= a && j < b);
export const JAREN = [
  [1566, 'Beeldenstorm', 'Protestanten slaan beelden in kerken kapot. De koning is de baas in alle Nederlanden.'], [1567, 'Alva komt', 'Koning Filips II stuurt de hertog van Alva met een leger. Een nieuwe rechtbank laat ruim duizend mensen doden.'],
  [1568, 'Het begin van de oorlog', 'Willem van Oranje valt binnen met een leger. Zijn mannen winnen bij Heiligerlee, maar daarna verliezen ze.'], [1572, 'Den Briel', 'De Watergeuzen veroveren Den Briel. Veel steden in Holland en Zeeland kiezen voor Oranje.'],
  [1573, 'Belegeringen', 'Haarlem geeft zich over. Alkmaar houdt stand.'], [1574, 'Leidens ontzet', 'De Geuzen varen over het ondergelopen land en bevrijden Leiden.'], [1576, 'Samen tegen de soldaten', 'Spaanse soldaten krijgen geen loon en plunderen Antwerpen. Bijna alle gewesten sluiten vrede met elkaar.'],
  [1579, 'Twee unies', 'In het zuiden kiezen gewesten weer voor de koning. In het noorden sluiten gewesten de Unie van Utrecht.'], [1581, 'Weg met de koning', 'De opstandige gewesten zetten Filips II af, met het Plakkaat van Verlatinghe.'], [1584, 'Willem van Oranje vermoord', 'Balthasar Gerards schiet Willem dood in Delft.'],
  [1585, 'Antwerpen valt', 'Spanje verovert Antwerpen. Veel mensen vluchten naar het noorden.'], [1588, 'De Republiek', 'De gewesten vinden geen nieuwe vorst. Ze gaan zelf besturen: de Republiek.'], [1590, 'Maurits wint steden', 'Prins Maurits verovert veel steden in het oosten en zuiden.'],
  [1609, 'Twaalf jaar rust', 'Tijdens het Twaalfjarig Bestand vechten de Republiek en Spanje niet.'], [1621, 'Weer oorlog', 'Het bestand is voorbij. In 1629 verovert Frederik Hendrik Den Bosch.'], [1648, 'Vrede van Münster', 'Spanje erkent de Republiek als eigen land. De oorlog duurde ongeveer tachtig jaar.']
];
export const bijJaar = j => JAREN.findLast(x => x[0] <= j);

/* ---------- 9 stemmen: [naam, deel van de kosten in procenten, ongeveer rond 1616] ---------- */
export const GEWEST = [['Holland', 58], ['Friesland', 12], ['Zeeland', 9], ['Utrecht', 6], ['Groningen', 6], ['Gelderland', 5], ['Overijssel', 4]];
export const ZAAK = {oorlog: ['Oorlog of vrede', 7], belasting: ['Nieuwe belasting', 7], gewoon: ['Gewone zaak', 4]};
export const besluit = (zaak, voor) => voor.filter(Boolean).length >= ZAAK[zaak][1];

/* ---------- 10 delen in schepen: spelregels, geen echte cijfers ---------- */
export const INLEG = 1000, KANS = .2, WINST = 1.5;
export const vaart = (n, r = Math.random) => Array.from({length: 10}, () => r() >= KANS).map((ok, i) => i < n ? ok : null);
export const opbrengst = S => { const n = S.filter(x => x !== null).length; return Math.round(S.filter(x => x === true).length * INLEG / n * WINST); };

/* ---------- 12 tijdlijn ---------- */
export const TIJD = [[1492, 'Columbus in Amerika'], [1498, 'Da Gama in India'], [1517, 'Luther heeft kritiek'], [1566, 'Beelden-storm'], [1572, 'Geuzen in Den Briel'], [1588, 'begin van de Republiek'], [1602, 'oprichting VOC'], [1648, 'Vrede van Münster']];

/* ---------- opgaven ---------- */
const S = (scene, x = {}) => ({scene, ...x}), foto = f => S('foto', {f}), kaart = jaar => S('kaart', {jaar}), H = {min: 'hv'};
const klikStap = (vraag, goed, namen, hint, toon, foutbij) => ({soort: 'klik', vraag, goed, namen, hint, toon, ...(foutbij ? {foutbij} : {})});
const kiesTwee = (o, r) => Object.values(o).flatMap((rij, i) => hussel(rij, r).slice(0, 2).map(t => [t, i]));

const TREK = {
  bahamas: ['Waar kwam Columbus in 1492 aan?', 'Hij voer vanuit Spanje naar het westen.', 'Columbus kwam aan op de Bahama’s, bij Amerika. Hij dacht zelf dat hij bij Azië was.'],
  kaap: ['Waar vaar je om Afrika heen?', 'Zoek het zuidelijkste stuk van Afrika.', 'Bij Kaap de Goede Hoop varen schepen om Afrika heen.'],
  calicut: ['Waar kwam Vasco da Gama in 1498 aan?', 'Hij zocht de zeeweg naar India.', 'Vasco da Gama kwam aan in Calicut, in India.'],
  zembla: ['Waar moest Willem Barentsz overwinteren?', 'Hij zocht een route door het ijs.', 'Barentsz en zijn mannen overwinterden op Nova Zembla.'],
  bantam: ['Waar kwam de eerste Nederlandse vloot in Azië aan?', 'Het was op het eiland Java.', 'In 1596 kwam Cornelis de Houtman aan in Bantam, op Java.'],
  straat: ['Waar vond Magellaan een doorgang?', 'Hij voer langs Amerika naar het zuiden.', 'In 1520 vond Magellaan een doorgang in het zuiden van Amerika.']
};
function vraagReis(niv, r) {
  const n = r();
  if (n < .4) { const k = kies(Object.keys(TREK), r), [q, h, s] = TREK[k]; return {tag: 'zoek op de kaart', prompt: q, beeld: S('plekken'), samen: s, stappen: [klikStap('Klik de goede plek aan.', k, Object.fromEntries(Object.entries(PLEK).map(([a, b]) => [a, b[0]])), h, {kies: k})]}; }
  if (n < .6) { const it = hussel([...hussel(RUIL.filter(x => x.van === 'am'), r).slice(0, 3), ...hussel(RUIL.filter(x => x.van === 'oud'), r).slice(0, 3)], r); return {tag: 'wat ging er over de oceaan?', prompt: 'Waar kwam dit oorspronkelijk vandaan?', beeld: S('ruil', {leg: {}, open: true}), samen: `Uit Amerika: ${it.filter(x => x.van === 'am').map(x => x.naam).join(', ')}. De rest kwam uit Europa, Azië of Afrika.`,
    stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: ['uit Amerika', 'uit Europa, Azië of Afrika'], items: it.map(x => [x.naam, x.van === 'am' ? 0 : 1]), hint: 'Wat kenden de Azteken al vóór 1492? De rest brachten Europeanen mee.', toon: {leg: Object.fromEntries(it.map(x => [x.id, x.van]))}}]}; }
  return uitRijen('ontdekkingsreizen', RIJEN.reis, r, magOp(niv));
}
const GELOOF = {k: ['de paus is de baas van de kerk', 'beelden van heiligen in de kerk', 'priesters mogen niet trouwen', 'bidden tot heiligen'], p: ['de dominee mag trouwen', 'witte muren en geen beelden', 'de preek is het belangrijkst', 'geen paus'], a: ['geloven in Jezus Christus', 'kinderen dopen', 'bidden tot God', 'lezen uit de Bijbel']};
function vraagGeloof(niv, r) {
  if (r() < .35) { const items = hussel(kiesTwee(GELOOF, r), r); return {tag: 'wat hoort waar?', prompt: 'Katholiek, calvinist of allebei?', beeld: S('kerk', {weg: []}), samen: 'Katholieken en calvinisten zijn allebei christen. Ze verschillen over de paus, de heiligen en de kerkdienst.', stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: ['katholiek', 'calvinist', 'allebei'], items, hint: 'Allebei zijn het christenen. Calvinisten wilden alleen doen wat in de Bijbel staat.', toon: {weg: KERKWEG}}]}; }
  if (r() < .35) { const k = kies(KERKWEG, r), N = Object.fromEntries([k, 'preekstoel', 'bijbel', 'doopvont'].map(x => [x, KERK[x][0]])); return {tag: 'een kerk verandert', prompt: 'Deze kerk wordt protestants. Eén ding moet nog weg.', beeld: S('kerk', {weg: KERKWEG.filter(x => x !== k)}), samen: `Weg: ${KERK[k][0]}. ${KERK[k][2]}`, stappen: [klikStap('Klik aan wat er nog weg moet.', k, N, 'Preken, Bijbel lezen en dopen blijven.', {weg: KERKWEG}, Object.fromEntries(['preekstoel', 'bijbel', 'doopvont'].map(x => [x, KERK[x][2]])))]}; }
  return uitRijen('Reformatie', RIJEN.geloof, r, magOp(niv));
}
const OORZAAK = {o: ['de koning wil alles zelf bepalen', 'protestanten worden vervolgd', 'edelen verliezen hun macht', 'mensen zijn arm en het eten is duur'], a: ['de Beeldenstorm van 1566'], g: ['ruim duizend mensen krijgen de doodstraf', 'Willem van Oranje vlucht naar Duitsland', 'er komt een oorlog tegen de koning', 'duizenden protestanten vluchten']};
const STADVRAAG = [['briel', 1573, 'Welke stad veroverden de Watergeuzen op 1 april 1572?', 'De stad ligt vlak bij zee, onder Den Haag.'], ['leiden', 1574, 'Welke stad werd op 3 oktober 1574 bevrijd?', 'De stad viert het elk jaar met hutspot, haring en wittebrood.'], ['amsterdam', 1575, 'Welke grote Hollandse stad bleef tot 1578 trouw aan de koning?', 'Zoek in Holland het rondje dat nog bij de koning hoort. Het ligt bij de Zuiderzee.'], ['antwerpen', 1586, 'Uit welke havenstad vluchtten na 1585 veel kooplieden naar het noorden?', 'De stad ligt nu in België, dicht bij Zeeland.'], ['utrecht', 1579, 'In welke stad sloten gewesten in 1579 een unie?', 'De unie heet naar de stad, midden in het land.'], ['alkmaar', 1573, 'Bij welke stad ‘begint de victorie’?', 'De stad ligt in het noorden van Holland.']];
function vraagOpstand(niv, r) {
  const n = r();
  if (n < .25) { const [k, j, q, h] = kies(STADVRAAG, r); return {tag: 'zoek op de kaart', prompt: q, beeld: S('kaart', {jaar: j, kaal: true}), samen: `${STEDEN[k][0]}. ${STEDEN[k][4]}`, stappen: [klikStap('Klik de goede stad aan.', k, Object.fromEntries(Object.entries(STEDEN).map(([a, b]) => [a, b[0]])), h, {kies: k, kaal: false})]}; }
  if (n < .45) { const items = hussel([...hussel(OORZAAK.o, r).slice(0, 3).map(t => [t, 0]), [OORZAAK.a[0], 1], ...hussel(OORZAAK.g, r).slice(0, 2).map(t => [t, 2])], r); return {tag: 'oorzaak en gevolg', prompt: 'In 1567 stuurt de koning Alva met een leger. Wat ging eraan vooraf en wat kwam erna?', beeld: foto('hogenberg'), samen: 'De onvrede was er al jaren: dat zijn de oorzaken. De Beeldenstorm was de aanleiding: daarna greep de koning in.', stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: ['oorzaak', 'aanleiding', 'gevolg'], items, hint: 'De aanleiding is de druppel die de emmer laat overlopen. Dat is er maar één.'}]}; }
  return uitRijen('de Opstand', RIJEN.opstand, r, magOp(niv));
}
export const ORDE = [...TIJD.map(([j, t]) => [j, t.replace('Beelden-storm', 'Beeldenstorm')]), [1567, 'Alva komt met een leger'], [1574, 'Leidens ontzet'], [1579, 'Unie van Utrecht'], [1584, 'moord op Willem van Oranje'], [1609, 'begin van het Twaalfjarig Bestand'], [1596, 'overwintering op Nova Zembla']];
function vraagOrde(niv, r) {
  let s; do s = hussel(ORDE, r).slice(0, niv === 'hv' ? 5 : 4).sort((a, b) => a[0] - b[0]); while (s.some((x, i) => i && x[0] - s[i - 1][0] < (niv === 'hv' ? 3 : 6)));
  return {tag: 'volgorde', prompt: 'Zet de gebeurtenissen in de goede volgorde.', beeld: S('strook', {rij: s, geheim: true}), samen: s.map(([j, t]) => `${j}: ${t}`).join('; ') + '.', stappen: [{soort: 'volgorde', vraag: 'Het oudste staat bovenaan.', items: s.map(x => x[1]), hint: 'Eerst de reizen van Columbus, dan de kritiek van Luther, dan de Opstand en dan de Republiek.', boven: 'Bovenaan staat wat het eerst gebeurde.', toon: {geheim: false}}]};
}
const BESTUUR = {r: ['regenten uit de steden beslissen', 'zeven gewesten overleggen', 'er is geen koning'], f: ['de koning beslist alleen', 'de koning zegt dat God hem koos', 'de koning is ook de baas over de gewesten'], a: ['arme mensen beslissen niet mee', 'vrouwen mogen niet meebeslissen', 'het leger kost veel geld']};
function vraagRep(niv, r) {
  if (r() < .25) { const items = hussel(kiesTwee(BESTUUR, r), r); return {tag: 'twee landen', prompt: 'De Republiek en Frankrijk, rond 1670. Wat hoort waar?', beeld: S('stem', {zaak: 'oorlog', voor: [1, 1, 1, 1, 0, 1, 1]}), samen: 'In Frankrijk had koning Lodewijk XIV de macht. In de Republiek overlegden regenten. Gewone mensen beslisten in geen van beide landen mee.', stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: ['Republiek', 'Frankrijk', 'allebei'], items, hint: 'In Frankrijk was Lodewijk XIV koning. De Republiek had geen koning.'}]}; }
  if (r() < .3) { const zaak = kies(Object.keys(ZAAK), r), t = kies([4, 5, 6, 7], r), voor = hussel(GEWEST.map((_, i) => i < t ? 1 : 0), r), ja = besluit(zaak, voor); return {tag: 'stemmen', prompt: `${ZAAK[zaak][0]}: ${t} van de 7 gewesten zijn voor. Gaat het door?`, beeld: S('stem', {zaak, voor, geheim: true}), samen: `${ZAAK[zaak][0]}: ${zaak === 'gewoon' ? 'een meerderheid is genoeg, dus minstens vier' : 'alle zeven gewesten moeten het eens zijn'}. Het gaat ${ja ? 'dus door' : 'dus niet door'}.`,
    stappen: [keuze('Kies het beste antwoord.', ja ? 'Ja, het gaat door.' : 'Nee, het gaat niet door.', [ja ? 'Nee, het gaat niet door.' : 'Ja, het gaat door.', 'Dat bepaalt de stadhouder alleen.'], r, {hint: 'Bij oorlog, vrede en belasting moest iedereen het eens zijn. Bij gewone zaken telde de meerderheid.', toon: {geheim: false}})]}; }
  return uitRijen('de Republiek', RIJEN.republiek, r, magOp(niv));
}
/** Klik in een bron: [foto, vraag, goede plek, hint, daarna: vraag, goed, [fout, fout], hint] */
export const KIJK = [
  ['columbus', 'Waaraan zie je dat de Europeanen het land christelijk willen maken?', 'kruis', 'Zoek een teken van het christendom.', 'De prent is uit 1594. Wat betekent dat?', 'De tekenaar was er in 1492 niet bij.', ['De prent is een foto.', 'Columbus tekende dit zelf.'], 'Hoeveel jaar zit ertussen?'],
  ['columbus', 'Waar zie je mensen die niet blij zijn met de komst van Columbus?', 'vlucht', 'Kijk ver naar achteren.', 'De tekenaar gaf de bewoners Europese vazen in de hand. Wat leer je daarvan?', 'De tekenaar wist weinig van de bewoners.', ['De bewoners kwamen uit Europa.', 'De prent is dus nergens goed voor.'], 'Hij was zelf nooit in Amerika.'],
  ['hogenberg', 'Waar zie je dat er ook gestolen werd?', 'zak', 'Kijk rechts, buiten de kerk.', 'Voor welke vraag is deze prent het meest bruikbaar?', 'Hoe zagen mensen toen de Beeldenstorm?', ['Hoeveel beelden gingen er precies kapot?', 'Wat dacht de koning in Spanje?'], 'De prent is gemaakt vlak na 1566.'],
  ['delen', 'Klik de man aan die het beeld losmaakt.', 'ladder', 'Hij staat hoog.', 'Dit schilderij is van 1630. De Beeldenstorm was in 1566. Wat betekent dat?', 'De schilder heeft de Beeldenstorm niet zelf gezien.', ['De Beeldenstorm is nooit gebeurd.', 'De schilder was erbij als oude man.'], 'Reken uit hoeveel jaar ertussen zit.'],
  ['zielen', 'Waar vissen de dominees in zwarte kleren?', 'protestant', 'Zoek de donkere boot vooraan.', 'Voor wie is de schilder, denk je?', 'Voor de protestanten.', ['Voor de katholieken.', 'Voor de Spaanse koning.'], 'Vergelijk de groene boom links met de kale boom rechts.'],
  ['zielen', 'Klik iets aan waarmee de schilder de katholieken minder mooi laat lijken.', 'kaal', 'Kijk naar de bomen.', 'Is dit schilderij nu waardeloos als bron?', 'Nee, je leert ervan hoe een protestant toen dacht.', ['Ja, want de schilder kiest partij.', 'Ja, want er staan bomen op.'], 'Ook een mening vertelt je iets over die tijd.'],
  ['munster', 'Waar zweren de mannen van de Republiek?', 'vingers', 'Ze steken twee vingers op.', 'Waarom is dit een sterke bron over de vrede?', 'De schilder was er in 1648 zelf in Münster.', ['Het is het grootste schilderij van Nederland.', 'De koning van Spanje schilderde het.'], 'Kijk naar de man helemaal links.'],
  ['vergadering', 'Waaraan zie je dat de Republiek van Spanje had gewonnen?', 'vlaggen', 'Kijk omhoog.', 'Wie zie je niet op de banken zitten?', 'vrouwen en arme mensen', ['rijke mannen', 'mannen met hoeden'], 'Alleen rijke mannen bestuurden het land.'],
  ['burgemeester', 'Wie laat hier zien dat niet iedereen rijk was?', 'arm', 'Zij vraagt om geld.', 'Een rijke man betaalde voor dit schilderij. Wat zegt dat?', 'Hij wilde laten zien hoe goed en rijk hij was.', ['De schilder haatte rijke mensen.', 'De arme vrouw had het besteld.'], 'Wie betaalt, bepaalt vaak mee.'],
  ['batavia', 'Waar zie je de macht van de VOC?', 'kasteel', 'Zoek het lange, lage fort.', 'Het lijkt een vredige markt. Wat laat het schilderij niet zien?', 'dat de VOC hier eerst een stad verwoestte', ['dat het in Java warm is', 'dat er palmbomen groeien'], 'Denk aan het jaar 1619.']
];
function vraagBron(niv, r) {
  const [f, q, g, h, q2, g2, ff, h2] = kies(KIJK, r), F = FOTO[f], N = Object.fromEntries(F.plek.map(p => [p[0], p[3]])), p = F.plek.find(x => x[0] === g);
  return {tag: 'kijk in de bron', prompt: 'Bekijk de bron goed.', beeld: foto(f), samen: `${p[3]}: ${p[4]} ${q2} ${g2[0].toUpperCase() + g2.slice(1).replace(/\.$/, '')}.`, stappen: [klikStap(q, g, N, h, {kies: g}), keuze(q2, g2, ff, r, {hint: h2})]};
}
/** Stelling beoordelen: [stelling, steunt, spreekt tegen, zegt er niets over, oordeel] */
export const STELLING = [
  ['De Opstand ging alleen om geloof.', ['In 1566 slaan protestanten beelden kapot.', 'Een rechtbank veroordeelt mensen om hun geloof.'], ['Ook katholieke edelen zijn boos, omdat zij macht verliezen.', 'Burgers protesteren tegen een nieuwe belasting van Alva.'], ['Columbus vaart in 1492 naar het westen.', 'In 1602 komt er één grote compagnie voor Azië.'], 'Geloof was belangrijk, maar niet de enige reden. Het ging ook om macht en geld. Het woord ‘alleen’ maakt de stelling te sterk.'],
  ['In de Republiek was iedereen vrij in zijn geloof.', ['In de Unie van Utrecht staat dat niemand vervolgd mag worden om zijn geloof.', 'Joden uit Portugal bouwen in Amsterdam een grote synagoge.'], ['Katholieken mogen geen openbare mis vieren. Ze doen dat in een schuilkerk.', 'Wie geen lid is van de gereformeerde kerk, krijgt geen hoge baan bij de overheid.'], ['Holland betaalt meer dan de helft van alle kosten.', 'Spanje verovert Antwerpen in 1585.'], 'Je mocht geloven wat je wilde, maar niet alles laten zien. Voor die tijd was dat veel vrijheid. Gelijke rechten waren het niet.'],
  ['De ontdekkingsreizen maakten Europa rijker.', ['Peper uit India is in Portugal veel meer waard dan de reis kost.', 'Schepen vol zilver uit Amerika komen aan in Spanje.'], ['De Spaanse koning kan zijn schulden een paar keer niet betalen.', 'Door al het zilver worden brood en kleren duurder.'], ['De hoofdstad van de Azteken ligt in een meer.', 'Luther heeft kritiek op de kerk.'], 'Kooplieden en vorsten verdienden veel. Maar de prijzen stegen en oorlogen kostten nog meer. En voor de mensen in Amerika was het een ramp.']
];
function vraagStelling(niv, r) {
  const [q, a, b, c, s] = kies(STELLING, r);
  return {tag: 'stelling', prompt: 'Wat zeggen deze feiten over de stelling?', groot: `‘${q}’`, beeld: foto({0: 'hogenberg', 1: 'zielen', 2: 'columbus'}[STELLING.findIndex(x => x[0] === q)]), samen: s, stappen: [{soort: 'sorteer', vraag: 'Leg elk feit in het goede vak.', bakken: ['steunt de stelling', 'spreekt tegen', 'zegt er niets over'], items: hussel([a, b, c].flatMap((x, i) => x.map(t => [t, i])), r), hint: 'Vraag je bij elk feit af: wordt de stelling hierdoor sterker, zwakker of geen van beide?'},
    keuze('Welk oordeel past het best?', 'Het klopt deels: er is ook iets tegenin te brengen.', ['Het klopt helemaal.', 'Er is niets van waar.'], r, {hint: 'Er liggen feiten in het eerste én in het tweede vak.'})]};
}
export const RIJEN = {
  reis: [
    v('Waarom zochten Portugezen een zeeweg naar India?', 'Ze wilden zelf specerijen kopen, zonder tussenhandel.', ['Ze wilden in India gaan wonen.', 'Ze wilden bewijzen dat de aarde rond is.'], 'Peper ging eerst door de handen van veel handelaren.', S('reis', {id: 'gama', d: 100}), 'Elke handelaar onderweg wilde winst maken. Wie zelf peper haalde, verdiende meer.'),
    v('Wat dacht Columbus toen hij in Amerika aankwam?', 'dat hij in Azië was', ['dat hij in Afrika was', 'dat hij een nieuw werelddeel had gevonden'], 'Hij noemde de bewoners ‘indianen’.', S('reis', {id: 'columbus', d: 90}), 'Columbus rekende met een veel te kleine aarde. Hij dacht dat hij bij Azië was.'),
    v('Een leerling schrijft: ‘Columbus ontdekte Amerika.’ Wat is daar op aan te merken?', 'Er woonden al heel lang mensen.', ['Columbus is nooit in Amerika geweest.', 'Amerika bestond nog niet.'], 'Wie stonden er op het strand?', foto('columbus'), 'Voor Europeanen was het nieuw. In Amerika woonden al miljoenen mensen, met eigen steden en rijken.'),
    v('Waardoor stierven de meeste inheemse mensen in Amerika na 1492?', 'door ziekten uit Europa', ['door een grote overstroming', 'door te koude winters'], 'Ze hadden er geen weerstand tegen.', foto('columbus'), 'Ziekten als pokken doodden miljoenen mensen. Ook oorlog en dwangarbeid eisten veel levens.'),
    v('Wat dachten geleerden in 1492 over de vorm van de aarde?', 'De aarde is rond.', ['De aarde is plat.', 'De aarde heeft de vorm van een kegel.'], 'Dat wisten de oude Grieken al.', S('ver', {dagen: 30, kaart: 'columbus'}), 'Dat de aarde rond is, wisten geleerden al heel lang. Columbus vergiste zich in de grootte.'),
    v('Waarom zocht Willem Barentsz een route langs het noorden?', 'De Portugezen waren de baas op de route om Afrika.', ['Hij wilde ijsberen vangen.', 'In het noorden was het warmer.'], 'Welk land kende de andere route al?', S('reis', {id: 'barentsz', d: 100}), 'De Nederlanders zochten een eigen weg naar Azië. Door het ijs lukte dat niet.'),
    v('Hoe versloeg Cortés met een klein leger het rijk van de Azteken?', 'Duizenden inheemse vijanden van de Azteken vochten mee.', ['De Azteken hadden geen leger.', 'De Azteken gaven zich meteen over.'], 'De Azteken hadden andere volken overwonnen. Die waren daar boos over.', S('ruil', {leg: {paard: 'oud', pokken: 'oud'}}), 'De Spanjaarden kregen hulp van volken als de Tlaxcalteken. Ook een uitbraak van pokken maakte de Azteken zwak.', H)
  ],
  geloof: [
    v('Waar had Luther kritiek op?', 'dat de kerk aflaten verkocht', ['dat de kerk te weinig beelden had', 'dat mensen de Bijbel lazen'], 'Je kon met geld minder straf na je dood kopen.', S('druk', {hoe: 'pers', dagen: 6}), 'Een aflaat was een briefje waarmee je straf na de dood kon verkorten. Luther vond dat je dat niet kunt kopen.'),
    v('Waardoor werd Luther zo snel bekend?', 'door de drukpers', ['door de radio', 'door de telegraaf'], 'Die was ongeveer zeventig jaar eerder uitgevonden.', S('kerk', {weg: []}), 'Drukkers maakten in korte tijd duizenden boekjes van zijn teksten.'),
    v('Wat betekent het woord Reformatie?', 'hervorming van de kerk', ['verovering van een stad', 'een reis over zee'], 'Hervormen betekent: verbeteren of veranderen.', S('kerk', {weg: KERKWEG}), 'Luther wilde de kerk verbeteren. Uiteindelijk ontstonden er nieuwe, protestantse kerken.'),
    v('Waarom vernielden mensen in 1566 beelden in kerken?', 'Zij vonden het bidden bij beelden verkeerd.', ['Zij vonden de beelden te klein.', 'De koning had het bevolen.'], 'Het waren vooral calvinisten.', foto('hogenberg'), 'Volgens calvinisten verbiedt de Bijbel het vereren van beelden. Sommigen kwamen ook om te stelen.'),
    v('Hoe reageerde koning Filips II op protestanten?', 'Hij liet hen vervolgen.', ['Hij werd zelf protestant.', 'Hij gaf hun eigen kerken.'], 'Hij was streng katholiek.', kaart(1567), 'Filips II vond dat hij het katholieke geloof moest beschermen.'),
    v('Waar vierden protestanten hun dienst toen dat verboden was?', 'buiten in het veld, bij een hagenpreek', ['in het paleis van de koning', 'in een klooster'], 'Ze gingen de stad uit.', kaart(1566), 'Bij een hagenpreek luisterden soms duizenden mensen in het open veld.'),
    v('Humanisten lazen de Bijbel in de oude talen. Waarom hielp dat de Reformatie?', 'Mensen vergeleken de kerk met de oude tekst.', ['Ze konden daardoor beter zeilen.', 'De Bijbel werd toen verboden.'], 'Denk aan Erasmus.', foto('zielen'), 'Humanisten als Erasmus wilden terug naar de bron. Zo zagen zij verschillen tussen de Bijbel en de gewoonten van de kerk.', H),
    v('Waarom steunden veel Duitse vorsten Luther?', 'Zij kregen zo meer macht over kerk en land.', ['De paus betaalde hen daarvoor.', 'Zij wilden naar Amerika varen.'], 'Wat gebeurde er met het bezit van de kerk?', S('druk', {hoe: 'pers', dagen: 20}), 'Een vorst die protestant werd, kreeg vaak de baas over de kerk en haar bezit. Geloof en macht liepen door elkaar.', H)
  ],
  opstand: [
    v('Wie was de baas over de Nederlanden in 1560?', 'koning Filips II van Spanje', ['Willem van Oranje', 'koning Lodewijk XIV'], 'Hij woonde in Spanje.', kaart(1566), 'Filips II was heer van alle Nederlandse gewesten. Hij bestuurde ze vanuit Spanje.'),
    v('Waarom stuurde de koning de hertog van Alva?', 'om de opstandige mensen te straffen', ['om nieuwe kerken te bouwen', 'om handel te drijven'], 'Het was vlak na de Beeldenstorm.', kaart(1567), 'Alva kwam met een groot leger. Zijn rechtbank kreeg de bijnaam Bloedraad.'),
    v('Waarom was Den Briel belangrijk?', 'Daarna stapten veel steden over naar de Opstand.', ['Daar werd vrede gesloten.', 'Daar woonde de koning.'], 'Kijk hoeveel steden in 1572 van kleur veranderen.', kaart(1572), 'Den Briel was de eerste stad die de Geuzen in handen kregen. Andere steden volgden.'),
    v('Hoe kwamen de Geuzen bij Leiden?', 'Ze staken dijken door en voeren over het land.', ['Ze kwamen met een trein.', 'Ze groeven een tunnel.'], 'Holland ligt laag.', S('leiden', {dijken: [0, 0, 0, 0], storm: false}), 'Door het water en een storm konden platte schepen tot bij Leiden varen.'),
    v('Wat stond er in het Plakkaat van Verlatinghe (1581)?', 'dat Filips II hier geen vorst meer was', ['dat de oorlog voorbij was', 'dat iedereen katholiek moest worden'], 'Verlatinghe betekent: verlaten.', kaart(1581), 'De gewesten schreven: een vorst moet zijn volk beschermen. Doet hij dat niet, dan mag je hem afzetten.'),
    v('Wat gebeurde er in 1648?', 'Spanje erkende de Republiek.', ['Alva kwam naar de Nederlanden.', 'Willem van Oranje werd vermoord.'], 'Denk aan Münster.', kaart(1647), 'Met de Vrede van Münster was de oorlog voorbij. De Republiek was nu ook voor Spanje een eigen land.'),
    v('Hoe heten de opstandelingen die op zee vochten?', 'Watergeuzen', ['Vikingen', 'Regenten'], 'Het woord ‘geus’ komt van het Franse woord voor bedelaar.', kaart(1572), 'Eerst was ‘geuzen’ een scheldwoord. De opstandelingen gebruikten het met trots.'),
    v('Waarom noemen sommige historici de Opstand ook een burgeroorlog?', 'Nederlanders vochten ook tegen elkaar.', ['Er vochten geen soldaten mee.', 'De oorlog was alleen in Spanje.'], 'Sommige steden bleven trouw aan de koning.', kaart(1575), 'Buren, steden en gewesten stonden tegenover elkaar. Lang niet iedereen was tegen de koning.', H)
  ],
  republiek: [
    v('Wat was bijzonder aan de Republiek?', 'Het land had geen koning.', ['Het land had twee koningen.', 'Iedereen mocht stemmen.'], 'De buurlanden hadden een vorst.', foto('vergadering'), 'In de Republiek bestuurden regenten. In de meeste landen besliste een vorst.'),
    v('Wie waren de regenten?', 'rijke burgers die de stad en het land bestuurden', ['soldaten uit Spanje', 'arme boeren'], 'Ze droegen vaak zwarte kleren.', foto('vergadering'), 'Een kleine groep rijke families verdeelde de baantjes. Gewone mensen konden hen niet kiezen.'),
    v('Wat deed de VOC?', 'handel drijven in Azië', ['kerken bouwen in Rome', 'dijken aanleggen in Zeeland'], 'De letters staan voor Verenigde Oost-Indische Compagnie.', S('voc', {n: 5, uit: null}), 'De VOC mocht als enige Nederlandse bedrijf handel drijven in Azië. Ze mocht ook oorlog voeren.'),
    v('Waarom kochten mensen een klein deel in veel schepen?', 'Als één schip verging, raakten ze niet alles kwijt.', ['Kleine delen waren gratis.', 'Dan mochten ze zelf meevaren.'], 'Leg niet al je eieren in één mand.', S('voc', {n: 10, uit: null}), 'Zo spreidden kooplieden het risico. Bij de VOC kocht je een aandeel in het hele bedrijf.'),
    v('Wat deed de VOC in 1621 op de Banda-eilanden?', 'Zij doodde of verdreef bijna alle bewoners.', ['Zij bouwde er scholen voor iedereen.', 'Zij kocht er suiker van plantages.'], 'De VOC wilde als enige nootmuskaat verkopen.', foto('batavia'), 'Onder leiding van Coen vermoordden soldaten duizenden Bandanezen. Daarna werkten er tot slaaf gemaakte mensen op de tuinen.'),
    v('Wat is een schuilkerk?', 'een verborgen kerk achter een gewone gevel', ['een kerk tegen de regen', 'een kerk op een schip'], 'Katholieken mochten geen openbare mis vieren.', foto('zielen'), 'Het bestuur wist het vaak wel. Als je betaalde en niet opviel, mocht het meestal.'),
    v('Hoe kwamen er na 1585 veel kooplieden in Amsterdam?', 'Zij vluchtten uit Antwerpen.', ['Zij kwamen terug uit Amerika.', 'Zij waren soldaten van Alva.'], 'Spanje veroverde in dat jaar een grote havenstad.', kaart(1586), 'De vluchtelingen namen geld, kennis en contacten mee. Dat hielp Amsterdam groeien.'),
    v('Holland betaalde meer dan de helft van alle kosten, maar had één stem. Wat was het gevolg?', 'Holland had in de praktijk toch veel invloed.', ['Holland mocht niet meedoen.', 'De andere gewesten betaalden niets.'], 'Wie betaalt, kan ook dreigen met niet betalen.', S('stem', {zaak: 'belasting', voor: [1, 1, 1, 1, 1, 1, 1]}), 'Officieel telde elke stem even zwaar. Maar zonder het geld van Holland kon er weinig.', H),
    v('Wat betekent absolutisme?', 'De vorst heeft alle macht en deelt die niet.', ['Het volk kiest de vorst.', 'De kerk bestuurt het land.'], 'Lodewijk XIV is het bekendste voorbeeld.', S('stem', {zaak: 'oorlog', voor: [1, 1, 1, 0, 1, 1, 1]}), 'Een absolute vorst zei dat hij zijn macht van God kreeg. In de praktijk had hij ook edelen en ambtenaren nodig.', H)
  ],
  wie: [
    ['Ik krijg al jaren geen loon. Dan pak ik het zelf wel in deze stad.', 'een Spaanse soldaat in 1576', ['een regent in 1650', 'een Taíno in 1492'], 'Wie moest er loon krijgen?', kaart(1576), 'Spaanse soldaten kregen geen loon en plunderden Antwerpen. Daardoor keerden bijna alle gewesten zich tegen hen.'],
    ['Er zijn vreemde schepen gekomen. Zij pakken ons mee en vragen naar goud.', 'een Taíno in 1492', ['een Watergeus in 1572', 'een dominee in 1620'], 'Bij wie kwamen de schepen aan?', foto('columbus'), 'De Taíno woonden op de eilanden waar Columbus aankwam. Hun kant van het verhaal is bijna niet opgeschreven.'],
    ['Alleen de Bijbel telt. De paus kan zich ook vergissen.', 'een volgeling van Luther', ['koning Filips II', 'een katholieke priester'], 'Wie had kritiek op de paus?', S('druk', {hoe: 'pers', dagen: 10}), 'Luther vond de Bijbel belangrijker dan de paus.'],
    ['God heeft mij deze landen gegeven. Ik duld hier maar één geloof.', 'koning Filips II', ['Willem van Oranje', 'een calvinist'], 'Wie was de vorst?', kaart(1567), 'Filips II zag het als zijn plicht om het katholieke geloof te beschermen.'],
    ['Een vorst mag niet de baas spelen over het geweten van mensen.', 'Willem van Oranje', ['de hertog van Alva', 'koning Filips II'], 'Hij wilde dat katholieken en protestanten samen konden leven.', foto('willem'), 'Willem van Oranje vond dat mensen zelf hun geloof moesten kunnen kiezen. Hij was eerst katholiek en werd later calvinist.'],
    ['We zetten er een gewone voordeur voor. Dan ziet niemand dat hier de mis is.', 'een katholiek in de Republiek', ['een dominee in de Republiek', 'een Spaanse soldaat'], 'Wie mocht geen openbare mis vieren?', foto('zielen'), 'Katholieken kwamen bij elkaar in schuilkerken.'],
    ['Zonder Amsterdam kunnen de andere gewesten hun leger niet betalen.', 'een regent uit Holland', ['een boer uit Frankrijk', 'een Azteekse krijger'], 'Welk gewest was het rijkst?', S('stem', {zaak: 'belasting', voor: [0, 1, 1, 1, 1, 1, 1]}), 'Holland betaalde meer dan de helft van alle kosten. Dat gaf veel macht.'],
    ['Wij verkopen onze nootmuskaat aan wie wij willen, ook aan de Engelsen.', 'een handelaar op Banda in 1620', ['een bestuurder van de VOC', 'een koopman uit Antwerpen in 1560'], 'Waar groeit nootmuskaat?', foto('batavia'), 'De VOC eiste dat Bandanezen alleen aan haar verkochten. In 1621 gebruikte zij daarvoor grof geweld.']
  ].map(([q, g, ff, h, b, s]) => v(`Wie zou dit zeggen? ‘${q}’`, g, ff, h, b, s))
};
export const LEVELS = [
  {id: 'reis', titel: 'De wereld over', ex: 'waar kwam Columbus aan?', desc: 'Zoek plekken op de kaart en leg uit wat de reizen betekenden.'},
  {id: 'geloof', titel: 'De kerk valt uiteen', ex: 'katholiek, calvinist of allebei?', desc: 'Sorteer en klik aan wat er in de kerk veranderde.'},
  {id: 'opstand', titel: 'In opstand', ex: 'oorzaak, aanleiding of gevolg?', desc: 'Vind steden op de kaart en zoek uit waarom de oorlog begon.'},
  {id: 'republiek', titel: 'De Republiek', ex: 'zes gewesten zijn voor. Gaat het door?', desc: 'Wie beslist er, en waar komt het geld vandaan?'},
  {id: 'orde', titel: 'Van 1492 tot 1648', ex: 'Luther of de Geuzen: wat was eerst?', desc: 'Zet gebeurtenissen in de goede volgorde.'},
  {id: 'wie', titel: 'Wie zou dit zeggen?', ex: '‘Ik duld hier maar één geloof.’', desc: 'Verzonnen uitspraken. Bij wie passen ze?'},
  {id: 'bron', titel: 'Kijk in de bron', ex: 'voor wie is de schilder?', desc: 'Klik iets aan in een oude prent of een schilderij.'},
  {id: 'stelling', titel: 'Klopt de stelling?', ex: '‘De Opstand ging alleen om geloof.’', desc: 'Weeg feiten af en geef een oordeel.', min: 'hv'},
  {id: 'mix', titel: 'Alles door elkaar', ex: 'van alles wat', desc: 'Vragen uit alle onderdelen.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
export const magOp = niv => q => !q.min || vanaf(niv, q.min);
const MAKERS = {reis: vraagReis, geloof: vraagGeloof, opstand: vraagOpstand, republiek: vraagRep, orde: vraagOrde, bron: vraagBron, stelling: vraagStelling};
export function maakVraag(level, niv, r = Math.random) {
  if (level === 'mix') level = kies(levelsVoor(niv).filter(l => l.id !== 'mix'), r).id;
  return MAKERS[level] ? MAKERS[level](niv, r) : uitRijen('wie zou dit zeggen?', RIJEN[level], r, magOp(niv));
}
