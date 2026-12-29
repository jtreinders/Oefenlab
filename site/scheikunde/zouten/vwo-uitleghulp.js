/* Hulpteksten bij Uitleg van Zouten voor havo/vwo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in vwo-app.js.
   Voorbeelden met kobaltchloride: dat zout komt in Oefenen niet voor. De molaire massa's zijn die van Binas, met twee decimalen. */
import '../uitlegbeeld.js';
import { FIETSDELEN, fietsenAnimatie } from '../fietsdelen.js';
const { maak, zet, INKT } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }];

/* Drie fietsen uit elkaar: evenveel frames, dubbel zoveel wielen. */
const FX = [70, 180, 290];
export const TWEE = zet('zv-fietsen', maak({ naam: 'Drie fietsen worden uit elkaar gehaald. Dat geeft drie frames en zes wielen.', hoog: 196, soorten: FIETSDELEN, scenes: [
  { tekst: 'Er staan 3 fietsen op een plein. Elke fiets heeft 1 frame en 2 wielen.', items: { ...rij(3, i => ['f' + i, ['frame', FX[i], 92, {}]]), ...rij(6, i => ['w' + i, ['wiel', FX[i >> 1] + (i % 2 ? 17 : -17), 92, {}]]), t: T(180, 184, '3 fietsen') } },
  { tekst: 'Haal ze uit elkaar. Op hetzelfde plein liggen nu 3 frames en 6 wielen. Van de wielen zijn er dus twee keer zoveel.', items: { ...rij(3, i => ['f' + i, ['frame', FX[i], 66, {}]]), ...rij(6, i => ['w' + i, ['wiel', 55 + 50 * i, 126, {}]]), t: T(180, 184, '3 frames en 6 wielen') } }
] }));
fietsenAnimatie('zv-overmaat');

/* Siroop: acht deeltjes in 20 mL en daarna in 50 mL. De hoogte van de vloeistof hoort bij het volume (2,4 px per mL). */
const glas = r => `<rect x="-55" y="${(-r.v * 2.4).toFixed(1)}" width="110" height="${(r.v * 2.4).toFixed(1)}" fill="#f3b8d6" opacity="${(8 / r.v).toFixed(2)}"/><path d="M-55 -140V0H55V-140" fill="none" stroke="${INKT}" stroke-width="3"/>`;
const deel = v => rij(8, i => ['p' + i, ['bol', 180 - 39 + 26 * (i % 4), 158 - v * 2.4 * (i < 4 ? .28 : .74), { r: 7, k: 3 }]]);
export const SIROOP = zet('zv-siroop', maak({ naam: 'Een glas met een beetje siroop wordt aangevuld met water. Het aantal deeltjes blijft acht, maar ze zitten verder uit elkaar.', hoog: 200, soorten: { glas }, scenes: [
  { tekst: 'Een laagje siroop: 20 mL. Er zitten 8 suikerdeeltjes in.', items: { g: ['glas', 180, 158, { v: 20 }], ...deel(20), t: T(180, 188, '8 deeltjes in 20 mL') } },
  { tekst: 'Er komt 30 mL water bij. Er verdwijnt geen suiker en er komt geen suiker bij.', items: { g: ['glas', 180, 158, { v: 50 }], ...deel(50), t: T(180, 188, '+ 30 mL water') } },
  { tekst: 'Nog steeds 8 deeltjes, maar nu in 50 mL. Per milliliter zijn het er minder: de concentratie is lager.', items: { g: ['glas', 180, 158, { v: 50 }], ...deel(50), t: T(180, 188, '8 deeltjes in 50 mL') } }
] }));

