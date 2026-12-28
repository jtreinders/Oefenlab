/* Animaties onder de hulpknoppen van Water (LABSTIJL.md §7a). De teksten staan in het hulpbestand van dit lab, de bouwstenen in ../hulpbouw.js. */
import { film, rij, klok, strooi, strip, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, GROEN, f } from '../hulpbouw.js';
const IJS = '#dff0ff', ZUIVER = '#c98500';
const ketel = () => `<path d="M-60 0q-8 -60 30 -66h40q36 6 34 66z" fill="${GRIJS}" ${RAND}/><path d="M42 -34l30 -26l8 8l-32 36z" fill="${GRIJS}" ${RAND}/><path d="M-34 -66q24 -40 48 0" fill="none" stroke="${INKT}" stroke-width="5"/>`;
const wolkje = () => Array.from({ length: 9 }, (_, i) => { const u = (klok.s * .3 + i / 9) % 1; return `<circle cx="${f(14 + 70 * u)}" cy="${f(-10 - 30 * u + 8 * Math.sin(i * 2))}" r="${f(6 + 8 * u)}" fill="#fff" fill-opacity="${f(1 - .7 * u)}" stroke="${INKT}" stroke-opacity="${f(.7 - .6 * u)}" stroke-width="1.2"/>`; }).join('');
const vis = () => `<path d="M-16 0Q0 -12 16 0Q0 12 -16 0zM-14 0l-10 -8v16z" fill="${VAK}" ${RAND}/><circle cx="8" cy="-2" r="1.8" fill="${INKT}"/>`;
/* Watermoleculen in een bak: vast rooster (los = 0) tot los door elkaar (los = 1). */
const mol = r => Array.from({ length: r.n }, (_, i) => { const kol = i % r.per, ry = Math.floor(i / r.per), w = (r.tr || 1.5) * Math.sin(klok.s * 8 + i * 2), v = (r.tr || 1.5) * Math.cos(klok.s * 7 + i); const x = (kol - (r.per - 1) / 2) * r.d + r.los * 9 * Math.sin(i * 2.3 + klok.s * r.los * 1.5), y = -ry * r.d + r.los * 7 * Math.cos(i * 1.7 + klok.s * r.los); return `<circle cx="${f(x + w)}" cy="${f(y + v)}" r="7" fill="${r.k || BLAUW}" ${RAND}/>`; }).join('');
const steen = r => Array.from({ length: Math.round(r.n) }, (_, i) => `<circle r="${f(7 * (Math.round(r.n) - i))}" fill="${(Math.round(r.n) - i) % 2 ? WIT : BLAUW}" ${RAND}/>`).join('');
const hand = () => `<path d="M-90 8q40 -10 80 -4h70l24 -18q10 -4 9 6l-14 20h30q10 6 0 12h-60q-60 22 -139 10z" fill="${HUID}" ${RAND}/>`;
const berg = () => `<path d="M-110 0L-20 -140L10 -110L30 -130L120 0z" fill="#b9c2cf" ${RAND}/><path d="M-20 -140l-20 32l14 -4l10 12l12 -10l14 4z" fill="#fff" ${RAND}/>`;
const S = { soorten: { ketel, wolkje, vis, mol, steen, hand, berg, strip } };

film('wt-fluitketel', 'Een kokende fluitketel. Vlak bij de tuit zie je niets, verderop een wit wolkje.', 200, { k: ['ketel', 110, 185, {}] },
  ['De ketel kookt. Verderop zie je een wit wolkje. Dat zijn kleine druppeltjes.', { w: ['wolkje', 220, 118, {}] }],
  ['Kijk nu vlak bij de tuit. Daar is niets te zien. Toch komt juist daar het gas naar buiten: waterdamp.', { w: ['wolkje', 220, 118, {}], c: ['bol', 204, 122, { r: 18, k: 'none' }], p: P(204, 44, 0, 54), t: T(204, 34, 'hier zit de damp') }],
  ['Een stukje verder koelt de damp af. Dan ontstaan er druppeltjes, en die zie je wel.', { w: ['wolkje', 220, 118, {}], p: P(280, 44, 0, 34), t: T(280, 34, 'druppeltjes') }], S);
