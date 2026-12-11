// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {skills} from './skills.js';

// Twee bestaande instapvaardigheden per module. Een ronde bemonstert er één
// per module en stelt zo nodig een tweede vraag over dezelfde vaardigheid.
const probes = [
 ['a.mul', 'a.divide'],
 ['b.recognize', 'b.equivalent'],
 ['c.read', 'c.interpret'],
 ['rk.g.003', 'rk.g.004'],
 ['rk.g.036', 'rk.g.037'],
 ['rk.v.001', 'rk.v.009'],
 ['rk.m.003', 'rk.m.004'],
];
const minimum = 10;
export const diagnosticLimit = 2 * probes.length;

export function firstAttempts(learner, skillId) {
 const state = learner?.skills?.[skillId];
 const training = Array.isArray(state?.history) ? state.history : [];
 const observations = Array.isArray(state?.diagnosticHistory) ? state.diagnosticHistory : [];
 const history = [...training, ...observations];
 const seen = new Set();
 return history.filter(row => {
  if (!row || row.first === false || typeof row.correct !== 'boolean' ||
      typeof row.helped !== 'boolean' || !Number.isInteger(row.tier) ||
      row.tier < 1 || row.tier > 5 || !Number.isFinite(row.at)) return false;
  if (!row.questionId) return true; // Oud formaat zonder vraag-ID.
  if (seen.has(row.questionId)) return false;
  seen.add(row.questionId);
  return true;
 }).sort((a,b) => a.at - b.at);
}

export function diagnosticSkills(learner) {
 return probes.map(pair => [...pair].sort((a, b) =>
  (firstAttempts(learner, a).at(-1)?.at ?? -1) - (firstAttempts(learner, b).at(-1)?.at ?? -1)
 )[0]);
}

export function validDiagnosticSelection(ids) {
 return ids.length === probes.length && ids.every((id, index) => probes[index].includes(id));
}

const independent = row => row.correct && !row.helped;
const boundTier = tier => Math.max(1, Math.min(5, tier));

export function diagnosticFinished(results) {
 return results.length >= diagnosticLimit || (results.length >= minimum && results.every(independent));
}

export function diagnosticNext(skillIds, results, learner) {
 if (diagnosticFinished(results)) return null;
 const asked = new Set(results.map(row => row.skillId));
 let skillId = skillIds.find(id => !asked.has(id));
 let tier, previous;
 if (skillId) {
  const prior = firstAttempts(learner, skillId).at(-1);
  tier = prior ? boundTier(prior.tier + (independent(prior) ? 0 : -1)) : 2;
 } else {
  const baseline = results.slice(0, skillIds.length);
  const revisited = new Set(results.slice(skillIds.length).map(row => row.skillId));
  const options = baseline.filter(row => !revisited.has(row.skillId));
  const lastModule = skills[results.at(-1).skillId].module;
  const eligible = options.filter(row => skills[row.skillId].module !== lastModule);
  previous = (eligible.length ? eligible : options).sort((a, b) =>
   Number(independent(a)) - Number(independent(b)))[0];
  skillId = previous.skillId;
  tier = boundTier(previous.tier + (independent(previous) ? 1 : -1));
 }
 const variants = skills[skillId].variants;
 const lastVariant = previous?.variant ?? firstAttempts(learner, skillId).at(-1)?.variant;
 return {skillId, tier, variant: variants[(variants.indexOf(lastVariant) + 1) % variants.length]};
}
