/* Hulpteksten bij Uitleg van Broeikaseffect (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html. */
import { maak, zet, klok, rij, INKT, GRIJS } from '../../natuurkunde/hulpbeeld.js';
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }], WARM = '#e4572e';

/* Schommel: vier zwaaien per scène, zodat hij in elk stilstaand beeld op zijn hoogste punt staat. */
const DUUR = 19800, TIJD = DUUR / 2000 / 4;
const schommel = r => { const a = r.uit * Math.cos(2 * Math.PI * klok.s / TIJD), b = r.uit * Math.PI / 180, x = 112 * Math.sin(b), y = 112 * Math.cos(b); return `<path d="M-84 122L-56 0H56L84 122" fill="none" stroke="#8a94a6" stroke-width="5" stroke-linejoin="round"/><path data-boog="1" d="M${(-x).toFixed(1)} ${y.toFixed(1)}A112 112 0 0 0 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${WARM}" stroke-width="2.5" stroke-dasharray="5 5"/><g transform="rotate(${(-a).toFixed(1)})"><path d="M-10 0V112M10 0V112" stroke="${INKT}" stroke-width="2.5"/><rect x="-18" y="108" width="36" height="8" rx="3" fill="#c4b5fd" stroke="${INKT}" stroke-width="1.6"/></g>`; };
const tikken = r => Array.from({ length: r.n }, (_, i) => `<path d="M${i * 9} 0V-16" stroke="#8a5a00" stroke-width="3" stroke-linecap="round"/>`).join('');
export const SCHOMMEL = zet('bk-schommel', maak({ naam: 'Een schommel. Duwtjes in het juiste ritme laten hem hoog zwaaien. Veel te snelle duwtjes doen bijna niets.', hoog: 206, duur: DUUR, soorten: { schommel, tikken }, scenes: [
  { tekst: 'Zie een molecuul als een schommel. Hij heeft zijn eigen ritme. Nu beweegt hij maar een beetje.', items: { s: ['schommel', 180, 24, { uit: 8 }], t: T(180, 194, 'geen duwtjes') } },
  { tekst: 'Elk golfje geeft duwtjes. Infrarood duwt in het ritme van CO₂. Het molecuul gaat steeds sterker trillen: het neemt de energie op.', items: { s: ['schommel', 180, 24, { uit: 30 }], d: ['pijl', 22, 120, { dx: 44, dy: 0 }], t: T(180, 194, 'infrarood: het ritme klopt', 16) } },
  { tekst: 'Zichtbaar licht duwt veel te snel. De duwtjes werken elkaar tegen. Het molecuul trilt er niet van en het licht gaat door.', items: { s: ['schommel', 180, 24, { uit: 8 }], n: ['tikken', 14, 128, { n: 6 }], t: T(180, 194, 'zichtbaar licht: veel te snel', 16) } }
] }));

/* Deken van gas: zes pakketjes warmte. */
const GAS = [[60, 74], [104, 66], [148, 76], [192, 66], [236, 76], [282, 68], [318, 76]], aarde = { a: ['blok', 180, 176, { b: 330, h: 34, k: '#9ac59a', t: 'aarde' }] }, deken = { v: ['blok', 180, 71, { b: 330, h: 36, k: '#ece6fb', rond: 16 }], ...rij(7, i => ['g' + i, ['bol', ...GAS[i], { r: 6, k: '#a78bdb' }]]) };
const pak = (id, y) => rij(6, i => [id + i, ['bol', 60 + 48 * i, y(i), { r: 9, k: WARM }]]);
export const DEKEN = zet('bk-deken', maak({ naam: 'Warmte verlaat de aarde. Zonder broeikasgassen verdwijnt alles naar de ruimte. Met een deken van gas komt een deel terug.', hoog: 200, scenes: [
  { tekst: 'De aarde straalt warmte uit: de rode stippen. Er ligt nog geen deken van gas omheen.', items: { ...aarde, ...pak('p', () => 146) } },
  { tekst: 'Zonder broeikasgassen verdwijnt alle warmte naar de ruimte. Het is dan gemiddeld −18 °C.', items: { ...aarde, ...pak('p', () => 28), t: T(180, 122, 'gemiddeld −18 °C') } },
  { tekst: 'Met broeikasgassen komt een deel van de warmte terug. Het wordt gemiddeld 15 °C. De deken maakt zelf geen warmte: hij houdt haar langer vast.', items: { ...aarde, ...deken, ...pak('p', i => i % 2 ? 28 : 144), t: T(180, 122, 'gemiddeld 15 °C') } }
] }));

