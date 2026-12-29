/* Hulpteksten bij Uitleg van Elektromotoren (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in app.js; de korte
   route voor NaSk toont de eerste zeven. De getallen zijn eigen voorbeelden. Animaties: ../../natuurkunde/hulpbouw.js. */
import { film, beeld, rij, klok, f, letter, INKT, VAK, BLAUW, GRIJS, GEEL, WIT } from '../../natuurkunde/hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, k) => ['pijl', x, y, { dx, dy, ...(k ? { k } : {}) }], R = `stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
/* Doorsnede van een draad: stroom = 1 naar je toe (punt), -1 van je af (kruisje), 0 geen. */
const draad = r => `<circle r="15" fill="#f3c48b" ${R}/>${r.stroom > .5 ? `<circle r="4" fill="${INKT}"/>` : r.stroom < -.5 ? `<path d="M-7 -7L7 7M7 -7L-7 7" ${R}/>` : ''}`;
const pool = (x, t, k) => ['blok', x, 90, { b: 60, h: 90, k, t, m: 20 }], veld = rij(3, i => ['v' + i, ['pijl', 82, 60 + i * 30, { dx: 196, dy: 0, k: '#b9c3d3' }]]);
film('mo-draad', 'Een draad tussen een noordpool en een zuidpool. Zonder stroom hangt hij stil, met stroom springt hij omhoog of omlaag.', 190, { n: pool(45, 'N', VAK), z: pool(315, 'Z', BLAUW), ...veld },
  ['Een draad hangt tussen twee magneten. Er loopt geen stroom. Er gebeurt niets: koper is niet magnetisch.', { d: ['draad', 180, 90, { stroom: 0 }], t: T(180, 176, 'geen stroom') }],
  ['Zet de stroom aan, naar je toe. De draad wordt nu zelf een magneet en springt omhoog.', { d: ['draad', 180, 48, { stroom: 1 }], p: P(212, 74, 0, -40), t: T(180, 176, 'stroom naar je toe') }],
  ['Draai de stroom om. De draad springt nu omlaag.', { d: ['draad', 180, 132, { stroom: -1 }], p: P(212, 106, 0, 40), t: T(180, 176, 'stroom van je af') }], { soorten: { draad } });
const hand = () => `<path d="M-46 -20Q-50 24 -40 30H6L58 26q8 -1 8 -7t-8 -6L10 14L66 9q8 -1 8 -7t-8 -6L10 -1L62 -9q8 -1 7 -7t-8 -6L8 -14L50 -25q7 -3 5 -8t-9 -5L2 -28L-4 -34L-8 -72q-1 -9 -9 -9t-8 9L-26 -34Q-42 -34 -46 -20z" fill="#f3d3b3" ${R}/>`;
film('mo-hand', 'Een rechterhand, gezien op de rug. De vingers wijzen naar rechts, de duim omhoog.', 210, { h: ['hand', 150, 120, {}] },
  ['Je kijkt op de rug van je rechterhand. Leg eerst je vingers goed: ze wijzen van N naar Z. Dat is het veld B.', { a: P(232, 122, 70, 0, '#195baf'), b: T(310, 127, 'B', { m: 20, a: 'start', k: '#195baf' }) }],
  ['Draai je hand om je vingers tot je duim met de stroom I mee wijst.', { a: P(232, 122, 70, 0, '#195baf'), b: T(310, 127, 'B', { m: 20, a: 'start', k: '#195baf' }), c: P(133, 34, 0, -26, '#c2410c'), d: T(152, 26, 'I', { m: 20, a: 'start', k: '#c2410c' }) }],
  ['Duw nu met je handpalm. Die kant gaat de kracht F op. Hier is dat van je af, het scherm in.', { a: P(232, 122, 70, 0, '#195baf'), b: T(310, 127, 'B', { m: 20, a: 'start', k: '#195baf' }), c: P(133, 34, 0, -26, '#c2410c'), d: T(152, 26, 'I', { m: 20, a: 'start', k: '#c2410c' }), e: ['draad', 134, 118, { stroom: -1 }], g: T(134, 186, 'F: van je af', { m: 16 }) }], { soorten: { hand, draad } });
