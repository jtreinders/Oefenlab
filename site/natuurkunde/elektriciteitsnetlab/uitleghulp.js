/* Hulpteksten bij Uitleg van Stroomnet en transformator (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a).
   De stap-ID's staan als vierde element van elke stap in `examples` in modules.js. De getallen hieronder zijn eigen voorbeelden
   en komen niet uit Oefenen. Elke hulptekst heeft een animatie (../hulpbouw.js). */
import { film, beeld, naast, rij, klok, f, letter, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, BRUIN, WIT } from '../hulpbouw.js';

const lijn = (x, y, dx, dy, k) => ['lijn', x, y, { dx, dy, d: 3, ...(k ? { k } : {}) }], T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }];
const blokjes = (id, n, per, x, y, r = {}) => rij(n, i => [id + i, ['blok', x + (i % per) * 22, y - Math.floor(i / per) * 22, { b: 19, h: 19, k: GEEL, ...r }]]);

/* ---------- transformator ---------- */
const zwaai = r => `<g transform="translate(${f(28 * Math.sin(klok.s * 2.6) * r.w)} 0)"><rect x="-35" y="-11" width="35" height="22" fill="${VAK}" stroke="${INKT}" stroke-width="1.6"/><rect y="-11" width="35" height="22" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.6"/>${letter(-17, 5, 'N')}${letter(17, 5, 'Z')}</g>`;
const wijzer = r => { const u = r.w * Math.cos(klok.s * 2.6) * 50; return `<path d="M-32 8A32 32 0 0 1 32 8z" fill="#fff" stroke="${INKT}" stroke-width="1.6"/><path d="M0 6V-20" transform="rotate(${f(u)} 0 6)" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/><circle cy="6" r="3.5" fill="${INKT}"/>${letter(0, 28, 'spanning')}`; };
const wisselveld = r => { const u = Math.sin(klok.s * 2.6); return `<path d="M${u > 0 ? 0 : 60} 0h${u > 0 ? 60 : -60}M${u > 0 ? 50 : 10} -7l${u > 0 ? 10 : -10} 7l${u > 0 ? -10 : 10} 7" fill="none" stroke="${BRUIN}" stroke-width="3" opacity="${f(.25 + .75 * Math.abs(u))}" stroke-linecap="round" stroke-linejoin="round"/>`; };
film('en-magneet', 'Een magneet die heen en weer gaat bij een spoel geeft spanning. In een transformator doet de eerste spoel het werk van die magneet.', 170, { sp: ['spoel', 235, 78, { n: 6, b: 50, h: 70 }] },
  ['Een magneet ligt stil bij een spoel. De meter wijst niets aan.', { m: ['zwaai', 110, 78, { w: 0 }], w: ['wijzer', 320, 70, { w: 0 }] }],
  ['Beweegt de magneet heen en weer, dan ontstaat er spanning in de spoel.', { m: ['zwaai', 110, 78, { w: 1 }], w: ['wijzer', 320, 70, { w: 1 }] }],
  ['In de transformator staat een spoel op de plek van de magneet. Zijn magnetisme draait steeds om. Er beweegt niets, maar de tweede spoel merkt hetzelfde.', { e: ['spoel', 80, 78, { n: 6, b: 50, h: 70, k: '#195baf' }], v: ['wisselveld', 135, 78, {}], a: T(80, 145, 'eerste spoel'), b: T(228, 145, 'tweede spoel'), w: ['wijzer', 320, 70, { w: 1 }] }],
  { soorten: { zwaai, wijzer, wisselveld } });
const wind = (id, n, x, k) => rij(n, i => [id + i, ['blok', x, 176 - i * 16, { b: 74, h: 14, k, t: '2 V', m: 14 }]]);
film('en-winding', 'Elke winding is een blokje van 2 volt. Tien windingen geven 20 volt, vier windingen geven 8 volt.', 212, {},
  ['Eén winding krijgt hier 2 volt.', { ...wind('a', 1, 100, VAK), l: T(100, 204, 'eerste spoel') }],
  ['De eerste spoel heeft 10 windingen. Samen is dat 20 volt.', { ...wind('a', 10, 100, VAK), l: T(100, 204, 'eerste spoel'), t: T(160, 100, '20 V', { a: 'start', m: 18 }) }],
  ['De tweede spoel zit om dezelfde kern. Elke winding krijgt daar ook 2 volt. Met 4 windingen is dat 8 volt.', { ...wind('a', 10, 100, VAK), ...wind('b', 4, 260, BLAUW), l: T(100, 204, 'eerste spoel'), r: T(260, 204, 'tweede spoel'), t: T(160, 100, '20 V', { a: 'start', m: 18 }), u: T(260, 104, '8 V', { m: 18 }) }]);
film('en-verlies', 'Twintig blokjes energie gaan de transformator in. Negentien komen eruit, één wordt warmte.', 190, { tr: ['blok', 180, 90, { b: 84, h: 84, k: GRIJS, t: 'trafo' }] },
  ['Elke seconde gaan er 20 blokjes energie naar de transformator.', { ...blokjes('p', 20, 4, 24, 134), a: T(58, 165, 'erin: 20') }],
  ['Eén blokje wordt warmte in de spoelen en de kern. Je voelt dat: een oplader wordt warm.', { ...blokjes('p', 19, 4, 252, 134), p19: ['blok', 180, 30, { b: 19, h: 19, k: '#f0a27c' }], w: T(164, 35, 'warmte', { a: 'end', k: BRUIN }), b: T(290, 165, 'eruit: 19') }],
  ['19 + 1 = 20. Er verdwijnt niets. Het verlies is alleen niet meer nuttig.', { ...blokjes('p', 19, 4, 252, 134), p19: ['blok', 180, 30, { b: 19, h: 19, k: '#f0a27c' }], w: T(164, 35, 'warmte', { a: 'end', k: BRUIN }), a: T(58, 95, 'erin: 20'), b: T(290, 165, 'eruit: 19') }]);
const drager = (n, x0, dx, hoog) => ({ ...rij(n, i => ['m' + i, ['persoon', x0 + i * dx, 150, { loop: 1, fase: i * 1.3, g: .85 }]]), ...rij(10, i => ['b' + i, ['blok', x0 + Math.floor(i / hoog) * dx, 88 - (i % hoog) * 20, { b: 18, h: 18, k: GEEL }]]) });
film('en-dragers', 'Tien pakketjes energie: tien dragers met één pakketje, of vijf dragers met twee pakketjes.', 190, { g: lijn(10, 151, 340, 0) },
  ['Lage spanning: iedere drager heeft 1 pakketje. Voor 10 pakketjes zijn 10 dragers nodig.', { ...drager(10, 27, 34, 1), t: T(180, 180, 'veel dragers = grote stroom') }],
  ['Dubbele spanning: iedere drager heeft er 2. Nu brengen 5 dragers dezelfde 10 pakketjes.', { ...drager(5, 60, 60, 2), t: T(180, 180, 'half zoveel dragers = halve stroom') }]);
const wolkje = r => Array.from({ length: 3 }, (_, i) => { const u = (klok.s * .7 + i / 3) % 1; return `<circle cx="${f(-u * 34)}" cy="${f(-u * 8)}" r="${f(3 + 6 * u)}" fill="#b9c0cc" opacity="${f(.9 - .8 * u)}"/>`; }).join('');
film('en-stationair', 'Een auto die stilstaat met draaiende motor verbruikt ook benzine. Bij rijden komt er verbruik bij.', 150, { g: lijn(10, 111, 340, 0) },
  ['De auto staat stil, maar de motor draait. Dat kost al een beetje benzine.', { a: ['auto', 180, 110, { rij: 0, g: 1.3 }], w: ['wolkje', 130, 96, {}], t: T(180, 138, 'net als kernverlies') }],
  ['Pas als de auto rijdt en iets vervoert, komt de rest van het verbruik erbij.', { a: ['auto', 180, 110, { rij: 3, g: 1.3 }], w: ['wolkje', 130, 96, {}], w2: ['wolkje', 122, 84, {}], p: ['pijl', 235, 60, { dx: 60, dy: 0 }], t: T(180, 138, 'net als koperverlies erbij') }],
  { soorten: { wolkje } });

