// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import {kandidaten as pakketA} from './a/index.js';
import {kandidaten as pakketB} from './b/index.js';

const makers = new Map([...pakketA, ...pakketB].map(maker => [maker.id, maker]));
const definities = [
  ['rk.g.010', 'Vermenigvuldiging begrijpen', 'G', [],
    ['Kleine groepen', 'Meer plaatsen', 'Meerdere rijen', 'Groter bouwraster', 'Groepen met grotere aantallen'],
    {'rechthoek-construeren': [1, 0], 'groepjesmodel-construeren': [1, 1]}],
  ['rk.v.023', 'Aanbiedingen vergelijken', 'V', ['rk.v.004', 'rk.v.014'],
    ['Gelijke maateenheden', 'Prijs per kg', 'Verschillende verpakkingsmaten', 'Voorwaarde voor korting', 'Meer verpakkingen en precieze prijzen'],
    {eenheidsprijs: [1, 0], 'voorwaardelijk-aanbod': [1, 1]}],
  ['rk.m.023', 'Betalen en wisselgeld berekenen', 'M', ['rk.g.039'],
    ['Hele euro’s en centen', 'Over een eurogrens', 'Meer euro’s', 'Wisselgeld bij grotere bedragen', 'Contante afronding'],
    {'gepast-betalen': [1, 0], wisselgeld: [1, 1], 'contante-afronding': [5, 1]}],
  ['rk.b.028', 'Mediaan en modus bepalen', 'C', ['rk.b.003', 'rk.g.004'],
    ['Kleine lijsten', 'Even aantallen', 'Grotere lijsten', 'Meerdere modi', 'Ook zonder modus'],
    {mediaan: [1, 0], modus: [1, 1]}],
  ['rk.g.014', 'Exact delen', 'G', [],
    ['Eerste deelstap', 'Meer veelvouden', 'Grotere deeltallen', 'Twee geldige splitsingen', 'Een groot passend veelvoud'],
    {splitsen: [1, 0], deelstap: [1, 1]}],
  ['rk.v.020', 'Gelijkvormigheid gebruiken', 'V', ['rk.v.003', 'rk.m.025'],
    ['Overeenkomstige zijden', 'Verschillende lengtes', 'Draaien of spiegelen', 'Andere schaalfactoren', 'Ook terugrekenen'],
    {'overeenkomstige-zijde': [1, 0], 'factor-bepalen': [1, 1]}],
  ['rk.m.033', 'Routes en plaatsbepaling', 'M', ['rk.m.003'],
    ['Korte routes', 'Meer richtingen', 'Langere route', 'Vergelijk meerdere routes', 'Andere ligging van noord'],
    {'route-volgen': [1, 0], 'route-kiezen': [1, 1]}],
  ['rk.b.006', 'Coördinaten aflezen', 'C', ['rk.b.005', 'rk.g.044'],
    ['Positieve waarden', 'Negatieve x-waarden', 'Verschillende kwadranten', 'Halve coördinaten', 'Halve coördinaten in vier kwadranten'],
    {'paar-lezen': [1, 0], 'paren-vergelijken': [1, 1]}],
];

export const round4vIds = [...makers.keys()];
export const round4vRows = definities.map(([id, label, module, prerequisites, tiers]) => ({
  id, label, module, prerequisites, tiers, variants: makers.get(id).vormen,
}));
export const round4vVariants = Object.fromEntries(round4vRows.map(({id, variants}) => [id, variants]));
export const round4vPolicies = Object.fromEntries(definities.map(([id, , , , , handelingen]) => {
  const variants = makers.get(id).vormen;
  const signals = Object.fromEntries(Object.entries(handelingen)
    .map(([key, [tier, index]]) => [key, {minTier: tier, tier, variant: variants[index]}]));
  return [id, {minContents: 4, minStructures: 2, allowedStructures: variants,
    signalPolicy: {minContents: 2, maxAgeDays: 7, requireFreshIssue: true, signals}}];
}));

export function makeRound4vQuestion(skillId, tier, variant, trek) {
  const {vraag, oplossingen, fouten, signalen, hints, uitleg} = makers.get(skillId).make(tier, variant, trek);
  const {velden, ...weergave} = vraag;
  const exact = skillId === 'rk.v.023' || skillId === 'rk.v.020';
  const fields = velden.map(({id, label, options, notation}) => ({
    id, label, options, notation,
    kind: options ? 'keuze' : exact && notation !== 'integer' ? 'tekst' : 'decimaal',
  }));
  return {
    prompt: vraag.prompt,
    instruction: exact ? 'Geef exacte waarden. Je mag een breuk gebruiken.' : 'Vul de gevraagde velden in.',
    presentation: 'structured-fields',
    data: {round4v: weergave, fields},
    answer: {kind: 'round4s-fields', hints, explanation: uitleg, oplossingen, fouten, velden},
    features: {
      contentKey: JSON.stringify([variant, vraag.prompt, vraag.visual]), coverageKey: variant, coverageSignals: signalen,
      operations: signalen, primaryEvidenceEligible: true, steps: fields.length,
      conceptualComplexity: `t${tier}`, contextComplexity: 1,
    },
    patterns: [],
  };
}
