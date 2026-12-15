// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaten as algebra } from './a/index.js';
import { kandidaten as modellen } from './b/index.js';
import uitlegA from './a/uitleg.js';
import uitlegB from './b/uitleg.js';
import { maakVeldOpgave } from '../opgaven4z/runtime.js';

const makers = new Map([...algebra, ...modellen].map(maker => [maker.id, maker]));
export const algebraIds = [...makers.keys()];
export const algebraUitleg = { ...uitlegA, ...uitlegB };

const definities = [
  ['rk.b.033', 'Getal- en figuurpatronen', ['rk.g.008'], ['Vaste toename', 'Reeksen en stippenfiguren', 'Volgende figuren', 'Langere reeksen', 'Regels vergelijken']],
  ['rk.b.034', 'Algoritmen volgen en beoordelen', ['rk.g.018'], ['Optellen tot een grens', 'Aantal stappen bepalen', 'Ook een grens overschrijden', 'Wisselende stap bij even en oneven', 'Wisselende stappen en stopvoorwaarde']],
  ['rk.b.035', 'Lineaire vergelijkingen oplossen', ['rk.b.008'], ['Onbekende aan één kant', 'Ook een negatieve term', 'Onbekende aan beide kanten', 'Grotere coëfficiënten', 'Een oplossing controleren']],
  ['rk.b.036', 'Vergelijkingen opstellen bij situaties', ['rk.b.008'], ['Kies de onbekende', 'Vaste en variabele kosten', 'Grotere tarieven', 'Vaste kosten voor meerdere boekingen', 'Meerdere boekingen en één toeslag']],
  ['rk.b.037', 'Modellen en conclusies controleren', ['rk.b.008'], ['Aannames herkennen', 'Eenheden vergelijken', 'Geldigheidsbereik', 'Ruimer maatbereik', 'Een conclusie controleren']],
  ['rk.b.038', 'Gelijkwaardige formules onderzoeken', ['rk.b.035'], ['Haakjes met één variabele', 'Grotere coëfficiënten', 'Ook negatieve termen', 'Losse term buiten haakjes', 'Tegenvoorbeelden'], 'vmbo-kb/gt'],
  ['rk.b.040', 'Grafen en netwerken', [], ['Knopen en verbindingen', 'Routegewicht', 'Extra verbinding', 'Meer padkeuzes', 'Kortste pad vergelijken']],
];

export const algebraRows = definities.map(([id, label, prerequisites, tiers, leerweg]) => ({
  id, module: 'C', label, prerequisites, tiers, variants: makers.get(id).vormen,
  ...(leerweg ? { leerweg } : {}),
}));
export const algebraPolicies = Object.fromEntries(algebraRows.map(({ id, variants }) => [
  id, { minContents: 4, minStructures: 2, allowedStructures: variants },
]));

export function makeAlgebraQuestion(id, tier, variant, trek, herzien) {
  const vraag = maakVeldOpgave(makers.get(id), tier, variant, trek, ['rk.b.036', 'rk.b.037'].includes(id) ? 1 : 0, herzien);
  const { meetbeeld, ...data } = vraag.data;
  return { ...vraag, data: meetbeeld ? { ...data, modelbeeld: meetbeeld } : data };
}