/* ---------- transport ---------- */
const emmer = r => { const h = r.v; return `<path d="M-14 0L-10 26H10L14 0z" fill="#fff" stroke="${INKT}" stroke-width="1.8"/><path d="M${f(-10 - 4 * h)} ${f(26 - 26 * h)}L-10 26H10L${f(10 + 4 * h)} ${f(26 - 26 * h)}z" fill="${BLAUW}"/><path d="M-14 0Q0 -20 14 0" fill="none" stroke="${INKT}" stroke-width="1.8"/>${r.lek ? Array.from({ length: 3 }, (_, i) => { const u = (klok.s * 1.4 + i / 3) % 1; return `<circle cy="${f(28 + u * 26)}" r="2.6" fill="#195baf"/>`; }).join('') : ''}`; };
film('en-emmer', 'Iemand loopt met een lekkende emmer. Er moet meer in dan er aankomt.', 175, { g: lijn(10, 141, 340, 0), h: ['huis', 320, 140, {}] },
  ['Bij het huis moet 10 liter water aankomen. Maar de emmer lekt onderweg.', { p: ['persoon', 40, 140, { arm: 40 }], e: ['emmer', 62, 84, { v: .55, lek: 0 }], t: T(180, 166, 'nodig: 10 liter') }],
  ['Daarom doe je er meer in: 11 liter.', { p: ['persoon', 40, 140, { arm: 40 }], e: ['emmer', 62, 84, { v: .9, lek: 0 }], t: T(180, 166, 'erin: 11 liter') }],
  ['Onderweg lekt 1 liter weg. Precies 10 liter komt aan. Bij de stroomkabel is het lek warmte.', { p: ['persoon', 240, 140, { arm: 40, loop: 1 }], e: ['emmer', 262, 84, { v: .55, lek: 1 }], t: T(180, 166, 'aangekomen: 10 liter') }], { soorten: { emmer } });
const vierkant = n => rij(n * n, i => ['v' + i, ['blok', 236 + (i % n) * 30, 140 - Math.floor(i / n) * 30, { b: 27, h: 27, k: VAK }]]);
const kabel = n => ({ k: ['stroom', 0, 0, { p: [[20, 100], [180, 100]], n: 4 * n, v: 40, db: 14, dk: GRIJS }] });
film('en-kwadraat', 'Bij drie keer zoveel stroom is er negen keer zoveel warmte, een vierkant van drie bij drie.', 190, { a: T(100, 130, 'stroom'), b: T(265, 175, 'warmte') },
  ['Kleine stroom door de kabel: 1 blokje warmte.', { ...kabel(1), ...vierkant(1), i: T(100, 70, '1 ×', { m: 18 }) }],
  ['Twee keer zoveel stroom: niet 2, maar 2 × 2 = 4 blokjes warmte.', { ...kabel(2), ...vierkant(2), i: T(100, 70, '2 ×', { m: 18 }) }],
  ['Drie keer zoveel stroom: 3 × 3 = 9 blokjes. Andersom helpt een kleinere stroom dus extra veel.', { ...kabel(3), ...vierkant(3), i: T(100, 70, '3 ×', { m: 18 }) }]);
const mast = '#505b74', trede = (x, y, t) => ({ ['t' + t]: ['blok', x, (y + 160) / 2, { b: 78, h: 160 - y, k: GRIJS, rond: 1 }], ['l' + t]: T(x, y + 20, t, { m: 14 }) });
film('en-trap', 'De spanning gaat als een bal een trap af, van 380 kilovolt naar 230 volt bij het huis.', 190, { ...trede(60, 40, '380 kV'), ...trede(140, 80, '10 kV'), ...trede(220, 120, '230 V'), h: ['huis', 310, 160, {}], g: lijn(10, 160, 340, 0) },
  ['Op de lange lijn is de spanning hoog. Zo gaat er weinig verloren.', { b: ['bol', 60, 28, { r: 11, k: VAK }] }],
  ['Bij de stad maakt een transformator er 10 kV van.', { b: ['bol', 140, 68, { r: 11, k: VAK }] }],
  ['In de wijk gaat het naar 230 V. Pas dan gaat de kabel je huis in.', { b: ['bol', 220, 108, { r: 11, k: VAK }], p: ['pijl', 236, 108, { dx: 40, dy: 14 }] }]);
const glas = r => `<path d="M-26 -90L-20 0H20L26 -90" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M${f(-20 - 6 * r.v)} ${f(-90 * r.v)}L-20 0H20L${f(20 + 6 * r.v)} ${f(-90 * r.v)}z" fill="#8a4b2a"/>${r.sch > .01 ? `<path d="M${f(-20 - 6 * (r.v + r.sch))} ${f(-90 * (r.v + r.sch))}L${f(-20 - 6 * r.v)} ${f(-90 * r.v)}H${f(20 + 6 * r.v)}L${f(20 + 6 * (r.v + r.sch))} ${f(-90 * (r.v + r.sch))}z" fill="#f3e3cf" stroke="#8a4b2a" stroke-dasharray="2 4"/>` : ''}`;
film('en-schuim', 'Een glas cola met schuim is vol, maar er zit minder drinken in. Voor evenveel cola heb je een groter glas nodig.', 180, {},
  ['Dit glas is vol cola.', { g: ['glas', 90, 140, { v: .8, sch: 0 }], t: T(90, 166, 'alles is drinken') }],
  ['Dit glas is even vol, maar een deel is schuim. Je drinkt minder.', { g: ['glas', 90, 140, { v: .8, sch: 0 }], t: T(90, 166, 'alles is drinken'), h: ['glas', 250, 140, { v: .6, sch: .2 }], u: T(250, 166, 'cola en schuim') }],
  ['Wil je evenveel cola, dan moet er meer in het glas. Zo moet er ook meer stroom door de kabel.', { g: ['glas', 90, 140, { v: .8, sch: 0 }], t: T(90, 166, 'arbeidsfactor 1'), h: ['glas', 250, 140, { v: .8, sch: .3 }], u: T(250, 166, 'lagere arbeidsfactor') }], { soorten: { glas } });

/* ---------- driefasen ---------- */
const top = 58, eff = top / Math.SQRT2;
film('en-effectief', 'Een wisselspanning met een hoge top laat een lamp even fel branden als een lagere gelijkspanning.', 200, { as: lijn(20, 90, 220, 0) },
  ['De spanning gaat op en neer. De top is hoog, maar die duurt maar heel even.', { w: ['golf', 20, 90, { l: 220, a: top, w: 110, v: 0 }], tp: T(130, 18, 'top') }],
  ['De lamp brandt niet op de top. Hij krijgt soms veel en soms niets.', { w: ['golf', 20, 90, { l: 220, a: top, w: 110, v: 30 }], tp: T(130, 18, 'top'), l: ['lamp', 300, 90, { aan: .7 }] }],
  ['Een gelijkmatige spanning van deze hoogte laat de lamp even fel branden. Dat heet de effectieve spanning.', { w: ['golf', 20, 90, { l: 220, a: top, w: 110, v: 0, k: '#c9b89a' }], e: ['lijn', 20, 90 - eff, { dx: 220, dy: 0, d: 3, k: '#195baf' }], et: T(130, 172, 'effectief = top gedeeld door 1,41'), l: ['lamp', 300, 90, { aan: .7 }] }]);
