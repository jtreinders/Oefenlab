/* Hulpteksten bij Uitleg van Schaal van het universum (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Alle vergelijkingen gebruiken één schaal: de zon is een voetbal. De getallen worden nagerekend in de test. Animaties: ../hulpbouw.js.
   Zon, maan en sterren (../heelallab) gebruikt een paar van deze animaties mee. */
import { film, beeld, rij, klok, f, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, k) => ['pijl', x, y, { dx, dy, ...(k ? { k } : {}) }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
/** Maten in km (lj = lichtjaar) en de schaal: zon = voetbal van 22 cm. */
export const MAAT = { aarde: 12742, zon: 1.391e6, AE: 1.496e8, lj: 9.461e12, bal: .22 };
/** Lengte op schaal in meter. */
export const opSchaal = km => km / MAAT.zon * MAAT.bal;
const bal = r => `<circle r="${r.r}" fill="#fff" ${R}/><path d="M0 ${-.32 * r.r}L${.3 * r.r} ${-.1 * r.r}L${.19 * r.r} ${.26 * r.r}H${-.19 * r.r}L${-.3 * r.r} ${-.1 * r.r}zM0 ${-.32 * r.r}V${-r.r}M${.3 * r.r} ${-.1 * r.r}L${.95 * r.r} ${-.31 * r.r}M${.19 * r.r} ${.26 * r.r}L${.59 * r.r} ${.81 * r.r}M${-.19 * r.r} ${.26 * r.r}L${-.59 * r.r} ${.81 * r.r}M${-.3 * r.r} ${-.1 * r.r}L${-.95 * r.r} ${-.31 * r.r}" fill="${INKT}" fill-opacity=".85" ${R}/>`;
const vlieg = r => `<path d="M-12 -76H12M4 -76L-4 -84M4 -76L-4 -68" stroke="#c2410c" stroke-width="4" stroke-linecap="round" transform="rotate(${f(r.h)})"/>`;
const grond = y => ({ g: ['lijn', 0, y, { dx: 360, dy: 0, d: 3 }] });
film('su-vlucht', 'Een vliegtuig vliegt om de aarde heen. Na 40 uur is het rond.', 190, { a: ['planeet', 130, 96, { r: 58, k: BLAUW }], t: T(130, 101, '40 000 km') },
  ['Je stapt in een vliegtuig. Het vliegt 1000 km per uur. Rondom de aarde is het 40 000 km.', { v: ['vlieg', 130, 96, { h: 0 }], u: T(290, 100, '0 uur', { m: 22 }) }],
  ['Na 10 uur ben je op een kwart: 10 000 km.', { v: ['vlieg', 130, 96, { h: 90 }], u: T(290, 100, '10 uur', { m: 22 }) }],
  ['Na 40 uur ben je rond: 40 000 : 1000 = 40. Onthoud dit vliegtuig, het komt steeds terug.', { v: ['vlieg', 130, 96, { h: 360 }], u: T(290, 100, '40 uur', { m: 22 }) }], { soorten: { vlieg } });
film('su-voetbal', 'De zon is een voetbal. De aarde is dan een peperkorrel van 2 millimeter.', 190, {},
  ['Maak de zon in gedachten zo groot als een voetbal: 22 cm.', { b: ['bal', 180, 90, { r: 74 }] }],
  ['De aarde is dan een peperkorrel van 2 mm. Zie je hem, rechts van de bal?', { b: ['bal', 120, 90, { r: 74 }], p: ['bol', 250, 90, { r: 1.2, k: INKT }], q: P(300, 60, -40, 24), t: T(300, 50, 'aarde') }],
  ['Je kunt 109 peperkorrels naast elkaar leggen, dwars over de bal.', { b: ['bal', 180, 90, { r: 74 }], ...rij(109, i => ['k' + i, ['bol', 106.6 + i * 1.36, 90, { r: .9, k: VAK }]]), t: T(180, 184, '109 aardes naast elkaar') }], { soorten: { bal } });
film('su-straat', 'De voetbal ligt op straat. De peperkorrel ligt 24 meter verderop. Neptunus ligt 700 meter verder.', 180, grond(140),
  ['De zon is een voetbal op straat. Waar ligt de peperkorrel, onze aarde?', { b: ['bal', 40, 126, { r: 12 }], p: ['persoon', 80, 140, {}] }],
  ['Loop 24 meter: ongeveer zo ver als twee bussen lang zijn. Daar ligt hij.', { b: ['bal', 40, 126, { r: 12 }], p: ['persoon', 300, 140, { loop: 1 }], a: ['bol', 276, 137, { r: 2, k: INKT }], m: ['lijn', 56, 160, { dx: 216, dy: 0, d: 2 }], t: T(164, 176, '24 m') }],
  ['Neptunus is een kraal, 700 meter verderop. Daartussen is bijna alles leeg.', { b: ['bal', 14, 134, { r: 4 }], a: ['bol', 26, 138, { r: 1.5, k: INKT }], ...rij(9, i => ['h' + i, ['huis', 60 + i * 30, 140, { g: .45, k: GRIJS }]]), n: ['bol', 340, 136, { r: 4, k: BLAUW }], m: ['lijn', 14, 160, { dx: 326, dy: 0, d: 2 }], t: T(180, 176, '700 m') }], { soorten: { bal } });
film('su-bericht', 'Een radiobericht reist van de aarde naar een ruimtesonde. Het is een dag onderweg, en het antwoord nog een dag.', 160, { a: ['planeet', 40, 80, { r: 24, k: BLAUW, t: 'aarde' }], v: ['pad', 320, 80, { d: 'M-14 0H18M0 -16V16M-14 -12Q-26 0 -14 12z', k: GRIJS, b: 3 }], tv: T(320, 122, 'Voyager 1') },
  ['Je stuurt Voyager een bericht: ‘Hoe gaat het?’ Het gaat zo snel als licht.', { b: ['blok', 84, 80, { b: 30, h: 20, k: GEEL, t: '?' }], t: T(180, 30, 'maandag 12 uur') }],
  ['Pas een dag later komt het aan. Dat bedoelen we met 1 lichtdag.', { b: ['blok', 280, 80, { b: 30, h: 20, k: GEEL, t: '?' }], t: T(180, 30, 'dinsdag 12 uur') }],
  ['Het antwoord doet er ook een dag over. Je moet dus twee dagen wachten.', { b: ['blok', 84, 80, { b: 30, h: 20, k: GROEN, t: 'ok' }], t: T(180, 30, 'woensdag 12 uur') }]);
film('su-oceaan', 'Twee voetballen op een wereldbol, 6300 kilometer uit elkaar.', 200, { w: ['pad', 180, 330, { d: 'M-250 0A250 250 0 0 1 250 0z', k: BLAUW }] },
  ['De zon is weer een voetbal, hier in Nederland. Neptunus ligt op 700 meter: je kunt erheen lopen.', { b: ['bal', 284, 92, { r: 13 }], t: T(284, 66, 'zon') }],
  ['De volgende ster ligt 6300 km verderop. Dat is aan de overkant van de oceaan.', { b: ['bal', 284, 92, { r: 13 }], t: T(284, 66, 'zon'), c: ['bal', 66, 100, { r: 5 }], u: T(70, 58, 'naaste ster'), m: ['pad', 180, 330, { d: 'M-108 -236Q-6 -290 98 -246', streep: 1, b: 2 }] }],
  ['Daartussen ligt bijna niets. Daarom meet je sterren in lichtjaren en niet in kilometers.', { b: ['bal', 284, 92, { r: 13 }], t: T(284, 66, 'zon'), c: ['bal', 66, 100, { r: 5 }], u: T(70, 58, 'naaste ster'), m: ['pad', 180, 330, { d: 'M-108 -236Q-6 -290 98 -246', streep: 1, b: 2 }], v: T(180, 26, '6300 km = 4,24 lichtjaar', { m: 17 }) }], { soorten: { bal } });
const spiraal = r => `<g transform="scale(1 ${r.plat ?? 1}) rotate(${f(-(klok.s * 8) % 360)})">${[0, 180].map(h => `<path d="M0 0C30 -10 44 20 20 44C-20 74 -74 30 -66 -20C-60 -60 -20 -80 20 -74" fill="none" stroke="${r.k || '#7c8db0'}" stroke-width="11" stroke-linecap="round" stroke-opacity=".75" transform="rotate(${h}) scale(${r.g})"/>`).join('')}<circle r="${f(13 * r.g)}" fill="${GEEL}" ${R}/></g>`;
film('su-munt', 'Een munt is het zonnestelsel. De Melkweg is dan zo groot als de afstand van Nederland naar Zuid-Spanje.', 190, {},
  ['Maak het zonnestelsel, met alle planeten, zo klein als een munt van 2 cm.', { m: ['bol', 180, 90, { r: 34, k: GEEL }], t: T(180, 152, 'zonnestelsel = 2 cm') }],
  ['Dan is de Melkweg 2100 km breed. Dat is ongeveer van Nederland naar het zuiden van Spanje.', { s: ['spiraal', 180, 86, { g: 1 }], t: T(180, 180, 'Melkweg = 2100 km') }],
  ['Onze munt ligt ergens in een arm. Je zou hem nooit terugvinden.', { s: ['spiraal', 180, 86, { g: 1 }], m: ['bol', 222, 118, { r: 3, k: '#c2410c' }], q: P(290, 150, -58, -28), t: T(304, 168, 'wij') }], { soorten: { spiraal } });
film('su-borden', 'Twee borden liggen op 6 meter van elkaar. Zo staan twee sterrenstelsels: voor hun grootte best dicht bij elkaar.', 180, {},
  ['Maak de Melkweg zo groot als een bord van 25 cm.', { a: ['spiraal', 60, 92, { g: .42 }], t: T(60, 150, 'Melkweg') }],
  ['Andromeda is ook een bord, 6 meter verderop. Je kunt ze in één kamer leggen.', { a: ['spiraal', 60, 92, { g: .42 }], t: T(60, 150, 'Melkweg'), b: ['spiraal', 300, 92, { g: .6 }], u: T(296, 160, 'Andromeda'), m: ['lijn', 100, 92, { dx: 146, dy: 0, d: 2, streep: 1 }], v: T(172, 82, '6 m') }],
  ['Vergelijk dat met sterren: voetballen die een oceaan uit elkaar liggen. Sterrenstelsels zijn dus echte buren.', { a: ['spiraal', 60, 92, { g: .42 }], t: T(60, 150, 'Melkweg'), b: ['spiraal', 300, 92, { g: .6 }], u: T(296, 160, 'Andromeda'), ...rij(5, i => ['k' + i, ['bol', 130 + i * 26, 60 + 34 * (i % 2) + 6 * i, { r: 3, k: '#7c8db0' }]]), v: T(180, 150, 'kleine buren') }], { soorten: { spiraal } });
const berg = { h: ['pad', 0, 0, { d: 'M0 150L60 120L150 40L190 30L230 60L310 124L360 150V190H0z', k: GROEN }], z: ['pad', 0, 0, { d: 'M0 150Q20 144 44 150V190H0z', k: BLAUW }], y: ['pad', 0, 0, { d: 'M322 150Q340 144 360 150V190H322z', k: BLAUW }] };
film('su-regen', 'Regen valt op een berg. Links van de top stroomt al het water naar de ene zee, rechts naar de andere.', 190, berg,
  ['Er valt regen op een berg. Waar gaat het water heen?', { ...rij(6, i => ['d' + i, ['bol', 110 + i * 28, 14, { r: 5, k: '#195baf' }]]) }],
  ['Alles links van de top stroomt naar dezelfde zee. Dat hele gebied hoort bij elkaar.', { ...rij(6, i => ['d' + i, ['bol', i < 3 ? 60 + i * 26 : 226 + (i - 3) * 30, i < 3 ? 110 - i * 24 : 48 + (i - 3) * 26, { r: 5, k: '#195baf' }]]) }],
  ['Zo bepaal je ook de grens van Laniakea: alle sterrenstelsels die naar hetzelfde punt bewegen, horen erbij.', { ...rij(6, i => ['d' + i, ['bol', i < 3 ? 14 + i * 13 : 330 + (i - 3) * 12, 146, { r: 5, k: '#195baf' }]]), l: ['pijl', 130, 36, { dx: -70, dy: 58 }], r: ['pijl', 244, 46, { dx: 60, dy: 46 }] }]);
film('su-kaart', 'Een ansichtkaart is drie weken onderweg. Wat je leest is oud nieuws. Licht van een ster is ook oud nieuws.', 180, { p: ['persoon', 40, 150, {}], q: ['persoon', 320, 150, { k: BLAUW }], g: ['lijn', 10, 150, { dx: 340, dy: 0, d: 3 }] },
  ['Je oma stuurt een kaart van ver: ‘Hier ligt sneeuw!’', { k: ['blok', 280, 80, { b: 44, h: 28, k: GEEL, t: 'nu' }] }],
  ['De kaart is drie weken onderweg. Intussen gaat daar het leven gewoon door.', { k: ['blok', 180, 60, { b: 44, h: 28, k: GEEL, t: '…' }] }],
  ['Jij leest hoe het drie weken geleden was. Hoe verder weg, hoe ouder het nieuws.', { k: ['blok', 80, 80, { b: 44, h: 28, k: GEEL }], t: T(180, 30, '3 weken oud', { m: 18 }) }],
  ['Licht van Andromeda is 2,5 miljoen jaar onderweg. Je ziet dat stelsel dus zoals het toen was.', { a: ['bol', 320, 50, { r: 12, k: '#7c8db0' }], s: ['stroom', 0, 0, { p: [[300, 52], [60, 92]], n: 7, v: 60, draad: 0, r: 4, k: GEEL }], t: T(180, 30, '2,5 miljoen jaar oud', { m: 18 }) }]);

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'su-aarde': { snap: h('Grote getallen zeggen je weinig. Daarom gebruiken we steeds hetzelfde <b>vliegtuig</b>. Hoeveel uur, dagen of jaren vlieg je? Dan kun je de afstanden goed met elkaar vergelijken.', 'su-vlucht') },
  'su-zon': { voorkennis: [{ naar: '../schaallab/index.html', tekst: 'Machten van 10', waarom: 'Daar oefen je met heel grote getallen, zoals 10⁹.' }], snap: h('109 keer zo breed: hoe groot is dat? Maak alles kleiner. We doen alsof de zon een <b>voetbal</b> is. De aarde wordt dan natuurlijk net zoveel keer kleiner.', 'su-voetbal') },
  'su-stelsel': { snap: h('Op plaatjes staan de planeten vlak naast elkaar. Dat klopt niet. In het echt is er vooral heel veel <b>leegte</b>. Leg de voetbal maar eens op straat.', 'su-straat') },
  'su-rand': { snap: h('Een <b>lichtdag</b> klinkt als een tijd, maar het is een <b>afstand</b>. Het is hoe ver licht komt in één dag. Niets gaat sneller. Ook een lichtjaar is dus een afstand.', 'su-bericht') },
  'su-ster': { snap: h('Alle sterren die je ’s nachts ziet, staan vreselijk ver weg. Kijk maar waar de volgende voetbal ligt. Wij blijven bij de zon als voetbal, op een sportveld in Nederland.', 'su-oceaan') },
  'su-melkweg': { snap: h('Een voetbal is hier niet klein genoeg meer. We maken nu het <b>hele zonnestelsel</b> zo klein als een munt. Kijk dan hoe groot de Melkweg wordt.', 'su-munt') },
  'su-groep': { snap: h('Andromeda staat op 2,5 miljoen lichtjaar. Dat lijkt eindeloos ver. Toch zijn sterrenstelsels voor hun <b>grootte</b> juist dichte buren. Vergelijk hoe breed iets is met hoe ver het volgende staat.', 'su-borden') },
  'su-laniakea': { snap: h('Waar houdt zo’n reuzengroep op? Er staat geen hek omheen. Sterrenkundigen kijken <b>waar alles naartoe beweegt</b>, net als bij regenwater op een berg. Daar loopt ook een grens, zonder dat je hem ziet.', 'su-regen') },
  'su-heelal': { snap: h('Terugkijken in de tijd klinkt als toveren. Toch doe je het altijd: ook het licht van de zon is al 8 minuten oud. Vergelijk het met een kaart die lang onderweg is.', 'su-kaart') },
  vervolg: [
    { naar: '../heelallab/index.html', tekst: 'Zon, maan en sterren', waarom: 'Bekijk dag en nacht, seizoenen, planeten en sterrenbeelden.' },
    { naar: '../sterrenlicht/index.html', tekst: 'Sterrenlicht', waarom: 'Voor havo en vwo: daar ontdek je wat het licht van een ster vertelt.' }
  ]
};
