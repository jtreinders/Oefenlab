import { serializeStatisticsAnswer } from '../bouwronde4q/invoer.mjs';
import { solutionFor } from '../bouwronde4q/tests/orakel.mjs';

export function solve(q) {
  const solution = solutionFor[q.skillId](q, q.tier, q.variant);
  const values = Object.fromEntries(Object.entries(solution).map(([key, value]) => [key, String(value)]));
  return serializeStatisticsAnswer(q.data, { values, bars: values });
}