const M = [180, 112], pun = [[180, 24], [90, 176], [270, 176]];
film('en-rotonde', 'Drie wegen komen uit op één punt. Wat door de lijn komt, gaat helemaal door de tak.', 206, { c: ['bol', ...M, { r: 9, k: GEEL }], t: T(196, 100, 'sterpunt', { a: 'start' }) },
  ['Volg één lijn. Hij gaat over in één tak en komt uit in het sterpunt. Er is geen splitsing.', { a: ['stroom', 0, 0, { p: [pun[0], M], n: 5, v: 26, db: 3 }], l: T(160, 34, 'L1', { a: 'end' }) }],
  ['Zo gaat het bij alle drie. De stroom in de tak is dus dezelfde als in de lijn.', { ...rij(3, i => ['a' + (i || ''), ['stroom', 0, 0, { p: [pun[i], M], n: 5, v: 26, db: 3 }]]), l: T(160, 34, 'L1', { a: 'end' }), l2: T(76, 170, 'L2', { a: 'end' }), l3: T(284, 170, 'L3', { a: 'start' }) }]);
film('en-driekeer', 'Een tak in driehoek krijgt 1,73 keer de spanning en ook 1,73 keer de stroom. Samen is dat drie keer het vermogen.', 200, { g: lijn(20, 160, 320, 0) },
  ['In ster staat er een kleinere spanning over de tak. Noem die 1.', { u: ['staaf', 80, 160, { h: 40, b: 50, t: 'spanning', w: '1' }], i: ['staaf', 180, 160, { h: 40, b: 50, t: 'stroom', w: '1', k: BLAUW }], p: ['staaf', 290, 160, { h: 40, b: 50, t: 'vermogen', w: '1', k: GEEL }] }],
  ['In driehoek wordt de spanning 1,73 keer zo groot. Door dezelfde weerstand loopt dan ook 1,73 keer zoveel stroom.', { u: ['staaf', 80, 160, { h: 69, b: 50, t: 'spanning', w: '1,73' }], i: ['staaf', 180, 160, { h: 69, b: 50, t: 'stroom', w: '1,73', k: BLAUW }], p: ['staaf', 290, 160, { h: 40, b: 50, t: 'vermogen', w: '1', k: GEEL }] }],
  ['Vermogen is spanning keer stroom: 1,73 × 1,73 = 3.', { u: ['staaf', 80, 160, { h: 69, b: 50, t: 'spanning', w: '1,73' }], i: ['staaf', 180, 160, { h: 69, b: 50, t: 'stroom', w: '1,73', k: BLAUW }], p: ['staaf', 290, 160, { h: 120, b: 50, t: 'vermogen', w: '3', k: GEEL }] }]);
const rad = r => { const h0 = r.hoek; return `<circle r="62" fill="none" stroke="${INKT}" stroke-width="2"/>${[0, 1, 2].map(i => { const h = (-90 + h0 - i * 120) * Math.PI / 180, x = 62 * Math.cos(h), y = 62 * Math.sin(h); return `<path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="2.5"/><circle cx="${f(x)}" cy="${f(y)}" r="14" fill="${[VAK, BLAUW, GEEL][i]}" stroke="${INKT}" stroke-width="1.6"/>${letter(x, y + 5, 'L' + (i + 1), 14)}`; }).join('')}`; };
film('en-rad', 'Een draaiend rad met drie bakjes. Om de beurt is er één boven.', 200, { p: ['pijl', 300, 24, { dx: -96, dy: 0 }], b: T(304, 29, 'boven', { a: 'start', m: 14 }) },
  ['Zie de drie fasen als drie bakjes aan een rad. Nu is L1 bovenaan: L1 heeft zijn top.', { r: ['rad', 180, 108, { hoek: 0 }] }],
  ['Het rad draait een derde rondje. Nu is L2 boven.', { r: ['rad', 180, 108, { hoek: 120 }] }],
  ['Weer een derde rondje: L3 is boven. Eén rondje duurt 20 ms, dus een derde rondje duurt 20 : 3 = 6,7 ms.', { r: ['rad', 180, 108, { hoek: 240 }] }], { soorten: { rad } });
const trek = (l) => rij(3, i => { const h = (-90 + i * 120) * Math.PI / 180; return ['p' + i, ['pijl', 180 + 12 * Math.cos(h), 104 + 12 * Math.sin(h), { dx: l[i] * Math.cos(h), dy: l[i] * Math.sin(h), k: ['#c2410c', '#195baf', '#8a5a00'][i] }]]; });
film('en-ring', 'Drie mensen trekken even hard aan een ring, in drie richtingen. De ring blijft op zijn plek.', 200, {},
  ['Eén persoon trekt aan een ring. De ring gaat naar boven.', { r: ['bol', 180, 70, { r: 12, k: GEEL }], p0: ['pijl', 180, 58, { dx: 0, dy: -40, k: '#c2410c' }] }],
  ['Nu trekken er drie, even hard en precies verdeeld over de cirkel. De ring blijft in het midden.', { r: ['bol', 180, 104, { r: 12, k: GEEL }], ...trek([66, 66, 66]) }],
  ['Samen is de trekkracht nul. Zo heffen de drie spanningen elkaar ook steeds op.', { r: ['bol', 180, 104, { r: 12, k: GEEL }], ...trek([66, 66, 66]), t: T(292, 60, 'samen 0', { m: 18 }) }]);

/* ---------- faseverschil ---------- */
const zaag = r => { const u = Math.sin(klok.s * 3), k = Math.abs(Math.cos(klok.s * 3)); return `<rect x="-60" y="10" width="120" height="34" fill="#d8b98a" stroke="${INKT}" stroke-width="1.8"/><g transform="translate(${f(36 * u)} 0)"><path d="M-70 -4H60V8${Array.from({ length: 13 }, (_, i) => `l-5 6l-5 -6`).join('')}z" fill="${GRIJS}" stroke="${INKT}" stroke-width="1.5"/><path d="M60 -10h26v22H60z" fill="${VAK}" stroke="${INKT}" stroke-width="1.8"/></g>${Array.from({ length: 6 }, (_, i) => { const v = (klok.s * 1.2 + i / 6) % 1; return `<circle cx="${f(-14 + i * 6)}" cy="${f(46 + 34 * v)}" r="2.4" fill="#a57a4c" opacity="${f(k * (1 - v))}"/>`; }).join('')}`; };
film('en-zaag', 'Een zaag maakt zaagsel als hij heen gaat en ook als hij teruggaat.', 170, { z: ['zaag', 170, 60, {}] },
  ['Een zaag gaat heen en weer. Bij heen gaan maakt hij zaagsel.', { t: T(180, 160, 'heen: zaagsel') }],
  ['Bij teruggaan maakt hij ook zaagsel. Er komt nooit zaagsel terug in het hout.', { t: T(180, 160, 'heen én terug: zaagsel') }],
  ['Zo geeft wisselstroom in een weerstand altijd warmte, welke kant hij ook op gaat.', { t: T(180, 160, 'min × min = plus') }], { soorten: { zaag } });
