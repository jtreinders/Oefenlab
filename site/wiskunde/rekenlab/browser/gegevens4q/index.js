// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import * as frequencies from './rk-b-003.js';
import * as pictures from './rk-b-020.js';
import * as bars from './rk-b-021.js';
import * as averages from './rk-b-026.js';
import {random as seededRandom} from '../random.js';

const makers = new Map([frequencies, pictures, bars, averages].map(maker => [maker.meta.id, maker]));

export const statisticsRows = Array.from(makers.values(), ({meta}) => ({...meta, module: 'C', prerequisites: []}));

// Elk verplicht signaal heeft een bereikbare bronvraag. G3 vraagt verse uitgifte.
const signal = (tier, variant) => ({minTier: tier, tier, variant});
const signals = {
  'rk.b.003': {tabelleren: signal(1, 'ordenen'), herstellen: signal(1, 'controleren'), turven: signal(1, 'ordenen')},
  'rk.b.020': {legenda: signal(1, 'omrekenen'), vergelijken: signal(1, 'vergelijken'), 'halve-symbolen': signal(3, 'omrekenen')},
  'rk.b.021': {aflezen: signal(1, 'lezen'), construeren: signal(3, 'maken'), schaalkeuze: signal(3, 'lezen')},
  'rk.b.026': {
    berekenen: signal(1, 'berekenen'), redeneren: signal(1, 'redeneren'), wegen: signal(3, 'berekenen'),
    interpreteren: signal(1, 'redeneren'), 'ontbrekende-waarde': signal(2, 'redeneren'), uitschieter: signal(3, 'redeneren'),
  },
};

export const statisticsPolicies = Object.fromEntries(statisticsRows.map(({id, variants}) => [id, {
  minContents: 4, minStructures: 2, allowedStructures: variants,
  signalPolicy: {minContents: 2, maxAgeDays: 7, requireFreshIssue: true, signals: signals[id]},
}]));

export function makeStatisticsQuestion(skillId, tier, variant, random) {
  const maker = makers.get(skillId);
  if (!maker || !Number.isInteger(tier) || tier < 1 || tier > 5 || !maker.meta.variants.includes(variant)) {
    throw new RangeError('Onbekende 4Q-vaardigheid, stap of opgavevorm.');
  }
  const task = maker.make(tier, variant, random);
  const fields = task.fields.map(({value, ...field}) => field);
  const parts = task.fields.map(({id, value, format}) => ({
    id,
    kind: ['bar', 'category', 'choice', 'tally'].includes(format) ? 'choice' : 'number',
    value: format === 'bar' ? `hoogte=${value}` : format === 'tally' ? `turven=${value}` : String(value),
    ...(format === 'integer' ? {notation: 'integer'} : {}),
  }));
  return {
    prompt: task.prompt,
    instruction: task.instruction,
    presentation: 'statistics-4q',
    data: {visuals: task.visuals, fields},
    features: {
      contentKey: JSON.stringify([variant, task.content]),
      coverageKey: variant,
      coverageSignals: task.signals,
      primaryEvidenceEligible: true,
      operations: task.signals,
      steps: fields.length,
      conceptualComplexity: `t${tier}`,
      contextComplexity: 1,
    },
    answer: {kind: 'composite', parts, hints: task.hints, explanation: task.explanation},
    patterns: [],
  };
}

export function statisticsExample(skillId, tier, variant, seed) {
  return makeStatisticsQuestion(skillId, tier, variant, seededRandom(seed));
}