film('wt-vriezer', 'Water in een fles bevriest en de fles barst. Een sloot vriest van boven dicht en de vis leeft eronder.', 210, {},
  ['Een volle glazen fles gaat de vriezer in.', { f: ['pad', 180, 190, { d: 'M-34 0V-90Q-34 -112 -14 -120V-156H14V-120Q34 -112 34 -90V0z', k: BLAUW }] }],
  ['Water dat bevriest, heeft meer ruimte nodig. De fles kan niet mee en barst.', { f: ['pad', 180, 190, { d: 'M-34 0V-90Q-34 -112 -14 -120V-156H14V-120Q34 -112 34 -90V0z', k: IJS }], b: ['pad', 180, 190, { d: 'M-34 -70l18 10l-8 16l24 8l-6 20M34 -90l-14 12l8 14l-18 10', r: '#b3261e', b: 3 }], a: P(136, 120, -30, 0), c: P(224, 120, 30, 0) }],
  ['Doordat ijs meer ruimte inneemt, is het lichter dan water. Het drijft. Zo blijft er water over voor de vissen.', { z: ['bak', 180, 200, { b: 320, h: 160, peil: 130 }], i: ['blok', 180, 76, { b: 316, h: 26, k: IJS, rond: 0, t: 'ijs' }], v: ['vis', 130, 140, {}], w: ['vis', 240, 168, {}] }], S);
const lepel = u => ({ e: ['bak', 100, 180, { b: 130, h: 110, peil: 60 + 2 * u }], r: ['bak', 280, 180, { b: 14, h: 150, peil: 40 + 90 * u }], te: T(100, 202, 'emmer', { m: 15 }), tr: T(280, 202, 'rietje', { m: 15 }) });
film('wt-rietje', 'Een theelepel water in een emmer en in een rietje. In het rietje stijgt het water ver.', 212, {},
  ['Een emmer en een dun rietje, allebei met wat water.', lepel(0)],
  ['Giet in allebei een theelepel water. In de emmer zie je niets veranderen. In het rietje stijgt het water ver omhoog.', { ...lepel(1), p: P(304, 140, 0, -86) }],
  ['Daarom heeft een thermometer een smal buisje. Ook een klein beetje uitzetten zie je dan goed.', { t: ['thermo', 180, 170, { v: .8, h: 130 }], p: P(210, 150, 0, -80) }], S);
film('wt-uitzet', 'Dezelfde negen moleculen in een buisje. Warm bewegen ze meer en staan ze verder uit elkaar.', 215, { b: ['pad', 180, 195, { d: 'M-34 0H34M-34 0V-170M34 0V-170', b: 3 }] },
  ['Koud: de moleculen bewegen een beetje. Tel ze: het zijn er 12.', { m: ['mol', 180, 182, { n: 12, per: 3, d: 18, los: 0, tr: 1 }], l: L(120, 118, 120, 0, { streep: 1 }) }],
  ['Warm: ze bewegen sneller en duwen elkaar iets verder uit elkaar. Het zijn er nog steeds 12.', { m: ['mol', 180, 180, { n: 12, per: 3, d: 21, los: .2, tr: 3 }], l: L(120, 118, 120, 0, { streep: 1 }) }],
  ['Samen nemen ze meer ruimte in. Opzij kan niet. Dus gaat de vloeistof omhoog.', { m: ['mol', 180, 178, { n: 12, per: 3, d: 25, los: .3, tr: 4 }], l: L(120, 118, 120, 0, { streep: 1 }), p: P(250, 118, 0, -30) }], S);
