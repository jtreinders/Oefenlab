/* Animaties onder de hulpknoppen van Schakelingen berekenen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
/* Rietje: d = hoe wijd het in het midden is (12 = gewoon). */
const rietje = r => `<path d="M-130 -13H-30Q0 -13 0 ${-r.d - 1}Q0 -13 30 -13H130M-130 13H-30Q0 13 0 ${r.d + 1}Q0 13 30 13H130" fill="none" stroke="${INKT}" stroke-width="3"/>`;
const vinger = () => `<path d="M-10 -46V-10a10 10 0 0 0 20 0V-46z" fill="#f4d3b0" ${RAND}/>`;
const spaar = r => `<path d="M-34 0V-58H34V0z" fill="${WIT}" ${RAND}/><path d="M-12 -58h24" stroke="${INKT}" stroke-width="5"/>${Array.from({ length: Math.round(r.n) }, (_, i) => `<ellipse cx="0" cy="${-6 - i * 9}" rx="20" ry="5" fill="${GEEL}" ${RAND}/>`).join('')}`;
const S = { soorten: { rietje, vinger, spaar } };
const W = (x, y, t, k = WIT, b = 62) => ['blok', x, y, { b, h: 28, k, t, m: 15, rond: 2 }];
const stroom = (p, n, v, k) => ['stroom', 0, 0, { p, n, v, draad: 0, r: 5, ...(k ? { k } : {}) }];

film('sr-rietje', 'Drinken door een rietje. Harder zuigen geeft meer stroom, dichtknijpen geeft minder stroom.', 190, { },
  ['Je zuigt zacht. Er gaat elke seconde een beetje door het rietje.', { r: ['rietje', 180, 100, { d: 12 }], s: stroom([[54, 100], [306, 100]], 7, 25), t: T(180, 170, 'zacht zuigen') }],
  ['Zuig harder. Er gaat meer per seconde doorheen. Harder zuigen is als meer spanning.', { r: ['rietje', 180, 100, { d: 12 }], s: stroom([[54, 100], [306, 100]], 7, 100), t: T(180, 170, 'hard zuigen: meer spanning') }],
  ['Knijp het rietje dicht. Er gaat minder doorheen. Dat is als meer weerstand.', { r: ['rietje', 180, 100, { d: 6 }], v: ['vinger', 180, 92, {}], s: stroom([[54, 100], [306, 100]], 7, 14), t: T(180, 170, 'dichtknijpen: meer weerstand') }], S);
const serie = { k: ['pad', 180, 110, { d: 'M-120 -60H120V60H-120z', b: 2.5 }], b: ['batterij', 180, 170, { g: 1.3 }] }, r48 = { x: W(120, 50, '4 Ω'), y: W(240, 50, '8 Ω') };
film('sr-volgorde', 'Een serieschakeling van 4 en 8 ohm op 6 volt. Eerst optellen, dan de stroom, dan de spanning per weerstand.', 215, serie,
  ['Een voorbeeld: 4 Ω en 8 Ω achter elkaar, op 6 V. Stap 1: tel op. 4 + 8 = 12 Ω.', { u: T(180, 206, '6 V', { m: 17 }), m: T(180, 116, '12 Ω samen', { m: 20 }), ...r48 }],
  ['Stap 2: deel de spanning door dat getal. 6 : 12 = 0,5 A. Die stroom is overal gelijk.', { u: T(180, 206, '6 V', { m: 17 }), m: T(180, 116, '0,5 A', { m: 20 }), s: stroom([[60, 170], [60, 50], [300, 50], [300, 170], [60, 170]], 14, 40), ...r48 }],
  ['Stap 3: keer één weerstand. 0,5 × 4 = 2 V en 0,5 × 8 = 4 V. De grootste krijgt de meeste spanning.', { u: T(180, 206, '6 V', { m: 17 }), a: T(120, 26, '2 V', { m: 19 }), c: T(240, 26, '4 V', { m: 19 }), s: stroom([[60, 170], [60, 50], [300, 50], [300, 170], [60, 170]], 14, 40), ...r48 }], S);
