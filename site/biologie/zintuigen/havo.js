/* Zintuigen, havo – een keuze uit de vwo-inhoud, met eenvoudiger woorden waar dat nodig is. */
import { kiesStappen, kiesProeven, kiesVragen, variant } from '../niveaukeuze.js';
import { PROCES } from '../processen.js';
import './beeld.js';
import { SITUATIES as SIT, REEKSEN as RKS } from './inhoud.js';
import { LEVELS as VWO } from './vragen.js';
import { mc, vr } from '../labkern.js';
import { HULP as VH } from './uitleghulp.js';

const minder = { 'vloeistof met veel K⁺': 'vloeistof', 'Ca²⁺-poort': 'poort' };
Object.assign(PROCES, {
  h_haar: variant(PROCES.haar, [[0, 'Een haarcel in rust. Er is af en toe een impuls.'], [3.2, 'De haartjes buigen. Draadjes trekken poorten open.'], [5, 'Geladen deeltjes stromen naar binnen. De cel raakt geprikkeld.'], [7.4, 'Blaasjes geven neurotransmitter af. De zenuw geeft veel impulsen.'], [11.2, 'De haartjes buigen de andere kant op: bijna geen impulsen.']], minder)
});
const P = (id, x = {}) => ({ type: 'proces', id, ...x });
export const REEKSEN = kiesStappen(RKS, [
  { n: 'Van prikkel naar impuls', legUit: ['Oranje en blauw: geladen deeltjes (ionen). Geel: impulsen.', 'Hoe een zenuwcel een impuls doorgeeft, staat in het lab Zenuwcellen en impulsen.'], ids: [['p-adequaat', { sc: P('h_haar') }], ['p-drempel', { sc: P('h_haar', { stap: 4 }) }], 'p-smaak', 'p-adaptatie', ['p-filteren', { p: 'Ook je hersenen laten veel weg. Het tikken van een klok merk je na een tijdje niet meer. Dat is geen adaptatie: het zintuig werkt gewoon door.' }]] },
  { ...RKS.find(r => r.n === 'De huid'), ids: ['hd-lagen', 'hd-receptoren', 'hd-pijn', 'hd-warm', 'hd-koud', 'hd-pigment', 'hd-foto'] },
  { ...RKS.find(r => r.n === 'Evenwicht'), ids: ['e-kanalen', 'e-draaien', 'e-maculae', 'e-samen'] },
  { ...RKS.find(r => r.n === 'Horen'), ids: ['h-weg', 'h-slakkenhuis', 'h-corti', 'h-toonhoogte', 'h-sterkte', 'h-schade'] },
  { ...RKS.find(r => r.n === 'Het oog'), ids: RKS.find(r => r.n === 'Het oog').stappen.map(s => s.id) },
  { n: 'Staafjes, kegeltjes en hersenen', legUit: ['De krommen laten zien hoe gevoelig elk type kegeltje is.', 'Blauw is de linkerhelft van wat je ziet, oranje de rechterhelft.'], ids: ['s-twee', 's-donker', 's-kegeltjes', 's-kleurenblind', 'n-kruising', 'n-diepte', 'n-hersenen'] }
]);
export const SITUATIES = kiesProeven(SIT, ['De huid als zintuig', 'De huid regelt warmte', 'Evenwicht', 'Van geluid naar impuls', 'Toonhoogte en gehoorschade', 'Bouw van oog en oor', 'Kleuren zien', 'Van oog naar hersenen', 'Diepte zien', 'Vind je blinde vlek']);
const L = id => VWO.find(l => l.id === id), lv = (id, nr, gens, x = {}) => ({ ...L(id), nr, ...x, vragen: gens ? kiesVragen(L(id).vragen, gens) : L(id).vragen });
export const LEVELS = [
  { ...lv(1, 1, ['adequaat', 'slag', 'sterker', 'adaptatie', 'pijn-nut'], { desc: 'Adequate prikkel, drempelwaarde en adaptatie' }) },
  lv(9, 2), lv(2, 3), lv(3, 4), lv(4, 5),
  lv(5, 6, ['nacht', 'vita', 'kegel', 'scherm', 'kleurenblind', 'ster'], { desc: 'Zien in het donker en kleuren zien' }),
  { ...lv(6, 7, ['scheidend', 'knip', 'helft', 'stereo', 'uil', 'bedrog']), title: 'Van oog naar hersenen', desc: 'Gezichtsbanen, scherp zien en diepte' },
  { ...lv(7, 8, ['ex-ci', 'ex-elektrode', 'ex-ruimte', 'ex-genezing', 'ex-rood', 'ex-concert']) }, { ...L(8), nr: 9 }
];
/* Niveau 1 krijgt twee vragen in plaats van de vwo-vragen over ionen en second messengers. */
const V = { vraag: true, stil: true };
LEVELS[0].vragen.push(
  vr('zoutje', 'drempelwaarde', 'Een onderzoeker lost steeds iets meer zout op in water. Bij 2 gram per liter proeft de helft van de mensen het zout.', 'Hoe heet deze waarde?', { type: 'foto', id: 'smaak' }, { type: 'foto', id: 'smaak' }, [mc('Kies het begrip', 'de drempelwaarde', [['de adequate prikkel', 'Dat is de soort prikkel. Hier gaat het om de sterkte.'], ['de adaptatie', 'Dan reageert een zintuigcel steeds minder op dezelfde prikkel.']], 'Vanaf deze sterkte merk je de prikkel.')], 'De drempelwaarde is de zwakste prikkel die nog impulsen geeft. Hij verschilt per persoon.'),
  vr('soort-receptor', 'receptoren', 'Een haarcel, een tastreceptor en een spier die uitgerekt wordt, hebben iets gemeen.', 'Op welke soort prikkel reageren deze receptoren?', P('tast', V), P('tast'), [mc('Kies de soort prikkel', 'op vervorming', [['op een stof', 'Dat doen receptoren in je neus en op je tong.'], ['op temperatuur', 'Daar zijn aparte receptoren voor.']], 'Wat gebeurt er met de cel als je erop drukt of eraan trekt?')], 'Buigen, indrukken en rekken zijn vormen van vervorming.'));