film('wt-bocht', 'Twee mensen lopen hand in hand. De een neemt grotere stappen, dus lopen ze een bocht. De strip buigt net zo.', 210, {},
  ['Twee mensen lopen hand in hand. Nemen ze even grote stappen, dan gaan ze rechtdoor.', { a: ['persoon', 110, 90, { loop: 1 }], b: ['persoon', 110, 170, { loop: 1, k: BLAUW }], p: P(140, 60, 130, 0), q: P(140, 142, 130, 0) }],
  ['Neemt de bovenste grotere stappen, dan lopen ze vanzelf een bocht.', { a: ['persoon', 230, 100, { loop: 1.5 }], b: ['persoon', 180, 170, { loop: .6, k: BLAUW }], w: ['pad', 0, 0, { d: 'M90 48Q230 40 290 150', streep: 1 }], v: ['pad', 0, 0, { d: 'M90 136Q170 134 196 190', streep: 1 }] }],
  ['In een bimetaal zet de bovenste laag meer uit. De lagen zitten vast. De strip buigt: de langste laag ligt buiten.', { m: ['blok', 70, 90, { b: 30, h: 50, k: GRIJS }], s: ['strip', 84, 90, { l: 190, u: .9, k1: BLAUW, k2: VAK, d: 11 }], v: ['vlam', 190, 205, { g: 1.6 }] }], S);
film('wt-nul', 'IJs uit de vriezer kan elke temperatuur onder nul hebben. IJs en water samen is altijd 0 graden.', 205, {},
  ['IJs uit de vriezer kan −18 °C zijn, of −5 °C. Aan het ijs zie je dat niet.', { a: ['blok', 100, 120, { b: 70, h: 70, k: IJS, t: '−18 °C', m: 17 }], b: ['blok', 260, 120, { b: 70, h: 70, k: IJS, t: '−5 °C', m: 17 }] }],
  ['Laat ijs smelten in een glas water. Zolang er ijs én water is, blijft het 0 °C.', { g: ['bak', 160, 185, { b: 130, h: 130, peil: 96 }], ...rij(4, i => ['i' + i, ['blok', 118 + i * 28, 92 + (i % 2) * 10, { b: 24, h: 24, k: IJS, tril: 1 }]]), t: ['thermo', 280, 160, { v: .4, h: 110 }], n: T(300, 122, '0 °C', { a: 'start', m: 17 }) }],
  ['Zo heb je een punt waar je zeker van bent. Daar zet je het streepje voor 0.', { t: ['thermo', 180, 160, { v: .4, h: 110 }], s: L(192, 120, 40, 0), n: T(240, 126, '0', { a: 'start', m: 22 }) }], S);
const tm = (x, v, t) => ({ ['t' + x]: ['thermo', x, 170, { v, h: 130 }], ['n' + x]: T(x, 200, t, { m: 17 }) });
film('wt-onder', 'Twee thermometers onder nul. Min 12 staat lager dan min 4 en is dus kouder.', 212, { nul: L(60, 92, 240, 0, { streep: 1 }), z: T(326, 97, '0 °C', { m: 15 }) },
  ['Begin bij de 0. Bij −4 °C tel je 4 stappen naar beneden.', { ...tm(120, .49, '−4 °C'), p: P(150, 92, 0, 16) }],
  ['Bij −12 °C tel je 12 stappen naar beneden. Je komt verder van de 0.', { ...tm(120, .49, '−4 °C'), ...tm(240, .22, '−12 °C'), p: P(270, 92, 0, 46) }],
  ['Lager is kouder. −12 °C is dus kouder dan −4 °C.', { ...tm(120, .49, '−4 °C'), ...tm(240, .22, '−12 °C'), k: T(240, 26, 'kouder', { m: 18 }) }], S);
