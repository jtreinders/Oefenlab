/* Hulpteksten bij Uitleg van Formules en namen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in FL_WALK in formulelab.html.
   Een zelfgekozen stof gebruikt dezelfde stap-ID's en dus dezelfde hulp. Oefenen trekt uit alle ionen en moleculen van het lab:
   de voorbeelden hier zijn daarom verzonnen ionen (X en Y) of dingen uit het dagelijks leven. */
import './uitlegbeeld.js';
const { maak, zet, torens } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const NOEMT = 'noemt één ding; het beeld laat het zien', EEN = 'één duidelijke handeling';

export const LADING = zet('fn-torens', torens({ a: 4, b: 3, blokA: '4+', blokB: '3−', links: 'X⁴⁺', rechts: 'Y³⁻', naam: 'Twee torens van blokken met 4 plus en blokken met 3 min. Er komen blokken bij tot ze even hoog zijn.',
  zin: (p, m, n) => n ? `${p} plus en ${m} min. De ${p < m ? 'plustoren' : 'mintoren'} is te laag: daar komt een blok bij.` : `Eén ion van elk: ${p} plus en ${m} min. Niet gelijk.`,
  slot: (x, y, h) => `${h} plus en ${h} min: gelijk, samen 0. Je hebt ${x} × X⁴⁺ en ${y} × Y³⁻ nodig.` }));

/* Tasjes: een haakje is een tasje. Alles erin telt mee met het cijfer erachter. */
const tas = (x, n) => ({ ['t' + n]: ['blok', x, 92, { b: 84, h: 76, k: 'wit', rond: 12 }], ['b' + n]: ['blok', x, 74, { b: 42, h: 22, k: 1, t: 'B' }], ['p' + n]: ['bol', x - 17, 108, { r: 13, k: 2, t: 'A' }], ['q' + n]: ['bol', x + 17, 108, { r: 13, k: 2, t: 'A' }] });
export const TASJES = zet('fn-tasjes', maak({ naam: 'Drie tasjes met elk één brood en twee appels worden uitgepakt.', hoog: 200, scenes: [
  { tekst: 'Een tasje met 1 brood (B) en 2 appels (A). Dat schrijf je als BA₂.', items: { ...tas(180, 0), f: ['tekst', 180, 30, { t: 'BA₂', m: 20 }] } },
  { tekst: 'Je hebt 3 van die tasjes. De haakjes zijn het tasje: (BA₂)₃.', items: { ...tas(180, 0), ...tas(70, 1), ...tas(290, 2), f: ['tekst', 180, 30, { t: '(BA₂)₃', m: 20 }] } },
  { tekst: 'Pak ze uit: 3 broden en 6 appels. Zonder haakjes staat er BA₂₃. Dan zou je 23 appels hebben.', items: { ...rij(3, i => ['b' + i, ['blok', 60 + i * 54, 80, { b: 42, h: 22, k: 1, t: 'B' }]]), ...rij(3, i => ['p' + i, ['bol', 60 + i * 72, 134, { r: 13, k: 2, t: 'A' }]]), ...rij(3, i => ['q' + i, ['bol', 96 + i * 72, 134, { r: 13, k: 2, t: 'A' }]]), n1: ['tekst', 310, 86, { t: '3 × B' }], n2: ['tekst', 310, 140, { t: '6 × A' }], f: ['tekst', 180, 30, { t: '(BA₂)₃', m: 20 }] } }
] }));