const KP = 5, kar = r => { const w = 2 * Math.PI / KP, F = Math.cos(w * klok.s), v = Math.sin(w * klok.s), x = -40 * Math.cos(w * klok.s); return `<path d="M-150 40H150" stroke="${INKT}" stroke-width="2.5"/><g transform="translate(${f(x)} 0)"><rect x="-36" y="-8" width="72" height="34" fill="${GRIJS}" stroke="${INKT}" stroke-width="1.8"/>${letter(0, 14, 'zwaar')}<circle cx="-22" cy="32" r="8" fill="${INKT}"/><circle cx="22" cy="32" r="8" fill="${INKT}"/><path d="M0 -20h${f(56 * F)}m${F > 0 ? -8 : 8} -6l${F > 0 ? 8 : -8} 6l${F > 0 ? -8 : 8} 6" fill="none" stroke="#c2410c" stroke-width="3.4" stroke-linejoin="round" opacity="${Math.abs(F) < .12 ? 0 : 1}"/><path d="M0 -40h${f(56 * v)}m${v > 0 ? -8 : 8} -6l${v > 0 ? 8 : -8} 6l${v > 0 ? -8 : 8} 6" fill="none" stroke="#195baf" stroke-width="3.4" stroke-dasharray="7 4" stroke-linejoin="round" opacity="${Math.abs(v) < .12 ? 0 : 1}"/></g>`; };
film('en-kar', 'Een zware kar die heen en weer wordt geduwd. De duw is eerst groot, de snelheid komt later.', 190, { k: ['kar', 180, 80, {}], a: T(20, 150, 'duw = spanning', { a: 'start', k: '#c2410c' }), b: T(20, 174, 'snelheid = stroom (streepjes)', { a: 'start', k: '#195baf' }) },
  ['Je duwt een zware kar heen en weer. Bij het begin duw je hard, maar hij rijdt nog niet.', {}],
  ['De kar krijgt pas later zijn grootste snelheid. Op dat moment duw je al bijna niet meer.', {}],
  ['Een spoel werkt net zo: de stroom komt langzaam op gang en loopt achter op de spanning.', {}], { soorten: { kar } });
film('en-vullen', 'Water stroomt een bak in. De stroom is er meteen, het peil stijgt daarna.', 190, { t1: T(90, 178, 'stroom'), t2: T(230, 178, 'peil = spanning') },
  ['De bak is leeg. Je zet de kraan open: het water stroomt meteen hard.', { b: ['bak', 230, 160, { b: 110, h: 100, peil: 4 }], s: ['stroom', 0, 0, { p: [[40, 40], [200, 40], [200, 150]], n: 12, v: 70, draad: 0 }] }],
  ['Het peil stijgt pas doordat er water in stroomt. Het peil komt dus later.', { b: ['bak', 230, 160, { b: 110, h: 100, peil: 50 }], s: ['stroom', 0, 0, { p: [[40, 40], [200, 40], [200, 110]], n: 8, v: 45, draad: 0 }] }],
  ['De bak is vol. Er stroomt niets meer, terwijl het peil het hoogst is. Zo loopt bij de condensator de stroom voor.', { b: ['bak', 230, 160, { b: 110, h: 100, peil: 92 }], s: ['stroom', 0, 0, { p: [[40, 40], [200, 40], [200, 66]], n: 0, v: 0, draad: 0 }] }]);

/* ---------- arbeidsfactor ---------- */
const boot = r => `<path d="M-44 -8H44L32 14H-34z" fill="${VAK}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/><rect x="-20" y="-24" width="30" height="16" fill="#fff" stroke="${INKT}" stroke-width="1.6"/><path d="M-60 ${f(14 + Math.sin(klok.s * 3))}q15 -7 30 0t30 0t30 0t30 0" fill="none" stroke="#195baf" stroke-width="2"/>`;
film('en-boot', 'Iemand trekt schuin aan een boot. Een deel van de kracht trekt vooruit, een deel opzij.', 200, { w: ['blok', 180, 60, { b: 356, h: 6, k: GRIJS, rond: 1 }], k: T(60, 48, 'kade') },
  ['Je trekt vanaf de kade aan een boot. Het touw loopt schuin.', { b: ['boot', 90, 140, {}], p: ['persoon', 220, 58, { arm: -40, arm2: -40, g: .8 }], s: ['lijn', 124, 130, { dx: 84, dy: -92 }] }],
  ['Alleen het stuk langs het water trekt de boot vooruit. Dat is het nuttige deel: P.', { b: ['boot', 90, 140, {}], s: ['pijl', 124, 130, { dx: 80, dy: -60, k: INKT }], v: ['pijl', 124, 130, { dx: 80, dy: 0, k: '#c2410c' }], l: T(214, 136, 'P', { m: 18, k: '#c2410c', a: 'start' }), l3: T(148, 88, 'S', { m: 18 }) }],
  ['Het stuk opzij helpt niet, maar je voelt het wel in je armen: Q. Bij 4 vooruit en 3 opzij trek je met 5.', { b: ['boot', 90, 140, {}], s: ['pijl', 124, 130, { dx: 80, dy: -60, k: INKT }], v: ['pijl', 124, 130, { dx: 80, dy: 0, k: '#c2410c' }], q: ['pijl', 204, 130, { dx: 0, dy: -60, k: '#195baf' }], l: T(188, 151, 'P = 4', { k: '#c2410c' }), l2: T(214, 106, 'Q = 3', { k: '#195baf', a: 'start' }), l3: T(136, 88, 'S = 5', {}) }], { soorten: { boot } });
const bal = r => { const u = (Math.sin(klok.s * 2.4) + 1) / 2; return `<circle cx="${f(r.van + (r.naar - r.van) * u)}" cy="${f(-40 * 4 * u * (1 - u))}" r="9" fill="${GEEL}" stroke="${INKT}" stroke-width="1.8"/>`; };
film('en-overgooien', 'Een kind gooit een bal over. Eerst helemaal naar de overkant, daarna met iemand vlakbij.', 190, { g: lijn(10, 141, 340, 0), a: ['persoon', 320, 140, { arm: -110, k: VAK }], la: T(320, 166, 'motor') },
  ['Een motor gooit steeds een beetje energie terug en vangt het weer. Dat gaat heen en weer over de hele kabel.', { b: ['persoon', 40, 140, { arm: 110, k: GRIJS }], lb: T(40, 166, 'net'), k: ['bal', 0, 90, { van: 56, naar: 302 }] }],
  ['Zet een condensator naast de motor. Die vangt de bal op en gooit hem terug.', { b: ['persoon', 40, 140, { k: GRIJS }], lb: T(40, 166, 'net'), c: ['persoon', 220, 140, { arm: 110, k: BLAUW }], lc: T(220, 166, 'condensator'), k: ['bal', 0, 90, { van: 236, naar: 302 }] }],
  ['De kabel hoeft alleen nog te brengen wat de motor echt gebruikt. De stroom in de kabel wordt kleiner.', { b: ['persoon', 40, 140, { k: GRIJS }], lb: T(40, 166, 'net'), c: ['persoon', 220, 140, { arm: 110, k: BLAUW }], lc: T(220, 166, 'condensator'), k: ['bal', 0, 90, { van: 236, naar: 302 }], p: ['pijl', 64, 40, { dx: 220, dy: 0 }], t: T(174, 28, 'alleen wat nodig is', { k: BRUIN }) }], { soorten: { bal } });