const par = { k: ['pad', 180, 110, { d: 'M-130 -50V60H130V-50H-130M-130 0H130', b: 2.5 }], b: ['batterij', 180, 170, { g: 1.3 }], x: W(180, 60, 'R₁'), y: W(180, 110, 'R₂') };
film('sr-vinger', 'Volg de draad van de plus naar R1 en naar R2. Allebei zitten ze direct aan de batterij.', 205, par,
  ['Twee weerstanden naast elkaar. Volg de draad vanaf de batterij.', {}],
  ['Naar het begin van R₁ kom je geen andere weerstand tegen.', { v: ['pad', 0, 0, { d: 'M210 170H310V60H214', b: 7, r: VAK }] }],
  ['Naar R₂ ook niet. Ze zitten allebei direct aan de batterij en krijgen allebei de volle spanning.', { v: ['pad', 0, 0, { d: 'M210 170H310V60H214', b: 7, r: VAK }], w: ['pad', 0, 0, { d: 'M210 170H310V110H214', b: 7, r: '#2b6cb0' }] }],
  ['Thuis is dat ook zo. Elk stopcontact geeft 230 V, ook als er al een lamp brandt.', { x: W(180, 60, '230 V'), y: W(180, 110, '230 V'), l: ['lamp', 180, 30, { g: .8 }], m: ['lamp', 180, 140, { g: .8, aan: 0, o: 0 }] }], S);
const hal = (n, m = {}) => ({ ...rij(n, i => ['d' + i, ['stroom', 0, 60 + i * 60, { p: [[60, 0], [300, 0]], n: 8, v: 40, r: 6 }]]), ...m });
film('sr-makkelijk', 'Eén weg laat een beetje stroom door. Twee wegen samen laten meer door, dus de weerstand is kleiner.', 195, {},
  ['Eén tak. De stroom gaat er met een zeker gemak doorheen. Dat is 1/R.', hal(1, { t: T(180, 180, '1 weg') })],
  ['Zet er een tak naast. Samen gaat het makkelijker. Dus tel je 1/R en 1/R op.', hal(2, { t: T(180, 180, '2 wegen: makkelijker') })],
  ['Je wilt weten hoe moeilijk het gaat. Draai het daarom weer om: 1 gedeeld door je uitkomst.', hal(2, { a: ['blok', 180, 90, { b: 130, h: 44, k: GEEL, t: '1 : (…) = R', m: 18 }], t: T(180, 180, 'omdraaien: hoe moeilijk') })], S);
const bin = { p: ['pad', 230, 90, { d: 'M-54 0V-34H54V34H-54V0', b: 2.5 }] }, blok = { x: W(230, 56, '20 Ω'), y: W(230, 124, '30 Ω') };
const basis = { l: L(20, 90, 156, 0), r: L(284, 90, 60, 0) }, acht = { w8: W(90, 90, '8 Ω') };
film('sr-doosje', 'Het blokje met R2 en R3 gaat in een doosje van 12 ohm. Dan blijft een gewone serieschakeling over.', 185, { ...basis, ...acht },
  ['Rechts staan 20 Ω en 30 Ω naast elkaar. Dat is lastig rekenen.', { ...bin, ...blok }],
  ['Stop dat blokje in een doosje. Samen zijn ze 12 Ω. Schrijf dat op het doosje.', { d: ['blok', 230, 90, { b: 130, h: 116, k: GEEL, t: '12 Ω', m: 24, rond: 8 }] }],
  ['Nu heb je een gewone serieschakeling: 8 Ω en 12 Ω. Samen 20 Ω.', { m: L(176, 90, 110, 0), d: ['blok', 230, 90, { b: 62, h: 28, k: GEEL, t: '12 Ω', m: 15, rond: 2 }], t: T(170, 164, '8 + 12 = 20 Ω', { m: 20 }) }],
  ['Weet je de spanning over het doosje, maak het dan weer open. Binnen is het gewoon parallel.', { ...bin, ...blok }], S);