/* Badkuip: kraan = zonlicht, afvoer = warmte naar de ruimte, peil = temperatuur. */
const bad = r => `<rect x="-80" y="${(-r.peil).toFixed(1)}" width="160" height="${r.peil.toFixed(1)}" fill="#f6b89d"/><path d="M-80 -112V0H-14M14 0H80V-112" fill="none" stroke="${INKT}" stroke-width="4" stroke-linejoin="round"/><rect x="-14" y="-4" width="${(28 - r.uit * 7).toFixed(1)}" height="8" fill="${INKT}"/>`;
const straal = r => `<rect x="${(-r.n * 3.5).toFixed(1)}" width="${(r.n * 7).toFixed(1)}" height="${r.l.toFixed(1)}" fill="#f6b89d" stroke="${WARM}" stroke-width="1.5"/>`;
const kuip = (peil, uit) => ({ in: ['straal', 130, 14, { n: 4, l: 144 - peil }], bad: ['bad', 180, 158, { peil, uit }], af: ['straal', uit === 4 ? 180 : 183.5, 160, { n: uit, l: 24 }], z: T(62, 30, 'zon: 4', 16), r: T(262, 184, `ruimte: ${uit}`, 16) });
export const BAD = zet('bk-bad', maak({ naam: 'Een bad met een kraan en een afvoer. De afvoer wordt nauwer, het peil stijgt en daarna stroomt er weer evenveel uit als in.', hoog: 200, soorten: { bad, straal }, scenes: [
  { tekst: 'De kraan is het zonlicht, de afvoer is de warmte die naar de ruimte gaat. Er gaat evenveel in als uit. Het peil, de temperatuur, blijft gelijk.', items: { ...kuip(50, 4) } },
  { tekst: 'Meer broeikasgas maakt de afvoer nauwer. Er gaat 4 in en maar 3 uit. Het peil stijgt: de aarde warmt op.', items: { ...kuip(66, 3), p: ['pijl', 304, 126, { dx: 0, dy: -36, k: '#c2410c' }], w: T(304, 146, 'warmer', 16) } },
  { tekst: 'Een voller bad drukt harder op de afvoer. Een warmere aarde straalt ook meer uit. Er gaat weer 4 uit. Het peil staat stil, maar wel hoger.', items: { ...kuip(94, 3), r: T(262, 184, 'ruimte: 4', 16), w: T(304, 146, 'hoger', 16) } }
] }));

/* Rondzingen: het geluid gaat steeds de kring rond en wordt elke ronde twee keer zo sterk. */
const mic = () => `<circle cy="-14" r="13" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/><path d="M-5 -1H5L3 30H-3Z" fill="${INKT}"/>`, box = () => `<rect x="-22" y="-34" width="44" height="68" rx="5" fill="${GRIJS}" stroke="${INKT}" stroke-width="2"/><circle cy="12" r="14" fill="#fff" stroke="${INKT}" stroke-width="2"/><circle cy="-16" r="7" fill="#fff" stroke="${INKT}" stroke-width="2"/>`;
const ring = n => ({ mic: ['mic', 70, 92, {}], box: ['box', 290, 88, {}], d: ['lijn', 70, 122, { dx: 0, dy: 26, d: 2.5 }], d2: ['lijn', 70, 148, { dx: 220, dy: 0, d: 2.5 }], d3: ['lijn', 290, 148, { dx: 0, dy: -26, d: 2.5 }], p: ['pijl', 256, 76, { dx: -160, dy: 0, k: WARM }], ...rij(n, i => ['s' + i, ['blok', 130 + 14 * i, 48, { b: 10, h: 26, k: '#f0a27c', rond: 2 }]]) });
export const PIEP = zet('bk-piep', maak({ naam: 'Een microfoon staat te dicht bij de box. Het geluid gaat rond en wordt elke ronde harder.', hoog: 190, soorten: { mic, box }, scenes: [
  { tekst: 'Een microfoon staat te dicht bij de box. Hij vangt een zacht geluidje op.', items: { ...ring(1), t: T(180, 178, 'ronde 1') } },
  { tekst: 'De box maakt het harder. De microfoon hoort dat hardere geluid weer.', items: { ...ring(2), t: T(180, 178, 'ronde 2') } },
  { tekst: 'De box maakt dat nóg harder. Elke ronde versterkt de volgende.', items: { ...ring(4), t: T(180, 178, 'ronde 3') } },
  { tekst: 'Zo groeit een zacht geluidje uit tot een harde piep. Het proces versterkt zichzelf.', items: { ...ring(8), t: T(180, 178, 'ronde 4: piep!') } }
] }));