/* ---------- harmonischen ---------- */
const som = r => `<path d="${Array.from({ length: 101 }, (_, i) => { const u = i / 100 * 4 * Math.PI; return `${i ? 'L' : 'M'}${f(i * 3)} ${f(-(r.a1 * Math.sin(u) + r.a3 * Math.sin(3 * u)))}`; }).join('')}" fill="none" stroke="${r.k}" stroke-width="3"/>`;
film('en-rimpel', 'Een grote golf en een kleine snelle golf worden opgeteld. De som krijgt een andere vorm.', 210, {},
  ['Dit is de grote golf: de grondgolf.', { a: ['som', 30, 70, { a1: 40, a3: 0, k: '#c2410c' }], t: T(180, 200, 'grondgolf') }],
  ['Er komt een kleine golf bij die drie keer zo snel op en neer gaat.', { a: ['som', 30, 70, { a1: 40, a3: 0, k: '#c2410c' }], b: ['som', 30, 155, { a1: 0, a3: 16, k: '#195baf' }], t: T(180, 200, 'grondgolf en derde harmonische') }],
  ['Tel ze op elk moment op. De mooie golf krijgt hobbels: hij is vervormd.', { a: ['som', 30, 70, { a1: 40, a3: 16, k: '#c2410c' }], b: ['som', 30, 155, { a1: 0, a3: 16, k: '#195baf' }], t: T(180, 200, 'samen: vervormde stroom') }], { soorten: { som } });
const hap = (n, h) => rij(12, i => ['b' + i, ['blok', 60 + (i % n) * 22 + (12 - n) * (i % n < n / 2 ? 0 : 0), 140 - Math.floor(i / n) * 22, { b: 20, h: 20, k: BLAUW }]]);
film('en-pulsen', 'Twaalf blokjes stroom, eerst breed en laag, daarna smal en hoog. Het zijn er evenveel.', 180, { g: lijn(40, 152, 280, 0), t: T(180, 172, 'tijd →') },
  ['De oplader heeft 12 blokjes lading nodig. Verspreid over de tijd blijft de stroom laag.', hap(12)],
  ['Nu mag hij maar heel kort laden. Dezelfde 12 blokjes moeten door een smalle poort.', hap(4)],
  ['Nog korter: de piek wordt hoger. Zo ontstaan smalle, hoge stroompulsen.', hap(2)]);

/* ---------- laadpalen ---------- */
const slang = (n) => rij(n, i => ['s' + i, ['stroom', 0, 0, { p: [[30, 30 + i * 22], [150 + i * 40, 30 + i * 22], [150 + i * 40, 110]], n: 9, v: 60, db: 6, dk: GRIJS, r: 4 }]]);
film('en-slangen', 'Een zwembad vult drie keer zo snel met drie slangen.', 190, { t: T(200, 182, 'dezelfde tijd') },
  ['Eén slang vult het bad. Dat is laden met één fase.', { ...slang(1), b: ['bak', 200, 160, { b: 180, h: 62, peil: 14 }] }],
  ['Leg er drie slangen in. Door elke slang stroomt evenveel als eerst.', { ...slang(3), b: ['bak', 200, 160, { b: 180, h: 62, peil: 14 }] }],
  ['Na dezelfde tijd zit er drie keer zoveel in het bad.', { ...slang(3), b: ['bak', 200, 160, { b: 180, h: 62, peil: 42 }] }]);
film('en-laden', 'Tien blokjes energie komen uit het net. Acht bereiken de accu, twee worden warmte.', 180, { a: ['auto', 280, 140, { g: 1.5 }], g: lijn(10, 141, 340, 0) },
  ['Uit het net komen 10 blokjes van 1 kWh.', { ...blokjes('p', 10, 5, 30, 84), t: T(74, 116, '10 kWh') }],
  ['Bij 80% rendement komen er 8 in de accu. De andere 2 worden warmte.', { ...blokjes('p', 8, 4, 248, 74), p8: ['blok', 74, 40, { b: 19, h: 19, k: VAK }], p9: ['blok', 96, 40, { b: 19, h: 19, k: VAK }], t: T(85, 76, 'warmte', { k: BRUIN }), u: T(280, 34, '8 kWh') }],
  ['Voor de laadtijd tel je dus alleen de 8 die in de accu komen. Daarom duurt laden langer dan je denkt.', { ...blokjes('p', 8, 4, 248, 74), p8: ['blok', 74, 40, { b: 19, h: 19, k: VAK }], p9: ['blok', 96, 40, { b: 19, h: 19, k: VAK }], t: T(85, 76, 'warmte', { k: BRUIN }), u: T(280, 34, '8 kWh'), v: ['oordeel', 330, 34, { ja: 1 }] }]);
const kop = r => `<path d="M-15 -34L-12 0H12L15 -34" fill="#fff" stroke="${INKT}" stroke-width="2"/><path d="M${f(-12 - 3 * r.v)} ${f(-34 * r.v)}L-12 0H12L${f(12 + 3 * r.v)} ${f(-34 * r.v)}z" fill="#f4b03c"/>`;
film('en-delen', 'Een kan limonade wordt eerlijk verdeeld over vier glazen. Niemand krijgt een vol glas.', 170, {},
  ['Er is 60 cL limonade. Vier kinderen willen ieder een vol glas van 25 cL.', { k: ['bak', 60, 130, { b: 60, h: 90, peil: 72, k: '#f4b03c' }], ...rij(4, i => ['g' + i, ['kop', 150 + i * 50, 130, { v: 0 }]]), t: T(60, 156, '60 cL') }],
  ['Dat past niet: samen willen ze 100 cL. Dus krijgt ieder evenveel: 60 : 4 = 15 cL.', { k: ['bak', 60, 130, { b: 60, h: 90, peil: 2, k: '#f4b03c' }], ...rij(4, i => ['g' + i, ['kop', 150 + i * 50, 130, { v: .6 }]]), t: T(60, 156, 'leeg'), u: T(225, 156, 'ieder 15 cL') }],
  ['Een laadplein doet hetzelfde met ampères. Iedere auto laadt, maar langzamer.', { ...rij(4, i => ['g' + i, ['auto', 60 + i * 80, 110, { g: .9 }]]), ...rij(4, i => ['w' + i, T(60 + i * 80, 140, '15 A')]) }], { soorten: { kop } });

/* ---------- netbalancering ---------- */
const bad = (pin, puit, peil, extra = {}) => ({ b: ['bak', 180, 140, { b: 170, h: 80, peil }], i: ['stroom', 0, 0, { p: [[40, 30], [130, 30], [130, 136 - peil]], n: pin, v: 60, db: 0, draad: 0 }], u: ['stroom', 0, 0, { p: [[240, 146], [240, 170], [340, 170]], n: puit, v: 50, draad: 0 }], ...extra });
film('en-badkuip', 'Een bad met een kraan en een afvoer. Alleen als er evenveel in als uit gaat, blijft het peil gelijk.', 200, { a: T(44, 16, 'opwek', { a: 'start' }), c: T(340, 194, 'verbruik', { a: 'end' }) },
  ['Er stroomt evenveel in als uit. Het peil blijft gelijk: het net is in balans.', bad(6, 6, 40)],
  ['De zon schijnt fel: er stroomt meer in dan uit. Het peil stijgt.', bad(12, 6, 70)],
  ['Een accu of een buurland vangt het teveel op. Dan klopt het weer.', bad(12, 6, 40, { e: ['bak', 320, 90, { b: 60, h: 50, peil: 34, k: GROEN }], el: T(330, 22, 'accu'), es: ['stroom', 0, 0, { p: [[266, 100], [276, 34], [308, 34], [308, 60]], n: 5, v: 45, draad: 0 }] })]);