const aard = (k, r) => ['pad', 180, 110, { d: 'M0 62Q-62 8 -40 -34Q0 -54 40 -34Q62 8 0 62zM-26 -40l14 10l12 -16l12 16l14 -10', k, r }];
film('wt-aardbei', 'Een bevroren aardbei. Het ijs gaat als gas weg en er blijven gaatjes over. In melk lopen die weer vol.', 200, {},
  ['Een bevroren aardbei. Er zitten veel ijskristallen in, hier lichtblauw.', { a: aard('#e0564a'), ...strooi('w', 14, 152, 84, 56, 60, IJS) }],
  ['Het ijs wordt meteen gas en gaat weg. De aardbei houdt zijn vorm, maar wordt licht en knapperig.', { a: aard('#e0564a'), ...strooi('g', 14, 152, 84, 56, 60, INKT, 2.5, { tril: 0 }), ...strooi('w', 14, 20, 10, 320, 60, IJS, 4) }],
  ['Doe je er melk bij, dan lopen de gaatjes weer vol. De aardbei wordt weer zacht.', { b: ['bak', 180, 190, { b: 220, h: 90, peil: 60, k: '#fffdf5' }], a: aard('#e0564a'), ...strooi('w', 14, 152, 84, 56, 60, WIT) }], S);
film('wt-nacht', 'Een glas kraanwater een nacht op je kamer. Er komen luchtbelletjes tegen het glas.', 200, {},
  ['Een glas koud kraanwater. Er zit lucht in opgelost. Die zie je niet.', { g: ['bak', 150, 180, { b: 100, h: 140, peil: 115 }], t: ['thermo', 270, 150, { v: .2, h: 100 }] }],
  ['Het water wordt langzaam zo warm als je kamer. In warmer water kan minder lucht blijven zitten.', { g: ['bak', 150, 180, { b: 100, h: 140, peil: 115 }], t: ['thermo', 270, 150, { v: .5, h: 100 }], ...strooi('b', 5, 106, 76, 88, 96, WIT, 3, { tril: 0 }) }],
  ['De lucht komt eruit als belletjes. Het water heeft nooit gekookt!', { g: ['bak', 150, 180, { b: 100, h: 140, peil: 115 }], t: ['thermo', 270, 150, { v: .5, h: 100 }], ...strooi('b', 18, 106, 76, 88, 96, WIT, 4.5, { tril: 0 }) }], S);
const golfjes = n => rij(n, i => ['q' + i, ['pad', 262 + i * 18, 110, { d: `M0 ${-14 - i * 7}Q${10 + i * 3} 0 0 ${14 + i * 7}`, b: 3 }]]);
film('wt-waterkoker', 'In een waterkoker klappen de eerste dampbellen in elkaar en maken lawaai. Als het kookt, komen ze boven en wordt het zachter.', 205, { b: ['bak', 160, 180, { b: 150, h: 150, peil: 120 }], v: L(90, 184, 140, 0, { d: 6, k: '#c2410c' }) },
  ['Onderin is het water al heet. Daar ontstaan dampbellen. Bovenin is het water nog koeler.', { ...rij(5, i => ['d' + i, ['bol', 105 + i * 27, 166, { r: 8, k: WIT }]]) }],
  ['De bellen stijgen naar het koelere water en klappen daar in elkaar. Dat maakt veel lawaai.', { ...rij(5, i => ['d' + i, ['bol', 105 + i * 27, 128, { r: 2.5, k: WIT }]]), ...golfjes(4) }],
  ['Is al het water 100 °C, dan klappen ze niet meer in. Ze komen heel boven. Het geluid wordt zachter.', { ...rij(5, i => ['d' + i, ['bol', 105 + i * 27, 72 + (i % 2) * 8, { r: 11, k: WIT }]]), ...golfjes(1) }], S);
