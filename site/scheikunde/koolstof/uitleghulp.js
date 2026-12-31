/* Hulpteksten bij Uitleg van Aardolie en kunststoffen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in index.html.
   Twee animaties komen uit het lab Polymeren: openklappen en spaghetti. */
import '../uitlegbeeld.js';
import { klapAnimatie } from '../polymeren/openklappen.js';
import { spaghettiAnimatie } from '../polymeren/spaghetti.js';
const { maak, zet, INKT } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17, a) => ['tekst', x, y, { t, m, ...(a ? { a } : {}) }];

/* De kolom als trappenhuis: drie ketens stijgen tot de verdieping waar ze vloeibaar worden. */
const keten = r => { const n = r.n, x = i => (i - (n - 1) / 2) * 12; return `<path d="M${Array.from({ length: n }, (_, i) => `${x(i)} ${i % 2 ? 4 : -4}`).join('L')}" fill="none" stroke="${INKT}" stroke-width="3"/>${Array.from({ length: n }, (_, i) => `<circle data-c="1" cx="${x(i)}" cy="${i % 2 ? 4 : -4}" r="5.5" fill="#4a4a4a"/>`).join('')}`; };
const huis = () => `<rect x="70" y="8" width="190" height="180" rx="14" fill="#fff" stroke="${INKT}" stroke-width="3"/><rect x="72" y="128" width="186" height="58" rx="12" fill="#f8c9a8"/><rect x="72" y="68" width="186" height="60" fill="#fbe6c4"/><rect x="72" y="10" width="186" height="58" rx="12" fill="#dcebf9"/><path d="M72 128H258M72 68H258" stroke="${INKT}" stroke-width="2" stroke-dasharray="6 5"/>`;
const etage = { huis: ['huis', 0, 0, {}], w: T(304, 162, 'heet'), k: T(304, 44, 'koud') }, K = (n, x, y) => ['keten', x, y, { n }];
export const TRAP = zet('ks-trap', maak({ naam: 'Een kolom met drie verdiepingen, onder heet en boven koud. De lange keten blijft onderin, de middelste stopt halverwege en de korte komt bovenin.', hoog: 214, soorten: { keten, huis }, scenes: [
  { tekst: 'De kolom is een gebouw met verdiepingen. Beneden is het heet, boven is het koud. Drie ketens komen onderin binnen.', items: { ...etage, a: K(12, 165, 172), b: K(6, 130, 146), c: K(2, 210, 146) } },
  { tekst: 'De lange keten is alleen gas als het heel heet is. Eén verdieping hoger is het al te koud. Hij blijft onderin en is vloeibaar.', items: { ...etage, a: K(12, 165, 172), b: K(6, 130, 100), c: K(2, 210, 100), t: T(165, 208, 'lang: onderin', 16) } },
  { tekst: 'De middelste keten wordt halverwege vloeibaar. De korte keten blijft ook in de kou nog gas en komt helemaal boven.', items: { ...etage, a: K(12, 165, 172), b: K(6, 165, 112), c: K(2, 165, 36), t2: T(165, 208, 'hoe korter, hoe hoger', 16) } }
] }));

/* Atomen en bindingen, kleuren volgens LABSTIJL §8.2. */
const C = (x, y = 100) => ['bol', x, y, { r: 16, k: '#4a4a4a', t: 'C', tk: '#fff' }], H = (x, y) => ['bol', x, y, { r: 11, k: '#f4f4f0', t: 'H', m: 14 }], L = (x, y, dx, dy) => ['lijn', x, y, { dx, dy, d: 3 }];
const X3 = [110, 180, 250], ruggengraat = { l1: L(110, 100, 70, 0), l2: L(180, 100, 70, 0) }, boven = rij(6, i => ['v' + i, L(X3[i % 3], 100, 0, i < 3 ? -42 : 42)]), uit = { e0: L(110, 100, -45, 0), e1: L(250, 100, 45, 0) };
const c3 = rij(3, i => ['c' + i, C(X3[i])]), h6 = rij(6, i => ['h' + i, H(X3[i % 3], i < 3 ? 58 : 142)]);
export const TREIN = zet('ks-trein', maak({ naam: 'Drie koolstofatomen op een rij. Elk krijgt boven en onder een waterstofatoom. Daarna komt er aan beide uiteinden nog één bij.', hoog: 200, scenes: [
  { tekst: 'Zet de C-atomen op een rij, zoals wagons van een trein. Hier zijn het er 3.', items: { ...ruggengraat, ...c3, t: T(180, 190, '3 C-atomen') } },
  { tekst: 'Elke wagon krijgt een H boven en een H onder. Dat zijn er 2 per C: 2 × 3 = 6. Dit is het stuk 2n.', items: { ...ruggengraat, ...boven, ...c3, ...h6, t: T(180, 190, '2 × 3 = 6') } },
  { tekst: 'De voorste en de achterste wagon hebben nog een plek vrij. Daar komt één H bij aan elke kant. Dit is de + 2.', items: { ...ruggengraat, ...boven, ...uit, ...c3, ...h6, x0: H(65, 100), x1: H(295, 100), t: T(180, 190, '2 × 3 + 2 = 8') } }
] }));

