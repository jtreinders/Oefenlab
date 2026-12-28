/* Animaties onder de hulpknoppen van Starten met NaSk (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, f } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy) => ['pijl', x, y, { dx, dy }], R = `stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`, KARTON = '#c89a63', ROEST = '#a4532b', IJZER = '#aab3c2';
const strooi = (id, n, x, y, b, h, k, r = 5) => rij(n, i => { const q = id.charCodeAt(0); return [id + i, ['bol', x + ((i * 47 + q * 13) % 100) / 100 * b, y + ((i * 31 + 17 + q * 7) % 100) / 100 * h, { r, k, tril: 2 }]]; });
const glas = ['pad', 180, 170, { d: 'M-50 -120L-42 0H42L50 -120', b: 3 }];
const flesje = r => `<path d="M-9 -110h18v24q22 14 22 34V0h-62v-52q0 -20 22 -34z" fill="${r.k || BLAUW}" ${R}/><rect x="-11" y="-118" width="22" height="12" rx="3" fill="${WIT}" ${R}/>`;
const chocola = r => { const u = r.zacht; return `<path d="M-44 ${f(-22 + 12 * u)}q44 ${f(-18 * u)} 88 0v${f(22 - 6 * u)}q${f(10 * u)} ${f(8 * u)} 0 ${f(6 * u)}H-44q${f(-10 * u)} ${f(2 * u)} 0 ${f(-6 * u)}z" fill="#7a4a2b" ${R}/>${u < .3 ? `<path d="M-22 -22V0M0 -22V0M22 -22V0M-44 -11H44" stroke="${INKT}" stroke-width="1.4"/>` : ''}`; };
const spijker = r => `<path d="M-60 -5H44L62 0L44 5H-60z" fill="${IJZER}" ${R}/><rect x="-68" y="-13" width="9" height="26" rx="2" fill="${IJZER}" ${R}/>${Array.from({ length: Math.round(16 * r.roest) }, (_, i) => `<circle cx="${f(-62 + (i * 37) % 112)}" cy="${f(-4 + (i * 5) % 9)}" r="${4 + i % 3}" fill="${ROEST}"/>`).join('')}`;
const shirt = r => `<path d="M-40 -30L-16 -42Q0 -30 16 -42L40 -30L32 -8L22 -12V40H-22V-12L-32 -8z" fill="${r.nat > .5 ? '#7fa9d6' : WIT}" ${R}/>`;
const papier = () => `<rect x="-34" y="-44" width="68" height="88" fill="${WIT}" ${R}/><path d="M-22 -26h44M-22 -10h44M-22 6h30" stroke="${INKT}" stroke-width="2"/>`;
const handje = () => `<path d="M-30 -8h38l14 -12q8 -2 6 6l-8 10h24q8 4 0 9H-30z" fill="${HUID}" ${R}/>`;
const S = { soorten: { flesje, chocola, spijker, shirt, papier, handje } };

film('ns-melk', 'Verse melk wordt zuur. Er komen deeltjes van een nieuwe stof bij.', 200, { g: glas },
  ['Een glas verse melk. Melk bestaat uit stoffen, zoals water, vet en suiker.', { m: ['pad', 180, 170, { d: 'M-48 -90L-42 0H42L48 -90z', k: '#fffdf5' }], ...strooi('a', 10, 146, 92, 66, 70, BLAUW), t: T(180, 34, 'vers', { m: 18 }) }],
  ['Laat de melk te lang staan. Er ontstaat een stof die er eerst niet in zat. Die is oranje getekend.', { m: ['pad', 180, 170, { d: 'M-48 -90L-42 0H42L48 -90z', k: '#fffdf5' }], ...strooi('a', 8, 146, 92, 66, 70, BLAUW), ...strooi('n', 6, 150, 96, 60, 60, VAK), t: T(180, 34, 'nieuwe stof', { m: 18 }) }],
  ['Door die nieuwe stof smaakt de melk zuur. Daar gaat scheikunde over: nieuwe stoffen.', { m: ['pad', 180, 170, { d: 'M-48 -90L-42 0H42L48 -90z', k: '#f7efd2' }], ...strooi('a', 5, 146, 92, 66, 70, BLAUW), ...strooi('n', 14, 150, 96, 60, 60, VAK), t: T(180, 34, 'zuur', { m: 18 }) }], S);
const zwem = { b: ['bak', 180, 175, { b: 320, h: 90, peil: 62 }], p: ['persoon', 180, 158, { arm: 120, arm2: -120 }] };
film('ns-zwembad', 'Dezelfde foto van een zwembad met drie vragen. De vraag bepaalt het vak.', 200, zwem,
  ['Waarom krijg je spierpijn? Die vraag gaat over je lichaam. Dat is biologie.', { k: ['blok', 180, 34, { b: 240, h: 40, k: GEEL, t: 'spierpijn: biologie', m: 17 }], c: ['bol', 180, 126, { r: 34, k: 'none' }] }],
  ['Hoe hard duwt het water je omhoog? Die vraag gaat over kracht. Dat is natuurkunde.', { k: ['blok', 180, 34, { b: 260, h: 40, k: VAK, t: 'omhoog duwen: natuurkunde', m: 17 }], p1: P(130, 166, 0, -40), p2: P(230, 166, 0, -40) }],
  ['Welke stof maakt het water schoon? Die vraag gaat over stoffen. Dat is scheikunde.', { k: ['blok', 180, 34, { b: 260, h: 40, k: BLAUW, t: 'schoon water: scheikunde', m: 17 }], ...strooi('n', 14, 40, 124, 280, 40, WIT, 4) }], S);
const druppel = 'M0 -26Q20 2 0 12Q-20 2 0 -26z';
film('ns-bloed', 'Twee kringen: biologie en scheikunde. De vraag waarom bloed rood is, ligt in het stuk dat ze samen hebben.', 210, {},
  ['Waarom is bloed rood? Bloed hoort bij een levend lichaam: biologie.', { a: ['bol', 130, 105, { r: 84, k: GEEL }], ta: T(96, 70, 'biologie'), d: ['pad', 110, 120, { d: druppel, k: '#c0392b' }] }],
  ['De kleur komt door een stof met ijzer erin: scheikunde.', { a: ['bol', 130, 105, { r: 84, k: GEEL }], ta: T(92, 70, 'biologie'), b: ['bol', 236, 105, { r: 84, k: BLAUW, o: .75 }], tb: T(276, 70, 'scheikunde'), d: ['pad', 110, 120, { d: druppel, k: '#c0392b' }], e: ['bol', 266, 122, { r: 24, k: IJZER, t: 'ijzer', m: 14 }] }],
  ['Deze vraag past dus bij allebei. Het stuk in het midden heet biochemie.', { a: ['bol', 130, 105, { r: 84, k: GEEL }], ta: T(92, 70, 'biologie'), b: ['bol', 236, 105, { r: 84, k: BLAUW, o: .75 }], tb: T(276, 70, 'scheikunde'), d: ['pad', 183, 104, { d: druppel, k: '#c0392b' }], t: T(183, 146, 'biochemie', { m: 14 }) }], S);
film('ns-beker', 'Een beker van karton wordt een doos van karton. Het voorwerp verandert, het materiaal niet.', 200, {},
  ['Een beker van karton. Vóór “van” staat het voorwerp: de beker.', { v: ['pad', 180, 130, { d: 'M-34 -84L-24 0H24L34 -84z', k: KARTON }], a: T(130, 172, 'beker', { m: 20, k: '#c2410c' }), m: T(180, 172, 'van', { m: 20 }), b: T(234, 172, 'karton', { m: 20 }) }],
  ['Achter “van” staat waar het uit bestaat: karton. Dat is het materiaal.', { v: ['pad', 180, 130, { d: 'M-34 -84L-24 0H24L34 -84z', k: KARTON }], a: T(130, 172, 'beker', { m: 20 }), m: T(180, 172, 'van', { m: 20 }), b: T(234, 172, 'karton', { m: 20, k: '#c2410c' }) }],
  ['Maak je er een doos van? Het voorwerp is nu anders. Het materiaal is nog steeds karton.', { d: ['pad', 180, 130, { d: 'M-50 -60H34V0H-50zM-50 -60l16 -18h84l-16 18M34 0l16 -18v-60', k: KARTON }], a: T(130, 172, 'doos', { m: 20 }), m: T(180, 172, 'van', { m: 20 }), b: T(234, 172, 'karton', { m: 20 }) }], S);
film('ns-laars', 'Rubber rekt mee, houdt water tegen en is stroef. Een klein stukje rubber kan dat ook.', 200, {},
  ['Trek aan rubber: het rekt mee. Dat kan het materiaal. Het is dus een eigenschap.', { r: ['blok', 180, 90, { b: 200, h: 24, k: VAK, rond: 10 }], a: P(76, 90, -40, 0), b: P(284, 90, 40, 0), t: T(180, 150, 'rekt mee') }],
  ['Rubber houdt ook water tegen. Daarom maak je er laarzen van.', { l: ['pad', 180, 150, { d: 'M-30 -110H14V-34Q50 -32 52 0H-30z', k: VAK }], w: ['stroom', 0, 0, { p: [[250, 20], [228, 70], [262, 130]], n: 9, v: 70, draad: 0, r: 4 }], t: T(180, 180, 'waterdicht en stroef') }],
  ['“Groot” is geen eigenschap van rubber. Dat hoort bij het voorwerp. Een klein stukje rekt net zo goed.', { r: ['blok', 180, 90, { b: 70, h: 12, k: VAK, rond: 5 }], a: P(140, 90, -30, 0), b: P(220, 90, 30, 0), t: T(180, 150, 'klein stukje: rekt ook') }], S);
const thee = { m: ['pad', 180, 180, { d: 'M-90 -70V-8q0 8 8 8H82q8 0 8 -8V-70', k: 'none', b: 3 }], w: ['pad', 180, 180, { d: 'M-88 -52V-6q0 6 6 6H82q6 0 6 -6V-52z', k: '#c98a4b' }] };
const lepel = (id, x, k, n, t) => ({ [id]: ['blok', x, 100, { b: 14, h: 140, k, rond: 6 }], ['t' + id]: T(x, 22, t), ...rij(8, i => [id + 'w' + i, ['bol', x, 162 - i * 18, { r: 5, k: '#c2410c', o: i < n ? 1 : 0, tril: 2 }]]) });
film('ns-lepel', 'Een metalen en een houten lepel in hete thee. In het metaal klimt de warmte omhoog, in het hout bijna niet.', 200, thee,
  ['Zet een metalen en een houten lepel in hete thee. De onderkant wordt bij allebei heet.', { ...lepel('a', 140, IJZER, 2, 'metaal'), ...lepel('b', 220, '#d8b98a', 2, 'hout') }],
  ['Het metaal geeft de warmte door naar boven. Het hout doet dat heel langzaam.', { ...lepel('a', 140, IJZER, 5, 'metaal'), ...lepel('b', 220, '#d8b98a', 2, 'hout') }],
  ['Na een tijdje is ook de bovenkant van het metaal heet. De houten lepel kun je gewoon vastpakken.', { ...lepel('a', 140, IJZER, 8, 'metaal'), ...lepel('b', 220, '#d8b98a', 3, 'hout') }], S);
const warmte = (id, x, tot, n, v) => ({ [id]: ['stroom', 0, 0, { p: [[x, 118], [x, tot]], n, v, draad: 0, r: 5, k: '#c2410c' }] });
film('ns-tafel', 'Een hand op hout en een hand op metaal. Allebei 20 graden, maar metaal voert de warmte van je hand sneller weg.', 210, { h: ['blok', 95, 130, { b: 140, h: 30, k: '#d8b98a', t: 'hout 20 °C', m: 16 }], m: ['blok', 265, 130, { b: 140, h: 30, k: IJZER, t: 'metaal 20 °C', m: 16 }], a: ['handje', 95, 110, {}], b: ['handje', 265, 110, {}] },
  ['Hout en metaal in dezelfde kamer. Ze zijn allebei 20 °C. Je hand is warmer.', { t: T(180, 40, 'je hand: ongeveer 33 °C') }],
  ['Uit je hand gaat warmte weg. Hout geeft die langzaam door. Metaal doet dat snel.', { ...warmte('wa', 30, 160, 3, 9), ...warmte('wb', 200, 200, 7, 60), ...warmte('wc', 330, 200, 7, 60) }],
  ['Je hand koelt op het metaal sneller af. Dat voel je als kou. Het metaal is niet kouder.', { ...warmte('wb', 200, 200, 7, 60), ...warmte('wc', 330, 200, 7, 60), ta: T(95, 60, 'voelt warmer'), tb: T(265, 60, 'voelt koud') }], S);
const onder = { h: ['pad', 180, 112, { d: 'M-90 0Q0 30 90 0L70 34Q0 52 -70 34z', k: HUID }] };
film('ns-chocola', 'Chocola smelt in je hand en wordt in de koelkast weer hard. Het blijft chocola.', 200, {},
  ['Een hard blokje chocola.', { ...onder, c: ['chocola', 180, 122, { zacht: 0 }] }],
  ['In je warme hand wordt het zacht. De vorm verandert. Het smaakt nog steeds naar chocola.', { ...onder, c: ['chocola', 180, 126, { zacht: 1 }] }],
  ['In de koelkast wordt het weer hard. Het is de hele tijd dezelfde stof gebleven.', { k: ['blok', 180, 100, { b: 150, h: 150, k: '#e8f1fa', rond: 8 }], d: ['lijn', 115, 126, { dx: 130, dy: 0, d: 3 }], c: ['chocola', 180, 125, { zacht: 0 }], j: ['oordeel', 300, 60, { ja: 1 }] }], S);
const KL = [VAK, BLAUW, GEEL], klas = g => rij(12, i => ['l' + i, ['mens', ...g(i), { k: KL[i % 3] }]]);
const rijen = i => [75 + (i % 4) * 70, 65 + Math.floor(i / 4) * 55], door = i => [40 + (i * 97) % 280, 50 + (i * 61) % 130];
film('ns-klas', 'Twaalf leerlingen op vaste plekken in de les, door elkaar in de pauze, en weer terug.', 205, {},
  ['In de les zit iedereen op een vaste plek. Zo zitten deeltjes in een vaste stof.', klas(rijen)],
  ['In de pauze loopt iedereen door elkaar. Zo is het in een vloeistof. Tel maar na: het zijn dezelfde 12.', klas(door)],
  ['Na de pauze zitten ze weer op hun plek. Er is niemand veranderd in iemand anders.', klas(rijen)], S);
film('ns-roest', 'IJs smelt en bevriest weer. Een roestige spijker blijft roestig, ook als hij koud wordt.', 210, { l: ['lijn', 180, 20, { dx: 0, dy: 170, streep: 1 }] },
  ['Links ijs. Rechts een glanzende spijker.', { i: ['blok', 90, 110, { b: 60, h: 60, k: '#e0f0ff' }], s: ['spijker', 270, 110, { roest: 0 }] }],
  ['Het ijs smelt. De spijker wordt nat en gaat roesten: ijzer verbindt zich met zuurstof en water.', { w: ['pad', 90, 142, { d: 'M-56 0q6 -14 56 -14t56 14z', k: BLAUW }], s: ['spijker', 270, 110, { roest: 1 }] }],
  ['Maak alles weer koud. Het water wordt weer ijs. De spijker blijft roestig, want roest is een nieuwe stof.', { i: ['blok', 90, 110, { b: 60, h: 60, k: '#e0f0ff' }], s: ['spijker', 270, 110, { roest: 1 }], j: T(90, 180, 'terug'), n: T(270, 180, 'niet terug') }], S);
film('ns-spijker', 'Twee gelijke spijkers op een weegschaal. De roestige kant wordt zwaarder.', 200, {},
  ['Twee dezelfde spijkers. Ze zijn even zwaar.', { w: ['wip', 180, 130, { l: 140, scheef: 0 }], a: ['spijker', 100, 112, { roest: 0 }], b: ['spijker', 262, 112, { roest: 0 }] }],
  ['De rechter roest. Zuurstof uit de lucht en water maken zich vast aan het ijzer.', { w: ['wip', 180, 130, { l: 140, scheef: 0 }], a: ['spijker', 100, 112, { roest: 0 }], b: ['spijker', 262, 112, { roest: .5 }], z: ['stroom', 0, 0, { p: [[200, 20], [250, 104]], n: 5, v: 40, draad: 0, r: 5 }], y: ['stroom', 0, 0, { p: [[330, 20], [280, 104]], n: 5, v: 40, draad: 0, r: 5 }] }],
  ['De spijker met al zijn roest is zwaarder. Er is dus iets bij gekomen.', { w: ['wip', 180, 130, { l: 140, scheef: 6 }], a: ['spijker', 100, 103, { roest: 0 }], b: ['spijker', 262, 121, { roest: 1 }] }], S);
const lijn = { l: ['lijn', 60, 40, { dx: 240, dy: 0, d: 3 }] };
film('ns-shirt', 'Water gaat uit een nat shirt de lucht in. Op een koude fles komt water uit de lucht terug.', 210, {},
  ['Een nat T-shirt aan de lijn. Er zit veel water in.', { ...lijn, s: ['shirt', 180, 84, { nat: 1 }], ...strooi('d', 10, 160, 60, 40, 60, BLAUW) }],
  ['Na een paar uur is het droog. Het water is niet weg. Het zweeft in de lucht, te klein om te zien.', { ...lijn, s: ['shirt', 180, 84, { nat: 0 }], ...strooi('d', 10, 20, 10, 320, 180, BLAUW, 4) }],
  ['Zet er een koude fles neer. Het water uit de lucht komt er als druppels op. Het komt niet uit de fles.', { f: ['flesje', 180, 180, { k: '#a7d7b5' }], ...strooi('d', 10, 152, 118, 56, 56, BLAUW, 4), t: T(180, 30, 'druppels uit de lucht') }], S);
const snippers = rij(12, i => ['s' + i, ['blok', 46 + (i % 4) * 30, 70 + Math.floor(i / 4) * 26, { b: 22, h: 18, k: WIT, rond: 0 }]]);
film('ns-papier', 'Papier knippen geeft snippers papier. Papier verbranden geeft as en rook.', 210, { l: ['lijn', 180, 20, { dx: 0, dy: 170, streep: 1 }] },
  ['Twee vellen papier. Links ga je knippen, rechts verbranden.', { a: ['papier', 90, 100, {}], b: ['papier', 270, 100, {}] }],
  ['Links heb je snippers. Dat is nog steeds papier. Rechts brandt het.', { ...snippers, b: ['papier', 270, 110, {}], v: ['vlam', 270, 156, { g: 2.4 }] }],
  ['Rechts blijven as en rook over. Het papier is er niet meer. Er zijn nieuwe stoffen.', { ...snippers, as: ['pad', 270, 160, { d: 'M-46 0q10 -18 28 -12q16 -10 30 0q20 -2 30 12z', k: '#5b6472' }], ...rij(4, i => ['r' + i, ['bol', 262 + (i % 2) * 16, 130 - i * 26, { r: 9 + i * 2, k: GRIJS, tril: 4 }]]), ta: T(90, 188, 'nog papier'), tb: T(270, 188, 'geen papier meer') }], S);