const pit = (n, t) => ({ v: ['vlam', 130, 205, { g: t }], m: ['mol', 130, 150, { n, per: 6, d: 20, los: .5, tr: 3 }], b: ['pad', 130, 164, { d: 'M-70 0H70M-70 0V-90M70 0V-90', b: 3 }], th: ['thermo', 290, 160, { v: .8, h: 120 }], n: T(290, 194, '100 °C', { m: 17 }) });
film('wt-los', 'Kokend water. De warmte trekt moleculen los. De thermometer blijft op 100 graden.', 215, {},
  ['Het water kookt: 100 °C. De brander geeft steeds warmte.', pit(24, 1)],
  ['Die warmte trekt moleculen van de andere los. Ze gaan weg als gas. De thermometer blijft staan.', { ...pit(18, 1), ...rij(4, i => ['g' + i, ['bol', 80 + i * 34, 40 - (i % 2) * 16, { r: 7, k: BLAUW, tril: 4 }]]) }],
  ['Zet je de brander hoger, dan gaan er meer tegelijk weg. Het water wordt niet heter.', { ...pit(12, 1.7), ...rij(10, i => ['g' + i, ['bol', 60 + (i % 5) * 34, 48 - Math.floor(i / 5) * 24, { r: 7, k: BLAUW, tril: 4 }]]) }], S);
film('wt-berg', 'Op een hoge berg drukt minder lucht op het water. Het kookt daar al bij ongeveer 70 graden.', 220, { b: ['berg', 180, 205, {}] },
  ['Beneden, bij de zee, drukt er veel lucht op het water. Het kookt bij 100 °C.', { ...strooi('l', 22, 8, 130, 80, 70, BLAUW, 4), t: T(56, 118, '100 °C', { m: 18 }) }],
  ['Op de top van de Mount Everest is de lucht veel dunner. Er drukt minder op het water.', { ...strooi('l', 22, 8, 130, 80, 70, BLAUW, 4), t: T(56, 118, '100 °C', { m: 18 }), ...strooi('h', 6, 120, 10, 90, 44, BLAUW, 4) }],
  ['De moleculen kunnen makkelijker weg. Het water kookt daar al bij ongeveer 70 °C.', { ...strooi('l', 22, 8, 130, 80, 70, BLAUW, 4), t: T(56, 118, '100 °C', { m: 18 }), ...strooi('h', 6, 120, 10, 90, 44, BLAUW, 4), u: T(240, 40, '70 °C', { m: 18 }) }], S);
film('wt-deur', 'Smelten en bevriezen gaan door dezelfde deur bij 0 graden, maar in een andere richting.', 200, { d: ['blok', 180, 105, { b: 70, h: 130, k: GEEL, t: '0 °C', m: 18 }], i: ['blok', 60, 105, { b: 70, h: 70, k: IJS, t: 'ijs', m: 18 }], w: ['blok', 300, 105, { b: 70, h: 70, k: BLAUW, t: 'water', m: 18 }] },
  ['Tussen ijs en water zit één deur: 0 °C.', {}],
  ['Gaat er warmte bij, dan ga je door de deur van ijs naar water: smelten.', { p: P(100, 40, 160, 0, { k: '#c2410c' }), t: T(180, 26, 'warmte erbij: smelten') }],
  ['Gaat er warmte af, dan ga je door dezelfde deur terug: bevriezen.', { p: P(260, 186, -160, 0, { k: '#2b6cb0' }), t: T(180, 26, 'warmte eraf: bevriezen') }], S);
const lijn = { l: P(20, 120, 320, 0, { k: INKT }), a: L(120, 104, 0, 32), b: L(240, 104, 0, 32), ta: T(120, 160, '40 °C'), tb: T(240, 160, '120 °C') };
film('wt-lijn', 'Een lijn van koud naar warm met streepjes bij 40 en 120 graden. Links vast, in het midden vloeibaar, rechts gas.', 190, lijn,
  ['Teken een lijn van koud naar warm. Zet een streepje bij het smeltpunt en bij het kookpunt.', {}],
  ['Links van 40 °C is de stof vast. Tussen de streepjes is hij vloeibaar. Rechts van 120 °C is hij een gas.', { v: ['blok', 68, 74, { b: 90, h: 36, k: IJS, t: 'vast', m: 17 }], w: ['blok', 180, 74, { b: 112, h: 36, k: BLAUW, t: 'vloeibaar', m: 17 }], g: ['blok', 292, 74, { b: 90, h: 36, k: GRIJS, t: 'gas', m: 17 }] }],
  ['Zoek 90 °C op de lijn. Je staat in het midden. De stof is dan vloeibaar.', { v: ['blok', 68, 74, { b: 90, h: 36, k: IJS, t: 'vast', m: 17 }], w: ['blok', 180, 74, { b: 112, h: 36, k: BLAUW, t: 'vloeibaar', m: 17 }], g: ['blok', 292, 74, { b: 90, h: 36, k: GRIJS, t: 'gas', m: 17 }], s: ['bol', 195, 120, { r: 8, k: '#c2410c' }], t: T(195, 30, '90 °C', { m: 17 }) }], S);
