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
  vervolg: [
    { naar: 'reactielab.html', tekst: 'Reactievergelijkingen', waarom: 'Daar gebruik je de formules in een reactie.' },
    { naar: 'massalab.html', tekst: 'Massa en massapercentage', waarom: 'Daar reken je met de formules.' }
  ]
};
