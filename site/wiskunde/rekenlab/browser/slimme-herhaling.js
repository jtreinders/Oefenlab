// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {firstAttempts} from './diagnostiek.js';
import {skills} from './skills.js';
import {describeEvidence} from './voortgang.js';

export function repetitionSkills(learner, scope = Object.keys(skills)) {
 const ranked = [...new Set(scope)].filter(id => Object.hasOwn(skills, id)).map(id => {
  const rows = firstAttempts(learner, id);
  const assessment = describeEvidence(rows);
  const targetTier = Math.max(2, assessment.lastDifficulty?.tier ?? 2);
  const recovered = rows.slice(-2).some(row => row.correct && !row.helped && row.tier >= targetTier &&
   row.at > (assessment.lastDifficulty?.at ?? Infinity));
  return {id, ...assessment, recovered};
 }).filter(row => row.status === 'practice')
  .sort((a, b) => Number(a.recovered) - Number(b.recovered) ||
   Number(a.lastDifficulty.correct) - Number(b.lastDifficulty.correct) ||
   b.errors - a.errors || b.lastDifficulty.at - a.lastDifficulty.at);
 const unresolved = ranked.filter(row => !row.recovered && !row.lastDifficulty.correct);
 const other = ranked.filter(row => !unresolved.includes(row));
 return [...diverseModules(unresolved), ...diverseModules(other)].slice(0, 4);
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

export function repetitionChoices(learner, selected, results) {
 const needsPractice = repetitionSkills(learner, selected);
 const candidates = needsPractice.length ? needsPractice : selected;
 const previous = results.at(-1)?.skillId;
 const alternatives = candidates.filter(id => id !== previous);
 return alternatives.length ? alternatives : candidates;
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