export const HULP = { ...VH,
  'p-adequaat': { ...VH['p-adequaat'], snap: `<p><b>Adequaat</b> betekent passend. Elke zintuigcel is een specialist.</p>
<ul><li>Een <b>prikkel</b> is een verandering in je omgeving of in je lichaam: licht, een trilling, een stof, warmte.</li><li>Een <b>zintuigcel</b> zet die prikkel om in een elektrisch signaal.</li><li>Is de prikkel sterk genoeg, dan ontstaan er <b>impulsen</b> in een gevoelszenuwcel.</li></ul>
<p>Voor de hersenen zijn alle impulsen gelijk. Wat je ervaart, hangt af van het gebied waar ze aankomen.</p>`, voorkennis: [{ naar: '../zenuwcellen/index.html', tekst: 'Zenuwcellen en impulsen', waarom: 'Daar zie je hoe een zenuwcel een impuls doorgeeft.' }] },
  'p-smaak': { ...VH['p-smaak'], snap: '<p>Smaakstoffen moeten eerst oplossen in speeksel. Daarna komen ze bij receptoren op de zintuigcellen in een smaakknop. Een receptor past op een bepaalde stof, zoals suiker.</p><p><b>Umami</b> is Japans voor hartig. Het is de smaak van bouillon, oude kaas en sojasaus.</p>' },
  'h-corti': { ...VH['h-corti'], snap: '<p>Het membraan met de haarcellen gaat op en neer. Het dakmembraan erboven blijft bijna op zijn plek. Daardoor buigen de haartjes heen en weer.</p><ol><li>De haartjes buigen.</li><li>De haarcel raakt geprikkeld en geeft neurotransmitter af.</li><li>In de gehoorzenuw ontstaan impulsen.</li></ol>' }
};