/* Vier handen: van ethaan naar etheen. */
const h2 = { c0: C(145), c1: C(215) }, zij = { m0: L(145, 100, -30, -34), m1: L(145, 100, -30, 34), m2: L(215, 100, 30, -34), m3: L(215, 100, 30, 34) }, h4 = { h0: H(115, 66), h1: H(115, 134), h2: H(245, 66), h3: H(245, 134) };
export const HANDEN = zet('ks-handen', maak({ naam: 'Twee koolstofatomen met elk vier handen. Er gaan twee waterstofatomen weg. De vrije handen pakken elkaar vast: een dubbele binding.', hoog: 200, scenes: [
  { tekst: 'Elk C-atoom heeft vier handen. Eén hand houdt de buurman vast, de andere drie een H. Alles is vast.', items: { l: L(145, 100, 70, 0), ...zij, n0: L(145, 100, 0, -46), n1: L(215, 100, 0, -46), ...h2, ...h4, w0: H(145, 50), w1: H(215, 50), t: T(180, 190, 'enkele binding') } },
  { tekst: 'Haal bij elk C-atoom één H weg. Nu heeft elk C-atoom een hand vrij. Dat kan niet zo blijven.', items: { l: L(145, 100, 70, 0), ...zij, n0: L(145, 100, 0, -32), n1: L(215, 100, 0, -32), ...h2, ...h4, w0: H(40, 24), w1: H(320, 24), t: T(180, 190, 'twee handen vrij') } },
  { tekst: 'De vrije handen pakken elkaar vast. Er is nu een dubbele binding, en er zijn 2 H-atomen minder.', items: { l: L(145, 104, 70, 0), ...zij, n0: L(145, 95, 35, 0), n1: L(215, 95, -35, 0), ...h2, ...h4, t: T(180, 190, 'dubbele binding') } }
] }));

/* Kraken van een keten met 4 C-atomen: links krijgt er een H bij, rechts wordt de binding dubbel. */
const kraak = (x, extra) => { const [p, q, r, s] = x; return { a: L(p, 92, q - p, 0), b: L(r, 92, s - r, 0), ...Object.fromEntries(x.flatMap((c, i) => [['o' + i, L(c, 92, 0, i === 3 && extra ? 0 : -36)], ['u' + i, L(c, 92, 0, 36)]])), z0: L(p, 92, -30, 0), z1: L(s, 92, 30, 0), ...Object.fromEntries(x.map((c, i) => ['c' + i, C(c, 92)])), ...Object.fromEntries(x.flatMap((c, i) => [['h' + i, i === 3 && extra ? H(q + 34, 92) : H(c, 54)], ['g' + i, H(c, 130)]])), k0: H(p - 32, 92), k1: H(s + 32, 92) }; };
const VAST = [105, 155, 205, 255], LOS = [54, 104, 246, 296];
export const KRAKEN = zet('ks-kraken', maak({ naam: 'Een keten van vier koolstofatomen breekt. Eén waterstofatoom verhuist naar het linkerstuk. In het rechterstuk ontstaat een dubbele binding.', hoog: 196, scenes: [
  { tekst: 'Een keten van 4 C-atomen. Elke C heeft vier bindingen.', items: { m: L(155, 92, 50, 0), ...kraak(VAST), t: T(180, 182, 'C₄H₁₀') } },
  { tekst: 'De keten breekt in het midden. Beide stukken hebben nu een C-atoom met één binding te weinig.', items: { ...kraak(LOS), t: T(180, 182, 'twee stukken: allebei iets te kort', 16) } },
  { tekst: 'Er komen geen H-atomen bij. Het linkerstuk krijgt er één van het rechterstuk. Links is nu alles vol: een alkaan.', items: { y: L(104, 92, 26, 0), ...kraak(LOS, 1), t3: T(76, 182, 'C₂H₆') } },
  { tekst: 'Rechts hebben nu twee C-atomen een binding te weinig. Zij pakken elkaar dubbel vast: een alkeen.', items: { y: L(104, 92, 26, 0), dub: L(246, 85, 50, 0), ...kraak(LOS, 1), t3: T(76, 182, 'C₂H₆'), t4: T(272, 182, 'C₂H₄') } }
] }));