const vak = (x, zout, vast) => ({ ['m' + x]: ['mol', x, 150, { n: 20, per: 5, d: 24, los: vast ? 0 : .9, tr: vast ? 1 : 3 }], ...(zout ? rij(4, i => ['z' + x + i, ['bol', x - 36 + i * 24, 138 - (i % 2) * 48, { r: 6, k: ZUIVER, tril: 3 }]]) : {}) });
film('wt-zout', 'Links zuiver water, rechts zout water, allebei bij 0 graden of kouder. Het zout zit in de weg.', 200, { ta: T(90, 184, 'zuiver water'), tb: T(270, 184, 'met zout') },
  ['Links zuiver water, rechts water met zout. Het is nog boven nul: alles beweegt door elkaar.', { ...vak(90, 0, 0), ...vak(270, 1, 0), t: T(180, 30, '+2 °C', { m: 18 }) }],
  ['Bij −2 °C gaan de moleculen links netjes in een patroon zitten: ijs. Rechts zit het zout in de weg.', { ...vak(90, 0, 1), ...vak(270, 1, 0), t: T(180, 30, '−2 °C', { m: 18 }) }],
  ['Pas als het veel kouder is, wordt ook het zoute water vast. Dan helpt strooien niet meer.', { ...vak(90, 0, 1), ...vak(270, 0, 1), ...rij(4, i => ['z270' + i, ['bol', 330, 60 + i * 26, { r: 6, k: ZUIVER }]]), t: T(180, 30, '−25 °C', { m: 18 }) }], S);
const gras = { g: ['pad', 180, 190, { d: 'M-90 0Q-70 -70 -40 -96Q-52 -50 -54 0zM-30 0Q-24 -90 10 -130Q0 -60 6 0zM30 0Q50 -70 88 -88Q66 -44 66 0z', k: GROEN }], l: L(40, 190, 280, 0) };
film('wt-dauw', 'In een koude nacht wordt waterdamp uit de lucht vloeibaar op het gras. Dauw valt niet uit de lucht.', 205, gras,
  ['Overdag. In de lucht zit waterdamp. Die zie je niet echt. Hier zijn het blauwe stippen.', { ...strooi('d', 14, 30, 16, 300, 100, BLAUW, 4), z: ['zon', 320, 34, { r: 14 }] }],
  ['’s Nachts wordt het gras heel koud. De damp die het gras raakt, koelt af.', { ...strooi('d', 14, 90, 40, 180, 110, BLAUW, 4), m: ['bol', 320, 34, { r: 14, k: WIT }] }],
  ['De damp wordt vloeibaar, op het gras zelf. Net als op een koud flesje uit de koelkast.', { ...rij(8, i => ['w' + i, ['bol', [118, 134, 178, 184, 190, 242, 250, 228][i], [140, 108, 90, 120, 150, 112, 140, 160][i], { r: 7, k: BLAUW }]]), m: ['bol', 320, 34, { r: 14, k: WIT }] }], S);