/* Dambord: hoe groot het bord ook is, de verhouding blijft 1 : 1. */
const bord = n => ({ ...rij(n * n, i => { const r = Math.floor(i / n), k = i % n; return [`v${r}-${k}`, ['blok', 180 + (k - (n - 1) / 2) * 20, 92 + (r - (n - 1) / 2) * 20, { b: 20, h: 20, rond: 0, k: (r + k) % 2 ? 1 : 'wit' }]]; }), t: ['tekst', 180, 206, { t: `${n * n / 2} wit : ${n * n / 2} paars`, m: 17 }] });
export const BORD = zet('fn-dambord', maak({ naam: 'Een dambord dat steeds groter wordt. Er zijn steeds evenveel witte als paarse vakjes.', hoog: 216, scenes: [
  { tekst: 'Een stukje van een dambord: 2 witte en 2 paarse vakjes. De verhouding is 1 : 1.', items: bord(2) },
  { tekst: 'Een groter stuk: 8 witte en 8 paarse vakjes. Dat is nog steeds 1 : 1.', items: bord(4) },
  { tekst: 'Een heel bord: 32 en 32. De verhouding verandert niet. Zo werkt ook de formule van een zout.', items: bord(8) }
] }));

/* ---------- havo/vwo ---------- */
/* Handen: een atoom met covalentie 2 heeft twee handen. Alle handen moeten vast. */
const hand = (x, y, dx, dy, vast) => ['lijn', x, y, { dx, dy, d: 5, k: vast ? '#17703f' : '#8a5a00' }];
export const HANDEN = zet('fn-handen', maak({ naam: 'Vier mensen, elk met een vast aantal handen, geven elkaar een hand tot er geen hand meer over is.', hoog: 200, scenes: [
  { tekst: 'Zie een atoom als een poppetje met handen. A heeft 3 handen, B heeft er 2 en C heeft er 1.', items: { a: ['bol', 90, 90, { r: 26, k: 1, t: 'A', m: 20 }], a1: hand(116, 90, 20, 0), a2: hand(90, 116, 0, 20), a3: hand(64, 90, -20, 0), b: ['bol', 210, 90, { r: 26, k: 2, t: 'B', m: 20 }], b1: hand(184, 90, -20, 0), b2: hand(236, 90, 20, 0), c: ['bol', 310, 90, { r: 20, k: 3, t: 'C', m: 20 }], c1: hand(290, 90, -18, 0) } },
  { tekst: 'A en C geven elkaar een hand. C heeft nu geen hand meer over.', items: { c: ['bol', 60, 90, { r: 20, k: 3, t: 'C', m: 20 }], c1: hand(80, 90, 30, 0, 1), a: ['bol', 134, 90, { r: 26, k: 1, t: 'A', m: 20 }], a1: hand(160, 84, 20, 0), a2: hand(160, 98, 20, 0), b: ['bol', 270, 90, { r: 26, k: 2, t: 'B', m: 20 }], b1: hand(244, 84, -20, 0), b2: hand(244, 98, -20, 0) } },
  { tekst: 'A heeft nog 2 handen, B ook. Ze geven elkaar allebei de handen. Dat is een dubbele binding.', items: { c: ['bol', 90, 90, { r: 20, k: 3, t: 'C', m: 20 }], c1: hand(110, 90, 30, 0, 1), a: ['bol', 164, 90, { r: 26, k: 1, t: 'A', m: 20 }], a1: hand(190, 83, 50, 0, 1), a2: hand(190, 99, 50, 0, 1), b: ['bol', 264, 90, { r: 26, k: 2, t: 'B', m: 20 }] } }
] }));
/* Spons: een droge spons en een spons met water zijn allebei spons. Er hoort een vast aantal druppels bij. */
const druppels = (n, y, o = {}) => rij(n, i => ['d' + i, ['bol', 140 + i * 40, y, { r: 9, k: 4, ...o }]]);
export const SPONS = zet('fn-spons', maak({ naam: 'Een ei-doos met vakjes. In elk vakje past één druppel water. Bij verwarmen gaan de druppels eruit.', hoog: 200, scenes: [
  { tekst: 'Een doos met drie vakjes. Elk vakje is een vaste plek tussen de ionen van een zout.', items: { doos: ['blok', 180, 120, { b: 150, h: 52, k: 1, rond: 8 }], ...rij(3, i => ['v' + i, ['bol', 140 + i * 40, 120, { r: 14, k: 'wit' }]]) } },
  { tekst: 'In elk vakje past één watermolecuul. Het zijn er dus altijd 3: niet 2 en niet 4.', items: { doos: ['blok', 180, 120, { b: 150, h: 52, k: 1, rond: 8 }], ...rij(3, i => ['v' + i, ['bol', 140 + i * 40, 120, { r: 14, k: 'wit' }]]), ...druppels(3, 120), t: ['tekst', 180, 60, { t: 'doos·3 water' }] } },
  { tekst: 'Verwarm je de doos, dan gaat het water eruit. De doos blijft over.', items: { doos: ['blok', 180, 120, { b: 150, h: 52, k: 1, rond: 8 }], ...rij(3, i => ['v' + i, ['bol', 140 + i * 40, 120, { r: 14, k: 'wit' }]]), ...druppels(3, 34, { tril: 4 }) } }
] }));
/* Pizza met drie of vier punten: de naam verandert, de prijs niet. */
const ster = (n, k) => rij(n, i => { const h = (-90 + i * 360 / n) * Math.PI / 180; return ['o' + i, ['bol', 180 + 54 * Math.cos(h), 100 + 54 * Math.sin(h), { r: 17, k: 3, t: 'O' }]]; });
export const EINDE = zet('fn-einde', maak({ naam: 'Een atoom Z met vier O-atomen, daarna met drie O-atomen. De lading blijft gelijk.', hoog: 200, scenes: [
  { tekst: 'Alleen het atoom Z, met lading 2−. De naam eindigt op -ide.', items: { z: ['bol', 180, 100, { r: 24, k: 2, t: 'Z', m: 20 }], l: ['tekst', 290, 50, { t: '2−', m: 22 }], n: ['tekst', 180, 192, { t: '…ide', m: 18 }] } },
  { tekst: 'Z met 4 O-atomen eraan vast. Samen lading 2−. De naam eindigt op -aat.', items: { z: ['bol', 180, 100, { r: 24, k: 2, t: 'Z', m: 20 }], ...ster(4), l: ['tekst', 290, 50, { t: '2−', m: 22 }], n: ['tekst', 180, 192, { t: '…aat', m: 18 }] } },
  { tekst: 'Eén O-atoom minder. De lading is nog steeds 2−. De naam eindigt nu op -iet.', items: { z: ['bol', 180, 100, { r: 24, k: 2, t: 'Z', m: 20 }], ...ster(3), l: ['tekst', 290, 50, { t: '2−', m: 22 }], n: ['tekst', 180, 192, { t: '…iet', m: 18 }] } }
] }));