const deur = r => { const h = r.v * klok.s; return `<circle r="66" fill="none" stroke="#b9c3d3" stroke-width="2" stroke-dasharray="4 5"/><g transform="rotate(${f(r.h + h)})"><rect x="-60" y="-4" width="120" height="8" rx="3" fill="#d8b98a" ${R}/>${r.twee ? [1, -1].map(s => `<g transform="rotate(${s > 0 ? 0 : 180})"><circle cx="44" cy="18" r="8" fill="#f3d3b3" ${R}/><path d="M44 46V31m-6 7l6 -7l6 7" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></g>`).join('') : ''}</g><circle r="6" fill="${INKT}"/>`; };
film('mo-deur', 'Een draaideur van boven gezien. Twee mensen duwen elk aan een andere kant, in tegengestelde richting. De deur draait.', 190, {},
  ['Kijk van boven op een draaideur. Hij kan alleen draaien om het midden.', { d: ['deur', 180, 94, { h: 0, v: 0, twee: 0 }] }],
  ['Rechts duwt iemand naar boven, links duwt iemand naar beneden. De krachten zijn tegengesteld.', { d: ['deur', 180, 94, { h: 0, v: 0, twee: 1 }] }],
  ['Toch werken ze samen: beide duwen de deur dezelfde kant om. Zo draaien de twee zijden de spoel.', { d: ['deur', 180, 94, { h: 0, v: -40, twee: 1 }] }], { soorten: { deur } });