/* Plastic in stukjes: steeds 64 blokjes, dus steeds evenveel plastic. */
const V = 11, deel = (groep, gat) => rij(64, i => { const k = i % 8, r = i >> 3, b = 7 * V + (8 / groep - 1) * gat; return ['p' + i, ['snipper', 180 - b / 2 + k * V + Math.floor(k / groep) * gat, 82 - (7 * V + (8 / groep - 1) * Math.min(gat, 60 / (8 / groep))) / 2 + r * V + Math.floor(r / groep) * Math.min(gat, 60 / (8 / groep)), {}]]; });
export const PLASTIC = zet('ks-plastic', maak({ naam: 'Een stuk plastic breekt in 4, in 16 en in 64 stukjes. De hoeveelheid plastic blijft gelijk.', hoog: 190, soorten: { snipper: () => `<rect x="${-V / 2}" y="${-V / 2}" width="${V}" height="${V}" fill="#4f7fbd" stroke="#4f7fbd" stroke-width="0.8"/>` }, scenes: [
  { tekst: 'Eén stuk plastic van 10 gram drijft in zee.', items: { ...deel(8, 0), t: T(180, 178, '1 stuk · 10 gram') } },
  { tekst: 'Zon en golven maken het bros. Het breekt in stukken. Samen is het nog steeds 10 gram.', items: { ...deel(4, 60), t: T(180, 178, '4 stukken · 10 gram') } },
  { tekst: 'De stukken breken weer. Ze worden kleiner, maar er verdwijnt niets.', items: { ...deel(2, 50), t: T(180, 178, '16 stukken · 10 gram') } },
  { tekst: 'Uiteindelijk zijn het microplastics. Je ziet ze bijna niet meer, maar er is nog steeds 10 gram plastic.', items: { ...deel(1, 26), t: T(180, 178, '64 stukken · 10 gram') } }
] }));

klapAnimatie('ks-openklappen', { naam: 'propeen', groep: 'CH₃', koolstof: 3 });
spaghettiAnimatie('ks-spaghetti');