export const HULP = {
  /* ---------- een zout: van naam naar formule ---------- */
  'fn-zout-naam': { geen: 'de kaart Zout of moleculaire stof? eronder zet de keuze naast elkaar' },
  'fn-zout-ionen': { geen: 'alleen opzoeken; de tabel staat eronder' },
  'fn-zout-nul': { voorkennis: [{ naar: 'deeltjeslab.html', tekst: 'Atomen en ionen', waarom: 'Daar zie je hoe een ion aan zijn lading komt.' }],
    snap: `<p>Bouw twee torens. Links komen de plussen, rechts de minnen. Is een toren te laag? Leg er dan een ion bij. Ga door tot ze <b>even hoog</b> zijn.</p>
<p>Verzonnen voorbeeld: X⁴⁺ en Y³⁻.</p><div data-uh-anim="fn-torens"></div>`
  },
  'fn-zout-verhouding': {
    snap: `<p>De formule zegt niet hoeveel ionen er in een korrel zitten. Dat zijn er veel te veel. Hij zegt alleen de <b>verhouding</b>.</p>
<p>Kijk naar een dambord. Of je nu een klein stuk neemt of het hele bord: er is steeds evenveel van elke kleur.</p><div data-uh-anim="fn-dambord"></div>`
  },
  'fn-zout-formule': {
    snap: `<p>Wanneer zet je haakjes? Zie ze als een <b>tasje</b>. Alles wat erin zit, telt mee met het cijfer erachter.</p>
<p>Haakjes zijn alleen nodig als er een <b>groepje</b> atomen meer dan één keer voorkomt.</p><div data-uh-anim="fn-tasjes"></div>`
  },
  'fn-zout-rooster': { geen: 'het 3D-beeld laat het rooster zien' },
  /* ---------- een moleculaire stof ---------- */
  'fn-mol-soort': { geen: 'de kaart Zout of moleculaire stof? eronder zet de keuze naast elkaar' },
  'fn-mol-tellen': { geen: EEN }, 'fn-mol-molecuul': { geen: NOEMT },
  'fn-mol-voorvoegsels': {
    snap: `<p>Je kent deze woordjes al een beetje. Een <b>tri</b>atlon heeft drie sporten. Het <b>Penta</b>gon is een gebouw met vijf hoeken.</p>
<p>Staat er vóór het <b>eerste</b> atoom niets? Dan is er één van. <i>Mono</i> laat je daar weg. Bij het <b>laatste</b> atoom zeg je mono wel.</p>`
  },
  'fn-mol-ide': { geen: 'één duidelijke regel; de tabel met namen staat eronder' }, 'fn-mol-naam': { geen: 'zet de stukken achter elkaar' }, 'fn-mol-los': { geen: NOEMT },
  /* ---------- Romeinse cijfers ---------- */
  'fn-rom-ijzer': {
    snap: `<p>Fe₂ en Fe²⁺ lijken op elkaar, maar betekenen iets heel anders. Kijk waar de 2 staat.</p>
<ul><li><b>Onder</b>, zoals in Fe₂: het <b>aantal</b>. Er zijn twee ijzerionen.</li><li><b>Boven</b>, zoals in Fe²⁺: de <b>lading</b> van één ijzerion.</li></ul>
<p>Uit de 2 onderaan kun je de lading dus nog niet aflezen.</p>`
  },
  'fn-rom-bekend': {
    snap: `<p>Waarom begin je bij zuurstof? Omdat je die lading <b>zeker weet</b>. Bij ijzer weet je het nog niet: het kan 2+ of 3+ zijn.</p>
<p>Het werkt als een som met één onbekende. Reken eerst uit wat je al weet. Wat overblijft, is voor het ijzer.</p>`
  },
  'fn-rom-nul': {
    snap: `<p>Zie de min als een <b>schuld</b> die je samen betaalt. Drie vrienden hebben samen 12 euro schuld. Ze betalen evenveel: 12 : 3 = 4 euro per persoon.</p>
<p>Zo verdeel je de lading ook. Deel de totale lading door het <b>aantal</b> metaalionen.</p>`
  },
  'fn-rom-naam': { geen: 'schrijft alleen de gevonden lading op' },
  /* ---------- havo/vwo: ionen op -ide, -iet en -aat ---------- */
  'fn-iet-ide': { geen: EEN }, 'fn-iet-aat': { geen: 'de volgende stap zet -aat en -iet naast elkaar en heeft de hulp' },
  'fn-iet-iet': {
    snap: `<p>Kijk alleen naar het <b>einde</b> van de naam.</p><ul><li><b>-ide</b>: geen zuurstof.</li><li><b>-aat</b>: met zuurstof.</li><li><b>-iet</b>: ook met zuurstof, maar één O minder dan -aat.</li></ul><div data-uh-anim="fn-einde"></div>`,
    meer: `<p>Waarom verandert de lading niet als er een O weggaat? Er verdwijnt een heel O-<b>atoom</b>, zonder lading. Er gaat geen O<sup>2−</sup>-ion weg. De elektronen die het ion extra had, blijven dus achter.</p>`
  },
  'fn-iet-stikstof': { geen: 'dezelfde regel als in de vorige stap' },
  'fn-iet-waterstof': {
    snap: `<p>Reken met de lading als met geld. Je hebt een schuld van 2 (2−). Je krijgt er 1 bij (H<sup>+</sup>). Je houdt een schuld van 1 over (1−).</p><p class="uh-som">2− en 1+ samen: 1−</p>`
  },
  'fn-iet-acetaat': { geen: 'noemt één ion; het beeld laat het zien' },
  /* ---------- havo/vwo: hydraten ---------- */
  'fn-hyd-zout': { geen: 'dit is de stof van de eerdere voorbeelden over zouten' },
  'fn-hyd-water': {
    snap: `<p>Een hydraat is geen nat zout. Het water zit op <b>vaste plekken</b> in het kristal, zoals eieren in een eierdoos. Daarom is het aantal altijd gelijk.</p><div data-uh-anim="fn-spons"></div>`,
    meer: `<p>Waarom blijft water in het kristal zitten? Een watermolecuul heeft een licht negatieve kant (bij O) en licht positieve kanten (bij H). De O-kant wordt aangetrokken door de positieve ionen. In blauw kopersulfaat zitten vier van de vijf watermoleculen rond het Cu<sup>2+</sup>-ion. Dat geeft de blauwe kleur.</p>`
  },
  'fn-hyd-formule': {
    snap: `<p>Lees de formule in twee stukken. Vóór de punt staat het <b>zout</b>. Ná de punt staat het <b>water</b>.</p><p>Het getal na de punt schrijf je gewoon groot. Het telt voor het hele watermolecuul. In XY·3H<sub>2</sub>O zitten dus 3 × 2 = 6 H-atomen en 3 O-atomen van het water.</p>`
  },
  'fn-hyd-naam': { geen: 'zet de stukken achter elkaar; de tabel met voorvoegsels staat eronder' },
  'fn-hyd-warm': { geen: 'het beeld laat zien dat het water weggaat' },
  /* ---------- havo/vwo: structuurformules ---------- */
  'fn-str-cov': {
    snap: `<p>Zie de covalentie als het aantal <b>handen</b> van een atoom. Elke hand wil een andere hand vasthouden. Er mag geen hand over zijn. Is er toch een hand over? Dan mist er een atoom of een dubbele binding.</p><div data-uh-anim="fn-handen"></div>`,
    meer: `<p>Een atoom wil evenveel buitenste elektronen als een edelgas: 8, en bij waterstof 2. Zuurstof heeft er 6 en komt er dus 2 tekort. Met twee gedeelde elektronenparen heeft het er 8. Daarom is de covalentie van O gelijk aan 2.</p>`
  },
  'fn-str-midden': {
    snap: `<p>Een atoom met één hand kan nooit in het midden staan. Het kan maar één ander vasthouden. H zit dus altijd aan de rand. C heeft vier handen en past goed in het midden.</p>`
  },
  'fn-str-enkel': { geen: 'het beeld tekent de bindingen één voor één' },
  'fn-str-over': {
    snap: `<p>Ga de atomen één voor één langs. Tel de streepjes die eraan vastzitten. Trek dat af van de covalentie. Wat overblijft, zijn de losse handen.</p><p>Hebben twee buren allebei een losse hand? Dan kunnen ze er een binding bij maken.</p>`
  },
  'fn-str-dubbel': { geen: 'voert uit wat in de vorige stap is bedacht' },
  'fn-str-ruimte': {
    meer: `<p>Waarom is methaan geen plat kruis? De vier elektronenparen rond C stoten elkaar af. Ze gaan zo ver mogelijk uit elkaar zitten. In een plat vlak is dat 90°. In de ruimte is het ruim 109°: een viervlak (tetraëder).</p>`
  },
  vervolg: [
    { naar: 'reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar gebruik je de formules in een reactie.' },
    { naar: 'massalab.html', tekst: 'Massa en massapercentage', waarom: 'Daar reken je met de formules.' },
    { naar: 'bindingen/index.html', tekst: 'Bindingen en roosters', waarom: 'Voor havo/vwo: daar zie je welke krachten de deeltjes bij elkaar houden.' }
  ]
};