export const HULP = {
  'zv-hydraten': {
    meer: `<p>Kristalwater kun je <b>voelen en zien</b>. In een gipsverband zit poeder waaruit het grootste deel van het kristalwater is verdwenen. Maakt de verpleegkundige het nat, dan nemen de ionen weer water op in hun rooster. Er groeien nieuwe kristallen die in elkaar haken. Daarom wordt het gips hard, ook zonder dat het droogt. Er komt warmte bij vrij: dat voel je door het verband heen.</p>
<p>Bij koper(II)sulfaat verandert de <b>kleur</b>. Met water rond het koper-ion is het blauw, zonder water is het wit.</p>`
  },
  'zv-molair': { voorkennis: [{ naar: '../formulelab.html', tekst: 'Formules en namen', waarom: 'Daar oefen je de formules van zouten.' }],
    snap: `<p>De punt in de formule is <b>geen keerteken</b>. Hij betekent: dit zout, <b>met daarbij</b> dit water. Je telt dus op. Het getal voor H₂O geldt voor het hele watermolecuul.</p>
<p>Een voorbeeld met CoCl₂·6H₂O:</p>
<div class="tabelvak"><table><tr><td>CoCl₂</td><td>58,93 + 2 × 35,45 = 129,83</td></tr><tr><td>6 H₂O</td><td>6 × 18,02 = 108,12</td></tr><tr><td><b>samen</b></td><td><b>237,95 g/mol</b></td></tr></table></div>
<p>Weeg je 237,95 g af, dan is bijna de helft daarvan water. Je hebt dan toch precies 1 mol CoCl₂.</p>`
  },
  'zv-kristalwater': {
    snap: `<p>Je vergelijkt twee <b>aantallen</b>, geen massa’s. Reken dus eerst allebei om naar mol. Een voorbeeld: 4,759 g CoCl₂·xH₂O wordt verhit. Er blijft 2,597 g CoCl₂ over.</p>
<div class="tabelvak"><table><tr><th></th><th>massa</th><th>mol</th></tr><tr><td>water</td><td>4,759 − 2,597 = 2,162 g</td><td>2,162 / 18,02 = 0,120</td></tr><tr><td>CoCl₂</td><td>2,597 g</td><td>2,597 / 129,83 = 0,0200</td></tr></table></div>
<p>Per mol zout is er 0,120 / 0,0200 = 6 mol water. Dus x = 6. Deel altijd water door zout, niet andersom.</p>`,
    voorkennis: [{ stap: 'zv-molair', tekst: 'Molaire massa van een hydraat', waarom: 'Daar zie je waar de 129,83 g/mol vandaan komt.' }]
  },
  'zv-oplossen': { geen: 'de vergelijking laat zien wat er vrijkomt; de aantallen lees je af uit de formule' },
  'zv-concentratie': {
    snap: `<p>Hoe kan [Cl⁻] groter zijn dan de concentratie van het zout zelf? Je telt <b>andere deeltjes</b>. Het volume blijft gelijk, maar uit één formule-eenheid komen twee chloride-ionen. Vergelijk het met fietsen op een plein die je uit elkaar haalt.</p><div data-uh-anim="zv-fietsen"></div>
<p>In de oplossing is het zout zelf er niet meer. [CaCl₂] vertelt alleen hoeveel je hebt opgelost.</p>`
  },
  'zv-maken': { voorkennis: [{ naar: '../chemisch-rekenlab/vwo.html', tekst: 'Chemisch rekenen (havo/vwo)', waarom: 'Daar oefen je rekenen met de mol.' }],
    snap: `<p>Volg de eenheden, dan kun je de volgorde niet verwisselen:</p>
<ol><li>liter × mol per liter = <b>mol</b></li><li>mol × gram per mol = <b>gram</b></li></ol>
<p>Waarom vul je aan <b>tot</b> de streep en doe je er niet gewoon 500 mL water bij? De concentratie gaat over het volume van de <b>oplossing</b>, niet van het water. Het opgeloste zout verandert het volume ook een beetje. Met 500 mL water kom je dus niet precies op 500 mL oplossing uit.</p>`
  },
  'zv-neerslag': {
    snap: `<p>Het ion waarvan je de minste mmol hebt, is niet altijd beperkend. Het gaat om hoeveel er <b>nodig</b> is. Vergelijk het met fietsen bouwen: je hebt meer wielen dan frames, en toch zijn de wielen het eerst op.</p><div data-uh-anim="zv-overmaat"></div>
<p>Deel daarom het aantal mmol van elk ion door zijn coëfficiënt in de neerslagvergelijking. De <b>kleinste</b> uitkomst hoort bij het beperkende ion.</p>`
  },
  'zv-over': {
    snap: `<p>Waarom reken je met het totale volume? Het ion dat overblijft, verspreidt zich door <b>alle</b> vloeistof. Er zijn evenveel ionen als eerst, maar ze hebben meer ruimte. Dat is hetzelfde als siroop aanlengen.</p><div data-uh-anim="zv-siroop"></div>
<p>Met getallen: 2,0 mmol in 20 mL is 0,10 M. Komt er 30 mL bij, dan is het 2,0 / 50 = 0,040 M.</p>`
  },
  vervolg: [
    { naar: '../evenwicht/index.html', tekst: 'Chemisch evenwicht', waarom: 'Daar zie je dat een reactie ook twee kanten op kan gaan.' },
    { naar: '../analyse/index.html', tekst: 'Analysetechnieken', waarom: 'Daar bepaal je hoeveel van een stof er in een oplossing zit.' }
  ]
};
