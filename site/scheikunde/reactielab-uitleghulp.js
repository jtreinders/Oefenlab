/* Hulpteksten bij Uitleg van Reactievergelijkingen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in RL_WALK en rlWalkSteps
   in reactielab.html. Een zelfgekozen reactie gebruikt dezelfde stap-ID's. Er staat geen reactie uit de oefenlijst in: de voorbeelden zijn
   fietsen, broodjes, schoenen en een recept. */
import './uitlegbeeld.js';
const { maak, zet, torens, INKT, KLEUR } = globalThis.UitlegBeeld;
const EEN = 'één duidelijke handeling', VOLGT = 'zelfde manier als in het voorbeeld van methaan';

/* Fietsen: meer wielen nodig? Pak nog een fiets, verbouw de fiets niet. */
const wiel = (x, r = 20) => `<circle cx="${x}" cy="0" r="${r}" fill="#fff" stroke="${INKT}" stroke-width="4"/><circle cx="${x}" r="3" fill="${INKT}"/>`;
const fiets = r => (r.n === 2 ? [-32, 32] : [-60, -20, 20, 60]).map(x => wiel(x, r.n === 2 ? 20 : 17)).join('') + `<path d="${r.n === 2 ? 'M-32 0L-14 -34H20L-4 0ZM32 0L18 -42M-4 0L-18 -42' : 'M-60 0L-40 -34H46L20 0H-20L-40 -34M60 0L44 -42M-20 0L-46 -42'}" fill="none" stroke="${KLEUR[2]}" stroke-width="5" stroke-linejoin="round"/><path d="${r.n === 2 ? 'M12 -44H28M-26 -43H-10' : 'M36 -44H54M-54 -43H-38'}" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>`;
export const FIETSEN = zet('rv-fietsen', maak({ naam: 'Eén fiets heeft 2 wielen. Voor 4 wielen pak je een tweede fiets.', hoog: 196, soorten: { fiets }, scenes: [
  { tekst: 'Een fiets heeft 1 frame en 2 wielen. Je hebt 4 wielen nodig. Wat doe je?', items: { a: ['fiets', 180, 116, { n: 2 }], t: ['tekst', 180, 30, { t: '2 wielen', m: 18 }] } },
  { tekst: 'Niet zo! Twee wielen erbij aan hetzelfde frame. Dit is geen gewone fiets meer. Zo wordt H₂O met een ander klein getal een andere stof.', items: { c: ['fiets', 180, 116, { n: 4 }], x: ['tekst', 180, 172, { t: '✗ een ander ding', m: 17 }], t: ['tekst', 180, 30, { t: '4 wielen', m: 18 }] } },
  { tekst: 'Wel zo: pak nog een hele fiets. 2 fietsen hebben samen 4 wielen. Het getal 2 staat ervóór.', items: { a: ['fiets', 95, 116, { n: 2 }], b: ['fiets', 265, 116, { n: 2 }], x: ['tekst', 180, 172, { t: '✓ 2 fietsen', m: 17 }], t: ['tekst', 180, 30, { t: '4 wielen', m: 18 }] } }
] }));

export const PAKKEN = zet('rv-pakken', torens({ a: 6, b: 4, blokA: '6', blokB: '4', links: 'broodjes', rechts: 'worstjes', naam: 'Stapels pakken: broodjes per 6 en worstjes per 4. Er komen pakken bij tot de aantallen gelijk zijn.',
  zin: (p, m, n) => n ? `${p} broodjes en ${m} worstjes. Er zijn te weinig ${p < m ? 'broodjes' : 'worstjes'}: pak een pak erbij.` : `Eén pak van elk: ${p} broodjes en ${m} worstjes. Dat past niet.`,
  slot: (x, y, h) => `${x} pakken broodjes en ${y} pakken worstjes: allebei ${h}. Dat is het kleinste getal dat in 6 en in 4 past.` }));

/* Recept keer 2: twee halve eieren worden één heel ei. */
const ei = () => `<ellipse rx="15" ry="19" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="1.6"/>`, half = r => `<path d="M0 -19A15 19 0 0 ${r.kant < 0 ? 0 : 1} 0 19Z" fill="${KLEUR[2]}" stroke="${INKT}" stroke-width="1.6"/>`;
const kop = r => `<path d="M-19 -14H19L14 15H-14Z" fill="${KLEUR[1]}" stroke="${INKT}" stroke-width="1.6"/>`, koek = () => `<ellipse rx="24" ry="9" fill="#ecd3a0" stroke="${INKT}" stroke-width="1.6"/>`;
const regel = (n, y, s = 1) => ({ ['m' + n]: ['kop', 40, y, {}], ['e' + n]: ['ei', 116, y, {}], ['h' + n]: ['half', s > 0 ? 150 : 162, y, { kant: s }], ['p' + n]: ['tekst', 214, y + 7, { t: '→', m: 22 }], ['k' + n]: ['koek', 266, y, {}], ['l' + n]: ['koek', 322, y, {}] });
export const RECEPT = zet('rv-recept', maak({ naam: 'Een recept met anderhalf ei wordt twee keer gemaakt. De twee halve eieren vormen samen één ei.', hoog: 200, soorten: { ei, half, kop, koek }, scenes: [
  { tekst: 'Een recept: 1 kop meel en 1½ ei geven 2 pannenkoeken. Een half ei kun je niet kopen.', items: { ...regel(0, 70), t: ['tekst', 180, 176, { t: '1 meel + 1½ ei → 2', m: 18 }] } },
  { tekst: 'Maak het recept daarom twee keer. Alles verdubbelt, ook het meel en de pannenkoeken.', items: { ...regel(0, 50), ...regel(1, 112, -1), t: ['tekst', 180, 176, { t: 'alles × 2', m: 18 }] } },
  { tekst: 'De twee halve eieren zijn samen 1 ei. Nu staan er alleen hele getallen: 2, 3 en 4.', items: { ...regel(0, 50), ...regel(1, 112, -1), h0: ['half', 150, 81, { kant: 1 }], h1: ['half', 150, 81, { kant: -1 }], t: ['tekst', 180, 176, { t: '2 meel + 3 ei → 4', m: 18 }] } }
] }));

