/* Middeleeuwen – voorwerpen en mensen in de platen. Geen DOM. Een deel komt uit De tien tijdvakken.
   Elk ding: naam, b en h = maat van het klikvlak, tekst, s = tekening met (0, 0) midden onder. */
import {DING as OUD} from '../tijdvakken/dingen.js';
const I = '#16233b', HUID = '#f0c9a4', HOUT = '#a8733f', STEEN = '#cfc8bb', WIT = '#fff', GOUD = '#ffd24d', ROOD = '#b3432f', BLAUW = '#2f6db0', GROEN = '#5c8f4e', GRIJS = '#8b95a5', DAK = '#8a4826', GRAAN = '#e3b94f';
const p = (d, k = 'none', b = 1.6, r = I) => `<path d="${d}" fill="${k}" stroke="${r}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"/>`;
const c = (x, y, r, k = WIT, b = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="${I}" stroke-width="${b}"/>`;
const r = (x, y, b, h, k = WIT, d = 1.6) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${k}" stroke="${I}" stroke-width="${d}"/>`;
const rij = (n, f) => Array.from({length: n}, (_, i) => f(i)).join('');
const mens = (k, extra = '') => p('M-5 -20L-6 0M5 -20L6 0', 'none', 5, '#4a4036') + p('M-10 -18Q-11 -42 0 -42T10 -18Z', k) + p('M-9 -37L-15 -22M9 -37L15 -22', 'none', 4, k) + c(0, -50, 7.5, HUID) + extra;
const rok = (k, extra = '') => p('M-14 0Q-12 -44 0 -44T14 0Z', k, 2) + c(0, -50, 7.5, HUID) + extra;
const D = (naam, b, h, tekst, s) => ({naam, b, h, tekst, s}), neem = (k, tekst, naam) => ({...OUD[k], ...(naam ? {naam} : {}), tekst});

export const DING = {
  /* het domein */
  kasteel: D('kasteel van de heer', 104, 96, 'Hier woont de heer met zijn gezin en zijn soldaten. Bij gevaar mogen de boeren binnen de muren schuilen.',
    p('M-52 0Q-34 -16 0 -16T52 0Z', GROEN, 2) + r(-34, -46, 68, 34, STEEN, 2) + rij(7, i => r(-34 + 10 * i, -51, 6, 6, STEEN, 1.3)) + [-40, 26].map(x => r(x, -66, 15, 54, STEEN, 2) + p(`M${x - 3} -66L${x + 7.5} -86L${x + 18} -66Z`, DAK, 2)).join('') + p('M-8 -12V-26Q-8 -35 0 -35T8 -26V-12Z', '#5a3a20') + p('M33.5 -86V-95L46 -91L33.5 -88', ROOD, 1.4)),
  kerk: D('dorpskerk', 66, 78, 'Iedereen gaat naar de kerk. Boeren geven een tiende deel van hun oogst aan de kerk: de tiende.',
    r(-8, -26, 36, 26, STEEN, 2) + p('M-10 -26L-4 -42H26L32 -26Z', DAK, 2) + r(-28, -46, 20, 46, STEEN, 2) + p('M-31 -46L-18 -66L-5 -46Z', DAK, 2) + p('M-18 -66V-76M-22 -72H-14', 'none', 2) + rij(2, i => p(`M${2 + 13 * i} -8V-17q3.5 -5 7 0V-8Z`, '#bcd9ee', 1.3)) + p('M-22 0V-10q4 -6 8 0V0Z', '#5a3a20')),
  klooster: neem('klooster', 'Monniken bidden, werken op het land en schrijven boeken over. Ze zorgen ook voor zieken en reizigers.'),
  bos: D('bos', 78, 56, 'Het bos is van de heer. Boeren mogen er hout zoeken en varkens laten lopen. Jagen op herten mag alleen de heer.',
    [[-26, -26, 15], [22, -24, 15], [0, -34, 18]].map(([x, y, s]) => p(`M${x} 0V${y}`, 'none', 5, '#7a5a35') + c(x, y, s, '#6f9a58')).join('')),
  vroonland: D('land van de heer', 208, 54, 'De oogst van dit land is voor de heer. De horige boeren moeten het bewerken, een paar dagen per week. Dat werk heet herendienst.',
    p('M-100 0L-92 -48H92L100 0Z', '#f1d58a', 2) + rij(3, j => rij(13, i => p(`M${-86 + 14 * i + 2 * j} ${-6 - 14 * j}v-7`, 'none', 2, '#a8842c') + p(`M${-86 + 14 * i + 2 * j} ${-19 - 14 * j}q-3 4 0 7q3 -3 0 -7Z`, GRAAN, 1)))),
  strook: D('land van de boeren', 208, 54, 'Elke boer heeft een paar smalle stroken. Daarvan leeft zijn gezin. Hij betaalt ervoor met een deel van zijn oogst.',
    rij(6, i => p(`M${-100 + 33.4 * i} 0L${-92 + 30.8 * i} -48H${-61.4 + 30.8 * i}L${-66.6 + 33.4 * i} 0Z`, ['#cfe0a8', '#e8cf95', '#b9a07c'][i % 3], 1.8)) + rij(6, i => i % 3 === 2 ? '' : rij(3, j => p(`M${-82 + 32 * i} ${-8 - 14 * j}h8`, 'none', 2, '#7f9a66')))),
  hut: D('huis van een boer', 80, 52, 'Een huis van hout en leem met een dak van stro. Er is één ruimte met een vuur in het midden. Er is geen schoorsteen.',
    r(-32, -20, 64, 20, '#d8bd8d', 2) + p('M-39 -18L-24 -46H24L39 -18Z', '#c9a24e', 2) + p('M-26 -22L-18 -44M-8 -22L-6 -44M10 -22L8 -44M27 -22L18 -44', 'none', 1.1, '#8a6a22') + r(-6, -16, 12, 16, '#5a3a20')),
  ploeg: neem('akkerploeg', 'Een horige boer hoort bij het land. Hij mag niet zomaar verhuizen of trouwen. In ruil krijgt hij grond en bescherming.', 'horige boer met ploeg'),
  molen: neem('standerdmolen', 'De molen is van de heer. Boeren moeten hun graan hier laten malen en betalen met een deel van het meel.', 'molen van de heer'),
  ridder: neem('ridder', 'Een ridder vecht te paard voor zijn heer. Een paard en een harnas zijn heel duur. Daarom krijgt hij land te leen.'),
  /* de stad */
  haven: neem('kogge', 'Bij een rivier kunnen schepen aanleggen. Daar komen kooplieden met zout, vis, graan en laken.', 'haven met een koggeschip'),
  markt: neem('marktkraam', 'Boeren en handwerkslieden verkopen op de markt. Kopers betalen vaak met geld. De heer krijgt belasting.', 'markt'),
  recht: D('stadsrechten', 62, 66, 'In een oorkonde staat wat de stad mag. De stad krijgt eigen rechters en mag zelf regels maken. De burgers betalen de heer ervoor.',
    p('M-24 -14Q-28 -36 -24 -60H24Q28 -36 24 -14Z', '#f6ead0', 2) + rij(5, i => p(`M-16 ${-52 + 7 * i}H${i === 4 ? 2 : 16}`, 'none', 1.5)) + p('M-4 -14V-6M6 -14V-6', 'none', 2, ROOD) + c(1, -7, 8, ROOD, 2) + p('M-2 -7H4M1 -10V-4', 'none', 1.4, WIT)),
  muur: neem('stadspoort', 'Een stad met stadsrechten mag een muur bouwen. ’s Avonds gaat de poort dicht. De muur is ook een teken: hier gelden andere regels.', 'stadsmuur met poort'),
  gilde: neem('gildemeester', 'Mensen met hetzelfde beroep zitten in één gilde. Het gilde let op de kwaliteit en helpt zieke leden. Wie geen lid is, mag het vak niet uitoefenen.', 'meester van een gilde'),
  raadhuis: neem('stadhuis', 'Rijke burgers besturen de stad: de schout, de schepenen en de raad. Arme mensen en vrouwen mogen niet meebeslissen.', 'raadhuis'),
  grotekerk: neem('gotisch', 'Een rijke stad laat zien wat ze kan. De bouw van zo’n hoge kerk duurt vaak honderd jaar of langer.', 'grote kerk'),
  gasthuis: D('gasthuis', 78, 62, 'Hier krijgen zieken, armen en reizigers een bed. Vaak zorgen nonnen of andere gelovige vrouwen voor hen.',
    r(-34, -30, 68, 30, '#e2cfa6', 2) + p('M-38 -30L-26 -52H26L38 -30Z', DAK, 2) + p('M0 -52V-60M-4 -57H4', 'none', 2) + rij(4, i => p(`M${-28 + 16 * i} -10V-20q4 -6 8 0V-10Z`, '#bcd9ee', 1.3)) + r(-5, -14, 10, 14, '#5a3a20')),
  /* mensen */
  koning: D('koning', 40, 74, 'De koning heeft het meeste land. Hij kan het niet alleen besturen.', rok(ROOD, p('M-9 -56V-68L-4 -61L0 -70L4 -61L9 -68V-56Z', GOUD) + p('M-6 -42L0 -30L6 -42', WIT, 1.4) + p('M10 -36L19 -26V-58', 'none', 3, GOUD))),
  graaf: D('graaf', 40, 64, 'Een graaf bestuurt een gebied voor de koning.', mens(BLAUW, p('M-9 -53Q-9 -62 0 -62T9 -53Z', BLAUW) + p('M9 -60Q16 -70 19 -63', 'none', 2, ROOD))),
  ridderman: D('ridder', 40, 72, 'Een ridder hoort bij de adel. Hij vecht voor zijn heer.', p('M21 0V-68', 'none', 2.5, HOUT) + mens(GRIJS, p('M-8.5 -50V-59Q0 -65 8.5 -59V-50Z', GRIJS) + p('M-6 -52H6', 'none', 2)) + p('M-22 -36H-6V-24Q-6 -14 -14 -10Q-22 -14 -22 -24Z', ROOD) + p('M-14 -36V-11M-22 -26H-6', 'none', 2, WIT)),
  edelvrouw: D('edelvrouw', 40, 74, 'Een edelvrouw bestuurt het kasteel als haar man op reis of in de oorlog is.', rok('#7d5a86', p('M-9 -54L0 -73L9 -54Z', GOUD) + p('M0 -73Q17 -62 14 -42', 'none', 2, '#7d5a86'))),
  bisschop: D('bisschop', 44, 76, 'Een bisschop is de baas over de priesters in zijn gebied. Vaak heeft hij ook veel land.', rok(WIT, p('M-9 -55Q-8 -68 0 -75Q8 -68 9 -55Z', WIT) + p('M0 -74V-55M-5 -44V-6M5 -44V-6', 'none', 2, GOUD) + p('M19 0V-58Q19 -69 11 -66Q7 -60 14 -58', 'none', 2.5, HOUT))),
  monnik: neem('monnik', 'Een monnik leeft in een klooster. Hij bidt, werkt en schrijft boeken over.', 'monnik'),
  non: D('non', 36, 64, 'Een non leeft in een klooster voor vrouwen. Een abdis is daar de baas.', rok('#3a3f4c', p('M-11 -40Q-13 -61 0 -61T11 -40L6 -44Q9 -56 0 -56T-6 -44Z', '#3a3f4c') + p('M-6 -43Q0 -38 6 -43', WIT, 1.4))),
  boer: D('boer', 44, 64, 'Bijna iedereen is boer. Boeren zorgen voor het eten van alle anderen.', p('M20 0V-58M14 -58H26M14 -58V-66M20 -58V-66M26 -58V-66', 'none', 2.2, HOUT) + mens('#a88a55', p('M-13 -53Q0 -57 13 -53Q6 -64 0 -64T-13 -53Z', '#d8b45c'))),
  boerin: D('boerin', 40, 62, 'Boerinnen werken op het land, zorgen voor de dieren en maken kleren.', rok('#8fa37a', p('M-9 -48Q-10 -60 0 -60T9 -48Q0 -56 -9 -48Z', WIT) + p('M-7 -34H7V-12H-7Z', WIT, 1.4) + r(9, -24, 13, 10, '#c79a62'))),
  smid: D('smid', 44, 64, 'Een smid maakt gereedschap, hoefijzers en wapens.', mens('#6f5a48', p('M-8 -32H8V-12H-8Z', '#c79a62') + p('M14 -22L20 -44', 'none', 3, HOUT) + r(13, -52, 15, 9, GRIJS))),
  koopman: D('koopman', 44, 64, 'Een koopman kan heel rijk worden. Toch hoort hij niet bij de adel.', mens('#2f6d62', p('M-11 -54H11L7 -63H-7Z', '#2f6d62') + p('M12 -24q-6 10 3 12q11 -1 5 -12Z', '#c79a62') + p('M-8 -36H8', 'none', 2, GOUD)))
};
/** Platen: [ding, x, y, schaal]. */
export const DOMEIN = [['kasteel', 66, 140], ['kerk', 172, 146], ['bos', 268, 142], ['klooster', 402, 148], ['vroonland', 120, 218], ['strook', 360, 218], ['hut', 58, 306], ['ploeg', 178, 310], ['molen', 302, 312], ['ridder', 410, 312]];
export const STAD = [['muur', 66, 152], ['grotekerk', 172, 150], ['raadhuis', 288, 150], ['recht', 412, 146], ['haven', 340, 231], ['markt', 72, 310], ['gilde', 192, 310], ['gasthuis', 400, 308]];
/** Dezelfde stad in de bouwstand: kleiner, met de kaartjes eronder. */
export const BOUWPLEK = {muur: [62, 104], grotekerk: [170, 104], raadhuis: [280, 104], recht: [420, 104], haven: [330, 156], markt: [80, 218], gilde: [200, 218], gasthuis: [400, 218]};
