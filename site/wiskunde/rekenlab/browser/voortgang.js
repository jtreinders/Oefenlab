// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
import {firstAttempts} from './diagnostiek.js';
import {prerequisiteFor, skills} from './skills.js';

// De keuzemodules volgen het oefenscherm. Het overzicht groepeert ze
// onder de vier rekendomeinen van de vaardighedenbank.
const domains = [
 {id:'G', label:'Getallen', modules:['A','B','G','D']},
 {id:'V', label:'Verhoudingen', modules:['V']},
 {id:'M', label:'Meten en meetkunde', modules:['M']},
 {id:'C', label:'Verbanden', modules:['C']},
];

export const indication = 'Bekijk wat al lukt en welke oefening je daarna kunt doen. Dit overzicht geeft geen cijfer of officieel rekenniveau.';
export const evidenceLabels = {
 good: 'Dit gaat goed',
 practice: 'Dit kun je herhalen',
 unknown: 'Maak meer opgaven om te zien hoe dit gaat',
};

export function describeEvidence(rows) {
 const recent = rows.slice(-6);
 const needsHelp = row => !row.correct || row.helped;
 const lastDifficulty = recent.findLast(needsHelp);
 const errors = recent.filter(row => !row.correct).length;
 const independent = recent.slice(recent.findLastIndex(needsHelp) + 1);
 // Twee verschillende inhoudsgevallen en somtypen, vanaf stap 2 en op
 // minstens de laatst gemiste stap. Oud bewijs zonder sleutels blijft onzeker.
 for (let tier = 5; tier >= Math.max(2, lastDifficulty?.tier ?? 2); tier--) {
  const relevant = independent.filter(row => row.tier >= tier && row.contentKey);
  if (new Set(relevant.map(row => row.contentKey)).size < 2) continue;
  if (new Set(relevant.map(row => row.coverageKey ?? row.variant).filter(Boolean)).size >= 2)
   return {status:'good', tier, errors, lastDifficulty};
 }
 return {status:lastDifficulty ? 'practice' : 'unknown', tier:null, errors, lastDifficulty};
}

export function progressReport(learner) {
 const entries = Object.values(skills).map(({id, module, label, leerweg}) => {
  const rows = firstAttempts(learner, id);
  const assessment = describeEvidence(rows);
  return {
   id, label:leerweg ? `${label} (${leerweg})` : label, module, status:assessment.status, tier:assessment.tier,
   answers:rows.length, independent:rows.filter(row => row.correct && !row.helped).length,
   helped:rows.filter(row => row.helped).length, correctWithHelp:rows.filter(row => row.correct && row.helped).length,
   errors:rows.filter(row => !row.correct).length, lastAt:rows.at(-1)?.at ?? null,
   recentErrors:assessment.errors, recentDifficultyAt:assessment.lastDifficulty?.at ?? null,
   candidate:assessment.lastDifficulty?.candidate,
  };
 });
 const byId = new Map(entries.map(row => [row.id, row]));
 const suggestions = new Map();
 const needsPractice = entries.filter(row => row.status === 'practice').sort((a, b) =>
  b.recentErrors - a.recentErrors || b.recentDifficultyAt - a.recentDifficultyAt);
 for (const target of needsPractice) {
  const prerequisite = byId.get(prerequisiteFor(target.id, target.candidate));
  if (prerequisite && prerequisite.status !== 'good' && !suggestions.has(prerequisite.id))
   suggestions.set(prerequisite.id, {id:prerequisite.id, label:prerequisite.label, preparationFor:target.label});
  if (!suggestions.has(target.id)) suggestions.set(target.id, {id:target.id, label:target.label});
 }
 return {
  indication,
  domains:domains.map(({id, label, modules}) => {
   const group = entries.filter(entry => modules.includes(entry.module));
   const investigated = group.filter(entry => entry.answers);
   return {
    id, label, total:group.length, investigated:investigated.length,
    good:group.filter(entry => entry.status === 'good').length,
    practice:group.filter(entry => entry.status === 'practice').length,
    unknown:group.filter(entry => entry.status === 'unknown').length,
    skills:investigated.map(({candidate, recentErrors, recentDifficultyAt, module, ...entry}) => entry),
   };
  }),
  recent:entries.filter(entry => entry.answers).sort((a, b) => b.lastAt - a.lastAt).slice(0, 5)
   .map(({id, label, lastAt}) => ({id, label, lastAt})),
  suggestions:[...suggestions.values()].slice(0, 6),
 };
}