film('wt-hagel', 'Een hagelsteen wordt door de wind steeds omhoog geblazen. Elke ronde krijgt hij er een laag ijs bij.', 220, { w: ['pad', 180, 80, { d: 'M-120 30q-30 -40 10 -56q10 -44 60 -32q40 -30 74 4q56 -8 58 38q32 20 4 46z', k: GRIJS }] },
  ['Een klein ijskorreltje valt in een onweerswolk.', { s: ['steen', 180, 110, { n: 1 }] }],
  ['Harde wind blaast het weer omhoog. Er vriest een laag water omheen.', { s: ['steen', 180, 56, { n: 2 }], p: P(130, 190, 0, -90) }],
  ['Dat gebeurt steeds opnieuw. Elke keer komt er een ring bij, net als in een ui.', { s: ['steen', 180, 84, { n: 4 }], p: P(130, 190, 0, -90) }],
  ['Is de steen te zwaar voor de wind, dan valt hij. Snijd je hem door, dan zie je de ringen.', { s: ['steen', 180, 180, { n: 5 }], p: P(260, 130, 0, 60) }], S);
const warm = (n, x0, y0, dx, dy) => rij(n, i => ['q' + i, P(x0 + i * 26, y0, dx, dy, { k: '#c2410c' })]);
film('wt-hand', 'Een ijsblokje op je hand haalt warmte uit je hand. Het ijs smelt en je hand wordt koud.', 200, { h: ['hand', 180, 140, {}] },
  ['Leg een ijsblokje op je hand.', { i: ['blok', 160, 118, { b: 40, h: 34, k: IJS }] }],
  ['Er gaat warmte uit je hand naar het ijs. Het ijs smelt.', { i: ['blok', 160, 122, { b: 34, h: 24, k: IJS }], ...warm(3, 134, 176, 0, -34) }],
  ['Je hand is warmte kwijt en voelt koud. Voor smelten is dus warmte nodig.', { w: ['pad', 160, 134, { d: 'M-46 0q8 -12 46 -12t46 12z', k: BLAUW }], ...warm(3, 134, 176, 0, -34), t: T(180, 40, 'smelten kost warmte', { m: 18 }) }], S);
film('wt-douche', 'Water verdampt van een natte huid en neemt warmte mee. Je koelt af.', 210, { p: ['persoon', 180, 200, { g: 2.6 }] },
  ['Je komt nat onder de douche vandaan. Er zitten druppels op je huid.', { ...strooi('d', 9, 156, 60, 48, 90, BLAUW, 5) }],
  ['Het water verdampt. Daar is warmte voor nodig. Die komt uit jouw lichaam.', { ...strooi('d', 4, 156, 60, 48, 90, BLAUW, 5), ...strooi('v', 9, 40, 10, 280, 70, BLAUW, 4), a: P(212, 110, 40, -24, { k: '#c2410c' }), b: P(148, 110, -40, -24, { k: '#c2410c' }) }],
  ['Je raakt warmte kwijt en krijgt het koud. Zweten werkt ook zo.', { ...strooi('v', 12, 40, 10, 280, 70, BLAUW, 4), t: ['thermo', 300, 180, { v: .35, h: 80 }] }], S);
const stoep = h => ({ s: ['blok', 180, 180, { b: 320, h: 30, k: GRIJS, rond: 0 }], i: ['blok', 200, 165 - h / 2, { b: 220, h, k: IJS, rond: 1 }] });
film('wt-stoep', 'Een laagje ijs op de stoep wordt dunner terwijl het vriest. Er is geen water te zien.', 205, { t: ['thermo', 40, 110, { v: .2, h: 80 }], tt: T(40, 140, '−5 °C') },
  ['Er ligt een laag ijs op de stoep. Het vriest.', stoep(40)],
  ['Er komen steeds moleculen los uit het ijs. Ze gaan meteen de lucht in als gas.', { ...stoep(26), ...strooi('g', 9, 80, 30, 250, 80, BLAUW, 4) }],
  ['Na een paar dagen is het ijs dunner. Er is geen water geweest. De vloeibare fase is overgeslagen.', { ...stoep(10), ...strooi('g', 14, 80, 10, 250, 100, BLAUW, 4) }], S);