export const HULP = {
  /* ---------- methaan ---------- */
  'rv-formules': { geen: 'schrijft alleen de reactie op' },
  'rv-tellen': {
    snap: `<p>Er staan twee soorten getallen. Vermenigvuldig ze met elkaar. Reken het na met fietsen: F is het frame, W is een wiel. Een fiets is dan FW₂.</p>
<p>Bij <b>3 FW₂</b> heb je 3 fietsen:</p><ul><li>F: 3 × 1 = 3 frames</li><li>W: 3 × 2 = 6 wielen</li></ul>
<p>Het getal ervóór telt dus voor <b>alles</b> in de formule.</p>`,
    voorkennis: [{ stap: 'rv-waterstof', tekst: 'Een getal vóór de formule', waarom: 'Daar zie je waarom je het kleine getal nooit verandert.' }]
  },
  'rv-eerste': { geen: EEN },
  'rv-waterstof': { voorkennis: [{ naar: 'formulelab.html', tekst: 'Formules en namen', waarom: 'Daar oefen je wat de kleine getallen in een formule betekenen.' }],
    snap: `<p>Waarom mag je het kleine getal niet veranderen? Vergelijk het met een fiets. Heb je meer wielen nodig, dan schroef je geen extra wielen aan de fiets. Je pakt <b>nog een fiets</b>.</p><div data-uh-anim="rv-fietsen"></div>`
  },
  'rv-zuurstof': {
    snap: `<p>Waarom doe je zuurstof als <b>laatste</b>? O₂ staat los. Er zit alleen O in. Verander je het getal vóór O₂, dan blijft alles gelijk wat je al goed had.</p>
<p>Begin je met O, dan klopt O straks weer niet als je C of H aanpast. Dan doe je dubbel werk.</p>`
  },
  'rv-controle': { geen: EEN },
  'rv-kijk': {
    meer: `<p>Atomen verdwijnen niet, ook niet na heel lange tijd. Ze wisselen alleen van partner. De meeste waterstofatomen in je lichaam zijn bijna zo oud als het <b>heelal</b>: ruim 13 miljard jaar.</p>
<p>Ze zaten eerder in sterrenstof, in zeewater en misschien wel in een dinosaurus. Nu zitten ze even in jou.</p>`
  },
  /* ---------- aluminium ---------- */
  'rv-al-formules': { geen: 'schrijft op en telt, zoals bij methaan' }, 'rv-al-begin': { geen: EEN },
  'rv-al-samen': {
    snap: `<p>Dit probleem ken je van de barbecue. Broodjes zitten per 6 in een pak, worstjes per 4. Je wilt er van allebei <b>evenveel</b>.</p>
<p>Koop om en om een pak erbij, tot de aantallen gelijk zijn.</p><div data-uh-anim="rv-pakken"></div>`
  },
  'rv-al-opnieuw': { geen: 'de stap legt zelf uit waarom je opnieuw telt' }, 'rv-al-kijk': { geen: 'controle, zoals bij methaan' },
  /* ---------- methanol ---------- */
  'rv-me-formules': { geen: 'schrijft op en telt, zoals bij methaan' }, 'rv-me-c': { geen: VOLGT }, 'rv-me-h': { geen: VOLGT },
  'rv-me-zuurstof': { geen: 'laat zien dat het niet uitkomt; de volgende stap lost het op' },
  'rv-me-half': {
    snap: `<p>O-atomen uit O₂ komen altijd per twee, net als <b>schoenen</b>. Heb je 5 schoenen nodig, dan zijn dat 2½ paar. Op papier klopt dat precies.</p>
<p>In de winkel kan het niet: niemand verkoopt een half paar. Daarom moet er nog een stap komen.</p>`
  },
  'rv-me-dubbel': {
    snap: `<p>Verdubbel <b>elk</b> getal, niet alleen het halve. Anders klopt de rest niet meer. Het gaat net als bij een recept: maak je twee keer zoveel, dan heb je van alles twee keer zoveel nodig.</p><div data-uh-anim="rv-recept"></div>`
  },
  'rv-me-kijk': { geen: 'controle, zoals bij methaan' },
  /* ---------- alleen bij een zelfgekozen reactie ---------- */
  'rv-lastig': { geen: 'toont de oplossing van een zelfgekozen reactie' }, 'rv-grootste': { geen: 'de stap legt de andere aanpak zelf uit' }, 'rv-kleiner': { geen: EEN },
  vervolg: [
    { naar: 'verbranding/index.html', tekst: 'Verbranden en blussen', waarom: 'Daar maak je vergelijkingen van verbrandingen.' },
    { naar: 'massalab.html', tekst: 'Massa en massapercentage', waarom: 'Daar reken je met een kloppende vergelijking.' }
  ]
};