/* Waarom CO₂ zwaarder is dan de koolstof in de brandstof. */
const Cc = ['bol', 180, 84, { r: 24, k: '#4a4a4a', t: 'C', tk: '#fff', m: 18 }], O = (x, y) => ['bol', x, y, { r: 27, k: '#ef6a6a', t: 'O', m: 18 }];
export const ZWAAR = zet('bk-zwaar', maak({ naam: 'Een koolstofatoom van 12 krijgt twee zuurstofatomen van 16 uit de lucht. Samen is dat 44.', hoog: 176, scenes: [
  { tekst: 'Eén C-atoom uit de benzine. Zijn massa is 12 u.', items: { c: Cc, t: T(180, 160, '12 u') } },
  { tekst: 'Bij de verbranding komen er twee O-atomen bij, uit de lucht. Die zijn elk 16 u.', items: { c: Cc, a: O(60, 52), b: O(300, 52), t: T(180, 160, '12 + 16 + 16') } },
  { tekst: 'Samen is dat 44 u. Het CO₂ is dus bijna 4 keer zo zwaar als de koolstof uit de tank.', items: { c: Cc, a: O(130, 84), b: O(230, 84), t: T(180, 160, '44 u') } }
] }));

/* Zes C-atomen in de lucht: de plant neemt er twee op en geeft ze terug; uit de bodem komen er twee bij. */
const Ca = (x, y) => ['bol', x, y, { r: 11, k: '#4a4a4a', t: 'C', tk: '#fff', m: 14 }], LU = i => [64 + 46 * i, 34], vak = { l: ['blok', 180, 34, { b: 330, h: 44, k: '#e4eefb', rond: 10 }], pl: ['blok', 92, 126, { b: 150, h: 52, k: '#dff0d8', rond: 10 }], bo: ['blok', 268, 126, { b: 150, h: 52, k: '#e6dccd', rond: 10 }], n0: T(92, 176, 'planten', 16), n1: T(268, 176, 'fossiel', 16) };
const cs = P => Object.fromEntries(P.map((p, i) => ['c' + i, Ca(...p)])), VAST4 = [LU(0), LU(1), LU(2), LU(3)], OLIE = [[238, 126], [298, 126]];
export const KRING = zet('bk-kring', maak({ naam: 'Zes koolstofatomen in de lucht. Een plant neemt er twee op en geeft ze terug. Daarna komen er twee uit fossiele brandstof bij en zijn het er acht.', hoog: 212, scenes: [
  { tekst: 'In de lucht zitten 6 C-atomen, in de vorm van CO₂. In de bodem zitten er 2 in fossiele brandstof.', items: { ...vak, ...cs([...VAST4, LU(4), LU(5), ...OLIE]), t: T(180, 204, 'lucht: 6', 16) } },
  { tekst: 'Een plant groeit en neemt er 2 op. In de lucht zitten er nu 4.', items: { ...vak, ...cs([...VAST4, [70, 126], [114, 126], ...OLIE]), t: T(180, 204, 'lucht: 4', 16) } },
  { tekst: 'Je verbrandt de plant als biobrandstof. De 2 gaan terug naar de lucht. Het zijn er weer 6: niets veranderd.', items: { ...vak, ...cs([...VAST4, LU(4), LU(5), ...OLIE]), t: T(180, 204, 'lucht: 6', 16) } },
  { tekst: 'Nu verbrand je fossiele brandstof. Die 2 zaten miljoenen jaren in de bodem. In de lucht zitten er nu 8.', items: { ...vak, ...cs([...Array.from({ length: 6 }, (_, i) => [44 + 34 * i, 34]), [248, 34], [282, 34]]), t: T(180, 204, 'lucht: 8', 16) } }
] }));