/* Twee rechte ketens en twee bijna ronde moleculen: hoeveel plekken raken elkaar? */
const recht = () => `<path d="M-100 0H100" stroke="${INKT}" stroke-width="4"/>${[-100, -50, 0, 50, 100].map(x => `<circle cx="${x}" r="20" fill="#4a4a4a" stroke="${INKT}" stroke-width="1.5"/>`).join('')}`, rond = () => `${[[-26, 0], [26, 0], [0, -26], [0, 26], [0, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#4a4a4a" stroke="${INKT}" stroke-width="1.5"/>`).join('')}`;
const tik = (x, y) => ['bol', x, y, { r: 7, k: '#f0a27c' }];
export const RAAK = zet('ks-raak', maak({ naam: 'Twee rechte ketens liggen over vijf plekken tegen elkaar. Twee ronde moleculen raken elkaar op één plek.', hoog: 210, soorten: { recht, rond }, scenes: [
  { tekst: 'Twee rechte moleculen pentaan. Elk bolletje is een C-atoom. De H-atomen zijn weggelaten.', items: { a: ['recht', 180, 40, {}], b: ['recht', 180, 136, {}], t: T(180, 200, 'pentaan') } },
  { tekst: 'Ze passen goed tegen elkaar. Ze raken elkaar op vijf plekken. De vanderwaalsbinding is sterk.', items: { a: ['recht', 180, 62, {}], b: ['recht', 180, 114, {}], ...rij(5, i => ['r' + i, tik(80 + 50 * i, 88)]), t: T(180, 200, '5 plekken: 309 K') } },
  { tekst: 'Nu dezelfde vijf C-atomen, maar vertakt. De moleculen zijn bijna rond.', items: { c: ['rond', 90, 88, {}], d: ['rond', 270, 88, {}], t: T(180, 200, '2,2-dimethylpropaan', 16) } },
  { tekst: 'Ze raken elkaar maar op één plek. De vanderwaalsbinding is zwakker. Het kookpunt is lager.', items: { c: ['rond', 132, 88, {}], d: ['rond', 228, 88, {}], z: tik(180, 88), t: T(180, 200, '1 plek: 283 K') } }
] }));

export const HULP = {
  'ks-fossiel': { geen: 'noemt de drie brandstoffen en hoe ze ontstaan' },
  'ks-mengsel': { geen: 'hoe het scheiden werkt, staat bij de volgende stap' },
  'ks-fracties': { voorkennis: [{ naar: '../scheidingslab.html', tekst: 'Scheidingsmethoden', waarom: 'Daar zie je eerst hoe destilleren werkt.' }],
    snap: `<p>Waarom komt de ene stof bovenin uit en de andere onderin? Dat hangt af van de <b>lengte van de moleculen</b>. Lange moleculen trekken elkaar sterker aan. Ze worden al vloeibaar als het nog heet is.</p><div data-uh-anim="ks-trap"></div>`
  },
  'ks-alkanen': {
    snap: `<p>Waar komt de + 2 in CₙH₂ₙ₊₂ vandaan? Dat kun je <b>zien</b> als je het molecuul opbouwt, zoals een trein. De letter n is het aantal wagons, dus het aantal C-atomen.</p><div data-uh-anim="ks-trein"></div>`
  },
  'ks-alkenen': {
    snap: `<p>Waarom heeft een alkeen <b>2 H-atomen minder</b> dan een alkaan? Stel je voor dat elk C-atoom vier handen heeft. Alle handen moeten iets vasthouden. Laat je er een los, dan zoekt die hand iets anders.</p><div data-uh-anim="ks-handen"></div>`
  },
  'ks-tekenen': { geen: 'de stap is zelf een stappenplan; de vier handen staan bij de vorige stap' },
  'ks-kraken': {
    snap: `<p>Waarom krijg je niet gewoon twee alkanen? Tel de <b>H-atomen</b>. Na het breken is er niet genoeg waterstof om allebei de stukken vol te maken.</p><div data-uh-anim="ks-kraken"></div>`,
    voorkennis: [{ stap: 'ks-alkenen', tekst: 'Alkenen', waarom: 'Daar zie je hoe een dubbele binding ontstaat.' }]
  },
  'ks-polymeer': {
    snap: `<p>Hoe kan een molecuul zich aan een ander vastmaken als alle bindingen al bezet zijn? De <b>dubbele binding</b> klapt open. Dan heeft elk C-atoom weer een binding over voor een buurman.</p><div data-uh-anim="ks-openklappen"></div>`
  },
  'ks-thermoplast': {
    snap: `<p>Denk aan een bord <b>spaghetti</b> en aan een <b>visnet</b>. De slierten spaghetti liggen los en glijden langs elkaar. De draden van een net zitten met knopen aan elkaar vast.</p><div data-uh-anim="ks-spaghetti"></div>`
  },
  'ks-milieu': {
    snap: `<p>Plastic breekt in zee wel in stukjes. Waarom zeg je dan dat het niet wordt <b>afgebroken</b>? Een klein stukje plastic is nog steeds plastic. Afbreken betekent dat er andere stoffen ontstaan, zoals water en CO₂.</p><div data-uh-anim="ks-plastic"></div>`
  },
  'ks-kookpunt': { voorkennis: [{ naar: '../bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Daar leer je de verschillende bindingen tussen deeltjes kennen.' }],
    snap: `<p>Denk aan een zak vol losse kralenkettingen. Korte kettingen haal je zo uit elkaar. Lange kettingen raken elkaar op veel meer plekken en blijven hangen. De <b>ketting zelf</b> gaat daarbij niet kapot. Zo is het ook bij koken: de moleculen laten elkaar los, maar blijven zelf heel.</p>`
  },
  'ks-vertakt': {
    snap: `<p>De twee stoffen hebben evenveel atomen en dezelfde massa. Toch is het kookpunt anders. Denk aan twee potloden naast elkaar en aan twee knikkers naast elkaar. Potloden raken elkaar over de hele lengte, knikkers maar op één punt. Kijk op hoeveel <b>plekken</b> twee moleculen elkaar raken.</p><div data-uh-anim="ks-raak"></div>`
  },
  'ks-kraken-hv': {
    snap: `<p>Maak een lijstje met twee kolommen: C en H. Zet links van de pijl alles bij elkaar. Trek daar elk molecuul van af dat je rechts al kent. Wat overblijft, is de <b>ontbrekende formule</b>. Bij C₁₀H₂₂ min C₅H₁₂ blijft C₅H₁₀ over. Haal je daar C₂H₄ af, dan houd je C₃H₆ over.</p>`,
    meer: `<p>In Nederland en België staan grote <b>stoomkrakers</b>. Daarin gaat nafta met stoom door buizen van ongeveer 850 °C. Dat duurt minder dan een seconde. Daarna moet het gas heel snel afkoelen. Anders breken de alkenen verder af en ontstaat er roet.</p>`
  },
  'ks-terug': {
    snap: `<p>Vergelijk plastic met een trui. Je kunt een oude trui <b>vermaken</b> tot een poetsdoek: snel, maar minder waard. Dat lijkt op mechanische recycling. Je kunt hem ook helemaal <b>uithalen</b> tot losse draad en een nieuwe trui breien. Dat kost meer werk, maar je krijgt weer goede kwaliteit. Dat lijkt op chemische recycling.</p>`
  },
  vervolg: [
    { naar: '../broeikaseffect/index.html', tekst: 'Broeikaseffect', waarom: 'Daar zie je wat het verbranden van aardolie met het klimaat doet.' },
    { naar: '../naamgeving/index.html', tekst: 'Organische naamgeving', waarom: 'Voor havo en vwo: daar leer je de systematische namen van koolstofverbindingen.' }
  ]
};