const molen = r => `<path d="M0 0V74" stroke="${INKT}" stroke-width="5"/><g transform="rotate(${f(klok.s * r.v % 360)})">${[0, 120, 240].map(h => `<path d="M0 0Q12 -26 2 -50Q-6 -26 0 0z" fill="${r.k || VAK}" stroke="${INKT}" stroke-width="1.6" transform="rotate(${h})"/>`).join('')}</g><circle r="5" fill="${INKT}"/>`;
const fietser = r => { const h = klok.s * r.v, w = x => `<circle cx="${x}" r="15" fill="#fff" stroke="${INKT}" stroke-width="2.4"/><path d="M${f(x - 15 * Math.cos(h))} ${f(-15 * Math.sin(h))}L${f(x + 15 * Math.cos(h))} ${f(15 * Math.sin(h))}M${f(x + 15 * Math.sin(h))} ${f(-15 * Math.cos(h))}L${f(x - 15 * Math.sin(h))} ${f(15 * Math.cos(h))}" stroke="${INKT}" stroke-width="1.4"/>`; return `<g transform="rotate(${f(r.h || 0)})">${w(-24)}${w(24)}<path d="M-24 0L-8 -24H16L24 0M-8 -24L2 0L16 -24M2 0H-24M-12 -30h10M16 -24l-2 -10h8" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M-7 -31L${f(2 + 7 * Math.cos(h))} ${f(7 * Math.sin(h))}" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><path d="M-7 -32L4 -58L18 -34" fill="none" stroke="${INKT}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="7" cy="-68" r="8" fill="#f3d3b3" stroke="${INKT}" stroke-width="1.6"/></g>`; };
film('en-vijftig', 'Een fietser rijdt een helling op. Zonder extra kracht gaan de trappers langzamer rond.', 180, {},
  ['Op een vlakke weg trap je in een vast ritme. Het stroomnet heeft ook een vast ritme: 50 hertz.', { g: lijn(10, 131, 340, 0), b: ['fietser', 120, 114, { v: 5 }], t: T(270, 60, '50 Hz', { m: 20 }) }],
  ['Nu komt er een helling. Trap je even hard, dan gaan je benen langzamer. Zo zakt het ritme van het net als er te veel wordt gevraagd.', { g: lijn(10, 160, 340, -60), b: ['fietser', 170, 115, { v: 2, h: -10 }], t: T(290, 40, 'lager dan 50 Hz', { m: 15 }) }],
  ['Pas als je harder trapt, komt het ritme terug. In het net levert een centrale of accu dan snel meer.', { g: lijn(10, 160, 340, -60), b: ['fietser', 220, 106, { v: 5, h: -10 }], t: T(90, 40, '50 Hz', { m: 20 }), p: ['pijl', 262, 70, { dx: 44, dy: -8 }] }], { soorten: { fietser } });
const gat = (n) => rij(12, i => ['g' + i, ['blok', 48 + (i % 6) * 26, 110 - Math.floor(i / 6) * 26, { b: 23, h: 23, k: i < n[0] ? GROEN : i < n[1] ? BLAUW : WIT, streep: i >= n[1] ? 1 : 0 }]]);
film('en-gat', 'Een tekort van twaalf vakjes wordt eerst gevuld door de opslag en dan door import. Er blijft een stukje open.', 170, { l1: ['blok', 240, 60, { b: 18, h: 18, k: GROEN }], t1: T(256, 65, 'opslag', { a: 'start' }), l2: ['blok', 240, 90, { b: 18, h: 18, k: BLAUW }], t2: T(256, 95, 'import', { a: 'start' }), l3: ['blok', 240, 120, { b: 18, h: 18, k: WIT, streep: 1 }], t3: T(256, 125, 'nog tekort', { a: 'start' }) },
  ['Er is 12 MW te weinig. Elk leeg vakje is 1 MW.', { ...gat([0, 0]), t: T(113, 150, 'tekort 12 MW') }],
  ['De opslag levert 5 MW. Meer kan hij niet.', { ...gat([5, 5]), t: T(113, 150, 'tekort 7 MW') }],
  ['Uit een buurregio komt nog 4 MW. Er blijft 12 − 5 − 4 = 3 MW over.', { ...gat([5, 9]), t: T(113, 150, 'tekort 3 MW') }]);
film('en-buren', 'In het ene land waait het niet, in het andere wel. Over een dikkere kabel komt meer stroom.', 200, { a: ['molen', 80, 80, { v: 0 }], b: ['molen', 280, 80, { v: 150 }], g: lijn(10, 155, 340, 0), t1: T(80, 188, 'geen wind'), t2: T(280, 188, 'veel wind') },
  ['Hier staat de molen stil. In een ander land waait het juist hard.', {}],
  ['Een kabel tussen de landen brengt een deel hierheen.', { k: ['stroom', 0, 0, { p: [[262, 120], [98, 120]], n: 4, v: 40, db: 4, dk: GRIJS }] }],
  ['Met een dikkere kabel kan er meer stroom over. Hoe groter het gebied, hoe vaker het érgens waait.', { k: ['stroom', 0, 0, { p: [[262, 120], [98, 120]], n: 12, v: 40, db: 15, dk: GRIJS }] }], { soorten: { molen } });
film('en-kwkwh', 'Een kraan vult een kleine en een grote bak. De kleine bak is snel vol.', 190, { t1: T(90, 180, 'kleine opslag'), t2: T(260, 180, 'grote opslag') },
  ['Twee bakken met dezelfde kraan. Hoe hard de kraan stroomt, is het vermogen (MW).', { a: ['bak', 90, 158, { b: 50, h: 60, peil: 10 }], b: ['bak', 260, 158, { b: 130, h: 90, peil: 4 }], s: ['stroom', 0, 0, { p: [[90, 10], [90, 140]], n: 8, v: 60, draad: 0 }], u: ['stroom', 0, 0, { p: [[260, 10], [260, 146]], n: 8, v: 60, draad: 0 }] }],
  ['Hoeveel erin past, is de energie (MWh). De kleine bak is al vol. Daar kan niets meer bij.', { a: ['bak', 90, 158, { b: 50, h: 60, peil: 57 }], b: ['bak', 260, 158, { b: 130, h: 90, peil: 22 }], s: ['stroom', 0, 0, { p: [[90, 10], [90, 90]], n: 0, v: 0, draad: 0 }], u: ['stroom', 0, 0, { p: [[260, 10], [260, 130]], n: 8, v: 60, draad: 0 }], v: T(90, 84, 'vol', { m: 18 }) }],
  ['De grote bak kan nog lang door. De kraan is hetzelfde, de ruimte niet.', { a: ['bak', 90, 158, { b: 50, h: 60, peil: 57 }], b: ['bak', 260, 158, { b: 130, h: 90, peil: 66 }], u: ['stroom', 0, 0, { p: [[260, 10], [260, 86]], n: 6, v: 60, draad: 0 }], v: T(90, 84, 'vol', { m: 18 }) }]);
const bidon = r => `<path d="M-13 -58H13V0H-13z" fill="#fff" stroke="${INKT}" stroke-width="2"/><rect x="-6" y="-68" width="12" height="10" fill="${VAK}" stroke="${INKT}" stroke-width="1.6"/><rect x="-12" y="${f(-56 * r.v)}" width="24" height="${f(56 * r.v)}" fill="${BLAUW}"/>`;
const loper = (x, y, v, id) => ({ ['p' + id]: ['persoon', x, y, { loop: 1, g: .9, arm: 60, arm2: -60 }], ['b' + id]: ['bidon', 330, y, { v }] });
film('en-bidon', 'Twee lopers met een bidon. De een drinkt alles meteen op, de ander drinkt kleine slokjes.', 200, { g: lijn(10, 87, 290, 0), h: lijn(10, 181, 290, 0) },
  ['Twee lopers starten met een volle bidon.', { ...loper(40, 86, 1, 1), ...loper(40, 180, 1, 2) }],
  ['De bovenste drinkt meteen veel. De onderste neemt kleine slokjes.', { ...loper(150, 86, .15, 1), ...loper(150, 180, .6, 2) }],
  ['Bij de laatste kilometer is de bovenste bidon leeg. De onderste heeft nog wat. Een zuinige regelaar doet hetzelfde met de opslag.', { ...loper(260, 86, 0, 1), ...loper(260, 180, .25, 2) }], { soorten: { bidon } });