film('sr-splits', 'Er komt 0,60 ampère bij het blokje aan. Die splitst in 0,36 en 0,24 ampère en komt weer samen.', 195, { ...basis, ...bin },
  ['Bij het blokje komt 0,60 A aan.', { s: stroom([[20, 90], [176, 90]], 10, 40), t: T(110, 60, '0,60 A', { m: 18 }), ...blok, ...acht }],
  ['De stroom splitst. Door 20 Ω gaat 0,36 A. Door 30 Ω gaat minder: 0,24 A.', { s: stroom([[20, 90], [176, 90]], 10, 40), u: stroom([[176, 90], [176, 56], [284, 56], [284, 90]], 9, 40), v: stroom([[176, 90], [176, 124], [284, 124], [284, 90]], 6, 40), t: T(110, 60, '0,60 A', { m: 18 }), a: T(230, 30, '0,36 A', { m: 18 }), b: T(230, 160, '0,24 A', { m: 18 }), ...blok, ...acht }],
  ['0,36 + 0,24 = 0,60 A. Erin en eruit is gelijk. Dan heb je goed gerekend.', { s: stroom([[20, 90], [176, 90]], 10, 40), u: stroom([[176, 90], [176, 56], [284, 56], [284, 90]], 9, 40), v: stroom([[176, 90], [176, 124], [284, 124], [284, 90]], 6, 40), w: stroom([[284, 90], [344, 90]], 4, 40), t: T(180, 186, '0,36 + 0,24 = 0,60 ✓', { m: 19 }), ...blok, ...acht }], S);
const gang = (l, h, n, k = GRIJS) => ({ g: ['blok', 180, 90, { b: l, h, k, rond: 0 }], ...rij(n, i => ['m' + i, ['bol', 180 - l / 2 + 14 + ((i * 37) % 100) / 100 * (l - 28), 90 - h / 2 + 12 + ((i * 61 + 20) % 100) / 100 * (h - 24), { r: 7, k: BLAUW, tril: 2 }]]), j: ['bol', 180 - l / 2 - 18, 90, { r: 9, k: VAK }] });
film('sr-gang', 'Door een lange, smalle gang vol mensen kom je moeilijk. Een brede gang is makkelijker.', 195, {},
  ['Jij (oranje) moet door een gang vol mensen.', { ...gang(140, 40, 8), p: P(120, 34, 120, 0) }],
  ['Is de gang langer, dan bots je vaker. Meer moeite. Lengte staat boven de streep.', { ...gang(280, 40, 16), p: P(60, 34, 240, 0), t: T(180, 180, 'langer: meer weerstand') }],
  ['Is de gang breder, dan kom je er makkelijker langs. Doorsnede staat onder de streep.', { ...gang(140, 100, 8), t: T(180, 180, 'dikker: minder weerstand') }], S);
const pot = (n, u) => ({ s: ['spaar', 90, 130, { n }], ...rij(5 - n, i => ['e' + i, ['bol', 190 + i * 34, 100, { r: 13, k: GEEL, t: '€4' }]]), t: T(180, 176, u, { m: 18 }) });
film('sr-spaarpot', 'In een spaarpot zit 20 euro. Elk uur gaat er 4 euro uit. Na 5 uur is hij leeg.', 195, {},
  ['In de spaarpot zit € 20. Dat is de capaciteit. Elk muntje is € 4.', pot(5, 'begin: € 20')],
  ['Elk uur geef je € 4 uit. Dat is de stroomsterkte.', pot(3, 'na 2 uur: € 12')],
  ['Na 20 : 4 = 5 uur is de pot leeg.', pot(0, 'na 5 uur: € 0')], S);
const as = { x: P(60, 170, 250, 0, { k: INKT }), y: P(60, 170, 0, -145, { k: INKT }), tx: T(300, 192, 'lading Q'), ty: T(70, 24, 'spanning U', { a: 'start' }) };
film('sr-half', 'Een grafiek van spanning tegen lading. De energie is een driehoek, precies de helft van de rechthoek.', 205, as,
  ['Een lege condensator. Het eerste beetje lading kost bijna geen energie. Er is nog geen spanning.', { d: ['pad', 60, 170, { d: 'M0 0L50 -28V0z', k: VAK }] }],
  ['Hoe voller, hoe hoger de spanning. Elk volgend beetje kost meer energie.', { d: ['pad', 60, 170, { d: 'M0 0L200 -112V0z', k: VAK }] }],
  ['Zou de volle spanning er steeds op staan, dan was het de hele rechthoek. Het is precies de helft. Vandaar ½.', { r: ['pad', 60, 170, { d: 'M0 0V-112H200V0z', k: WIT, streep: 1 }], d: ['pad', 60, 170, { d: 'M0 0L200 -112V0z', k: VAK }], t: T(210, 146, '½ · Q · U', { m: 17 }) }], S);