export const HULP = {
  'bk-zon': { geen: 'één gebeurtenis, die het beeld laat zien' },
  'bk-aarde': {
    meer: `<p>Niet alleen de aarde straalt warmte uit. <b>Jij ook.</b> Je ziet dat zelf niet, want infrarood is onzichtbaar. Een <b>warmtecamera</b> kan het wel zien. Daarmee vindt de politie iemand in het pikdonker, en ziet een monteur waar warmte uit een huis lekt.</p>`
  },
  'bk-moleculen': {
    snap: `<p>Waarom neemt CO₂ wel infrarood op en geen zichtbaar licht? Het gaat om het <b>ritme</b>. Denk aan iemand die je duwt op een schommel. Dat werkt alleen als de duwtjes op het juiste moment komen.</p><div data-uh-anim="bk-schommel"></div>
<p>Op N₂ en O₂ hebben de duwtjes van infrarood helemaal geen vat.</p>`
  },
  'bk-gassen': {
    snap: `<p>Het broeikaseffect is niet slecht. Zonder zou het overal vriezen. Vergelijk broeikasgassen met een <b>deken</b>. Een deken is zelf niet warm, maar je verliest minder snel je eigen warmte.</p><div data-uh-anim="bk-deken"></div>`
  },
  'bk-meer': { geen: 'noemt alleen waar de gassen vandaan komen' },
  'bk-versterkt': {
    snap: `<p>Blijft de aarde dan altijd maar opwarmen? Nee, tot er weer <b>evenveel</b> warmte uitgaat als er binnenkomt. Vergelijk het met een bad waarvan de afvoer een beetje verstopt raakt.</p><div data-uh-anim="bk-bad"></div>`
  },
  'bk-ijs': {
    snap: `<p>Een proces dat <b>zichzelf versterkt</b>, ken je van een microfoon die te dicht bij de box staat. Er hoeft maar een klein geluidje te zijn en het begint te piepen. Elke ronde maakt de volgende ronde sterker.</p><div data-uh-anim="bk-piep"></div>`
  },
  'bk-gevolgen': { geen: 'het verschil tussen landijs en zee-ijs is een oefenvraag' },
  'bk-maatregelen': { geen: 'geeft voorbeelden; welke uitstoot daarbij hoort, is een oefenvraag' },
  'bk-uitstoot': {
    snap: `<p>Uit 28 kg benzine komt ruim 86 kg CO₂. Hoe kan er méér uitkomen dan je erin stopt? Het extra gewicht komt uit de <b>lucht</b>. Elk koolstofatoom neemt twee zuurstofatomen mee.</p><div data-uh-anim="bk-zwaar"></div>`,
    voorkennis: [{ naar: '../massalab.html?tab=uitleg', tekst: 'Massa en massapercentage', waarom: 'Daar leer je stap voor stap rekenen met een massaverhouding.' }]
  },
  'bk-ch': {
    snap: `<p>Zie een brandstof als een kachel met twee soorten blokken: C-blokken en H-blokken. Allebei geven ze <b>warmte</b>. Alleen de C-blokken geven <b>CO₂</b>. Hoe meer H-blokken erin zitten, hoe meer warmte je krijgt zonder extra CO₂.</p>`,
    meer: `<p>Waterstof (H₂) heeft helemaal geen C-atomen. Bij het verbranden ontstaat dus geen CO₂. Toch is waterstof niet altijd schoon. Vaak wordt het gemaakt uit <b>aardgas</b> en stoom. Daarbij komt wel CO₂ vrij. Maak je waterstof met stroom van zon of wind, dan is dat niet zo.</p>`
  },
  'bk-joule': {
    voorkennis: [{ naar: '../energie/index.html', tekst: 'Energie bij reacties', waarom: 'Daar leer je wat de verbrandingswarmte van een stof is.' }],
    snap: `<p>Je kent dit van prijzen vergelijken: je deelt de prijs door het aantal kilo. Hier is de <b>CO₂ de prijs</b> en de <b>warmte wat je krijgt</b>. Deel dus het aantal gram CO₂ door het aantal MJ. Dan kun je elke brandstof eerlijk vergelijken.</p>`
  },
  'bk-kringloop': {
    snap: `<p>Waarom maakt het uit wáár de koolstof vandaan komt? CO₂ is toch altijd CO₂? Tel de C-atomen in de lucht. Dan zie je het verschil tussen <b>rondgaan</b> en <b>erbij komen</b>.</p><div data-uh-anim="bk-kring"></div>`
  },
  'bk-bio': {
    meer: `<p>Hout lijkt ideaal: er groeit een nieuwe boom. Maar een boom heeft <b>tientallen jaren</b> nodig om de CO₂ weer op te nemen. Al die tijd zit de CO₂ extra in de lucht. Bij gewassen zoals koolzaad duurt dat maar één jaar, maar daarvoor is weer landbouwgrond nodig waar ook voedsel kan groeien.</p>`
  },
  vervolg: [
    { naar: '../../aardrijkskunde/energietransitie/index.html', tekst: 'Energietransitie', waarom: 'Daar zie je hoe een land minder fossiele brandstoffen kan gebruiken.' },
    { naar: '../../natuurkunde/energiebronnen/index.html', tekst: 'Energiebronnen en opslag', waarom: 'Daar vergelijk je de CO₂-uitstoot van energiebronnen.' }
  ]
};