/* ---------- netcongestie ---------- */
const file = r => { const n = Math.round(r.n), V = 300, d = V / n; return Array.from({ length: n }, (_, i) => { const x = ((i * d + r.v * klok.s) % V + V) % V, k = Math.min(1, x / 12, (V - x) / 12); return `<g transform="translate(${f(x - 150)} 0)" opacity="${f(Math.max(0, k))}"><rect x="-13" y="-7" width="26" height="14" rx="4" fill="${i % 2 ? BLAUW : VAK}" stroke="${INKT}" stroke-width="1.5"/><rect x="${r.v < 0 ? -9 : 3}" y="-5" width="6" height="10" fill="#fff"/></g>`; }).join(''); };
const weg = { w: ['blok', 180, 80, { b: 340, h: 34, k: '#cbd2dc', rond: 2 }] };
film('en-file', 'Een weg met weinig auto’s stroomt door. Komen alle auto’s tegelijk, dan ontstaat er een file.', 150, weg,
  ['Zie de kabel als een weg. Overdag rijden er weinig auto’s. Alles past.', { f: ['file', 180, 80, { n: 4, v: 60 }], t: T(180, 130, 'overdag') }],
  ['Rond zes uur wil iedereen tegelijk. De weg is even breed gebleven.', { f: ['file', 180, 80, { n: 10, v: 6 }], t: T(180, 130, 'avondpiek: de kabel is vol') }],
  ['In het echt remt stroom niet af. De kabel wordt dan te warm, en dat mag niet.', { f: ['file', 180, 80, { n: 10, v: 6 }], h: ['thermo', 40, 42, { v: .9, h: 34 }], t: T(180, 130, 'te veel stroom = te warm') }], { soorten: { file } });
const uren = h => rij(8, i => ['s' + i, ['staaf', 45 + i * 38, 140, { h: h[i] * 15, b: 32 }]]);
film('en-spreiden', 'Zestien blokken laadvermogen: eerst in een hoge piek, daarna uitgesmeerd over de nacht.', 180, { g: lijn(20, 140, 320, 0), k: ['lijn', 20, 95, { dx: 320, dy: 0, d: 3, k: '#b3261e', streep: 1 }], kt: T(338, 88, 'grens van de kabel', { a: 'end' }), t0: T(45, 162, '18 u'), t1: T(311, 162, '6 u') },
  ['Alle auto’s laden meteen als ze thuiskomen. De piek komt boven de grens uit.', uren([6, 6, 4, 0, 0, 0, 0, 0])],
  ['Laat een deel wachten tot later in de nacht. De staven zakken onder de grens.', uren([2, 2, 2, 2, 2, 2, 2, 2])],
  ['Tel na: 6 + 6 + 4 = 16 en 8 × 2 = 16. De auto’s krijgen evenveel energie. Alleen het tijdstip verschilt.', { ...uren([2, 2, 2, 2, 2, 2, 2, 2]), v: ['oordeel', 180, 40, { ja: 1 }] }]);
film('en-terug', 'Overdag gaat de stroom van de huizen met zonnepanelen terug het net in. Ook dan kan de weg vol raken.', 190, { w: ['blok', 180, 120, { b: 340, h: 34, k: '#cbd2dc', rond: 2 }], h: ['huis', 320, 96, {}], n: T(40, 160, 'net'), m: T(320, 160, 'wijk') },
  ['’s Avonds gaan de auto’s van het net naar de wijk.', { f: ['file', 180, 120, { n: 6, v: 50 }] }],
  ['Overdag schijnt de zon op alle daken. Nu rijdt alles de andere kant op.', { z: ['zon', 250, 44, { r: 16 }], f: ['file', 180, 120, { n: 6, v: -50 }] }],
  ['Zijn het er te veel, dan is de weg ook in die richting vol. Het is dezelfde kabel, met dezelfde grens.', { z: ['zon', 250, 44, { r: 16 }], f: ['file', 180, 120, { n: 10, v: -6 }] }], { soorten: { file } });

