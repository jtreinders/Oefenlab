// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {firstAttempts} from './diagnostiek.js';
import {skills} from './skills.js';
import {describeEvidence} from './voortgang.js';

export function repetitionSkills(learner, scope = Object.keys(skills)) {
 const ranked = scope.map(id => ({id, ...describeEvidence(firstAttempts(learner, id))}))
  .filter(row => row.status === 'practice')
  .sort((a, b) => b.errors - a.errors || b.lastDifficulty.at - a.lastDifficulty.at);
 const missed = ranked.filter(row => row.errors);
 const helped = ranked.filter(row => !row.errors);
 return [...diverseModules(missed), ...diverseModules(helped)].slice(0, 4);
}

function diverseModules(rows) {
 const modules = new Set(), first = [], rest = [];
 for (const {id} of rows) {
  const {module} = skills[id];
  (modules.has(module) ? rest : first).push(id);
  modules.add(module);
 }
 return [...first, ...rest];
}

export function missedVariant(learner, skillId, results, variants, fallback) {
 const previous = results.filter(row => row.skillId === skillId);
 const last = previous.at(-1);
 const mistake = firstAttempts(learner, skillId).slice(-6).findLast(row => !row.correct);
 if (previous.length % 2 === 0 && variants.includes(mistake?.variant) && mistake.variant !== last?.variant)
  return mistake.variant;
 if (variants.length > 1 && fallback === last?.variant)
  return variants[(variants.indexOf(fallback) + 1) % variants.length];
 return fallback;
}
