// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import * as omtrek from './rk-m-011.js';
import * as oppervlakte from './rk-m-012.js';
import * as classificatie from './rk-m-025.js';
import * as lijnen from './rk-m-026.js';

const variants = ['vorm-a', 'vorm-b'];
const candidates = [
  [omtrek, ['rk.g.008'], { rekenen: [1, 0], buitenrand: [2, 1] }],
  [oppervlakte, ['a.mul'], { rekenen: [2, 0], begrip: [3, 0] }],
  [lijnen, [], { lijnen: [1, 0], hoeken: [1, 1] }],
  [classificatie, [], { herkennen: [1, 1], eigenschap: [3, 0], classificeren: [2, 0], 'meerdere-categorieen': [4, 0] }]
];
const makers = new Map(candidates.map(([maker, prerequisites, signals]) => [
  maker.meta.id, { maker, prerequisites, signals }
]));

export const geometryIds = [...makers.keys()];
export const geometryRows = [...makers.values()].map(({ maker, prerequisites }) => ({
  id: maker.meta.id, label: maker.meta.label, module: 'M', prerequisites, variants,
  tiers: maker.meta.tiers.map(forms => forms.map(form => form.bewijs).join(' '))
}));
export const geometryPolicies = Object.fromEntries([...makers].map(([id, { signals }]) => [id, {
  minContents: 4,
  minStructures: 2,
  allowedStructures: variants,
  signalPolicy: {
    minContents: 2,
    maxAgeDays: 7,
    requireFreshIssue: true,
    signals: Object.fromEntries(Object.entries(signals).map(([key, [tier, index]]) => [
      key, { minTier: tier, tier, variant: variants[index] }
    ]))
  }
}]));

function evidence(skillId, form, fields, index) {
  if (skillId === classificatie.meta.id) {
    return [
      ...(['driehoek-kiezen', 'trapezium-kiezen'].includes(form) ? ['herkennen'] : []),
      ...(fields.some(field => ['hoeken', 'recht', 'gelijke-zijden', 'paren', 'eigenschap'].includes(field.id)) ? ['eigenschap'] : []),
      ...(fields.some(field => ['naam', 'namen', 'rechthoek'].includes(field.id)) ? ['classificeren'] : []),
      ...(fields.some(field => field.id === 'namen' && field.value.length > 1) ? ['meerdere-categorieen'] : [])
    ];
  }
  if (skillId === omtrek.meta.id) {
    return [
      ...(fields.some(field => field.kind === 'getal') ? ['rekenen'] : []),
      ...(fields.some(field => field.id === 'rand') ? ['buitenrand'] : [])
    ];
  }
  if (skillId === oppervlakte.meta.id) {
    return [
      ...(form !== 'rijen-en-kolommen' && form !== 'rand-of-vlak' ? ['rekenen'] : []),
      ...(fields.some(field => ['reden', 'maat', 'lint'].includes(field.id)) ? ['begrip'] : [])
    ];
  }
  return [index === 0 ? 'lijnen' : 'hoeken'];
}

export function makeGeometryQuestion(skillId, tier, variant, random) {
  const { maker } = makers.get(skillId);
  const index = variants.indexOf(variant);
  const { naam } = maker.meta.tiers[tier - 1][index];
  const question = maker.make(tier, naam, random);
  const fields = question.fields.map(({ id, label, kind, options }) => ({
    id, label, kind, ...(options ? { options } : {})
  }));
  const parts = question.fields.map(({ id, value, kind, feedback }) => ({
    id, kind: { getal: 'number', keuze: 'choice', selectie: 'selection' }[kind],
    value: kind === 'getal' ? String(value) : value,
    ...(kind === 'getal' ? { notation: 'whole-decimal' } : {}),
    feedback
  }));
  const panels = question.visual.panelen.map(({ punten, weergave, ...panel }) => ({
    punten: weergave ?? punten,
    ...(weergave ? { weergave } : {}),
    ...panel
  }));
  const content = question.visual.panelen.map(({ punten, lijnen, hoeken }) => ({
    punten, lijnen, hoeken
  }));
  return {
    prompt: question.prompt,
    instruction: 'Vul alle gevraagde vakken in.',
    presentation: 'structured-fields',
    data: {
      fields,
      geometry: {
        panels, orienteerbaar: question.visual.orienteerbaar === true,
        definitie: question.definitie ?? '',
        textProvidesHelp: skillId === lijnen.meta.id || skillId === classificatie.meta.id
      }
    },
    features: {
      contentKey: JSON.stringify([naam, question.prompt, content]),
      coverageKey: variant,
      coverageSignals: evidence(skillId, naam, question.fields, index),
      primaryEvidenceEligible: true
    },
    answer: { kind: 'fields', parts, hints: question.hints, ...(question.uitleg ? { explanation: question.uitleg } : {}) },
    patterns: []
  };
}