const snap = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'tf-flux': { snap: snap('De twee spoelen raken elkaar niet. Hoe komt de energie dan over? Denk aan een magneet die je heen en weer beweegt bij een spoel. Dan ontstaat er <b>spanning</b> in die spoel. De eerste spoel van de transformator speelt voor magneet.', 'en-magneet', 'Dit werkt alleen als het magnetisme steeds verandert. Daarom is wisselspanning nodig.'),
    voorkennis: [{ naar: '../magnetismelab/index.html', tekst: 'Magnetisme', waarom: 'Daar zie je hoe een bewegende magneet spanning maakt in een spoel.' }] },
  'tf-windingen': { snap: snap('Beide spoelen zitten om dezelfde kern. Daarom krijgt <b>elke winding</b> evenveel spanning, in beide spoelen. Je telt dus gewoon windingen. Neem een kleine transformator met 10 en 4 windingen.', 'en-winding') },
  'tf-belasting': { snap: snap('Een transformator maakt geen energie. Hij geeft energie door, en een beetje gaat verloren als warmte. Tel de blokjes maar na.', 'en-verlies', 'Wat eruit komt plus de warmte is altijd evenveel als wat erin gaat.') },
  'tf-omhoog': { geen: 'zelfde regel als bij Tel de windingen, nu met meer windingen rechts' },
  'tf-stroom': { snap: snap('Meer spanning maar minder stroom, hoe kan dat? Zie stroom als dragers en spanning als het aantal pakketjes dat iedere drager meeneemt.', 'en-dragers', 'Hetzelfde vermogen kan dus met weinig stroom, als de spanning maar hoog is.') },
  'tf-verlies': { snap: snap('Er zijn twee soorten verlies. Het <b>kernverlies</b> is er altijd, ook als er niets is aangesloten. Het <b>koperverlies</b> komt erbij zodra er stroom loopt. Vergelijk het met een auto.', 'en-stationair', 'Daarom kost een oplader die leeg in het stopcontact zit ook een klein beetje energie.') },
  'tr-centrale': { snap: snap('Waarom moet de centrale méér leveren dan de huizen gebruiken? Omdat er onderweg iets weglekt.', 'en-emmer', 'Bij een kabel lekt er geen stroom weg. Een deel van de <b>energie</b> wordt warmte. De centrale moet dat extra leveren.') },
  'tr-hoog': { snap: snap('De warmte in een kabel hangt af van I<sup>2</sup>: de stroom <b>keer zichzelf</b>. Een beetje meer stroom geeft dus veel meer warmte.', 'en-kwadraat', 'Een hoge spanning maakt de stroom klein. Zo blijft de kabel koel.') },
  'tr-laag': { meer: snap('Als hoge spanning zo zuinig is, waarom komt er dan geen 380 kV uit het stopcontact? Bij zo’n spanning springt er een vonk door meters lucht. Dat is levensgevaarlijk en er past geen stekker op. Daarom gaat de spanning in stappen omlaag, zo dicht mogelijk bij je huis.', 'en-trap') },
  'tr-kort': { geen: 'één duidelijke rekenregel' },
  'tr-lang': { geen: 'recht evenredig verband, het beeld laat het zien' },
  'tr-factor': { snap: snap('Een lagere <b>arbeidsfactor</b> betekent dat een deel van de stroom niets nuttigs doet. Vergelijk het met cola en schuim.', 'en-schuim', 'De kabel wordt warm van alle stroom, dus ook van het ‘schuim’.') },
  'df-nul': { snap: snap('Er staan twee getallen: 231 V en 327 V. Toch is het dezelfde spanning. De ene is de <b>top</b>, de andere de <b>effectieve</b> waarde.', 'en-effectief', 'Staat er alleen ‘230 V’, dan is dat de effectieve waarde.') },
  'df-ster': { snap: snap('Waarom is de stroom in de tak even groot als in de lijn? Kijk of de stroom ergens kan <b>splitsen</b>.', 'en-rotonde', 'Bij driehoek splitst elke lijn wel in twee takken. Daar zijn lijnstroom en takstroom dus verschillend.') },
  'df-driehoek': { snap: snap('De spanning over de tak wordt niet drie keer zo groot, maar het vermogen wel. Dat komt doordat de <b>stroom</b> meegroeit.', 'en-driekeer', 'Vergelijk altijd eerst de spanning over één tak.') },
  'df-tijdstip': { geen: 'aflezen in de grafiek' },
  'df-toppen': { snap: snap('De drie fasen doen precies hetzelfde, maar niet tegelijk. Ze komen om de beurt aan hun top.', 'en-rad', 'Een heel rondje is 360°. Een derde rondje is dus 120°.') },
  'df-som': { snap: snap('Drie spanningen van honderden volts, en toch is de som nul? Dat kan doordat er steeds een of twee negatief zijn. Stel je drie mensen voor die aan één ring trekken.', 'en-ring', 'Daarom hoeft er bij drie gelijke takken geen stroom terug door de nuldraad.') },
  'fv-weerstand': { snap: snap('Halverwege de periode draaien spanning én stroom om. Beide zijn dan negatief. Toch blijft het vermogen positief, want min keer min is plus. Denk aan een zaag.', 'en-zaag') },
  'fv-spoel': { snap: snap('Een spoel houdt verandering tegen. De stroom kan niet meteen meekomen. Dat lijkt op een zware kar die je heen en weer duwt.', 'en-kar', 'De kar in beweging heeft energie. Die geeft hij terug als hij afremt. Zo geeft de spoel ook energie terug.') },
  'fv-condensator': { snap: snap('Bij een condensator is het andersom dan bij de spoel. Eerst moet er lading in stromen. Pas daardoor komt er spanning. Kijk naar een bak die volloopt.', 'en-vullen') },
  'af-zonder': { snap: snap('Een arbeidsfactor van 0,80 zegt: van de stroom is maar een deel nuttig. Vergelijk het met een boot die je vanaf de kade trekt.', 'en-boot', 'De arbeidsfactor is hier P : S = 4 : 5 = 0,80. S noem je het schijnbare vermogen.') },
  'af-bijna': { snap: snap('De motor heeft de heen-en-weerstroom echt nodig. De condensator haalt die niet weg. Hij levert hem van dichtbij.', 'en-overgooien', 'Zo loopt er minder stroom door de lange kabel, terwijl de motor even hard werkt.') },
  'af-teveel': { geen: 'volgt uit de vorige stap; de meetwaarden laten het zien' },
  'ha-een': { geen: 'het beginpunt: één golf, één staaf' },
  'ha-som': { snap: snap('Hoe kan een golf uit meer golven bestaan? Kijk naar de zee: op een grote golf zitten vaak kleine rimpels. Je telt ze op elk punt bij elkaar op.', 'en-rimpel') },
  'ha-puls': { snap: snap('Veel opladers nemen maar heel even stroom op, steeds bij de top van de spanning. Dan moet alle lading in korte tijd naar binnen.', 'en-pulsen', 'Zo’n smalle piek lijkt niet op een golf. Je hebt veel harmonischen nodig om hem te maken.') },
  'la-een': { geen: 'één vermenigvuldiging' },
  'la-drie': { snap: snap('De stroom blijft 16 A en de spanning ook 230 V. Toch laadt de auto drie keer zo snel. Dat komt doordat er drie draden tegelijk leveren.', 'en-slangen') },
  'la-rendement': { snap: snap('Niet alles wat de paal levert, komt in de accu. Het rendement zegt welk deel aankomt. Neem een voorbeeld met 80%.', 'en-laden', 'Hoe lager het rendement, hoe meer blokjes je onderweg kwijtraakt.') },
  'la-drieautos': { geen: 'één optelling: drie keer 16 A' },
  'la-grens': { snap: snap('De regeling verdeelt de stroom eerlijk. Dat gaat net als met een kan limonade die te klein is.', 'en-delen', 'Komt er een auto bij, dan krijgt iedereen weer iets minder.') },
  'la-zwaar': { geen: 'zelfde redenering als de vorige stap, met meer ruimte' },
  'nb-vergelijk': { snap: snap('In een kabel kun je geen stroom bewaren. Er moet op elk moment <b>evenveel in als uit</b>. Vergelijk het met een bad.', 'en-badkuip', 'Bij een tekort gebeurt het omgekeerde: dan moet er snel iets bij.'),
    meer: snap('Hoe merkt het net dat er te weinig is? Alle generatoren in Europa draaien in hetzelfde ritme: 50 keer per seconde. Vraagt iedereen meer, dan remmen ze een klein beetje af. Dat meten de netbeheerders de hele dag.', 'en-vijftig') },
  'nb-tekort': { snap: snap('Een tekort wordt in stukjes gevuld. Iedere hulp heeft een eigen maximum. Wat dan nog overblijft, is het resttekort.', 'en-gat', 'Trek de hulp dus één voor één van het tekort af.') },
  'nb-inter': { meer: snap('Waarom helpt een dikke kabel naar een ander land zo goed? Omdat het weer niet overal hetzelfde is.', 'en-buren', 'Een kabel tussen twee landen heet een <b>interconnectie</b>.') },
  'nb-vul': { snap: snap('MW en MWh lijken op elkaar, maar het zijn twee verschillende grenzen. Denk aan een kraan en een bak.', 'en-kwkwh', 'Een opslag kan dus genoeg vermogen hebben en toch snel vol zijn.') },
  'nb-ontlaad': { geen: 'dezelfde twee grenzen als bij Vul de opslag' },
  'nb-regelfactor': { snap: snap('Minder hard ingrijpen kan beter zijn. Dat klinkt gek, maar denk aan een loper met een bidon.', 'en-bidon', 'Wie in het begin zuinig is, kan aan het eind nog helpen.') },
  'nc-avond': { snap: snap('Netcongestie betekent: het is te druk op de kabel. Er is genoeg stroom, maar die past er niet allemaal <b>tegelijk</b> door.', 'en-file', 'Meer auto’s, warmtepompen en ovens tegelijk maken het drukker.') },
  'nc-spreid': { snap: snap('Slim laden is niet minder laden. Het is <b>op een ander moment</b> laden. Een auto staat de hele nacht stil, dus er is tijd genoeg.', 'en-spreiden') },
  'nc-deadline': { geen: 'een controlevraag bij de meetwaarden' },
  'nc-opwek': { snap: snap('Zonnepanelen maken stroom. Hoe kunnen ze dan een kabel te vol maken? Denk weer aan de weg.', 'en-terug', 'De grens van de kabel telt dus in twee richtingen.') },
  'nc-opslag': { geen: 'zelfde grenzen als bij Netbalancering' },
  'nc-voorraad': { geen: 'zelfde grenzen als bij Netbalancering' },
  vervolg: [{ naar: '../elektriciteit-in-huis/index.html', tekst: 'Elektriciteit in huis', waarom: 'Volg de stroom verder, van de meterkast naar het stopcontact.' },
    { naar: '../../techniek/duurzame-energielab/index.html', tekst: 'Zonnepanelen, wind en waterstof', waarom: 'Zie hoe de stroom voor dit net wordt opgewekt.' }]
};
