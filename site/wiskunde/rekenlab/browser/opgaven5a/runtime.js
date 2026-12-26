// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as pakketA } from './a/index.js';
import { kandidaten as pakketB } from './b/index.js';
import uitlegA from './a/uitleg.js';
import uitlegB from './b/uitleg.js';
import { maakVeldOpgave } from '../opgaven4z/runtime.js';

const makers = new Map([...pakketA, ...pakketB].map(maker => [maker.id, maker]));
export const ruimteUitleg = { ...uitlegA, ...uitlegB };
export const ruimteIds = [...makers.keys()];

const definities = [
  ['rk.m.034', 'Spiegelingen en symmetrie', ['rk.b.006'], ['Spiegelen in een as', 'Spiegelas naast de oorsprong', 'Ruimer rooster', 'Negatieve coördinaten', 'Grotere spiegelafstanden']],
  ['rk.m.035', 'Verschuiven en draaien', ['rk.b.006'], ['Oorsprong en eenvoudige vector', 'Grotere verplaatsing', 'Ander draaipunt', 'Beide draairichtingen en drie kwartslagen', 'Ruimer rooster']],
  ['rk.m.036', 'Gelijkvormig vergroten en verkleinen', ['rk.v.020'], ['Kleine vergroting', 'Zijdeparen vergelijken', 'Ook verkleinen', 'Halve afmetingen', 'Grotere schaalfactoren']],
  ['rk.m.042', 'Figuren construeren uit meetvoorwaarden', ['rk.b.006', 'rk.m.026'], ['Loodrecht en drie zijden', 'Andere richting', 'Grotere afstanden', 'Loodlijn bij een schuine zijde', 'Loodlijn met meerdere vectorstappen']],
  ['rk.m.037', 'Pythagoras toepassen', ['rk.g.048', 'rk.m.026'], ['Eenvoudige gehele drietallen', 'Andere gehele drietallen', 'Grotere zijden', 'Benaderen met een wortel', 'Eenheden omrekenen en benaderen'], 'vmbo-kb/gt'],
  ['rk.m.038', 'Goniometrische verhoudingen gebruiken', ['rk.m.037'], ['Verhouding kiezen en meten in graden', 'Andere scherpe hoeken', 'Zijden en inverse verhouding', 'Verhouding uit lengtes of de noemer berekenen', 'Gemengde lengtematen of tangens groter dan 1'], 'vmbo-kb/gt'],
  ['rk.m.040', 'Inhoud van ronde en puntige lichamen', ['rk.m.039', 'rk.m.018'], ['Gegeven straal en formule', 'Groter grondvlak', 'Ook gegeven diameter', 'Afmetingen uit inhoud terugrekenen', 'Eenheden omzetten en diameter terugrekenen']],
  ['rk.m.041', 'Digitale opslagmaten interpreteren', ['rk.m.003'], ['Bytes en de eerste stap', 'Ook naar grotere eenheid', 'Halve eenheden', 'Reken over twee eenheidsstappen', 'Reken over drie eenheidsstappen']],
];

export const ruimteRows = definities.map(([id, label, prerequisites, tiers, leerweg]) => ({
  id, module: 'M', label, prerequisites, tiers, variants: makers.get(id).vormen,
  ...(leerweg ? { leerweg } : {}),
}));
export const ruimtePolicies = Object.fromEntries(ruimteRows.map(({ id, variants }) => [
  id, { minContents: 4, minStructures: 2, allowedStructures: variants },
]));

export function makeRuimteQuestion(id, tier, variant, trek, herzien, verdiept) {
  return maakVeldOpgave(makers.get(id), tier, variant, trek, id === 'rk.m.041' ? 1 : 0, herzien, verdiept);
}