/* Crank met twee pedalen; h = stand van pedaal 1 in graden (0 = boven). duw = welk pedaal wordt ingedrukt (0 geen). */
const crank = r => { const h = (r.h + (r.v || 0) * klok.s) * Math.PI / 180, a = [58 * Math.sin(h), -58 * Math.cos(h)], b = [-a[0], -a[1]], w = r.beurt ? (a[0] > 0 ? 1 : 2) : r.duw; const ped = ([x, y], k, aan) => `<rect x="${f(x - 17)}" y="${f(y - 5)}" width="34" height="10" rx="3" fill="${k}" ${R}/>${aan ? `<path d="M${f(x)} ${f(y - 40)}v30m-7 -8l7 8l7 -8" fill="none" stroke="#c2410c" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`; return `<circle r="24" fill="${GRIJS}" ${R}/><path d="M${a.map(f).join(' ')}L${b.map(f).join(' ')}" stroke="${INKT}" stroke-width="7" stroke-linecap="round"/>${ped(a, VAK, Math.round(w) === 1)}${ped(b, BLAUW, Math.round(w) === 2)}`; };
film('mo-trapper', 'Een trapper die recht boven staat. Hard duwen helpt niet, want je duwt naar de as toe.', 220, {},
  ['Staat de trapper opzij, dan draait hij als je erop duwt.', { c: ['crank', 180, 118, { h: 90, duw: 1 }], p: P(262, 150, -14, 30) }],
  ['Staat hij precies boven, dan duw je recht op de as. Hoe hard je ook duwt, hij draait niet.', { c: ['crank', 180, 118, { h: 0, duw: 1 }], t: T(300, 118, 'dood punt') }],
  ['Heb je al vaart, dan rol je er zo overheen. Een draaiende motor doet dat ook.', { c: ['crank', 180, 118, { h: 25, duw: 0 }], p: P(212, 44, 34, 22), t: T(300, 118, 'voorbij') }], { soorten: { crank } });
film('mo-wissel', 'Fietsen: je duwt steeds op de trapper die omlaag gaat. Na een half rondje wissel je van voet.', 220, {},
  ['Je duwt met één voet op de oranje trapper. Die gaat omlaag.', { c: ['crank', 180, 118, { h: 80, duw: 1 }] }],
  ['Is hij beneden, dan heeft doorduwen geen zin. Je wisselt: nu duwt je andere voet op de blauwe trapper.', { c: ['crank', 180, 118, { h: 260, duw: 2 }] }],
  ['Zo wissel je elk half rondje. De commutator doet dat met de stroom, precies op tijd.', { c: ['crank', 180, 118, { h: 0, v: 70, beurt: 1 }] }], { soorten: { crank } });
/** Eigen voorbeeld bij de tegenspanning: 12 V en 2 Ω. */
export const TEGEN = { U: 12, R: 2 }; const st = e => (TEGEN.U - e) / TEGEN.R;
const balk = (e, w) => ({ u: ['staaf', 70, 160, { h: TEGEN.U * 10, b: 54, t: 'spanning', w: `${TEGEN.U} V` }], e: ['staaf', 170, 160, { h: e * 10, b: 54, t: 'tegenspanning', w: `${e} V`, k: BLAUW }], i: ['staaf', 290, 160, { h: st(e) * 18, b: 54, t: 'stroom', w: `${st(e)} A`, k: GEEL }], ...(w ? { w: T(180, 200, w) } : {}) });
film('mo-tegen', 'Drie staven: de spanning blijft 12 volt, de tegenspanning groeit en de stroom krimpt.', 206, { g: ['lijn', 20, 160, { dx: 320, dy: 0, d: 3 }] },
  ['De motor staat stil. Er is nog geen tegenspanning. De stroom is groot: 12 : 2 = 6 A.', balk(0, 'staat stil')],
  ['Hij draait op toeren en wekt 10 V op, de andere kant op. Er blijft 2 V over: 2 : 2 = 1 A.', balk(10, 'draait vrij')],
  ['Nu moet hij zwaar werk doen. Hij zakt in toeren, de tegenspanning daalt en de stroom stijgt: 6 : 2 = 3 A.', balk(6, 'zwaar belast')]);
const een = u => Math.abs(Math.sin(u * 3 * Math.PI)), veel = u => .82 + .05 * Math.abs(Math.sin(u * 18 * Math.PI));
film('mo-roeiers', 'Een grafiek van de draaikracht: bij één spoel met diepe dalen, bij veel spoelen bijna vlak.', 200, {},
  ['Eén spoel is als één roeier. Elke haal geeft een ruk, daartussen gebeurt er niets.', { a: ['grafiek', 40, 160, { b: 280, h: 100, fn: een, tot: 1, ax: 'tijd', ay: 'draaikracht' }] }],
  ['Stap er een hele ploeg in die om de beurt trekt, dan is er altijd iemand bezig. De dalen verdwijnen.', { b: ['grafiek', 40, 160, { b: 280, h: 100, fn: veel, tot: 1, ax: 'tijd', ay: 'draaikracht', k: '#195baf' }] }]);
const ring = r => { const n = 6, stap = r.loopt ? Math.floor(klok.s * 1.2) : 0, u = r.loopt ? Math.min(1, (klok.s * 1.2 - stap) * 1.8) : 1, hoek = (stap - 1 + u) * 60 + 60 * 0; return `${Array.from({ length: n }, (_, i) => { const h = (i * 60 - 90) * Math.PI / 180, aan = r.loopt ? i === stap % n : i === 0; return `<circle cx="${f(74 * Math.cos(h))}" cy="${f(74 * Math.sin(h))}" r="15" fill="${aan ? BLAUW : '#fff'}" ${R}/>${aan ? letter(74 * Math.cos(h), 74 * Math.sin(h) + 5, 'Z') : ''}`; }).join('')}<g transform="rotate(${f(r.loopt ? hoek : 0)})"><path d="M-9 44V-40L0 -52L9 -40V44z" fill="${VAK}" ${R}/>${letter(0, -26, 'N')}</g>`; };
film('mo-wortel', 'Zes spoelen in een kring gaan om de beurt aan. De magneet in het midden draait er steeds achteraan.', 200, {},
  ['In het midden zit een magneet die kan draaien. De spoel bovenaan staat aan en trekt de N aan.', { r: ['ring', 180, 100, { loopt: 0 }] }],
  ['Bijna is de magneet er, dan gaat de volgende spoel aan. Hij blijft erachteraan draaien, als een ezel achter een wortel.', { r: ['ring', 180, 100, { loopt: 1 }] }],
  ['De elektronica kiest welke spoel aangaat. Sneller schakelen betekent sneller draaien.', { r: ['ring', 180, 100, { loopt: 1 }]}], { soorten: { ring } });
const thee = r => { const a = 80 * klok.s * r.v, b = (r.v ? 66 : 0) * klok.s; return `<circle r="80" fill="#fff" ${R}/><circle r="70" fill="#e9c48f"/><g transform="rotate(${f(a)})"><ellipse cy="-52" rx="9" ry="14" fill="${GRIJS}" ${R}/></g><g transform="rotate(${f(b)})"><path d="M0 -34q9 9 0 20q-9 -11 0 -20z" fill="#17703f" ${R}/></g>`; };
film('mo-thee', 'Een kop thee van boven. De lepel gaat rond, een theeblaadje draait mee maar loopt steeds iets achter.', 200, {},
  ['Kijk van boven in een kop thee. Er drijft een blaadje in. De lepel hangt stil.', { t: ['thee', 180, 98, { v: 0 }] }],
  ['Roer met de lepel. De thee gaat draaien en neemt het blaadje mee.', { t: ['thee', 180, 98, { v: 1 }] }],
  ['Het blaadje haalt de lepel nooit in. Dat verschil is de slip. Zou het even snel gaan, dan trok niets het meer mee.', { t: ['thee', 180, 98, { v: 1 }], a: T(14, 24, 'lepel =', { a: 'start', m: 14 }), b: T(14, 42, 'draaiveld', { a: 'start', m: 14 }), c: T(346, 168, 'blaadje', { a: 'end', m: 14 }), e: T(346, 186, '= rotor', { a: 'end', m: 14 }) }], { soorten: { thee } });
film('mo-ster', 'Een wikkeling die 230 volt mag hebben, op een net van 400 volt. In driehoek is het te veel, in ster past het.', 200, { g: ['lijn', 20, 160, { dx: 320, dy: 0, d: 3 }], m: ['lijn', 20, 91, { dx: 320, dy: 0, d: 3, k: '#b3261e', streep: 1 }], mt: T(222, 84, 'maximaal 230 V', { a: 'start', m: 14 }), n: ['staaf', 66, 160, { h: 120, b: 56, t: 'net', w: '400 V', k: GRIJS }] },
  ['Deze wikkelingen zijn gemaakt voor 230 V. Het net geeft 400 V.', {}],
  ['In driehoek krijgt elke wikkeling de volle 400 V. Dat is te veel: de motor wordt veel te heet.', { d: ['staaf', 170, 160, { h: 120, b: 56, t: 'driehoek', w: '400 V' }], x: ['oordeel', 214, 52, { ja: 0 }] }],
  ['In ster delen twee wikkelingen samen de spanning tussen twee lijnen. Per wikkeling is dat 400 : 1,73 = 230 V. Dat past.', { d: ['staaf', 170, 160, { h: 120, b: 56, t: 'driehoek', w: '400 V' }], x: ['oordeel', 214, 52, { ja: 0 }], s: ['staaf', 280, 160, { h: 69, b: 56, t: 'ster', w: '', k: BLAUW }], sw: T(280, 130, '230 V'), v: ['oordeel', 326, 130, { ja: 1 }] }]);
const pakjes = (id, n, x, y) => rij(10, i => [id + i, ['blok', x + i * 22, y, { b: 19, h: 19, k: i < n ? GEEL : WIT, streep: i < n ? 0 : 1 }]]);
film('mo-remmen', 'Tien blokjes energie. De benzineauto gebruikt er twee om te rijden, de elektrische auto acht. Bij remmen gaat er energie terug.', 200, { a: ['auto', 50, 80, { k: BLAUW, rij: 2 }], b: ['auto', 50, 160, { rij: 2 }], ta: T(110, 98, 'benzine', { a: 'start', m: 14 }), tb: T(110, 178, 'elektrisch', { a: 'start', m: 14 }) },
  ['Geef beide auto’s 10 blokjes energie.', { ...pakjes('p', 10, 120, 66), ...pakjes('q', 10, 120, 146) }],
  ['De benzineauto rijdt op ongeveer 2 van de 10. De rest wordt warmte. De elektrische auto gebruikt er ongeveer 8.', { ...pakjes('p', 2, 120, 66), ...pakjes('q', 8, 120, 146) }],
  ['Bij het remmen draaien de wielen de motor rond. Die werkt dan als dynamo en laadt de accu weer een beetje op.', { ...pakjes('p', 2, 120, 66), ...pakjes('q', 8, 120, 146), t: ['pijl', 130, 124, { dx: -56, dy: 10 }], tt: T(140, 124, 'terug naar de accu', { a: 'start', m: 14 }) }]);

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'mo-kracht': { snap: h('Koper plakt niet aan een magneet. Waarom beweegt de draad dan toch? Door de <b>stroom</b> wordt de draad zelf magnetisch. Dan duwen de draad en de magneten elkaar weg.', 'mo-draad'),
    voorkennis: [{ naar: '../../natuurkunde/magnetismelab/index.html', tekst: 'Magnetisme', waarom: 'Daar zie je dat er rond elke stroomdraad een magneetveld is.' }] },
  'mo-hand': { snap: h('Doe het echt met je hand, in een vaste volgorde: eerst je vingers, dan je duim, dan je handpalm. Gebruik altijd je <b>rechter</b>hand.', 'mo-hand', 'Dit is een ander voorbeeld dan in het beeld van de les. De volgorde is hetzelfde.') },
  'mo-spoel': { snap: h('De ene zijde gaat omhoog en de andere omlaag. Heffen die krachten elkaar dan niet op? Nee, want ze duwen op verschillende plekken. Denk aan een draaideur.', 'mo-deur') },
  'mo-dodepunt': { snap: h('In het dode punt zijn de krachten net zo groot als eerst. Toch draait er niets. Je kent dit van je fiets, als een trapper recht boven staat.', 'mo-trapper') },
  'mo-commutator': { snap: h('Waarom moet de stroom omkeren? Omdat elke zijde na een half rondje aan de andere kant zit. Op de fiets los je dat op door van voet te wisselen.', 'mo-wissel') },
  'mo-stroom': { snap: h('Een motor die harder draait, vraagt juist <b>minder</b> stroom. Dat voelt vreemd. Het komt door de tegenspanning. Neem een motor op 12 V met een weerstand van 2 Ω.', 'mo-tegen') },
  'mo-echt': { snap: h('Waarom zitten er zoveel spoelen in een echte motor? Met één spoel gaat het draaien schokkerig. Vergelijk het met roeien.', 'mo-roeiers', 'Wat de ene spoel in zijn dode punt mist, vult een andere aan.') },
  'mo-borstelloos': { snap: h('Hier staat de spoel stil en draait de magneet. Hoe blijft die draaien? De elektronica zet steeds een spoel aan die een stukje verder zit.', 'mo-wortel') },
  'mo-draaistroom': { snap: h('Waarom draait de rotor langzamer dan het veld? Dat is geen fout. Zonder verschil komt er geen kracht. Dat zie je ook als je in een kop thee roert.', 'mo-thee') },
  'mo-ster': { snap: h('Op het plaatje staan twee spanningen, en dat is verwarrend. Onthoud één ding: elke <b>wikkeling</b> mag maar één spanning hebben. Hier is dat 230 V.', 'mo-ster') },
  'mo-vergelijken': { meer: h('Waar blijft het verschil tussen de twee auto’s? Een benzinemotor wordt zo heet dat hij een radiator nodig heeft. Die warmte is energie die niet helpt bij het rijden.', 'mo-remmen') },
  vervolg: [
    { naar: '../elektrische-voertuigenlab/index.html', tekst: 'Elektrische auto', waarom: 'Zie hoe een motor, accu en omvormer samenwerken.' },
    { naar: '../../natuurkunde/magnetische-velden/index.html', tekst: 'Magnetische velden', waarom: 'Voor havo en vwo: daar reken je aan de kracht op een stroomdraad.' }
  ]
};
